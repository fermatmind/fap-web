export async function warmRoutes() {
  const root = process.cwd();
  const runtimeRequire = process.getBuiltinModule("module").createRequire(root + "/server.js");
  const { loadComponents } = runtimeRequire("next/dist/server/load-components");
  // Mirror the pinned Next App Router preload, without rendering or fetching page data.
  for (const page of ["/(localized)/[locale]/career/jobs/[slug]/page", "/(localized)/[locale]/tests/[slug]/page"]) {
    const { ComponentMod } = await loadComponents({
      distDir: root + "/.next",
      page,
      isAppPath: true,
      isDev: false,
      sriEnabled: false,
      needsManifestsForLegacyReasons: false,
    });
    ComponentMod.patchFetch();
  }
  console.info("[startup] selected routes loaded");
}

export function startWebMemorySampler() {
  const worker = globalThis as typeof globalThis & { webMemoryInterval?: NodeJS.Timeout };
  if (worker.webMemoryInterval) return;

  function sample() {
    const { rss, heapUsed, external, arrayBuffers } = process.memoryUsage();
    try {
      console.info(JSON.stringify({
        event: "web_worker_memory", at: Date.now(), pid: process.pid,
        uptimeSeconds: Math.floor(process.uptime()), rss, heapUsed, external, arrayBuffers,
      }));
    } catch {
      // Diagnostics must never interrupt a worker or a page read.
    }
  }

  worker.webMemoryInterval = setInterval(sample, 60_000);
  worker.webMemoryInterval.unref();
  sample();
}
