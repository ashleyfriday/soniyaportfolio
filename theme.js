/*
  COLOURS: the round buttons in the taskbar (and in the start menu on phones) switch the whole site between blue (the usual one), green and pink.
  The choice is remembered on this device. The colours themselves are in theme.css.
  Loads in the head, so a page opens in the right colour straight away.
*/
(function () {
  const THEMES = [["green", "Green"], ["blue", "Blue"], ["pink", "Pink"]];
  const KEY = "colour"; // not "theme", so a pick made in the old green design doesn't hide the new one
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const apply = (name) => {
    root.dataset.theme = THEMES.some(([id]) => id === name) ? name : "blue";
    document.querySelectorAll("[data-pick-theme]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pickTheme === root.dataset.theme));
  };
  apply(read());

  addEventListener("DOMContentLoaded", () => {
    const orbs = THEMES.map(([id, label]) => `<button type="button" class="orb orb-${id}" data-pick-theme="${id}" aria-label="${label}" title="${label}"></button>`).join("");
    document.querySelectorAll(".orbs").forEach((el) => {
      el.innerHTML = orbs + (el.closest(".taskbar") ? '<span class="orb orb-large" aria-hidden="true"></span>' : "");
    });
    apply(read());
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick-theme]");
    if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.pickTheme); } catch {}
    apply(b.dataset.pickTheme);
  });
  // Keeps an open case study, and other tabs, in the same colour
  addEventListener("storage", (e) => { if (e.key === KEY || e.key === null) apply(read()); });
})();
