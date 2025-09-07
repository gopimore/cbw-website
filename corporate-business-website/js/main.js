// Interactivity for CBW
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('#nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      links.classList.toggle('show');
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const el = document.querySelector(id);
        if (el) { e.preventDefault(); el.scrollIntoView({behavior: 'smooth'}); }
      }
    });
  });
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const status = document.getElementById('formMessage');
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || message.length < 10) {
        status.textContent = 'Please provide your name, a valid email, and at least 10 characters in the message.';
        status.style.color = 'crimson';
        return;
      }
      status.textContent = 'Thanks! Your message was sent.';
      status.style.color = 'green';
      form.reset();
    });
  }
  const figures = document.querySelectorAll('.gallery figure');
  const lightbox = document.getElementById('lightbox');
  const lightImg = document.getElementById('lightbox-img');
  const lightCap = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  function openLightbox(img, caption){
    if (!lightbox) return;
    lightImg.src = img.src;
    lightImg.alt = img.alt;
    lightCap.textContent = caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeLightbox(){
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  figures.forEach(fig => {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption')?.textContent || img?.alt || '';
    fig.addEventListener('click', () => openLightbox(img, cap));
    fig.addEventListener('keydown', (e) => { if (e.key === 'Enter') openLightbox(img, cap); });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
});