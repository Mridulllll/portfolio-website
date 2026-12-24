// Apply the saved theme before the page is painted.
const root = document.documentElement;
const themeKey = 'portfolio-theme';

function restoreTheme() {
    try {
        root.classList.toggle('light-mode', localStorage.getItem(themeKey) === 'light');
    } catch {
        // The toggle still works if browser storage is disabled.
    }
}

restoreTheme();

document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-btn');

    function updateButton() {
        const light = root.classList.contains('light-mode');
        button.setAttribute('aria-pressed', String(light));
        button.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    }

    updateButton();
    button.hidden = false;
    button.addEventListener('click', () => {
        const light = root.classList.toggle('light-mode');
        updateButton();
        try {
            localStorage.setItem(themeKey, light ? 'light' : 'dark');
        } catch {
            // Keep the selected theme for this page only.
        }
    });

    // A cached page may have a different theme after Back or Forward.
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            restoreTheme();
            updateButton();
        }
    });
});
