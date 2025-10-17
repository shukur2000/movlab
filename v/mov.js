// Simple slider dot active switcher
const dots = document.querySelectorAll(".dot");

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    document.querySelector(".dot.active").classList.remove("active");
    dot.classList.add("active");
    // You can extend this to actually change background images
    console.log(`Slide ${index + 1} clicked`);
  });
});
