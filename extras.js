/* ------------------------------------------------------------------
   EXTRAS: the recruiter chat, lights-out mode and the phish hunt.
   To change the conversation, edit CHAT below.
------------------------------------------------------------------- */

/* ---------- What would you say? ---------- */
const CHAT = [
  {
    says: ["Hi! 👋 I'm Dana, a recruiter at Brightleaf.", "Your profile is PERFECT for us. $48 an hour, fully remote, no interview needed!"],
    replies: [
      { text: "Wow, tell me more!", safe: false, note: "A great offer with no interview is bait. Real employers want to talk to you first." },
      { text: "What's the role, and your work email?", safe: true, note: "Good move. A real recruiter can name the job and write from a company address." }
    ]
  },
  {
    says: ["We're only hiring today, so let's be quick!", "Can we move this to a private chat app?"],
    replies: [
      { text: "I'd rather keep talking here", safe: true, note: "Nice. Scammers want you off the platform, where nobody can report them." },
      { text: "Sure, send me the link", safe: false, note: "Moving to a private app takes you away from the platform's reporting tools." }
    ]
  },
  {
    says: ["Amazing news, you're hired! 🎉", "I just need your Social Security number and bank login to set up payroll."],
    replies: [
      { text: "Okay, give me one second", safe: false, note: "Never send these by message. No employer needs your bank login, ever." },
      { text: "I'll call the company to check first", safe: true, note: "Exactly right. Look up the company's number yourself and ask." }
    ]
  }
];

const MINI = `<svg viewBox="0 0 64 60" aria-hidden="true"><g class="mini-body"><path d="M33 17C33 4 18 3 15 11" fill="none" stroke="#a48bd8" stroke-width="3" stroke-linecap="round"/><ellipse cx="33" cy="38" rx="25" ry="21" fill="#a48bd8"/><path d="M19 46q14 9 28 0-3 11-14 11t-14-11z" fill="#1b1426"/><path d="M23 48l3 5 3-4zM36 50l3 4 3-6z" fill="#fff"/></g><circle class="mini-lamp" cx="14" cy="13" r="5" fill="#ffe08a"/><circle class="mini-eye" cx="23" cy="34" r="8" fill="#fff"/><circle class="mini-eye" cx="42" cy="34" r="8" fill="#fff"/><circle cx="23" cy="34" r="4" fill="#1b1426"/><circle cx="42" cy="34" r="4" fill="#1b1426"/></svg>`;

const chatLog = $("#chat-log"), replies = $("#replies"), coach = $("#coach"), phone = $(".phone");
let turn = 0, slips = 0, run = 0;
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const bubble = (text, who) => {
  const p = document.createElement("p");
  p.className = `bubble ${who}`;
  p.textContent = text;
  chatLog.append(p);
  chatLog.scrollTop = chatLog.scrollHeight;
  return p;
};

async function danaSays() {
  const me = run;
  replies.innerHTML = "";
  for (const line of CHAT[turn].says) {
    const typing = bubble("", "them typing");
    typing.innerHTML = "<i></i><i></i><i></i>";
    await wait(900);
    typing.remove();
    if (me !== run) return;
    bubble(line, "them");
    await wait(250);
  }
  if (me !== run) return;
  CHAT[turn].replies.forEach(r => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = r.text;
    b.onclick = () => answer(r);
    replies.append(b);
  });
}
function answer(r) {
  bubble(r.text, "you");
  if (!r.safe) slips++;
  coach.innerHTML = `<b>${r.safe ? "Safe choice" : "Risky choice"}</b>${esc(r.note)}`;
  coach.dataset.tone = r.safe ? "safe" : "risky";
  /* On small screens the feedback appears inside the chat instead */
  const note = bubble("", `note ${r.safe ? "safe" : "risky"}`);
  note.innerHTML = `<b>${r.safe ? "Safe choice" : "Risky choice"}</b>${esc(r.note)}`;
  chatLog.scrollTop = chatLog.scrollHeight;
  const step = $$("#chat-steps i")[turn];
  step.className = r.safe ? "safe" : "risky";
  turn++;
  turn < CHAT.length ? danaSays() : reveal();
}
async function reveal() {
  const me = run;
  replies.innerHTML = "";
  await wait(900);
  if (me !== run) return;
  phone.classList.add("revealed");
  $("#chat-name").textContent = "Not a recruiter";
  $("#chat-status").textContent = "Definitely a phish";
  const end = slips === 0 ? "You didn't give Dana a thing. Perfect run!" : slips === 3 ? "Dana got everything. Good thing this was only practice!" : `You slipped ${slips === 1 ? "once" : "twice"}, and that's all a scammer needs. Want another go?`;
  coach.innerHTML += `<b class="end">${end}</b>`;
  bubble(end, "note");
  replies.innerHTML = `<button type="button" id="again">Start over</button><a class="btn btn-main" href="#project-phishing-texts">See the full lesson</a>`;
  $("#again").onclick = startChat;
}
function startChat() {
  run++; turn = slips = 0;
  chatLog.innerHTML = "";
  phone.classList.remove("revealed");
  $("#chat-name").textContent = "Dana, Recruiter";
  $("#chat-status").textContent = "Active now";
  coach.dataset.tone = "";
  coach.innerHTML = "<b>You're looking for a job</b>A recruiter just messaged you. Choose how to reply.";
  $$("#chat-steps i").forEach(i => i.className = "");
  danaSays();
}
$(".avatar-phish").innerHTML = MINI;
/* The first message arrives when the phone scrolls into view */
new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); startChat(); } }, { threshold: .3 }).observe(phone);

