/* ================================================
   app.js: sheet router, plotter transition, renderers
   Sheets: landing | lab | gallery | office  (URL hash)
   ================================================ */

const WORLDS = ["landing", "lab", "gallery", "office"];
const TITLES = {
  landing: "Ádám Csapody",
  lab: "The Lab | Ádám Csapody",
  gallery: "The Gallery | Ádám Csapody",
  office: "The Office | Ádám Csapody",
};
// old links keep working
const LEGACY = { about: "lab", projects: "lab", skills: "lab", contact: "lab", record: "office" };
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = null;

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderLab();
  renderGallery();
  renderOffice();
  initLightbox();

  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-go]");
    if (!link || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const world = link.dataset.go;
    if (world === current) return window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", world === "landing" ? location.pathname : "#" + world);
    go(world);
  });
  window.addEventListener("popstate", () => go(fromHash()));

  initLabTheme();
  go(fromHash(), { instant: true });
});

// ── The Lab: light or dark sheet (remembered; follows the system until chosen) ──
function initLabTheme() {
  const btn = document.getElementById("lab-theme");
  let saved = null;
  try { saved = localStorage.getItem("lab-theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const apply = (on) => {
    document.body.classList.toggle("lab-dark", on);
    btn.setAttribute("aria-pressed", String(on));
  };
  apply(dark);
  btn.addEventListener("click", () => {
    const on = !document.body.classList.contains("lab-dark");
    try { localStorage.setItem("lab-theme", on ? "dark" : "light"); } catch (e) {}
    plot(() => apply(on));
  });
}

function fromHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (WORLDS.includes(h)) return h;
  return LEGACY[h] || "landing";
}

