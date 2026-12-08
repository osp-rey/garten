export default function videoBg() {
  const items = document.querySelectorAll(".video-bg");

  if (items.length) {
    const options = {
      root: null,
      rootMargin: "0px",
      scrollMargin: "0px",
      threshold: 0.01,
    };

    items.forEach((item) => {
      function callback(entries, observer) {
        entries.forEach((entry) => {
          const target = entry.target;
          if (entry.isIntersecting) {
            const video = item.querySelector("video");

            if (video.dataset.src) {
              video.src = video.dataset.src;
            }

            item.classList.add("_active");

            observer.unobserve(target);
          }
        });
      }

      const observer = new IntersectionObserver(callback, options);
      observer.observe(item);
    });
  }
}
