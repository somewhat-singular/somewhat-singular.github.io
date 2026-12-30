// Filters, sorting and links to a release or a section, which open it. Without JavaScript, the page still shows every release.
(() => {
  document.documentElement.classList.add("js");
  const $ = id => document.getElementById(id);
  const list = $("releases"), rows = [...list.querySelectorAll("details")], filters = ["lab", "region", "type", "licence", "size"];
  const number = (row, key) => Number(row.dataset[key] || -1);
  const orders = {
    main: (a, b) => a.dataset.order - b.dataset.order,
    size: (a, b) => number(b, "params") - number(a, "params") || a.dataset.order - b.dataset.order,
    date: (a, b) => (b.dataset.date || "").localeCompare(a.dataset.date || "") || a.dataset.order - b.dataset.order,
    name: (a, b) => a.dataset.name.localeCompare(b.dataset.name),
  };

  function show() {
    const words = $("search").value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const row of rows) {
      const fits = filters.every(f => !$(f).value || row.dataset[f].split(" ").includes($(f).value))
        && words.every(w => row.dataset.text.includes(w));
      row.hidden = !fits;
      shown += fits;
    }
    $("count").textContent = shown === rows.length ? `${shown} releases` : `${shown} of ${rows.length} releases`;
    $("none").hidden = shown > 0;
    $("reset").hidden = !$("search").value && filters.every(f => !$(f).value);
  }

  function reset() {
    for (const id of ["search", ...filters]) $(id).value = "";
    show();
  }

  function openLinked() {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch { return; }
    const target = id && $(id);
    if (!target || target.tagName !== "DETAILS") return;
    if (target.hidden) reset();
    for (let box = target; box; box = box.parentElement.closest("details")) box.open = true;
    target.scrollIntoView();
  }

  // A bar of a chart filters the list.
  for (const bar of document.querySelectorAll("[data-filter]")) bar.addEventListener("click", () => {
    reset();
    $(bar.dataset.filter).value = bar.dataset.value;
    show();
  });

  // One tooltip for all the charts, with the mouse or the keyboard.
  const tip = document.createElement("div");
  tip.id = "tip";
  tip.hidden = true;
  tip.setAttribute("aria-hidden", "true"); // the same text is the name of the link
  document.body.append(tip);
  function point(mark) {
    tip.hidden = !mark;
    if (!mark) return;
    tip.textContent = mark.dataset.tip;
    const at = mark.getBoundingClientRect(), box = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(innerWidth - box.width - 8, at.left + at.width / 2 - box.width / 2)) + "px";
    tip.style.top = (at.top - box.height - 8 > 0 ? at.top - box.height - 8 : at.bottom + 8) + "px";
  }
  for (const type of ["pointerover", "focusin"]) document.addEventListener(type, e => point(e.target.closest("[data-tip]")));
  document.addEventListener("focusout", () => point(null));
  addEventListener("scroll", () => point(null), { passive: true });

  $("search").addEventListener("input", show);
  for (const f of filters) $(f).addEventListener("change", show);
  $("sort").addEventListener("change", () => list.querySelector(".columns").after(...[...rows].sort(orders[$("sort").value])));
  $("reset").addEventListener("click", () => { reset(); $("search").focus(); });
  addEventListener("hashchange", openLinked);
  document.addEventListener("click", e => { // the same link clicked twice does not change the address
    const link = e.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) openLinked();
  });
  show();
  // A reload starts folded again, even after a click on a card left its name in the address.
  const visit = performance.getEntriesByType("navigation")[0];
  if (visit && visit.type === "reload") {
    history.replaceState(null, "", location.pathname + location.search);
    const foldAll = () => document.querySelectorAll("main details[open]").forEach(d => { d.open = false; });
    foldAll();
    addEventListener("load", foldAll);
  } else openLinked();
})();
