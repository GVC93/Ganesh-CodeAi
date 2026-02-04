const toggleButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}
