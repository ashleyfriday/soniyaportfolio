/*
  HOME SCREEN: drag any icon or widget to move it. Where things were put is remembered on this device.
  From the keyboard: focus something, then Shift + Alt + an arrow key. "Tidy up" in the start menu puts everything back.
*/
(function () {
  const SLIP = 5; // how far a press may wander and still count as a click
  const desktop = document.querySelector(".desktop"), shelf = desktop.querySelector(".widgets");
  const small = matchMedia("(max-width: 720px)");
  const items = [...desktop.querySelectorAll(".icons li, .widget")];
  const nameOf = (el) => el.className.match(/(?:icon|widget)-\w+/)[0];
  // Phones have their own arrangement, so they keep their own places
  const key = () => (small.matches ? "places-phone" : "places");
  const read = () => { try { return JSON.parse(localStorage.getItem(key())) || {}; } catch { return {}; } };
  let places = read(), drag = null, swallow = false;

  // Saved as a share of the screen, so an arrangement still makes sense in another window size
  const put = (el, x, y) => { el.style.transform = x || y ? `translate(${x}px, ${y}px)` : ""; el._at = [x, y]; };
  // The player moves the photo viewer aside for its screen (widgets.js). Picking it up makes that its own place
  const settle = (el, keep) => {
    const [x, y] = el._shift || [0, 0];
    if (!x && !y) return;
    el._shift = [0, 0];
    el.classList.remove("is-shifting");
    el.style.translate = "";
    if (keep) put(el, el._at[0] + x, el._at[1] + y);
  };
  const area = (el) => {
    const d = desktop.getBoundingClientRect(), bar = document.querySelector(".taskbar").getBoundingClientRect().top;
    if (!(small.matches && shelf.contains(el))) return { left: 0, top: 0, right: innerWidth, bottom: bar };
    // On a phone the widgets live in a scrolling column
    const s = shelf.getBoundingClientRect(), top = s.top - shelf.scrollTop;
    return { left: d.left, top, right: d.right, bottom: top + shelf.scrollHeight };
  };
  const clamp = (el, x, y) => {
    const [ox, oy] = el._at, r = el.getBoundingClientRect(), a = area(el);
    const left = r.left - ox, topEdge = r.top - oy;
    return [Math.max(a.left - left, Math.min(a.right - left - r.width, x)), Math.max(a.top - topEdge, Math.min(a.bottom - topEdge - r.height, y))];
  };
  const save = (el) => {
    const [x, y] = el._at;
    if (x || y) places[nameOf(el)] = [x / innerWidth, y / innerHeight]; else delete places[nameOf(el)];
    try { localStorage.setItem(key(), JSON.stringify(places)); } catch {}
    tidy.hidden = !Object.keys(places).length;
  };
  const front = (el) => { items.forEach((i) => i.classList.toggle("is-front", i === el)); };

  const tidy = Object.assign(document.createElement("button"), { type: "button", textContent: "Tidy up the desktop", hidden: true });
  document.querySelector(".menu-foot").append(tidy);
  tidy.addEventListener("click", () => {
    places = {};
    try { localStorage.removeItem(key()); } catch {}
    items.forEach((el) => put(el, 0, 0));
    tidy.hidden = true;
    document.querySelector("#start").focus();
  });

  const arrange = () => {
    places = read();
    items.forEach((el) => {
      settle(el, false);
      put(el, 0, 0);
      const p = places[nameOf(el)];
      if (p) put(el, ...clamp(el, p[0] * innerWidth, p[1] * innerHeight));
    });
    tidy.hidden = !Object.keys(places).length;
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
      if (e.button || !e.isPrimary || e.target.closest("input, canvas") || e.target === document.activeElement && e.target.matches("textarea")) return;
      drop(false);
      drag = { el, id: e.pointerId, x: e.clientX, y: e.clientY, from: [...el._at], lifted: false };
    });
  });
  const lift = () => {
    const { el, id } = drag;
    drag.lifted = true;
    settle(el, true);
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
    if (!by || !el || !e.shiftKey || !e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    front(el);
    settle(el, true);
    put(el, ...clamp(el, el._at[0] + by[0], el._at[1] + by[1]));
    save(el);
  }, true);

  addEventListener("resize", arrange);
  arrange();
})();
