/*
  HOME SCREEN: drag any icon or widget to move it. Where things were put is remembered on this device. A widget that is closed is back on the next visit.
  From the keyboard: focus something, then Shift + Alt + an arrow key. "Tidy up" in the start menu puts everything back.
  Phones have a fixed arrangement instead: screens side by side, the player and the icons, the calendar and Bruno's note, then one for each other widget, with dots below to show which is on.
*/
(function () {
  const SLIP = 5; // how far a press may wander and still count as a click
  const desktop = document.querySelector(".desktop");
  const small = matchMedia("(max-width: 720px)");
  const items = [...desktop.querySelectorAll(".icons li, .widget")];
  const nameOf = (el) => el.className.match(/(?:icon|widget)-\w+/)[0];
  const KEY = "places-2"; // 2: the arrangement of Figma frame 260:7277
  const read = () => { try { return small.matches ? {} : JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  let places = read(), drag = null, swallow = false;

  // Saved as a share of the screen, so an arrangement still makes sense in another window size
  const put = (el, x, y) => { if (!el.matches(".is-big")) el.style.transform = x || y ? `translate(${x}px, ${y}px)` : ""; el._at = [x, y]; };
  const front = (el) => { items.forEach((i) => i.classList.toggle("is-front", i === el)); };
  const clamp = (el, x, y) => {
    const [ox, oy] = el._at, r = el.getBoundingClientRect(), bottom = document.querySelector(".taskbar").getBoundingClientRect().top;
    const left = r.left - ox, topEdge = r.top - oy;
    return [Math.max(-left, Math.min(innerWidth - left - r.width, x)), Math.max(-topEdge, Math.min(bottom - topEdge - r.height, y))];
  };
  const save = (el) => {
    const [x, y] = el._at;
    if (x || y) places[nameOf(el)] = [x / innerWidth, y / innerHeight]; else delete places[nameOf(el)];
    try { localStorage.setItem(KEY, JSON.stringify(places)); } catch {}
    offerTidy();
  };
  const offerTidy = () => { tidy.hidden = !Object.keys(places).length && !items.some((el) => el.hidden); countPages(); };

  const dots = Object.assign(document.createElement("div"), { className: "dots", role: "group", ariaLabel: "Screens" });
  document.body.append(dots);
  const markPage = () => {
    const now = Math.round(desktop.scrollLeft / desktop.clientWidth);
    [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === now));
  };
  const countPages = () => {
    const pages = 1 + items.filter((el) => el.matches(".widget:not(.widget-note, .widget-player)") && !el.hidden).length;
    dots.innerHTML = Array.from({ length: pages }, (_, i) => `<button type="button" aria-label="Screen ${i + 1} of ${pages}"></button>`).join("");
    markPage();
  };
  desktop.addEventListener("scroll", markPage, { passive: true });
  dots.addEventListener("click", (e) => {
    const to = [...dots.children].indexOf(e.target);
    if (to >= 0) desktop.scrollTo({ left: to * desktop.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  const tidy = Object.assign(document.createElement("button"), { type: "button", textContent: "Tidy up the desktop", hidden: true });
  document.querySelector(".menu-foot").append(tidy);
  tidy.addEventListener("click", () => {
    places = {};
    try { localStorage.removeItem(KEY); } catch {}
    items.forEach((el) => { el.hidden = false; put(el, 0, 0); });
    offerTidy();
    document.querySelector("#start").focus();
  });

  desktop.addEventListener("click", (e) => {
    const b = e.target.closest(".widget [data-close]");
    if (!b) return;
    b.closest(".widget").hidden = true;
    offerTidy();
    document.querySelector("#start").focus();
  });

  const arrange = () => {
    places = read();
    items.forEach((el) => {
      put(el, 0, 0);
      const p = places[nameOf(el)];
      if (p && !el.matches(".is-big")) put(el, ...clamp(el, p[0] * innerWidth, p[1] * innerHeight));
    });
    offerTidy();
  };

  const drop = (keep) => {
    if (!drag) return;
    const { el, lifted, from } = drag;
    drag = null;
    if (!lifted) return;
    el.classList.remove("is-lifted");
    if (keep) save(el); else put(el, ...from);
    // Letting go is not a click on whatever is underneath
    swallow = true;
    setTimeout(() => { swallow = false; }, 50);
  };
  items.forEach((el) => {
    el._at = [0, 0];
    el.addEventListener("pointerdown", (e) => {
      // Sliders, the foggy glass and text being edited already use a press and drag of their own
      if (small.matches || el.matches(".is-big") || e.button || !e.isPrimary || e.target.closest("input, canvas") || e.target === document.activeElement && e.target.matches("textarea")) return;
      drop(false);
      drag = { el, id: e.pointerId, x: e.clientX, y: e.clientY, from: [...el._at], lifted: false };
    });
  });
  const lift = () => {
    const { el, id } = drag;
    drag.lifted = true;
    drag.from = [...el._at];
    if (el.contains(document.activeElement)) document.activeElement.blur();
    getSelection().removeAllRanges();
    try { el.setPointerCapture(id); } catch {}
    el.classList.add("is-lifted");
    front(el);
  };
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.lifted && Math.hypot(dx, dy) > SLIP) lift();
    if (drag.lifted) put(drag.el, ...clamp(drag.el, drag.from[0] + dx, drag.from[1] + dy));
  });
  addEventListener("pointerup", (e) => { if (drag && e.pointerId === drag.id) drop(true); });
  addEventListener("pointercancel", (e) => { if (drag && e.pointerId === drag.id) drop(false); });
  addEventListener("blur", () => drop(true));
  // Once something is lifted, the finger moves it and not the page
  addEventListener("touchmove", (e) => { if (drag && drag.lifted) e.preventDefault(); }, { passive: false });
  desktop.addEventListener("contextmenu", (e) => { if (drag && e.target.closest(".icons, .widgets")) e.preventDefault(); });
  desktop.addEventListener("dragstart", (e) => { if (e.target.closest(".icons, .widgets")) e.preventDefault(); });
  addEventListener("click", (e) => { if (swallow) { e.preventDefault(); e.stopPropagation(); swallow = false; } }, true);

  desktop.addEventListener("keydown", (e) => {
    const by = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
    const el = e.target.closest(".icons li, .widget");
    if (!by || !el || small.matches || el.matches(".is-big") || !e.shiftKey || !e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    front(el);
    put(el, ...clamp(el, el._at[0] + by[0], el._at[1] + by[1]));
    save(el);
  }, true);

  addEventListener("resize", arrange);
  arrange();
})();
