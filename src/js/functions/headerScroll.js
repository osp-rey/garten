export default function headerScroll() {
  const header = document.querySelector(".header");

  if (header) {
    const headerF = document.querySelector(".header-f");

    let lastScrollTop = 0;

    let changeScroll;

    if (headerF) {
      function changeScroll() {
        let scrollTop =
          window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > headerF.clientHeight) {
          header.classList.remove("_hide");
        } else {
          header.classList.add("_hide");
        }

        lastScrollTop = scrollTop;
      }

      window.addEventListener("scroll", changeScroll);
      changeScroll();
    }
  }
}
