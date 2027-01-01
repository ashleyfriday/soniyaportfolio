/*
  DESKTOP WIDGETS: fills in every element with a data-widget name. Positions are in desktop.css, looks in widgets.css.
  Things you may want to change are at the top.
*/
(function () {
  // The photo widget's pictures
  const PHOTOS = [
    { src: "images/desktop/portrait.png", alt: "Me, with a cap pulled down over my face" },
    { src: "images/desktop/bruno.jpg", alt: "Bruno the dog, looking up at the sky" },
    { src: "images/desktop/wallpaper.png", alt: "A garden" }
  ];
  const PHOTO_SECONDS = 5;
  // The player's tunes. To add your own: drop an mp3 you have the rights to in audio/ and add a line with src,
  // or give a YouTube video's id as yt. Those play from YouTube, on a small screen beside the player.
  // cover is the round picture; without one, YouTube's is used once something has been played
  const TUNES = [
    // https://music.youtube.com/playlist?list=PLSxmPqN-8Lxk
    { title: "Slow dance", by: "8m", yt: "dI8e0WRkSOs", cover: "images/desktop/cover-slow-dance.jpg" },
    { title: "Mugatu", by: "Tom’s Story", yt: "twrm1YvqjVc" },
    { title: "Boyo", by: "toe", yt: "ml8ch54OijY" },
    { title: "Kagerou railway", by: "Hyakkei", yt: "PIIKFDlD9pI" },
    { title: "Shizuku", by: "8m", yt: "Kj2xxvk3Nm0" },
    { title: "Echolocation", by: "LITE", yt: "zdVCgmBQi4M" },
    { title: "If you can’t vibe with the Peter Criss jazz, you must be dead", by: "Via Luna", yt: "bitzDdMm7yM" },
    { title: "Raytracing", by: "Monobody", yt: "jkXsiUYouvw" },
    { title: "Waltz for Lilly", by: "3nd", yt: "LnYXT7ZW9dQ" },
    { title: "A chorus of rust", by: "Ghost Park", yt: "Oa4MXEhnZfQ" },
    { title: "Down a winding road", by: "A Picture of Her", yt: "HZRmPmDIc6c" },
    { title: "No one cares", by: "Via Luna", yt: "47K3HEbTKi8" },
    { title: "York, Nebraska", by: "Cuckoo", yt: "PnXRSSH0FoY" },
    { title: "Yaaaago", by: "Totorro", yt: "xzzC4GbDf24" },
    { title: "Polo", by: "8m", yt: "HuGPD-rN8Z0" }
  ];
  const PUZZLE_PICTURE = { src: "images/desktop/portrait.png", ratio: 1180 / 834 };

  const $ = (s, el) => el.querySelector(s), $$ = (s, el) => [...el.querySelectorAll(s)];
  const store = {
    get(key) { try { return localStorage.getItem(key) || ""; } catch { return ""; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} }
  };
  const two = (n) => String(n).padStart(2, "0");
  const build = {};
  const picture = (name) => `<img src="images/desktop/${name}.svg" alt="" draggable="false">`;

  // The five round buttons under the photos and in the player
  const keys = () => `<div class="keys">${[["repeat", "Repeat all", "true"], ["prev", "Previous"], ["play", "Play"], ["next", "Next"], ["shuffle", "Shuffle", "false"]].map(([act, label, on]) =>
    `<button type="button" data-act="${act}" aria-label="${label}" title="${label}"${on ? ` aria-pressed="${on}"` : ""}>${picture(`key-${act}`)}${act === "play" ? '<svg viewBox="0 0 32 32" aria-hidden="true"><path/></svg>' : ""}</button>`).join("")}</div>`;
  const isOn = (el, act) => $(`[data-act=${act}]`, el).getAttribute("aria-pressed") === "true";
  const flip = (b) => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  const showPlaying = (el, on) => {
    const b = $("[data-act=play]", el);
    b.title = on ? "Pause" : "Play";
    b.setAttribute("aria-label", b.title);
    $("path", b).setAttribute("d", on ? "M10.94 10.68h2.994v10.642H10.94zM18.08 10.68h2.994v10.642H18.08z" : "M12.5 10l10 6-10 6z");
  };
  // What follows number at of n. Left to itself (not pressed), it ends after the last one unless Repeat is on: -1
  const following = (el, at, n, pressed) =>
    isOn(el, "shuffle") && n > 1 ? (at + 1 + Math.floor(Math.random() * (n - 1))) % n
    : at < n - 1 ? at + 1 : pressed || isOn(el, "repeat") ? 0 : -1;

  /* ---------- Calendar ---------- */
  build.calendar = (el) => {
    // The visitor's own date and time, wherever they are
    const today = () => new Date();
    const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    let shown = today(), painted = "", line = 0;
    shown.setDate(1);
    el.innerHTML = `
      <div class="cal-head"><button type="button" data-step="-1" aria-label="Previous month">${picture("cal-prev")}</button><button type="button" class="cal-title" data-step="0" title="Back to today" aria-live="polite"></button><button type="button" data-step="1" aria-label="Next month">${picture("cal-next")}</button></div>
      <table><thead><tr>${DAYS.map((d) => `<th scope="col"><span aria-hidden="true">${d[0]}</span><span class="sr-only">${d}</span></th>`).join("")}</tr></thead><tbody></tbody></table>
      <button type="button" class="cal-note" title="Show something else"><span></span>${picture("refresh")}</button>`;
    const paint = () => {
      const now = today(), y = shown.getFullYear(), m = shown.getMonth();
      const offset = (shown.getDay() + 6) % 7, long = new Date(y, m + 1, 0).getDate();
      $(".cal-title", el).textContent = shown.toLocaleString("en-GB", { month: "long", year: "numeric" });
      $("tbody", el).innerHTML = Array.from({ length: Math.ceil((offset + long) / 7) }, (_, r) => `<tr>${Array.from({ length: 7 }, (_, c) => {
        const day = r * 7 + c - offset + 1;
        if (day < 1 || day > long) return "<td></td>";
        return `<td${new Date(y, m, day).toDateString() === now.toDateString() ? ' aria-current="date"' : ""}><span>${day}</span></td>`;
      }).join("")}</tr>`).join("");
      $("table", el).style.setProperty("--rows", 1 + $$("tbody tr", el).length);
      painted = now.toDateString();
    };
    // The line at the foot: a greeting in January, then today's date and the time
    const tick = () => {
      const now = today();
      const lines = [now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })];
      if (now.getMonth() === 0) lines.unshift("Happy New year!");
      $(".cal-note span", el).textContent = lines[line % lines.length];
      if (painted !== now.toDateString()) paint();
    };
    el.addEventListener("click", (e) => {
      if (e.target.closest(".cal-note")) { line++; return tick(); }
      const b = e.target.closest("[data-step]");
      if (!b) return;
      if (b.dataset.step === "0") { shown = today(); shown.setDate(1); }
      else shown.setMonth(shown.getMonth() + +b.dataset.step);
      paint();
    });
    tick();
    setInterval(tick, 5000);
  };

  /* ---------- Weather where the visitor is ----------
     The place comes from their internet address (geojs.io), which is only roughly right but needs no permission pop-up.
     Clicking the place name asks the browser for the exact spot. The forecast is from open-meteo.com. Both are free and need no key. */
  const getJson = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return r.json(); };
  const saved = (key, minutes) => { try { const s = JSON.parse(store.get(key)); return Date.now() - s.at < minutes * 6e4 ? s.value : null; } catch { return null; } };
  const keep = (key, value) => { store.set(key, JSON.stringify({ at: Date.now(), value })); return value; };
  const whereabouts = async () => {
    const known = saved("place", 360);
    if (known) return known;
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    try {
      const g = await getJson("https://get.geojs.io/v1/ip/geo.json");
      if (!isFinite(parseFloat(g.latitude))) throw new Error("no place");
      return keep("place", { name: g.city || g.region || g.country || "Here", lat: +g.latitude, lon: +g.longitude });
    } catch {
      // Next best: the city their clock is set to
      const city = zone.split("/").pop().replace(/_/g, " ");
      const { results } = await getJson(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(city)}`);
      return keep("place", { name: results[0].name, lat: results[0].latitude, lon: results[0].longitude });
    }
  };
  build.weather = async (el) => {
    const SUN = '<circle cx="16" cy="16" r="8" fill="#ffd21f" stroke="#f5a800"/>';
    const CLOUD = '<path d="M9 25a5 5 0 0 1 0-10 7.500 7.500 0 0 1 14-1.500A5.800 5.800 0 0 1 23.500 25z" fill="#fff" stroke="#8baad2"/>';
    const lines = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
    const kind = (code) =>
      code === 0 ? ["Clear", SUN] : code <= 2 ? ["Partly cloudy", `<g transform="translate(5 -5)">${SUN}</g>${CLOUD}`] : code === 3 ? ["Cloudy", CLOUD]
      : code <= 48 ? ["Fog", lines("M6 13h20M8 18h16M6 23h20", "#fff")] : code <= 57 ? ["Drizzle", CLOUD + lines("M12 27v2M20 27v2", "#bfe3ff")]
      : code <= 67 || (code >= 80 && code <= 82) ? ["Rain", CLOUD + lines("M11 27l-1 4M17 27l-1 4M23 27l-1 4", "#bfe3ff")]
      : code <= 86 ? ["Snow", CLOUD + lines("M11 29h0M17 30h0M23 29h0", "#fff")] : ["Thunderstorm", `${CLOUD}<path d="M17 22l-4 6h4l-2 4" fill="none" stroke="#ffd21f" stroke-width="2"/>`];
    const icon = (code) => `<svg viewBox="0 0 32 32" aria-hidden="true">${kind(code)[1]}</svg>`;
    const credit = '<a class="sky-credit" href="https://open-meteo.com/" target="_blank" rel="noopener">© Open-Meteo</a>';
    el.innerHTML = `<div class="sky"><p class="sky-wait">Looking outside…</p>${credit}</div>`;
    const safe = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const load = async () => {
      try {
        const place = await whereabouts();
        let w = saved("weather", 30);
        if (!w || w.lat !== place.lat || w.lon !== place.lon) {
          w = await getJson(`https://api.open-meteo.com/v1/forecast?latitude=${place.lat.toFixed(2)}&longitude=${place.lon.toFixed(2)}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`);
          keep("weather", { ...w, lat: place.lat, lon: place.lon });
        }
        const deg = (n) => `${Math.round(n)}°`, d = w.daily, code = w.current.weather_code;
        el.innerHTML = `<div class="sky">
          <div class="sky-now"><strong>${deg(w.current.temperature_2m)}</strong><span>${kind(code)[0]}</span><span>${deg(d.temperature_2m_max[0])} - ${deg(d.temperature_2m_min[0])}</span><button type="button" class="sky-place" title="Use my exact location">${safe(place.name)}</button></div>
          <ul>${d.time.map((t, i) => `<li><span>${i ? new Date(`${t}T12:00`).toLocaleString("en-GB", { weekday: "short" }) : "Today"}</span><b>${deg(d.temperature_2m_max[i])}<br>${deg(d.temperature_2m_min[i])}</b>${icon(d.weather_code[i])}</li>`).join("")}</ul>${credit}</div>`;
      } catch {
        if (!$(".sky-now", el)) $(".sky-wait", el).textContent = "Can’t see the sky right now.";
      }
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".sky-place");
      if (!b || !navigator.geolocation) return;
      const name = b.textContent;
      b.textContent = "Finding you…";
      navigator.geolocation.getCurrentPosition(({ coords }) => {
        keep("place", { name: "Right here", lat: +coords.latitude.toFixed(2), lon: +coords.longitude.toFixed(2) });
        load();
      }, () => { b.textContent = name; }, { timeout: 10000 });
    });
    load();
    setInterval(load, 18e5);
  };

  /* ---------- Blank note: whatever a visitor writes stays on their own device ---------- */
  build.blank = (el) => {
    el.innerHTML = '<textarea maxlength="70" placeholder="write here…" aria-label="A note to yourself, kept on this device" spellcheck="false"></textarea>';
    const t = $("textarea", el);
    t.value = store.get("sticky-note");
    t.addEventListener("input", (e) => { store.set("sticky-note", t.value); strike(e.data === " " || !e.data); });

    // A mechanical keyboard. audio/keys.wav holds KEYS presses, SLOT seconds each. No two in a row are the same,
    // and the bigger keys (space, enter, backspace) sound lower
    const KEYS = 6, SLOT = 0.16, LOUDNESS = 0.8;
    let ctx, sound, file, last = -1, early = null;
    const fetchKeys = () => file || (file = fetch("audio/keys.wav").then((r) => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => { file = null; }));
    const load = () => fetchKeys().then((b) => new Promise((done, fail) => ctx.decodeAudioData(b.slice(0), done, fail)))
      .then((s) => { sound = s; if (early !== null) strike(early); early = null; }).catch(() => {});
    const wake = () => {
      const Sound = window.AudioContext || window.webkitAudioContext;
      if (!Sound) return;
      if (ctx) { if (ctx.state !== "running") ctx.resume(); return; }
      ctx = new Sound({ latencyHint: "interactive" });
      load();
    };
    const strike = (big) => {
      wake();
      // Typed before the sound was ready: play it as soon as it is
      if (!sound) { if (ctx) { early = big; load(); } return; }
      last = (last + 1 + Math.floor(Math.random() * (KEYS - 1))) % KEYS;
      const key = ctx.createBufferSource(), gain = ctx.createGain();
      key.buffer = sound;
      key.playbackRate.value = (big ? 0.78 : 1) * (0.94 + Math.random() * 0.12);
      gain.gain.value = LOUDNESS * (0.8 + Math.random() * 0.2);
      key.connect(gain).connect(ctx.destination);
      key.start(0, last * SLOT, SLOT);
    };
    // Fetched once the page has settled, and readied when the note is picked, so the first key already has its sound
    addEventListener("load", () => setTimeout(fetchKeys, 1500));
    ["pointerup", "keydown", "focus"].forEach((type) => t.addEventListener(type, wake));
  };

  /* ---------- Foggy glass: a finger wipes a drawing into it. The drawing stays on the visitor's own device ---------- */
  build.doodle = (el) => {
    const FINGER = 0.026, DRIP = 0.009, MOST = 6000; // widths as a share of the glass, and how many points are remembered
    // What is on the glass until a visitor wipes it, in the same lines as theirs. An oval runs clockwise from the top, in degrees
    const oval = (x, y, wide, tall, from = 0, to = 360, tilt = 0) => {
      const p = [], lean = tilt * Math.PI / 180;
      for (let d = from; d <= to; d += 10) {
        const a = d * Math.PI / 180, dx = wide * Math.sin(a), dy = -tall * Math.cos(a);
        p.push(+(x + dx * Math.cos(lean) - dy * Math.sin(lean)).toFixed(4), +(y + dx * Math.sin(lean) + dy * Math.cos(lean)).toFixed(4));
      }
      return p;
    };
    const bunny = () => [
      oval(0.447, 0.165, 0.034, 0.108, -150, 150, -9), oval(0.553, 0.165, 0.034, 0.108, -150, 150, 9), // ears
      oval(0.5, 0.35, 0.108, 0.086), [0.458, 0.34], [0.542, 0.34], [0.492, 0.374, 0.508, 0.374], // head, eyes, nose
      oval(0.5, 0.52, 0.122, 0.104, 40, 320), oval(0.648, 0.566, 0.02, 0.02), // body, tail
      [0.464, 0.49, 0.47, 0.522], [0.536, 0.49, 0.53, 0.522] // paws
    ].map((p) => ({ w: FINGER, p }));
    el.innerHTML = `
      <div class="doodle">
        <div class="mini-head"><span>Try doodling</span><button type="button" class="doodle-again" aria-label="Wipe the glass clean" title="Wipe the glass clean">${picture("widget-again")}</button><button type="button" class="mini-max doodle-size"></button><button type="button" class="mini-close" data-close aria-label="Close the glass" title="Close">${picture("widget-close")}</button></div>
        <div class="doodle-glass"><div class="fog"></div><canvas role="img" aria-label="Foggy glass with a bunny drawn on it. Press and drag to draw on it too"></canvas></div>
      </div>`;
    const canvas = $("canvas", el), pen = canvas.getContext("2d"), again = $(".doodle-again", el), size = $(".doodle-size", el);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    // Each line is { w: width, p: [x, y, x, y…] }, measured in widths of the glass so it fits any size
    let lines = [], line = null, finger = null, round = 0;
    try { lines = JSON.parse(store.get("doodle-2")) || []; } catch {}
    if (!lines.length) lines = bunny();
    const save = () => {
      let count = lines.reduce((n, l) => n + l.p.length / 2, 0);
      while (count > MOST && lines.length > 1) count -= lines.shift().p.length / 2;
      store.set("doodle-2", JSON.stringify(lines));
    };

    /* The water. Everything is measured in widths of the glass. What a finger or a falling drop has wiped is kept on sheets of its own,
       from which both the picture and the holes in the fog are made */
    const sheet = () => document.createElement("canvas").getContext("2d");
    const ink = sheet(), rim = sheet(), mist = sheet(), fogMap = sheet(), scene = sheet(), fog = $(".fog", el);
    const any = (from, to) => from + Math.random() * (to - from);
    const TALL = 254 / 383;
    let extra = 0; // how much more glass there is above the drawing, and below it, when the glass is taller than usual
    let drops = [], runner = null, trails = [], queued = false, lastFog = 0, fogTimer = 0, mask = "";

    // A drop is never quite round: how far each of its eight sides is from the middle
    const drop = (r, x = any(0.01, 0.99), y = any(0.01 - extra, TALL + extra - 0.01)) => ({ x, y, r, sides: Array.from({ length: 8 }, () => any(0.74, 1.1)) });
    const clearOf = (d) => drops.every((o) => Math.hypot(o.x - d.x, o.y - d.y) > (o.r + d.r) * 1.25) && !lines.some((l) => near(l, d.x, d.y, l.w / 2 + d.r));
    const near = ({ p }, x, y, within) => { for (let i = 0; i < p.length; i += 2) if (Math.hypot(p[i] - x, p[i + 1] - y) < within) return true; return false; };
    const settle = (count, small, large) => { for (let i = 0; i < count; i++) { const d = drop(any(small, large)); if (clearOf(d)) drops.push(d); } };

    const outline = (c, { sides }, R) => {
      const at = (i) => { const a = i * Math.PI / 4, k = sides[(i + 8) % 8] * R; return [Math.cos(a) * k, Math.sin(a) * k * 1.08]; };
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const [x, y] = at(i), [nx, ny] = at(i + 1);
        if (!i) { const [px, py] = at(-1); c.moveTo((px + x) / 2, (py + y) / 2); }
        c.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
      }
      c.closePath();
    };
    // Like a small lens: the scene upside down inside, dark around the rim, light gathered at the foot and one bright glint
    const bead = (d) => {
      const R = d.r * canvas.width;
      pen.save();
      pen.translate(d.x * canvas.width, (d.y + extra) * canvas.width);
      pen.scale(1, d.long || 1);
      pen.save();
      pen.translate(0, R * 0.16);
      outline(pen, d, R * 1.07);
      pen.fillStyle = "rgb(12 22 40 / .2)";
      pen.fill();
      pen.restore();
      outline(pen, d, R);
      pen.clip();
      pen.fillStyle = "#aebccf";
      pen.fillRect(-R * 1.2, -R * 1.3, R * 2.4, R * 2.6);
      pen.globalAlpha = 0.72;
      if (scene.canvas.ready) pen.drawImage(scene.canvas, -R * 1.9, -R * 1.25, R * 3.8, R * 2.5);
      pen.globalAlpha = 1;
      const edge = pen.createRadialGradient(0, R * 0.12, R * 0.4, 0, 0, R * 1.12);
      edge.addColorStop(0, "rgb(12 22 40 / 0)");
      edge.addColorStop(0.72, "rgb(20 32 54 / .1)");
      edge.addColorStop(1, "rgb(20 32 54 / .58)");
      pen.fillStyle = edge;
      pen.fillRect(-R * 1.2, -R * 1.3, R * 2.4, R * 2.6);
      const foot = pen.createRadialGradient(0, R * 0.62, 0, 0, R * 0.62, R * 0.62);
      foot.addColorStop(0, "rgb(255 255 255 / .75)");
      foot.addColorStop(1, "rgb(255 255 255 / 0)");
      pen.fillStyle = foot;
      pen.fillRect(-R * 1.2, -R * 1.3, R * 2.4, R * 2.6);
      pen.restore();
      pen.fillStyle = "rgb(255 255 255 / .92)";
      pen.beginPath();
      pen.ellipse((d.x - d.r * 0.34) * canvas.width, (d.y + extra - d.r * 0.42) * canvas.width, R * 0.2, R * 0.13, -0.6, 0, 7);
      pen.fill();
    };

    const stroke = (c, p, from, to, wide, colour) => {
      const size = c.canvas.width;
      c.lineCap = c.lineJoin = "round";
      c.strokeStyle = colour;
      c.lineWidth = wide * size;
      c.beginPath();
      c.moveTo(p[from * 2] * size, (p[from * 2 + 1] + extra) * size);
      for (let i = from; i <= to; i++) c.lineTo(p[i * 2] * size + 0.01, (p[i * 2 + 1] + extra) * size);
      c.stroke();
    };
    const trailLeft = (t, now) => (t.done ? Math.max(0, 1 - (now - t.done) / 14000) : 1);
    const draw = () => {
      queued = false;
      const now = performance.now(), w = canvas.width, h = canvas.height, lip = Math.max(1, w * 0.0018);
      if (!w) return;
      pen.clearRect(0, 0, w, h);
      // Water pushed aside by the finger: a light lip below each line and a dark one above
      pen.globalAlpha = 0.5; pen.drawImage(rim.canvas, 0, lip);
      pen.globalAlpha = 0.28; pen.drawImage(ink.canvas, 0, -lip);
      pen.globalAlpha = 1; pen.drawImage(mist.canvas, 0, 0);
      pen.globalCompositeOperation = "destination-out";
      pen.drawImage(ink.canvas, 0, 0);
      trails.forEach((t) => stroke(pen, t.p, 0, t.p.length / 2 - 1, t.w, `rgb(0 0 0 / ${trailLeft(t, now)})`));
      pen.globalCompositeOperation = "source-over";
      pen.globalAlpha = 0.42; pen.drawImage(ink.canvas, 0, 0);
      pen.globalAlpha = 1;
      trails.forEach((t) => stroke(pen, t.p, 0, t.p.length / 2 - 1, t.w, `rgb(31 45 66 / ${0.16 * trailLeft(t, now)})`));
      drops.forEach(bead);
      if (runner) bead(runner);
      const wait = 50 - (now - lastFog);
      if (!fogTimer) fogTimer = setTimeout(cutFog, Math.max(0, wait));
    };
    const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    // The fog is a real blur of what lies behind, so its holes have to be handed to the style sheet as a picture.
    // The new picture joins the old one first, so the fog never blinks while it loads
    const cutFog = () => {
      fogTimer = 0;
      const now = lastFog = performance.now(), c = fogMap.canvas;
      fogMap.globalCompositeOperation = "source-over";
      fogMap.clearRect(0, 0, c.width, c.height);
      fogMap.fillRect(0, 0, c.width, c.height);
      fogMap.globalCompositeOperation = "destination-out";
      fogMap.drawImage(ink.canvas, 0, 0, c.width, c.height);
      trails.forEach((t) => stroke(fogMap, t.p, 0, t.p.length / 2 - 1, t.w, `rgb(0 0 0 / ${0.9 * trailLeft(t, now)})`));
      const next = `url(${c.toDataURL()})`;
      if (next === mask) return;
      const set = (v) => { fog.style.webkitMaskImage = v; fog.style.maskImage = v; };
      set(mask ? `${next}, ${mask}` : next);
      mask = next;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (mask === next) set(next); }));
    };

    const clear = () => {
      [ink, rim].forEach((c) => c.clearRect(0, 0, c.canvas.width, c.canvas.height));
      redraw();
    };
    // Wipes from point i - 1 to point i, and takes the drops there along
    const wipe = ({ w, p }, i) => {
      const from = Math.max(0, i - 1), x = p[i * 2], y = p[i * 2 + 1];
      stroke(ink, p, from, i, w, "#1f2d42");
      stroke(rim, p, from, i, w, "#fff");
      drops = drops.filter((d) => Math.hypot(d.x - x, d.y - y) > w / 2 + d.r * 0.6);
      redraw();
    };
    // Water gathers in small beads along the lower edge of a line
    const gather = (l) => {
      for (let i = 0; i < l.p.length; i += 2) {
        if (Math.random() > 0.16) continue;
        const d = drop(any(0.0018, 0.0042), l.p[i] + any(-0.004, 0.004), l.p[i + 1] + l.w / 2 + any(0, 0.003));
        if (d.y < TALL + extra && !lines.some((o) => near(o, d.x, d.y, o.w / 2 - 0.002))) drops.push(d);
      }
    };
    const paint = () => { clear(); lines.forEach((l) => { for (let i = 0; i < l.p.length / 2; i++) wipe(l, i); }); };
    // The finest drops, too small to see one by one
    const breathe = () => {
      const c = mist.canvas, size = c.width;
      for (let i = 0; i < 1700; i++) {
        const x = any(0, size), y = any(0, c.height), r = (0.0006 + 0.0024 * Math.pow(Math.random(), 3)) * size;
        mist.fillStyle = `rgb(24 38 62 / ${any(0.1, 0.3)})`;
        mist.beginPath(); mist.arc(x, y, r, 0, 7); mist.fill();
        mist.fillStyle = `rgb(255 255 255 / ${any(0.3, 0.7)})`;
        mist.beginPath(); mist.arc(x, y + r * 0.35, r * 0.6, 0, 7); mist.fill();
      }
    };

    /* Now and then one drop grows too heavy and runs down, in starts and stops. It takes smaller ones along, and the fog slowly closes behind it */
    let seen = false, before = 0;
    const fallNext = (wait = any(5000, 9000)) => setTimeout(() => {
      if (still.matches || !seen || document.hidden || line) return fallNext();
      const at = drops.reduce((best, d, i) => (d.y < TALL * 0.55 && (best < 0 || d.r > drops[best].r) ? i : best), -1);
      runner = at < 0 ? drop(0.014, any(0.05, 0.95), -extra) : drops.splice(at, 1)[0];
      Object.assign(runner, { r: Math.max(runner.r, 0.0125), speed: 0, rest: 0, long: 1.1 });
      runner.trail = { w: runner.r * 0.95, p: [runner.x, runner.y] };
      trails.push(runner.trail);
      before = performance.now();
      requestAnimationFrame(run);
    }, wait);
    const run = (now) => {
      const d = runner, step = Math.min(0.05, Math.max(0, (now - before) / 1000));
      before = now;
      if (d.rest > 0) { d.rest -= step; d.speed = 0; }
      else {
        d.speed = Math.min(0.34, d.speed + step * 0.5);
        d.y += d.speed * step;
        d.lean = (d.lean || 0) * 0.94 + any(-0.05, 0.05);
        d.x += d.lean * d.speed * step;
        d.r -= step * 0.0011;
        if (Math.random() < step * 1.1) d.rest = any(0.15, 0.7);
        if (Math.random() < step * 2.4) drops.push(drop(any(0.0018, 0.0034), d.x + any(-0.002, 0.002), d.y - d.r * 2.2));
        d.trail.p.push(d.x, d.y);
      }
      d.long = 1.08 + d.speed * 1.1;
      drops = drops.filter((o) => {
        if (o.y < d.y - d.r || Math.hypot(o.x - d.x, o.y - d.y) > o.r + d.r) return true;
        d.r = Math.min(0.019, Math.hypot(d.r, o.r * 0.6));
        return false;
      });
      if (d.y - d.r * 2 < TALL + extra && d.r > 0.006) requestAnimationFrame(run);
      else {
        if (d.y < TALL + extra) drops.push({ ...d, long: 1 });
        d.trail.done = now;
        runner = null;
        settle(4, 0.004, 0.009); settle(1, 0.012, 0.016);
        mend();
        fallNext();
      }
      redraw();
    };
    const mend = () => {
      const now = performance.now();
      trails = trails.filter((t) => trailLeft(t, now) > 0);
      redraw();
      if (trails.some((t) => t.done) && !runner) setTimeout(mend, 500);
    };
    const fit = () => {
      const sharp = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * sharp), h = Math.round(canvas.clientHeight * sharp);
      if (!w || !h || (w === canvas.width && h === canvas.height)) return;
      [canvas, ink.canvas, rim.canvas, mist.canvas].forEach((c) => { c.width = w; c.height = h; });
      fogMap.canvas.width = Math.min(w, 560);
      fogMap.canvas.height = Math.round(fogMap.canvas.width * h / w);
      extra = Math.max(0, (h / w - TALL) / 2);
      breathe();
      paint();
      // The first time there is more glass, it has drops of its own
      if (extra > 0.05 && !drops.some((d) => d.y < 0)) { settle(Math.round(130 * extra), 0.0024, 0.0075); settle(Math.round(16 * extra), 0.0115, 0.0175); }
    };

    const add = (e) => {
      const r = canvas.getBoundingClientRect(), p = line.p, n = p.length;
      const x = +((e.clientX - r.left) / r.width).toFixed(4), y = +((e.clientY - r.top) / r.width - extra).toFixed(4);
      if (n && Math.hypot(x - p[n - 2], y - p[n - 1]) < 0.004) return;
      p.push(x, y);
      wipe(line, n / 2);
    };
    // Now and then the wiped water gathers at the lowest point and runs down the glass
    const drip = (from) => {
      const p = from.p, tall = TALL + extra;
      if (p.length < 16 || Math.random() < 0.85) return;
      let low = 0;
      for (let i = 0; i < p.length; i += 2) if (p[i + 1] > p[low + 1]) low = i;
      let x = p[low], y = p[low + 1];
      const end = Math.min(tall, y + 0.06 + Math.random() * 0.16), run = { w: DRIP, p: [x, y] };
      while (y < end) { y += 0.005; x += (Math.random() - 0.5) * 0.0022; run.p.push(+x.toFixed(4), +y.toFixed(4)); }
      lines.push(run);
      const mine = round, steps = run.p.length / 2;
      let i = 0;
      const fall = () => {
        if (mine !== round) return;
        wipe(run, i++);
        if (i < steps) setTimeout(() => requestAnimationFrame(fall), 25 + 45 * i / steps);
      };
      if (still.matches) while (i < steps) wipe(run, i++); else fall();
    };

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button || !e.isPrimary) return;
      e.preventDefault();
      finger = e.pointerId;
      try { canvas.setPointerCapture(finger); } catch {}
      line = { w: FINGER, p: [] };
      lines.push(line);
      add(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!line || e.pointerId !== finger) return;
      const all = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (all.length ? all : [e]).forEach(add);
    });
    const lift = (e) => {
      if (!line || e.pointerId !== finger) return;
      const done = line;
      line = null;
      drip(done);
      gather(done);
      save();
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => canvas.addEventListener(type, lift));
    again.addEventListener("click", () => { round++; lines = []; line = null; save(); clear(); settle(12, 0.003, 0.009); });

    /* Made bigger, the widget itself grows over the other widgets, glass and all, and goes back to its own spot after */
    const big = () => el.classList.contains("is-big");
    const hold = document.createElement("div"); // keeps its screen on phones meanwhile
    hold.className = "widget widget-hold";
    const show = () => {
      const words = big() ? "Make the glass small again" : "Make the glass bigger";
      size.setAttribute("aria-label", words);
      size.title = words;
    };
    const grow = () => {
      if (still.matches) return change();
      const a = el.getBoundingClientRect();
      change();
      const b = el.getBoundingClientRect(), now = getComputedStyle(el).transform;
      const from = `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
      el.animate([{ transformOrigin: "0 0", transform: now === "none" ? from : `${from} ${now}` }, { transformOrigin: "0 0", transform: now }], { duration: 260, easing: "cubic-bezier(.2, .8, .2, 1)" });
    };
    const change = () => {
      const on = !big();
      if (on) el.before(hold);
      el.classList.toggle("is-big", on);
      el.style.transform = "";
      if (!on) { hold.remove(); dispatchEvent(new Event("resize")); } // arrange.js puts it back where it was left
      show();
      fit();
    };
    size.addEventListener("click", grow);
    // While it is big, closing it only makes it small again. Otherwise arrange.js puts the widget away
    $("[data-close]", el).addEventListener("click", (e) => { if (big()) { e.stopPropagation(); grow(); size.focus({ preventScroll: true }); } });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && big() && !e.defaultPrevented && !document.querySelector(".start-menu:not([hidden])")) grow(); });
    const reminder = document.querySelector("[data-doodle]");
    if (reminder) reminder.addEventListener("click", () => { el.hidden = false; if (!big()) grow(); size.focus({ preventScroll: true }); });

    show();
    new ResizeObserver(fit).observe(canvas);
    settle(10, 0.0115, 0.0175);
    settle(90, 0.0024, 0.0075);
    fit();
    lines.forEach(gather);
    // What the drops show: the picture behind the desktop, upside down and very small
    const view = new Image();
    view.onload = () => {
      const c = scene.canvas;
      c.width = 96; c.height = 64;
      scene.scale(1, -1);
      scene.drawImage(view, 0, -64, 96, 64);
      c.ready = true;
      redraw();
    };
    view.src = "images/desktop/snow-haze.jpg";
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(canvas);
    fallNext(3000);
  };

  /* ---------- Photos: a small slideshow ---------- */
  build.photos = (el) => {
    let at = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, timer;
    el.innerHTML = `
      <div class="mini-head"><span>${picture("about-widget")}About.txt</span><button type="button" class="mini-max" aria-label="Open About me" title="Open About me"></button><button type="button" class="mini-close" data-close aria-label="Close the photos" title="Close">${picture("widget-close")}</button></div>
      <div class="framed"><img draggable="false"></div>${keys()}`;
    const show = (n) => {
      at = n;
      Object.assign($(".framed img", el), PHOTOS[at]);
      wait();
    };
    const wait = () => {
      clearTimeout(timer);
      showPlaying(el, playing);
      if (playing) timer = setTimeout(() => {
        const next = following(el, at, PHOTOS.length);
        if (next < 0) { playing = false; wait(); } else show(next);
      }, PHOTO_SECONDS * 1000);
    };
    el.addEventListener("click", (e) => {
      if (e.target.closest(".mini-max")) { if (window.openWindow) window.openWindow("about"); else location.href = "./#about"; }
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if (act === "play") { playing = !playing; wait(); }
      else if (act === "prev") show((at + PHOTOS.length - 1) % PHOTOS.length);
      else if (act === "next") show(following(el, at, PHOTOS.length, true));
      else flip(b);
    });
    show(0);
  };

  /* ---------- Sliding puzzle ---------- */
  build.puzzle = (el) => {
    const N = 4, GAP = N * N - 1;
    // The board shows the square in the middle of the picture
    const wide = PUZZLE_PICTURE.ratio * N, across = (c) => ((wide - N) / 2 + c) * 100 / (wide - 1);
    let order = [], started = 0, timer = 0;
    el.innerHTML = `
      <div class="puzzle-head"><time>00:00:00</time><button type="button" data-act="peek" aria-label="Show the finished picture" aria-pressed="false" title="Show the finished picture">?</button><button type="button" data-act="mix" aria-label="Shuffle" title="Shuffle"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.500-3.600M12 1.500v3.200H8.800"/></svg></button></div>
      <div class="puzzle-board" role="group" aria-label="Sliding puzzle. Press a tile next to the gap to move it.">${Array.from({ length: GAP }, (_, i) =>
        `<button type="button" data-tile="${i}" aria-label="Tile ${i + 1}" style="background-position:${across(i % N)}% ${Math.floor(i / N) * 100 / (N - 1)}%"></button>`).join("")}<div class="puzzle-done"></div></div>
      <p class="sr-only" role="status"></p>`;
    const board = $(".puzzle-board", el), clock = $("time", el), done = $(".puzzle-done", el);
    board.style.setProperty("--wide", wide / N);
    board.style.setProperty("--picture", `url("${new URL(PUZZLE_PICTURE.src, document.baseURI)}")`);
    const near = (a, b) => Math.abs(a % N - b % N) + Math.abs(Math.floor(a / N) - Math.floor(b / N)) === 1;
    const paint = () => order.forEach((tile, spot) => {
      if (tile === GAP) return;
      const b = $(`[data-tile="${tile}"]`, board);
      b.style.translate = `${(spot % N) * 100}% ${Math.floor(spot / N) * 100}%`;
      b.setAttribute("aria-label", `Tile ${tile + 1}, row ${Math.floor(spot / N) + 1}, column ${spot % N + 1}`);
    });
    const stop = () => { clearInterval(timer); timer = 0; };
    const mix = () => {
      stop();
      started = 0;
      clock.textContent = "00:00:00";
      board.classList.remove("is-done");
      order = Array.from({ length: N * N }, (_, i) => i);
      // Only real moves, so it can always be solved
      for (let i = 0, last = -1, gap = GAP; i < 200; i++) {
        const next = order.map((_, s) => s).filter((s) => near(s, gap) && s !== last);
        const pick = next[Math.floor(Math.random() * next.length)];
        [order[gap], order[pick]] = [order[pick], order[gap]];
        last = gap;
        gap = pick;
      }
      paint();
    };
    const move = (spot) => {
      const gap = order.indexOf(GAP);
      if (board.classList.contains("is-done") || spot < 0 || spot > GAP || !near(spot, gap)) return;
      if (!timer) {
        started = Date.now();
        timer = setInterval(() => {
          const s = Math.floor((Date.now() - started) / 1000);
          clock.textContent = [s / 3600, (s / 60) % 60, s % 60].map((n) => two(Math.floor(n))).join(":");
        }, 500);
      }
      [order[gap], order[spot]] = [order[spot], order[gap]];
      paint();
      if (order.every((t, i) => t === i)) {
        stop();
        board.classList.add("is-done");
        $("[role=status]", el).textContent = `Solved in ${clock.textContent}`;
      }
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.tile) move(order.indexOf(+b.dataset.tile));
      if (b.dataset.act === "mix") mix();
      if (b.dataset.act === "peek") b.setAttribute("aria-pressed", board.classList.toggle("is-peek"));
    });
    // Arrow keys push a tile into the gap
    board.addEventListener("keydown", (e) => {
      const gap = order.indexOf(GAP), c = gap % N;
      const from = { ArrowLeft: c < N - 1 ? gap + 1 : -1, ArrowRight: c > 0 ? gap - 1 : -1, ArrowUp: gap + N, ArrowDown: gap - N }[e.key];
      if (from === undefined) return;
      e.preventDefault();
      move(from);
    });
    mix();
  };

  /* ---------- Music player ---------- */
  build.player = (el) => {
    el.innerHTML = `
      <div class="deck"><div class="disc"><div class="tv" hidden><div></div></div><img alt="" draggable="false"></div>
        <div class="deck-side"><div class="lcd"><p aria-live="polite"><b></b><span></span></p><input type="range" min="0" max="1000" value="0" aria-label="Position in the track"></div>${keys()}</div></div>`;
    const slider = $("input", el), audio = new Audio(), click = new Audio("audio/click.mp3");
    audio.preload = "none";
    click.volume = 0.5;
    const tv = $(".tv", el);
    let at = 0, state = "stop", sliding = false, ticking = false, missed = 0;
    let tube, tubeReady, tubeId, changing; // the YouTube player, the promise of it, the video it holds, and whether that is being changed
    const still = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
    const seen = (v) => { slider.value = v; slider.style.setProperty("--played", `${v / 10}%`); };
    const paint = () => {
      const { title, by, yt, cover } = TUNES[at];
      $(".lcd b", el).textContent = $(".lcd b", el).title = title;
      $(".lcd span", el).textContent = by;
      $(".disc img", el).src = cover || (yt && tubeReady ? still(yt) : TUNES[0].cover);
      showPlaying(el, state === "play");
    };
    const load = (n) => {
      at = (n + TUNES.length) % TUNES.length;
      audio.pause();
      if (TUNES[at].src) audio.src = TUNES[at].src;
      if (!TUNES[at].yt || state !== "play") { tv.hidden = true; if (tube) tube.stopVideo(); }
      seen(0);
      paint();
    };
    const time = () => (!TUNES[at].yt ? [audio.currentTime, audio.duration]
      : tube && tubeId === TUNES[at].yt ? [tube.getCurrentTime(), tube.getDuration()] : [0, 0]);
    const loop = () => {
      ticking = state === "play";
      if (!ticking) return;
      const [spent, whole] = time();
      if (!sliding && whole) seen(spent / whole * 1000);
      requestAnimationFrame(loop);
    };
    const playing = () => { state = "play"; paint(); if (!ticking) { ticking = true; requestAnimationFrame(loop); } };

    // YouTube shows its own title and pause sign for the first 4 seconds. The track's cover art stays over the video until they are gone
    let tuning;
    const cover = (playing) => {
      clearTimeout(tuning);
      tv.classList.remove("is-live");
      if (playing) tuning = setTimeout(() => tv.classList.add("is-live"), 4800);
    };

    const onTube = ({ data }) => {
      if (!TUNES[at].yt) return;
      cover(data === 1);
      if (data === 1) { missed = 0; changing = false; if (tv.hidden) tube.pauseVideo(); else playing(); }
      // The old video also reports a pause when the next one takes its place
      if (data === 2 && state === "play" && !changing) press.pause();
      if (data === 0) ended();
    };
    // Nothing is fetched from YouTube until one of its tracks is played
    const getTube = () => tubeReady || (tubeReady = new Promise((done, fail) => {
      window.onYouTubeIframeAPIReady = done;
      document.head.append(Object.assign(document.createElement("script"), { src: "https://www.youtube.com/iframe_api", onerror: fail }));
    }).then(() => new Promise((done) => {
      tubeId = TUNES[at].yt || TUNES.find((t) => t.yt).yt;
      const made = new YT.Player(tv.firstElementChild, {
        host: "https://www.youtube-nocookie.com", width: "100%", height: "100%", videoId: tubeId,
        // Only the player's own buttons work it: no controls or keys here, and clicks pass through (.tv in widgets.css)
        playerVars: { playsinline: 1, rel: 0, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3 },
        // A video that has been taken down or blocked is passed over, unless they all are
        events: { onReady: () => { tube = made; made.getIframe().tabIndex = -1; done(); }, onStateChange: onTube, onError: () => { if (!TUNES[at].yt || state !== "play") return; if (++missed < TUNES.length) skip(1); else { missed = 0; press.stop(); } } }
      });
    })));
    const playTube = () => {
      tv.hidden = false;
      cover();
      getTube().then(() => {
        const id = TUNES[at].yt;
        if (state !== "play" || !id) return;
        if (tubeId === id) tube.playVideo(); else { changing = true; tube.loadVideoById(tubeId = id); }
      }, () => {
        tubeReady = null;
        if (!TUNES[at].yt) return;
        press.stop();
        $(".lcd span", el).textContent = "can’t reach YouTube";
      });
      paint(); // YouTube may be used from here on, so its picture of the track can be too
    };
    const play = () => {
      playing();
      if (TUNES[at].yt) return playTube();
      audio.play().catch((e) => { if (e.name !== "AbortError") { state = "stop"; paint(); } });
    };
    const press = {
      play,
      // YouTube's video has to be in sight while it plays, so the cover art takes its place only when it is paused
      pause: () => { state = "pause"; audio.pause(); if (tube && TUNES[at].yt) tube.pauseVideo(); tv.hidden = true; paint(); },
      stop: () => { audio.pause(); tv.hidden = true; if (tube) tube.stopVideo(); if (audio.readyState) audio.currentTime = 0; seen(0); state = "stop"; paint(); },
      prev: () => skip(-1),
      next: () => skip(following(el, at, TUNES.length, true) - at)
    };
    const ended = () => {
      const next = following(el, at, TUNES.length);
      if (next < 0) return press.stop();
      state = "play";
      skip(next - at);
    };
    const skip = (by) => { const on = state === "play"; if (!on) state = "stop"; load(at + by); if (on) play(); };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      click.currentTime = 0;
      click.play().catch(() => {});
      const act = b.dataset.act;
      if (b.hasAttribute("aria-pressed")) flip(b); else press[act === "play" && state === "play" ? "pause" : act]();
    });
    audio.addEventListener("ended", ended);
    slider.addEventListener("input", () => { sliding = true; seen(slider.value); });
    slider.addEventListener("change", () => {
      sliding = false;
      const whole = time()[1], to = slider.value / 1000 * whole;
      if (!whole) seen(0); else if (TUNES[at].yt) tube.seekTo(to, true); else audio.currentTime = to;
    });
    load(0);
  };

  document.querySelectorAll("[data-widget]").forEach((el) => build[el.dataset.widget](el));
})();
