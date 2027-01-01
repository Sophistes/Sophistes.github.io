/* ------------------------------------------------------------------
   ONE LESSON, EVERY GRADE
   The same idea taught to four groups of learners.
   say = how it's explained, try = the activity, know = the check.
------------------------------------------------------------------- */
const GRADES = [
  {
    name: "Kindergarten", prop: "crayon",
    say: "Some messages play tricks. If one feels funny, stop and tell a grown-up you trust.",
    try: "Thumbs up, thumbs down. I read a message out loud, and everyone shows me safe or tricky.",
    know: "Each child can name a grown-up they would tell."
  },
  {
    name: "2nd grade", prop: "pencil",
    say: "A tricky message wants you to hurry. Slow down, look for clues, then ask for help.",
    try: "Partners sort message cards into two piles, safe and tricky, and tell each other why.",
    know: "Students draw a tricky message and circle one clue."
  },
  {
    name: "5th grade", prop: "glass",
    say: "Phishing is when someone pretends to be a person or company you trust, so they can steal your information.",
    try: "Be a detective. Pairs mark the clues in a pretend email and explain what each one tells them.",
    know: "Students write one safety rule they could teach a younger class."
  },
  {
    name: "New hire", prop: "badge",
    say: "Phishing emails copy people you trust to get passwords or money. Check the sender, don't click, and report it.",
    try: "Practice in a pretend inbox, with feedback on every choice.",
    know: "New hires spot and report a phishing email without any hints."
  }
];
const PROPS = {
  crayon: `<g transform="rotate(24 172 120)"><rect x="160" y="84" width="24" height="76" rx="4" fill="#ff8cc0"/><path d="M162 84l7-20h6l7 20z" fill="#ff8cc0"/><path d="M160 98h24M160 146h24" stroke="#1b1426" stroke-width="4"/></g>`,
  pencil: `<g transform="rotate(24 172 120)"><rect x="162" y="76" width="20" height="76" fill="#ffe08a"/><path d="M162 76l10-24 10 24z" fill="#f6f0ff"/><path d="M168.500 60l3.500-8 3.500 8z" fill="#1b1426"/><rect x="162" y="150" width="20" height="14" rx="5" fill="#ff8cc0"/></g>`,
  glass: `<path d="M172 126l22 38" stroke="#ffe08a" stroke-width="11" stroke-linecap="round"/><circle cx="158" cy="100" r="29" fill="#f6f0ff" opacity=".28"/><circle cx="158" cy="100" r="29" fill="none" stroke="#ffe08a" stroke-width="8"/>`,
  badge: `<path d="M74 148L106 178 138 148" fill="none" stroke="#ff8cc0" stroke-width="6"/><rect x="84" y="172" width="44" height="34" rx="6" fill="#f6f0ff"/><circle cx="97" cy="186" r="6" fill="#a48bd8"/><path d="M108 183h13M108 191h13M91 199h30" stroke="#1b1426" stroke-width="3" stroke-linecap="round"/>`
};
const gradeChips = $("#grades"), lesson = $("#lesson"), pupil = $("#pupil");
gradeChips.innerHTML = GRADES.map((g, i) => `<button type="button" data-grade="${i}">${esc(g.name)}</button>`).join("");

function teach(i) {
  const g = GRADES[i];
  $$("button", gradeChips).forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  lesson.dataset.level = i;
  lesson.innerHTML = `<p class="say">“${esc(g.say)}”</p><dl><div><dt>What we'd do</dt><dd>${esc(g.try)}</dd></div><div><dt>How I'd know it worked</dt><dd>${esc(g.know)}</dd></div></dl>`;
  pupil.innerHTML = `<path d="M108 62C108 24 62 20 54 46" fill="none" stroke="#a48bd8" stroke-width="8" stroke-linecap="round"/><circle cx="52" cy="50" r="25" fill="#ffe08a" opacity=".2"/><circle cx="52" cy="50" r="13" fill="#ffe08a"/>
    <ellipse cx="106" cy="122" rx="70" ry="60" fill="#a48bd8"/><circle cx="80" cy="106" r="20" fill="#fff"/><circle cx="132" cy="106" r="20" fill="#fff"/><circle cx="85" cy="108" r="10" fill="#1b1426"/><circle cx="137" cy="108" r="10" fill="#1b1426"/>
    <path d="M78 142q28 20 56 0" fill="none" stroke="#1b1426" stroke-width="7" stroke-linecap="round"/><g class="prop">${PROPS[g.prop]}</g>`;
}
gradeChips.addEventListener("click", e => { const b = e.target.closest("button"); if (b) teach(+b.dataset.grade); });
teach(0);
