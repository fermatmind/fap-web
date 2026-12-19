import { open } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const day = (seconds: number) => new Date((seconds + 28800) * 1000).toISOString().slice(0, 10);
const count = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

export async function readTodaySiteTraffic(
  path = join(homedir(), ".local/state/fm-site-traffic/snapshot.json"),
  now = Math.floor(Date.now() / 1000),
) {
  const file = await open(path, "r");
  try {
    const data = Buffer.alloc(1025);
    const { bytesRead } = await file.read(data);
    if (bytesRead > 1024) throw new Error("Oversized traffic snapshot");
    const { date, through, pageRequests, uniqueIps, uniqueBrowsers, identifiedPageRequests } =
      JSON.parse(data.toString("utf8", 0, bytesRead));
    if (!count(through) || through < now - 180 || through > now + 30 ||
        date !== day(now) || date !== day(through) ||
        !count(pageRequests) || !count(uniqueIps) || uniqueIps > pageRequests ||
        !((uniqueBrowsers === null && identifiedPageRequests === null) ||
          (count(uniqueBrowsers) && count(identifiedPageRequests) &&
           uniqueBrowsers <= identifiedPageRequests && identifiedPageRequests <= pageRequests))) {
      throw new Error("Invalid or stale traffic snapshot");
    }
    return { date, through, pageRequests, uniqueIps, uniqueBrowsers, identifiedPageRequests };
  } finally {
    await file.close();
  }
}
