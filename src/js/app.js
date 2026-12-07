import burger from "./functions/burger.js";
import buttonsNote from "./functions/buttonsNote.js";
import changeModalTitle from "./functions/changeModalTitle.js";
import inputmask from "./functions/inputmask.js";
import map from "./functions/maps.js";
import mediaAdaptive from "./functions/mediaAdaptive.js";
import more from "./functions/more.js";
import offsetHead from "./functions/offsetHead.js";
import sliders from "./functions/sliders.js";
import spoller from "./functions/spollers.js";
import tab from "./functions/tab.js";

document.addEventListener("DOMContentLoaded", () => {
  burger();
  buttonsNote();
  changeModalTitle();
  inputmask();
  map();
  mediaAdaptive();
  spoller();
  tab();
  sliders();
  more();
  offsetHead();

  Fancybox.bind("[data-fancybox]", {
    closeButton: false,
    on: {
      destroy: (instance) => {
        const id = instance.getSlide().src;

        if (id.includes("#modal")) {
          const modal = document.querySelector(id);
          const inputNote = modal.querySelector(".input-note");
          const modalTitle = modal.querySelector(".modal__title[data-text]");

          if (inputNote) inputNote.value = "";
          if (modalTitle) modalTitle.textContent = modalTitle.dataset.text;
        }
      },
    },
  });

  Fancybox.bind('[data-fancybox][href="#modal-brone"]', {
    closeButton: false,
    mainClass: "fancybox-right",
  });
});
