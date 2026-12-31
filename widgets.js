/*
  DESKTOP WIDGETS: fills in every element with a data-widget name. Positions are in desktop.css, looks in widgets.css.
  Things you may want to change are at the top.
*/
(function () {
  // The photo viewer's pictures
  const PHOTOS = [
    { crop: "bruno", name: "bruno" },
    { src: "images/desktop/portrait.png", name: "me" },
    { src: "images/desktop/wallpaper.png", name: "garden" }
  ];
  // The player's tunes and sound effects. To add your own: drop an mp3 you have the rights to in audio/ and add a line,
  // or give a YouTube video's id as yt. Those play from YouTube, on a small screen under the player
  const TUNES = [
    // https://music.youtube.com/playlist?list=PLSxmPqN-8Lxk
    { title: "MUGATU", by: "TOM'S STORY", yt: "twrm1YvqjVc" },
    { title: "SLOW DANCE", by: "8M", yt: "dI8e0WRkSOs" },
    { title: "BOYO", by: "TOE", yt: "ml8ch54OijY" },
    { title: "KAGEROU RAILWAY", by: "HYAKKEI", yt: "PIIKFDlD9pI" },
    { title: "SHIZUKU", by: "8M", yt: "Kj2xxvk3Nm0" },
    { title: "ECHOLOCATION", by: "LITE", yt: "zdVCgmBQi4M" },
    { title: "IF YOU CAN'T VIBE WITH THE PETER CRISS JAZZ, YOU MUST BE DEAD", by: "VIA LUNA", yt: "bitzDdMm7yM" },
    { title: "RAYTRACING", by: "MONOBODY", yt: "jkXsiUYouvw" },
    { title: "WALTZ FOR LILLY", by: "3ND", yt: "LnYXT7ZW9dQ" },
    { title: "A CHORUS OF RUST", by: "GHOST PARK", yt: "Oa4MXEhnZfQ" },
    { title: "DOWN A WINDING ROAD", by: "A PICTURE OF HER", yt: "HZRmPmDIc6c" },
    { title: "NO ONE CARES", by: "VIA LUNA", yt: "47K3HEbTKi8" },
    { title: "YORK, NEBRASKA", by: "CUCKOO", yt: "PnXRSSH0FoY" },
    { title: "YAAAAGO", by: "TOTORRO", yt: "xzzC4GbDf24" },
    { title: "POLO", by: "8M", yt: "HuGPD-rN8Z0" }
  ];
  const PUZZLE_PICTURE = { src: "images/desktop/portrait.png", ratio: 1180 / 834 };

  const $ = (s, el) => el.querySelector(s), $$ = (s, el) => [...el.querySelectorAll(s)];
  const store = {
    get(key) { try { return localStorage.getItem(key) || ""; } catch { return ""; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} }
  };
  const two = (n) => String(n).padStart(2, "0");
  const build = {};

  /* ---------- Calendar ---------- */
  build.calendar = (el) => {
    // The visitor's own date and time, wherever they are
    const today = () => new Date();
    const monthName = (d) => d.toLocaleString("en-GB", { month: "long" });
    let shown = today();
    shown.setDate(1);
    const weekOf = (d) => {
      const thursday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3 - (d.getDay() + 6) % 7);
      const first = new Date(thursday.getFullYear(), 0, 4);
      return 1 + Math.round(((thursday - first) / 864e5 - 3 + (first.getDay() + 6) % 7) / 7);
    };
    el.innerHTML = `
      <div class="cal-page">
        <div class="cal-head"><button type="button" data-step="-1" aria-label="Previous month"><img src="images/desktop/arrow.svg" alt=""></button><button type="button" class="cal-title" data-step="0" title="Back to today" aria-live="polite"></button><button type="button" data-step="1" aria-label="Next month"><img src="images/desktop/arrow.svg" alt=""></button></div>
        <table><thead><tr><td></td>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<th scope="col">${d}</th>`).join("")}</tr></thead><tbody></tbody></table>
        <p class="cal-now"></p>
      </div>`;
    let painted = "";
    const paint = () => {
      const now = today(), y = shown.getFullYear(), m = shown.getMonth(), offset = (shown.getDay() + 6) % 7;
      $(".cal-title", el).innerHTML = `<span>${monthName(shown)}</span><span>${y}</span>`;
      $("tbody", el).innerHTML = Array.from({ length: 6 }, (_, r) => {
        const days = Array.from({ length: 7 }, (_, c) => new Date(y, m, 1 - offset + r * 7 + c));
        return `<tr><th scope="row">${weekOf(days[0])}</th>${days.map((d) => {
          const isToday = d.toDateString() === now.toDateString();
          return `<td class="${d.getMonth() !== m ? "out" : d.getDay() === 0 ? "sun" : ""}"${isToday ? ' aria-current="date"' : ""}>${d.getDate()}</td>`;
        }).join("")}</tr>`;
      }).join("");
      painted = now.toDateString();
    };
    const tick = () => {
      const now = today();
      $(".cal-now", el).textContent = `${now.toLocaleString("en-GB", { weekday: "long" })}, ${monthName(now)} ${now.getDate()}, ${now.getFullYear()} ${now.getHours() % 12 || 12}:${two(now.getMinutes())} ${now.getHours() < 12 ? "AM" : "PM"}`;
      if (painted !== now.toDateString()) paint();
    };
    el.addEventListener("click", (e) => {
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
    const FINGER = 0.034, DRIP = 0.011, MOST = 6000; // widths as a share of the glass, and how many points are remembered
    el.innerHTML = `
