/*
  CASE STUDY PAGES: puts the page inside a desktop window, with the taskbar and start menu around it.
  Inside the Projects window (viewer.js) the desktop is already there, so only the case study itself is shown.
  Loads before app.js, which then fills in the case study as before. The look is in desktop.css and case.css.
*/
(function () {
  // Where the profile beside every case study leads. One that is empty shows, but can't be pressed; without an email the button opens the Email window
  const PROFILE = { linkedin: "", instagram: "", email: "" };
  const page = document.querySelector("main.page");
  const back = page.querySelector(".back");
  const ja = document.documentElement.lang === "ja";
  // Opened as a file, "./" would be the folder and not the home page
  const HOME = location.protocol === "file:" ? "index.html" : "./";
  const list = HOME + (back ? back.hash : "#projects");
  const label = "Projects";
  const img = (name) => `<img src="images/desktop/${name}.svg" alt="">`;
  const APPS = [["about", "About me"], ["projects", "Projects"], ["notes", "Notes"], ["extras", "Extras"], ["email", "Email"], ["resume", "Resume"]];

  document.body.classList.add("case");

  /* ---------- The profile to the right of the case study, or below it when there is no room ---------- */
  const words = ja
    ? { title: "プロフィール", role: "プロダクトデザイナー", about: "銀行、融資、投資、保険のアプリやウェブサイトをデザインしています。", hire: "お仕事のご相談" }
    : { title: "Profile", role: "Product designer, Goa", about: "I design apps and websites for banking, lending, investing and insurance.", hire: "Hire me" };
  const LOGOS = {
    linkedin: '<path d="M4.500 8v7.500M4.500 4.700v.1M8.500 15.500V8M8.500 11.200c0-4.200 7-4.400 7 0v4.300"/>',
    instagram: '<rect x="3" y="3" width="14" height="14" rx="4"/><circle cx="10" cy="10" r="3.200"/><path d="M14 6v.1"/>'
  };
  const social = (key, name) => `<li><a class="profile-link" ${PROFILE[key] ? `href="${PROFILE[key]}" target="_blank" rel="noopener"` : 'role="link" aria-disabled="true"'}><svg class="icon" viewBox="0 0 20 20" aria-hidden="true">${LOGOS[key]}</svg>${name}</a></li>`;
  const profile = document.createElement("aside");
  profile.className = "profile";
  profile.setAttribute("aria-label", words.title);
  profile.innerHTML = `
    <p class="profile-head">${img("about-title")}Contact.txt</p>
    <div class="profile-photo"><img src="images/desktop/portrait.png" alt="" width="1180" height="834"></div>
    <div class="profile-card">
      <p class="profile-name">Soniya</p>
      <p class="profile-role">${words.role}</p>
      <p class="profile-about">${words.about}</p>
    </div>
    <ul>${social("linkedin", "LinkedIn")}${social("instagram", "Instagram")}</ul>
    <a class="profile-hire" href="${PROFILE.email ? `mailto:${PROFILE.email}` : `${HOME}#email`}">${words.hire}</a>`;
  const layout = Object.assign(document.createElement("div"), { className: "case-layout" });
  page.before(layout);
  layout.append(page, profile);
  if (window.name === "case-view" && parent !== window) {
    const scroll = Object.assign(document.createElement("div"), { className: "scroll", tabIndex: -1 });
    layout.before(scroll);
    scroll.append(layout);
    if (back) back.remove();
    document.body.classList.add("is-framed");
    scroll.focus({ preventScroll: true });
    const tell = (type) => parent.postMessage({ type, title: document.title }, "*");
    addEventListener("pointerdown", () => tell("case-press"));
    // The Email window belongs to the desktop around this frame
    if (!PROFILE.email) profile.querySelector(".profile-hire").addEventListener("click", (e) => { e.preventDefault(); tell("case-email"); });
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
        <span class="win-name"></span>
        <button type="button" data-go="${HOME}" aria-label="Minimise, back to the desktop"></button>
        <button type="button" data-max aria-label="Maximise" aria-pressed="false"></button>
        <button type="button" data-go="${list}" class="is-close" aria-label="Close, back to all projects"></button>
      </div>
      <div class="path-bar" lang="en">
        <a href="${list}" aria-label="Back to all projects"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4.500M9.500 4.500 4 10l5.500 5.500"/></svg></a>
        <button type="button" aria-label="Forward" disabled><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11.500M10.500 4.500 16 10l-5.500 5.500"/></svg></button>
        <p class="path is-address"><span>https://soniya.exp/projects/${location.pathname.split("/").pop().split(".")[0]}</span><svg class="icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M22.7761 17.1667L25.5738 17.1919C26.5334 17.2005 26.9311 18.4245 26.1599 18.9955L23.9113 20.6603C23.5684 20.9142 23.4243 21.3576 23.5525 21.7645L24.3931 24.4331C24.6814 25.3483 23.6402 26.1048 22.8588 25.5478L20.5806 23.9237C20.2332 23.6761 19.767 23.6761 19.4196 23.9237L17.1414 25.5478C16.3601 26.1048 15.3189 25.3483 15.6072 24.4331L16.4477 21.7645C16.5759 21.3576 16.4318 20.9142 16.089 20.6603L13.8404 18.9955C13.0692 18.4245 13.4669 17.2005 14.4264 17.1919L17.2242 17.1667C17.6507 17.1628 18.0279 16.8888 18.1634 16.4843L19.0519 13.8313C19.3566 12.9213 20.6436 12.9213 20.9484 13.8313L21.8369 16.4843C21.9723 16.8888 22.3495 17.1628 22.7761 17.1667Z"/></svg></p>
      </div>
      <div class="pane"><div class="scroll" tabindex="-1"></div></div>
    </div>`;
  layout.before(desktop);
  document.body.prepend(Object.assign(document.createElement("div"), { className: "backdrop", ariaHidden: "true" }));
  const $ = (s, el = document) => el.querySelector(s);
  if (back) back.remove();
  $(".scroll", desktop).append(layout);

  desktop.insertAdjacentHTML("afterend", `
  <nav class="start-menu" id="start-menu" aria-label="Start menu" lang="en" hidden>
    <div class="who"><span class="who-tile" aria-hidden="true"></span><p><strong>soniya</strong><span>Guest</span></p></div>
    <div class="menu-body">
      <ul>${APPS.map(([id, name]) => `<li><a href="${HOME}#${id}"><span class="app-icon">${img(id)}</span>${name}</a></li>`).join("")}</ul>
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

  // The same widgets behind the window as on the home page
  fetch("./").then((r) => r.text()).then((html) => {
    const home = new DOMParser().parseFromString(html, "text/html");
    const widgets = home.querySelector(".widgets");
    widgets.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => { location.href = `${HOME}#${b.dataset.open}`; }));
    desktop.prepend(widgets);
    document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "widgets.css?v=17" }));
    ["widgets.js?v=15", "arrange.js?v=10"].forEach((src) => document.body.append(Object.assign(document.createElement("script"), { src, async: false })));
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
