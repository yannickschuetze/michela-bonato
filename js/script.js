const menuToggle = document.querySelector('.menu-toggle');
const siteMenu = document.querySelector('#site-menu');
const siteMenuLinks = siteMenu ? siteMenu.querySelectorAll('a') : [];

// The reopening notice is the source for both displays of the temporary hours.
const hours = document.getElementById('salon-hours');
const contactHours = document.getElementById('contact-hours');
if (hours && contactHours) {
  const copy = hours.cloneNode(true);
  copy.removeAttribute('id');
  contactHours.replaceChildren(copy);
}

// On wide screens there is room for the whole price list, so every group starts open.
if (window.matchMedia('(min-width: 901px)').matches) {
  document.querySelectorAll('.price-groups details').forEach((group) => { group.open = true; });
}

if (menuToggle && siteMenu) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Menü öffnen');
    siteMenu.classList.remove('is-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      closeMenu();
      return;
    }

    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Menü schließen');
    siteMenu.classList.add('is-open');
  });

  siteMenuLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.documentElement.classList.add('menu-ready');

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}