<div class="doodle">
        <div class="doodle-head"><span>Doodle away</span><button type="button" class="doodle-size"><svg viewBox="0 0 16 16" aria-hidden="true"><path/></svg></button><button type="button" class="doodle-again" aria-label="Fog the glass up again" title="Fog the glass up again"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.500-3.600M12 1.500v3.200H8.800"/></svg></button></div>
        <div class="doodle-glass"><canvas role="img" aria-label="Foggy glass. Press and drag to draw on it"></canvas></div>
      </div>`;
    const canvas = $("canvas", el), pen = canvas.getContext("2d"), again = $(".doodle-again", el), size = $(".doodle-size", el);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    // Each line is { w: width, p: [x, y, x, y…] }, measured in widths of the glass so it fits any size
    let lines = [], line = null, finger = null, round = 0;
    // The bunny already on the glass, until a visitor draws or fogs it up. Rounds are [middle x, middle y, half width, half height, lean, from, to] in turns
    const ring = (w, x, y, rx, ry, lean = 0, from = 0, to = 1) => ({ w, p: Array.from({ length: 41 }, (_, i) => {
      const a = (from + (to - from) * i / 40) * 2 * Math.PI, dx = rx * Math.cos(a), dy = ry * Math.sin(a);
      return [+(x + dx * Math.cos(lean) - dy * Math.sin(lean)).toFixed(4), +(y + dx * Math.sin(lean) + dy * Math.cos(lean)).toFixed(4)];
    }).flat() });
    const bunny = () => [
      ring(0.016, 0.5, 0.37, 0.096, 0.082),
      ring(0.016, 0.452, 0.205, 0.027, 0.088, -0.14, 0.3, 1.2), ring(0.016, 0.548, 0.205, 0.027, 0.088, 0.14, 0.3, 1.2),
      { w: 0.02, p: [0.463, 0.355, 0.463, 0.362] }, { w: 0.02, p: [0.537, 0.355, 0.537, 0.362] },
      { w: 0.016, p: [0.496, 0.385, 0.504, 0.385] },
      ring(0.01, 0.487, 0.398, 0.013, 0.012, 0, 0, 0.5), ring(0.01, 0.513, 0.398, 0.013, 0.012, 0, 0, 0.5),
      { w: 0.008, p: [0.425, 0.385, 0.365, 0.376] }, { w: 0.008, p: [0.425, 0.4, 0.367, 0.41] },
      { w: 0.008, p: [0.575, 0.385, 0.635, 0.376] }, { w: 0.008, p: [0.575, 0.4, 0.633, 0.41] }
    ];
    try { lines = JSON.parse(store.get("doodle")); } catch { lines = bunny(); }
    const save = () => {
      let count = lines.reduce((n, l) => n + l.p.length / 2, 0);
      while (count > MOST && lines.length > 1) count -= lines.shift().p.length / 2;
      store.set("doodle", JSON.stringify(lines));
    };
    const label = () => { again.disabled = !lines.length; };

    const fog = () => {
      const { width: w, height: h } = canvas;
      pen.globalCompositeOperation = "source-over";
      pen.clearRect(0, 0, w, h);
      const mist = pen.createLinearGradient(0, 0, 0, h);
      mist.addColorStop(0, "#eef3f9d9");
      mist.addColorStop(1, "#d3deebcc");
      pen.fillStyle = mist;
      pen.fillRect(0, 0, w, h);
      // Tiny droplets, the same ones every time
      let seed = 7;
      const any = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 2600; i++) {
        pen.fillStyle = i % 3 ? "#ffffff59" : "#5f7ba033";
        const size = w * (0.0012 + any() * 0.0026);
        pen.fillRect(any() * w, any() * h, size, size);
      }
    };
    // Wipes from point i - 1 to point i: a soft edge, then the clear middle
    const wipe = ({ w, p }, i) => {
      const size = canvas.width, x = p[i * 2] * size, y = p[i * 2 + 1] * size;
      pen.globalCompositeOperation = "destination-out";
      pen.lineCap = pen.lineJoin = "round";
      for (const [wide, much] of [[1.35, 0.3], [1, 0.95]]) {
        pen.strokeStyle = `rgb(0 0 0 / ${much})`;
        pen.lineWidth = w * wide * size;
        pen.beginPath();
        pen.moveTo(i ? p[i * 2 - 2] * size : x, i ? p[i * 2 - 1] * size : y);
        pen.lineTo(x + (i ? 0 : 0.01), y);
        pen.stroke();
      }
    };
    const paint = () => { fog(); lines.forEach((l) => { for (let i = 0; i < l.p.length / 2; i++) wipe(l, i); }); };
    const fit = () => {
      const sharp = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * sharp), h = Math.round(canvas.clientHeight * sharp);
      if (!w || !h || (w === canvas.width && h === canvas.height)) return;
      canvas.width = w;
      canvas.height = h;
      paint();
    };

    const add = (e) => {
      const r = canvas.getBoundingClientRect(), p = line.p, n = p.length;
      const x = +((e.clientX - r.left) / r.width).toFixed(4), y = +((e.clientY - r.top) / r.width).toFixed(4);
      if (n && Math.hypot(x - p[n - 2], y - p[n - 1]) < 0.004) return;
      p.push(x, y);
      wipe(line, n / 2);
    };
    // Now and then the wiped water gathers at the lowest point and runs down the glass
    const drip = (from) => {
      const p = from.p, tall = canvas.height / canvas.width;
      if (p.length < 16 || Math.random() < 0.35) return;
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
      // On the bigger glass a finger covers less of it, so finer drawings are possible
      line = { w: canvas.clientWidth > 500 ? FINGER * 0.6 : FINGER, p: [] };
      lines.push(line);
      label();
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
      save();
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => canvas.addEventListener(type, lift));
    again.addEventListener("click", () => { round++; lines = []; line = null; save(); label(); fog(); });

    /* Opened up, the very same glass moves into the middle of the screen, and back again when it is made small. So the drawing always comes along */
    const all = $(".doodle", el), stage = document.createElement("dialog");
    stage.className = "doodle-stage";
    stage.setAttribute("aria-label", "Doodle away");
    document.body.append(stage);
    let moving = false;
    const show = (big) => {
      const words = big ? "Make the glass small again" : "Open the glass up bigger";
      size.setAttribute("aria-label", words);
      size.title = words;
      $("path", size).setAttribute("d", big ? "M13.500 2.500 9.500 6.500M9.500 3v3.500H13M2.500 13.500l4-4M3 9.500h3.500V13" : "M9.500 6.500l4-4M10 2.500h3.500V6M6.500 9.500l-4 4M2.500 10v3.500H6");
    };
    // Grows out of the widget, and shrinks back into it
    const glide = (back) => {
      if (still.matches) return Promise.resolve();
      const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
      const small = { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` }, full = { transform: "none" };
      const ms = 240;
      stage.animate(back ? [full, small] : [small, full], { duration: ms, easing: "cubic-bezier(.2, .8, .2, 1)", fill: back ? "forwards" : "none" });
      return new Promise((done) => setTimeout(done, ms));
    };
    const enlarge = () => {
      stage.append(all);
      stage.showModal();
      show(true);
      fit();
      size.focus({ preventScroll: true });
      glide(false);
    };
    const shrink = async () => {
      if (moving) return;
      moving = true;
      stage.classList.add("is-leaving");
      await glide(true);
      el.append(all);
      stage.close();
      stage.classList.remove("is-leaving");
      stage.getAnimations().forEach((a) => a.cancel());
      show(false);
      fit();
      size.focus({ preventScroll: true });
      moving = false;
    };
    size.addEventListener("click", () => (stage.open ? shrink() : enlarge()));
    stage.addEventListener("cancel", (e) => { e.preventDefault(); shrink(); });
    // A press outside the glass makes it small too
    stage.addEventListener("pointerdown", (e) => { if (e.target === stage) shrink(); });

    show(false);
    label();
    new ResizeObserver(fit).observe(canvas);
    fit();
  };

  /* ---------- Photo viewer ---------- */
  build.bruno = (el) => {
    let at = 0, zoom = 1, turn = 0;
    const one = PHOTOS.length < 2 ? "disabled" : "";
    el.innerHTML = `
      <div class="xp-title"><span></span></div>
      <div class="photo-stage"><div class="photo"></div><span class="photo-name"></span></div>
      <div class="photo-tools">${[["zoom", "Zoom", "⌕"], ["prev", "Previous picture", "⏮", one], ["reset", "Original view", "▣"], ["next", "Next picture", "⏭", one], ["left", "Rotate left", "↺"], ["right", "Rotate right", "↻"]]
        .map(([id, label, sign, off = ""]) => `<button type="button" data-act="${id}" aria-label="${label}" title="${label}" ${off}>${sign}&#xFE0E;</button>`).join("")}</div>`;
    const paint = (fresh) => {
      const p = PHOTOS[at], box = $(".photo", el);
      if (fresh) box.innerHTML = p.crop ? `<img class="crop-${p.crop}" src="images/desktop/widget-${p.crop}.png" alt="${p.name}">` : `<img class="whole" src="${p.src}" alt="${p.name}">`;
      $(".photo-name", el).textContent = $(".xp-title span", el).textContent = p.name;
      box.style.transform = `rotate(${turn}deg) scale(${zoom})`;
    };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const act = b.dataset.act, n = PHOTOS.length;
      if (act === "zoom") zoom = zoom >= 2.5 ? 1 : zoom + 0.5;
      if (act === "left") turn -= 90;
      if (act === "right") turn += 90;
      if (act === "reset") { zoom = 1; turn = Math.round(turn / 360) * 360; }
      if (act === "prev" || act === "next") { at = (at + (act === "next" ? 1 : n - 1)) % n; zoom = 1; turn = 0; }
      paint(act === "prev" || act === "next");
    });
    paint(true);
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
    const sign = { play: "M3 1.500l7 4.500-7 4.500z", pause: "M3 2h2v8H3zM7 2h2v8H7z", stop: "M2.500 2.500h7v7h-7z", prev: "M2 2h1.500v8H2zM10 2v8L4 6z", next: "M8.500 2H10v8H8.500zM2 2v8l6-4z" };
    el.innerHTML = `
      <div class="lcd"><p aria-live="polite"><b></b><span></span></p><div class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
      <div class="keys">${[["play", "Play"], ["pause", "Pause"], ["stop", "Stop"], ["prev", "Previous track"], ["next", "Next track"]].map(([id, label]) =>
        `<button type="button" data-act="${id}" aria-label="${label}" title="${label}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="${sign[id]}"/></svg></button>`).join("")}</div>
      <input type="range" min="0" max="1000" value="0" aria-label="Position in the track">
      <div class="tv" hidden><div></div><img alt="" draggable="false"></div>`;
    const bars = $$(".bars i", el), slider = $("input", el), audio = new Audio(), click = new Audio("audio/click.mp3");
    audio.preload = "none";
    click.volume = 0.5;
    const tv = $(".tv", el), still = matchMedia("(prefers-reduced-motion: reduce)");
    let ctx, meter, levels, at = 0, state = "stop", sliding = false, ticking = false, missed = 0;
    let tube, tubeReady, tubeId; // the YouTube player, the promise of it, and the video it holds
    const paint = () => {
      $(".lcd b", el).textContent = $(".lcd b", el).title = TUNES[at].title;
      $(".lcd span", el).textContent = TUNES[at].by;
      $$("[data-act]", el).forEach((b) => b.classList.toggle("is-on", b.dataset.act === state));
      if (state !== "play") bars.forEach((b) => { b.style.height = "12%"; });
    };
    const load = (n) => {
      at = (n + TUNES.length) % TUNES.length;
      audio.pause();
      if (TUNES[at].src) audio.src = TUNES[at].src;
      if (!TUNES[at].yt || state !== "play") { tv.hidden = true; place(); if (tube) tube.stopVideo(); }
      slider.value = 0;
      paint();
    };
    const time = () => (!TUNES[at].yt ? [audio.currentTime, audio.duration]
      : tube && tubeId === TUNES[at].yt ? [tube.getCurrentTime(), tube.getDuration()] : [0, 0]);
    const loop = (now) => {
      ticking = state === "play";
      if (!ticking) return;
      if (TUNES[at].yt) {
        // YouTube's sound can't be measured, so the bars just keep moving while it plays
        if (tube && tube.getPlayerState() === 1 && !still.matches) bars.forEach((b, i) => { b.style.height = `${50 + 22 * Math.sin(now / 130 + i * 2) + 16 * Math.sin(now / 83 + i * 5)}%`; });
      } else if (meter) {
        meter.getByteFrequencyData(levels);
        bars.forEach((b, i) => { b.style.height = `${12 + Math.min(88, levels[[1, 4, 10, 22][i]] / 2.6)}%`; });
      }
      const [spent, whole] = time();
      if (!sliding && whole) slider.value = spent / whole * 1000;
      requestAnimationFrame(loop);
    };
    const playing = () => { state = "play"; paint(); if (!ticking) { ticking = true; requestAnimationFrame(loop); } };

    // The screen docks under the player, or above it when the player has been dragged too low.
    // The photo viewer steps out of its way, and goes back when the screen closes
    const photo = $(".widget-bruno", document), GAP_PX = 14;
    let docked = "";
    const shift = (x, y) => {
      const [px, py] = photo._shift || [0, 0];
      if (px === x && py === y) return;
      photo._shift = [x, y];
      photo.classList.add("is-shifting");
      photo.style.translate = x || y ? `${x}px ${y}px` : "";
      setTimeout(() => photo.classList.remove("is-shifting"), 300);
    };
    const place = () => requestAnimationFrame(() => {
      if (tv.hidden || matchMedia("(max-width: 720px)").matches) { docked = ""; return shift(0, 0); }
      const floor = $(".taskbar", document).getBoundingClientRect().top, r = el.getBoundingClientRect();
      tv.classList.toggle("is-above", r.bottom + tv.offsetHeight > floor);
      tv.classList.toggle("is-left", r.right < tv.offsetWidth);
      // Only when the player has moved or the viewer is in its usual place, so it stays wherever a visitor drags it
      const spot = [r.left, r.top, innerWidth, innerHeight].map(Math.round).join(), [ax, ay] = photo._at || [0, 0];
      if (spot === docked && (ax || ay)) return;
      docked = spot;
      const t = tv.getBoundingClientRect(), home = photo.offsetParent.getBoundingClientRect();
      const left = home.left + photo.offsetLeft + ax, top = home.top + photo.offsetTop + ay;
      const right = left + photo.offsetWidth, bottom = top + photo.offsetHeight;
      if (right <= t.left || left >= t.right || bottom <= t.top || top >= t.bottom) return shift(0, 0);
      const down = Math.round(t.bottom + GAP_PX - top), aside = Math.round(t.left - GAP_PX - right);
      if (bottom + down <= floor - 6) shift(0, down);
      else shift(left + aside >= 0 ? aside : Math.round(t.right + GAP_PX - left), 0);
    });
    ["pointerup", "keyup", "click", "resize"].forEach((type) => addEventListener(type, place));

    // YouTube shows its own title and pause sign for the first 4 seconds. The track's cover art hides them until they are gone
    let tuning;
    const cover = (playing) => {
      clearTimeout(tuning);
      const art = $("img", tv), src = `https://i.ytimg.com/vi/${TUNES[at].yt}/mqdefault.jpg`;
      if (art.src !== src) art.src = src;
      art.hidden = false;
      if (playing) tuning = setTimeout(() => { art.hidden = true; }, 4800);
    };

    const onTube = ({ data }) => {
      if (!TUNES[at].yt) return;
      cover(data === 1);
      if (data === 1) { missed = 0; if (tv.hidden) tube.pauseVideo(); else playing(); }
      if (data === 2 && state === "play") { state = "pause"; paint(); }
      if (data === 0) { state = "play"; skip(1); }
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
      const opening = tv.hidden;
      tv.hidden = false;
      cover();
      place();
      // On a phone it opens below the player, often out of sight, and YouTube pauses what can't be seen
      if (opening && matchMedia("(max-width: 720px)").matches) tv.scrollIntoView({ block: "nearest" });
      getTube().then(() => {
        const id = TUNES[at].yt;
        if (state !== "play" || !id) return;
        if (tubeId === id) tube.playVideo(); else tube.loadVideoById(tubeId = id);
      }, () => {
        tubeReady = null;
        if (!TUNES[at].yt) return;
        press.stop();
        $(".lcd span", el).textContent = "CAN'T REACH YOUTUBE";
      });
    };
    const play = () => {
      playing();
      if (TUNES[at].yt) return playTube();
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        meter = ctx.createAnalyser();
        meter.fftSize = 128;
        levels = new Uint8Array(meter.frequencyBinCount);
        ctx.createMediaElementSource(audio).connect(meter).connect(ctx.destination);
      }
      ctx.resume();
      audio.play().catch((e) => { if (e.name !== "AbortError") { state = "stop"; paint(); } });
    };
    const press = {
      play,
      pause: () => { if (state === "play") { audio.pause(); if (tube && TUNES[at].yt) tube.pauseVideo(); state = "pause"; paint(); } else if (state === "pause") play(); },
      stop: () => { audio.pause(); tv.hidden = true; place(); if (tube) tube.stopVideo(); if (audio.readyState) audio.currentTime = 0; slider.value = 0; state = "stop"; paint(); },
      prev: () => skip(-1),
      next: () => skip(1)
    };
    const skip = (by) => { const on = state === "play"; if (!on) state = "stop"; load(at + by); if (on) play(); };
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      click.currentTime = 0;
      click.play().catch(() => {});
      press[b.dataset.act]();
    });
    audio.addEventListener("ended", () => skip(1));
    slider.addEventListener("input", () => { sliding = true; });
    slider.addEventListener("change", () => {
      sliding = false;
      const whole = time()[1], to = slider.value / 1000 * whole;
      if (!whole) slider.value = 0; else if (TUNES[at].yt) tube.seekTo(to, true); else audio.currentTime = to;
    });
    load(0);
  };

  document.querySelectorAll("[data-widget]").forEach((el) => build[el.dataset.widget](el));
})();
