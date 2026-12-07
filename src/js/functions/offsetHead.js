export default function offsetHead() {
  const items = document.querySelectorAll("._offset-head");

  if (items) {
    function handlerOffset() {
      const header = document.querySelector(".header");
      if (!header) return;
      const headerHeight = header.clientHeight;

      items.forEach((item) => {
        item.style.top = `${headerHeight + 15}px`;
        item.classList.add("_offset-head-made");
      });
    }

    handlerOffset();
    window.visualViewport.addEventListener("resize", handlerOffset);
    window.visualViewport.addEventListener("scroll", handlerOffset);
  }
}
