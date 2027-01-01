const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const X = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';

/* ---------- Spot the phish ---------- */
const FLAGS = {
  domain: "Mismatched domain. Harbor Pine's real address ends in harborpine.example, not harborpine-login.",
  urgent: "False urgency. A countdown is there to make you act before you think.",
  grammar: "Spelling and grammar. Awkward wording is a classic sign something is off.",
  link: "Suspicious link. Never enter a password from an email. Go to the main website yourself."
};
const game = $(".game"), feedback = $(".feedback"), hint = $(".hint"), found = new Set();

function updateGame() {
  const n = found.size;
  $$(".pips i").forEach((p, i) => p.classList.toggle("on", i < n));
  $(".count").textContent = `${n} of 4 found`;
  game.dataset.mood = n === 4 ? "caught" : n >= 2 ? "nervous" : "happy";
  hint.textContent = n === 4 ? "Play again" : "Give me a hint";
}
$("#mail").addEventListener("click", e => {
  const b = e.target.closest("[data-flag]");
  if (!b) { if (found.size < 4) feedback.textContent = "That part's fine. Keep looking."; return; }
  const isNew = !found.has(b.dataset.flag);
  found.add(b.dataset.flag);
  b.classList.add("found");
  feedback.textContent = FLAGS[b.dataset.flag];
  updateGame();
  if (isNew && found.size === 4) {
    feedback.innerHTML += ' <b>You caught it!</b> <a href="#project-phishing-emails">See the full lesson</a>';
  }
});
hint.addEventListener("click", () => {
  if (found.size === 4) {
    found.clear();
    $$("#mail .found").forEach(b => b.classList.remove("found"));
    feedback.textContent = "Something smells fishy.";
    return updateGame();
  }
  const next = $$("#mail [data-flag]").find(b => !found.has(b.dataset.flag));
  const clue = { domain: "Look closely at who sent it.", urgent: "How does the subject line make you feel?", grammar: "Read the message out loud.", link: "What is it asking you to do?" };
  feedback.textContent = clue[next.dataset.flag];
  next.classList.remove("nudge"); void next.offsetWidth; next.classList.add("nudge");
});
/* The fish watches the pointer */
if (!calm) addEventListener("pointermove", e => {
  const r = $(".fish").getBoundingClientRect();
  if (r.bottom < 0) return;
  const dx = e.clientX - (r.left + r.width * .47), dy = e.clientY - (r.top + r.height * .45), d = Math.hypot(dx, dy) || 1;
  const m = Math.min(11, d / 12);
  $(".pupils").setAttribute("transform", `translate(${dx / d * m} ${dy / d * m})`);
}, { passive: true });

/* ---------- Filters ---------- */
function filterGroup(el, apply) {
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", el).forEach(x => x.setAttribute("aria-pressed", x === b));
    const go = () => apply(b.dataset.filter);
    document.startViewTransition && !calm ? document.startViewTransition(go) : go();
  });
}

/* ---------- Work ---------- */
const grid = $("#projects");
grid.innerHTML = PROJECTS.map(p => `
  <a class="project ${p.size}" id="project-card-${p.id}" data-type="${p.type}" href="#project-${p.id}">
    <div class="cover"><img src="${p.cover}" alt="${esc(p.coverAlt)}" loading="lazy"></div>
    <h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>
  </a>`).join("");
filterGroup($("#work-filter"), f => {
  grid.classList.toggle("filtered", f !== "all");
  $$(".project", grid).forEach(c => c.hidden = f !== "all" && c.dataset.type !== f);
});

/* ---------- Case studies ---------- */
const sheet = $("#case");
const newTab = (url, label) => `<a class="text-link" href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
const list = items => `<ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;

function panelHTML(s) {
  let h = "";
  if (s.text) h += `<p>${esc(s.text)}</p>`;
  if (s.list) h += list(s.list);
  if (s.groups) h += s.groups.map(g => `<h3>${esc(g.title)}</h3>${list(g.list)}`).join("");
  if (s.link) h += newTab(s.link.url, s.link.label);
  if (s.image) h += `<button class="zoom" type="button" data-zoom="${s.image}" data-caption="${esc(s.name)}"><img src="${s.image}" alt="${esc(s.alt || s.name)}"></button>`;
  if (s.doc) h += `<iframe class="doc" title="${esc(s.name)}" src="https://docs.google.com/document/d/${s.doc}/preview"></iframe>` + newTab(`https://docs.google.com/document/d/${s.doc}/preview`, "Open the document in a new tab");
  if (s.slides) h += `<iframe class="doc slides" title="${esc(s.name)}" src="https://docs.google.com/presentation/d/${s.slides}/embed" allowfullscreen></iframe>` + newTab(`https://docs.google.com/presentation/d/${s.slides}/present`, "Open the slides in a new tab");
  return h;
}

