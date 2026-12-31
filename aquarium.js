/*
  THE BACKGROUND, typed out in ASCII characters. There are two scenes, picked by SCENE just below:
    "aquarium"  jellyfish under water, with drifting murk and rising bubbles
    "sky"       the same jellyfish floating among puffy clouds
  To look at one without changing anything, add ?bg=sky or ?bg=aquarium to the address.
  Everything is worked out on a grid of letters, and only the letters that changed are redrawn, so it stays light.
  Colours come from --water and --glow in theme.css. Things you may want to change are at the top.
*/
(function () {
  const SCENE = "sky";
  const asked = new URLSearchParams(location.search).get("bg"), sky = (["sky", "aquarium"].includes(asked) ? asked : SCENE) === "sky";

  // x and y are where each one floats, as a share of the screen; size is its width as a share of the screen's shorter side.
  // roam is how far it wanders, beat is seconds per pulse, dim makes it look further away. A rising one swims up, leaves, and returns below
  const JELLIES = [
    { x: 0.8, y: 0.62, size: 0.13, roam: 0.03, beat: 3.4, dim: 0.42, rising: 150 },
    { x: 0.3, y: 0.3, size: 0.1, roam: 0.04, beat: 2.9, dim: 0.36, rising: 115 },
    { x: 0.755, y: 0.2, size: 0.17, roam: 0.02, beat: 3.8, dim: 0.62 },
    { x: 0.51, y: 0.33, size: 0.38, roam: 0.022, beat: 5.2, dim: 1 }
  ];
  // The sky's clouds. Banks run along the bottom, back to front; the others float. y is a share of the height, speed is in pixels a second
  const BANKS = [{ y: 0.77, puff: 0.075, speed: 3 }, { y: 0.88, puff: 0.085, speed: 5 }, { y: 0.99, puff: 0.08, speed: 8 }];
  const FLOATING = [{ x: 0.1, y: 0.4, wide: 0.24, speed: 4 }, { x: 0.95, y: 0.36, wide: 0.22, speed: 4 }, { x: 0.52, y: 0.1, wide: 0.13, speed: 2.5 }, { x: 0.02, y: 0.07, wide: 0.16, speed: 2.5 }];
  const BUBBLES = 26, FRAMES = 15, MOST_LETTERS = 24000;

  const LETTERS = " .:-~=+x*oO0%&8#@|/\\()'`,", TONES = 10;
  // In the sky, letters also come in two more sets: light ones on cloud, and dark ones for the clouds' shadows
  const ON_CLOUD = TONES, SHADOW = TONES * 2, SETS = sky ? TONES * 2 + 3 : TONES;
  const id = Object.fromEntries([...LETTERS].map((c, i) => [c, i]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas"), pen = canvas.getContext("2d", { alpha: false });
  canvas.className = "aquarium";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const { sin, cos, PI, floor, min, max, abs, hypot, round } = Math;
  const smooth = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const chance = (a, b) => { const n = sin(a * 127.1 + b * 311.7) * 43758.5453; return n - floor(n); };

  // Soft random hills that repeat every 64 steps, for the clouds
  const HILLS = 64, hills = Float32Array.from({ length: HILLS * HILLS }, (_, i) => chance(i % HILLS, floor(i / HILLS) + 0.5));
  const hill = (x, y) => {
    const x0 = floor(x), y0 = floor(y), a = x - x0, b = y - y0, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
    const at = (i, j) => hills[((y0 + j) & 63) * HILLS + ((x0 + i) & 63)];
    return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v;
  };

  let W, H, cw, ch, cols, rows, sharp, letter, tone, before, sheet;

  /* ---------- The letters, drawn once in every tone and then stamped ---------- */
  const mix = (a, b, t) => a.map((v, i) => round(v + (b[i] - v) * t));
  const rgb = (name) => {
    const n = parseInt(getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1), 16);
    return [n >> 16, n >> 8 & 255, n & 255];
  };
  const ink = () => {
    const glow = rgb("--glow"), deep = rgb("--water"), water = sky ? mix(deep, glow, 0.1) : deep, cloud = mix(deep, glow, 0.56);
    const w = cw * sharp, h = ch * sharp;
    sheet = document.createElement("canvas");
    sheet.width = w * LETTERS.length;
    sheet.height = h * SETS;
    const s = sheet.getContext("2d", { alpha: false });
    s.font = `600 ${ch * sharp * 0.94}px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace`;
    s.textAlign = "center";
    s.textBaseline = "middle";
    for (let t = 0; t < SETS; t++) {
      s.fillStyle = `rgb(${t < ON_CLOUD ? water : cloud})`;
      s.fillRect(0, t * h, sheet.width, h);
      s.fillStyle = `rgb(${t < ON_CLOUD ? mix(water, glow, (t + 1) / TONES) : t < SHADOW ? mix(cloud, [255, 255, 255], 0.25 + 0.7 * (t - ON_CLOUD) / TONES) : mix(cloud, water, 0.4 + 0.25 * (t - SHADOW))})`;
      [...LETTERS].forEach((c, i) => {
        s.save();
        s.beginPath();
        s.rect(i * w, t * h, w, h);
        s.clip();
        s.fillText(c, (i + 0.5) * w, (t + 0.54) * h);
        s.restore();
      });
    }
    before.fill(65535);
  };
  const fit = () => {
    W = innerWidth;
    H = innerHeight;
    sharp = min(2, max(1, round(devicePixelRatio || 1)));
    const grow = max(1, Math.sqrt(W * H / (7 * 11) / MOST_LETTERS));
    cw = round(7 * grow);
    ch = round(11 * grow);
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    canvas.width = cols * cw * sharp;
    canvas.height = rows * ch * sharp;
    canvas.style.width = cols * cw + "px";
    canvas.style.height = rows * ch + "px";
    letter = new Uint8Array(cols * rows);
    tone = new Uint8Array(cols * rows);
    before = new Uint16Array(cols * rows);
    ink();
  };

  let hiding = false; // true while drawing something that floats behind the clouds
  // Puts one letter at a spot measured in pixels. bright is 0 to 1
  const put = (x, y, c, bright) => {
    const i = floor(x / cw), j = floor(y / ch);
    if (i < 0 || j < 0 || i >= cols || j >= rows) return;
    const k = j * cols + i, cloudy = tone[k] >= ON_CLOUD;
    if (cloudy && hiding) return;
    letter[k] = id[c];
    tone[k] = min(TONES - 1, max(0, floor(bright * TONES))) + (cloudy ? ON_CLOUD : 0);
  };

  /* ---------- Water and clouds ---------- */
  const water = (t) => {
    for (let j = 0, k = 0; j < rows; j++) {
      const y = (j + 0.5) / rows, py = j * ch;
      const floorBank = smooth(0.56, 0.98, y) * 0.62, band = smooth(0.2, 0.36, y) * smooth(0.6, 0.44, y);
      for (let i = 0; i < cols; i++, k++) {
        const x = (i + 0.5) / cols, px = i * cw;
        const shape = hill(px / 210 + t * 0.022, py / 120) * 0.62 + hill(px / 74 + t * 0.034, py / 52 + 20) * 0.27 + hill(px / 27 + t * 0.05, py / 22 + 40) * 0.11;
        const cloud = shape + floorBank + band * smooth(0.24, 0, min(x, 1 - x)) * 0.36 - 0.66;
        if (cloud > 0) {
          const grain = (i + j) % 2 * 0.05 + chance(i, j) * 0.05, d = cloud + grain;
          letter[k] = id[d < 0.07 ? "." : d < 0.13 ? ":" : d < 0.2 ? "+" : d < 0.28 ? "x" : d < 0.38 ? "*" : "#"];
          tone[k] = min(3, floor(1.4 + cloud * 5));
        } else {
          // Light rippling through the water
          const ripple = sin(px * 0.018 + t * 0.5 + sin(py * 0.03 - t * 0.35) * 1.8) * sin(py * 0.034 + t * 0.28 + px * 0.006);
          letter[k] = id[ripple > 0.8 ? "~" : ripple > 0.62 ? "-" : (i + j) % 2 || ripple > 0.1 ? "." : " "];
          tone[k] = ripple > 0.1 ? 2 : 1;
        }
      }
    }
  };

  /* ---------- Sky and clouds ---------- */
  // Fills one cloud, column by column. Its top is lit and plain; dots, then crosses, gather towards its shadow
  const fill = (tops, ends, t, n, thick = H * 0.16) => {
    for (let i = 0; i < cols; i++) {
      if (tops[i] >= ends[i]) continue;
      const px = (i + 0.5) * cw;
      // A loose edge: crosses and dots just outside the cloud
      const brim = round(tops[i] / ch - 0.5);
      for (let up = 1; up < 3; up++) {
        const k = (brim - up) * cols + i;
        if (brim - up < 0 || brim - up >= rows || (i + brim - up) % 2 || tone[k] >= ON_CLOUD || chance(i, n + up) < 0.25 * up) continue;
        letter[k] = id[up === 1 ? "+" : "."];
        tone[k] = 5;
      }
      for (let j = max(0, floor(tops[i] / ch)); j < rows; j++) {
        const y = (j + 0.5) * ch;
        if (y > ends[i]) break;
        if (y < tops[i]) continue;
        const d = (y - tops[i]) / thick + hill(px / 60 + n * 9 + t * 0.03, y / 40 + n * 5) * 0.42 - 0.2, odd = (i + j) % 2, k = j * cols + i;
        letter[k] = id[d < 0.14 ? " " : d < 0.26 ? (odd ? "." : " ") : d < 0.4 ? (odd ? ":" : " ") : d < 0.62 ? (odd ? "+" : " ") : d < 0.85 ? (odd ? "x" : ".") : odd ? "x" : "+"];
        tone[k] = SHADOW + (d < 0.4 ? 0 : d < 0.7 ? 1 : 2);
      }
    }
  };
  let tops, ends;
  const puff = (x, y, r, under) => {
    for (let i = max(0, floor((x - r) / cw)); i < min(cols, (x + r) / cw); i++) {
      const dx = (i + 0.5) * cw - x, tall = r * r - dx * dx;
      if (tall <= 0) continue;
      const up = Math.sqrt(tall);
      tops[i] = min(tops[i], y - up);
      ends[i] = max(ends[i], under ? y + up * under : H * 2);
    }
  };
  const clear = () => { tops = new Float32Array(cols).fill(1e6); ends = new Float32Array(cols).fill(-1e6); };
  const heaven = (t) => {
    // Rows of dots that open into crosses lower down, like the dots of a printed picture
    for (let j = 0, k = 0; j < rows; j++) {
      const y = j / rows;
      for (let i = 0; i < cols; i++, k++) {
        const v = y * 0.9 + hill(i / 26 + t * 0.03, j / 12 - t * 0.015) * 0.5 - 0.1, grid = i % 2 === 0 && j % 2 === 0;
        letter[k] = id[v < 0.42 ? ((i + j) % 2 ? "." : " ") : v < 0.66 ? ((i + j) % 2 ? ":" : " ") : grid ? "+" : (i + j) % 2 ? "." : " "];
        tone[k] = v < 0.42 ? 2 : 3;
      }
    }
    const unit = min(H, W * 1.2);
    FLOATING.forEach((c, n) => {
      clear();
      const wide = max(c.wide * W, unit * 0.2), lap = W + wide * 2, mid = (c.x * W + wide + t * c.speed) % lap - wide, y = c.y * H + sin(t * 0.12 + n) * 5;
      for (let p = 0; p < 9; p++) {
        const u = (p + 0.5) / 9 * 2 - 1, arch = 1 - u * u;
        puff(mid + u * wide / 2, y - arch * wide * 0.05 * chance(p, n + 3), wide * (0.055 + 0.13 * arch * (0.4 + chance(p, n) * 0.8)) * (1 + 0.03 * sin(t * 0.3 + p)), 0.42);
      }
      fill(tops, ends, t, n);
    });
    BANKS.forEach((c, n) => {
      clear();
      const gap = unit * c.puff * 1.25, many = Math.ceil((W + gap * 6) / gap), lap = many * gap;
      for (let p = 0; p < many; p++) {
        // Slow swells give the bank hills and dips
        const swell = sin(p / many * PI * 4 + n * 2.2) + 0.6 * sin(p / many * PI * 10 + n), big = 0.72 + chance(p, n + 20) * 0.7;
        puff((p * gap + t * c.speed) % lap - gap * 3, c.y * H - swell * unit * 0.028, unit * c.puff * big * (1 + 0.025 * sin(t * 0.25 + p)), 0);
      }
      fill(tops, ends, t, n + 11, H * 0.11);
    });
  };

  /* ---------- Jellyfish ---------- */
  // 0 is relaxed and 1 is squeezed: a quick squeeze, then a slow release
  const squeeze = (p) => (p < 0.28 ? smooth(0, 0.28, p) : 1 - smooth(0.28, 1, p));
  const jelly = (self, t, n) => {
    const size = min(W, H * 1.15), R = self.size * size / 2, beat = t / self.beat + n * 0.37, c = squeeze(beat - floor(beat));
    let cx = self.x * W + sin(t * 0.13 + n * 2.1) * self.roam * W, cy = self.y * H + sin(t * 0.21 + n) * self.roam * H - c * R * 0.12;
    if (self.rising) {
      const tall = H + R * 6, up = (t / self.rising + n * 0.31 + 0.3) % 1;
      cy = H + R * 1.5 - up * tall - c * R * 0.12;
    }
    const lean = sin(t * 0.17 + n * 1.7) * 0.13, ca = cos(lean), sa = sin(lean), lit = self.dim;
    const rx = R * (1.08 - 0.24 * c), ry = R * (0.78 + 0.2 * c);
    const world = (x, y) => [cx + x * ca - y * sa, cy + x * sa + y * ca];

    // Long thin tentacles: each letter leans the way the line is going
    const many = max(5, round(4 + R / 30)), long = R * 3.1;
    for (let k = 0; k < many; k++) {
      const u = (k + 0.5) / many * 2 - 1, own = chance(k, n), reach = long * (0.62 + own * 0.42) * (1 - 0.06 * c), step = ch * 0.45;
      let old = null;
      for (let s = 0; s < reach; s += step) {
        const f = s / long, sway = sin(f * 10 - t * 1.3 + k * 0.45 + n) * R * (0.06 + 0.3 * f) + sin(f * 3.6 - t * 0.6 + own * 2) * R * 0.6 * f + u * R * 0.35 * f;
        const [x, y] = world(u * rx * (0.95 - 0.25 * smooth(0, 0.5, f)) + sway, R * 0.06 + s);
        if (old) {
          const slope = (x - old[0]) / max(0.1, y - old[1]), end = s / reach;
          const c1 = end > 0.9 ? "." : end > 0.78 ? ":" : abs(slope) < 0.22 ? "|" : abs(slope) < 0.5 ? (slope > 0 ? ")" : "(") : slope > 0 ? "\\" : "/";
          put(x, y, c1, lit * (0.78 - 0.45 * end));
        }
        old = [x, y];
      }
    }

    // Frilly arms in the middle
    const arms = R > 60 ? 4 : 2;
    for (let k = 0; k < arms; k++) {
      const u = (k - (arms - 1) / 2) / arms, reach = R * (1.75 + chance(k, n + 9) * 0.75) * (1 - 0.08 * c);
      for (let s = 0; s < reach; s += ch * 0.6) {
        const f = s / reach, mid = u * rx * 1.15 * (1 - f * 0.1) + sin(f * 6 - t * 1.05 + k * 0.9 + n) * R * (0.05 + 0.3 * f) + sin(f * 13 - t * 1.7 + k) * R * 0.05;
        const half = R * (0.1 * (1 - f * 0.85) + 0.032 * sin(f * 24 - t * 1.3 + k * 2) * (1 - f * 0.5));
        for (let d = -half; d <= half; d += cw * 0.8) {
          const [x, y] = world(mid + d, R * 0.02 + s), edge = abs(d) / half, r = chance(floor(d / cw) + k * 9, floor(s / ch) + n);
          if (r < 0.12 + f * 0.25) continue;
          put(x, y, edge > 0.72 ? (d < 0 ? "(" : ")") : r > 0.8 ? "8" : r > 0.6 ? "&" : r > 0.42 ? "%" : r > 0.28 ? "o" : ":", lit * (edge > 0.72 ? 0.95 : 0.72) * (1 - f * 0.45));
        }
      }
    }

    // The bell, over the tops of the arms
    const out = hypot(rx, ry) + ch * 2;
    for (let y = floor((cy - out) / ch) * ch + ch / 2; y < cy + out; y += ch) {
      for (let x = floor((cx - out) / cw) * cw + cw / 2; x < cx + out; x += cw) {
        const dx = x - cx, dy = y - cy, a = (dx * ca + dy * sa) / rx, b = (-dx * sa + dy * ca) / ry;
        if (abs(a) > 1.02) continue;
        const hem = 0.1 + 0.05 * cos(a * PI * 7) + 0.05 * c;
        if (b > hem) continue;
        const r = b < 0 ? hypot(a, b) : abs(a) + b * 0.25;
        if (r > 1) continue;
        const i = floor(x / cw), j = floor(y / ch);
        if (b > hem - ch / ry * 1.1) put(x, y, cos(a * PI * 7) > 0 ? "8" : "o", lit * 0.98);
        else if (r > 1 - max(0.07, cw * 1.5 / rx)) put(x, y, b > -0.35 ? (a < 0 ? "(" : ")") : b < -0.86 ? "=" : a < 0 ? "/" : "\\", lit * 0.98);
        else {
          // Ribs that meet at the top, a shine on the left, and spots
          const rib = abs(sin(a / Math.sqrt(max(0.06, 1 - min(1, b * b))) * PI * 2.5)), shine = smooth(0.4, 0, hypot((a + 0.38) * 1.5 + (b + 0.55) * 0.9, (b + 0.55) * 1.1 - (a + 0.38) * 0.5));
          const v = 0.3 + 0.26 * smooth(0.45, 1, r) + 0.42 * shine + (rib < 0.16 ? 0.16 : 0);
          put(x, y, shine > 0.55 ? "@" : shine > 0.25 ? "%" : rib < 0.16 ? ":" : (i + j * 2) % 4 === 0 ? "o" : (i + j) % 2 ? "." : r > 0.7 ? "+" : "'", lit * v);
        }
      }
    }
  };

  /* ---------- Bubbles ---------- */
  const bubbles = (t) => {
    for (let k = 0; k < BUBBLES; k++) {
      const slow = 14 + chance(k, 3) * 22, up = (t / slow + chance(k, 4)) % 1, big = chance(k, 5);
      const x = chance(k, 6 + floor(t / slow + chance(k, 4))) * W + sin(t * 0.9 + k) * 10;
      put(x, H * (1.03 - up * 1.08), big > 0.75 ? "O" : big > 0.4 ? "o" : ".", 0.72);
    }
  };

  const paint = (t) => {
    if (sky) heaven(t); else water(t);
    // In the sky the small, far ones pass behind the clouds
    JELLIES.forEach((self, n) => { hiding = sky && self.dim < 0.5; jelly(self, t, n); });
    hiding = false;
    if (!sky) bubbles(t);
    const w = cw * sharp, h = ch * sharp;
    for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
      const now = letter[k] | tone[k] << 8;
      if (now === before[k]) continue;
      before[k] = now;
      pen.drawImage(sheet, letter[k] * w, tone[k] * h, w, h, i * w, j * h, w, h);
    }
  };

  // Starts partway in, so the scene is already under way
  const START = 40;
  let last = -1e9, clock = START, running = false;
  const loop = (now) => {
    if (still.matches) { running = false; return; }
    requestAnimationFrame(loop);
    const gone = now - last;
    if (gone < 1000 / FRAMES - 4) return;
    // After a pause (another tab), carry on from the same spot
    clock += min(gone, 200) / 1000;
    last = now;
    paint(clock);
  };
  const go = () => { paint(clock); if (!running && !still.matches) { running = true; requestAnimationFrame(loop); } };

  fit();
  go();
  let waiting;
  addEventListener("resize", () => { clearTimeout(waiting); waiting = setTimeout(() => { fit(); paint(clock); }, 120); });
  still.addEventListener("change", go);
  new MutationObserver(() => { ink(); paint(clock); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();
