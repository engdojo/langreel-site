const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const gallery = document.querySelector('.store-gallery');
if (gallery) {
  const controls = document.querySelector('.tour-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const rtl = getComputedStyle(gallery).direction === 'rtl';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const slides = [...gallery.children];

  function syncControls() {
    const offset = Math.abs(gallery.scrollLeft);
    previous.disabled = offset < 2;
    next.disabled = offset >= gallery.scrollWidth - gallery.clientWidth - 2;
    controls.hidden = gallery.scrollWidth <= gallery.clientWidth;
  }

  function move(direction) {
    const bounds = gallery.getBoundingClientRect();
    const distances = slides.map(slide => {
      const rect = slide.getBoundingClientRect();
      return rtl ? bounds.right - rect.right : rect.left - bounds.left;
    });
    const distance = direction > 0
      ? distances.find(value => value > 3)
      : distances.filter(value => value < -3).pop();
    if (distance !== undefined) {
      gallery.scrollBy({ left: rtl ? -distance : distance, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    }
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  gallery.addEventListener('scroll', syncControls, { passive: true });
  window.addEventListener('resize', syncControls);
  syncControls();
}
