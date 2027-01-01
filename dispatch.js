/* ------------------------------------------------------------------
   WOULD YOU RELEASE THIS FLIGHT?
   A made-up flight with real rules. FAR wording was checked against
   ecfr.gov (14 CFR part 121, current as of December 30, 2026).
   Recheck the rules now and then, because they change.
------------------------------------------------------------------- */
const FAR = n => `<a href="https://www.ecfr.gov/current/title-14/section-${n}" target="_blank" rel="noopener">FAR ${n}</a>`;

const DISPATCH = [
  {
    row: "weather",
    ask: "It's 1800Z, and you'll land at Pine Harbor at 2000Z. Select the line that tells you the weather when you land.",
    tip: "Never read one of these? Take a guess, and I'll decode it for you.",
    report: true,
    options: [
      { text: "METAR PINE 121753Z 22008KT 10SM FEW040 24/17 A3002", right: false, note: "That's the METAR, which is the weather right now. For landing, you need the forecast." },
      { text: "TAF PINE 121720Z 1218/1324 22008KT P6SM FEW040", right: false, note: "Right report, wrong time. This line only lasts until the next one starts at 1900Z." },
      { text: "FM121900 20010KT 5SM BR OVC015", right: true },
      { text: "FM122300 24008KT P6SM SCT050", right: false, note: "Right report, wrong time. This line doesn't start until 2300Z." }
    ],
    yes: "You can read a TAF!", no: "Not that one.",
    why: `Here's the line you need, decoded:
      <span class="decode"><code>FM121900</code><span>From the 12th at 1900Z</span><code>20010KT</code><span>Wind from 200° at 10 knots</span><code>5SM BR</code><span>5 miles visibility in mist</span><code>OVC015</code><span>Overcast at 1,500 feet</span></span>`,
    then: { weather: ["At landing: 1,500 ft, 5 miles", "fixed"] }
  },
  {
    row: "alternate",
    ask: "It looks nice there now, but you'll land with a 1,500-foot ceiling and 5 miles of visibility. No alternate airport is listed. Is that okay?",
    options: [
      { text: "Yes, 5 miles is plenty", right: false },
      { text: "No, it needs an alternate", right: true }
    ],
    yes: "You got it.", no: "Not quite.",
    why: `Visibility is fine, but the ceiling is too low. To skip the alternate, the forecast must show at least 2,000 feet and 3 miles, from an hour before arrival to an hour after. ${FAR("121.619")}`,
    then: { alternate: ["Gull Point, clear skies", "fixed"] }, map: "alternate"
  },
  {
    row: "fuel",
    ask: "You add Gull Point as the alternate. The trip takes 1:50, and Gull Point is another 0:35. There's 2:55 of fuel on board. Is that enough?",
    options: [
      { text: "Yes, that covers both airports", right: false },
      { text: "No, it's short", right: true }
    ],
    yes: "Good math.", no: "So close.",
    why: `It covers both airports, but not the 45-minute reserve. 1:50 + 0:35 + 0:45 = 3:10, so the flight is 15 minutes short. ${FAR("121.639")}`,
    then: { fuel: ["On board 2:55, needs 3:10", "problem"] }
  },
  {
    row: "aircraft",
    ask: "Maintenance says the weather radar is out. The airline's approved equipment list allows that if no storms or other hazardous weather are expected along the route, and none are. Does this stop the flight?",
    options: [
      { text: "Yes, broken means grounded", right: false },
      { text: "No, this one is okay", right: true }
    ],
    yes: "Exactly.", no: "Surprisingly, no.",
    why: `An airplane can fly with some items broken, as long as the approved Minimum Equipment List allows it and every condition is met. If storms were expected, the radar would have to work. ${FAR("121.628")} and ${FAR("121.357")}`,
    then: { aircraft: ["Radar out, allowed by the list", "fixed"] }
  },
  {
    row: "captain",
    ask: "The captain calls. “We're already late. Can you release us now and we'll save fuel on the way?”",
    options: [
      { text: "Release it now", right: false },
      { text: "Hold until the fuel is added", right: true }
    ],
    yes: "Great call.", no: "That one can't go.",
    why: `The fuel has to be on board before the flight leaves. The captain and the dispatcher share this decision, and both sign only if they believe the flight is safe. ${FAR("121.663")}`,
    then: { fuel: ["On board 3:10, needs 3:10", "fixed"], captain: ["Agreed and signed", "fixed"] }, map: "flying"
  }
];
const START = { weather: "Not checked yet", alternate: "None listed", fuel: "On board 2:55", aircraft: "Weather radar out", captain: "Wants to leave now" };

const board = $("#dispatch"), talk = $("#dispatch-talk");
let leg = 0, firstTry = 0;

function setRow(name, text, state) {
  const row = $(`[data-row="${name}"]`, board);
  $("dd", row).textContent = text;
  row.dataset.state = state || "";
}
function askLeg(focus) {
  const q = DISPATCH[leg];
  $$("[data-row]", board).forEach(r => r.classList.toggle("now", r.dataset.row === q.row));
  talk.innerHTML = `<p class="ask" tabindex="-1">${esc(q.ask)}</p>${q.tip ? `<p class="tip">${esc(q.tip)}</p>` : ""}<div class="choices${q.report ? " report" : ""}">${q.options.map((o, i) => `<button type="button" data-pick="${i}">${esc(o.text)}</button>`).join("")}</div>`;
  if (focus) $(".ask", talk).focus({ preventScroll: true });
}
function pickLeg(i) {
  const q = DISPATCH[leg], ok = q.options[i].right, last = leg === DISPATCH.length - 1;
  if (ok) firstTry++;
  Object.entries(q.then).forEach(([k, [text, state]]) => setRow(k, text, state));
  if (q.map) board.classList.add(q.map);
  if (last) { $("#stamp").textContent = "Released"; board.classList.add("released"); $$("[data-row]", board).forEach(r => r.classList.remove("now")); }
  const all = DISPATCH.length;
  const score = firstTry === all ? `${all} for ${all}! You'd do well in the operations center.` : firstTry ? `You made ${firstTry} of ${all} calls right the first time.` : "A tricky flight! Now you know what to look for.";
  talk.innerHTML = `<p class="ask result" tabindex="-1"><b>${ok ? q.yes : q.no}</b> ${q.options[i].note || ""} ${q.why}</p>
    ${last ? `<p class="score">${ok ? "" : "You hold the flight instead. "}The fuel is added, and the flight leaves safely. ${score}</p>` : ""}
    <div class="choices"><button type="button" class="next">${last ? "Try it again" : "Next"}</button></div>`;
  $(".result", talk).focus({ preventScroll: true });
}
function resetFlight(focus) {
  leg = firstTry = 0;
  board.classList.remove("alternate", "flying", "released");
  $("#stamp").textContent = "Not released";
  Object.entries(START).forEach(([k, v]) => setRow(k, v));
  askLeg(focus);
}
talk.addEventListener("click", e => {
  const pick = e.target.closest("[data-pick]");
  if (pick) return pickLeg(+pick.dataset.pick);
  if (!e.target.closest(".next")) return;
  if (leg === DISPATCH.length - 1) return resetFlight(true);
  leg++; askLeg(true);
});
resetFlight();
