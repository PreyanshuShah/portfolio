/**
 * Dark / light theme toggle with localStorage persistence and theme-color sync.
 */

import { SITE_CONFIG } from '../constants.js';
import { qs } from '../utils/dom.js';

const THEME_COLORS = {
    dark: '#06070A',
    light: '#F5F5F1'
};

const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.body.classList.toggle('theme-light', isLight);
    const metaTheme = qs('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', isLight ? THEME_COLORS.light : THEME_COLORS.dark);
    }
};

export const initTheme = () => {
    const toggleBtn = qs('.theme-toggle');
    let saved = 'dark';
    try {
        saved = localStorage.getItem(SITE_CONFIG.storageKeys.theme) === 'light' ? 'light' : 'dark';
    } catch {
        saved = 'dark';
    }
    applyTheme(saved);

    toggleBtn?.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('theme-light') ? 'dark' : 'light';
        try {
            localStorage.setItem(SITE_CONFIG.storageKeys.theme, nextTheme);
        } catch {
            // Ignore storage quota / privacy mode errors
        }
        applyTheme(nextTheme);
    });
};
