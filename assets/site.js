const yearEl = document.getElementById("year");
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projectItems = Array.from(document.querySelectorAll(".project-item"));
const skillItems = Array.from(document.querySelectorAll(".skill-item"));

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      const shouldShow = filter === "all" || category === filter;
      item.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const animateSkill = (skillItem) => {
  const bar = skillItem.querySelector(".progress-bar");
  const level = skillItem.getAttribute("data-level");

  if (!bar || !level) return;

  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-label", `${level}%`);
  bar.setAttribute("aria-valuenow", level);
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");

  // Force a reflow so the browser registers width:0 before we
  // change it — otherwise the transition can get skipped and the
  // bar just "snaps" straight to its final width.
  bar.style.width = "0%";
  bar.getBoundingClientRect();

  requestAnimationFrame(() => {
    bar.style.width = `${level}%`;
    bar.textContent = `${level}%`;
  });
};

// NOTE: removed the eager `skillItems.forEach(animateSkill)` call that
// used to run immediately on load — it filled the bars before the
// section was ever visible, so the IntersectionObserver's later call
// had nothing left to animate.

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkill(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 },
  );

  skillItems.forEach((item) => observer.observe(item));
} else {
  // Fallback for browsers without IntersectionObserver support
  skillItems.forEach(animateSkill);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".navbar-collapse");
    if (nav && nav.classList.contains("show")) {
      const collapse = window.bootstrap?.Collapse.getInstance(nav);
      collapse?.hide();
    }
  });
});