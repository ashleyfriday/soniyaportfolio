/*
  The cast. Each feeling is an original character drawn on a 64 x 64 grid.
  tint = the circle behind it, art = the character itself.
  The way each one moves is in styles.css, under "Character reactions".
*/
(function () {
  const INK = "#1c1b22";
  const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
  const white = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  const line = (d, w = 2.4, c = INK) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  window.CHARACTERS = {
    // One enormous eye and an antenna that leans in
    curious: {
      name: "Curious",
      tint: "#c9efec",
      art:
        line("M34 16C34 8 40 5 45 8", 3, "#0b8f88") +
        `<circle cx="46" cy="9" r="4" fill="#ffb224"/>
         <path d="M12 58V36a20 20 0 0 1 40 0v22z" fill="#16aca3"/>` +
        white(32, 34, 13) + eye(35, 33, 6.5) + white(37.5, 30.5, 2) +
        line("M28 52q4 3 8 0")
    },
    // Two soft lobes, holding its own hands
    empathy: {
      name: "Empathy",
      tint: "#ffdbe6",
      art:
        `<path d="M32 18C27 7 8 9 9 27c1 14 9 22 9 31h28c0-9 8-17 9-31C56 9 37 7 32 18z" fill="#f0709a"/>` +
        eye(24, 31, 3) + eye(40, 31, 3) + white(25, 30, 1) + white(41, 30, 1) +
        `<ellipse cx="18.5" cy="37" rx="3.5" ry="2.2" fill="#d14878"/><ellipse cx="45.5" cy="37" rx="3.5" ry="2.2" fill="#d14878"/>` +
        line("M28 37q4 4 8 0") + line("M22 47q5 6 10 3q5 3 10-3", 3, "#b93466")
    },
    // A cube that does not fit
    stuck: {
      name: "Stuck",
      tint: "#e3dcfb",
      art:
        `<g transform="rotate(-9 32 36)"><rect x="12" y="17" width="40" height="40" rx="6" fill="#8566e0"/>
         <path d="M12 23a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v3H12z" fill="#a78ff0"/>` +
        line("M20 33h7M37 33h7", 3) + eye(24, 38, 2.4) + eye(40, 38, 2.4) + line("M26 48h12") +
        `</g>`
    },
    // All hair, no eyelids
    panic: {
      name: "Panic",
      tint: "#ffe3c7",
      art:
        `<path d="M13 58V34L6 27l9-2-3-11 10 6 3-12 7 9 7-9 3 12 10-6-3 11 9 2-7 7v24z" fill="#f98a1d"/>` +
        white(23, 33, 7) + white(41, 33, 7) + eye(23, 33, 1.8) + eye(41, 33, 1.8) +
        `<ellipse cx="32" cy="48" rx="5" ry="6" fill="${INK}"/>`
    },
    // A small thundercloud with the brows to match
    angry: {
      name: "Fed up",
      tint: "#ffd5cf",
      art:
        `<path d="M15 56a10 10 0 0 1-5-19 11 11 0 0 1 10-15 13 13 0 0 1 24 0 11 11 0 0 1 10 15 10 10 0 0 1-5 19z" fill="#d93a35"/>` +
        line("M18 29l10 5M46 29l-10 5", 3.4) + eye(25, 37) + eye(39, 37) +
        line("M25 48l3.5-3 3.5 3 3.5-3 3.5 3")
    },
    // Chin up, headband on
    brave: {
      name: "Brave",
      tint: "#d3e4ff",
      art:
        `<path d="M32 8c8 5 14 6 20 6v20c0 12-8 20-20 26C20 54 12 46 12 34V14c6 0 12-1 20-6z" fill="#2f74e0"/>
         <path d="M12 20h40v7H12z" fill="#ffc531"/><path d="M52 21l9-4-3 6 4 4-10-1z" fill="#ffc531"/>` +
        eye(25, 34) + eye(39, 34) + line("M26 44q7 4 13-2")
    },
    // Leaning away, one brow up
    doubt: {
      name: "Doubt",
      tint: "#e4ebc9",
      art:
        `<path d="M22 14c6-7 17-4 18 6 1 9 13 16 13 28 0 5-2 8-3 10H13c-3-6-3-15 2-22 4-6 2-16 7-22z" fill="#8fa52f"/>` +
        white(25, 28, 5) + white(37, 28, 5) + eye(27, 28, 2.2) + eye(39, 28, 2.2) +
        line("M20 21l8 1M34 19q4-4 8-1", 2.6) + line("M25 43q3-3 6 0t6 0")
    },
    // Petals out
    joy: {
      name: "Joy",
      tint: "#fff0b8",
      art:
        `<g fill="#ffb400">` +
        Array.from({ length: 9 }, (_, i) => `<ellipse cx="32" cy="14" rx="7.5" ry="10" transform="rotate(${i * 40} 32 34)"/>`).join("") +
        `</g><circle cx="32" cy="34" r="16.5" fill="#ffd84d"/>` +
        line("M22.5 32q3-4 6 0M35.5 32q3-4 6 0", 2.6) +
        `<path d="M24.5 38h15a7.5 7.5 0 0 1-15 0z" fill="${INK}"/>`
    },
    // A rosette that awarded itself
    proud: {
      name: "Proud",
      tint: "#cdf0da",
      art:
        `<path d="M20 40l-6 20 9-3 6 5 3-16zM44 40l6 20-9-3-6 5-3-16z" fill="#0f7a48"/>
         <path d="M32 6l6 4 7-1 3 7 6 4-1 7 3 6-6 5-1 7-7 1-5 5-6-3-6 3-5-5-7-1-1-7-6-5 3-6-1-7 6-4 3-7 7 1z" fill="#23a866"/>` +
        line("M22 28q3-3 6 0M36 28q3-3 6 0", 2.6) + line("M25 36q7 6 14 0")
    },
    // A drop, looking back over its shoulder
    regret: {
      name: "Hindsight",
      tint: "#d8e3ea",
      art:
        `<path d="M36 5c2 13 17 21 17 37a21 18 0 0 1-42 0C11 26 32 20 36 5z" fill="#5f86a0"/>` +
        white(23, 37, 5) + white(37, 37, 5) + eye(20.8, 38, 2.4) + eye(34.8, 38, 2.4) +
        line("M18 30l7-2M42 30l-7-2") + line("M25 50q4-3 8 0")
    }
  };

  window.drawCharacter = (key) => {
    const c = window.CHARACTERS[key];
    return `<svg class="character" data-feeling="${key}" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="${c.tint}"/>
      <g class="character-body">${c.art}</g></svg>`;
  };
})();
