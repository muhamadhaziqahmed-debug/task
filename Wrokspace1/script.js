document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navbarLinks = document.getElementById('navbar-links');

  if (!navbar || !menuToggle || !navbarLinks) {
    return;
  }

  const closeMenu = () => {
    navbar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    navbar.classList.toggle('open');
  });

  navbarLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  // Close on outside click (mobile only)
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && navbar.classList.contains('open') && !navbar.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbar.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Reset state if resized past the mobile breakpoint while open
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navbar.classList.contains('open')) {
      closeMenu();
    }
  });
});
