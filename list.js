(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const cover = (im, i) => im.video
    ? `<video src="${im.video}" poster="${im.src}" width="1464" height="976" muted playsinline preload="none" aria-hidden="true"></video>`
    : `<img src="${im.src}" alt="" width="1440" height="960" ${i > 1 ? 'loading="lazy"' : ""}>`;

  const cards = (studies) => studies.map((s, i) => `
    <li class="card">
      <div class="cover">${cover(s.images[0], i)}</div>
      <p class="client">${s.posted}</p>
      <h2><a href="${s.id || "mobius"}.html">${s.title}</a></h2>
      <div class="felt" aria-hidden="true">${s.comments.map((c) => window.drawCharacter(c.feeling)).join("")}</div>
    </li>`).join("");
  const isPoc = (s) => s.kind === "poc";
  document.querySelector("#panel-projects .cards").innerHTML = cards(window.STUDIES.filter((s) => !isPoc(s)));
  document.querySelector("#panel-pocs .cards").innerHTML = cards(window.STUDIES.filter(isPoc));

  // Tabs. The address remembers the open one (#pocs), so the back link and shared links land on it.
  const tabs = [...document.querySelectorAll("[role=tab]")];
  const open = (id) => tabs.forEach((t) => {
    const on = t.getAttribute("aria-controls") === id;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  const fromAddress = () => open(location.hash === "#pocs" ? "panel-pocs" : "panel-projects");
  const choose = (t) => {
    const id = t.getAttribute("aria-controls");
    open(id);
    history.replaceState(null, "", id === "panel-pocs" ? "#pocs" : location.pathname + location.search);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => choose(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next = tabs[(i + 1) % tabs.length];
      next.focus();
      choose(next);
    });
  });
  addEventListener("hashchange", fromAddress);
  fromAddress();

  // An animated cover plays through once when it comes into view, and again when you point at its card
  document.querySelectorAll(".cover video").forEach((v) => {
    if (calm.matches) return;
    const play = () => { if (v.paused) v.play().catch(() => {}); };
    v.addEventListener("ended", () => v.load());
    new IntersectionObserver((entries, seen) => {
      if (entries.at(-1).isIntersecting) { play(); seen.disconnect(); }
    }, { threshold: 0.6 }).observe(v);
    v.closest(".card").addEventListener("pointerenter", play);
  });
})();
