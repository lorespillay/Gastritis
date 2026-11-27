// Reemplaza estos valores por los datos confirmados antes de publicar.
const contactInfo = {
  phoneDisplay: "+51 999 999 999",
  phoneLink: "+51999999999",
  whatsappNumber: "51999999999",
  address: "[Dirección provisional por confirmar]",
  hours: "[Horario provisional por confirmar]"
};

document.querySelectorAll('[data-contact="phone"]').forEach((link) => {
  link.href = `tel:${contactInfo.phoneLink}`;
});

document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
  link.href = `https://wa.me/${contactInfo.whatsappNumber}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

document.querySelectorAll('[data-contact-text="phone"]').forEach((element) => {
  element.textContent = contactInfo.phoneDisplay;
});
document.querySelectorAll('[data-contact-text="whatsapp"]').forEach((element) => {
  element.textContent = contactInfo.phoneDisplay;
});
document.querySelectorAll('[data-contact-link="phone"]').forEach((link) => {
  link.href = `tel:${contactInfo.phoneLink}`;
});
document.querySelectorAll('[data-contact-link="whatsapp"]').forEach((link) => {
  link.href = `https://wa.me/${contactInfo.whatsappNumber}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});
document.querySelector('[data-contact-text="address"]').textContent = contactInfo.address;
document.querySelector('[data-contact-text="hours"]').textContent = contactInfo.hours;
document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  siteNav.classList.toggle('is-open', isOpen);
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
