export function activateScenarios(data) {
  const root = document.querySelector('[data-atlas="eq"]');
  if (!root) return;
  const controller = new AbortController(),
    signal = controller.signal;
  const frame = (fn) =>
    requestAnimationFrame(() => {
      if (!signal.aborted) fn();
    });

  for (let g of root.querySelectorAll("[data-select]")) {
    let buttons = [...g.querySelectorAll(".switch button")],
      panels = g.querySelectorAll("[data-panel]");
    function show(i) {
      buttons.forEach((a, j) => {
        a.setAttribute("aria-pressed", j === i);
        panels[j].hidden = j !== i;
      });
    }
    buttons.forEach((a, i) => (a.onclick = () => show(i)));
    show(0);
    function reveal() {
      let j = [...panels].findIndex((el) => "#" + el.id === location.hash);
      if (j >= 0) {
        show(j);
        g.scrollIntoView({ block: "start" });
      }
    }
    window.addEventListener("hashchange", reveal, { signal });
    if (location.hash) frame(reveal);
    for (let link of root.querySelectorAll(
      'a[href^="#' + g.dataset.select + '-"]',
    ))
      link.addEventListener(
        "click",
        () => {
          if (location.hash === link.hash) frame(reveal);
        },
        { signal },
      );
  }
  for (let wrap of root.querySelectorAll("[data-case]")) {
    let items = wrap.querySelectorAll(":scope > details");
    for (let a of items)
      a.addEventListener(
        "toggle",
        () => {
          if (a.open)
            for (let b of items)
              if (a !== b) {
                b.open = false;
                b.querySelectorAll("details").forEach((t) => (t.open = false));
              }
        },
        { signal },
      );
  }
  const [first, next] = root.querySelectorAll("#practice [data-case]");
  if (first && next) {
    const msg = next.querySelector("strong"),
      original = msg.textContent;
    msg.setAttribute("aria-live", "polite");
    const prompts = data.prompts;
    const options = [...first.querySelectorAll("details")];
    let last = -1;
    first.addEventListener(
      "toggle",
      () => {
        let i = options.findIndex((d) => d.open);
        if (i === last) return;
        last = i;
        msg.textContent = prompts[i] || original;
        next.querySelectorAll("details").forEach((t) => (t.open = false));
      },
      { capture: true, signal },
    );
    const output = root.querySelector("[data-feedback]");
    const comments = data.comments;
    function updateFeedback() {
      const i = options.findIndex((d) => d.open),
        j = [...next.querySelectorAll("details")].findIndex((d) => d.open);
      output.hidden = i < 0 || j < 0;
      output.textContent = output.hidden
        ? ""
        : data.label + comments[i * 3 + j];
    }
    for (const group of [first, next])
      group.addEventListener("toggle", updateFeedback, {
        capture: true,
        signal,
      });
  }
  let cards = root.querySelector("[data-cards]");
  if (cards) {
    const mq = matchMedia("(max-width:680px)"),
      all = [...cards.querySelectorAll("article")];
    function layout() {
      cards.replaceChildren();
      if (mq.matches) {
        cards.className = "tiles";
        cards.append(...all);
      } else {
        cards.className = "";
        for (let i of [0, 2]) {
          let el = document.createElement("div");
          el.className = "duo jump";
          el.append(...all.slice(i, i + 2));
          cards.append(el);
        }
      }
    }
    layout();
    mq.addEventListener("change", layout, { signal });
    for (let a of cards.querySelectorAll("[data-action]"))
      a.onclick = () =>
        root
          .querySelectorAll("[data-select=case] button")
          [+a.dataset.action].click();
  }

  const observer =
    data.timeline && bindTimeline(data.timeline, draw, root, signal);
  root.dataset.ready = "true";
  return () => {
    controller.abort();
    observer?.disconnect();
    delete root.dataset.ready;
  };
}
function draw(caption, w, i, measure) {
  const { scenes: data, en } = caption;
  const small = w < (en ? 750 : 620),
    p = small ? (en && w < 310 ? 14 : 20) : 38,
    l = small ? 38 : 72,
    r = w - l,
    step = (r - l) / 4,
    x = (j) => l + step * j;
  const top = small ? 109 : 101,
    base = top + (small ? 158 : Math.min(254, w * 0.225)),
    track = base + 18,
    cut = track + (small ? 55 : 66);
  const gold = "#ffbf53",
    ice = "#83d8ff",
    white = "#f5f9ff",
    soft = "#bdd0e5";
  function text(x, y, t, size, color = white, weight = 500, align = "start") {
    return (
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
      String(t).replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
      "</text>"
    );
  }
  function lines(t, n, size, weight) {
    if (en) {
      const a = [];
      let line = "";
      for (const word of t.split(" ")) {
        const candidate = line ? line + " " + word : word;
        const span = measure
          ? measure(candidate, size, weight)
          : candidate.length * size * 0.66;
        if (line && span > w - p * 2 - 6) {
          a.push(line);
          line = word;
        } else line = candidate;
      }
      return a.concat(line);
    }
    let a = [];
    while (t.length > n) {
      let j = n;
      while ("，。？！”、".includes(t[j])) j--;
      a.push(t.slice(0, j));
      t = t.slice(j);
    }
    return a.concat(t);
  }
  const titleSize = small ? 17 : 22,
    paraSize = small ? 15 : 17,
    chars = (size) => Math.floor((w - p * 2) / size);
  const title = lines(data[i][1], chars(titleSize), titleSize, 650),
    body = lines(data[i][2], chars(paraSize), paraSize, 500);
  const footer = small ? cut + 38 : cut + 46,
    dy = small ? 25 : 28;
  const count = Math.max(
    ...data.map(
      (a) =>
        lines(a[1], chars(titleSize), titleSize, 650).length +
        lines(a[2], chars(paraSize), paraSize, 500).length,
    ),
  );
  const h = footer + (count - 1) * dy + 44;
  let s =
    '<defs><linearGradient id="night" x2=".92" y2="1"><stop stop-color="#123d65"/><stop offset=".55" stop-color="#0a2848"/><stop offset="1" stop-color="#081e38"/></linearGradient>';
  for (let c of [gold, ice])
    s +=
      '<linearGradient id="c' +
      c.slice(1) +
      '" x2="0" y2="1"><stop stop-color="' +
      c +
      '" stop-opacity="' +
      (c === gold ? 0.52 : 0.26) +
      '"/><stop offset="1" stop-color="' +
      c +
      '" stop-opacity=".015"/></linearGradient>';
  s +=
    '</defs><rect width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    (small ? 18 : 25) +
    '" fill="url(#night)"/>';
  s += text(
    p,
    small ? 36 : 51,
    caption.title,
    small ? (en ? Math.min(20, Math.floor((w - p * 2) / 14)) : 20) : 26,
    white,
    700,
  );
  for (let j of [0, 1]) {
    const a = en
        ? small
          ? p + j * (w < 310 ? 146 : 163)
          : w - 310 + j * 180
        : small
          ? p + j * 88
          : w - 219 + j * 98,
      b = small ? 66 : 44,
      c = j ? ice : gold;
    s +=
      '<path d="M' +
      a +
      " " +
      b +
      'h22" stroke="' +
      c +
      '" stroke-width="3" stroke-linecap="round" ' +
      (j ? 'stroke-dasharray="5 5"' : "") +
      "/>" +
      text(
        a + 31,
        b + 5,
        caption.legend[j],
        small ? (en && w < 310 ? 13 : 14) : 16,
      );
  }
  for (let j = 0; j < 5; j++) {
    const y = top + ((base - top) * j) / 4;
    s +=
      '<path d="M' +
      l +
      " " +
      y +
      "H" +
      r +
      '" stroke="#b3d6ed" stroke-opacity=".19" stroke-dasharray="3 6"/>';
    if (j === 0 || j === 4)
      s += text(
        l - (small ? (en ? 4 : 11) : 19),
        y + 5,
        caption.axis[j ? 1 : 0],
        small ? (en ? 11 : 12) : 14,
        soft,
        500,
        "end",
      );
  }
  const markers = [];
  for (let k of [4, 3]) {
    const y = (j) => base - (base - top) * data[j][k],
      c = k === 3 ? gold : ice;
    let path = "M" + x(0) + " " + y(0);
    for (let j = 1; j < 5; j++)
      path +=
        " C" +
        (x(j - 1) + step * 0.43) +
        " " +
        y(j - 1) +
        " " +
        (x(j) - step * 0.47) +
        " " +
        y(j) +
        " " +
        x(j) +
        " " +
        y(j);
    s +=
      '<path d="' +
      path +
      " V" +
      base +
      " H" +
      l +
      'Z" fill="url(#c' +
      c.slice(1) +
      ')"/><path d="' +
      path +
      '" data-line="" fill="none" stroke="' +
      c +
      '" stroke-width="' +
      (small ? 2.4 : 3.2) +
      '" stroke-linecap="round" ' +
      (k === 4 ? 'stroke-dasharray="7 7"' : "") +
      "/>";
    markers.push(
      '<g data-marker="" transform="translate(' +
        x(i) +
        " " +
        y(i) +
        ')" fill="' +
        c +
        '"><circle r="14" opacity=".18"/><circle r="' +
        (small ? 5 : 7) +
        '" stroke="white" stroke-width="2.5"/></g>',
    );
  }
  s +=
    '<path data-cursor="' +
    i +
    '" d="M' +
    x(i) +
    " " +
    (top - 10) +
    "V" +
    track +
    '" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>' +
    markers.join("");
  s +=
    '<path d="M' +
    l +
    " " +
    track +
    "H" +
    r +
    '" stroke="#476581" stroke-width="4" stroke-linecap="round"/><path d="M' +
    l +
    " " +
    track +
    "H" +
    x(i) +
    '" stroke="' +
    gold +
    '" stroke-width="4" stroke-linecap="round" data-progress=""/>';
  data.forEach(([t], j) => {
    s +=
      '<circle cx="' +
      x(j) +
      '" cy="' +
      track +
      '" r="' +
      (i === j ? 8 : 4) +
      '" fill="' +
      (j <= i ? gold : "#a1b7ce") +
      '" stroke="' +
      (j === i ? white : "none") +
      '" stroke-width="2.5"/>' +
      text(
        x(j),
        track + 32,
        t,
        small ? (en && w < 310 ? 11 : 13) : 16,
        i === j ? gold : soft,
        i === j ? 700 : 500,
        "middle",
      );
  });
  s +=
    '<path d="M0 ' + cut + "H" + w + '" stroke="#a6cdeb" stroke-opacity=".2"/>';
  title.forEach(
    (t, j) => (s += text(p, footer + j * dy, t, titleSize, white, 650)),
  );
  body.forEach(
    (t, j) =>
      (s += text(p, footer + 9 + (title.length + j) * dy, t, paraSize, soft)),
  );
  return { s, h, l, r };
}
function bindTimeline(copy, draw, root, signal) {
  const data = copy.scenes;
  const svg = root.querySelector("#process .chart svg");
  if (!svg) return;
  const canvas = copy.en
    ? document.createElement("canvas").getContext("2d")
    : null;
  const family = getComputedStyle(svg).fontFamily;
  function measure(line, size, weight) {
    canvas.font = weight + " " + size + "px " + family;
    return canvas.measureText(line).width;
  }
  let i = 3,
    l,
    r,
    w;
  svg.setAttribute("role", "slider");
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("aria-label", copy.prompt);
  svg.setAttribute("aria-valuemin", "1");
  svg.setAttribute("aria-valuemax", "5");
  svg.setAttribute("cursor", "pointer");
  function update(n) {
    i = Math.max(0, Math.min(4, n));
    w = Math.round(svg.getBoundingClientRect().width);
    if (w < 260) return;
    const g = draw(copy, w, i, canvas ? measure : null);
    l = g.l;
    r = g.r;
    svg.setAttribute("viewBox", "0 0 " + w + " " + g.h);
    svg.innerHTML = '<g pointer-events="none">' + g.s + "</g>";
    svg.setAttribute("aria-valuenow", i + 1);
    svg.setAttribute("aria-valuetext", data[i].slice(0, 3).join(" "));
  }
  let curves = [],
    dots = [],
    cursor,
    progress;
  function move(e) {
    const pointer = Math.min(
      r,
      Math.max(l, e.clientX - svg.getBoundingClientRect().left),
    );
    const j = Math.round((4 * (pointer - l)) / (r - l));
    if (i !== j) update(j);
    if (!cursor || !cursor.isConnected) {
      cursor = svg.querySelector("[data-cursor]");
      curves = Array.from(svg.querySelectorAll("[data-line]"), (path) => ({
        path,
        length: path.getTotalLength(),
      }));
      dots = svg.querySelectorAll("[data-marker]");
      progress = svg.querySelector("[data-progress]");
    }
    const offset = pointer - l - ((r - l) * i) / 4;
    cursor.setAttribute("transform", "translate(" + offset + " 0)");
    const knob = progress.parentNode.querySelectorAll(":scope > circle")[i];
    knob.setAttribute("transform", "translate(" + offset + " 0)");
    progress.setAttribute(
      "d",
      "M" + l + " " + knob.getAttribute("cy") + "H" + pointer,
    );
    curves.forEach(({ path, length }, k) => {
      let lo = 0,
        hi = length,
        point;
      for (let n = 0; n < 14; n++) {
        const m = (lo + hi) / 2;
        point = path.getPointAtLength(m);
        if (point.x < pointer) lo = m;
        else hi = m;
      }
      dots[k].setAttribute(
        "transform",
        "translate(" + pointer + " " + point.y + ")",
      );
    });
  }
  svg.onpointerdown = (e) => {
    if (e.button !== 0) return;
    svg.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") move(e);
  };
  svg.onpointermove = (e) => {
    if (e.pointerType === "mouse" || svg.hasPointerCapture(e.pointerId))
      move(e);
  };
  let start;
  svg.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches[0];
    },
    { passive: true, signal },
  );
  svg.addEventListener(
    "touchmove",
    (e) => {
      if (!start || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (
        Math.abs(t.clientX - start.clientX) >
        Math.abs(t.clientY - start.clientY)
      ) {
        if (e.cancelable) e.preventDefault();
        move(t);
      }
    },
    { passive: false, signal },
  );
  svg.onpointerup = move;
  svg.onclick = (e) => {
    if (e.pointerType !== "touch" && !e.sourceCapabilities?.firesTouchEvents)
      move(e);
  };
  svg.onselectstart = () => false;
  svg.onkeydown = (e) => {
    const next = {
      Home: 0,
      End: 4,
      ArrowRight: i + 1,
      ArrowUp: i + 1,
      ArrowDown: i - 1,
      ArrowLeft: i - 1,
    }[e.key];
    if (next != null) {
      e.preventDefault();
      update(next);
    }
  };
  svg.onpointerleave = () => update(i);
  update(i);
  if (canvas)
    document.fonts.ready.then(() => {
      if (!signal.aborted) update(i);
    });
  const observer = new ResizeObserver(() => {
    if (Math.round(svg.getBoundingClientRect().width) !== w) update(i);
  });
  observer.observe(svg);
  return observer;
}
