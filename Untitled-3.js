// Carousel Script
const slides = document.querySelectorAll('.slide');
const slideDots = document.querySelectorAll('input[name="slide"]');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? 'block' : 'none';
  });
  slideDots.forEach((dot, i) => {
    dot.checked = i === index;
  });
}

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

showSlide(currentSlide);