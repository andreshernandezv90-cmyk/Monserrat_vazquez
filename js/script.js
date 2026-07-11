document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 300);
  });

  // Header on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile nav
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Contact form
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const date = form.date.value;
    const message = form.message.value.trim();

    const subject = encodeURIComponent(`Solicitud de asesoría – ${service}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nTeléfono: ${phone}\nCorreo: ${email}\nServicio: ${service}\nFecha preferida: ${date || 'No especificada'}\n\nMensaje:\n${message}`
    );

    window.location.href = `mailto:hola@guadalupemonserrat.com?subject=${subject}&body=${body}`;

    note.textContent = '¡Gracias! Se abrió tu correo con la solicitud lista para enviar.';
    form.reset();
  });
});
