const app = document.querySelector("#app");
const KEY = "small-lessons-done";
let done = load();

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { return new Set(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* private mode: progress lasts until the page closes */ }
}
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
const lessonKey = (course, i) => `${course.id}/${i}`;
const doneIn = course => course.lessons.filter((_, i) => done.has(lessonKey(course, i))).length;

function showTotal() {
  const all = COURSES.reduce((n, c) => n + c.lessons.length, 0);
  const finished = COURSES.reduce((n, c) => n + doneIn(c), 0);
  document.querySelector("#total").textContent = `${finished} of ${all} lessons done`;
}

function home() {
  const cards = COURSES.map(c => {
    const steps = el("div", { className: "steps" }, ...c.lessons.map((_, i) => el("i", { className: done.has(lessonKey(c, i)) ? "done" : "" })));
    const next = c.lessons.findIndex((_, i) => !done.has(lessonKey(c, i)));
    const card = el("button", { className: "course", onclick: () => { location.hash = lessonKey(c, Math.max(next, 0)); } },
      el("b", { textContent: c.title }), el("span", { textContent: c.about }), steps,
      el("small", { textContent: `${doneIn(c)} of ${c.lessons.length} lessons done` }));
    card.style.setProperty("--c", c.color);
    return card;
  });
  app.replaceChildren(el("h1", { textContent: "Learn one small thing" }),
    el("p", { className: "intro", textContent: "Each lesson takes about two minutes and ends with one question. Your progress is saved in this browser." }),
    el("div", { className: "courses" }, ...cards));
}

function lesson(course, i) {
  const l = course.lessons[i];
  const list = el("nav", { className: "list", ariaLabel: "Lessons" },
    el("button", { className: "back", textContent: "← All courses", onclick: () => { location.hash = ""; } }),
    ...course.lessons.map((x, n) => {
      const b = el("button", { textContent: `${done.has(lessonKey(course, n)) ? "✓ " : ""}${x.title}`, onclick: () => { location.hash = lessonKey(course, n); } });
      if (n === i) b.setAttribute("aria-current", "page");
      return b;
    }));

  const said = el("p", { className: "said", role: "status" });
  const last = i === course.lessons.length - 1;
  const next = el("button", { className: "next", hidden: true, textContent: last ? "Finish the course" : "Next lesson",
    onclick: () => { location.hash = last ? "" : lessonKey(course, i + 1); } });
  const answers = l.answers.map((text, n) => el("button", { className: "answer", textContent: text, onclick: e => {
    answers.forEach(a => a.classList.remove("wrong"));
    if (n !== l.right) { e.target.classList.add("wrong"); said.textContent = "Not quite. Try another one."; return; }
    answers.forEach(a => { a.disabled = true; });
    e.target.classList.add("right");
    said.textContent = "That's right.";
    next.hidden = false;
    done.add(lessonKey(course, i));
    save(); showTotal();
  } }));

  const page = el("article", { className: "page" }, el("h1", { textContent: l.title }),
    ...l.text.map(t => el("p", { textContent: t })), el("pre", { textContent: l.code }),
    el("fieldset", {}, el("legend", { textContent: l.ask }), ...answers), said, next);
  const box = el("div", { className: "lesson" }, list, page);
  box.style.setProperty("--c", course.color);
  app.replaceChildren(box);
}

function route() {
  const [id, n] = location.hash.slice(1).split("/");
  const course = COURSES.find(c => c.id === id);
  if (course?.lessons[n]) lesson(course, Number(n)); else home();
  showTotal();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();
