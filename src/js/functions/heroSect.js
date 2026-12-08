export default function heroSect() {
  const sect = document.querySelector(".s-hero");

  if (sect) {
    const plug = sect.querySelector(".s-hero__plug");
    if (!plug) return;
    
    updateHeight();
    
    window.visualViewport.addEventListener("resize", updateHeight);
    window.visualViewport.addEventListener("scroll", updateHeight);
    
    function updateHeight() {
      const headerHeight = document.querySelector(".header-f").clientHeight;
      plug.style.minHeight = `${headerHeight}px`;
    }
  }
}
