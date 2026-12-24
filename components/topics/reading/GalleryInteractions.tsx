"use client";
import { useEffect, useRef } from "react";
import type { GalleryContent } from "@/lib/personality/readingContent";
export function GalleryInteractions({
  people,
  compareData,
  locale,
}: Omit<GalleryContent, "copy"> & { locale: string }) {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current!.parentElement!,
      controller = new AbortController(),
      signal = controller.signal;
    const one = (s: string) => root.querySelector<HTMLElement>(s)!,
      many = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const en = locale === "en",
      tw = locale === "zh-TW",
      rootUrl = "/" + locale + "/personality/enneagram";
    const selector = one(".lookup input") as HTMLInputElement;
    selector.parentElement!.hidden = false;
    const centerGroups = [
      {
        ids: [8, 9, 1],
        aliases: [
          "本能",
          "本能中心",
          "腹",
          "腹中心",
          "腹部中心",
          "身體中心",
          "身体中心",
          "gut",
          "body",
          "instinct",
          "instinctive",
          "instinctual",
          "gutcenter",
          "bodycenter",
          "instinctivecenter",
          "instinctualcenter",
          "guttriad",
        ],
      },
      {
        ids: [2, 3, 4],
        aliases: [
          "情感",
          "情感中心",
          "心",
          "心中心",
          "心區",
          "心区",
          "情緒中心",
          "情绪中心",
          "heart",
          "heartcenter",
          "hearttriad",
          "feeling",
          "feelingcenter",
          "emotionalcenter",
        ],
      },
      {
        ids: [5, 6, 7],
        aliases: [
          "思维",
          "思維",
          "思维中心",
          "思維中心",
          "腦",
          "脑",
          "腦中心",
          "脑中心",
          "頭腦中心",
          "头脑中心",
          "頭中心",
          "头中心",
          "思考中心",
          "head",
          "headcenter",
          "headtriad",
          "thinking",
          "thinkingcenter",
          "mentalcenter",
        ],
      },
    ];
    const direct = document.createElement("div");
    direct.setAttribute("aria-live", "polite");
    selector.oninput = () => {
      const q = selector.value
        .trim()
        .toLowerCase()
        .normalize("NFKC")
        .replace(/\s/g, "")
        .replace(/^(type|第)/, "")
        .replace(/號/g, "号")
        .replace(/([1-9])翼/, "$1w");
      const group = centerGroups.find((g) =>
        g.aliases.includes(q.replace(/centre$/, "center")),
      );
      const subtype = /^(sp|so|sx)([1-9])$/.exec(q);
      direct.remove();
      direct.replaceChildren();
      if (subtype) {
        const source = one(
          "#move" +
            subtype[2] +
            " .subs a:nth-child(" +
            { sp: 1, so: 2, sx: 3 }[subtype[1]] +
            ")",
        );
        const jump = document.createElement("a");
        jump.className = "subtypeMatch";
        jump.href = source.getAttribute("href")!;
        jump.textContent = source.querySelector("b")!.textContent;
        direct.append(jump);
        one("#types .heading").after(direct);
      }
      let seen = 0;
      many(".tile").forEach((el) => {
        const i = Number(el.id.slice(4));
        const show = subtype
          ? i === Number(subtype[2])
          : group
            ? group.ids.includes(i)
            : !q ||
              [
                i + "号" + people[i][0].toLowerCase(),
                i + people[i][0].toLowerCase(),
                people[i][1].toLowerCase(),
                ...Array.from(
                  el.querySelectorAll(".choices a"),
                  (x) => x.textContent || "",
                ),
              ].some((v) => v.includes(q));
        el.hidden = !show;
        if (show) seen++;
      });
      one("#empty").hidden = !!seen;
      many(".family").forEach((g) => {
        g.hidden = !g.querySelector(".tile:not([hidden])");
        g.querySelector(".tiles")!.scrollLeft = 0;
      });
    };
    selector.onkeydown = (e) => {
      if (e.key === "Enter" && !e.isComposing && direct.firstChild) {
        e.preventDefault();
        (direct.firstChild as HTMLElement).click();
      }
    };
    const sides = [4, 5],
      names = (i: number) =>
        i + (en ? " · " : tw ? "號 " : "号 ") + people[i][0];
    function draw() {
      many(".pair").forEach((el, k) => {
        const i = sides[k],
          b = el.querySelector("button")!,
          a = many(".duolinks a")[k] as HTMLAnchorElement;
        el.className = "pair t" + i;
        b.querySelector(".portrait")!.className = "portrait p" + i;
        b.querySelector("span:last-child")!.textContent = names(i);
        b.setAttribute(
          "aria-label",
          (en
            ? "Change type, currently "
            : tw
              ? "更換比較類型，目前為"
              : "更换对比人格，当前为") + names(i),
        );
        a.href = rootUrl + "/type-" + i;
        a.dataset.route = rootUrl + "/type-" + i;
        a.textContent = (en ? "Explore Type " + i : "了解 " + names(i)) + " →";
      });
      many(".duorow").forEach((r, k) => {
        r.querySelectorAll("p").forEach(
          (p, j) => (p.textContent = compareData[sides[j]][k]),
        );
      });
    }
    draw();
    const list = document.createElement("ul");
    list.id = "typeList";
    list.tabIndex = -1;
    list.setAttribute("role", "listbox");
    let trigger: HTMLElement | null = null,
      cursor = 0,
      side = 0;
    function dismiss(restore = false) {
      if (!trigger) return;
      const old = trigger;
      trigger = null;
      old.setAttribute("aria-expanded", "false");
      old.removeAttribute("aria-controls");
      list.remove();
      if (restore) old.focus({ preventScroll: true });
    }
    function highlight(i: number) {
      cursor = i;
      const row = list.children[i - 1] as HTMLElement;
      list.setAttribute("aria-activedescendant", row.id);
      Array.from(list.children).forEach((n) =>
        n.classList.toggle("current", n === row),
      );
      if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop - 4;
      else if (
        row.offsetTop + row.offsetHeight >
        list.scrollTop + list.clientHeight
      )
        list.scrollTop =
          row.offsetTop + row.offsetHeight - list.clientHeight + 4;
    }
    function choose(i: number) {
      if (i === sides[1 - side]) return;
      sides[side] = i;
      dismiss(true);
      draw();
    }
    many("[data-side]").forEach((b, k) => {
      b.onclick = () => {
        if (trigger === b) return dismiss(true);
        dismiss();
        trigger = b;
        side = k;
        list.replaceChildren();
        list.setAttribute(
          "aria-label",
          en
            ? k
              ? "Right type"
              : "Left type"
            : tw
              ? k
                ? "右側人格"
                : "左側人格"
              : k
                ? "右侧人格"
                : "左侧人格",
        );
        for (let i = 1; i <= 9; i++) {
          const li = document.createElement("li");
          li.id = "option" + i;
          li.setAttribute("role", "option");
          li.setAttribute("aria-selected", String(i === sides[k]));
          const disabled = i === sides[1 - k];
          li.setAttribute("aria-disabled", String(disabled));
          const picture = document.createElement("span"),
            label = document.createElement("span");
          picture.className = "portrait p" + i;
          picture.setAttribute("aria-hidden", "true");
          label.textContent = names(i);
          li.append(picture, label);
          li.onclick = () => choose(i);
          list.append(li);
        }
        b.after(list);
        b.setAttribute("aria-expanded", "true");
        b.setAttribute("aria-controls", list.id);
        list.focus({ preventScroll: true });
        list.scrollTop = 0;
        highlight(sides[k]);
        const excess =
          list.getBoundingClientRect().bottom + 16 - window.innerHeight;
        if (excess > 0) window.scrollBy(0, excess);
      };
      b.onkeydown = (e) => {
        if (["ArrowDown", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          b.click();
        }
      };
    });
    list.onkeydown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss(true);
        return;
      }
      if (e.key === "Tab") {
        dismiss(true);
        return;
      }
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        choose(cursor);
        return;
      }
      const step = { ArrowUp: -1, ArrowDown: 1, Home: 1, End: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      let i = e.key === "Home" ? 1 : e.key === "End" ? 9 : cursor + step;
      if (i === sides[1 - side]) i += step;
      if (i >= 1 && i <= 9) highlight(i);
    };
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (
          trigger &&
          !trigger.contains(e.target as Node) &&
          !list.contains(e.target as Node)
        )
          dismiss();
      },
      { signal },
    );
    document.addEventListener(
      "focusin",
      (e) => {
        if (trigger && e.target !== list && e.target !== trigger) dismiss();
      },
      { signal },
    );
    many("[data-pick]").forEach(
      (b) =>
        (b.onclick = () => {
          const i = Number(b.dataset.pick);
          if (i === sides[1]) sides.reverse();
          else sides[0] = i;
          draw();
          one("#compare").scrollIntoView();
          one(".pair button").focus({ preventScroll: true });
        }),
    );
    const nodes = many(".dial button");
    function showType(n: number) {
      const stress = [0, 4, 8, 9, 2, 7, 3, 1, 5, 6][n],
        growth = [0, 7, 4, 6, 1, 8, 9, 5, 2, 3][n];
      nodes.forEach((button, k) => {
        const i = k + 1;
        button.setAttribute("aria-pressed", String(n === i));
        button.className = i === stress ? "stress" : i === growth ? "grow" : "";
        many(".lines")[k].hidden = i !== n;
        one("#move" + i).hidden = i !== n;
      });
    }
    nodes.forEach((button, k) => {
      button.onclick = () => {
        showType(k + 1);
        history.replaceState(null, "", "#move" + (k + 1));
      };
    });
    function readHash() {
      const hit = /^#(wing|inst|move)([1-9])$/.exec(location.hash);
      showType(hit ? Number(hit[2]) : 5);
      if (hit) {
        if (hit[1] === "wing")
          (one("#move" + hit[2] + " details") as HTMLDetailsElement).open =
            true;
        requestAnimationFrame(() => one("#growth").scrollIntoView());
      }
    }
    readHash();
    window.addEventListener("hashchange", readHash, { signal });

    return () => {
      controller.abort();
      dismiss();
      direct.remove();
    };
  }, [people, compareData, locale]);
  return <span ref={marker} hidden />;
}
