/*
  Opens a case study inside the Projects window. Nothing around it reloads: the feed waits underneath, on the same spot,
  and the search and the left column stay in use beside it.
  The address still changes to the case study's own page (mobius.html), so sharing, refreshing and Back all work.
  The page is shown in a frame; case.js sees the frame's name and leaves out its own desktop.
*/
(function () {
  const win = document.querySelector("#projects-window");
  const pane = win.querySelector(".pane"), back = win.querySelector("[data-nav=back]"), forward = win.querySelector("[data-nav=forward]");
  const behind = [win.querySelector(".feed-main"), win.querySelector(".picked")];
  const HOME = location.pathname + location.search;
  const homeTitle = document.title;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = null, waiting = null, opener = null, last = "";

  const fade = (el, from, to) => {
    const ms = calm.matches ? 0 : 180;
    el.animate([{ opacity: from }, { opacity: to }], { duration: ms, easing: "ease-out", fill: "forwards" });
    // A timer, because an animation inside a closed window may never report that it finished
    return new Promise((done) => setTimeout(done, ms));
  };
  const setReading = (page) => {
    if (page) win.dataset.page = last = page; else delete win.dataset.page;
    back.disabled = !page;
    forward.disabled = !!page || !last;
    win.querySelector(".path span").textContent = `https://soniya.exp/projects${page ? `/${page.split(".")[0]}` : ""}`;
  };

  // The feed stays on screen until the case study is ready to take its place
  const reveal = async (next, title) => {
    if (next !== waiting) return;
    const old = frame;
    frame = next;
    waiting = null;
    pane.removeAttribute("aria-busy");
    document.title = title || homeTitle;
    behind.forEach((el) => { el.inert = true; });
    frame.contentWindow.focus();
    await fade(next, 0, 1);
    if (next === frame) pane.classList.add("is-reading");
    if (old) old.remove();
  };
  const show = (page) => {
    if (waiting) waiting.remove();
    setReading(page);
    const next = document.createElement("iframe");
    next.name = "case-view";
    next.title = "Case study";
    next.className = "viewer";
    next.src = page;
    waiting = next;
    pane.setAttribute("aria-busy", "true");
    // Normally the page says when it is ready; this covers one that never does
    next.addEventListener("load", () => reveal(next, next.contentDocument && next.contentDocument.title));
    pane.append(next);
  };
  const leave = () => {
    if (waiting) { waiting.remove(); waiting = null; }
    pane.removeAttribute("aria-busy");
    setReading("");
    pane.classList.remove("is-reading");
    if (!frame) return;
    const old = frame;
    frame = null;
    document.title = homeTitle;
    behind.forEach((el) => { el.inert = false; });
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    fade(old, 1, 0).then(() => old.remove());
  };
  const go = (page) => {
    window.openWindow("projects");
    window.noteAddress("pushState", { page }, page);
    show(page);
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("#projects-window a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute("href");
    if (/^[\w-]+\.html(#[\w-]+)?$/.test(href)) {
      e.preventDefault();
      opener = a;
      go(href);
    }
  });

  // Searching or filtering while a case study is open goes back to the list, and picking another project opens that one
  const toList = () => {
    if (!win.dataset.page) return;
    opener = null;
    window.noteAddress("pushState", null, `${HOME}#projects`);
    leave();
  };
  win.querySelector("#feed-search").addEventListener("input", toList);
  win.querySelector(".filters").addEventListener("click", (e) => {
    if (e.target.closest("[data-filter]")) return toList();
    const to = e.target.closest("[data-jump]");
    if (!to || !win.dataset.page) return;
    e.stopPropagation();
    opener = to;
    go(`${to.dataset.jump}.html`);
  });

  back.addEventListener("click", () => {
    if (history.state && history.state.page) history.back();
    else { leave(); window.openWindow("projects"); }
  });
  forward.addEventListener("click", () => go(last));

  addEventListener("popstate", (e) => {
    const page = e.state && e.state.page;
    if (!page) return leave();
    setReading(page);
    window.openWindow("projects");
    show(page);
  });
  win.addEventListener("close", leave);

  addEventListener("message", (e) => {
    const from = [frame, waiting].find((f) => f && f.contentWindow === e.source);
    if (!from || !e.data) return;
    if (e.data.type === "case-ready") reveal(from, e.data.title);
    if (e.data.type === "case-email") window.openWindow("email");
    // A press inside the frame brings the window forward and closes open menus, like a press anywhere else in it
    if (e.data.type === "case-press") win.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  });
})();
