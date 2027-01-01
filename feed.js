/*
  PROJECTS WINDOW (index.html): large ones with one or two small ones between them, with filters on the left and picked comments on the right.
  Titles, covers and comments come from the content files. Only the lists below live here.
*/
(function () {
  // The name search knows each project by, the field it is filed under (p/finance), and the filters it answers to
  const PROJECTS = {
    mobius: { name: "MOBiUS", field: "finance", tags: ["product", "ux", "ui", "app"] },
    lxme: { name: "LXME", field: "finance", tags: ["ux", "ui", "app"] },
    "csb-bank": { name: "CSB Bank", field: "finance", tags: ["ui", "app"] },
    "easy-pay": { name: "EasyPay Merchant", field: "finance", tags: ["ui", "app"] },
    "dmi-portal": { name: "DMI Dealer Portal", field: "finance", tags: ["product", "ux", "dashboard"] },
    "empower-card": { name: "Empower Card", field: "finance", tags: ["ux", "website"] },
    "reliance-careers": { name: "Reliance Careers", field: "careers", tags: ["ux", "ui", "website"] },
    "club-mahindra": { name: "Club Mahindra", field: "travel", tags: ["ux", "website"] },
    "tata-capital": { name: "Tata Capital", field: "finance", tags: ["product", "dashboard"] },
    "yes-securities": { name: "YES Securities", field: "finance", tags: ["ui", "website"] },
    poonawalla: { name: "Poonawalla Fincorp", field: "finance", tags: ["ux", "ui", "website"] },
    suryoday: { name: "Suryoday Bank", field: "finance", tags: ["ui", "website"] },
    pramerica: { name: "Pramerica", field: "insurance", tags: ["product", "ux", "dashboard"] }
  };
  const FILTERS = [
    { heading: "My specialty", items: [["product", "Product design"], ["ux", "UX design"], ["ui", "UI design"]] },
    { heading: "Interfaces", items: [["app", "Mobile apps"], ["website", "Websites"], ["dashboard", "Dashboards"]] }
  ];
  // Placeholders until the real names are in
  const CRINGE = Array.from({ length: 10 }, (_, i) => `#project ${i + 1}`);
  // The right column, in order: [project, feeling]. An answer still in [square brackets] is skipped.
  const PICKED = [
    ["mobius", "empathy"], ["lxme", "brave"], ["club-mahindra", "stuck"], ["easy-pay", "curious"],
    ["reliance-careers", "curious"], ["dmi-portal", "proud"], ["csb-bank", "proud"], ["empower-card", "stuck"], ["lxme", "doubt"]
  ];

  const root = document.querySelector("#projects-window");
  const $ = (s, el = root) => el.querySelector(s);
  const $$ = (s, el = root) => [...el.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const idOf = (s) => s.id || "mobius";
  const fieldOf = (id) => PROJECTS[id].field;
  const isPoc = (s) => s.kind === "poc";
  const studies = [...window.STUDIES].sort((a, b) => isPoc(a) - isPoc(b));
  const fact = (s, key) => ((s.facts || []).find(([k]) => k === key) || [])[1];

  // Only shown once it is filled in
  const year = (s) => fact(s, "Year") && `<span class="year">${fact(s, "Year")}</span>`;

  /* ---------- Feed ---------- */
  // Pictures wait in data-src / data-poster until their post is close
  const media = (im) => im.video
    ? `<video data-src="${im.video}" data-poster="${im.src}" width="1464" height="976" muted playsinline preload="none" aria-hidden="true"></video>`
    : `<img data-src="${im.src}" alt="" width="1440" height="960">`;
  $(".feed").innerHTML = studies.map((s) => {
    const id = idOf(s);
    return `
    <li class="feed-post" data-id="${id}">
      <div class="post-text">
        <p class="post-by">${[`<strong>p/${fieldOf(id)}</strong>`, `<strong>${id}</strong>`, year(s)].filter(Boolean).join('<span aria-hidden="true">•</span>')}</p>
        <h3><a href="${id}.html">${s.title}</a></h3>
      </div>
      <div class="post-media">${media(s.images[0])}</div>
    </li>`;
  }).join("");
  const posts = $$(".feed-post");

  /* ---------- Left: filters and the project list ---------- */
  const group = (heading, items, open) => `<details class="side-group"${open ? " open" : ""}><summary>${heading}</summary><ul>${items}</ul></details>`;
  $(".filters").innerHTML = FILTERS.map((g, i) => group(g.heading, g.items.map(([key, label]) =>
    `<li><button type="button" data-filter="${key}">${label}<span class="n"></span></button></li>`).join(""), !i)).join("")
    + group("Projects", studies.map((s) =>
      `<li><button type="button" data-jump="${idOf(s)}">p/${idOf(s)}</button></li>`).join(""))
    + group("Projects I cringe at", CRINGE.map((name) => `<li><span>${name}</span></li>`).join(""));

  // Narrow windows have the same filters as checkboxes, in a menu beside the tabs
  const menu = $(".filter-menu");
  $(".filter-list").innerHTML = FILTERS.map((g) => `<fieldset><legend>${g.heading}</legend>${g.items.map(([key, label]) =>
    `<label><input type="checkbox" value="${key}">${label}<span class="n"></span></label>`).join("")}</fieldset>`).join("");

  // Search looks through the name, title, summary and questions; every word has to appear
  const words = Object.fromEntries(studies.map((s) =>
    [idOf(s), [PROJECTS[idOf(s)].name, fieldOf(idOf(s)), s.posted, s.title, s.summary, fact(s, "Platform"), ...s.comments.map((c) => c.question)].join(" ").toLowerCase()]));
  const search = $("#feed-search");
  const inSearch = (s) => search.value.toLowerCase().split(/\s+/).every((w) => words[idOf(s)].includes(w));

  const scroll = $(".scroll");
  // A large project, one or two small ones, a large one, and so on, so two large ones never meet. Drawn anew on every visit
  let gaps = studies.map(() => (Math.random() < 0.5 ? 1 : 2));
  const pickLarge = (ids) => {
    const large = [];
    for (let i = 0, n = 0; i < ids.length; i += gaps[n++] + 1) large.push(ids[i]);
    return large;
  };

  let kind = "all", filters = []; // no filters is all work
  const inKind = (s) => kind === "all" || (kind === "pocs") === isPoc(s);
  const hasTag = (s, f) => PROJECTS[idOf(s)].tags.includes(f);
  // Any of the ones picked under a heading, and under both headings if both have some
  const inFilters = (s) => FILTERS.every(({ items }) => {
    const picked = items.map(([key]) => key).filter((key) => filters.includes(key));
    return !picked.length || picked.some((f) => hasTag(s, f));
  });
  const paint = () => {
    const shown = studies.filter((s) => inKind(s) && inFilters(s) && inSearch(s)).map(idOf);
    const large = pickLarge(shown);
    posts.forEach((p) => {
      p.hidden = !shown.includes(p.dataset.id);
      p.classList.toggle("is-large", large.includes(p.dataset.id));
      p.classList.toggle("is-first", p.dataset.id === shown[0]);
    });
    $$("[data-jump]").forEach((b) => { b.parentElement.hidden = !shown.includes(b.dataset.jump); });
    $$("[data-kind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kind === kind));
    const count = (f) => studies.filter((s) => inKind(s) && inSearch(s) && hasTag(s, f)).length;
    $$("[data-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", filters.includes(b.dataset.filter));
      $(".n", b).textContent = count(b.dataset.filter);
    });
    $$("input", menu).forEach((box) => {
      box.checked = filters.includes(box.value);
      box.nextElementSibling.textContent = count(box.value);
    });
    $("summary .n", menu).textContent = filters.length || "";
    $(".feed-empty").hidden = shown.length > 0;
    $("#feed-status").textContent = `${shown.length} ${shown.length === 1 ? "project" : "projects"} shown`;
  };
  const choose = (next = {}) => {
    ({ kind = kind, filters = filters } = next);
    paint();
    scroll.scrollTop = 0;
  };

  /* ---------- Right: picked comments ---------- */
  $(".picked ul").innerHTML = PICKED.map(([id, feeling]) => {
    const s = studies.find((x) => idOf(x) === id);
    const c = s && s.comments.find((x) => x.feeling === feeling);
    if (!c || c.answer[0].startsWith("[")) return "";
    return `
    <li><a href="${id}.html#${feeling}">
      <span class="picked-by">${window.drawCharacter(feeling)}p/${id}</span>
      <strong>${c.question}</strong>
      <span class="picked-answer">${c.answer[0]}</span>
    </a></li>`;
  }).join("");

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter], [data-kind], [data-jump], [data-reset]");
    if (!b) return;
    // Pressing the one that is on turns it off
    if (b.dataset.filter) choose({ filters: b.getAttribute("aria-pressed") === "true" ? [] : [b.dataset.filter] });
    else if (b.dataset.jump) {
      const post = $(`.feed-post[data-id="${b.dataset.jump}"]`);
      post.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
      $("h3 a", post).focus({ preventScroll: true });
    } else {
      if ("reset" in b.dataset) search.value = "";
      choose(b.dataset.kind ? { kind: b.dataset.kind } : { kind: "all", filters: [] });
      history.replaceState(null, "", kind === "pocs" ? "#pocs" : "#projects");
    }
  });
  search.addEventListener("input", () => choose());
  menu.addEventListener("change", ({ target: { value, checked } }) =>
    choose({ filters: checked ? [...filters, value] : filters.filter((f) => f !== value) }));
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) menu.open = false; });
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !menu.open) return;
    e.stopPropagation();
    menu.open = false;
    $("summary", menu).focus();
  });

  /* ---------- Covers load when close; a large one plays through once in view if it is animated, and any plays when pointed at ---------- */
  const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    if (target.dataset.poster) target.poster = target.dataset.poster;
    target.src = target.dataset.src;
    near.unobserve(target);
  }), { root: scroll, rootMargin: "600px 0px" });
  const inView = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) target.pause();
    else if (!target.dataset.played && target.closest(".is-large")) target.play().catch(() => {});
  }), { root: scroll, threshold: 0.6 });
  $$(".post-media > *").forEach((m) => {
    near.observe(m);
    if (m.tagName !== "VIDEO" || calm.matches) return;
    inView.observe(m);
    m.addEventListener("ended", () => { m.dataset.played = "yes"; m.load(); });
    m.closest(".feed-post").addEventListener("pointerenter", () => { if (m.paused) m.play().catch(() => {}); });
  });

  // ./#pocs opens the feed on the POCs
  const fromAddress = () => { if (location.hash === "#pocs") choose({ kind: "pocs", filters: [] }); };
  addEventListener("hashchange", fromAddress);
  paint();
  fromAddress();

  /* ---------- Coming back from a case study lands on the same filters and the same spot ---------- */
  const PLACE = "feed-place";
  addEventListener("pagehide", () => {
    if (root.hidden) return;
    try { sessionStorage.setItem(PLACE, JSON.stringify({ gaps, kind, filters, find: search.value, top: scroll.scrollTop })); } catch {}
  });
  root.addEventListener("open", () => {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(PLACE)); sessionStorage.removeItem(PLACE); } catch {}
    if (!saved || (saved.kind === "pocs") !== (location.hash === "#pocs")) return;
    search.value = saved.find;
    gaps = saved.gaps || gaps;
    choose({ kind: saved.kind, filters: saved.filters || [] });
    // A filter that is still on must not be hidden in a closed section
    $$('[data-filter][aria-pressed="true"]').forEach((b) => { b.closest("details").open = true; });
    scroll.scrollTop = saved.top;
  }, { once: true });
})();
