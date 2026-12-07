// Adapted from Tabi static/js/themeSwitcher.js.
// SPDX-License-Identifier: MIT

const themeSwitcher = document.querySelector('.theme-switcher');
const themeResetter = document.querySelector('.theme-resetter');
const themeControls = document.querySelector('.theme-switcher-wrapper');

let currentTheme = themeRoot.getAttribute('data-theme');
let hasCustomTheme = getStoredTheme() !== null;

function updateThemeControls() {
    themeSwitcher?.setAttribute('aria-pressed', currentTheme === 'dark');
    if (themeResetter) themeResetter.hidden = !hasCustomTheme;
}

function setTheme(theme, saveToLocalStorage = false) {
    applyTheme(theme);
    currentTheme = theme;
    hasCustomTheme = saveToLocalStorage;
    updateThemeControls();

    try {
        if (saveToLocalStorage) {
            localStorage.setItem('theme', theme);
        } else {
            localStorage.removeItem('theme');
        }
    } catch {
        // The active preference still works when browser storage is unavailable.
    }

    // Dispatch Tabi's event for integrations that follow the site's theme.
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
}

function resetTheme() {
    setTheme(getSystemThemePreference());
    themeSwitcher?.focus();
}

function switchTheme() {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
}

themeSwitcher?.addEventListener('click', switchTheme);
themeResetter?.addEventListener('click', resetTheme);

function followSystemTheme() {
    const systemTheme = getSystemThemePreference();
    if (!hasCustomTheme && currentTheme !== systemTheme) {
        setTheme(systemTheme);
    }
}

lightThemeQuery.addEventListener('change', followSystemTheme);
darkThemeQuery.addEventListener('change', followSystemTheme);

updateThemeControls();
if (themeControls) themeControls.hidden = false;
