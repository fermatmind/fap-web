#!/usr/bin/env node

const REQUIRED_NODE_MAJOR = 24;
const detectedNodeVersion = `v${process.versions.node}`;
const detectedNodeMajor = Number.parseInt(process.versions.node.split(".")[0] ?? "", 10);
const packageManagerUserAgent = String(process.env.npm_config_user_agent ?? "").trim();

function fail(lines) {
  console.error(lines.join("\n"));
  process.exit(1);
}

if (!Number.isInteger(detectedNodeMajor) || detectedNodeMajor !== REQUIRED_NODE_MAJOR) {
  fail([
    `[check-runtime] Unsupported Node.js version: ${detectedNodeVersion}`,
    `[check-runtime] This repository requires canonical Node.js ${REQUIRED_NODE_MAJOR}.x.`,
    "[check-runtime] Run `nvm use` (or switch to Node 24.x) and try again.",
  ]);
}

if (Number(process.versions.node.split(".")[1]) < 24) {
  fail(["[check-runtime] Node.js 24.24.0 or a newer 24.x security release is required."]);
}

if (packageManagerUserAgent && !packageManagerUserAgent.startsWith("pnpm/")) {
  fail([
    `[check-runtime] Unsupported package manager: ${packageManagerUserAgent}`,
    "[check-runtime] This repository is pnpm-only.",
    "[check-runtime] Use `pnpm install` instead of npm or yarn.",
  ]);
}

if (packageManagerUserAgent) {
  console.log(`[check-runtime] OK: canonical Node ${REQUIRED_NODE_MAJOR}.x (${detectedNodeVersion}) with ${packageManagerUserAgent}`);
} else {
  console.log(`[check-runtime] OK: canonical Node ${REQUIRED_NODE_MAJOR}.x (${detectedNodeVersion})`);
}
