(() => {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.dataset.open = String(open);
  };

  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });
  menu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  if (location.hostname === 'scrapetoken.com' || location.hostname === 'www.scrapetoken.com') {
    const analytics = document.createElement('script');
    analytics.defer = true;
    analytics.dataset.domain = 'scrapetoken.com';
    analytics.src = 'https://plausible.io/js/script.js';
    document.head.append(analytics);
  }
})();
