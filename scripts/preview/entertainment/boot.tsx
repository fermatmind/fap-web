import { hydrateRoot } from "react-dom/client";
import type { PageData } from "@/components/entertainment/landing/products/model";
const root = document.getElementById("app")!;
const data: PageData = JSON.parse(
  document.getElementById("props")!.textContent!,
);
async function start() {
  const url = "./" + root.dataset.bundle + ".js";
  const { Page } = await import(url);
  hydrateRoot(root, <Page data={data} />);
}
void start();
