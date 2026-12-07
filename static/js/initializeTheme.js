// Adapted from Tabi static/js/initializeTheme.js.
// SPDX-License-Identifier: MIT

const themeRoot = document.documentElement;
const defaultTheme = themeRoot.getAttribute('data-theme');
const lightThemeQuery = window.matchMedia('(prefers-color-scheme: light)');
const darkThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
const highlightStyles = document.querySelectorAll('[data-highlight-theme]');

function getSystemThemePreference() {
    if (darkThemeQuery.matches) return 'dark';
    if (lightThemeQuery.matches) return 'light';
    return defaultTheme;
}

function getStoredTheme() {
    try {
        const theme = localStorage.getItem('theme');
        return theme === 'dark' || theme === 'light' ? theme : null;
    } catch {
        return null;
    }
}

function applyTheme(theme) {
    themeRoot.setAttribute('data-theme', theme);
    for (const stylesheet of highlightStyles) {
        stylesheet.media = stylesheet.dataset.highlightTheme === theme ? 'all' : 'not all';
    }
}

applyTheme(getStoredTheme() || getSystemThemePreference());
