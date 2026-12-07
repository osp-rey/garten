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

  const gallerySliders = document.querySelectorAll(".s-gallery__slider");

  if (gallerySliders.length) {
    gallerySliders.forEach((slider) => {
      const swiper = new Swiper(slider, {
        speed: 1200,
        spaceBetween: 2,
        slidesPerView: "auto",
        autoplay: {
          delay: 6000,
        },
        pagination: {
          el: ".s-gallery .slider-pagination",
          clickable: true,
        },
        navigation: {
          prevEl: ".s-gallery .slider-arrow._prev",
          nextEl: ".s-gallery .slider-arrow._next",
        },
      });
    });
  }

  const productSlider = document.querySelector(".s-product__slider");

  if (productSlider) {
    const swiper = new Swiper(productSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 2,
      autoplay: {
        delay: 5500
      },
      pagination: {
        el: ".s-product .slider-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".s-product .slider-arrow._prev",
        nextEl: ".s-product .slider-arrow._next",
      },
    });
  }
}
