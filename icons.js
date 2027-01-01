/*
  DESKTOP ICONS: each one plays a short animation when it comes into view, one after another, and when it is pointed at or reached with the keyboard.
  From the Figma board "Icon motion preview" (258:6). The pictures are put on the page as drawings, so their parts can move.
  Until that has happened, and for visitors who have animations turned off, they are the same still pictures as before.
*/
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const SOFT = "cubic-bezier(.42, 0, .58, 1)", OUT = "cubic-bezier(0, 0, .3, 1)", IN = "cubic-bezier(.5, 0, 1, 1)", BACK = "cubic-bezier(.3, 1.5, .5, 1)";
  const { sin, cos, PI, pow } = Math;

  // steps: [seconds, style, easing on the way there]. Times and distances are the ones in the Figma file
  const move = (el, steps) => {
    if (!el) return null;
    const long = steps[steps.length - 1][0];
    const frames = steps.map(([t, style, ease], i) => ({ offset: t / long, ...style, easing: (steps[i + 1] || [])[2] || SOFT }));
    return el.animate(frames, { duration: long * 1000 });
  };
  const to = (x = 0, y = 0, turn = 0, sx = 1, sy = sx) => ({ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${sx}, ${sy})` });
  // The folder's cover, turned about its spine: 0 degrees is shut, 75 is how it is drawn. Shut it runs 46.9 along and 8.5 down, straight out 1.8 and 11.2
  const swing = (steps) => {
    const edge = (deg) => [46.9 * cos(deg * PI / 180) + 1.8 * sin(deg * PI / 180), 8.5 * cos(deg * PI / 180) + 11.2 * sin(deg * PI / 180)];
    const [x0, y0] = edge(75), frames = [];
    steps.forEach(([t, deg], i) => {
      const [t0, from] = steps[Math.max(0, i - 1)], n = i ? 8 : 1;
      for (let k = 1; k <= n; k++) {
        const u = k / n, [x, y] = edge(from + (deg - from) * (1 - cos(PI * u)) / 2);
        frames.push([t0 + (t - t0) * u, { transform: `matrix(${x / x0}, ${(y - y0) / x0}, 0, 1, 0, 0)` }, "linear"]);
      }
    });
    return frames;
  };
  const part = (svg, name) => svg.querySelector(`[data-part="${name}"]`);

  /* ---------- The globe's rings go once around it: across the front, then behind ---------- */
  const NS = "http://www.w3.org/2000/svg", MIDDLE = "translate(43.2265 32.4583) rotate(-25)";
  // One ring, seen with its nose at angle phi and its tail trailing behind
  const ring = (phi) => {
    const far = [], near = [], N = 36;
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = phi - 0.6 + u * 2.2, w = 12 * pow(u, 0.35) * pow(1 - u, 0.8) / 0.493;
      far.push(`${(45 * cos(a)).toFixed(2)} ${(11.5 * sin(a)).toFixed(2)}`);
      near.unshift(`${((45 - w) * cos(a)).toFixed(2)} ${((11.5 - w * 0.55) * sin(a)).toFixed(2)}`);
    }
    return `M${far.concat(near).join("L")}Z`;
  };
  const orbit = (svg) => {
    const TIME = 1900, still = [part(svg, "Subtract"), part(svg, "Subtract_2")], globe = part(svg, "Vector");
    const layer = (clip) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("transform", MIDDLE);
      g.style.transformBox = "view-box";
      g.style.transformOrigin = "0 0";
      g.innerHTML = `${clip ? '<clipPath id="ring-front"><path d="M-70 0H70V50H-70z"/></clipPath>' : ""}<path fill="#fff" stroke="#26303d" stroke-width="1.583" stroke-linejoin="round"${clip ? ' clip-path="url(#ring-front)"' : ""}/>`;
      return g;
    };
    const back = layer(false), front = layer(true), paths = [back, front].map((g) => g.lastElementChild);
    globe.before(back);
    globe.parentNode.append(front);
    still.forEach((s) => { s.style.visibility = "hidden"; });
    return new Promise((done) => {
      const began = performance.now();
      const step = (now) => {
        const t = Math.min(1, Math.max(0, now - began) / TIME), way = 0.5 * t + 0.25 * (1 - cos(PI * t));
        if (t === 1) {
          back.remove();
          front.remove();
          still.forEach((s) => { s.style.visibility = ""; });
          return done();
        }
        const d = ring(-2 * PI * way) + ring(PI - 2 * PI * way);
        paths.forEach((p) => p.setAttribute("d", d));
        requestAnimationFrame(step);
      };
      step(began);
    });
  };

  /* ---------- What each icon does ---------- */
  const acts = {
    // The cover falls nearly shut, then swings open on its spine while the paper comes up
    about: (svg) => [
      move(part(svg, "Vector 12"), [[0, to()], [0.34, to(0, 2)], [0.8, to(0, -10, -2), OUT], [1.15, to(0, -10, -2)], [1.5, to()]]),
      move(part(svg, "Vector 13"), swing([[0, 75], [0.34, 48], [0.85, 84], [1.15, 84], [1.5, 75]]))
    ],
    // The envelope stays put: only the card slides up and back down, its @ spinning meanwhile
    email: (svg) => [
      move(part(svg, "card"), [[0, to()], [0.55, to(0, -13), OUT], [1, to(0, -13)], [1.5, to()]]),
      move(part(svg, "@"), [[0, to()], [1.5, to(0, 0, 720)]])
    ],
    projects: (svg) => [orbit(svg)],
    notes: (svg) => [
      move(svg.firstElementChild, [[0, to()], [0.2, to(0, 0, -3)], [0.95, to(0, 0, -3)], [1.2, to()]]),
      ...["Subtract", "Subtract_2", "Subtract_3", "Subtract_4"].map((name, k) =>
        move(part(svg, name), [[0, to()], [0.001 + k * 0.07, to()], [0.12 + k * 0.07, to(0, -2.7), OUT], [0.34 + k * 0.07, to()]])),
      // Top to bottom, each line is wiped and written again
      ...["Vector 13", "Vector 17", "Vector 14", "Vector 15", "Vector 16"].map((name, k) => {
        const line = part(svg, name), all = line.getTotalLength(), ink = (gone) => ({ strokeDasharray: `${all} ${all}`, strokeDashoffset: `${gone * all}` });
        return move(line, [[0, ink(0)], [0.1, ink(1)], [0.22 + k * 0.15, ink(1)], [0.46 + k * 0.15, ink(0), OUT]]);
      })
    ],
    extras: (svg) => [
      move(part(svg, "Group 32"), [[0, to()], [0.2, to(0, 0, -14, 1.04)], [0.5, to(0, 0, 330, 1.09), IN], [1.45, to(0, 0, 720), OUT]])
    ],
    resume: (svg) => [
      move(part(svg, "Group 18"), [[0, to()], [0.16, to(0, 4.5, 0, 1.08, 0.88)], [0.4, to(0, -15.5, 8, 0.97, 1.05), OUT], [0.62, to(), IN], [0.7, to(0, 3.6, 0, 1.07, 0.9), OUT], [0.95, to(), BACK]])
    ]
  };

  document.querySelectorAll(".icons li").forEach(async (li, i) => {
    const button = li.querySelector("[data-open]"), img = li.querySelector(".icon-art img"), act = button && acts[button.dataset.open];
    if (!act || !img) return;
    let svg;
    try {
      const file = await fetch(img.getAttribute("src"));
      if (!file.ok) return;
      svg = new DOMParser().parseFromString(await file.text(), "image/svg+xml").documentElement;
      if (svg.nodeName !== "svg") return;
    } catch { return; }
    // Names like "Group 24" appear in several icons, so they become data-part. Filters and masks keep their own ids
    svg.querySelectorAll("[id]:not(filter, mask)").forEach((el) => { el.dataset.part = el.id; el.removeAttribute("id"); });
    ["width", "height", "style"].forEach((name) => svg.removeAttribute(name));
    svg.setAttribute("aria-hidden", "true");
    svg = document.importNode(svg, true);
    img.replaceWith(svg);

    let playing = false;
    const play = async () => {
      if (playing || calm.matches || li.classList.contains("is-lifted")) return;
      playing = true;
      try { await Promise.all(act(svg).filter(Boolean).map((a) => a.finished || a)); } catch {}
      playing = false;
    };
    button.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") play(); });
    // Phones have nothing to point with. There this also plays on every swipe back to the icons
    new IntersectionObserver(([{ isIntersecting }]) => { if (isIntersecting) setTimeout(play, 400 + i * 250); }, { threshold: 0.6 }).observe(li);
    button.addEventListener("focus", () => { if (button.matches(":focus-visible")) play(); });
  });
})();
