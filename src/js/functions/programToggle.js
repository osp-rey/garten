export default function programToggle() {
  const items = document.querySelectorAll(".s-program__item");

  if (items.length && window.matchMedia("(min-width: 1200px)").matches) {
    items.forEach((item) => {
      item.addEventListener("click", () => {
        items.forEach((i) => i.classList.remove("_active"));

        item.classList.add("_active");
      });
    });
  }
}
