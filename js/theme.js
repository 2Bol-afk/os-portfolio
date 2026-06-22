const html = document.documentElement;
const KEY = 'portfolio-theme';

function setTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(KEY, theme);
}

export function initTheme() {
  const stored = localStorage.getItem(KEY);
  setTheme(stored || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  document.getElementById('themeToggle').addEventListener('click', () => {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}
