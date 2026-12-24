/** @param {{ zones?: string[], panels?: Record<string, unknown>[] }} interest */
export function activateInterests(interest, locale) {
  const { zones, panels } = interest;
  const scope = document.querySelector('[data-atlas="riasec"]');
  if (!scope) return;
  const controller = new AbortController();
  const compact = locale === "en";
  if (zones) {
    let z = document.querySelector("#zone");
    z.onchange = () => {
      let n = 0;
      for (let g of scope.querySelectorAll("#directory details")) {
        let m = 0;
        for (let e of g.querySelectorAll("[data-zone]")) {
          e.hidden = z.value !== "0" && e.dataset.zone !== z.value;
          if (!e.hidden) m++;
        }
        g.querySelector("summary span").textContent = " · " + m;
        g.hidden = !m;
        g.open = z.value !== "0" && !!m && !n;
        n += m;
      }
      document.querySelector("#matches").textContent = zones[0] + n + zones[1];
    };
    z.onchange();
  }
  if (panels) {
    (function overview({ copy, meta, pairs, fields, words, jobs, directions }) {
      const job = (k) => copy[0] + k + '">' + jobs[k] + " ↗</a>";
      const q = (s) => scope.querySelector(s),
        group = (id, i) =>
          [...q("#" + id).children].forEach((b, j) =>
            b.setAttribute("aria-pressed", i === j),
          ),
        abc = "RIASEC";
      function wire(id, f) {
        [...q("#" + id).children].forEach(
          (b, i) =>
            (b.onclick = () => {
              group(id, i);
              f(i);
            }),
        );
        q("#" + id).firstChild.click();
      }
      q("#types input").oninput = (e) => {
        let v = e.target.value.trim().toLowerCase(),
          n = 0;
        for (let el of scope.querySelectorAll("[data-words]")) {
          let ok =
            v.length === 1 && /[a-z]/.test(v)
              ? el.dataset.words[0].toLowerCase() === v
              : el.dataset.words.toLowerCase().includes(v) ||
                el.querySelector("p").textContent.includes(v);
          el.style.display = ok ? "" : "none";
          if (ok) n++;
        }
        q("#empty").hidden = n > 0;
      };
      let sides = ["R", "I"],
        trigger = null;
      const label = (x) => x + " " + meta[x][0],
        list = document.createElement("ul");
      list.id = "typeList";
      list.tabIndex = -1;
      list.setAttribute("role", "listbox");
      function closeMenu(restore) {
        if (!trigger) return;
        let b = trigger;
        trigger = null;
        b.setAttribute("aria-expanded", "false");
        b.removeAttribute("aria-controls");
        list.remove();
        if (restore) b.focus({ preventScroll: true });
      }
      function openMenu(b, k) {
        if (trigger === b) return closeMenu(true);
        closeMenu();
        trigger = b;
        b.setAttribute("aria-expanded", "true");
        b.setAttribute("aria-controls", "typeList");
        list.setAttribute("aria-label", k ? copy[1] : copy[2]);
        list.innerHTML = [...abc]
          .map(
            (x) =>
              '<li role="option" id="choose' +
              x +
              '" class="t' +
              meta[x][3] +
              '" aria-selected="' +
              (sides[k] === x) +
              '" aria-disabled="' +
              (sides[1 - k] === x) +
              '">' +
              label(x) +
              "</li>",
          )
          .join("");
        b.after(list);
        let j = abc.indexOf(sides[k]);
        function mark() {
          [...list.children].forEach((li, i) =>
            li.classList.toggle("current", i === j),
          );
          let li = list.children[j];
          list.setAttribute("aria-activedescendant", li.id);
          list.scrollTop = Math.max(0, li.offsetTop - 70);
        }
        function choose(i) {
          if (abc[i] === sides[1 - k]) return;
          sides[k] = abc[i];
          closeMenu();
          show();
          q('[data-side="' + k + '"]').focus({ preventScroll: true });
        }
        [...list.children].forEach((li, i) => (li.onclick = () => choose(i)));
        list.onkeydown = (e) => {
          if (e.key === "Tab") return closeMenu(true);
          if (e.key === "Escape") return closeMenu(true);
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            return choose(j);
          }
          if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
          e.preventDefault();
          do {
            j = (j + (e.key === "ArrowUp" ? 5 : 1)) % 6;
          } while (abc[j] === sides[1 - k]);
          mark();
        };
        list.focus({ preventScroll: true });
        mark();
      }
      document.addEventListener(
        "click",
        (e) => {
          if (
            trigger &&
            !trigger.contains(e.target) &&
            !list.contains(e.target)
          )
            closeMenu();
        },
        { signal: controller.signal },
      );
      function show() {
        let [code, story, a, b, note] = pairs.find((p) =>
          sides.every((x) => p[0].includes(x)),
        );
        if (sides[0] !== code[0]) [a, b] = [b, a];
        const f = sides.map((x) => fields[abc.indexOf(x)]);
        q("[data-pair]").innerHTML =
          '<div class="duo">' +
          sides
            .map(
              (x, k) =>
                '<article class="pair t' +
                meta[x][3] +
                '"><button type="button" aria-haspopup="listbox" aria-expanded="false" data-side="' +
                k +
                copy[3] +
                (k ? copy[4] : copy[5]) +
                copy[6] +
                label(x) +
                '"><img width="72" alt="" src="' +
                meta[x][1] +
                '"><span>' +
                label(x) +
                "</span></button></article>",
            )
            .join("") +
          "</div><p>" +
          story +
          "</p>" +
          [copy[7], copy[8], copy[9], copy[10], copy[11], copy[12]]
            .map(
              (t, i) =>
                '<div class="duorow"><b>' +
                t +
                "</b>" +
                [a, b]
                  .map(
                    (v, j) =>
                      "<p>" +
                      (i === 0
                        ? f[j][0]
                        : i === 4
                          ? f[j][2]
                          : i === 5
                            ? job(f[j][7])
                            : v[i - 1]) +
                      "</p>",
                  )
                  .join("") +
                "</div>",
            )
            .join("") +
          "<p>" +
          note +
          '</p><div class="jump">' +
          sides
            .map(
              (x) => '<a href="' + meta[x][2] + copy[13] + label(x) + " →</a>",
            )
            .join("") +
          "</div>";
        scope
          .querySelectorAll("[data-side]")
          .forEach((b, i) => (b.onclick = () => openMenu(b, i)));
      }
      show();
      q("#flip").onclick = () => {
        closeMenu();
        sides.reverse();
        show();
      };
      for (let a of scope.querySelectorAll("[data-x]"))
        a.onclick = () => {
          let x = a.dataset.x;
          sides = [x, { R: "I", I: "C", A: "C", S: "E", E: "I", C: "R" }[x]];
          show();
        };

      const svg = q("#scores svg"),
        point = (i, r, y = 169) => [
          180 + Math.sin((i * Math.PI) / 3) * r,
          y - Math.cos((i * Math.PI) / 3) * r,
        ],
        pts = [...abc].map((_, i) => point(i, 136));
      const ink = "#14233d",
        mint = "#087465",
        orange = "#ae531d",
        muted = "#576882";
      const txt = (x, y, t, size = 15, c = ink, w = 600, align = "middle") =>
        '<text x="' +
        x +
        '" y="' +
        y +
        '" text-anchor="' +
        align +
        '" font-size="' +
        size +
        '" fill="' +
        c +
        '" font-weight="' +
        w +
        '">' +
        t +
        "</text>";
      const segment = (a, b, c, width = 1, dash = "") =>
        '<line x1="' +
        a[0] +
        '" y1="' +
        a[1] +
        '" x2="' +
        b[0] +
        '" y2="' +
        b[1] +
        '" stroke="' +
        c +
        '" stroke-width="' +
        width +
        '" stroke-dasharray="' +
        dash +
        '" stroke-linecap="round"/>';
      const dot = (x, y, r, c, border = "none", w = 1) =>
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        r +
        '" fill="' +
        c +
        '" stroke="' +
        border +
        '" stroke-width="' +
        w +
        '"/>';
      svg.innerHTML =
        '<defs><radialGradient id="halo"><stop stop-color="#fff8df"/><stop offset="1" stop-color="#e4effe"/></radialGradient></defs><polygon points="' +
        pts.join(" ") +
        '" fill="url(#halo)" stroke="#c5d3e1" stroke-width="2"/><g id="links"></g>' +
        pts
          .map(
            ([x, y], i) =>
              '<g role="button" tabindex="0" aria-label="' +
              abc[i] +
              " " +
              meta[abc[i]][0] +
              '" transform="translate(' +
              x +
              " " +
              y +
              ')" cursor="pointer"></g>',
          )
          .join("") +
        [copy[14], copy[15], copy[16], copy[17]]
          .map(
            (t, i) =>
              dot(
                compact ? 8 + 88 * i : 24 + 86 * i,
                365,
                5,
                [ink, mint, "#a5b3c5", orange][i],
              ) +
              txt(
                compact ? 19 + 88 * i : 37 + 86 * i,
                370,
                t,
                compact ? 13 : 14,
                muted,
                500,
                "start",
              ),
          )
          .join("");
      const nodes = [...svg.querySelectorAll("[role=button]")];
      nodes.forEach((g, i) => {
        g.onclick = () => q("#letters").children[i].click();
        g.onkeydown = (e) => {
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            g.onclick();
          }
        };
      });
      wire("letters", (i) => {
        let t = (j) => abc[(i + j) % 6] + " " + meta[abc[(i + j) % 6]][0];
        q("#links").innerHTML =
          segment(pts[i], pts[(i + 3) % 6], orange, 2, "4 6") +
          [1, 5]
            .map((j) => segment(pts[i], pts[(i + j) % 6], mint, 3))
            .join("") +
          dot(180, 169, 65, "#fff", "#ffffff", 6) +
          '<image href="' +
          meta[abc[i]][1] +
          '" x="121" y="109" width="118" height="118"/>';
        nodes.forEach((g, j) => {
          let d = Math.min(Math.abs(i - j), 6 - Math.abs(i - j)),
            c = [ink, mint, muted, orange][d];
          g.setAttribute("aria-pressed", !d);
          g.innerHTML =
            '<rect x="-38" y="-30" width="76" height="78" fill="transparent"/>' +
            dot(
              0,
              0,
              25,
              ["#162744", "#d2f5ec", "#edf2f8", "#ffead4"][d],
              d === 2 ? "#ccd7e3" : c,
              1.5,
            ) +
            txt(0, 8, abc[j], 23, d ? c : "white", 750) +
            '<rect x="-31" y="28" width="62" height="21" rx="10" fill="#fafcfc"/>' +
            txt(0, 44, meta[abc[j]][0], compact ? 12 : 16, c, 650);
        });
        q("#near").innerHTML =
          "<h3>" +
          t(0) +
          copy[18] +
          t(5) +
          copy[19] +
          t(1) +
          copy[20] +
          t(4) +
          copy[21] +
          t(2) +
          copy[22] +
          t(3) +
          copy[23] +
          [copy[24], copy[25], copy[26], copy[27], copy[28], copy[29]][i] +
          '</p><div class="choices"><a href="' +
          meta[abc[i]][2] +
          copy[30] +
          t(0) +
          copy[31] +
          abc[i] +
          copy[32] +
          abc[(i + 1) % 6] +
          " ↓</a></div>";
        q("#nearPair").onclick = () => {
          sides = [abc[i], abc[(i + 1) % 6]];
          show();
        };
      });
      const samples = [
        [70, 90, 80, 40, 30, 20],
        [70, 75, 72.5, 67.5, 65, 62.5],
        [70, 90, 90, 45, 30, 20],
        [70, 90, 80, 70, 30, 20],
      ];
      let sample = 0,
        mode = 0;
      function plot() {
        let v = samples[sample],
          sort = [...v].sort((a, b) => b - a),
          gap = sort[2] - sort[3],
          color = (s) => (s >= sort[2] ? mint : "#8296aa"),
          chart = q("#bars");
        const rank = (s) => sort.indexOf(s) + 1,
          order = [0, 1, 2, 3, 4, 5].sort((a, b) => v[b] - v[a]);
        chart.setAttribute(
          "aria-label",
          order
            .map(
              (j) =>
                label(abc[j]) + " " + v[j] + copy[33] + rank(v[j]) + copy[34],
            )
            .join("，"),
        );
        chart.setAttribute("viewBox", "0 0 360 298");
        const poly = (r) => v.map((s, j) => point(j, r ?? s, 147)).join(" ");
        if (mode) {
          chart.innerHTML =
            [100, 75, 50, 25]
              .map(
                (r) =>
                  '<polygon points="' +
                  poly(r) +
                  '" fill="#edf3f9" stroke="#c7d4e1"/>',
              )
              .join("") +
            v
              .map((s, i) => segment([180, 147], point(i, 100, 147), "#c6d3df"))
              .join("") +
            '<polygon points="' +
            poly() +
            '" fill="#21b392" fill-opacity=".22" stroke="' +
            mint +
            '" stroke-width="2.8"/>' +
            v
              .map((s, i) => {
                const [x, y] = point(i, 126, 144),
                  xx = i === 0 || i === 3 ? 180 : x + (i < 3 ? 10 : -10);
                return (
                  "<g>" +
                  dot(...point(i, s, 147), 5.5, color(s), "white", 2) +
                  txt(
                    xx,
                    y + 2,
                    compact ? abc[i] : label(abc[i]),
                    compact ? 16 : 15,
                    ink,
                    600,
                  ) +
                  txt(xx, y + 21, s, 18, s >= sort[2] ? mint : muted, 750) +
                  "</g>"
                );
              })
              .join("");
        } else {
          chart.innerHTML =
            '<defs><linearGradient id="high"><stop stop-color="#2db5a1"/><stop offset="1" stop-color="#087465"/></linearGradient></defs>' +
            txt(compact ? 1 : 3, 16, copy[35], 13, muted, 500, "start") +
            [0, 25, 50, 75, 100]
              .map(
                (n) =>
                  txt(
                    compact ? 139 + n * 1.6 : 115 + n * 1.84,
                    16,
                    n,
                    13,
                    muted,
                    500,
                  ) +
                  segment(
                    [compact ? 139 + n * 1.6 : 115 + n * 1.84, 26],
                    [compact ? 139 + n * 1.6 : 115 + n * 1.84, 291],
                    "#d7e1e8",
                    1,
                    "2 5",
                  ),
              )
              .join("") +
            order
              .map((j, i) => {
                const s = v[j],
                  top = s >= sort[2],
                  y = 49 + i * 44;
                return (
                  "<g>" +
                  dot(16, y, 14, top ? "#d7f3ea" : "#eef2f6") +
                  txt(16, y + 5, rank(s), 15, top ? mint : muted) +
                  txt(
                    compact ? 36 : 39,
                    y + 5,
                    compact ? meta[abc[j]][0] : label(abc[j]),
                    compact ? 14 : 15,
                    ink,
                    600,
                    "start",
                  ) +
                  copy[36] +
                  (y - 7) +
                  copy[37] +
                  (y - 7) +
                  '" width="' +
                  s * (compact ? 1.6 : 1.84) +
                  '" height="14" rx="7" fill="' +
                  (top ? "url(#high)" : color(s)) +
                  '"/>' +
                  txt(358, y + 6, s, 18, top ? mint : muted, 700, "end") +
                  "</g>"
                );
              })
              .join("");
        }
        q("#scale").textContent = mode
          ? copy[38]
          : [copy[39], copy[40], copy[41], copy[42]][sample];
        q("#profile").innerHTML =
          "<h3>" +
          [copy[43], copy[44], copy[45], copy[46]][sample] +
          (sample < 2 ? gap + copy[47] : "") +
          "</h3><p>" +
          [copy[48], copy[49], copy[50], copy[51]][sample] +
          "</p>";
      }
      wire("examples", (i) => {
        sample = i;
        plot();
      });
      wire("views", (i) => {
        mode = i;
        plot();
      });
      let topic = 0,
        view = 0;
      function explore() {
        const x = abc[topic],
          name = label(x);
        const { items, question } = directions[x];
        q("#direction").innerHTML =
          "<h3>" +
          name +
          " · " +
          (view ? copy[52] : copy[53]) +
          "</h3><p>" +
          question +
          "</p>";
        q("#scene").innerHTML =
          items
            .map(
              ([major, course, task, k, place, work, code]) =>
                '<div class="useRow"><b>' +
                (view ? place : major) +
                "</b><div><h3>" +
                (view ? job(k) + " · " + code : course) +
                "</h3><p>" +
                (view ? work : task) +
                "</p></div></div>",
            )
            .join("") +
          '<div class="jump"><a href="' +
          meta[x][2] +
          copy[54] +
          name +
          copy[55] +
          words[topic] +
          copy[56] +
          meta[x][0] +
          copy[57];
      }
      wire("paths", (i) => {
        topic = i;
        explore();
      });
      wire("modes", (i) => {
        view = i;
        explore();
      });
    })(panels[0]);
    (function lookup({
      copy,
      meta,
      fields,
      words,
      jobs,
      examples,
      readings,
      prefix,
      sceneData,
    }) {
      const job = (k) => copy[0] + k + '">' + jobs[k] + " ↗</a>";
      const q = (s) => scope.querySelector(s),
        field = q("#code input"),
        msg = q("#message"),
        abc = "RIASEC";
      const inventory =
        "ARI RCI RIC IRC ECS ICR CES SCR CEI CER CIR ECR SIC CRE IEC RAC RCE RCS SIR CRI ECI SCE SEC SIA".split(
          " ",
        );
      const F = (x) => fields[abc.indexOf(x)],
        label = (x) => x + " " + meta[x][0],
        page = (s) => prefix + s.toLowerCase();
      function action(s) {
        return inventory.includes(s)
          ? '<a href="' + page(s) + '">' + s + copy[1]
          : ["ISA", "SAI"].includes(s)
            ? '<a href="' + prefix + copy[2] + s + copy[3]
            : copy[4] +
              words[abc.indexOf(s[0])] +
              copy[5] +
              label(s[0]) +
              copy[6];
      }
      const scenes = sceneData;
      function summary(s) {
        const [letters, place, ...tasks] = scenes.find(([key]) =>
            [...s].every((x) => key.includes(x)),
          ),
          task = (t) => tasks[letters.indexOf(t)];
        let [x, y, z] = s,
          exact = examples[s] || [],
          other = Object.keys(examples)
            .filter((k) => k !== s && [...s].every((x) => k.includes(x)))
            .slice(0, 3);
        const [intro, major, probe] = readings[s];
        const mirror = y + x + z;
        let cell = (a, b) =>
          '<div class="useRow"><b>' +
          a +
          "</b><div><p>" +
          b +
          "</p></div></div>";
        q("#result").innerHTML =
          "<h3>" +
          s +
          "　" +
          [...s].map((t) => meta[t][0]).join(" × ") +
          "</h3><p>" +
          intro +
          '</p><div class="tiles">' +
          [...s]
            .map(
              (t, i) =>
                '<article class="tile t' +
                meta[t][3] +
                '"><a class="face" href="' +
                meta[t][2] +
                copy[7] +
                [copy[8], copy[9], copy[10]][i] +
                copy[11] +
                F(t)[0] +
                "</small><h3>" +
                label(t) +
                " →</h3></div></a><p>" +
                task(t) +
                copy[12],
            )
            .join("") +
          "</div>" +
          cell(copy[13], place + " · " + major + copy[14] + probe) +
          cell(copy[15] + mirror + copy[16], readings[mirror][0] + copy[17]) +
          cell(
            copy[18],
            exact.length
              ? exact.map(job).join("　") + copy[19]
              : copy[20] +
                  s +
                  copy[21] +
                  task(x) +
                  copy[22] +
                  task(y) +
                  copy[23],
          ) +
          cell(
            copy[24],
            other.length
              ? other.map((t) => t + " · " + job(examples[t][0])).join("　")
              : copy[25] + y + x + z + copy[26],
          ) +
          '<div class="jump">' +
          action(s) +
          copy[27];
        q('#result a[href="#explore"]').textContent =
          copy[28] + label(x) + copy[29];
        q('#result a[href="#explore"]').onclick = () =>
          q("#paths").children[abc.indexOf(x)].click();
      }
      let original = "SIA",
        draft = true;
      function render(next) {
        let swapped = next[0] !== original[0],
          same = next === original,
          labels = [copy[30], copy[31], copy[32]];
        q("#variants").firstChild.setAttribute("aria-pressed", swapped);
        q("#variants").children[1].setAttribute(
          "aria-pressed",
          next[2] === original[1],
        );
        q("#variants").lastChild.setAttribute("aria-pressed", same);
        q("#third").replaceChildren();
        for (let x of abc)
          if (!original.includes(x)) {
            let b = document.createElement("button");
            b.textContent = x + " " + meta[x][0];
            b.setAttribute("aria-pressed", next[2] === x);
            b.onclick = () => {
              render(original.slice(0, 2) + x);
              [...q("#third").children]
                .find((t) => t.textContent.startsWith(x))
                .focus();
            };
            q("#third").append(b);
          }
        function cell(code, i) {
          let x = code[i],
            f = scenes.find(([key]) => [...code].every((t) => key.includes(t)));
          return (
            "<strong>" + label(x) + "</strong><br>" + f[2 + f[0].indexOf(x)]
          );
        }

        let missing = [...new Set([original, next])].filter(
          (x) => !inventory.includes(x),
        );
        q("#out").innerHTML =
          copy[33] +
          original +
          '</h3><span></span></div></article><article class="pair t5"><div class="face"><span></span><h3>' +
          (same ? copy[34] : copy[35]) +
          next +
          "</h3><span></span></div></article></div>" +
          labels
            .map(
              (t, i) =>
                '<div class="duorow"><b>' +
                t +
                (original[i] === next[i] ? "" : copy[36]) +
                "</b><p>" +
                cell(original, i) +
                "</p><p>" +
                cell(next, i) +
                "</p></div>",
            )
            .join("") +
          "<p>" +
          (same
            ? copy[37]
            : swapped
              ? copy[38] +
                F(original[0])[0] +
                copy[39] +
                F(next[0])[0] +
                copy[40]
              : next[2] === original[1]
                ? copy[41] +
                  F(original[1])[0] +
                  copy[42] +
                  F(next[1])[0] +
                  copy[43]
                : copy[44] +
                  F(original[2])[0] +
                  copy[45] +
                  F(next[2])[0] +
                  copy[46]) +
          "</p>" +
          (same || swapped
            ? ""
            : "<p><strong>" + next + copy[47] + readings[next][0] + "</p>") +
          (missing.length ? "<p>" + missing.join(copy[48]) + copy[49] : "") +
          '<div class="jump">' +
          action(original) +
          (same || action(original) === action(next) ? "" : action(next)) +
          "</div>";
      }
      function validate() {
        let s = field.value.trim().toUpperCase();
        return /[^RIASEC]/.test(s)
          ? copy[50]
          : new Set(s).size !== s.length
            ? copy[51]
            : s.length !== 3
              ? copy[52] + s.length + copy[53]
              : "";
      }
      function submit() {
        let err = validate();
        msg.textContent =
          err || copy[54] + field.value.trim().toUpperCase() + copy[55];
        field.setAttribute("aria-invalid", !!err);
        if (err) {
          field.focus();
          return;
        }
        original = field.value = field.value.trim().toUpperCase();
        draft = true;
        summary(original);
        render(original[1] + original[0] + original[2]);
      }
      field.onkeydown = (e) => {
        if (e.key === "Enter") submit();
      };
      field.oninput = () => {
        draft = false;
        msg.textContent = copy[56] + original + copy[57];
        field.removeAttribute("aria-invalid");
      };
      [...q("#keys").children].forEach(
        (b, i) =>
          (b.onclick = () => {
            if (i === 8) return submit();
            if (i < 6 && draft) field.value = "";
            draft = false;
            field.value =
              i === 7
                ? ""
                : i === 6
                  ? field.value.slice(0, -1)
                  : field.value + abc[i];
            field.removeAttribute("aria-invalid");
            msg.textContent = validate() || copy[58];
          }),
      );
      q("#variants").firstChild.onclick = () =>
        render(original[1] + original[0] + original[2]);
      q("#variants").children[1].onclick = () =>
        render(original[0] + original[2] + original[1]);
      q("#variants").lastChild.onclick = () => {
        field.value = original;
        draft = true;
        field.removeAttribute("aria-invalid");
        msg.textContent = copy[59] + original;
        render(original);
      };
      scope.querySelectorAll("[data-load]").forEach(
        (b) =>
          (b.onclick = () => {
            field.value = b.dataset.load;
            submit();
          }),
      );
      summary(original);
      render("ISA");
      let s = new URLSearchParams(location.search).get("code");
      if (s) {
        field.value = s;
        submit();
      }
    })(panels[1]);
  }
  scope.dataset.ready = "true";
  return () => {
    controller.abort();
    delete scope.dataset.ready;
  };
}
