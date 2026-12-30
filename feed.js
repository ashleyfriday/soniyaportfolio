/*
  PROJECTS WINDOW (index.html): a feed of every case study, with filters on the left and picked comments on the right.
  Titles, summaries, covers and comments come from the content files. Only the lists below live here.
*/
(function () {
  // The name in the project list, and the filters each project answers to. Edit the tags to change what a filter shows.
  const PROJECTS = {
    mobius: { name: "MOBiUS", tags: ["product", "ux", "ui", "app"] },
    lxme: { name: "LXME", tags: ["ux", "ui", "app"] },
    "csb-bank": { name: "CSB Bank", tags: ["ui", "app"] },
    "easy-pay": { name: "EasyPay Merchant", tags: ["ui", "app"] },
    "dmi-portal": { name: "DMI Dealer Portal", tags: ["product", "ux", "dashboard"] },
    "empower-card": { name: "Empower Card", tags: ["ux", "website"] },
    "reliance-careers": { name: "Reliance Careers", tags: ["ux", "ui", "website"] },
    "club-mahindra": { name: "Club Mahindra", tags: ["ux", "website"] },
    "tata-capital": { name: "Tata Capital", tags: ["product", "dashboard"] },
    "yes-securities": { name: "YES Securities", tags: ["ui", "website"] },
    poonawalla: { name: "Poonawalla Fincorp", tags: ["ux", "ui", "website"] },
    suryoday: { name: "Suryoday Bank", tags: ["ui", "website"] },
    pramerica: { name: "Pramerica", tags: ["product", "ux", "dashboard"] }
  };
  const FILTERS = [
    { heading: "Type of design", items: [["all", "All work"], ["product", "Product design"], ["ux", "UX design"], ["ui", "UI design"]] },
    { heading: "Made for", items: [["app", "Mobile apps"], ["website", "Websites"], ["dashboard", "Dashboards"]] }
  ];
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
  const isPoc = (s) => s.kind === "poc";
  const studies = [...window.STUDIES].sort((a, b) => isPoc(a) - isPoc(b));
  const fact = (s, key) => (s.facts.find(([k]) => k === key) || [])[1];

  // Only shown once it is filled in
  const year = (s) => fact(s, "Year") && `<span class="year">${fact(s, "Year")}</span>`;

  const icon = (d) => `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICONS = {
    up: icon("M10 2.8 3.2 10h3.6v6.8h6.4V10h3.6z"),
    down: icon("M10 17.2 3.2 10h3.6V3.2h6.4V10h3.6z"),
    comment: icon("M10 3a7 7 0 1 1-3.3 13.2L3 17l.9-3.5A7 7 0 0 1 10 3z"),
    share: icon("M11.5 4 17 9.3l-5.5 5.2v-3.2C7.5 11.3 5 12.5 3 16c.3-5 3.2-8.5 8.5-8.9z")
  };

  /* ---------- Feed ---------- */
  // Pictures wait in data-src / data-poster until their post is close
  const media = (im) => im.video
    ? `<video data-src="${im.video}" data-poster="${im.src}" width="1464" height="976" muted playsinline preload="none" aria-hidden="true"></video>`
    : `<img data-src="${im.src}" alt="" width="1440" height="960">`;
  $(".feed").innerHTML = studies.map((s) => {
    const id = idOf(s), { name } = PROJECTS[id];
    return `
    <li class="feed-post" id="post-${id}" data-id="${id}">
      <p class="post-by">${[`<strong>p/${id}</strong>`, `<strong>${fact(s, "Platform")}</strong>`, isPoc(s) && "<strong>POC</strong>", year(s)].filter(Boolean).join('<span aria-hidden="true">•</span>')}</p>
      <h3><a href="${id}.html">${s.title}</a></h3>
      <p class="post-summary">${s.summary}</p>
      <div class="post-media">${media(s.images[0])}</div>
      <div class="post-actions">
        <div class="vote" role="group" aria-label="Vote on ${name}">
          <button type="button" data-dir="1" aria-label="Upvote">${ICONS.up}</button><span class="count"></span><button type="button" data-dir="-1" aria-label="Downvote">${ICONS.down}</button>
        </div>
        <a class="pill" href="${id}.html#comments" aria-label="${s.comments.length} comments on ${name}">${ICONS.comment}${s.comments.length}</a>
        <button type="button" class="pill" data-share aria-label="Share ${name}">${ICONS.share}<span aria-live="polite">Share</span></button>
      </div>
    </li>`;
  }).join("");
  const posts = $$(".feed-post");

  /* ---------- Left: filters and the project list ---------- */
  const group = (heading, items, cls = "") => `<details class="side-group ${cls}" open><summary>${heading}</summary><ul>${items}</ul></details>`;
  $(".filters").innerHTML = FILTERS.map((g) => group(g.heading, g.items.map(([key, label]) =>
    `<li><button type="button" data-filter="${key}">${label}<span class="n"></span></button></li>`).join(""))).join("")
    + group("Projects", studies.map((s) =>
      `<li><button type="button" data-jump="${idOf(s)}">p/${idOf(s)}</button></li>`).join(""), "jump-list");

  // Search looks through the name, title, summary and questions; every word has to appear
  const words = Object.fromEntries(studies.map((s) =>
    [idOf(s), [PROJECTS[idOf(s)].name, s.posted, s.title, s.summary, fact(s, "Platform"), ...s.comments.map((c) => c.question)].join(" ").toLowerCase()]));
  const search = $("#feed-search");
  const inSearch = (s) => search.value.toLowerCase().split(/\s+/).every((w) => words[idOf(s)].includes(w));

  let kind = "all", filter = "all";
  const inKind = (s, k = kind) => k === "all" || (k === "pocs") === isPoc(s);
  const inFilter = (s, f = filter) => f === "all" || PROJECTS[idOf(s)].tags.includes(f);
  const paint = () => {
    const shown = new Set(studies.filter((s) => inKind(s) && inFilter(s) && inSearch(s)).map(idOf));
    posts.forEach((p) => { p.hidden = !shown.has(p.dataset.id); });
    $$("[data-jump]").forEach((b) => { b.parentElement.hidden = !shown.has(b.dataset.jump); });
    $$("[data-kind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kind === kind));
    $$("[data-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.filter === filter);
      $(".n", b).textContent = studies.filter((s) => inKind(s) && inSearch(s) && inFilter(s, b.dataset.filter)).length;
    });
    $(".feed-empty").hidden = shown.size > 0;
    $("#feed-status").textContent = `${shown.size} ${shown.size === 1 ? "project" : "projects"} shown`;
  };
  const choose = (next) => {
    ({ kind = kind, filter = filter } = next);
    paint();
    $(".scroll").scrollTop = 0;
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

  /* ---------- Votes: the same ones the case study pages keep on this device ---------- */
  const keyOf = (id) => (id === "mobius" ? "case-votes" : `case-votes-${id}`);
  const readVotes = (id) => { try { return JSON.parse(localStorage.getItem(keyOf(id))) || {}; } catch { return {}; } };
  const mine = {};
  const paintVote = (post) => {
    const v = mine[post.dataset.id], el = $(".vote", post);
    el.dataset.state = v;
    $(".count", el).textContent = 1 + v;
    $$("button", el).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.dir === v));
  };
  const loadVotes = () => posts.forEach((p) => { mine[p.dataset.id] = readVotes(p.dataset.id).post || 0; paintVote(p); });
  loadVotes();
  // A vote cast inside an open case study shows up here too
  addEventListener("storage", loadVotes);
  addEventListener("pageshow", (e) => { if (e.persisted) loadVotes(); });

  const share = async (button) => {
    const label = $("span", button), id = button.closest(".feed-post").dataset.id;
    try { await navigator.clipboard.writeText(new URL(`${id}.html`, location.href).href); label.textContent = "Link copied"; }
    catch { label.textContent = "Couldn’t copy"; }
    setTimeout(() => { label.textContent = "Share"; }, 1800);
  };

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter], [data-kind], [data-jump], [data-dir], [data-share], [data-reset]");
    if (!b) return;
    if (b.dataset.filter) choose({ filter: b.dataset.filter });
    else if (b.dataset.kind) {
      choose({ kind: b.dataset.kind });
      history.replaceState(null, "", kind === "pocs" ? "#pocs" : "#projects");
    } else if (b.dataset.jump) {
      const post = $(`#post-${b.dataset.jump}`);
      post.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
      $("h3 a", post).focus({ preventScroll: true });
    } else if (b.dataset.dir) {
      const post = b.closest(".feed-post"), id = post.dataset.id;
      mine[id] = mine[id] === +b.dataset.dir ? 0 : +b.dataset.dir;
      try { localStorage.setItem(keyOf(id), JSON.stringify({ ...readVotes(id), post: mine[id] })); } catch {}
      paintVote(post);
    } else if ("share" in b.dataset) share(b);
    else { search.value = ""; choose({ kind: "all", filter: "all" }); }
  });
  search.addEventListener("input", () => choose({}));

  /* ---------- Covers load when close; an animated one plays through once in view, and again when pointed at ---------- */
  const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    if (target.dataset.poster) target.poster = target.dataset.poster;
    target.src = target.dataset.src;
    near.unobserve(target);
  }), { root: $(".scroll"), rootMargin: "600px 0px" });
  const inView = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) target.pause();
    else if (!target.dataset.played) target.play().catch(() => {});
  }), { root: $(".scroll"), threshold: 0.6 });
  $$(".post-media > *").forEach((m) => {
    near.observe(m);
    if (m.tagName !== "VIDEO" || calm.matches) return;
    inView.observe(m);
    m.addEventListener("ended", () => { m.dataset.played = "yes"; m.load(); });
    m.closest(".feed-post").addEventListener("pointerenter", () => { if (m.paused) m.play().catch(() => {}); });
  });

  // ./#pocs opens the feed on the POCs
  const fromAddress = () => { if (location.hash === "#pocs") choose({ kind: "pocs", filter: "all" }); };
  addEventListener("hashchange", fromAddress);
  paint();
  fromAddress();

  /* ---------- Coming back from a case study lands on the same filters and the same spot ---------- */
  const PLACE = "feed-place";
  addEventListener("pagehide", () => {
    if (root.hidden) return;
    try { sessionStorage.setItem(PLACE, JSON.stringify({ kind, filter, find: search.value, top: $(".scroll").scrollTop })); } catch {}
  });
  root.addEventListener("open", () => {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(PLACE)); sessionStorage.removeItem(PLACE); } catch {}
    if (!saved || (saved.kind === "pocs") !== (location.hash === "#pocs")) return;
    search.value = saved.find;
    choose({ kind: saved.kind, filter: saved.filter });
    $(".scroll").scrollTop = saved.top;
  }, { once: true });
})();
