export function activateFunctions(config, locale) {
  const { panel, flip } = config;
  const scope = document.querySelector('[data-atlas="jung"]');
  if (!scope) return;
  scope.dataset.ready = "true";
  const swap = scope.querySelector("#flip");
  if (swap)
    swap.onclick = () => {
      const table = scope.querySelector("#function-table");
      for (const row of table.rows) {
        row.append(row.cells[1]);
        if (row.parentElement.tagName === "TBODY")
          for (let i of [1, 2])
            row.cells[i].dataset.label = table.rows[0].cells[i].textContent;
      }
      swap.setAttribute(
        "aria-pressed",
        String(swap.getAttribute("aria-pressed") !== "true"),
      );
      if (flip?.includes("{first}"))
        swap.textContent = flip.replace(
          "{first}",
          table.rows[0].cells[1].textContent.slice(0, 2),
        );
    };
  if (!panel)
    return () => {
      delete scope.dataset.ready;
    };
  const {
    roles,
    labels,
    names,
    examples,
    headline: h,
    body: b,
    output,
    spoken,
  } = panel;
  const english = locale === "en";
  const $ = (s) => scope.querySelector("#scores " + s),
    buttons = [...scope.querySelectorAll("#scores button")],
    range = $("input");
  const score = (v) => (v - 4) * 6.25;
  let set;
  function update() {
    const sums = examples[set].slice();
    sums[0] = Number(range.value);
    const values = sums.map(score),
      hi = Math.max(...values),
      lo = Math.min(...values),
      top = names.filter((_, i) => values[i] === hi);
    const second = Math.max(...values.filter((v) => v !== hi)),
      delta = hi - second,
      runner = names.filter((_, i) => values[i] === second).join(panel.join);
    $("output").textContent = sums[0] + output[0] + values[0] + output[1];
    range.setAttribute(
      "aria-valuetext",
      english
        ? sums[0] + spoken[0] + values[0] + spoken[1]
        : spoken[0] + sums[0] + spoken[1] + values[0] + spoken[2],
    );
    const even = hi - lo <= 6.25;
    const leaders = english
      ? new Intl.ListFormat(locale).format(top)
      : top.join(h[1]);
    $("[data-reading]").textContent = even
      ? h[0]
      : top.length > 1
        ? leaders + h[2]
        : top[0] + h[3] + delta + (h[4] || "");
    const k = english ? 5 : 7;
    $("[data-note]").textContent = even
      ? b[0] + lo + b[1] + hi + b[2] + (english ? "" : hi - lo + b[3])
      : top.length > 1
        ? english
          ? b[3] + hi + b[4]
          : b[4] + top.length + b[5] + hi + b[6]
        : delta === 6.25
          ? top[0] +
            b[k] +
            runner +
            b[k + 1] +
            (top[0] === names[0] ? b[k + 3] : b[k + 4])
          : b[k + 5];
    const x = english ? 90 : 58,
      w = english ? 168 : 198;
    $("svg").innerHTML =
      "<title>" +
      panel.title +
      "</title>" +
      names
        .map((n, i) => {
          const v = values[i],
            y = i * 26 + 16,
            ink =
              !even && v === hi ? "#156251" : i === 0 ? "#2b55ad" : "#8ba6ab";
          return (
            '<g font-size="14"><text x="0" y="' +
            y +
            '">' +
            n +
            '</text><rect x="' +
            x +
            '" y="' +
            (y - 10) +
            '" width="' +
            w +
            '" height="9" rx="4.5" fill="#e2ebe9"/><rect x="' +
            x +
            '" y="' +
            (y - 10) +
            '" width="' +
            (w / 100) * v +
            '" height="9" rx="4.5" fill="' +
            ink +
            '"/><text x="312" y="' +
            y +
            '" text-anchor="end">' +
            v +
            "</text></g>"
          );
        })
        .join("");
  }
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        set = i;
        buttons.forEach((t) =>
          t.setAttribute("aria-pressed", String(t === button)),
        );
        range.value = examples[i][0];
        update();
      }),
  );
  range.oninput = update;
  buttons[0].click();
  const [left, right] = scope.querySelectorAll("#motives select");
  function explain() {
    syncChoice(left);
    syncChoice(right);
    const a = roles[left.value],
      b = roles[right.value];
    for (const [x, y] of [
      [left, right],
      [right, left],
    ])
      for (const option of x.options)
        option.disabled = option.value === y.value;
    scope.querySelector("#reasons").innerHTML = labels
      .map(
        (v, i) =>
          '<div class="duorow"><b>' +
          v +
          "</b><p>" +
          a[[8, 5, 6, 7][i]] +
          "</p><p>" +
          b[[8, 5, 6, 7][i]] +
          "</p></div>",
      )
      .join("");
  }
  left.onchange = right.onchange = explain;
  scope.querySelectorAll("[data-role]").forEach(
    (a) =>
      (a.onclick = () => {
        if (right.value === a.dataset.role) right.value = left.value;
        left.value = a.dataset.role;
        explain();
      }),
  );
  const palette = [5, 4, 1, 7, 3, 6, 8, 2, 4, 9, 2, 7];
  function syncChoice(sel) {
    const btn = sel.previousElementSibling,
      i = sel.selectedIndex,
      photo = btn.querySelector("img"),
      name = sel.options[i].text;
    if (photo) {
      photo.src = "/images/jung/archetypes/" + roles[i][0] + ".webp";
      btn.parentNode.className = "pair t" + palette[i];
    }
    btn.querySelector("span").textContent = photo ? name : panel.switch + name;
    btn.setAttribute(
      "aria-label",
      sel.getAttribute("aria-label") + panel.current + name,
    );
  }
  explain();
  const list = (s) => [...scope.querySelectorAll(s)];
  scope.querySelector(".lookup input").oninput = (e) => {
    const v = e.target.value.trim().toLowerCase().replaceAll(" ", "");
    list("#types .family").forEach((f) => {
      let cards = [...f.querySelectorAll("[data-find]")];
      f.hidden = !cards.some((c) =>
        /^[nstf][ie]$/.test(v)
          ? c.dataset.find.split(" ")[0].toLowerCase() === v
          : c.dataset.find.toLowerCase().replaceAll(" ", "").includes(v),
      );
    });
    list("#types>[data-group]").forEach(
      (f) => (f.hidden = !f.querySelector(".family:not([hidden])")),
    );
    scope.querySelector("#empty").hidden = !!scope.querySelector(
      "#types .family:not([hidden])",
    );
  };
  function bind(s, k) {
    let sel = scope.querySelector(s + " select");
    sel.onchange = () => {
      list(k).forEach((a, i) => (a.hidden = i !== sel.selectedIndex));
      if (s === "#stacks") syncChoice(sel);
      else
        list("#compare .switch button").forEach((b, i) =>
          b.setAttribute("aria-pressed", i === sel.selectedIndex),
        );
    };
    sel.onchange();
    return sel;
  }
  scope.querySelector("#compare .switch").replaceChildren();
  const pick = bind("#compare", "[data-pair]");
  bind("#stacks", "[data-stack]");
  Array.from(pick.options).forEach((o, i) => {
    const b = document.createElement("button");
    b.textContent = o.text.split(" · ")[0];
    b.setAttribute("aria-label", o.text);
    b.onclick = () => {
      pick.selectedIndex = i;
      pick.onchange();
    };
    scope.querySelector("#compare .switch").append(b);
  });
  pick.onchange();
  let closeChoice = () => {};
  list(".pair > select").forEach((sel) => {
    const btn = sel.previousElementSibling;
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");
    btn.onclick = () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      closeChoice();
      if (open) return;
      const menu = document.createElement("ul"),
        photo = !!btn.querySelector("img");
      menu.id = "typeList";
      menu.tabIndex = -1;
      menu.setAttribute("role", "listbox");
      menu.setAttribute("aria-label", sel.getAttribute("aria-label"));
      btn.setAttribute("aria-controls", menu.id);
      btn.setAttribute("aria-expanded", "true");
      let pos = sel.selectedIndex;
      const options = Array.from(sel.options, (o, i) => {
        const li = document.createElement("li");
        li.id = "opt-" + i;
        li.setAttribute("role", "option");
        li.className = "t" + (photo ? palette[i] : 1);
        li.setAttribute("aria-selected", i === pos);
        li.setAttribute("aria-disabled", o.disabled);
        if (photo) {
          const im = new Image(32);
          im.src = "/images/jung/archetypes/" + roles[i][0] + ".webp";
          im.alt = "";
          li.append(im);
        }
        li.append(o.text);
        menu.append(li);
        li.onclick = () => {
          if (!o.disabled) {
            sel.selectedIndex = i;
            sel.onchange();
            closeChoice();
            btn.focus({ preventScroll: true });
          }
        };
        return li;
      });
      btn.parentElement.append(menu);
      function mark() {
        options.forEach((o, i) => o.classList.toggle("current", pos === i));
        menu.setAttribute("aria-activedescendant", options[pos].id);
        menu.scrollTop =
          options[pos].offsetTop -
          (menu.clientHeight - options[pos].offsetHeight) / 2;
      }
      function outside(e) {
        if (!btn.parentElement.contains(e.target)) closeChoice();
      }
      document.addEventListener("pointerdown", outside);
      document.addEventListener("focusin", outside);
      closeChoice = () => {
        menu.remove();
        btn.setAttribute("aria-expanded", "false");
        btn.removeAttribute("aria-controls");
        document.removeEventListener("pointerdown", outside);
        document.removeEventListener("focusin", outside);
        closeChoice = () => {};
      };
      menu.onkeydown = (e) => {
        if (e.key === "Escape") {
          closeChoice();
          btn.focus();
          return;
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          options[pos].click();
          return;
        }
        if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        if (e.key === "Home") pos = -1;
        if (e.key === "End") pos = options.length;
        do {
          pos =
            (pos +
              (["ArrowUp", "End"].includes(e.key) ? -1 : 1) +
              options.length) %
            options.length;
        } while (sel.options[pos].disabled);
        mark();
      };
      menu.focus({ preventScroll: true });
      mark();
      const box = menu.getBoundingClientRect(),
        top = btn.getBoundingClientRect().top;
      if (box.bottom > innerHeight - 12 || top < 70)
        window.scrollBy({
          top: Math.min(top - 80, box.bottom - innerHeight + 16),
          behavior: "instant",
        });
    };
  });
  list("[data-jump]").forEach(
    (a) =>
      (a.onclick = () => {
        pick.selectedIndex = +a.dataset.jump;
        pick.onchange();
      }),
  );

  return () => {
    closeChoice();
    delete scope.dataset.ready;
  };
}
