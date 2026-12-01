/* detail.js: project detail sheets. Shares The Lab's light/dark choice. */
(function () {
  let saved = null;
  try { saved = localStorage.getItem("lab-theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.body.classList.toggle("lab-dark", dark);

  document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    const btn = document.getElementById("lab-theme");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(dark));
    btn.addEventListener("click", () => {
      const on = !document.body.classList.contains("lab-dark");
      document.body.classList.toggle("lab-dark", on);
      btn.setAttribute("aria-pressed", String(on));
      try { localStorage.setItem("lab-theme", on ? "dark" : "light"); } catch (e) {}
    });
  });
})();
