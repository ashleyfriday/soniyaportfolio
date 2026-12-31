/*
  HOME PAGE: opens, moves, minimises and closes the windows written in index.html.
  A link can open one: ./#about, ./#projects, ./#pocs, ./#notes, ./#extras, ./#email, ./#resume
*/
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const startButton = $("#start"), menu = $("#start-menu"), tasks = $("#tasks");
  const langButton = $("#lang"), langMenu = $("#lang-menu");
  const windows = [...document.querySelectorAll(".window")];
  const byApp = Object.fromEntries(windows.map((w) => [w.dataset.app, w]));
  const taskOf = {};
  let top = 1, opened = 0;
  // The address names the window in front, so Back and refresh return to it.
  // While a case study is open in Projects (see viewer.js), that is the case study's own page.
  const HOME = location.pathname + location.search;
  const setAddress = (w) => {
    const app = w && w.dataset.app, page = w && w.dataset.page;
    if (app === "projects" && !page && location.hash === "#pocs") return;
    history.replaceState(page ? { page } : null, "", page || HOME + (app ? `#${app}` : ""));
  };

  const show = (button, panel, on) => { panel.hidden = !on; button.setAttribute("aria-expanded", on); };
  const showMenu = (on) => show(startButton, menu, on);
  const showLang = (on) => show(langButton, langMenu, on);

  // The window in front is the visible one with the highest z-index
  const front = () => windows.filter((w) => !w.hidden).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  const mark = () => {
    const active = front();
    for (const [app, task] of Object.entries(taskOf)) {
      const on = byApp[app] === active;
      task.classList.toggle("is-active", on);
      $(".task-main", task).setAttribute("aria-pressed", on);
      if (on) task.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };
  const raise = (w) => { if (front() !== w || !w.style.zIndex) w.style.zIndex = ++top; mark(); };

  // Always leaves the title bar within reach
  const place = (w, x, y) => {
    const bar = $(".taskbar").offsetHeight;
    w.style.left = Math.max(120 - w.offsetWidth, Math.min(x, innerWidth - 120)) + "px";
    w.style.top = Math.max(0, Math.min(y, innerHeight - bar - 56)) + "px";
  };

  const addTask = (w) => {
    const { app, label } = w.dataset;
    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `<button type="button" class="task-main" aria-label="${label}"><span class="app-icon"><img src="images/desktop/${app}.svg" alt=""></span><span class="label">${label}</span></button><button type="button" class="task-close" aria-label="Close ${label}"><img src="images/desktop/close.svg" alt=""></button>`;
    $(".task-main", li).addEventListener("click", () => (front() === w ? minimise(w) : open(app)));
    $(".task-close", li).addEventListener("click", () => close(w));
    taskOf[app] = li;
    tasks.append(li);
  };

  function open(app) {
    const w = byApp[app];
    const isNew = !taskOf[app];
    w.hidden = false;
    if (isNew) {
      addTask(w);
      // The first window sits where it does in the design; the next ones step down from it. Projects is larger and sits higher
      const step = (opened++ % 5) * 28, wide = app === "projects";
      const spareX = innerWidth - w.offsetWidth, spareY = innerHeight - $(".taskbar").offsetHeight - w.offsetHeight;
      const y = wide ? Math.min(53, spareY / 2) + Math.min(step, spareY / 2) : Math.min(spareY * 0.84 + step, spareY - 8);
      place(w, Math.max(0, Math.min(spareX * (wide ? 0.611 : 0.54) + step, spareX - 8)), Math.max(0, y));
    }
    raise(w);
    setAddress(w);
    if (isNew) w.dispatchEvent(new Event("open"));
    showMenu(false);
    w.focus({ preventScroll: true });
  }
  window.openWindow = open;
  function minimise(w) {
    w.hidden = true;
    mark();
    $(".task-main", taskOf[w.dataset.app]).focus();
  }
  function close(w) {
    w.hidden = true;
    w.classList.remove("is-max");
    $("[data-do=maximise]", w).setAttribute("aria-pressed", false);
    w.style.zIndex = "";
    taskOf[w.dataset.app].remove();
    delete taskOf[w.dataset.app];
    if (!Object.keys(taskOf).length) opened = 0;
    mark();
    w.dispatchEvent(new Event("close"));
    setAddress(front());
    (front() || startButton).focus({ preventScroll: true });
  }
  const maximise = (w) => $("[data-do=maximise]", w).setAttribute("aria-pressed", w.classList.toggle("is-max"));
  const act = { minimise, maximise, close };

  windows.forEach((w) => {
    w.addEventListener("pointerdown", () => raise(w));
    w.addEventListener("focusin", () => raise(w));
    const bar = $(".titlebar", w);
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-do]"); if (b) act[b.dataset.do](w); });
    bar.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) maximise(w); });
    bar.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest("button") || w.classList.contains("is-max") || matchMedia("(max-width: 720px)").matches) return;
      const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
      const move = (ev) => place(w, ev.clientX - dx, ev.clientY - dy);
      const stop = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("lostpointercapture", stop); };
      bar.setPointerCapture(e.pointerId);
      bar.addEventListener("pointermove", move);
      bar.addEventListener("lostpointercapture", stop);
    });
  });

  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => open(b.dataset.open)));
  startButton.addEventListener("click", () => showMenu(menu.hidden));
  langButton.addEventListener("click", () => showLang(langMenu.hidden));
  langMenu.addEventListener("click", () => { showLang(false); langButton.focus(); });
  document.addEventListener("pointerdown", (e) => {
    if (!menu.contains(e.target) && !startButton.contains(e.target)) showMenu(false);
    if (!e.target.closest(".lang")) showLang(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!langMenu.hidden) { showLang(false); langButton.focus(); }
    else if (!menu.hidden) { showMenu(false); startButton.focus(); }
  });
  addEventListener("resize", () => windows.forEach((w) => { if (!w.hidden) place(w, w.offsetLeft, w.offsetTop); }));

  // The time in Goa
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const tick = () => { $("#clock").textContent = time.format(new Date()); };
  tick();
  setInterval(tick, 5000);

  const fromAddress = () => {
    const app = location.hash === "#pocs" ? "projects" : location.hash.slice(1);
    if (Object.hasOwn(byApp, app) && front() !== byApp[app]) open(app);
  };
  addEventListener("hashchange", fromAddress);
  fromAddress();
})();
