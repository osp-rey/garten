export default function anchors() {
  const sect = document.querySelector(".s-anchors");

  if (sect) {
    const slider = sect.querySelector(".s-anchors__slider");
    const items = sect.querySelectorAll(".s-anchors__item");

    const options = {
      root: null,
      rootMargin: "0px",
      scrollMargin: "0px",
      threshold: 0.01,
    };

    const blocks = [];

    if (items.length) {
      items.forEach((item) => {
        const id = item.getAttribute("href");
        if (id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;

        blocks.push(target);

        item.addEventListener("click", (e) => {
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: y,
            behavior: "smooth",
          });
        });
      });
    }

    const swiper = new Swiper(slider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 40,
      breakpoints: {
        1026: {
          slidesPerView: "auto",
          spaceBetween: 70,
        },
        768: {
          slidesPerView: "auto",
          spaceBetween: 50,
        },
      },
    });

    blocks.forEach((block, index) => {
      function callback(entries, observer) {
        entries.forEach((entry) => {
          const target = entry.target;

          if (entry.isIntersecting) {
            const item = Array.from(items).find(
              (i) => i.getAttribute("href") === "#" + target.id,
            );
            items.forEach((i) => i.classList.remove("_active"));
            item.classList.add("_active");
            swiper.slideTo(index)
          }
        });
      }

      const observer = new IntersectionObserver(callback, options);

      observer.observe(block);
    });

    updateTop();
    window.visualViewport.addEventListener("resize", updateTop);
    window.visualViewport.addEventListener("scroll", updateTop);

    function updateTop() {
      const headerHeight = document.querySelector(".header").clientHeight;
      sect.style.top = `${headerHeight}px`;
    }
  }
}
