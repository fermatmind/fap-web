// @vitest-environment node
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/mbti-people/route";

vi.mock("server-only", () => ({}));

describe("MBTI public landing dependencies", () => {
  it("emits a versioned stylesheet link without relying on hydration", () => {
    const css = readFileSync("public/mbti/flagship.css");
    const version = createHash("sha256").update(css).digest("hex").slice(0, 12);
    const landing = readFileSync("components/tests/mbti/Landing.tsx", "utf8");
    expect(landing).toContain(`/mbti/flagship.css?v=${version}`);
    expect(landing).toMatch(/<link\s+rel="stylesheet"\s+href=\{flagshipStyles\}/);
  });

  const request = (query: string) =>
    GET(new Request("https://fermatmind.com/api/mbti-people?" + query));

  it.each(["en", "zh", "zh-TW"])("limits %s results to one type", async (lang) => {
    const response = await request(`type=INTJ&lang=${lang}`);
    expect(response.status).toBe(200);
    const people: { type: string; name: string }[] = await response.json();
    expect(people.length).toBeGreaterThan(0);
    expect(people.length).toBeLessThan(488);
    expect(people.every(person => person.type === "INTJ" && person.name.trim())).toBe(true);
  });

  it.each(["lang=en", "type=INTJ", "lang=en&type=all", "lang=xx&type=INTJ"])(
    "rejects unscoped or unsupported queries (%s)",
    async query => {
      const response = await request(query);
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual([]);
    },
  );
});
