// About Nihal page: reveals, nav highlight, journey timeline, flip cards, black-sheep quiz.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = "https://wa.me/971565872550";

/* ---------- reveal on scroll ---------- */
let pending = $$(".reveal");
pending.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; });
function reveal() {
  pending = pending.filter(el => {
    if (el.getBoundingClientRect().top < innerHeight * 0.92) { el.classList.add("in"); return false; }
    return true;
  });
}
addEventListener("scroll", reveal, { passive: true });
addEventListener("resize", reveal);
addEventListener("load", reveal);
reveal();

/* nav highlight */
const links = $$(".nav-links a");
const ids = links.map(a => a.hash.slice(1));
function navSpy() {
  let cur = "";
  ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.45) cur = id; });
  links.forEach(a => a.classList.toggle("on", a.hash === "#" + cur));
}
addEventListener("scroll", navSpy, { passive: true });

/* ---------- journey ---------- */
const chapters = [
  { tag: "Chapter 1 / Oct 2025", title: "House of Blacksheep is born",
    text: "I co-founded House of Blacksheep (HOBS), a creative agency in Dubai. Three pillars from day one: branding, campaigns and development. One promise: we don't make brands that blend in." },
  { tag: "Chapter 2 / Mar 2026", title: "Millova launches",
    text: "Five months later I co-founded Millova, a perfume e-commerce brand. After building brands for clients, this was the chance to build our own, from the bottle to the online store at millova.ae." },
  { tag: "All the way through", title: "Building in public",
    text: "Alongside both businesses I create content as @_nih_aaal_ on Instagram, sharing the real side of being a young entrepreneur in Dubai: launches, lessons and late nights." },
  { tag: "Now / 2026", title: "20, two businesses, one city",
    text: "Today I'm 20, running HOBS and Millova from Dubai and learning faster than any classroom could teach me. Every week is a new problem to solve." },
  { tag: "What's next", title: "The next chapter",
    text: "Grow both brands, take on bigger ideas, and keep sharing the journey so more people my age start sooner. Start young. Build loud. Never blend in." },
];
const stops = $$(".stop"), runner = $(".runner"), panel = $(".panel");
function showChapter(i) {
  const c = chapters[i];
  stops.forEach((s, k) => { s.classList.toggle("on", k === i); s.setAttribute("aria-selected", k === i); });
  const r = stops[i].getBoundingClientRect(), t = $(".track").getBoundingClientRect();
  runner.style.left = (r.left + r.width / 2 - t.left) + "px";
  $("#pTag").textContent = c.tag; $("#pTitle").textContent = c.title; $("#pText").textContent = c.text;
  panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
}
stops.forEach((s, i) => s.addEventListener("click", () => showChapter(i)));
$(".track").addEventListener("keydown", e => {
  const cur = stops.findIndex(s => s.classList.contains("on"));
  if (e.key === "ArrowRight") { showChapter(Math.min(cur + 1, stops.length - 1)); stops[Math.min(cur + 1, stops.length - 1)].focus(); }
  if (e.key === "ArrowLeft") { showChapter(Math.max(cur - 1, 0)); stops[Math.max(cur - 1, 0)].focus(); }
});
showChapter(0);
addEventListener("resize", () => showChapter(Math.max(0, stops.findIndex(s => s.classList.contains("on")))));

/* ---------- flip cards ---------- */
$$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("on")));

/* ---------- quiz ---------- */
const questions = [
  { q: "It's Saturday morning. You are...", a: [
    ["Sketching a new business idea", "B"], ["Filming something for your feed", "S"],
    ["Doing the opposite of what everyone else is doing", "R"], ["Already replying to clients", "H"]] },
  { q: "Pick a superpower.", a: [
    ["Turning ideas into real products", "B"], ["Making people feel something", "S"],
    ["Breaking rules that make no sense", "R"], ["Never running out of energy", "H"]] },
  { q: "Your dream project is...", a: [
    ["A brand you own from scratch", "B"], ["A campaign the whole city talks about", "S"],
    ["Something nobody has tried before", "R"], ["Closing the biggest deal of the year", "H"]] },
  { q: "Choose your motto.", a: [
    ["Ship it, then fix it", "B"], ["Every brand has a story", "S"],
    ["Never blend in", "R"], ["Sleep is for later", "H"]] },
];
const results = {
  B: { name: "THE BUILDER", badge: "clay-red", text: "You'd rather make the thing than talk about it. Ideas don't count until they exist, so you build first and polish later. That's the energy that started Millova." },
  S: { name: "THE STORYTELLER", badge: "clay-ink", text: "You know people don't buy products, they buy stories. You see a campaign in everything and a reel in every moment. HOBS would put you straight on the campaign team." },
  R: { name: "THE REBEL", badge: "clay-cream dark", text: "The purest black sheep. If everyone goes left, you're already halfway right. You're exactly who House of Blacksheep was named after." },
  H: { name: "THE HUSTLER", badge: "clay-red", text: "Fast, relentless and always on. You don't wait for the right moment, you make ten of them. Running two businesses at 20 needs exactly this." },
};
const stage = $("#qStage"), bar = $("#qBar");
let step = 0, score = {};

