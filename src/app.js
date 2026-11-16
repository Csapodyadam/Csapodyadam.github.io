/* ================================================
   app.js: world router, transitions and renderers
   Worlds: landing | lab | gallery | record  (URL hash)
   ================================================ */

const WORLDS = ["landing", "lab", "gallery", "record"];
const TITLES = {
  landing: "Ádám Csapody",
  lab: "The Lab · Ádám Csapody",
  gallery: "The Gallery · Ádám Csapody",
  record: "The Record · Ádám Csapody",
};
const LEGACY = { about: "lab", projects: "lab", skills: "lab", contact: "lab" };
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

let current = null;
let origin = null; // {x, y} of the last click, for the reveal circle

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderLab();
  renderGallery();
  renderRecord();
  initReveal();
  initLightbox();

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-go]");
    if (!link) return;
    e.preventDefault();
    origin = { x: e.clientX, y: e.clientY };
    const world = link.dataset.go;
    history.pushState(null, "", world === "landing" ? location.pathname : "#" + world);
    go(world);
  });
  window.addEventListener("popstate", () => { origin = null; go(fromHash()); });
  window.addEventListener("resize", () => movePill(current));

  go(fromHash(), { instant: true });
  document.fonts?.ready.then(() => movePill(current));
});

function fromHash() {
  const h = location.hash.replace("#", "");
  if (WORLDS.includes(h)) return h;
  return LEGACY[h] || "landing";
}

