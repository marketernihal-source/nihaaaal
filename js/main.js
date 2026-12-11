// Nihal personal site: reveals, hero tilt, photo switch, black-sheep game.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- reveal on scroll ---------- */
// plain rect check on scroll (IntersectionObserver can stall in background tabs)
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
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
["about", "work", "contact"].forEach(id => navIO.observe(document.getElementById(id)));

/* ---------- hero tilt ---------- */
const art = $("#heroArt");
if (!reduced && matchMedia("(pointer: fine)").matches) {
  addEventListener("pointermove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    art.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  });
}

/* baa */
const baa = $("#baa"), baaWords = ["baa!", "BAA!", "be different", "no safe ideas", "baa baa", "hi there"];
let baaN = 0;
baa.addEventListener("click", () => {
  baa.classList.remove("boing"); void baa.offsetWidth; baa.classList.add("boing");
  $("span", baa).textContent = baaWords[++baaN % baaWords.length];
});

/* ---------- photo switch ---------- */
const wrap = $("#photoWrap");
$$(".switch button").forEach(b => b.addEventListener("click", () => {
  $$(".switch button").forEach(x => x.classList.toggle("on", x === b));
  wrap.classList.toggle("toon", b.dataset.mode === "toon");
}));

/* ---------- find the black sheep ---------- */
const field = $("#field"), answer = $("#gameA");
const N = innerWidth < 600 ? 9 : 16;
const spots = () => ({ left: 4 + Math.random() * 84 + "%", top: 6 + Math.random() * 62 + "%" });
const sheep = [];
for (let i = 0; i < N; i++) {
  const s = document.createElement("i");
  const black = i === N - 1;
  s.className = "px-sheep " + (black ? "black" : "white");
  s.style.setProperty("--w", 76 + Math.random() * 30 + "px");
  s.style.setProperty("--r", (Math.random() * 10 - 5) + "deg");
  s.innerHTML = "<span></span>";
  Object.assign(s.style, spots());
  s.setAttribute("role", "button"); s.tabIndex = 0;
  s.setAttribute("aria-label", black ? "The black sheep" : "A white sheep");
  const hit = () => {
    if (black) {
      s.classList.remove("found"); void s.offsetWidth; s.classList.add("found");
      answer.innerHTML = 'Found me. <b class="ink-red">That is the whole idea.</b> Brands should be this easy to spot.';
    } else {
      answer.textContent = ["Nope, that one blends in.", "Too safe. Keep looking.", "Baa. Wrong sheep."][Math.floor(Math.random() * 3)];
      Object.assign(s.style, spots());
    }
  };
  s.addEventListener("click", hit);
  s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } });
  field.appendChild(s); sheep.push(s);
}
if (!reduced) setInterval(() => {
  const s = sheep[Math.floor(Math.random() * sheep.length)];
  Object.assign(s.style, spots());
}, 1400);
