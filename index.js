const menuButton = document.getElementById('menuButton');
const mobileMenu = document.getElementById('mobileMenu');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

function closeMenu() {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const willOpen = mobileMenu.hidden;
  mobileMenu.hidden = !willOpen;
  menuButton.setAttribute('aria-expanded', String(willOpen));
  menuButton.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', willOpen);
});

mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    closeMenu();
    menuButton.focus();
  }
});

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px' });
  reveals.forEach(element => observer.observe(element));
} else {
  reveals.forEach(element => element.classList.add('is-visible'));
}

document.querySelectorAll('.faq-list details').forEach(item => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-list details').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const status = document.getElementById('formStatus');
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  const firstName = new FormData(contactForm).get('firstName');
  status.textContent = `Thanks, ${firstName}. Your request is ready—we'll be in touch within one business day.`;
  contactForm.reset();
});

newsletterForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!newsletterForm.checkValidity()) return newsletterForm.reportValidity();
  document.getElementById('newsletterStatus').textContent = "You're on the list. Thank you.";
  newsletterForm.reset();
});