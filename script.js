document.addEventListener("DOMContentLoaded", () => {
  // Skill category filter: selected = solid primary + ✓, others = outline
  const filterBtns = document.querySelectorAll("[data-filter]");
  const skillCards = document.querySelectorAll("[data-category]");
  const countEl = document.getElementById("skill-count");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => {
      const active = b === btn;
      ["bg-blue-500", "border-blue-500", "text-white"].forEach(c => b.classList.toggle(c, active));
      b.classList.toggle("btn-outline", !active);
      b.classList.toggle("shadow-lg", active);
      ["ring-2", "ring-blue-500", "ring-offset-2", "ring-offset-base-100"].forEach(c => b.classList.toggle(c, active));
      b.setAttribute("aria-pressed", active);
      const check = b.querySelector(".filter-check");
      if (check) check.textContent = active ? "✓ " : "";
    });
    let shown = 0;
    skillCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "" : "none";
      if (show) shown++;
    });
    if (countEl) countEl.textContent = filter === "all" ? `Showing all ${shown} skills` : `Showing ${shown} ${btn.textContent.replace(/✓|\d+/g, "").trim()} skills`;
  }));

  // Highlight current page in dock
  const norm = p => p.replace(/^\//, "") || "index.html";
  const current = norm(window.location.pathname);
  document.querySelectorAll(".dock a").forEach(link => {
    if (norm(new URL(link.href, location.origin).pathname) === current) { link.classList.add("dock-active"); link.setAttribute("aria-current", "page"); }
  });
});
