/**
 * Active section scroll-spy and accessible full-screen mobile drawer menu.
 */

import { OBSERVER_CONFIG } from '../constants.js';
import { qs, qsa } from '../utils/dom.js';

export const initNavigation = () => {
    const navLinks = qsa('.nav-link');
    const trackedSections = qsa('main section[id], footer[id]');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.dataset.section === activeId);
            });
        });
    }, { rootMargin: OBSERVER_CONFIG.sectionMargin, threshold: 0 });

    trackedSections.forEach((section) => sectionObserver.observe(section));

    const menuToggle = qs('.menu-toggle');
    const mobileMenu = qs('#mobile-menu');
    const mobileLinks = qsa('.mobile-nav-link');

    const setMenuOpen = (open) => {
        if (!menuToggle || !mobileMenu) return;
        document.body.classList.toggle('menu-open', open);
        mobileMenu.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuToggle?.addEventListener('click', () => {
        setMenuOpen(!document.body.classList.contains('menu-open'));
    });

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    return { closeMenu: () => setMenuOpen(false) };
};
