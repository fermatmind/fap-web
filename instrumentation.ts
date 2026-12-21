// Standalone workers only. Resolve against the running release, not a build-time bundle.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.__NEXT_PRIVATE_STANDALONE_CONFIG) return;

  try {
    const { warmRoutes, startWebMemorySampler } = await import("./instrumentation.node");
    startWebMemorySampler();
    await warmRoutes();
  } catch {
    // An optimization must not prevent a healthy worker from serving on demand.
    console.warn("[startup] selected routes unavailable, using on-demand loading");
  }
}
