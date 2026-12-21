/* Harsh Kumar Sahu | introduction page
   Theme switch, mobile menu, active section, header border, copy phone number. */

(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const themeBtn = document.querySelector('.theme-toggle');
  const navBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const navLinks = [...nav.querySelectorAll('a')];
  const copyBtn = document.querySelector('.copy-btn');
  const yearEl = document.getElementById('year');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  // Footer year is always current
  yearEl.textContent = new Date().getFullYear();

  // Theme: a saved choice wins, otherwise follow the device setting
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);
  const paintThemeButton = () => {
    themeBtn.textContent = isDark() ? 'Light mode' : 'Dark mode';
  };

  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (err) {
    // Storage is blocked; use the device setting
  }
  if (saved) root.dataset.theme = saved;
  paintThemeButton();

  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch (err) {
      // Not saved, but the theme still changes for this visit
    }
    paintThemeButton();
  });

  systemDark.addEventListener('change', () => {
    if (!root.dataset.theme) paintThemeButton();
  });

  // Mobile menu
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    navBtn.setAttribute('aria-expanded', String(open));
    navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  navBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

  // Header border appears once the page scrolls
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.removeAttribute('aria-current'));
      const active = navLinks.find((link) => link.getAttribute('href') === `#${entry.target.id}`);
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean)
    .forEach((section) => observer.observe(section));

  // Copy the phone number
  const copyLabel = copyBtn.textContent;
  const showResult = (text) => {
    copyBtn.textContent = text;
    setTimeout(() => {
      copyBtn.textContent = copyLabel;
    }, 1800);
  };

  const fallbackCopy = (text) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    area.remove();
    return ok;
  };

  copyBtn.addEventListener('click', async () => {
    const number = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(number);
      showResult('Copied');
    } catch (err) {
      showResult(fallbackCopy(number) ? 'Copied' : 'Copy failed');
    }
  });
})();