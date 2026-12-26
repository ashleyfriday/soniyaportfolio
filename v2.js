/*
  VERSION 2: an anonymous user asks, and the feeling answers as Soniya.
  Questions and answers come from content.js. Only the names live here.
*/
(function () {
  const ASKER = "u/anonymous";
  const PERSONAS = {
    empathy: "u/EmpatheticSoniya",
    stuck: "u/StuckSoniya",
    doubt: "u/DoubtfulSoniya",
    joy: "u/JoyfulSoniya",
    regret: "u/WiserSoniya"
  };

  const askerAvatar = `<svg class="asker-avatar" viewBox="0 0 32 32" aria-hidden="true"><circle class="bg" cx="16" cy="16" r="16"/><circle class="fg" cx="16" cy="12.5" r="5"/><path class="fg" d="M6.5 26a9.5 8 0 0 1 19 0 16 16 0 0 1-19 0z"/></svg>`;

  window.COMMENT_VIEW = (c, { voteMarkup, ICONS, data, T }) => {
    const id = c.feeling;
    const name = data.personas?.[id] || PERSONAS[id] || data.author;
    return `
    <article class="comment" id="${id}" data-tone="${c.tone}" tabindex="-1" aria-labelledby="q-${id}">
      <div class="asker">${askerAvatar}</div>
      <div class="ask"><p class="asker-name">${data.asker || ASKER}</p><h3 id="q-${id}">${c.question}</h3></div>
      <div class="avatar">${window.drawCharacter(id)}<span class="is-me" aria-hidden="true">${data.authorInitial}</span></div>
      <div class="say">
        <p class="byline"><strong>${name}</strong><span class="op">OP</span><span class="meta">${c.when}</span></p>
        <div class="answer" id="a-${id}">
          <div class="answer-text">${c.answer.map((t) => `<p>${t}</p>`).join(" ")}</div>
          <button type="button" class="more" data-toggle aria-expanded="false" aria-controls="a-${id}"><span class="dots" aria-hidden="true">… </span><span class="more-label">${T("more")}</span></button>
        </div>
      </div>
      <button type="button" class="toggle" data-toggle aria-expanded="false" aria-controls="a-${id}" aria-label="${T("fullAnswer", { x: name })}">${ICONS.toggle}</button>
      <div class="actions">
        ${voteMarkup(id, T("answerOf", { x: name }))}
        <button type="button" class="pill" data-share="${id}">${ICONS.share}<span>${T("share")}</span></button>
      </div>
    </article>`;
  };
})();