/* ---------- Lights out ---------- */
const lights = $("#lights"), dark = $(".dark");
const aim = (x, y) => { dark.style.setProperty("--x", x + "px"); dark.style.setProperty("--y", y + "px"); };
function setDark(on) {
  document.body.classList.toggle("lights-out", on);
  lights.setAttribute("aria-pressed", on);
  $("span", lights).textContent = on ? "Lights on" : "Lights out";
  if (on) say("Something is glowing in the dark.");
}
lights.addEventListener("click", e => {
  aim(innerWidth / 2, innerHeight / 2);
  setDark(!document.body.classList.contains("lights-out"));
});
addEventListener("pointermove", e => aim(e.clientX, e.clientY), { passive: true });
addEventListener("pointerdown", e => aim(e.clientX, e.clientY), { passive: true });
addEventListener("focusin", e => {
  if (!e.target.matches(":focus-visible")) return;
  const r = e.target.getBoundingClientRect();
  aim(r.left + r.width / 2, r.top + r.height / 2);
});
addEventListener("keydown", e => { if (e.key === "Escape" && !$("dialog[open]")) setDark(false); });

/* ---------- The phish hunt ---------- */
const toast = $("#toast");
let toastTimer;
function say(text) {
  toast.textContent = text;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 3200);
}
const spots = { work: ".projects-frame", about: "#about", photos: ".photos-frame", shelf: "#shelf", car: ".car" };
const caught = new Set();
const huntButton = $("#hunt");
Object.entries(spots).forEach(([id, where]) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = `mini mini-${id}`;
  b.setAttribute("aria-label", "Catch this hidden phish");
  b.innerHTML = `<span>${MINI}</span>`;
  b.onclick = () => {
    if (caught.has(id)) return;
    caught.add(id);
    b.classList.add("caught");
    setTimeout(() => b.remove(), calm ? 0 : 600);
    const left = 5 - caught.size;
    $("span", huntButton).textContent = left ? `${caught.size} of 5` : "Certificate";
    left ? say(`Caught one! ${left} to go.`) : setTimeout(openHunt, calm ? 0 : 700);
    huntButton.focus({ preventScroll: true, focusVisible: false });
  };
  $(where).append(b);
});
$("#hunt-icon").innerHTML = MINI;

const huntBox = $("#hunt-box");
function openHunt() {
  setDark(false);
  const done = caught.size === 5;
  huntBox.innerHTML = `<button class="close" type="button" aria-label="Close">${X}</button>` + (done ? `
    <h2 id="hunt-title">You caught them all</h2>
    <p>Every good course ends with a certificate. Add your name and keep yours.</p>
    <label for="cert-name">Your name</label>
    <input id="cert-name" maxlength="32" autocomplete="off">
    <canvas id="cert" width="1600" height="1130" role="img" aria-label="Certified Phish Spotter certificate"></canvas>
    <button class="btn btn-main" type="button" id="save-cert">Download certificate</button>` : `
    <div class="hunt-art">${MINI}</div>
    <h2 id="hunt-title">Five little phish are hiding on this page</h2>
    <p>You've caught ${caught.size} so far. Select each one you spot. Stuck? Turn the lights out and look for eyes.</p>
    <button class="btn btn-main" type="button" id="go-dark">Turn the lights out</button>`);
  huntBox.showModal();
  if (!done) return $("#go-dark").onclick = () => { huntBox.close(); aim(innerWidth / 2, innerHeight / 2); setDark(true); };
  const logo = new Image();
  const fish = new Image();
  const draw = () => drawCert($("#cert"), $("#cert-name").value.trim(), logo, fish);
  logo.onload = fish.onload = draw;
  logo.src = "images/logo.png"; fish.src = "favicon.svg";
  $("#cert-name").oninput = draw;
  $("#save-cert").onclick = () => {
    const a = document.createElement("a");
    a.download = "certified-phish-spotter.png";
    a.href = $("#cert").toDataURL("image/png");
    a.click();
  };
  draw();
}
huntButton.addEventListener("click", openHunt);
huntBox.addEventListener("click", e => { if (e.target === huntBox) huntBox.close(); });

function drawCert(c, name, logo, fish) {
  if (!c) return;
  const g = c.getContext("2d"), font = (w, s) => `${w} ${s}px "Google Sans Flex", "Google Sans", sans-serif`;
  const text = (t, y, f, color) => { g.font = f; g.fillStyle = color; g.fillText(t, 800, y); };
  g.fillStyle = "#1b1426"; g.fillRect(0, 0, 1600, 1130);
  g.strokeStyle = "#cbb5ff"; g.lineWidth = 6; g.beginPath(); g.roundRect(48, 48, 1504, 1034, 56); g.stroke();
  g.textAlign = "center";
  if (fish.complete && fish.naturalWidth) g.drawImage(fish, 690, 100, 220, 220);
  text("Certified Phish Spotter", 430, font(700, 104), "#f6f0ff");
  text("This certifies that", 530, font(400, 38), "#bcaed0");
  let size = 88; g.font = font(600, size);
  while (g.measureText(name).width > 1250) g.font = font(600, size -= 4);
  text(name || "Your name here", 645, font(600, size), name ? "#ff8cc0" : "#6d5b88");
  text("caught all five phish and will never confirm a password by email.", 735, font(400, 38), "#bcaed0");
  if (logo.complete && logo.naturalWidth) g.drawImage(logo, 660, 790, 280, 200);
  text("Heather Kent, Instructional Designer", 1020, font(500, 32), "#f6f0ff");
}
