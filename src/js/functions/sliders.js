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

  if (productSlider && window.matchMedia("(max-width: 1025px)").matches) {
    const swiper = new Swiper(productSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 2,
      autoplay: {
        delay: 5500,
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

  const eventsSlider = document.querySelector(".s-events__slider");

  if (eventsSlider) {
    const swiper = new Swiper(eventsSlider, {
      speed: 900,
      spaceBetween: 2,
      slidesPerView: "auto",
      autoplay: {
        delay: 6500,
      },
      pagination: {
        el: ".s-events .slider-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".s-events .slider-arrow._prev",
        nextEl: ".s-events .slider-arrow._next",
      },
      breakpoints: {
        1026: {
          spaceBetween: 20,
          slidesPerView: 3,
        },
        768: {
          spaceBetween: 10,
          slidesPerView: "auto",
        },
      },
    });
  }

  const advSlider = document.querySelector(".s-adv__slider");

  if (advSlider) {
    const swiper = new Swiper(advSlider, {
      spaceBetween: 25,
      slidesPerView: "auto",
      speed: 15000,
      watchOverflow: true,
      loop: true,
      autoplay: {
        delay: 0,
      },
      allowTouchMove: false,
      watchSlidesProgress: true,
      a11y: false,
      breakpoints: {
        1200: {
          spaceBetween: 40,
          slidesPerView: "auto",
        },
      },
    });
  }

  const programSlider = document.querySelector(".s-program__slider");

  if (programSlider && window.matchMedia("(max-width: 1199px)").matches) {
    const swiper = new Swiper(programSlider, {
      speed: 900,
      spaceBetween: 2,
      slidesPerView: "auto",
      autoplay: {
        delay: 5500,
      },
      pagination: {
        el: ".s-program .slider-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".s-program .slider-arrow._prev",
        nextEl: ".s-program .slider-arrow._next",
      },
    });
  }

  const additionSlider = document.querySelector(".s-addition__slider");

  if (additionSlider) {
    const swiper = new Swiper(additionSlider, {
      speed: 900,
      slidesPerView: "auto",
      spaceBetween: 2,
      autoplay: {
        delay: 6000,
      },
      pagination: {
        el: ".s-addition .slider-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".s-addition .slider-arrow._prev",
        nextEl: ".s-addition .slider-arrow._next",
      },
      breakpoints: {
        1026: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
      },
    });
  }
}
