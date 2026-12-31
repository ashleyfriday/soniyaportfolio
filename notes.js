/*
  NOTES WINDOW (index.html): a folder of files with a preview beside it, and a page for reading one.
  One click shows a file's preview. Opening it takes a double click, Enter, the forward arrow, or the preview's title.
  The files themselves are in content/notes.js.
*/
(function () {
  const win = document.querySelector("#notes-window");
  const $ = (s) => win.querySelector(s);
  const back = $("[data-step=back]"), forward = $("[data-step=forward]"), path = $(".path");
  const folder = $(".folder"), files = $(".files"), preview = $(".preview"), reader = $(".reader");
  const left = $(".status-left"), right = $(".status-right");
  const notes = window.NOTES;
  let at = 0, reading = false;

  const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text || "" });
  const meta = (n) => make("p", "note-meta", `${n.kind} • ${n.year}`);
  const words = (n) => n.text.join(" ").split(/\s+/).filter(Boolean).length;
  // Narrow windows have no room for the preview, so there a tap opens the file
  const noPreview = () => getComputedStyle(preview).display === "none";

  notes.forEach((n, i) => {
    const li = document.createElement("li"), b = make("button", "file");
    b.type = "button";
    b.innerHTML = '<img src="images/desktop/notes-large.svg" alt="">';
    b.append(make("span", "", n.file));
    b.addEventListener("click", (e) => { choose(i); if (noPreview() || !e.detail) open(); });
    b.addEventListener("dblclick", open);
    b.addEventListener("focus", () => choose(i));
    li.append(b);
    files.append(li);
  });

  function choose(i) {
    at = i;
    const n = notes[i];
    [...files.querySelectorAll(".file")].forEach((b, k) => b.setAttribute("aria-current", k === i));
    const title = make("h3", "note-title"), link = make("button", "", n.title);
    link.type = "button";
    link.addEventListener("click", open);
    title.append(link);
    preview.replaceChildren(meta(n), title, ...n.text.map((t) => make("p", "", t)));
    preview.scrollTop = 0;
  }
  const paint = () => {
    const n = notes[at];
    folder.hidden = reading;
    reader.hidden = !reading;
    back.disabled = !reading;
    forward.disabled = reading;
    path.textContent = reading ? `//notes/${n.file}` : "//notes";
    left.textContent = reading ? "" : `${notes.length} ${notes.length === 1 ? "item" : "items"}`;
    right.textContent = reading ? `${words(n)} words` : "Preview";
    right.classList.toggle("is-preview", !reading);
  };
  function open() {
    if (reading) return;
    const n = notes[at];
    reading = true;
    reader.replaceChildren(meta(n), make("h3", "note-title", n.title), ...n.text.map((t) => make("p", "", t)));
    paint();
    reader.scrollTop = 0;
    reader.focus({ preventScroll: true });
  }
  const leave = (refocus) => {
    reading = false;
    paint();
    if (refocus) files.querySelectorAll(".file")[at].focus({ preventScroll: true });
  };
  back.addEventListener("click", () => leave(true));
  forward.addEventListener("click", open);
  // Closing the window puts it back to the folder
  win.addEventListener("close", () => { choose(0); leave(false); });

  choose(0);
  paint();
})();
