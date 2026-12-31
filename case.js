/*
  CASE STUDY PAGES: puts the page inside a desktop window, with the taskbar and start menu around it.
  Inside the Projects window (viewer.js) the desktop is already there, so only the case study itself is shown.
  Loads before app.js, which then fills in the case study as before. The look is in desktop.css and case.css.
*/
(function () {
  const page = document.querySelector("main.page");
  const back = page.querySelector(".back");
  const ja = document.documentElement.lang === "ja";
  const list = back ? back.getAttribute("href") : "./#projects";
  const label = "Projects";
  const img = (name) => `<img src="images/desktop/${name}.svg" alt="">`;
  const APPS = [["about", "About me"], ["projects", "Projects"], ["notes", "Notes"], ["extras", "Extras"], ["email", "Email"], ["resume", "Resume"]];

  document.body.classList.add("case");
  if (window.name === "case-view" && parent !== window) {
    const scroll = Object.assign(document.createElement("div"), { className: "scroll", tabIndex: -1 });
    page.before(scroll);
    scroll.append(page);
    if (back) back.remove();
    document.body.classList.add("is-framed");
    scroll.focus({ preventScroll: true });
    const tell = (type) => parent.postMessage({ type, title: document.title }, "*");
    addEventListener("pointerdown", () => tell("case-press"));
    // Ready once app.js has drawn the page and the fonts are in, or shortly after if they are slow
    addEventListener("DOMContentLoaded", () =>
      Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]).then(() => tell("case-ready")));
    return;
  }
  const desktop = document.createElement("div");
  desktop.className = "desktop";
  desktop.innerHTML = `
    <div class="window">
      <div class="titlebar">
        <p class="win-name">${img("projects")}${label}</p>
        <button type="button" data-go="./" aria-label="Minimise, back to the desktop"></button>
        <button type="button" data-max aria-label="Maximise" aria-pressed="false"></button>
        <button type="button" data-go="${list}" class="is-close" aria-label="Close, back to all projects"></button>
      </div>
      <div class="bar"></div>
      <div class="pane"><div class="scroll" tabindex="-1"></div></div>
    </div>`;
  page.before(desktop);
  document.head.append(Object.assign(document.createElement("script"), { src: "aquarium.js?v=3" }));
  const $ = (s, el = document) => el.querySelector(s);
  $(".bar", desktop).append(back || Object.assign(document.createElement("a"), { className: "back", href: list, textContent: "← Projects", lang: "en" }));
  $(".scroll", desktop).append(page);

  desktop.insertAdjacentHTML("afterend", `
  <nav class="start-menu" id="start-menu" aria-label="Start menu" lang="en" hidden>
    <div class="who"><span class="who-tile" aria-hidden="true"></span><p><strong>soniya</strong><span>Guest</span></p></div>
    <div class="menu-body">
      <ul>${APPS.map(([id, name]) => `<li><a href="./#${id}"><span class="app-icon">${img(id)}</span>${name}</a></li>`).join("")}</ul>
      <div class="menu-foot"><div class="orbs" role="group" aria-label="Colour"></div></div>
    </div>
  </nav>
  <footer class="taskbar" lang="en">
    <button type="button" class="start" id="start" aria-expanded="false" aria-controls="start-menu"><span class="start-dot" aria-hidden="true"></span>start</button>
    <img class="divider" src="images/desktop/divider.svg" alt="">
    <ul class="tasks" aria-label="Open windows">
      <li class="task is-active"><span class="task-main"><span class="app-icon">${img("projects")}</span><span class="label">${label}</span></span><button type="button" class="task-close" data-go="${list}" aria-label="Close ${label}">${img("close")}</button></li>
    </ul>
    <div class="tray">
      <div class="orbs" role="group" aria-label="Colour"></div>
      <div class="lang">
        <button type="button" class="chip" id="lang" aria-expanded="false" aria-controls="lang-menu" aria-label="Language: ${ja ? "Japanese" : "English"}">${ja ? "ja" : "en"}${img("caret")}</button>
        <ul class="lang-menu" id="lang-menu" hidden>
          <li>${ja ? '<a href="mobius.html">English</a>' : '<button type="button" aria-current="true">English</button>'}</li>
          <li><button type="button" lang="ja" ${ja ? 'aria-current="true"' : "disabled"}>日本語</button></li>
        </ul>
      </div>
      <p class="chip clock">${img("dot")}<time id="clock">--:--</time><img class="clock-divider" src="images/desktop/divider-clock.svg" alt=""><span>Goa</span></p>
    </div>
  </footer>`);

  const win = $(".window"), maxButton = $("[data-max]");
  maxButton.addEventListener("click", () => maxButton.setAttribute("aria-pressed", win.classList.toggle("is-max")));
  document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { location.href = b.dataset.go; }));

  // The same icons and widgets behind the window as on the home page
  fetch("./").then((r) => r.text()).then((html) => {
    const home = new DOMParser().parseFromString(html, "text/html");
    const parts = [".icons", ".widgets"].map((s) => home.querySelector(s)).filter(Boolean);
    parts.forEach((el) => el.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => { location.href = `./#${b.dataset.open}`; })));
    desktop.prepend(...parts);
    document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "widgets.css?v=11" }));
    ["widgets.js?v=11", "arrange.js?v=4", "icons.js?v=2"].forEach((src) => document.body.append(Object.assign(document.createElement("script"), { src, async: false })));
  }).catch(() => {});

  // Two pop-ups: the start menu and the language list
  const popups = [[$("#start"), $("#start-menu")], [$("#lang"), $("#lang-menu")]];
  const show = ([button, panel], on) => { panel.hidden = !on; button.setAttribute("aria-expanded", on); };
  popups.forEach((p) => p[0].addEventListener("click", () => show(p, p[1].hidden)));
  $("#lang-menu").addEventListener("click", () => show(popups[1], false));
  document.addEventListener("pointerdown", (e) => popups.forEach((p) => { if (!p.some((el) => el.contains(e.target))) show(p, false); }));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") popups.forEach((p) => { if (!p[1].hidden) { show(p, false); p[0].focus(); } });
  });

  // The time in Goa
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
  const tick = () => { $("#clock").textContent = time.format(new Date()); };
  tick();
  setInterval(tick, 5000);

  // The page scrolls inside the window, so hand it the keyboard
  $(".scroll").focus({ preventScroll: true });
})();
