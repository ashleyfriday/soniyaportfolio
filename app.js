(function () {
  const data = window.CASE_STUDY;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Interface words. A translated page can replace them through window.UI_TEXT (see content.ja.js)
  const TEXT = Object.assign({
    voteOn: "Vote on {x}", upvote: "Upvote", downvote: "Downvote", comments: " comments",
    share: "Share", copied: "Link copied", copyFail: "Couldn’t copy",
    copyFailLong: "Couldn’t copy the link. Copy it from the address bar instead.",
    more: "Read more", less: "Read less", fullAnswer: "Full answer from {x}",
    gallery: "Project images", galleryScroll: "Project images, scroll sideways",
    prev: "Previous image", next: "Next image", counter: "{n} of {total}",
    play: "Play animation", pause: "Pause animation",
    thisPost: "this case study", answerOf: "{x}’s answer"
  }, window.UI_TEXT);
  const T = (key, vars = {}) => TEXT[key].replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  const feelingName = (key) => data.feelings?.[key] || window.CHARACTERS[key].name;
  const say = (text) => { $("#status").textContent = text; };

  /* ---------- Icons: one 20px grid, one stroke ---------- */
  const icon = (d) => `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICONS = {
    up: icon("M10 2.8 3.2 10h3.6v6.8h6.4V10h3.6z"),
    down: icon("M10 17.2 3.2 10h3.6V3.2h6.4V10h3.6z"),
    comment: icon("M10 3a7 7 0 1 1-3.3 13.2L3 17l.9-3.5A7 7 0 0 1 10 3z"),
    share: icon("M11.5 4 17 9.3l-5.5 5.2v-3.2C7.5 11.3 5 12.5 3 16c.3-5 3.2-8.5 8.5-8.9z"),
    play: icon("M7 4.5v11l8.5-5.5z"),
    pause: icon("M7.2 4.8v10.4M12.8 4.8v10.4"),
    prev: icon("M12 4.5 6.5 10l5.5 5.5"),
    next: icon("M8 4.5 13.5 10 8 15.5"),
    toggle: `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.2"/><path d="M6.8 10h6.4"/><path class="plus-bar" d="M10 6.8v6.4"/></svg>`
  };

  /* ---------- Votes: start at 1, like any new post; remembered on this device ---------- */
  const VOTES_KEY = data.id ? `case-votes-${data.id}` : "case-votes";
  const votes = (() => {
    try { return JSON.parse(localStorage.getItem(VOTES_KEY)) || {}; } catch { return {}; }
  })();
  const voteMarkup = (id, label) => `
    <div class="vote" data-vote="${id}" role="group" aria-label="${T("voteOn", { x: label })}">
      <button type="button" data-dir="1" aria-label="${T("upvote")}">${ICONS.up}</button>
      <span class="count"></span>
      <button type="button" data-dir="-1" aria-label="${T("downvote")}">${ICONS.down}</button>
    </div>`;
  const paintVote = (el) => {
    const v = votes[el.dataset.vote] || 0;
    el.dataset.state = v;
    $(".count", el).textContent = 1 + v;
    $$("button", el).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.dir === v)));
  };

  const authorAvatar = `<span class="author-avatar" aria-hidden="true">${data.authorInitial}</span>`;

  /* ---------- Post ---------- */
  const block = (b) => `
    <h2>${b.heading}</h2>
    ${(b.text || []).map((p) => `<p>${p}</p>`).join("")}
    ${b.list ? `<ul>${b.list.map((li) => `<li>${li}</li>`).join("")}</ul>` : ""}`;

  const slideMarkup = (im, i) => im.video
    ? `<video src="${im.video}" poster="${im.src}" aria-label="${im.alt}" width="1464" height="976" muted loop playsinline preload="metadata"></video>`
    : `<img src="${im.src}" alt="${im.alt}" width="1440" height="960" ${i ? 'loading="lazy"' : ""}>`;

  $("#post").innerHTML = `
    <header class="post-head">
      ${authorAvatar}
      <div>
        <p class="byline"><strong>${data.community}</strong><span class="meta">${data.posted}</span></p>
        <p class="meta">${data.author}</p>
      </div>
    </header>
    <h1>${data.title.replace(/\w+-\w+/g, '<span class="nowrap">$&</span>')}</h1>
    <span class="flair">${data.flair}</span>
    <p class="summary">${data.summary}</p>

    <section class="gallery" aria-roledescription="carousel" aria-label="${T("gallery")}">
      <div class="frame">
        <div class="track" tabindex="0" aria-label="${T("galleryScroll")}">
          ${data.images.map(slideMarkup).join("")}
        </div>
        <button type="button" class="arrow play" hidden></button>
        <button type="button" class="arrow prev" aria-label="${T("prev")}">${ICONS.prev}</button>
        <button type="button" class="arrow next" aria-label="${T("next")}">${ICONS.next}</button>
      </div>
      <p class="caption"><span id="caption"></span><span id="counter"></span></p>
    </section>

    <dl class="facts">${data.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <div class="body">${data.body.map(block).join("")}</div>

    <div class="actions">
      ${voteMarkup("post", T("thisPost"))}
      <a class="pill" href="#comments">${ICONS.comment}<span>${data.comments.length}<span class="sr-only">${T("comments")}</span></span></a>
      <button type="button" class="pill" data-share="post">${ICONS.share}<span>${T("share")}</span></button>
    </div>`;

  /* ---------- Gallery ---------- */
  const track = $(".track");
  let slide = 0;
  const paintSlide = () => {
    slide = Math.round(track.scrollLeft / track.clientWidth) || 0;
    $("#caption").textContent = data.images[slide].caption;
    $("#counter").textContent = T("counter", { n: slide + 1, total: data.images.length });
    $(".arrow.prev").disabled = slide === 0;
    $(".arrow.next").disabled = slide === data.images.length - 1;
  };
  const go = (i) => track.scrollTo({ left: i * track.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
  $(".arrow.prev").onclick = () => go(slide - 1);
  $(".arrow.next").onclick = () => go(slide + 1);
  track.addEventListener("scroll", () => requestAnimationFrame(paintSlide), { passive: true });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(slide + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(slide - 1); }
  });
  paintSlide();

  /* ---------- Animated slides: each plays while on screen, unless paused or reduced motion is on ---------- */
  const videos = [...document.querySelectorAll(".track video")];
  if (videos.length) {
    const btn = $(".arrow.play");
    const onScreen = new Set();
    let wanted = !calm.matches;
    const sync = () => {
      videos.forEach((video) => {
        if (wanted && onScreen.has(video)) video.play().catch((e) => { if (e.name === "NotAllowedError") { wanted = false; sync(); } });
        else video.pause();
      });
      btn.innerHTML = wanted ? ICONS.pause : ICONS.play;
      btn.setAttribute("aria-label", T(wanted ? "pause" : "play"));
      btn.hidden = !data.images[slide].video;
    };
    btn.onclick = () => { wanted = !wanted; sync(); };
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      sync();
    }, { threshold: 0.4 });
    videos.forEach((video) => { video.muted = true; seen.observe(video); });
    track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    sync();
  }

  /* ---------- Comments ---------- */
  const commentMarkup = (c) => {
    const who = feelingName(c.feeling);
    return `
    <article class="comment" id="${c.feeling}" data-tone="${c.tone}" tabindex="-1" aria-labelledby="q-${c.feeling}">
      <div class="avatar">${window.drawCharacter(c.feeling)}</div>
      <div class="ask">
        <p class="byline"><strong>${who}</strong><span class="meta">${c.when}</span></p>
        <h3 id="q-${c.feeling}">${c.question}</h3>
      </div>
      <button type="button" class="toggle" data-toggle aria-expanded="false" aria-controls="a-${c.feeling}" aria-label="${T("fullAnswer", { x: who })}">${ICONS.toggle}</button>
      <div class="actions">
        ${voteMarkup(c.feeling, `${who}’s question`)}
        <button type="button" class="pill" data-share="${c.feeling}">${ICONS.share}<span>${T("share")}</span></button>
      </div>
      <div class="reply">
        ${authorAvatar}
        <div class="reply-main">
          <p class="byline"><strong>${data.author}</strong><span class="op">OP</span></p>
          <div class="answer" id="a-${c.feeling}">
            <div class="answer-text">${c.answer.map((p) => `<p>${p}</p>`).join(" ")}</div>
            <button type="button" class="more" data-toggle aria-expanded="false" aria-controls="a-${c.feeling}"><span class="dots" aria-hidden="true">… </span><span class="more-label">${T("more")}</span></button>
          </div>
        </div>
      </div>
    </article>`;
  };
  const list = $("#list");

  // An answer that already fits in the two-line preview needs no plus or "Read more"
  const checkFit = () => $$(".comment:not(.open)").forEach((c) => {
    const text = $(".answer-text", c);
    c.classList.toggle("fits", text.scrollHeight <= text.clientHeight + 4);
  });
  // v2.js can supply its own comment layout through window.COMMENT_VIEW
  const renderList = () => {
    const view = window.COMMENT_VIEW || commentMarkup;
    list.innerHTML = data.comments.map((c) => view(c, { voteMarkup, ICONS, data, T })).join("");
    $$(".vote", list).forEach(paintVote);
    checkFit();
  };
  renderList();
  new ResizeObserver(checkFit).observe(list);
  document.fonts.ready.then(checkFit);

  $("#cast").style.setProperty("--cast", data.comments.length);
  $("#cast").style.setProperty("--cast-half", data.comments.length > 5 ? Math.ceil(data.comments.length / 2) : data.comments.length);
  $("#cast").innerHTML = data.comments.map((c) => `
    <a href="#${c.feeling}" data-jump="${c.feeling}">${window.drawCharacter(c.feeling)}<span>${feelingName(c.feeling)}</span></a>`).join("");

  const react = (comment) => {
    const ch = $(".avatar .character", comment);
    ch.classList.remove("react");
    void ch.getBoundingClientRect();
    ch.classList.add("react");
  };

  const setOpen = (comment, open, animate = true) => {
    if (comment.classList.contains("open") === open) return;
    const text = $(".answer-text", comment);
    const before = text.offsetHeight;
    comment.classList.toggle("open", open);
    const after = text.offsetHeight;
    $$("[data-toggle]", comment).forEach((b) => b.setAttribute("aria-expanded", String(open)));
    $(".more-label", comment).textContent = T(open ? "less" : "more");
    if (animate && !calm.matches) {
      text.animate([{ height: `${before}px` }, { height: `${after}px` }],
        { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
    }
    if (open) react(comment);
  };

  const jump = (id) => {
    const comment = data.comments.some((c) => c.feeling === id) && document.getElementById(id);
    if (!comment) return;
    setOpen(comment, true, false);
    comment.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
    comment.focus({ preventScroll: true });
  };

  /* ---------- Sharing ---------- */
  const share = async (button) => {
    const url = location.href.split("#")[0] + (button.dataset.share === "post" ? "" : `#${button.dataset.share}`);
    const label = $("span", button);
    try {
      await navigator.clipboard.writeText(url);
      label.textContent = T("copied");
      say(T("copied"));
    } catch {
      label.textContent = T("copyFail");
      say(T("copyFailLong"));
    }
    setTimeout(() => { label.textContent = T("share"); }, 1800);
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle], [data-dir], [data-share], [data-jump]");
    if (!t) return;
    if (t.matches("[data-toggle]")) {
      const comment = t.closest(".comment");
      setOpen(comment, !comment.classList.contains("open"));
    } else if (t.matches("[data-dir]")) {
      const el = t.closest(".vote");
      const dir = +t.dataset.dir;
      votes[el.dataset.vote] = votes[el.dataset.vote] === dir ? 0 : dir;
      try { localStorage.setItem(VOTES_KEY, JSON.stringify(votes)); } catch {}
      paintVote(el);
    } else if (t.matches("[data-share]")) {
      share(t);
    } else {
      e.preventDefault();
      history.replaceState(null, "", `#${t.dataset.jump}`);
      jump(t.dataset.jump);
    }
  });

  $("#sort").addEventListener("change", (e) => {
    const tone = e.target.value;
    const rank = (c) => (tone === "order" ? 0 : c.tone === tone ? 0 : 1);
    [...data.comments].sort((a, b) => rank(a) - rank(b))
      .forEach((c) => list.append(document.getElementById(c.feeling)));
  });

  $$(".vote").forEach(paintVote);
  document.title = data.title;
  if (location.hash) jump(location.hash.slice(1));
  addEventListener("hashchange", () => jump(location.hash.slice(1)));
})();
