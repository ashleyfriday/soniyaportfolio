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
  // The player's tunes and sound effects. To add your own: drop an mp3 you have the rights to in audio/ and add a line
  const TUNES = [
    { title: "SLOW AFTERNOON", by: "LO-FI LOOP", src: "audio/warm.mp3" },
    { title: "RAIN ON TIN", by: "SOUND EFFECT", src: "audio/rain.mp3" },
    { title: "INSERT COIN", by: "8-BIT LOOP", src: "audio/arcade.mp3" },
    { title: "NIGHT CRICKETS", by: "SOUND EFFECT", src: "audio/crickets.mp3" },
    { title: "HOPSCOTCH", by: "PIZZICATO LOOP", src: "audio/playful.mp3" },
    { title: "SEA WAVES", by: "SOUND EFFECT", src: "audio/sea.mp3" }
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
        <div class="cal-head"><button type="button" data-step="-1" aria-label="Previous month">◀</button><button type="button" class="cal-title" data-step="0" title="Back to today" aria-live="polite"></button><button type="button" data-step="1" aria-label="Next month">▶</button></div>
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
    const CLOUD = '<path d="M9 25a5 5 0 0 1 0-10 7.500 7.500 0 0 1 14-1.500A5.800 5.800 0 0 1 23.500 25z" fill="#fff" stroke="#a9c9e4"/>';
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
        el.innerHTML = `<div class="sky${code > 2 ? " is-grey" : ""}">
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
    t.addEventListener("input", () => store.set("sticky-note", t.value));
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
      <input type="range" min="0" max="1000" value="0" aria-label="Position in the track">`;
    const bars = $$(".bars i", el), slider = $("input", el), audio = new Audio(), click = new Audio("audio/click.mp3");
    audio.preload = "none";
    click.volume = 0.5;
    let ctx, meter, levels, at = 0, state = "stop", sliding = false;
    const paint = () => {
      $(".lcd b", el).textContent = TUNES[at].title;
      $(".lcd span", el).textContent = TUNES[at].by;
      $$("[data-act]", el).forEach((b) => b.classList.toggle("is-on", b.dataset.act === state));
      if (state !== "play") bars.forEach((b) => { b.style.height = "12%"; });
    };
    const load = (n) => { at = (n + TUNES.length) % TUNES.length; audio.src = TUNES[at].src; slider.value = 0; paint(); };
    const loop = () => {
      if (state !== "play") return;
      if (meter) {
        meter.getByteFrequencyData(levels);
        bars.forEach((b, i) => { b.style.height = `${12 + Math.min(88, levels[[1, 4, 10, 22][i]] / 2.6)}%`; });
      }
      if (!sliding && audio.duration) slider.value = audio.currentTime / audio.duration * 1000;
      requestAnimationFrame(loop);
    };
    const play = () => {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        meter = ctx.createAnalyser();
        meter.fftSize = 128;
        levels = new Uint8Array(meter.frequencyBinCount);
        ctx.createMediaElementSource(audio).connect(meter).connect(ctx.destination);
      }
      ctx.resume();
      const already = state === "play";
      state = "play";
      paint();
      audio.play().catch((e) => { if (e.name !== "AbortError") { state = "stop"; paint(); } });
      if (!already) loop();
    };
    const press = {
      play,
      pause: () => { if (state === "play") { audio.pause(); state = "pause"; paint(); } else if (state === "pause") play(); },
      stop: () => { audio.pause(); if (audio.readyState) audio.currentTime = 0; slider.value = 0; state = "stop"; paint(); },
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
    slider.addEventListener("change", () => { sliding = false; if (audio.duration) audio.currentTime = slider.value / 1000 * audio.duration; else slider.value = 0; });
    load(0);
  };

  document.querySelectorAll("[data-widget]").forEach((el) => build[el.dataset.widget](el));
})();