// ── Changing sheets: a plotter line sweeps down and prints the new one ──
function go(world, { instant = false } = {}) {
  if (world === current) return;

  const swap = () => {
    document.querySelectorAll(".world").forEach((el) => { el.hidden = el.dataset.worldId !== world; });
    document.body.dataset.world = world;
    document.title = TITLES[world];
    document.querySelectorAll(".tb-sheet").forEach((a) => {
      const on = a.dataset.go === world;
      a.classList.toggle("is-active", on);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    current = world;
  };

  if (instant) return swap();
  plot(swap);
}

// Runs `change` behind the plotter sweep (or a quick fade without View Transitions)
function plot(change) {
  const root = document.documentElement;
  if (reducedMotion) return change();
  if (document.startViewTransition) {
    root.classList.add("plotting");
    const t = document.startViewTransition(() => { change(); root.classList.add("plot-end"); });
    t.finished.finally(() => root.classList.remove("plotting", "plot-end"));
  } else {
    let veil = document.querySelector(".fade-veil");
    if (!veil) { veil = document.createElement("div"); veil.className = "fade-veil"; document.body.append(veil); }
    veil.classList.add("on");
    setTimeout(() => { change(); requestAnimationFrame(() => veil.classList.remove("on")); }, 300);
  }
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ═════════════ SHEET 1: THE LAB ═════════════
function renderLab() {
  const list = document.getElementById("lab-projects");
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
    const shown = PROJECTS.filter((p) => tag === "All" || p.tags.includes(tag));
    list.innerHTML = shown.map((p) => {
      const ref = "U" + (PROJECTS.indexOf(p) + 1);
      const href = p.page ? esc(p.page) : null;
      const title = href ? `<a href="${href}">${esc(p.title)}</a>` : esc(p.title);
      const shot = p.image
        ? (href ? `<a class="lab-shot" href="${href}" tabindex="-1">` : `<div class="lab-shot">`) +
          `<img src="${esc(p.image)}" alt="" loading="lazy">` +
          (p.hoverImage ? `<img class="lab-shot-alt" src="${esc(p.hoverImage)}" alt="" loading="lazy">` : "") +
          (href ? `</a>` : `</div>`)
        : `<div></div>`;
      return `
        <article class="lab-proj">
          <span class="lab-ref">${ref}</span>
          <div>
            <h3>${title}</h3>
            <p>${esc(p.description)}</p>
            <p class="lab-tags">${p.tags.map(esc).join(", ")}</p>
            ${href ? `<a class="lab-open" href="${href}">Read the build notes</a>` : ""}
            ${(p.links || []).map((l) => `<a class="lab-open" href="${esc(l.url)}">${esc(l.label)}</a>`).join(" ")}
          </div>
          ${shot}
        </article>`;
    }).join("") || `<p class="lab-note">No projects use that tool yet.</p>`;
  }
  draw("All");

  document.getElementById("lab-bom").innerHTML = `
    <thead><tr><th>Item</th><th>Group</th><th>Qty</th><th>Parts</th></tr></thead>
    <tbody>${SKILLS.map((g, i) => `
      <tr><td>${i + 1}</td><td>${esc(g.category)}</td><td>${g.items.length}</td><td>${g.items.map(esc).join(", ")}</td></tr>`).join("")}
    </tbody>`;
}

// ═════════════ SHEET 2: THE GALLERY ═════════════
const FLAT = [];

function renderGallery() {
  const total = SERIES.reduce((n, s) => n + s.photos.length, 0);
  const yearsOf = (photos) => {
    const y = photos.map((p) => p.date.slice(0, 4)).filter(Boolean).sort();
    return y.length ? (y[0] === y.at(-1) ? y[0] : `${y[0]}–${y.at(-1)}`) : "";
  };
  document.getElementById("gallery-intro").textContent =
    `${total} photographs from Budapest, Slovenia, Dubai and the American Southwest, ${yearsOf(SERIES.flatMap((s) => s.photos))}. Shot on a Canon EOS 750D and, since 2024, an EOS R8.`;

  document.getElementById("contact-sheet").innerHTML = SERIES.map((s) => `
    <button class="cs-frame" data-series="${s.id}">
      <span class="cs-img"><img src="assets/photos/thumb/${s.photos[0].id}.jpg" alt="" loading="lazy"></span>
      <span class="cs-meta"><b>${esc(s.name)}</b><span>${s.photos.length}</span></span>
    </button>`).join("");

  const nav = document.getElementById("gallery-nav");
  nav.innerHTML = SERIES.map((s) => `<button class="g-link" data-series="${s.id}">${esc(s.name)}</button>`).join("");

  document.getElementById("gallery-chapters").innerHTML = SERIES.map((s) => {
    const items = s.photos.map((p) => {
      const idx = FLAT.push({ ...p, series: s.name }) - 1;
      return `
        <figure class="jitem" style="--r:${(p.w / p.h).toFixed(4)}">
          <button data-photo="${idx}" aria-label="Open ${esc(p.title)}">
            <img src="assets/photos/thumb/${p.id}.jpg" alt="${esc(p.title)}" loading="lazy" decoding="async" class="loading" onload="this.classList.remove('loading')">
          </button>
          <figcaption>${esc(p.title)}</figcaption>
        </figure>`;
    }).join("");
    return `
      <section class="chapter" id="series-${s.id}" data-series="${s.id}">
        <header class="chapter-head">
          <h2>${esc(s.name)}</h2>
          <p>${esc(s.description)} <span>${s.photos.length} photographs, ${yearsOf(s.photos)}.</span></p>
        </header>
        <div class="jgrid">${items}</div>
      </section>`;
  }).join("");

  document.querySelector(".world-gallery").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-series]");
    if (!b) return;
    document.getElementById("series-" + b.dataset.series).scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      nav.querySelectorAll(".g-link").forEach((l) => {
        const on = l.dataset.series === e.target.dataset.series;
        l.classList.toggle("is-active", on);
        if (on) nav.scrollTo({ left: l.offsetLeft - 24, behavior: "smooth" });
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".chapter").forEach((c) => obs.observe(c));
}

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
    lb.querySelector(".lb-meta").textContent =
      `${p.series}. ${[p.camera, p.exif.replaceAll(" · ", ", ")].filter(Boolean).join(", ")}`;
    lb.querySelector(".lb-count").textContent = `${i + 1} of ${FLAT.length}`;
    [i + 1, i - 1].forEach((k) => { new Image().src = `assets/photos/full/${FLAT[(k + FLAT.length) % FLAT.length].id}.jpg`; });
  };
  const open = (n) => { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; show(n); lb.querySelector(".lb-close").focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus?.focus(); };

  document.addEventListener("click", (e) => { const b = e.target.closest("[data-photo]"); if (b) open(+b.dataset.photo); });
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

// ═════════════ SHEET 3: THE OFFICE ═════════════
function renderOffice() {
  const P = PROFILE;
  document.getElementById("office-headline").textContent = P.headline;
  document.getElementById("office-summary").textContent = P.summary;

  const actions = [];
  if (P.cvFile) actions.push(`<a class="o-btn primary" href="${esc(P.cvFile)}" download>Download CV</a>`);
  actions.push(`<a class="o-btn${P.cvFile ? "" : " primary"}" href="mailto:${esc(P.email)}">Email me</a>`);
  actions.push(`<a class="o-btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  document.getElementById("office-actions").innerHTML = actions.join("");

  document.getElementById("office-card").innerHTML =
    `<span class="card-name">Csapody, Ádám</span><dl>${P.card.map(([k, v]) =>
      `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

  const item = (e) => `
    <li class="l-item">
      <div class="l-when">${esc(e.period)}${e.kind ? `<small>${esc(e.kind)}</small>` : ""}</div>
      <div>
        <h3>${e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.role)}</a>` : esc(e.role)}${e.todo ? '<span class="todo-flag">To fill in</span>' : ""}</h3>
        <p class="l-org">${esc(e.org)}</p>
        ${e.points?.length ? `<ul class="l-points">${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${e.tags?.length ? `<p class="l-tags">${e.tags.map(esc).join(", ")}</p>` : ""}
      </div>
    </li>`;
  document.getElementById("office-experience").innerHTML = P.experience.map(item).join("");
  document.getElementById("office-education").innerHTML = P.education.map(item).join("");
  document.getElementById("office-research").innerHTML = (P.research || []).map(item).join("");
  document.getElementById("office-caps").innerHTML = P.capabilities.map((c) =>
    `<li><b>${esc(c.title)}</b><span>${esc(c.text)}</span></li>`).join("");
}
