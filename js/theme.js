/* ============================================
   GOVERNX - Theme Toggle (Dark/Light Mode)
   ============================================ */

// Theme management module
const ThemeManager = {
  // Key for localStorage
  STORAGE_KEY: 'governx-theme',

  // Initialize theme on page load
  init() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem(this.STORAGE_KEY);
    
    // Check for system preference if no saved theme
    if (!savedTheme) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light', false);
    } else {
      this.setTheme(savedTheme, false);
    }

    // Setup theme toggle buttons
    this.setupToggleButtons();

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(this.STORAGE_KEY)) {
        this.setTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  },

  // Set theme and update UI
  setTheme(theme, save = true) {
    const body = document.body;
    
    if (theme === 'light') {
      body.setAttribute('data-theme', 'light');
    } else {
      body.removeAttribute('data-theme');
    }

    // Update all theme toggle icons
    document.querySelectorAll('.theme-toggle, .dashboard-theme-toggle').forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
      }
    });

    // Save preference
    if (save) {
      localStorage.setItem(this.STORAGE_KEY, theme);
    }

    // Dispatch custom event for other components
    document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  },

  // Toggle between dark and light
  toggle() {
    const currentTheme = document.body.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  },

  // Setup all toggle buttons
  setupToggleButtons() {
    document.querySelectorAll('.theme-toggle, .dashboard-theme-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggle();
      });
    });
  }
};

// Initialize theme when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
});