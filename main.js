/*
  MAIN PAGE (index.html): a question, and the feeling answers as Soniya.
  The Japanese page has its own copy of this in v2.js.
  Questions and answers come from content.js. Only the names live here.
*/
(function () {
  // One or two words each. Shown beside the reply and under the face at the top
  const FEELINGS = {
    empathy: "Aww",
    stuck: "Huh?",
    doubt: "Hmm",
    joy: "Woohoo!",
    regret: "Phew",
    curious: "Ooh?",
    panic: "Eek!",
    angry: "Ugh",
    brave: "Here goes",
    proud: "Yess!"
  };
  // Set here, not in content.js, so version 1 keeps its own labels
  window.CASE_STUDY.feelings = FEELINGS;

  // Pictures inside a reply.
  // For the before and after: add { label: "Before, 2D", src: "images/…", alt: "…" } first, and rename the other to "After, 3D"
  // A project page can bring its own through replyImages in its content file
  const REPLY_IMAGES = window.CASE_STUDY.replyImages || (window.CASE_STUDY.id ? {} : {
    doubt: [
      { label: "The 3D version", src: "images/reply-3d-after.jpg?v=2", alt: "MOBiUS story screen with a 3D character jumping among coins, shown on an iPhone" }
    ]
  });
  const pictures = (id) => !REPLY_IMAGES[id] ? "" : `
          <div class="shots">${REPLY_IMAGES[id].map((im) => `
            <figure><img src="${im.src}" alt="${im.alt}" width="720" height="900" loading="lazy"><figcaption>${im.label}</figcaption></figure>`).join("")}
          </div>`;

  const askerAvatar = `<svg class="asker-avatar" viewBox="0 0 32 32" aria-hidden="true"><circle class="bg" cx="16" cy="16" r="16"/><circle class="fg" cx="16" cy="12.5" r="5"/><path class="fg" d="M6.5 26a9.5 8 0 0 1 19 0 16 16 0 0 1-19 0z"/></svg>`;

  window.COMMENT_VIEW = (c, { voteMarkup, ICONS, data, T }) => {
    const id = c.feeling;
    const name = FEELINGS[id];
    return `
    <article class="comment" id="${id}" data-tone="${c.tone}" tabindex="-1" aria-labelledby="q-${id}">
      <div class="asker">${askerAvatar}</div>
      <div class="ask"><h3 id="q-${id}">${c.question}</h3></div>
      <div class="avatar">${window.drawCharacter(id)}<span class="is-me" aria-hidden="true">${data.authorInitial}</span></div>
      <div class="say">
        <p class="byline"><strong>${name}</strong><span class="op">OP</span></p>
        <div class="answer" id="a-${id}">
          <div class="answer-text">${c.answer.map((t) => `<p>${t}</p>`).join(" ")}${pictures(id)}</div>
          <button type="button" class="more" data-toggle aria-expanded="false" aria-controls="a-${id}"><span class="dots" aria-hidden="true">… </span><span class="more-label">${T("more")}</span></button>
        </div>
      </div>
      <button type="button" class="toggle" data-toggle aria-expanded="false" aria-controls="a-${id}" aria-label="${T("fullAnswer", { x: name })}">${ICONS.toggle}</button>
      <div class="actions">
        ${voteMarkup(id, T("answerOf", { x: name }))}
      </div>
    </article>`;
  };
})();
