export default function handleSubmitCf7() {
  const forms = document.querySelectorAll(".wpcf7");
  if (forms.length) {
    forms.forEach((el) => {
      el.addEventListener("wpcf7mailsent", () => {
        Fancybox.close();
        Fancybox.show([{ type: "inline", src: "#modal-thank" }]);
      });
    });
  }
}
