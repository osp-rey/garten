export default function sliders() {
  const sNavSliders = document.querySelectorAll(".s-nav");

  if (sNavSliders.length) {
    sNavSliders.forEach((nav) => {
      const swiper = new Swiper(nav, {
        speed: 900,
        slidesPerView: "auto",
        spaceBetween: 40,
        breakpoints: {
          1366: {
            slidesPerView: "auto",
            spaceBetween: 70,
          },
          1026: {
            slidesPerView: "auto",
            spaceBetween: 50,
          },
        },
      });
    });
  }
}
