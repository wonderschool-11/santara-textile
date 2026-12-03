const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

const enquiryForm = document.getElementById('enquiry-form');
enquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const data = new FormData(enquiryForm);
  const subject = encodeURIComponent(`Santara Textile enquiry from ${data.get('name')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nCountry: ${data.get('country') || 'Not provided'}\n\nMessage:\n${data.get('message')}`
  );
  document.getElementById('form-note').textContent = 'Your email app should open with the enquiry prepared. Please send it to complete your enquiry.';
  window.location.href = `mailto:santaratextile@gmail.com?subject=${subject}&body=${body}`;
});

// Graceful image fallback: never leave broken-image icons in the layout.
// If an external image cannot load, the surrounding card displays its own
// heritage-inspired woven texture instead.
document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    img.classList.add('image-unavailable');
    img.setAttribute('aria-hidden', 'true');
    img.removeAttribute('src');
  }, { once: true });
});
