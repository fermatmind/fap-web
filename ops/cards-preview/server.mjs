import http from 'node:http'
import { performance } from 'node:perf_hooks'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { isCardSummary } from "../../lib/questionnaires/unifiedCard/scene.mjs"
import { renderUnifiedCard } from "./card-render.mjs"
import { cardHtml, formats, locales } from './card.mjs'

const sizeLimit = 16 * 1024
const imageTarget = 400_000
const budgetMs = 3700
const queueWaitMs = 1500
const queueLimit = Math.min(2, Math.max(0, Number(process.env.QUEUE_DEPTH) || 0))
sharp.cache(false)
sharp.concurrency(1)

const browser = await chromium.launch({
  chromiumSandbox: true,
  executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
  timeout: 15000,
})
const queue = []
let busy = false
let ready = true
browser.on('disconnected', () => process.exit(1))

function send(res, code, message, headers = {}) {
  if (res.destroyed || res.writableEnded) return
  res.writeHead(code, { 'Cache-Control': 'no-store', ...headers })
  res.end(message)
}

async function render({ locale, format, summary }) {
  if (summary) return renderUnifiedCard(browser, summary)
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1440 },
    deviceScaleFactor: 1,
    offline: true,
    serviceWorkers: 'block',
  })
  try {
    await context.route('**/*', route => route.abort())
    const page = await context.newPage()
    await page.setContent(cardHtml(locale))
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    const raster = await page.screenshot({ type: 'png', animations: 'disabled' })
    const image = sharp(raster)
    if (format !== 'jpeg') {
      const png = await image.clone().png({ compressionLevel: 9 }).toBuffer()
      if (format === 'png' || png.length <= imageTarget) return [png, 'png']
    }
    for (const quality of [90, 86, 82]) {
      const jpeg = await image.clone().jpeg({ quality, chromaSubsampling: '4:4:4', mozjpeg: true }).toBuffer()
      if (jpeg.length <= imageTarget || quality === 82) return [jpeg, 'jpeg']
    }
  } finally {
    await context.close()
  }
}

function run(job) {
  const { res, expiry } = job
  if (res.destroyed) return
  busy = true
  const timer = setTimeout(() => {
    ready = false
    send(res, 504, 'Render timed out')
    while (queue.length) {
      const pending = queue.shift()
      clearTimeout(pending.timer)
      send(pending.res, 503, 'Renderer restarting')
    }
    // A stuck Chromium or encoder releases its resources when Docker replaces this container.
    setTimeout(() => process.exit(1), 50)
  }, Math.max(0, expiry - performance.now()))
  render(job).then(([image, format]) => {
    if (!ready) return
    if (performance.now() >= expiry) return send(res, 504, 'Render timed out')
    send(res, 200, image, { 'Content-Type': `image/${format}` })
  }).catch(() => {
    if (ready) send(res, 503, 'Render failed')
  }).finally(() => {
    clearTimeout(timer)
    busy = false
    while (ready && !busy && queue.length) {
      const next = queue.shift()
      clearTimeout(next.timer)
      run(next)
    }
  })
}

function enqueue(job) {
  if (!busy) return run(job)
  const { res } = job
  if (queue.length >= queueLimit) return send(res, 429, 'Renderer busy', { 'Retry-After': '1' })
  const remove = () => {
    const index = queue.indexOf(job)
    if (index >= 0) queue.splice(index, 1)
    clearTimeout(job.timer)
  }
  job.timer = setTimeout(() => {
    remove()
    send(res, 429, 'Renderer busy', { 'Retry-After': '1' })
  }, Math.min(queueWaitMs, Math.max(0, job.expiry - performance.now() - 1200)))
  res.once('close', remove)
  queue.push(job)
}

const server = http.createServer((req, res) => {
  const expiry = performance.now() + budgetMs
  if (req.method === 'GET' && req.url === '/healthz') return send(res, ready ? 200 : 503, ready ? 'ok' : 'starting')
  if (req.method !== 'POST' || req.url !== '/v1/render') return send(res, 404, 'Not found')
  if (!ready) return send(res, 503, 'Renderer restarting')
  if (req.headers['content-type'] !== 'application/json') return send(res, 415, 'Expected application/json')
  const timer = setTimeout(() => send(res, 504, 'Request timed out', { Connection: 'close' }), budgetMs)
  res.once('close', () => clearTimeout(timer))
  let bytes = 0
  const chunks = []
  req.on('error', () => clearTimeout(timer))
  req.on('data', chunk => {
    bytes += chunk.length
    if (bytes > sizeLimit) return send(res, 413, 'Request too large', { Connection: 'close' })
    if (!res.writableEnded) chunks.push(chunk)
  })
  req.on('end', () => {
    clearTimeout(timer)
    if (res.writableEnded || res.destroyed) return
    let input
    try {
      input = JSON.parse(Buffer.concat(chunks))
    } catch {
      return send(res, 400, 'Invalid JSON')
    }
    if (isCardSummary(input)) return enqueue({ res, expiry, summary: input })
    if (!input || typeof input !== 'object' || Object.keys(input).length !== 2 ||
      !locales.has(input.locale) || !formats.has(input.format)) return send(res, 400, 'Invalid fixture input')
    enqueue({ res, expiry, locale: input.locale, format: input.format })
  })
})
server.listen(Number(process.env.PORT || 8080), process.env.BIND_HOST || '0.0.0.0')