function renderQuestion() {
  const { q, a } = questions[step];
  bar.style.width = (step / questions.length) * 100 + "%";
  stage.innerHTML = `<div class="q-step">
    <span class="q-count">Question ${step + 1} of ${questions.length}</span>
    <p class="q-q">${q}</p>
    <div class="q-opts">${a.map(([t, k]) => `<button type="button" class="q-opt" data-k="${k}">${t}</button>`).join("")}</div>
  </div>`;
  $$(".q-opt", stage).forEach(b => b.addEventListener("click", () => {
    b.classList.add("pick");
    score[b.dataset.k] = (score[b.dataset.k] || 0) + 1;
    setTimeout(() => { step++; step < questions.length ? renderQuestion() : renderResult(); }, 280);
  }));
}
function renderResult() {
  bar.style.width = "100%";
  // highest score wins; ties go to the most recent answer type
  const order = Object.keys(score);
  const top = order.reduce((best, k) => (score[k] >= (score[best] || 0) ? k : best), order[0]);
  const r = results[top];
  const msg = encodeURIComponent(`Hi Nihal, I got ${r.name} on your black sheep quiz.`);
  stage.innerHTML = `<div class="q-step q-result">
    <div class="q-badge ${r.badge}"><img src="assets/brand/hobs-sheep-150.svg" alt=""></div>
    <div>
      <span class="q-count">You are</span>
      <h3 class="display">${r.name}</h3>
      <p>${r.text}</p>
      <div class="q-actions">
        <a class="btn btn-red" href="${WA}?text=${msg}" target="_blank" rel="noopener">Tell me on WhatsApp</a>
        <button type="button" class="btn btn-cream" id="qShare">Share</button>
        <button type="button" class="btn btn-cream" id="qAgain">Retake</button>
      </div>
    </div>
  </div>`;
  $("#qAgain").addEventListener("click", () => { step = 0; score = {}; renderQuestion(); });
  $("#qShare").addEventListener("click", async e => {
    const data = { title: "Which black sheep are you?", text: `I got ${r.name} on Nihal's black sheep quiz.`, url: location.href.split("#")[0] + "#quiz" };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(`${data.text} ${data.url}`); e.target.textContent = "Link copied"; }
    } catch { /* user closed the share sheet */ }
  });
}
renderQuestion();

/* ---------- how I help: enquiry builder ---------- */
const picks = { who: [], need: [], goal: [] };
const bMsg = $("#bMsg"), bSend = $("#bSend");
const list = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
function buildMessage() {
  if (!picks.need.length) {
    bMsg.textContent = "Pick at least one thing you need to see your message.";
    bSend.setAttribute("aria-disabled", "true"); bSend.href = WA; return;
  }
  let m = "Hi Nihal, ";
  m += picks.who.length ? `I'm ${picks.who[0]} and I need help with ${list(picks.need)}.` : `I need help with ${list(picks.need)}.`;
  if (picks.goal.length) m += ` My goal is to ${picks.goal[0]}.`;
  m += " Can we talk?";
  bMsg.textContent = m;
  bMsg.classList.remove("swap"); void bMsg.offsetWidth; bMsg.classList.add("swap");
  bSend.removeAttribute("aria-disabled"); bSend.href = `${WA}?text=${encodeURIComponent(m)}`;
}
$$(".b-opts").forEach(group => {
  const key = group.dataset.group, single = group.hasAttribute("data-single");
  $$(".b-opt", group).forEach(b => {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      const v = b.dataset.v, on = !b.classList.contains("on");
      if (single) { $$(".b-opt", group).forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); }); picks[key] = []; }
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
      if (on) picks[key].push(v); else picks[key] = picks[key].filter(x => x !== v);
      if (key === "need") picks.need.sort((a, b2) => ["Marketing", "Production", "Development", "E-commerce"].indexOf(a) - ["Marketing", "Production", "Development", "E-commerce"].indexOf(b2));
      buildMessage();
    });
  });
});
buildMessage();
