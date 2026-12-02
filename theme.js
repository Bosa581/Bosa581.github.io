const themePreferenceKey = 'portfolio-theme';
const page = document.documentElement;

try {
  if (localStorage.getItem(themePreferenceKey) === 'dark') {
    page.dataset.theme = 'dark';
  }
} catch {
  // The theme still works when browser storage is unavailable.
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.theme-toggle');

  function updateLabel() {
    toggle.textContent = page.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  toggle.addEventListener('click', () => {
    const theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    page.dataset.theme = theme;
    updateLabel();

    try {
      localStorage.setItem(themePreferenceKey, theme);
    } catch {
      // Keep the current page usable without saving the choice.
    }
  });

  updateLabel();
  toggle.hidden = false;
});