// ── Switching worlds ──────────────────────────
function go(world, { instant = false } = {}) {
  if (world === current) return;
  const swap = () => {
    document.querySelectorAll(".world").forEach((el) => {
      el.hidden = el.dataset.worldId !== world;
    });
    document.body.dataset.world = world;
    document.title = TITLES[world];
    window.scrollTo(0, 0);
    current = world;
    movePill(world);
    if (world === "lab") startTyped();
    observeReveals();
  };

  if (instant || reducedMotion) return swap();

  const root = document.documentElement;
  const x = origin ? origin.x : innerWidth / 2;
  const y = origin ? origin.y : innerHeight / 2;
  root.style.setProperty("--vt-x", x + "px");
  root.style.setProperty("--vt-y", y + "px");
  root.style.setProperty("--vt-r", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");

  if (document.startViewTransition) {
    document.startViewTransition(swap);
  } else {
    // Fallback: quick veil fade
    let veil = document.querySelector(".fade-veil");
    if (!veil) { veil = document.createElement("div"); veil.className = "fade-veil"; document.body.append(veil); }
    veil.classList.add("on");
    setTimeout(() => { swap(); requestAnimationFrame(() => veil.classList.remove("on")); }, 340);
  }
}

function movePill(world) {
  const pill = document.querySelector(".switcher-pill");
  const items = document.querySelectorAll(".switcher-item");
  items.forEach((a) => a.classList.toggle("is-active", a.dataset.go === world));
  const active = [...items].find((a) => a.dataset.go === world);
  if (!active) { pill.style.width = "0px"; return; }
  pill.style.width = active.offsetWidth + "px";
  pill.style.transform = `translateX(${active.offsetLeft}px)`;
}

// ── Scroll reveal ─────────────────────────────
let revealObs;
function initReveal() {
  revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
}
function observeReveals() {
  document.querySelectorAll(".world:not([hidden]) .reveal:not(.in)").forEach((el) => revealObs.observe(el));
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ═════════════ THE LAB ═════════════
function renderLab() {
  const grid = document.getElementById("lab-projects");
  const filters = document.getElementById("lab-filters");
  const tags = ["All", ...new Set(PROJECTS.flatMap((p) => p.tags))];

  filters.innerHTML = tags.map((t, i) =>
    `<button class="lab-filter${i === 0 ? " is-active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".lab-filter");
    if (!b) return;
    filters.querySelectorAll(".lab-filter").forEach((x) => x.classList.toggle("is-active", x === b));
    draw(b.dataset.tag);
  });

  function draw(tag) {
    const list = [...PROJECTS]
      .filter((p) => tag === "All" || p.tags.includes(tag))
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    grid.innerHTML = list.map((p, i) => {
      const media = p.image
        ? `<div class="lab-card-media"><img src="${esc(p.image)}" alt="" loading="lazy"></div>`
        : `<div class="lab-card-media is-empty" data-label="${esc(p.placeholderLabel || "Project")}"></div>`;
      const link = p.page ? `<a class="lab-card-link" href="${esc(p.page)}">Open project →</a>` : "";
      return `
        <article class="lab-card reveal" style="transition-delay:${i * 70}ms">
          <span class="lab-card-ref">PRJ-${String(PROJECTS.indexOf(p) + 1).padStart(3, "0")}</span>
          ${media}
          <div class="lab-card-body">
            <h3 class="lab-card-title">${esc(p.title)}</h3>
            <p class="lab-card-desc">${esc(p.description)}</p>
            <div class="lab-card-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
            ${link}
          </div>
        </article>`;
    }).join("");
    if (revealObs) observeReveals();
  }
  draw("All");

  document.getElementById("lab-skills").innerHTML = SKILLS.map((g, i) => `
    <div class="lab-skill reveal" style="transition-delay:${i * 80}ms">
      <h3>${esc(g.category)}</h3>
      <ul>${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </div>`).join("");

  document.getElementById("lab-count-projects").textContent = PROJECTS.length;
  document.getElementById("lab-count-skills").textContent = SKILLS.flatMap((g) => g.items).length;
}

let typedStarted = false;
function startTyped() {
  if (typedStarted) return;
  typedStarted = true;
  const el = document.querySelector(".typed-text");
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = ROLES[r];
    el.textContent = word.slice(0, del ? --c : ++c);
    let d = del ? 40 : 85;
    if (!del && c === word.length) { d = 1800; del = true; }
    else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; d = 350; }
    setTimeout(tick, d);
  })();
}

// ═════════════ THE GALLERY ═════════════
const FLAT = []; // every photo with its series, for the lightbox

function renderGallery() {
  const total = SERIES.reduce((n, s) => n + s.photos.length, 0);
  const years = SERIES.flatMap((s) => s.photos.map((p) => p.date.slice(0, 4))).filter(Boolean).sort();
  document.getElementById("gallery-intro").textContent =
    `${total} photographs in ${SERIES.length} series, ${years[0]}–${years.at(-1)}. Budapest, Slovenia, the American Southwest and wherever else the camera came along. Shot on a Canon EOS 750D and EOS R8.`;

  const num = (i) => String(i + 1).padStart(2, "0");

  document.getElementById("gallery-index").innerHTML = SERIES.map((s, i) => `
    <li style="--i:${3 + i * 0.5}">
      <button class="gi-link" data-series="${s.id}">
        <span class="gi-num">${num(i)}</span>
        <span class="gi-name">${esc(s.name)}</span>
        <img class="gi-thumb" src="assets/photos/thumb/${s.photos[0].id}.jpg" alt="" loading="lazy">
      </button>
    </li>`).join("");

  const chips = document.getElementById("gallery-chips");
  chips.innerHTML = SERIES.map((s) => `<button class="g-chip" data-series="${s.id}">${esc(s.name)}</button>`).join("");

  document.getElementById("gallery-chapters").innerHTML = SERIES.map((s, i) => {
    const items = s.photos.map((p) => {
      const idx = FLAT.push({ ...p, series: s.name }) - 1;
      return `
        <figure class="jitem" style="--r:${(p.w / p.h).toFixed(4)}">
          <button data-photo="${idx}" aria-label="Open ${esc(p.title)}">
            <img src="assets/photos/thumb/${p.id}.jpg" alt="${esc(p.title)}" loading="lazy" decoding="async" class="loading" onload="this.classList.remove('loading')">
          </button>
          <figcaption><b>${esc(p.title)}</b><span>${esc(p.exif)}</span></figcaption>
        </figure>`;
    }).join("");
    return `
      <section class="chapter" id="series-${s.id}" data-series="${s.id}">
        <header class="chapter-head reveal">
          <div><span class="chapter-num">${num(i)} / ${num(SERIES.length - 1)}</span><h2 class="chapter-title">${esc(s.name)}</h2></div>
          <p class="chapter-desc">${esc(s.description)}<small>${s.photos.length} photographs</small></p>
        </header>
        <div class="jgrid reveal">${items}</div>
      </section>`;
  }).join("");

  // jump to series
  document.querySelector(".world-gallery").addEventListener("click", (e) => {
    const b = e.target.closest("[data-series]:is(button)");
    if (!b) return;
    document.getElementById("series-" + b.dataset.series).scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  // highlight current chip
  const chipObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.dataset.series;
      chips.querySelectorAll(".g-chip").forEach((c) => {
        const on = c.dataset.series === id;
        c.classList.toggle("is-active", on);
        if (on) c.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".chapter").forEach((c) => chipObs.observe(c));
}

// ── Lightbox ──────────────────────────────────
function initLightbox() {
  const lb = document.getElementById("lightbox");
  const img = lb.querySelector(".lb-img");
  let i = 0, lastFocus = null;

  const show = (n) => {
    i = (n + FLAT.length) % FLAT.length;
    const p = FLAT[i];
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    img.src = `assets/photos/full/${p.id}.jpg`;
    img.alt = p.title;
    lb.querySelector(".lb-title").textContent = p.title;
    lb.querySelector(".lb-series").textContent = p.series;
    lb.querySelector(".lb-exif").textContent = [p.exif, p.camera].filter(Boolean).join(" · ");
    lb.querySelector(".lb-count").textContent = `${i + 1} / ${FLAT.length}`;
    [i + 1, i - 1].forEach((k) => { new Image().src = `assets/photos/full/${FLAT[(k + FLAT.length) % FLAT.length].id}.jpg`; });
  };
  const open = (n) => { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; show(n); lb.querySelector(".lb-close").focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus?.focus(); };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-photo]");
    if (b) open(+b.dataset.photo);
  });
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(i - 1);
  lb.querySelector(".lb-next").onclick = () => show(i + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-figure")) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "ArrowLeft") show(i - 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    sx = null;
  });
}

// ═════════════ THE RECORD ═════════════
const ICONS = {
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  wave: '<path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
};

function renderRecord() {
  const P = PROFILE;
  document.getElementById("record-headline").innerHTML = P.headline;
  document.getElementById("record-summary").textContent = P.summary;

  const actions = [];
  if (P.cvFile) actions.push(`<a class="r-btn primary" href="${esc(P.cvFile)}" download>Download CV ↓</a>`);
  actions.push(`<a class="r-btn${P.cvFile ? "" : " primary"}" href="mailto:${esc(P.email)}">Email me</a>`);
  actions.push(`<a class="r-btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
  document.getElementById("record-actions").innerHTML = actions.join("");

  document.getElementById("record-facts").innerHTML = P.facts.map(([k, v]) =>
    `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");

  const item = (e) => `
    <li class="t-item reveal">
      <div class="t-when">${e.current ? "<b>Current</b>" : ""}${esc(e.period)}</div>
      <div>
        <h3 class="t-role">${esc(e.role)}${e.todo ? '<span class="todo-flag">To fill in</span>' : ""}</h3>
        <p class="t-org">${esc(e.org)}</p>
        ${e.points?.length ? `<ul class="t-points">${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${e.tags?.length ? `<div class="t-tags">${e.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
      </div>
    </li>`;
  document.getElementById("record-experience").innerHTML = P.experience.map(item).join("");
  document.getElementById("record-education").innerHTML = P.education.map(item).join("");

  document.getElementById("record-caps").innerHTML = P.capabilities.map((c, i) => `
    <div class="cap reveal" style="transition-delay:${i * 70}ms">
      <div class="cap-icon"><svg viewBox="0 0 24 24">${ICONS[c.icon] || ICONS.chip}</svg></div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.text)}</p>
    </div>`).join("");
}
