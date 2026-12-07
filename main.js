(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const slides = Array.from(document.querySelectorAll('[data-slide]'));
  const dots = Array.from(document.querySelectorAll('[data-slide-to]'));
  const currentSlide = document.getElementById('current-slide');
  const previousButton = document.querySelector('[data-slider-prev]');
  const nextButton = document.querySelector('[data-slider-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeSlide = 0;
  let sliderTimer = null;

  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeSlide;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
      slide.inert = !isActive;
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeSlide;
      dot.classList.toggle('is-active', isActive);
      if (isActive) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    if (currentSlide) currentSlide.textContent = String(activeSlide + 1).padStart(2, '0');
  }

  function startSlider() {
    if (reducedMotion || slides.length < 2 || document.hidden) return;
    window.clearInterval(sliderTimer);
    sliderTimer = window.setInterval(() => showSlide(activeSlide + 1), 7000);
  }

  previousButton?.addEventListener('click', () => { showSlide(activeSlide - 1); startSlider(); });
  nextButton?.addEventListener('click', () => { showSlide(activeSlide + 1); startSlider(); });
  dots.forEach((dot) => dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.slideTo));
    startSlider();
  }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.clearInterval(sliderTimer);
    else startSlider();
  });
  startSlider();

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-navigation');

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    navigation?.classList.toggle('is-open', !isOpen);
  });

  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('is-open');
  }));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const text = [
      'Olá, Via Q! Gostaria de conversar sobre um projeto.',
      '',
      'Nome: ' + name,
      'E-mail: ' + email,
      phone ? 'Celular: ' + phone : '',
      'Mensagem: ' + message
    ].filter(Boolean).join('\n');
    const whatsappNumber = document.body.dataset.whatsapp || '5594991634182';
    window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
