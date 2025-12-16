// Año automático
document.getElementById("year").textContent = new Date().getFullYear();

// Slider
const slides = document.querySelectorAll(".slide");
let index = 0;

document.querySelector(".next").onclick = () => changeSlide(1);
document.querySelector(".prev").onclick = () => changeSlide(-1);

function changeSlide(dir) {
  slides[index].classList.remove("active");
  index = (index + dir + slides.length) % slides.length;
  slides[index].classList.add("active");
}

// Animaciones al hacer scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".section, .card, .stat").forEach(el => {
  el.style.animationPlayState = "paused";
  observer.observe(el);
});
