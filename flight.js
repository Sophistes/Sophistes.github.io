/* ------------------------------------------------------------------
   The night sky and the flight path in About me.
   The path draws itself between the stops listed in index.html,
   so you can add or remove a stop there and it still works.
------------------------------------------------------------------- */
const PILOT = `
  <g class="pilot" transform="translate(28 -4) scale(.82)">
    <path d="M33 17C33 4 18 3 15 11" fill="none" stroke="#a48bd8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="14" cy="13" r="10" fill="#ffe08a" opacity=".3"/><circle cx="14" cy="13" r="5" fill="#ffe08a"/>
    <ellipse cx="33" cy="38" rx="25" ry="21" fill="#a48bd8"/>
    <path d="M9 31q24-9 48 0v6q-24-8-48 0z" fill="#5a3a2c"/>
    <circle cx="23" cy="34" r="10" fill="#ffe08a"/><circle cx="43" cy="34" r="10" fill="#ffe08a"/>
    <circle cx="23" cy="34" r="7.500" fill="#fff"/><circle cx="43" cy="34" r="7.500" fill="#fff"/>
    <circle cx="25" cy="34" r="4" fill="#1b1426"/><circle cx="45" cy="34" r="4" fill="#1b1426"/>
    <path d="M25 48q9 6 18 0" fill="none" stroke="#1b1426" stroke-width="3" stroke-linecap="round"/>
  </g>`;
const PLANE = `<path d="M4 34L44 56 38 30z" fill="#bcaed0"/>${PILOT}<path d="M4 34L120 50 44 58z" fill="#f6f0ff"/><path d="M44 58L120 50 54 78z" fill="#cbb5ff"/>`;

/* Stars. A fixed pattern, so the sky looks the same on every visit */
let seed = 7;
const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
$("#stars").innerHTML = Array.from({ length: 130 }, (_, i) =>
  `<circle cx="${(rand() * 100).toFixed(1)}%" cy="${(6 + rand() * 88).toFixed(1)}%" r="${(.6 + rand() * 1.3).toFixed(1)}" ${i % 9 ? "" : `class="twinkle" style="animation-delay:-${i / 9}s"`}/>`).join("");

const flight = $("#flight"), trail = $("#route"), stops = $$("li", flight);
let marks = [], length = 0;

function plotRoute() {
  const box = flight.getBoundingClientRect(), small = innerWidth <= 700;
  const pts = stops.map(s => { const r = $("i", s).getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; });
  const line = (a, b) => small
    ? ` C${a[0] + 26} ${(a[1] + b[1]) / 2} ${b[0] - 26} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`
    : ` C${(a[0] + b[0]) / 2} ${a[1]} ${(a[0] + b[0]) / 2} ${b[1]} ${b[0]} ${b[1]}`;
  const segments = pts.slice(1).map((p, i) => line(pts[i], p));
  const last = pts[pts.length - 1];
  const tail = small ? "" : ` Q${last[0] + 90} ${last[1]} ${last[0] + 170} ${last[1] - 46}`;
  const start = `M${pts[0][0]} ${pts[0][1]}`;
  trail.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  trail.innerHTML = `<defs><mask id="flown" maskUnits="userSpaceOnUse" x="-50" y="-100" width="${box.width + 300}" height="${box.height + 200}"><path id="flown-path" d="${start}${segments.join("")}${tail}" fill="none" stroke="#fff" stroke-width="12"/></mask></defs>
    <path class="dots" d="${start}${segments.join("")}${tail}"/><path class="dots lit" mask="url(#flown)" d="${start}${segments.join("")}${tail}"/>
    <g id="plane"><g transform="scale(${small ? .56 : .9}) translate(-62 -50)">${PLANE}</g></g>`;
  const probe = d => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); return p.getTotalLength(); };
  marks = pts.map((_, i) => i ? probe(start + segments.slice(0, i).join("")) : 0);
  length = $("#flown-path").getTotalLength();
  $("#flown-path").style.strokeDasharray = length;
  clearStars();
  fly();
}
/* Hides any star that would land on or beside a word */
function clearStars() {
  const words = $$("h2, h3, p, b, .btn, .creds li, .flight span, .portrait, .release, .dispatch-side", $(".sky")).map(e => e.getBoundingClientRect());
  $$("circle", $("#stars")).forEach(c => {
    c.style.display = "";
    const s = c.getBoundingClientRect();
    if (words.some(r => s.right > r.left - 12 && s.left < r.right + 12 && s.bottom > r.top - 6 && s.top < r.bottom + 6)) c.style.display = "none";
  });
}
function fly() {
  const box = flight.getBoundingClientRect();
  if (!length || box.bottom < -200 || box.top > innerHeight + 200) return;
  /* Wide screens: take off once the whole path is in view, arrive before it scrolls away.
     Phones: the plane stays near the middle of the screen as you scroll down the stops. */
  const first = $("i", stops[0]).getBoundingClientRect().top - box.top;
  const last = $("i", stops[stops.length - 1]).getBoundingClientRect().top - box.top;
  const phone = innerWidth <= 700;
  const from = phone ? innerHeight * .58 - first : innerHeight * .88 - first - 110;
  const to = phone ? innerHeight * .46 - last : Math.min(96, from - 240);
  const t = calm ? 1 : Math.min(1, Math.max(0, (from - box.top) / (from - to)));
  const at = t * length, path = $("#flown-path");
  const p = path.getPointAtLength(at), a = path.getPointAtLength(Math.max(0, at - 2)), b = path.getPointAtLength(Math.min(length, at + 2));
  const small = innerWidth <= 700, tilt = small ? 8 : Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  path.style.strokeDashoffset = length - at;
  $("#plane").setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${tilt})`);
  stops.forEach((s, i) => s.classList.toggle("reached", at >= marks[i] - 1));
}
const resized = new ResizeObserver(plotRoute);
resized.observe(flight);
resized.observe($(".sky"));
document.fonts?.ready.then(plotRoute);
addEventListener("scroll", () => requestAnimationFrame(fly), { passive: true });
