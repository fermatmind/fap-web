import theme from "@/components/tests/trio/iq-an-landing.module.css";
export function activate(locale, format, records) {
  const root = document.querySelector(".atlas-gallery");
  if (!root) return;
  const prefix = "/" + locale + "/learn/iq";
  const local = (zh, tw, en) =>
    locale === "zh" ? zh : locale === "en" ? en : tw;
  const controller = new AbortController();
  const listen = (target, type, handler, options = {}) =>
    target.addEventListener(type, handler, {
      ...(options === true ? { capture: true } : options),
      signal: controller.signal,
    });
  let resize;
  const lo = Number(root.querySelector("[data-score]")?.dataset.score);
  const init = () => {
    (function switcher() {
      for (const g of root.querySelectorAll("[data-choice]")) {
        const bs = [...g.querySelectorAll(":scope > .switch button")];
        const show = (i) =>
          bs.forEach((b, j) => {
            b.setAttribute("aria-pressed", i === j);
            document.getElementById(b.getAttribute("aria-controls")).hidden =
              i !== j;
          });
        bs.forEach((b, i) => (b.onclick = () => show(i)));
        show(0);
      }
    })();
    if (format === "practice") {
      (function exercise() {
        for (const g of root.querySelectorAll("[data-quiz]")) {
          const bs = [...g.querySelectorAll("[data-pick]")],
            out = g.querySelector("output"),
            hint = g.querySelector("details"),
            memory = g.querySelector("[data-hide]");
          function clear() {
            bs.forEach((b) => {
              b.className = "btn alt";
              b.setAttribute("aria-pressed", "false");
            });
            out.textContent = "";
            hint.open = false;
          }
          for (const b of bs)
            b.onclick = () => {
              clear();
              b.className = "btn";
              b.setAttribute("aria-pressed", "true");
              if (locale === "zh") {
                out.textContent =
                  (b.dataset.right === "true" ? "符合条件。" : "再核对一步。") +
                  b.dataset.pick;
              } else if (locale === "zh-TW") {
                out.textContent =
                  (b.dataset.right === "true" ? "答對了。" : "再想一下。") +
                  b.dataset.pick;
              } else {
                out.textContent =
                  (b.dataset.right === "true" ? "Correct. " : "Try again. ") +
                  b.dataset.pick;
              }
            };
          const cover = g.querySelector("[data-cover]");
          if (memory) {
            function reveal(on) {
              clear();
              g.querySelector("svg").parentElement.hidden = !on;
              cover.hidden = on;
              bs.forEach((b) => (b.disabled = on));
              g.querySelector("[data-options]").hidden = on;
              if (locale === "zh") {
                memory.textContent = on ? "记好了，遮住数字" : "再看一遍";
              } else if (locale === "zh-TW") {
                memory.textContent = on ? "記好了，遮住數字" : "再看一次";
              } else {
                memory.textContent = on
                  ? "Hide the digits"
                  : "Show digits again";
              }
            }
            memory.onclick = () => reveal(cover.hidden === false);
            reveal(true);
          }
          g.querySelector("[data-clear]").onclick = () => {
            clear();
            if (memory && !cover.hidden) memory.click();
          };
        }
      })();
      return;
    }
    (function connect(draw) {
      const svg = root.querySelector("svg[data-distribution]");
      if (!svg) return;
      let score = lo || (format === "overview" ? 115 : 130),
        sd = 15,
        w,
        l,
        r,
        axis;
      svg.setAttribute("role", "slider");
      svg.setAttribute("tabindex", "0");
      svg.setAttribute("cursor", "default");
      if (locale === "zh") {
        svg.setAttribute("aria-label", "正态分布示意，使用左右方向键调节分数");
      } else if (locale === "zh-TW") {
        svg.setAttribute("aria-label", "常態分配圖，可用左右方向鍵調整分數");
      } else {
        svg.setAttribute(
          "aria-label",
          "IQ distribution. Use left and right arrow keys to change the score.",
        );
      }
      function render() {
        w = Math.round(svg.getBoundingClientRect().width);
        if (w < 240) return;
        const g = draw(w, score, sd);
        l = g.l;
        r = g.r;
        axis = g.axis;
        svg.setAttribute("viewBox", "0 0 " + w + " " + g.h);
        svg.innerHTML = '<g pointer-events="none">' + g.s + "</g>";
        svg.setAttribute("aria-valuemin", 100 - 4 * sd);
        svg.setAttribute("aria-valuemax", 100 + 4 * sd);
        svg.setAttribute("aria-valuenow", score);
        svg.setAttribute("aria-valuetext", g.alt);
      }
      function set(n, scale, emit = false) {
        if (![15, 16, 24].includes(scale) || !Number.isFinite(n)) return;
        n = Math.max(100 - 4 * scale, Math.min(100 + 4 * scale, n));
        if (n === score && sd === scale) {
          if (emit)
            window.dispatchEvent(
              new CustomEvent("scorechange", { detail: { score, sd } }),
            );
          return;
        }
        score = n;
        sd = scale;
        render();
        if (emit)
          window.dispatchEvent(
            new CustomEvent("scorechange", { detail: { score, sd } }),
          );
      }
      listen(window, "scaleinput", (e) =>
        set(Number(e.detail.score), Number(e.detail.sd)),
      );
      function move(e, drag = false, preview = false) {
        const box = svg.getBoundingClientRect();
        if (!drag && e.clientY - box.top > axis + 42) return;
        set(
          Math.round(
            100 + sd * (((e.clientX - box.left - l) * 8) / (r - l) - 4),
          ),
          sd,
          format === "overview" || !preview,
        );
      }
      svg.onpointerdown = (e) => {
        if (
          e.button !== 0 ||
          e.clientY - svg.getBoundingClientRect().top > axis + 42
        )
          return;
        svg.setPointerCapture(e.pointerId);
        if (e.pointerType === "mouse") move(e, false, true);
      };
      svg.onpointermove = (e) => {
        if (e.pointerType === "mouse")
          move(
            e,
            svg.hasPointerCapture(e.pointerId),
            !svg.hasPointerCapture(e.pointerId),
          );
      };
      let start;
      listen(
        svg,
        "touchstart",
        (e) => {
          start = e.touches[0];
          if (start.clientY - svg.getBoundingClientRect().top > axis + 42)
            start = null;
        },
        { passive: true },
      );
      listen(
        svg,
        "touchmove",
        (e) => {
          if (!start || e.touches.length !== 1) return;
          const t = e.touches[0];
          if (
            Math.abs(t.clientX - start.clientX) >
            Math.abs(t.clientY - start.clientY)
          ) {
            if (e.cancelable) e.preventDefault();
            move(t, true);
          }
        },
        { passive: false },
      );
      svg.onpointerup = (e) => {
        if (svg.hasPointerCapture(e.pointerId)) move(e, true);
      };
      svg.onselectstart = () => false;
      svg.onkeydown = (e) => {
        const n = {
          Home: 100 - 4 * sd,
          End: 100 + 4 * sd,
          ArrowRight: score + 1,
          ArrowLeft: score - 1,
          ArrowUp: score + 1,
          ArrowDown: score - 1,
          PageUp: score + sd,
          PageDown: score - sd,
        }[e.key];
        if (n !== undefined) {
          e.preventDefault();
          set(n, sd, true);
        }
      };
      render();
      resize = new ResizeObserver(() => {
        if (Math.round(svg.getBoundingClientRect().width) !== w) render();
      });
      resize.observe(svg);
    })(function distribution(w, score, sd) {
      const small = w < 620,
        p = small ? 20 : 38,
        l = small ? 24 : 62,
        r = w - l,
        mid = w / 2;
      const top = small ? 121 : 112,
        axis = top + (small ? 154 : Math.min(278, w * 0.24));
      const cut = axis + (small ? 56 : 72),
        h = cut + (small ? 115 : 110);
      const gold = "#ffbf53",
        ice = "#94d8fc",
        white = "#f5f9ff",
        soft = "#bdd0e5";
      const text = (
        x,
        y,
        t,
        size,
        color = white,
        weight = 500,
        align = "start",
      ) =>
        '<text x="' +
        x +
        '" y="' +
        y +
        '" fill="' +
        color +
        '" font-size="' +
        size +
        '" text-anchor="' +
        align +
        '" font-weight="' +
        weight +
        '">' +
        t +
        "</text>";
      const path = (d, color, width = 1, a = 1, attrs = "") =>
        '<path d="' +
        d +
        '" fill="none" stroke="' +
        color +
        '" stroke-opacity="' +
        a +
        '" stroke-width="' +
        width +
        '" ' +
        attrs +
        "/>";
      const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
      const z = clamp((score - 100) / sd, -4, 4),
        X = (t) => l + ((t + 4) * (r - l)) / 8,
        Y = (t) => axis - (axis - top) * Math.exp((-t * t) / 2);
      const x = X(z),
        y = Y(z),
        num = +score.toFixed(2);
      // Approximation to Phi via the complementary error function. Symmetry keeps the small tail.
      const u = Math.abs(z) / Math.SQRT2,
        t = 1 / (1 + 0.5 * u);
      const tail =
        u === 0
          ? 0.5
          : 0.5 *
            t *
            Math.exp(
              -u * u -
                1.26551223 +
                t *
                  (1.00002368 +
                    t *
                      (0.37409196 +
                        t *
                          (0.09678418 +
                            t *
                              (-0.18628806 +
                                t *
                                  (0.27886807 +
                                    t *
                                      (-1.13520398 +
                                        t *
                                          (1.48851587 +
                                            t *
                                              (-0.82215223 +
                                                t * 0.17087277)))))))),
            );
      const pct = (z >= 0 ? 1 - tail : tail) * 100;
      const fmt = (v) =>
        format === "overview"
          ? v < 0.005
            ? "&lt;0.01%"
            : v > 99.995
              ? "&gt;99.99%"
              : v.toFixed(2) + "%"
          : v.toFixed(
              format === "range"
                ? num >= 150
                  ? 4
                  : num >= 140
                    ? 3
                    : 2
                : v < 0.1 || v > 99.9
                  ? 4
                  : 2,
            ) + "%";
      const left = fmt(pct),
        right = fmt(100 - pct);
      let s =
        '<defs><linearGradient id="night" x2=".92" y2="1"><stop stop-color="#123d65"/><stop offset=".55" stop-color="#0a2848"/><stop offset="1" stop-color="#081e38"/></linearGradient>';
      for (const [id, c, a] of [
        ["warm", gold, 0.85],
        ["cool", ice, 0.4],
      ])
        s +=
          '<linearGradient id="' +
          id +
          '" x2="0" y2="1"><stop stop-color="' +
          c +
          '" stop-opacity="' +
          a +
          '"/><stop offset="1" stop-color="' +
          c +
          '" stop-opacity=".06"/></linearGradient>';
      s +=
        '<clipPath id="left-area"><rect width="' +
        x +
        '" height="' +
        axis +
        '"/></clipPath></defs><rect width="' +
        w +
        '" height="' +
        h +
        '" rx="' +
        (small ? 18 : 25) +
        '" fill="url(#night)"/>';
      s += local(
        text(p, small ? 35 : 51, "智商分数分布", small ? 19 : 26, white, 700),
        text(p, small ? 35 : 51, "智商分數分布", small ? 19 : 26, white, 700),
        text(
          p,
          small ? 35 : 51,
          "IQ distribution",
          small ? 19 : 26,
          white,
          700,
        ),
      );
      s += local(
        text(
          small ? p : w - p,
          small ? 62 : 50,
          "理论正态分布   ·   均值 100   ·   标准差 " + sd,
          small ? 13 : 16,
          soft,
          500,
          small ? "start" : "end",
        ),
        text(
          small ? p : w - p,
          small ? 62 : 50,
          "常態分配 · 平均數 100 · 標準差 " + sd,
          small ? 13 : 16,
          soft,
          500,
          small ? "start" : "end",
        ),
        text(
          small ? p : w - p,
          small ? 62 : 50,
          "Normal model · Mean 100 · SD " + sd,
          small ? 13 : 16,
          soft,
          500,
          small ? "start" : "end",
        ),
      );
      for (let i = 0; i < 5; i++) {
        const gy = top + (i * (axis - top)) / 4;
        s += path(
          "M" + l + " " + gy + "H" + r,
          soft,
          1,
          i === 4 ? 0.55 : 0.2,
          i === 4 ? "" : 'stroke-dasharray="3 6"',
        );
      }
      let d = "M" + l + " " + Y(-4);
      for (let i = 1; i <= 200; i++) {
        const a = (i - 101) / 25,
          b = (i - 100) / 25,
          q = (r - l) / 600;
        const dy = (v) => (v * (axis - Y(v))) / 75;
        const f = (v) => +v.toFixed(3);
        d +=
          "C" +
          [X(a) + q, Y(a) + dy(a), X(b) - q, Y(b) - dy(b), X(b), Y(b)]
            .map(f)
            .join(" ");
      }
      const fill = d + "V" + axis + "H" + l + "Z";
      s +=
        '<path d="' +
        fill +
        '" fill="url(#cool)"/>' +
        path(d, ice, small ? 2 : 3, 1, 'data-line=""');
      s +=
        '<g clip-path="url(#left-area)"><path d="' +
        fill +
        '" fill="url(#warm)"/>' +
        path(d, gold, small ? 2.4 : 3.4) +
        "</g>";
      s += path(
        "M" + mid + " " + (top - 6) + "V" + axis,
        white,
        1.25,
        0.72,
        'stroke-dasharray="4 5"',
      );
      for (let i = -4; i <= 4; i++) {
        const gx = X(i),
          label = 100 + sd * i;
        s += path(
          "M" + gx + " " + (axis + 1) + "v" + (i === 0 ? 10 : 6),
          soft,
          1.25,
          0.7,
        );
        if (!small || i % 2 === 0)
          s += text(
            gx,
            axis + (small ? 30 : 37),
            label,
            small ? 13 : 16,
            i === 0 ? white : soft,
            i === 0 ? 700 : 500,
            "middle",
          );
      }
      const bw = small ? 74 : 92,
        bh = small ? 27 : 32,
        bx = clamp(x, p + bw / 2, w - p - bw / 2),
        by = top - (small ? 44 : 49);
      s += path(
        "M" + bx + " " + (by + bh) + "L" + x + " " + (top - 6) + "V" + axis,
        white,
        1.5,
        0.9,
        'data-cursor=""',
      );
      s +=
        '<rect x="' +
        (bx - bw / 2) +
        '" y="' +
        by +
        '" width="' +
        bw +
        '" height="' +
        bh +
        '" rx="' +
        bh / 2 +
        '" fill="' +
        gold +
        '"/>';
      s += local(
        text(
          bx,
          by + bh / 2 + (small ? 5 : 6),
          num + " 分",
          small ? 14 : 17,
          "#122b47",
          750,
          "middle",
        ),
        text(
          bx,
          by + bh / 2 + (small ? 5 : 6),
          num + " 分",
          small ? 14 : 17,
          "#122b47",
          750,
          "middle",
        ),
        text(
          bx,
          by + bh / 2 + (small ? 5 : 6),
          "IQ " + num,
          small ? 14 : 17,
          "#122b47",
          750,
          "middle",
        ),
      );
      s +=
        '<g data-marker="" transform="translate(' +
        x +
        " " +
        y +
        ')" fill="' +
        gold +
        '"><circle r="15" opacity=".2"/><circle r="' +
        (small ? 6 : 8) +
        '" stroke="white" stroke-width="2.75"/></g>';
      s += path("M0 " + cut + "H" + w, soft, 1, 0.2);
      const a = small ? p : w * 0.51,
        b = small ? mid + 12 : w * 0.76;
      if (!small) {
        s += local(
          text(
            p,
            cut + 42,
            num + " 分 · 人群占比",
            w < 760 ? 18 : 22,
            white,
            700,
          ),
          text(
            p,
            cut + 42,
            num + " 分 · 人口比例",
            w < 760 ? 18 : 22,
            white,
            700,
          ),
          text(
            p,
            cut + 42,
            num + " · Percentages",
            w < 760 ? 18 : 22,
            white,
            700,
          ),
        );
        s += local(
          text(p, cut + 76, "按正态分布模型估算。", w < 760 ? 14 : 16, soft),
          text(p, cut + 76, "依常態分配估算。", w < 760 ? 14 : 16, soft),
          text(p, cut + 76, "Normal model estimate", w < 760 ? 14 : 16, soft),
        );
      }
      s += path(
        "M" + (small ? mid : w * 0.73) + " " + (cut + 24) + "v62",
        soft,
        1,
        0.22,
      );
      for (const [tx, c, label, v] of [
        [a, gold, local("低于该分数", "低於該分數", "Below"), left],
        [b, ice, local("高于该分数", "高於該分數", "Above"), right],
      ]) {
        s +=
          '<circle cx="' +
          (tx + 5) +
          '" cy="' +
          (cut + 32) +
          '" r="5" fill="' +
          c +
          '"/>';
        s += text(tx + 18, cut + 37, label, small ? 13 : 15, soft);
        s += text(
          tx,
          cut + 78,
          v,
          small ? (w < 300 ? 20 : 24) : w < 830 ? 23 : 29,
          c,
          700,
        );
      }
      const alt = local(
        (
          num +
          " 分，均值 100，标准差 " +
          sd +
          "，理论上低于该分数的比例为 " +
          left +
          "，高于该分数的比例为 " +
          right
        )
          .replaceAll("&lt;", "小于")
          .replaceAll("&gt;", "大于"),
        num +
          " 分，平均數 100，標準差 " +
          sd +
          "，分數較低 " +
          left +
          "，分數較高 " +
          right,
        "IQ " +
          num +
          ", mean 100, SD " +
          sd +
          ", below " +
          left +
          ", above " +
          right,
      );
      return { s, h, l, r, axis, alt };
    });
    if (format === "overview") {
      (function explore(draw, cdf) {
        const el = root.querySelector("header figure svg");
        let left = 85,
          right = 115,
          active = null,
          pinned = false;
        const clamp = (n, l, r) => Math.max(l, Math.min(n, r));
        function render(a, b) {
          if (a === left && b === right) return;
          left = a;
          right = b;
          const { markup, alt } = draw(a, b, cdf);
          el.innerHTML = markup;
          el.setAttribute("aria-valuemax", 145 - (b - a));
          el.setAttribute("aria-valuenow", a);
          el.setAttribute("aria-valuetext", alt);
        }
        function value(e) {
          const box = el.getBoundingClientRect();
          return clamp(
            55 + (((e.clientX - box.left) * 560) / box.width - 37) / 5.4,
            55,
            145,
          );
        }
        function preview(n) {
          const start = Math.min(140, Math.floor((n + 0.15) / 5) * 5);
          render(start, start + 5);
        }
        function move(e) {
          if (active) {
            if (e.pointerId !== active.id) return;
            const n = Math.round(value(e)),
              a = active.start;
            if (n !== a) {
              active.drag = true;
              render(Math.min(a, n), Math.max(a, n));
            } else if (active.drag) preview(n);
          } else if (!pinned && e.pointerType === "mouse" && !e.buttons)
            preview(value(e));
        }
        el.onpointermove = move;
        el.onpointerdown = (e) => {
          if (active || e.button !== 0) return;
          pinned = false;
          active = {
            id: e.pointerId,
            start: Math.round(value(e)),
            x: e.clientX,
            y: e.clientY,
            drag: false,
          };
          el.setPointerCapture(e.pointerId);
          preview(value(e));
        };
        listen(
          el,
          "touchmove",
          (e) => {
            if (!active || e.touches.length !== 1) return;
            const t = e.touches[0];
            if (
              e.cancelable &&
              Math.abs(t.clientX - active.x) > Math.abs(t.clientY - active.y)
            )
              e.preventDefault();
          },
          { passive: false },
        );
        el.onpointerup = (e) => {
          if (!active || e.pointerId !== active.id) return;
          move(e);
          pinned = active.drag;
          active = null;
        };
        el.onpointercancel = el.onlostpointercapture = (e) => {
          if (active?.id === e.pointerId) active = null;
        };
        el.onpointerleave = () => {
          if (!active) pinned = false;
        };
        el.onselectstart = () => false;
        el.onkeydown = (e) => {
          const width = right - left;
          const step = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: 1,
            ArrowDown: -1,
            PageUp: 5,
            PageDown: -5,
            Home: -90,
            End: 90,
          }[e.key];
          if (e.key === "Escape") {
            pinned = false;
            render(85, 115);
            return;
          }
          if (step === undefined) return;
          e.preventDefault();
          if (e.shiftKey) render(left, clamp(right + step, left + 1, 145));
          else if (e.altKey) render(clamp(left + step, 55, right - 1), right);
          else {
            const a = clamp(left + step, 55, 145 - width);
            render(a, a + width);
          }
        };
      })(
        function interval(left, right, cdf) {
          const area = (cdf(right) - cdf(left)).toFixed(2);
          const X = (n) => 280 + (n - 100) * 5.4,
            Y = (n) => 268 - 151 * Math.exp(-0.5 * ((n - 100) / 15) ** 2);
          const path = Array.from({ length: 181 }, (_, i) => {
            let n = 55 + i / 2;
            return X(n) + " " + Y(n).toFixed(2);
          }).join(" L");
          const ink = "#f6faff",
            gold = "#ffc15b",
            soft = "#c1d5eb",
            ice = "#91caff";
          const text = (
            x,
            y,
            s,
            size,
            color = ink,
            weight = 500,
            anchor = "start",
          ) =>
            '<text x="' +
            x +
            '" y="' +
            y +
            '" font-size="' +
            size +
            '" fill="' +
            color +
            '" font-weight="' +
            weight +
            '" text-anchor="' +
            anchor +
            '">' +
            s +
            "</text>";
          const stroke = (d, color, width, attrs = "") =>
            '<path d="' +
            d +
            '" fill="none" stroke="' +
            color +
            '" stroke-width="' +
            width +
            '" ' +
            attrs +
            "/>";
          const shape = "M" + path + "V268H37Z";
          const markup =
            '<defs><linearGradient id="iqNight" x2=".95" y2="1"><stop stop-color="#143f6c"/><stop offset="1" stop-color="#081e37"/></linearGradient><linearGradient id="iqBand" x2="0" y2="1"><stop stop-color="#ffb641" stop-opacity=".84"/><stop offset="1" stop-color="#fba645" stop-opacity=".12"/></linearGradient><clipPath id="iqWindow"><rect x="' +
            X(left) +
            '" width="' +
            (right - left) * 5.4 +
            '" height="270"/></clipPath></defs>' +
            '<rect width="560" height="342" rx="22" fill="url(#iqNight)"/>' +
            local(
              text(32, 39, "IQ 分数区间", 17, soft) +
                text(32, 83, left + "–" + right + " 分", 35, ink, 680),
              text(32, 39, "IQ 分數範圍", 17, soft) +
                text(32, 83, left + "–" + right + " 分", 35, ink, 680),
              text(32, 39, "IQ range", 17, soft) +
                text(32, 83, left + "–" + right + "", 35, ink, 680),
            ) +
            local(
              text(528, 39, "理论占比", 17, soft, 500, "end") +
                text(529, 84, area + "%", 41, gold, 700, "end"),
              text(528, 39, "理論占比", 17, soft, 500, "end") +
                text(529, 84, area + "%", 41, gold, 700, "end"),
              text(528, 39, "Share of scores", 17, soft, 500, "end") +
                text(529, 84, area + "%", 41, gold, 700, "end"),
            ) +
            [118, 168, 218, 268]
              .map((y) =>
                stroke(
                  "M37 " + y + "H523",
                  "#b6d3f4",
                  1,
                  'stroke-opacity=".22" stroke-dasharray="3 6"',
                ),
              )
              .join("") +
            '<path d="' +
            shape +
            '" fill="#81beff" opacity=".12"/>' +
            stroke("M" + path, ice, 2.8) +
            '<g clip-path="url(#iqWindow)"><path d="' +
            shape +
            '" fill="url(#iqBand)"/>' +
            stroke("M" + path, gold, 3.6) +
            "</g>" +
            stroke(
              "M280 117V268",
              ink,
              1.3,
              'stroke-dasharray="4 6" opacity=".75"',
            ) +
            stroke("M37 282H523", "#557596", 3) +
            stroke("M" + X(left) + " 282H" + X(right), gold, 4) +
            Array.from({ length: 17 }, (_, i) => 60 + i * 5)
              .map((n) =>
                stroke(
                  "M" + X(n) + " 278v8",
                  n >= left && n <= right ? gold : soft,
                  1.5,
                ),
              )
              .join("") +
            [55, 70, 85, 100, 115, 130, 145]
              .map(
                (n) =>
                  '<circle cx="' +
                  X(n) +
                  '" cy="282" r="3.5" fill="' +
                  (n >= left && n <= right ? gold : soft) +
                  '"/>' +
                  text(
                    X(n),
                    316,
                    n,
                    18,
                    n === left || n === right ? gold : soft,
                    600,
                    "middle",
                  ),
              )
              .join("") +
            [left, right]
              .map(
                (n) =>
                  stroke(
                    "M" + X(n) + " " + Y(n) + "V282",
                    "#fff",
                    1.5,
                    'opacity=".85"',
                  ) +
                  '<circle cx="' +
                  X(n) +
                  '" cy="' +
                  Y(n) +
                  '" r="14" fill="' +
                  gold +
                  '" opacity=".21"/>' +
                  [Y(n), 282]
                    .map(
                      (y) =>
                        '<circle cx="' +
                        X(n) +
                        '" cy="' +
                        y +
                        '" r="6.5" stroke="#fff" stroke-width="2" fill="' +
                        gold +
                        '"/>',
                    )
                    .join(""),
              )
              .join("");
          return local(
            {
              markup,
              alt: left + " 至 " + right + " 分，理论占比 " + area + "%",
            },
            {
              markup,
              alt: left + " 至 " + right + " 分，理論占比 " + area + "%",
            },
            { markup, alt: left + " to " + right + ", share " + area + "%" },
          );
        },
        function percentile(n) {
          const z = (n - 100) / 15;
          let t = z,
            s = t;
          for (let i = 1; i < 80; i++) {
            t *= (z * z) / (2 * i + 1);
            s += t;
          }
          return (
            50 + (100 * s * Math.exp((-z * z) / 2)) / Math.sqrt(2 * Math.PI)
          );
        },
      );
      (function lookup(read) {
        const out = root.querySelector("#reading");
        listen(window, "scorechange", (e) => {
          out.innerHTML = read(e.detail.score);
        });
        window.dispatchEvent(
          new CustomEvent("scaleinput", { detail: { score: 115, sd: 15 } }),
        );
      })(function read(n) {
        const percentile = function percentile(n) {
          const z = (n - 100) / 15;
          let t = z,
            s = t;
          for (let i = 1; i < 80; i++) {
            t *= (z * z) / (2 * i + 1);
            s += t;
          }
          return (
            50 + (100 * s * Math.exp((-z * z) / 2)) / Math.sqrt(2 * Math.PI)
          );
        };
        const v = percentile(n),
          other = n > 145 ? n - 10 : n + 10;
        const count = (x) =>
          local(
            x < 0.5
              ? "不足 1 人"
              : x > 9999.5
                ? "超过 9,999 人"
                : "约有 " + Math.round(x).toLocaleString("zh-CN") + " 人",
            x < 0.5
              ? "不到 1 人"
              : x > 9999.5
                ? "超過 9,999 人"
                : "約有 " + Math.round(x).toLocaleString("zh-TW") + " 人",
            x < 0.5
              ? "fewer than 1"
              : x > 9999.5
                ? "over 9,999"
                : "about " + Math.round(x).toLocaleString("en-US"),
          );
        const share = Math.abs(v - percentile(other));
        return local(
          "<h3>" +
            n +
            " 分 · 第 " +
            v.toFixed(n < 45 || n > 155 ? 4 : 2) +
            " 百分位</h3><p>按模型估算，每 1 万人中，" +
            count(v * 100) +
            "的 IQ 低于 " +
            n +
            " 分，" +
            count((100 - v) * 100) +
            "的 IQ 高于 " +
            n +
            " 分。</p><p>IQ 在 " +
            Math.min(n, other) +
            " 至 " +
            Math.max(n, other) +
            " 分之间的人约占 " +
            share.toFixed(share < 0.1 ? 4 : 2) +
            "%。同样是 10 分的区间，越接近平均值，包含的人越多。</p>",
          "<h3>IQ " +
            n +
            " · PR " +
            v.toFixed(v < 0.1 || v > 99.9 ? 4 : 2) +
            "</h3><p>每萬人中，" +
            count(v * 100) +
            "低於 " +
            n +
            " 分，" +
            count((100 - v) * 100) +
            "高於 " +
            n +
            " 分。</p><p>分數介於 " +
            Math.min(n, other) +
            " 到 " +
            Math.max(n, other) +
            " 分的人約占 " +
            share.toFixed(share < 0.1 ? 4 : 2) +
            "%。同樣相差 10 分，愈接近平均數，涵蓋的人愈多。</p>",
          "<h3>IQ " +
            n +
            " · Percentile " +
            v.toFixed(v < 0.1 || v > 99.9 ? 4 : 2) +
            "</h3><p>Out of 10,000 people, " +
            count(v * 100) +
            " would score below " +
            n +
            " and " +
            count((100 - v) * 100) +
            " above it.</p><p>About " +
            share.toFixed(share < 0.1 ? 4 : 2) +
            "% fall between " +
            Math.min(n, other) +
            " and " +
            Math.max(n, other) +
            ". A ten-point interval covers more people near the mean.</p>",
        );
      });
    }
    if (format === "range") {
      (function interact(lo, hi, stats) {
        const q = (s) => root.querySelector(s),
          all = (s) => Array.from(root.querySelectorAll(s));
        const graph = q("[data-distribution]"),
          jump = q("#read-score"),
          entries = all("[data-score]");
        let selected = lo;
        const draw = (n) =>
          window.dispatchEvent(
            new CustomEvent("scaleinput", { detail: { score: n, sd: 15 } }),
          );
        function display(n) {
          const [below, above, one, hundred] = stats[n - lo];
          const base = Number(q("#people").dataset.base || 100);
          const labels = [
            n,
            below,
            above + "%",
            lo < 120 ? hundred + " / 100" : "1 / " + one,
          ];
          all("[data-metric]").forEach((el, i) => (el.textContent = labels[i]));
          if (locale === "zh") {
            q("#metrics").setAttribute(
              "aria-label",
              "IQ " +
                n +
                "，第 " +
                below +
                " 百分位，前 " +
                above +
                "%，每 " +
                base +
                " 人约有 " +
                hundred +
                " 人更高",
            );
          } else if (locale === "zh-TW") {
            q("#metrics").setAttribute(
              "aria-label",
              "IQ " +
                n +
                "，第 " +
                below +
                " 百分等級，前 " +
                above +
                "%，每 " +
                base +
                " 人約有 " +
                hundred +
                " 人更高",
            );
          } else {
            q("#metrics").setAttribute(
              "aria-label",
              "IQ " + n + ", percentile " + below + ", top " + above + "%",
            );
          }
          q("#dot-total").textContent = hundred;
          q("#dot-score").textContent = n;
          if (q("#dot-rest")) q("#dot-rest").textContent = base - hundred;
          if (locale === "zh") {
            q("#dot-caption").textContent =
              lo < 120
                ? "每 100 人中，约有 " + hundred + " 人高于 " + n + " 分"
                : "每 " + one + " 人中，约有 1 人高于 " + n + " 分";
          } else if (locale === "zh-TW") {
            q("#dot-caption").textContent =
              lo < 120
                ? "每 100 人中，約有 " + hundred + " 人高於 " + n + " 分"
                : "每 " + one + " 人中，約有 1 人高於 " + n + " 分";
          } else {
            q("#dot-caption").textContent =
              Number(n) < 120
                ? hundred + " in " + base + " above IQ " + n
                : "1 in " + one + " above IQ " + n;
          }
          if (locale === "zh") {
            q("#people").setAttribute(
              "aria-label",
              base + " 人中约 " + hundred + " 人高于 " + n + " 分",
            );
          } else if (locale === "zh-TW") {
            q("#people").setAttribute(
              "aria-label",
              base + " 人中約 " + hundred + " 人高於 " + n + " 分",
            );
          } else {
            q("#people").setAttribute(
              "aria-label",
              hundred + " in " + base + " above IQ " + n,
            );
          }
          all("#people circle").forEach((el, i) =>
            el.setAttribute(
              "fill",
              i < hundred
                ? "#2354ee"
                : base === 100
                  ? "#dce6f7"
                  : "transparent",
            ),
          );
          all("[data-pick-score]").forEach((el) =>
            el.setAttribute("aria-pressed", Number(el.dataset.pickScore) === n),
          );
          const read = q("#people-read");
          read.href = "#score-" + n;
          if (locale === "zh") {
            read.textContent = "阅读 " + n + " 分解读 ↓";
          } else if (locale === "zh-TW") {
            read.textContent = "閱讀 " + n + " 分解讀 ↓";
          } else {
            read.textContent = "Read IQ " + n + " ↓";
          }
          jump.href = "#score-" + n;
          if (locale === "zh") {
            jump.textContent = "查看 " + n + " 分解读 ↓";
          } else if (locale === "zh-TW") {
            jump.textContent = "查看 " + n + " 分解讀 ↓";
          } else {
            jump.textContent = "Read IQ " + n + " ↓";
          }
        }
        function choose(n, write = true) {
          if (n < lo || n > hi || !Number.isInteger(n)) return;
          root.dataset.readerState = "#score-" + n;
          selected = n;
          draw(n);
          display(n);
          entries.forEach((el) => {
            const a = q('[data-row="' + el.dataset.score + '"]');
            if (+el.dataset.score === n) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
          if (write && location.hash !== "#score-" + n)
            history.replaceState(null, "", "#score-" + n);
        }
        function open(n) {
          choose(n);
          const el = q("#score-" + n);
          window.scrollTo({
            top: scrollY + el.getBoundingClientRect().top - 74,
            behavior: "instant",
          });
        }
        function route() {
          const el = document.getElementById(location.hash.slice(1));
          if (el?.hasAttribute("data-score")) open(+el.dataset.score);
          else if (history.state?.score) choose(history.state.score, false);
          else if (!location.hash) choose(lo, false);
        }
        all('[data-score] a[href^="#"]').forEach((a) =>
          listen(a, "click", (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (
              document
                .getElementById(a.hash.slice(1))
                ?.hasAttribute("data-score")
            )
              return;
            e.preventDefault();
            const n = Number(a.closest("[data-score]").dataset.score);
            choose(n, false);
            const target = document.getElementById(a.hash.slice(1));
            history.pushState({ score: n }, "", a.hash);
            window.scrollTo({
              top: scrollY + target.getBoundingClientRect().top - 76,
              behavior: "instant",
            });
          }),
        );
        all("[data-pick-score]").forEach(
          (b) => (b.onclick = () => choose(+b.dataset.pickScore)),
        );
        all(
          '#people-read,[data-row],.lead .jump a,[data-score] nav a[href^="#score-"]',
        ).forEach(
          (a) =>
            (a.onclick = (e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              open(Number(a.hash.slice(7)));
            }),
        );
        jump.onclick = (e) => {
          if (!e.metaKey && !e.ctrlKey) {
            e.preventDefault();
            open(selected);
          }
        };
        listen(window, "hashchange", route);
        listen(window, "scorechange", (e) => {
          const n = Number(e.detail.score);
          if (n >= lo && n <= hi) choose(n);
          else draw(selected);
        });
        listen(graph, "pointerleave", () => draw(selected));
        listen(graph, "pointercancel", () => draw(selected));
        listen(
          graph,
          "keydown",
          (e) => {
            const n = {
              Home: lo,
              End: hi,
              ArrowLeft: selected - 1,
              ArrowDown: selected - 1,
              ArrowRight: selected + 1,
              ArrowUp: selected + 1,
              PageUp: hi,
              PageDown: lo,
            }[e.key];
            if (n !== undefined) {
              e.preventDefault();
              e.stopImmediatePropagation();
              choose(Math.max(lo, Math.min(hi, n)));
            }
          },
          true,
        );
        choose(lo, false);
        route();
      })(lo, lo + records.length - 1, records);
    }
    if (format === "calculator") {
      (function setup(model) {
        const L = (t, e) => (locale === "en" ? e : t);
        const { scales, cdf, inverse, fmt, stats, url, compare } = model();
        const q = (s) => root.querySelector(s),
          all = (s) => [...root.querySelectorAll(s)];
        const v = q("#number"),
          graph = q("svg[data-distribution]"),
          err = q("#error");
        let mode = 0,
          sd = 15,
          z = 2,
          valid = true,
          locked = 130;
        const val = (m = mode) => [100 + sd * z, cdf(z), cdf(-z)][m];
        const draw = () =>
          window.dispatchEvent(
            new CustomEvent("scaleinput", { detail: { score: locked, sd } }),
          );
        const mark = (sel, key, x) =>
          all(sel).forEach((b) =>
            b.setAttribute("aria-pressed", Number(b.dataset[key]) === x),
          );
        function show() {
          valid = true;
          err.textContent = "";
          v.setAttribute("aria-invalid", "false");
          for (const k of ["#result", "#switch", "#curve", "#answer"])
            q(k).hidden = false;
          const n = 100 + sd * z,
            r = stats(z),
            s = fmt(n),
            higher = r.top + "%",
            text = local(
              "IQ " +
                s +
                "（SD " +
                sd +
                "）约为第 " +
                r.pr +
                " 百分位，约有 " +
                higher +
                " 的人得分更高。",
              "IQ " +
                s +
                "（SD " +
                sd +
                "）約為 PR " +
                r.pr +
                "，約有 " +
                higher +
                " 的人分數更高。",
              "IQ " +
                s +
                " (SD " +
                sd +
                ") is at percentile " +
                r.pr +
                ". About " +
                higher +
                " score higher.",
            );
          locked = n;
          draw();
          root.dataset.readerState =
            "#calculator?" +
            new URLSearchParams({ mode, sd, value: fmt(val(), 10) });
          q("#answer").textContent = text;
          const eq = 100 + 15 * z;
          const threshold = (x) => Math.ceil(x - 1e-9);
          const target = mode ? threshold(eq) : Math.round(eq);
          const exact = Math.abs(eq - target) < 1e-8;
          const detail = q("#detail");
          if (locale === "zh") {
            const band =
              z < -1
                ? "较低"
                : z < 0
                  ? "均值下方"
                  : z === 0
                    ? "均值"
                    : z < 1
                      ? "均值上方"
                      : z < 2
                        ? "较高"
                        : "很高";
            const low = z < 0,
              share = low ? 100 - r.high : r.high;
            const base =
              share < 0.1
                ? 100000
                : share < 1
                  ? 10000
                  : share < 10
                    ? 1000
                    : 100;
            const count = Math.round((base * share) / 100),
              direction = low ? "更低" : "更高";
            const people =
              "每 " +
              base.toLocaleString("zh-CN") +
              " 人中，约有 " +
              count +
              " 人得分" +
              direction +
              "。";
            const rare = share <= 10;
            const fields = [
              s,
              r.pr,
              band,
              rare ? "1 / " + Math.round(100 / share) : count + " / " + base,
            ];
            all("#result .sequence b").forEach(
              (el, i) => (el.textContent = fields[i]),
            );
            q("#rarity").textContent = "得分" + direction + "者约占";
            q("#summary").textContent =
              mode === 0
                ? "智商 " + s + " 分是什么水平？"
                : (mode === 1
                    ? "第 " + r.pr + " 百分位"
                    : "前 " + r.top + "%") + " 对应多少 IQ？";
            const rank =
              "按平均值 100、标准差 " +
              sd +
              " 估算，IQ " +
              s +
              " 约超过 " +
              r.pr +
              "% 的人，" +
              (low ? "位于后 " + r.pr : "位于前 " + r.top) +
              "%。";
            const delta = fmt(Math.abs(n - 100));
            const context =
              z < -2
                ? "这个分数低于平均值超过两个标准差。若报告接近测验下限，请先核对常模和可报告的最低分。"
                : z < -1
                  ? "与平均值相差 " +
                    delta +
                    " 分。想了解日常需要哪些支持，还要结合具体任务和生活表现。"
                  : z < 0
                    ? "虽然低于 100，仍在平均值上下一个标准差以内。这个排名不能直接换算为班级名次。"
                    : z === 0
                      ? "100 是量尺的中心。约一半的人得分较低，并不表示一半的人恰好得 100 分。"
                      : z < 1
                        ? "高出平均值 " +
                          delta +
                          " 分，距平均值不到一个标准差。排名描述你和参照群体的关系，不能用来推算答对了几题。"
                        : z < 2
                          ? "在这把量尺上，前 10% 和前 5% 的分界分别约为 " +
                            fmt(100 + sd * inverse(90)) +
                            " 和 " +
                            fmt(100 + sd * inverse(95)) +
                            " 分。"
                          : z < 3
                            ? "前 2% 的分界约为 " +
                              fmt(100 + sd * inverse(98)) +
                              " 分。" +
                              (r.high > 2
                                ? "即使百分位取整后显示 98，也可能还差一点。"
                                : "这项理论排名不代表已满足某个组织的入会要求。")
                            : "这个分数至少高出平均值三个标准差。越接近测验上限，越要核对高分常模和报告中的置信区间。";
            q("#meaning").textContent = rank + people;
            q("#interpret").textContent = mode
              ? "按 SD " +
                sd +
                " 计算，达到这一排名的最低整数分是 " +
                threshold(n) +
                " 分。" +
                (sd !== 15
                  ? "换到 SD 15，等效分数约为 " +
                    fmt(eq) +
                    "，最低整数分是 " +
                    target +
                    " 分。"
                  : "") +
                "分界用未取整的数值计算。"
              : context;
            const ok = target >= 70 && target <= 160;
            detail.href = ok ? url(target) : prefix + "#ranges";
            detail.textContent = ok
              ? (sd !== 15 && mode === 0
                  ? "换到 SD 15 约为 " + fmt(eq) + " 分，"
                  : "") +
                (mode ? "查看达标分数" : exact ? "查看" : "查看相邻整数") +
                " " +
                target +
                " 分解读" +
                (sd !== 15 ? "（SD 15）" : "") +
                " →"
              : "查看智商分数区间与人群占比 →";
          } else {
            const delta = fmt(Math.abs(n - 100)),
              low = z < 0,
              share = low ? 100 - r.high : r.high;
            const base =
              share < 0.1
                ? 100000
                : share < 1
                  ? 10000
                  : share < 10
                    ? 1000
                    : 100;
            const count = Math.round((base * share) / 100),
              direction = low ? L("較低", "lower") : L("較高", "higher");
            const band =
              z < -1
                ? L("較低", "Low")
                : z < 0
                  ? L("平均以下", "Below mean")
                  : z === 0
                    ? L("平均", "Mean")
                    : z < 1
                      ? L("平均以上", "Above mean")
                      : z < 2
                        ? L("較高", "High")
                        : L("很高", "Very high");
            const fields = [
              s,
              r.pr,
              band,
              share <= 10.00000001
                ? "1 / " + Math.round(100 / share)
                : count + " / " + base,
            ];
            all("#result .sequence b").forEach(
              (el, i) => (el.textContent = fields[i]),
            );
            q("#rarity").textContent = L(
              "分數" + direction + "者約占",
              "Score " + direction,
            );
            q("#summary").textContent =
              mode === 0
                ? L(
                    "智商 " + s + " 是什麼程度？",
                    "What does an IQ of " + s + " mean?",
                  )
                : mode === 1
                  ? L(
                      "PR " + r.pr + " 相當於智商幾分？",
                      "What IQ corresponds to percentile " + r.pr + "?",
                    )
                  : L(
                      "排前 " + r.top + "% 需要幾分？",
                      "What IQ puts you in the top " + r.top + "%?",
                    );
            const label = base.toLocaleString("en-US");
            const rank = L(
              "以平均數 100、標準差 " +
                sd +
                " 估算，IQ " +
                s +
                " 約為 PR " +
                r.pr +
                "，落在" +
                (low ? "後 " + r.pr : "前 " + r.top) +
                "%。每 " +
                label +
                " 人中，約有 " +
                count +
                " 人分數" +
                direction +
                "。",
              "With a mean of 100 and SD of " +
                sd +
                ", IQ " +
                s +
                " is in the " +
                (low ? "bottom " + r.pr : "top " + r.top) +
                "%. About " +
                count +
                " in " +
                label +
                " score " +
                direction +
                ".",
            );
            const cut = (p) => fmt(100 + sd * inverse(p));
            const context =
              z < -2
                ? L(
                    "這個分數比平均數低超過兩個標準差。若已接近量表下限，請確認最低可報分數與適用常模。",
                    "This is more than two standard deviations below the mean. Check the test floor and the norms used at the lower end.",
                  )
                : z < -1
                  ? L(
                      "比平均數低 " +
                        delta +
                        " 分。評估生活中需要哪些協助，還要看當事人在具體情境中的表現。",
                      "This is " +
                        delta +
                        " points below the mean. Everyday support needs depend on how someone manages specific tasks.",
                    )
                  : z < 0
                    ? L(
                        "雖然低於 100 分，與平均數的差距仍在一個標準差內。班級排名要看班上同學的成績。",
                        "This falls within one standard deviation of the mean. A class rank would require scores from that specific class.",
                      )
                    : z === 0
                      ? L(
                          "平均數為 100，約有一半的人低於這個分數。單看 PR 50 無法得知有多少人剛好拿到 100 分。",
                          "Half of the distribution falls below 100. The percentile alone cannot tell you how many people received exactly 100.",
                        )
                      : z < 1
                        ? L(
                            "高出平均數 " +
                              delta +
                              " 分，差距不到一個標準差。要知道答對幾題，請查看答題紀錄。",
                            "This is " +
                              delta +
                              " points above the mean, less than one standard deviation. Check your answer sheet for the number correct.",
                          )
                        : z < 2
                          ? L(
                              "這把量尺的前一成門檻約為 " +
                                cut(90) +
                                " 分，前 5% 則約為 " +
                                cut(95) +
                                " 分。",
                              "The top 10% starts at about " +
                                cut(90) +
                                " on this scale. For the top 5%, the cutoff is " +
                                cut(95) +
                                ".",
                            )
                          : z < 3
                            ? L(
                                "前 2% 的分界約為 " + cut(98) + " 分。",
                                "The top 2% begins at about " + cut(98) + ". ",
                              ) +
                              (r.high > 2
                                ? L(
                                    "若只看取整後的 PR 值，容易誤判是否達標。",
                                    "Rounding a percentile to 98 can hide a small shortfall.",
                                  )
                                : L(
                                    "申請資格請以採認單位的規定為準。",
                                    "Eligibility depends on the specific tests and scores an organization accepts.",
                                  ))
                            : L(
                                "至少高出平均數三個標準差。接近測驗上限時，請留意高分常模與信賴區間。",
                                "This is at least three standard deviations above the mean. Near a test ceiling, check the high-end norms and confidence interval.",
                              );
            q("#meaning").textContent = rank;
            q("#interpret").textContent = mode
              ? L(
                  "以 SD " +
                    sd +
                    " 計算，達到這個排名的最低整數分數為 " +
                    threshold(n) +
                    " 分。",
                  "The lowest whole score meeting this cutoff on SD " +
                    sd +
                    " is " +
                    threshold(n) +
                    ". ",
                ) +
                (sd !== 15
                  ? L(
                      "改用 SD 15 約為 " +
                        fmt(eq) +
                        " 分，整數從 " +
                        target +
                        " 分起。",
                      "On SD 15 the cutoff is about " +
                        fmt(eq) +
                        ", so the first whole score is " +
                        target +
                        ". ",
                    )
                  : "") +
                L("門檻以未取整的數值判定。", "Cutoffs use unrounded values.")
              : context;
            const ok = target >= 70 && target <= 160;
            detail.href = ok ? url(target) : prefix + "#ranges";
            detail.textContent = ok
              ? (sd !== 15 && !mode
                  ? L(
                      "換成 SD 15 約為 " + fmt(eq) + " 分，",
                      "SD 15 equivalent ≈ " + fmt(eq) + ". ",
                    )
                  : "") +
                (mode
                  ? L("看達標分數 ", "First qualifying score: IQ ")
                  : exact
                    ? L("看 IQ ", "Explore IQ ")
                    : L("看相近分數 ", "Nearest score: IQ ")) +
                target +
                L(" 的解讀", "") +
                (sd !== 15 ? " (SD 15)" : "") +
                " →"
              : L("看智商分布→", "IQ distribution →");
          }
          q("#same0").innerHTML = compare(z, sd, false);
          q("#same1").innerHTML = compare(z, sd, true);
          if (locale === "zh") {
            q("#compareLead").textContent =
              "当前为 SD " +
              sd +
              " 的 " +
              s +
              " 分。保持第 " +
              r.pr +
              " 百分位，三把量尺分别对应 " +
              scales.map((d) => fmt(100 + d * z)).join("、") +
              " 分。" +
              (Math.abs(z) < 1e-10
                ? "平均值相同时，100 分在三把量尺上都对应第 50 百分位。"
                : "如果保持分数不变，标准差越大，这个分数的排名越接近中间。");
          } else if (locale === "zh-TW") {
            q("#compareLead").textContent =
              L("固定 PR " + r.pr + "，", "At percentile " + r.pr + ", ") +
              scales
                .map(
                  (d) => "SD " + d + L(" 約為 ", " ≈ IQ ") + fmt(100 + d * z),
                )
                .join(L("、", ", ")) +
              L("。", ".") +
              (Math.abs(z) < 1e-10
                ? L(
                    "三種量尺的平均數都是 100。",
                    " All three scales share a mean of 100.",
                  )
                : L(
                    "如果固定分數，標準差愈大，排名愈接近 PR 50。",
                    " For a fixed IQ, a larger SD moves the rank closer to the median.",
                  ));
          } else {
            q("#compareLead").textContent =
              L("固定 PR " + r.pr + "，", "At percentile " + r.pr + ", ") +
              scales
                .map(
                  (d) => "SD " + d + L(" 約為 ", " ≈ IQ ") + fmt(100 + d * z),
                )
                .join(L("、", ", ")) +
              L("。", ".") +
              (Math.abs(z) < 1e-10
                ? L(
                    "三種量尺的平均數都是 100。",
                    " All three scales share a mean of 100.",
                  )
                : L(
                    "如果固定分數，標準差愈大，排名愈接近 PR 50。",
                    " For a fixed IQ, a larger SD moves the rank closer to the median.",
                  ));
          }
          q("#shareStatus").textContent = "";
          mark("[data-quick]", "quick", +s);
        }
        function sync() {
          mark("[data-mode]", "mode", mode);
          mark("[data-sd]", "sd", sd);
          if (locale === "zh") {
            q("#unit").textContent = ["IQ 分数", "百分位 PR", "前几％"][mode];
          } else if (locale === "zh-TW") {
            q("#unit").textContent = ["智商分數", "百分等級 PR", "前幾％"][
              mode
            ];
          } else {
            q("#unit").textContent = ["IQ score", "Percentile", "Top %"][mode];
          }
          v.value = fmt(val(), mode === 0 ? 2 : 4);
          show();
        }
        function input() {
          const raw = v.value.trim().normalize("NFKC"),
            n = Number(raw.replace(/%$/, ""));
          let problem = "";
          if (!/^(?:\d+(?:\.\d*)?|\.\d+)%?$/.test(raw) || !Number.isFinite(n))
            problem = local(
              "请输入一个数字，例如 " + [130, 98, 2][mode] + "。",
              "請輸入數字，例如 " + [130, 98, 2][mode] + "。",
              "Enter a number such as " + [130, 98, 2][mode] + ".",
            );
          else if (!mode && raw.endsWith("%"))
            problem = local(
              "百分数不能直接当作 IQ。请先确认是排名还是答对率。",
              "請輸入 IQ 分數。若手上是百分等級，請選 PR 查 IQ。",
              "Enter a score without %. For a percentile, select PR → IQ.",
            );
          else if (!mode && Math.abs(n - 100) > sd * 4)
            problem = local(
              "SD " +
                sd +
                " 支持 " +
                (100 - 4 * sd) +
                " 至 " +
                (100 + 4 * sd) +
                " 分。",
              "SD " +
                sd +
                " 可輸入 " +
                (100 - 4 * sd) +
                " 至 " +
                (100 + 4 * sd) +
                " 分。",
              "SD " +
                sd +
                " accepts scores from " +
                (100 - 4 * sd) +
                " to " +
                (100 + 4 * sd) +
                ".",
            );
          else if (mode && (n < cdf(-4) - 1e-9 || n > cdf(4) + 1e-9))
            problem = local(
              "超出换算范围。图表显示平均值上下 4 个标准差，百分比约为 0.0032 至 99.9968。",
              "超出換算範圍。請輸入 0.0032 到 99.9968 之間的數值。",
              "Enter a value between 0.0032 and 99.9968. The chart spans four SDs on either side of the mean.",
            );
          if (problem) {
            delete root.dataset.readerState;
            valid = false;
            v.setAttribute("aria-invalid", "true");
            err.textContent = problem;
            for (const k of ["#result", "#switch", "#curve", "#answer"])
              q(k).hidden = true;
            return;
          }
          z = mode ? inverse(mode === 1 ? n : 100 - n) : (n - 100) / sd;
          show();
        }
        q("#convert").onsubmit = (e) => {
          e.preventDefault();
          if (!valid) input();
        };
        v.oninput = input;
        all("[data-mode]").forEach(
          (b) =>
            (b.onclick = () => {
              mode = +b.dataset.mode;
              sync();
            }),
        );
        all("[data-sd]").forEach(
          (b) =>
            (b.onclick = () => {
              sd = +b.dataset.sd;
              mark("[data-sd]", "sd", sd);
              if (mode && valid) sync();
              else input();
            }),
        );
        all("[data-quick]").forEach(
          (b) =>
            (b.onclick = () => {
              z = (+b.dataset.quick - 100) / sd;
              sync();
            }),
        );
        q("#reset").onclick = () => {
          sd = 15;
          mode = 0;
          z = 2;
          sync();
        };
        listen(window, "scorechange", (e) => {
          z = (e.detail.score - 100) / sd;
          sync();
        });
        for (const evt of ["pointerleave", "pointercancel", "blur"])
          listen(graph, evt, draw);
        listen(graph, "keydown", draw, true);
        all("[data-copy]").forEach(
          (b) =>
            (b.onclick = async () => {
              if (!valid) return;
              let value = q("#answer").textContent;
              if (b.dataset.copy === "link") {
                const dest = new URL(location.href);
                dest.search = "";
                dest.hash =
                  "calculator?" +
                  new URLSearchParams({ mode, sd, value: fmt(val(), 10) });
                value = dest.href;
              }
              try {
                await navigator.clipboard.writeText(value);
                q("#shareStatus").textContent =
                  b.dataset.copy === "link"
                    ? local(
                        "已复制本地链接，仅供本机预览。",
                        "已複製本機預覽連結。",
                        "Local preview link copied.",
                      )
                    : local(
                        "已复制换算结果。",
                        "已複製換算結果。",
                        "Result copied.",
                      );
              } catch {
                q("#shareStatus").textContent = local(
                  "请手动复制下方内容。",
                  "請手動複製下方內容。",
                  "Select and copy the text below.",
                );
                const box = document.createElement("textarea");
                box.readOnly = true;
                box.value = value;
                q("#shareStatus").append(box);
                box.select();
              }
            }),
        );
        function load() {
          const fromScore = new URLSearchParams(location.search).get("iq");
          if (
            !location.hash.startsWith("#calculator?") &&
            /^(?:[7-9]\d|1[0-5]\d|160)$/.test(fromScore)
          ) {
            mode = 0;
            sd = 15;
            z = (Number(fromScore) - 100) / 15;
            sync();
          } else if (location.hash.startsWith("#calculator?")) {
            const u = new URLSearchParams(location.hash.split("?")[1]);
            if (
              scales.includes(+u.get("sd")) &&
              [0, 1, 2].includes(+u.get("mode"))
            ) {
              sd = +u.get("sd");
              mode = +u.get("mode");
              sync();
              v.value = u.get("value");
              input();
            }
          } else sync();
        }
        listen(window, "hashchange", () => {
          if (location.hash.startsWith("#calculator?")) load();
        });
        load();
      })(function model() {
        const scales = [15, 16, 24];
        function cdf(z) {
          let term = z,
            sum = z;
          for (let i = 1; i < 80; i++) {
            term *= (z * z) / (2 * i + 1);
            sum += term;
          }
          return (
            50 + (100 * sum * Math.exp((-z * z) / 2)) / Math.sqrt(2 * Math.PI)
          );
        }
        const tail = (z) =>
          z > 4
            ? (50 * Math.exp((-z * z) / 2) * Math.sqrt(2 / Math.PI)) /
              Array.from({ length: 60 }, (_, i) => 60 - i).reduce(
                (t, k) => z + k / t,
                z,
              )
            : cdf(-z);
        function inverse(p) {
          if (p === 50) return 0;
          let a = -4,
            b = 4;
          for (let i = 0; i < 55; i++) {
            let mid = (a + b) / 2;
            if (cdf(mid) < p) a = mid;
            else b = mid;
          }
          return (a + b) / 2;
        }
        const fmt = (v, k = 2) => String(+v.toFixed(k));
        const pct = (v) =>
          local(
            v < 0.00005
              ? "不足 0.0001"
              : v > 99.99995
                ? "超过 99.9999"
                : fmt(v, v < 0.1 || v > 99.9 ? 4 : 2),
            v < 0.00005
              ? "不到 0.0001"
              : v > 99.99995
                ? "超過 99.9999"
                : fmt(v, v < 0.1 || v > 99.9 ? 4 : 2),
            v < 0.00005
              ? "<0.0001"
              : v > 99.99995
                ? ">99.9999"
                : fmt(v, v < 0.1 || v > 99.9 ? 4 : 2),
          );
        const stats = (z) => {
          const t = tail(Math.abs(z)),
            high = z >= 0 ? t : 100 - t;
          return {
            pr: pct(100 - high),
            top: pct(high),
            high,
            one: Math.round(100 / high),
          };
        };
        const url = (n) => {
          const lo = Math.min(150, Math.floor(n / 10) * 10);
          return (
            prefix +
            "/" +
            lo +
            "-" +
            (lo === 150 ? 160 : lo + 9) +
            "#score-" +
            n
          );
        };
        const table = (cols, rows) =>
          '<div class="matrix ' +
          theme.page +
          '"><table width="100%" cellspacing="0" cellpadding="8"><thead class="' +
          theme.abilityMap +
          '"><tr class="' +
          theme.generalFactor +
          '">' +
          cols.map((t) => '<th scope="col">' + t + "</th>").join("") +
          "</tr></thead><tbody>" +
          rows
            .map(
              ([t, ...cells], i) =>
                "<tr" +
                (i % 2 ? ' class="band"' : "") +
                '><th scope="row">' +
                t +
                "</th>" +
                cells.map((c) => "<td>" + c + "</td>").join("") +
                "</tr>",
            )
            .join("") +
          "</tbody></table></div>";
        function compare(z, sd, fixed) {
          const n = 100 + sd * z;
          return table(
            local(
              ["标准差", "IQ", "百分位", "前几％"],
              ["標準差", "IQ", "百分等級", "前幾％"],
              ["SD", "IQ", "Percentile", "Top %"],
            ),
            scales.map((d) => {
              const r = stats(fixed ? (n - 100) / d : z);
              return [
                "SD " + d,
                fmt(fixed ? n : 100 + d * z),
                r.pr,
                r.top + "%",
              ];
            }),
          );
        }
        return { scales, cdf, inverse, fmt, pct, stats, url, table, compare };
      });
      (function expand(common) {
        const b = root.querySelector("#allScores");
        function list(full) {
          b.setAttribute("aria-expanded", String(full));
          if (locale === "zh") {
            b.textContent = full ? "只看常用分数 ↑" : "展开全部 91 个分数 ↓";
          } else if (locale === "zh-TW") {
            b.textContent = full ? "只看常用分數 ↑" : "展開全部 91 個分數 ↓";
          } else {
            b.textContent = full
              ? "Show common scores ↑"
              : "Show all 91 scores ↓";
          }
          let visible = 0;
          root.querySelectorAll("#scoreList tbody tr").forEach((row, i) => {
            row.hidden = !full && !common.includes(70 + i);
            if (!row.hidden) row.classList.toggle("band", visible++ % 2 === 1);
          });
        }
        b.onclick = () => list(b.getAttribute("aria-expanded") !== "true");
        list(false);
      })([70, 85, 90, 100, 110, 115, 120, 125, 130, 135, 140, 145, 150, 160]);
    }
  };
  init();
  root.dataset.ready = "true";
  return () => {
    controller.abort();
    resize?.disconnect();
  };
}
