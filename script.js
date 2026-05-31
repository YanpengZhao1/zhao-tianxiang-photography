const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".photo-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filters.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    cards.forEach((card) => {
      const shouldShow = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const opacity = Math.min(window.scrollY / 240, 1);
    header.style.background = `rgba(5, 6, 6, ${0.22 + opacity * 0.74})`;
    header.style.backdropFilter = opacity > 0.08 ? "blur(18px)" : "none";
  },
  { passive: true },
);
