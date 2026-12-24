export function activateFieldbook({ kind, words: copy }) {
  const scope = document.querySelector('[data-atlas="fieldbook"]');
  if (!scope) return;
  const handle = new AbortController(),
    signal = handle.signal;
  const escapeText = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const words = copy.map((s, i) =>
    (kind === "wheel" && (i < 37 || i === 46)) ||
    ((kind === "sliders" || kind === "palette") && i < 4)
      ? escapeText(s)
      : s,
  );
  if (kind === "wheel") {
    (() => {
      const styles = {
        D: [words[0], words[1]],
        i: [words[2], words[3]],
        S: [words[4], words[5]],
        C: [words[6], words[7]],
        Di: [words[8], words[9]],
        iD: [words[10], words[11]],
        iS: [words[12], words[13]],
        Si: [words[14], words[15]],
        SC: [words[16], words[17]],
        CS: [words[18], words[19]],
        CD: [words[20], words[21]],
        DC: [words[22], words[23]],
      };

      const root = scope.querySelector("#disc-model"),
        tabs = [...root.querySelectorAll("[role=tab]")],
        pages = [...root.querySelectorAll("[role=tabpanel]")];
      function openTab(index) {
        tabs.forEach((t, j) => {
          t.setAttribute("aria-selected", index === j);
          t.tabIndex = index === j ? 0 : -1;
          pages[j].hidden = index !== j;
        });
      }
      tabs.forEach((t, j) => {
        t.id = t.id || "dg-tab-" + j;
        pages[j].id = "dg-panel-" + j;
        t.setAttribute("aria-controls", pages[j].id);
        pages[j].setAttribute("aria-labelledby", t.id);
        t.onclick = () => openTab(j);
        t.onkeydown = (e) => {
          const next = {
            ArrowLeft: (j + 3) % 4,
            ArrowRight: (j + 1) % 4,
            Home: 0,
            End: 3,
          }[e.key];
          if (next !== undefined) {
            e.preventDefault();
            openTab(next);
            tabs[next].focus();
          }
        };
      });
      const palette = {
        D: "#09aa50",
        i: "#cc3842",
        S: "#00a2ce",
        C: "#f2ce2c",
      };
      const pt = (a, r) => [300 + Math.sin(a) * r, 300 - Math.cos(a) * r];
      function diagram(el, mode) {
        const full = mode === 4,
          active = mode >= 3,
          axis = mode === 1 || mode === 2;
        const keys = full
          ? "iD i iS Si S SC CS C CD DC D Di".split(" ")
          : ["i", "S", "C", "D"];
        const step = (Math.PI * 2) / keys.length,
          r = mode === 0 ? 272 : 293;
        let svg =
          '<svg viewBox="0 0 600 600" text-anchor="middle" dominant-baseline="central" role="' +
          (active ? "group" : "img") +
          '" aria-label="' +
          [words[24], words[25], words[26], words[27], words[28]][mode] +
          '">';
        if (!mode)
          svg +=
            '<circle cx="300" cy="300" r="296" stroke="#bbb" stroke-width="4" stroke-dasharray="9 8" fill="none"/>';
        if (axis)
          svg +=
            '<circle cx="300" cy="300" r="291" fill="#f8f8f8"/><path fill="#e7e8e9" d="' +
            (mode === 1
              ? "M9 300A291 291 0 0 1 591 300Z"
              : "M300 9A291 291 0 0 0 300 591Z") +
            '"/>';
        if (!axis)
          keys.forEach((k, j) => {
            const a = j * step,
              b = a + step,
              [x, y] = pt(a + step / 2, full ? 248 : mode === 0 ? 169 : 162),
              color = palette[k[0]];
            svg +=
              '<g style="--dg-color:' +
              color +
              '" ' +
              (active
                ? 'role="button" tabindex="0" aria-label="' +
                  k +
                  " " +
                  styles[k][0] +
                  '"'
                : "") +
              '><path d="M300 300 L' +
              pt(a, r) +
              " A" +
              r +
              " " +
              r +
              " 0 0 1 " +
              pt(b, r) +
              ' Z"/><text x="' +
              x +
              '" y="' +
              y +
              '">' +
              k +
              "</text></g>";
          });
        if (axis || full) {
          for (const [j, k] of [..."iSCD"].entries()) {
            let a = (j * Math.PI) / 2;
            svg +=
              '<path d="M' +
              (full ? "300 300 L" : "") +
              pt(a, r) +
              " A293 293 0 0 1 " +
              pt(a + Math.PI / 2, r) +
              '" fill="none" stroke="' +
              palette[k] +
              '" stroke-width="' +
              (full ? 12 : 15) +
              '" pointer-events="none"/>';
          }
          if (full)
            svg +=
              '<circle cx="300" cy="300" r="18" fill="white" stroke="#ccc" pointer-events="none"/>';
          else
            (mode === 1
              ? [words[29], words[30], words[31], words[32]]
              : [words[33], words[34], words[35], words[36]]
            ).forEach((v, i) => {
              svg +=
                '<text font-size="' +
                (i % 2 ? 23 : 39) +
                '" x="' +
                (mode === 1 ? 300 : i < 2 ? 158 : 442) +
                '" y="' +
                ((mode === 1 ? (i < 2 ? 151 : 421) : 272) + (i % 2) * 63) +
                '">' +
                v +
                "</text>";
            });
        }
        el.innerHTML = svg + "</svg>";
        if (!active) return;
        const groups = [...el.querySelectorAll("g")],
          out = el.nextElementSibling;
        function pick(j) {
          const k = keys[j];
          groups.forEach((g, n) => g.setAttribute("aria-pressed", n === j));
          out.style.borderColor = palette[k[0]];
          out.innerHTML =
            "<strong>" +
            k +
            " · " +
            styles[k][0] +
            "</strong>　" +
            styles[k][1];
        }
        groups.forEach((g, j) => {
          g.onclick = () => pick(j);
          g.onkeydown = (e) => {
            if (["Enter", " "].includes(e.key)) {
              e.preventDefault();
              pick(j);
            }
          };
        });
        pick(keys.indexOf("D"));
      }
      root.querySelectorAll(".dg-diagram").forEach(diagram);
      openTab(location.hash === "#disc-styles" ? 3 : 0);
      window.addEventListener(
        "hashchange",
        () => {
          if (location.hash === "#disc-styles") openTab(3);
        },
        { signal },
      );
    })();
    (() => {
      const keys = [..."DISC"];
      function options(id, labels, render) {
        const root = document.getElementById(id),
          group = root.querySelector(".atlas-options");
        group.replaceChildren();
        labels.forEach((label, i) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = label;
          b.onclick = () => {
            for (const item of group.children)
              item.setAttribute("aria-pressed", String(item === b));
            render(root, i);
          };
          group.append(b);
        });
        group.firstElementChild.click();
      }
      const examples = [
        [[80, 75, 70, 60], words[37], words[38]],
        [[70, 70, 65, 50], words[39], words[40]],
        [[70, 60, 55, 50], words[41], words[42]],
      ];
      options("scores", [words[43], words[44], words[45]], (r, i) => {
        const [scores, title, body] = examples[i];
        r.querySelector(".atlas-bars").innerHTML = keys
          .map(
            (k, j) =>
              "<div><span>" +
              k +
              " " +
              words[46].split(" ")[j] +
              '</span><i aria-hidden="true" style="--score:' +
              scores[j] +
              "%;--key:" +
              getComputedStyle(
                document.getElementById("ds-" + k.toLowerCase()),
              ).getPropertyValue("--key") +
              '"></i><span>' +
              scores[j] +
              "</span></div>",
          )
          .join("");
        r.querySelector("h3").textContent = title;
        r.querySelector(".atlas-sheet p").textContent = body;
      });
    })();

    (() => {
      const el = scope.querySelector(".ds"),
        track = el.querySelector(".ds-track"),
        cards = [...track.children],
        pager = el.querySelector(".ds-pager"),
        prev = pager.firstElementChild,
        next = pager.lastElementChild;
      let index = 0;
      function sync() {
        const max = track.scrollWidth - track.clientWidth;
        index =
          max < 2
            ? 0
            : track.scrollLeft >= max - 2
              ? 3
              : Math.round(
                  track.scrollLeft /
                    (cards[1].offsetLeft - cards[0].offsetLeft),
                );
        prev.disabled = index === 0;
        next.disabled = index === 3;
        pager.querySelector("span").textContent = index + 1 + " / 4";
      }
      function show(i) {
        track.scrollTo({
          left: cards[i].offsetLeft - cards[0].offsetLeft,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }
      prev.onclick = () => show(Math.max(0, index - 1));
      next.onclick = () => show(Math.min(3, index + 1));
      track.addEventListener("scroll", sync, { passive: true, signal });
      window.addEventListener("resize", sync, { signal });
      sync();
    })();
  }
  if (kind === "sliders") {
    (() => {
      const letters = [..."DISC"],
        group = document.getElementById("ranges"),
        btns = [...scope.querySelectorAll(".tabs button")],
        panels = [...scope.querySelectorAll("#meaning section")],
        presets = [
          [63, 54, 48, 45],
          [63, 60, 57, 51],
          [63, 63, 60, 51],
          [63, 48, 51, 57],
        ];
      group.replaceChildren();
      const inputs = letters.map((l, i) => {
        const row = document.createElement("div");
        row.className = "score";
        row.style.setProperty(
          "--tone",
          ["#ad432b", "#905000", "#086655", "#254d94"][i],
        );
        row.innerHTML =
          '<label for="raw' +
          i +
          '">' +
          l +
          " " +
          [words[0], words[1], words[2], words[3]][i] +
          '</label><input type="range" min="15" max="75" step="1" id="raw' +
          i +
          '"><output for="raw' +
          i +
          '"></output>';
        group.append(row);
        let x = row.querySelector("input");
        x.oninput = () => {
          panels.forEach((p) => (p.hidden = true));
          document.getElementById("custom").hidden = false;
          btns.forEach((b) => b.setAttribute("aria-pressed", "false"));
          update();
        };
        return x;
      });

      function update() {
        const v = inputs.map((x) => +x.value),
          max = Math.max(...v),
          grouped = letters.filter((l, i) => max - v[i] <= 3),
          leaders = letters.filter((l, i) => max === v[i]);
        inputs.forEach((x, i) => {
          const n = +(((v[i] - 15) * 100) / 60).toFixed(2);
          x.nextElementSibling.textContent = n;
          x.setAttribute("aria-valuetext", n + words[5] + v[i]);
        });
        scope.querySelector(".verdict strong").textContent =
          leaders.join(words[6]) + (leaders.length > 1 ? words[7] : words[8]);
        scope.querySelector(".verdict p").textContent =
          grouped.length === 1
            ? words[9] + grouped[0] + words[10]
            : grouped.join(words[11]) + words[12] + grouped.length + words[13];
      }
      function select(i) {
        btns.forEach((b, k) => {
          b.setAttribute("aria-pressed", k === i);
          panels[k].hidden = k !== i;
          inputs[k].value = presets[i][k];
        });
        document.getElementById("custom").hidden = true;
        update();
      }
      btns.forEach((b, i) => (b.onclick = () => select(i)));
      select(0);
      scope
        .querySelector(".opening .jump")
        .addEventListener("click", () => select(1), { signal });
    })();
  }
  if (kind === "palette") {
    (() => {
      const names = [words[0], words[1], words[2], words[3]],
        pal = [
          ["#0aaa50", "#cc3844", "#009dcc", "#f2cf30"],
          ["#ae4127", "#a06100", "#006958", "#224d98"],
        ],
        buttons = [...scope.querySelectorAll(".choice button")];
      function show(n) {
        buttons.forEach((b, k) => b.setAttribute("aria-pressed", n === k));
        scope.querySelector(".legend-field").innerHTML = [
          ...(n ? "DISC" : "DiSC"),
        ]
          .map(
            (l, i) =>
              '<div style="background:' +
              pal[n][i] +
              ";color:" +
              (!n && i !== 1 ? "#07192c" : "white") +
              '"><b>' +
              l +
              "</b>" +
              names[i] +
              "</div>",
          )
          .join("");
        document.getElementById("keynote").textContent = n
          ? words[4]
          : words[5];
      }
      buttons.forEach((b, i) => (b.onclick = () => show(i)));
      show(0);
    })();
  }
  scope.dataset.ready = "true";
  return () => {
    handle.abort();
    delete scope.dataset.ready;
  };
}
