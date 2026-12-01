const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (toggle && mobileNav) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    mobileNav.hidden = isOpen;
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    mobileNav.hidden = true;
  }));
}
document.querySelector('#year').textContent = new Date().getFullYear();

const impactCounters = document.querySelectorAll('[data-count-to]');
if (impactCounters.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const formatter = new Intl.NumberFormat('en-US');
  const animateCounter = (element) => {
    const target = Number(element.dataset.countTo);
    const prefix = element.dataset.countPrefix || '';
    const suffix = element.dataset.countSuffix || '';
    const duration = 1800;
    let startTime;

    const update = (time) => {
      if (startTime === undefined) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${prefix}${formatter.format(Math.round(target * eased))}${suffix}`;
      if (progress < 1) requestAnimationFrame(update);
    };

    element.textContent = `${prefix}0${suffix}`;
    requestAnimationFrame(update);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animateCounter(entry.target);
      });
    }, { threshold: 0.2 });
    impactCounters.forEach((counter) => observer.observe(counter));
  } else {
    impactCounters.forEach(animateCounter);
  }
}
