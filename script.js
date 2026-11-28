// Pequeños detalles de interacción: navegación suave y aparición sutil al hacer scroll.
document.documentElement.classList.add('js-enabled');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.memory-card, .story-text p, .answer-copy p, .date-block').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
