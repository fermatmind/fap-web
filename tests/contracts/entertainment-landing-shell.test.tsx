import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import {
  EntertainmentLanding,
  type EntertainmentPage,
} from "@/components/entertainment/landing/EntertainmentLanding";

const page: EntertainmentPage = {
  slug: "fixture",
  lang: "en",
  theme: "garden",
  hero: {
    title: "Flower",
    hook: "Which one?",
    description: "Pick a scene",
    facts: ["Free"],
    primary: { label: "Start", href: "/en/tests/explore/fixture/take" },
  },
  sample: <div>Sample</div>,
  entry: { kind: "link" },
  contentsLabel: "Contents",
  summary: { title: "Results", body: "Get your matches" },
  method: { title: "Method", body: "Count selections" },
  profiles: {
    kind: "types",
    title: "Flowers",
    columns: ["Type", "Meaning"],
    rows: [
      {
        id: "rose",
        name: "Rose",
        detail: "Care",
        guide: "/en/tests/explore/fixture/results/rose",
      },
    ],
  },
  faq: {
    title: "FAQ",
    items: [["What if tied?", "Show both </script> results."]],
  },
};
function render(props: Partial<EntertainmentPage> = {}) {
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(
    <EntertainmentLanding page={{ ...page, ...props }} />,
  );
  return root;
}
describe("entertainment public landing", () => {
  it("renders canonical entry links, semantic profiles and matching FAQ before hydration", () => {
    const root = render();
    expect(root.querySelectorAll('a[href$="/take"]')).toHaveLength(2);
    expect(root.querySelector("th[scope=row] a")?.getAttribute("href")).toBe(
      page.profiles.rows[0].guide,
    );
    expect(root.querySelectorAll("script")).toHaveLength(1);
    const schema = JSON.parse(root.querySelector("script")!.textContent!);
    expect(schema.mainEntity[0].acceptedAnswer.text).toBe(
      root.querySelector("details p")?.textContent,
    );
    expect(root.querySelector("#play")).toBeNull();
    expect(root.querySelector('nav a[href="#related"]')).toBeNull();
  });
  it.each(["tool", "challenge"] as const)(
    "mounts an independent %s action without a question",
    (kind) => {
      const root = render({
        entry: { kind, launch: <button>Create</button> },
        method: { ...page.method, origin: "History" },
      });
      expect(root.querySelector("#play button")?.textContent).toBe("Create");
      expect(root.querySelector("#method")?.textContent).toContain("History");
    },
  );
  it("rejects repeated result IDs", () => {
    expect(() =>
      render({
        profiles: {
          ...page.profiles,
          rows: [...page.profiles.rows, ...page.profiles.rows],
        },
      }),
    ).toThrow(/unique result IDs/);
  });
});
