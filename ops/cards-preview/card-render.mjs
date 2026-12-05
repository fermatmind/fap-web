import { readFile } from "node:fs/promises";
import QR from "qrcode";
import sharp from "sharp";
import { cardArtworkPath, cardEntryUrl, cardSceneHtml } from "../../lib/questionnaires/unifiedCard/scene.mjs";

const target = 400_000;
const paths = new Map();

async function imageData(path) {
  if (!path) return undefined;
  let data = paths.get(path);
  if (!data) {
    const image = await readFile(new URL(`../../public${path}`, import.meta.url));
    data = `data:image/webp;base64,${image.toString("base64")}`;
    paths.set(path, data);
  }
  return data;
}

export async function renderUnifiedCard(browser, card) {
  const [artwork, qr] = await Promise.all([
    imageData(cardArtworkPath(card)),
    QR.toDataURL(cardEntryUrl(card), { margin: 4, errorCorrectionLevel: "M", width: 220 }),
  ]);
  const context = await browser.newContext({
    viewport: { width:1080, height:1440 }, deviceScaleFactor:1, offline:true, serviceWorkers:"block",
  });
  try {
    await context.route("**/*", route=>route.abort());
    const page=await context.newPage();
    await page.setContent(`<!doctype html><html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'"><style>body{margin:0;background:#151526}</style><body>${cardSceneHtml(card,{artwork,qr})}</body></html>`);
    await page.evaluate(()=>document.fonts.ready.then(()=>undefined));
    await page.locator("img").evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
    const box=await page.locator(".fm-result-card").boundingBox();
    if (!box || box.height > 1440) throw new Error("Card content exceeds fixed output bounds");
    const raster=await page.screenshot({type:"png",animations:"disabled",clip:{x:0,y:0,width:1080,height:1440}});
    const image=sharp(raster);
    if (card.quiz !== "gta-6-character-quiz") {
      const png=await image.clone().png({compressionLevel:9}).toBuffer();
      if (png.length <= target) return [png,"png"];
    } else {
      const jpeg=await image.clone().jpeg({quality:92,chromaSubsampling:"4:4:4"}).toBuffer();
      if (jpeg.length <= target) return [jpeg,"jpeg"];
    }
    for (const quality of [92,88,84,80]) {
      const jpeg=await image.clone().jpeg({quality,chromaSubsampling:"4:4:4",mozjpeg:true}).toBuffer();
      if (jpeg.length <= target || quality===80) return [jpeg,"jpeg"];
    }
  } finally {
    await context.close();
  }
}