function openCase(p) {
  const url = p.lesson || (p.video && `https://www.youtube.com/watch?v=${p.video}`);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  sheet.innerHTML = `
    <div class="sheet-bar"><button class="close" type="button" aria-label="Close case study">${X}</button></div>
    <div class="sheet-in">
      <h2 id="case-title">${esc(p.title)}</h2>
      <p class="intro">${esc(p.intro)}</p>
      ${url ? `<div class="player"><img src="${p.cover}" alt="">
        <button class="play" type="button"><span><svg viewBox="0 0 18 20" aria-hidden="true"><path d="M2 1.5v17L17 10z"/></svg>${p.video ? "Watch the video" : "Play the lesson"}</span></button></div>
        ${newTab(url, p.video ? "Watch on YouTube" : "Open the lesson in a new tab")}` : ""}
      ${p.facts ? `<dl class="facts">${Object.entries(p.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      ${p.gallery ? `<div class="aids">${p.gallery.map(g => `<div><button class="zoom" type="button" data-zoom="${g.src}" data-caption="${esc(g.title)}"><img src="${g.src}" alt="${esc(g.title)}"></button><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></div>`).join("")}</div>` : ""}
      ${p.steps.length ? `<div class="tabs" role="tablist" aria-label="How I built it">${p.steps.map((s, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="panel" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(s.name)}</button>`).join("")}</div>
        <div class="panel" id="panel" role="tabpanel" tabindex="0" aria-labelledby="tab-0">${panelHTML(p.steps[0])}</div>` : ""}
      <div class="sheet-foot">
        ${p.related ? `<a class="btn btn-main" href="#project-${p.related.id}">${esc(p.related.label)}</a>` : ""}
        <a class="btn" href="#project-${next.id}">Next: ${esc(next.title)}</a>
      </div>
    </div>`;
  const tabs = $$("[role=tab]", sheet);
  const pick = i => {
    tabs.forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; });
    $("#panel").innerHTML = panelHTML(p.steps[i]);
    $("#panel").setAttribute("aria-labelledby", `tab-${i}`);
  };
  tabs.forEach((t, i) => {
    t.onclick = () => pick(i);
    t.onkeydown = e => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const n = (to + tabs.length) % tabs.length; pick(n); tabs[n].focus();
    };
  });
  const play = $(".play", sheet);
  if (play) play.onclick = () => {
    const src = p.video ? `https://www.youtube-nocookie.com/embed/${p.video}?autoplay=1` : p.lesson;
    $(".player", sheet).innerHTML = `<iframe src="${src}" title="${esc(p.title)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    $(".player iframe", sheet).focus();
  };
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  $(".close", sheet).focus({ focusVisible: false });
}

/* Every case study has its own link, e.g. yoursite/#project-phishing-emails */
function route() {
  const p = PROJECTS.find(p => location.hash === `#project-${p.id}`);
  if (p) openCase(p); else if (sheet.open) sheet.close();
}
addEventListener("hashchange", route);
sheet.addEventListener("close", () => {
  sheet.innerHTML = ""; // stops any video or lesson audio
  if (location.hash.startsWith("#project-")) history.replaceState(null, "", location.pathname + location.search);
});

/* ---------- Enlarged images ---------- */
const box = $("#lightbox");
function zoom(src, caption, alt) {
  box.innerHTML = `<img src="${src}" alt="${esc(alt || caption)}"><div class="lightbox-bar"><p>${esc(caption)}</p><button class="close" type="button" aria-label="Close image">${X}</button></div>`;
  box.showModal();
}
document.addEventListener("click", e => {
  const z = e.target.closest("[data-zoom]");
  if (z) return zoom(z.dataset.zoom, z.dataset.caption, $("img", z).alt);
  if (e.target.closest(".close")) return e.target.closest("dialog").close();
  if (e.target === box || e.target === sheet) e.target.close();
});

/* ---------- Photos ---------- */
function showPhotos(set) {
  $("#photos").innerHTML = PHOTOS.filter(p => p.set === set).map(p =>
    `<button type="button" data-zoom="${p.src}" data-caption="${esc(p.caption)}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><span>${esc(p.caption)}</span></button>`).join("");
}
showPhotos("cars");
filterGroup($("#photo-filter"), showPhotos);

/* ---------- Books ---------- */
const shelf = $("#shelf"), colors = ["#cbb5ff", "#ff8cc0", "#8fb8ff", "#f6f0ff", "#9b7fe0"], heights = [268, 244, 284, 256, 236, 276, 262];
shelf.innerHTML = BOOKS.map((b, i) =>
  `<button type="button" aria-pressed="false" aria-label="${esc(b.title)}" style="--c:${colors[(i * 3 + (i >> 2)) % 5]};--h:${Math.max(heights[i % 7], (b.spine || b.title).length * 9 + 40)}px">${esc(b.spine || b.title)}</button>`).join("");
const pickBook = i => {
  $$("[aria-pressed]", shelf).forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  $("#book-info").innerHTML = `<b>${esc(BOOKS[i].title)}</b>${esc(BOOKS[i].author)}`;
};
shelf.addEventListener("click", e => { const b = e.target.closest("[aria-pressed]"); if (b) pickBook($$("[aria-pressed]", shelf).indexOf(b)); });
pickBook(0);

/* ---------- Copy email ---------- */
$("#copy").addEventListener("click", async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($(".address").textContent); b.textContent = "Email address copied"; }
  catch { b.textContent = "Select the address below to copy it"; }
  setTimeout(() => b.textContent = "Copy email address", 2500);
});

route();
