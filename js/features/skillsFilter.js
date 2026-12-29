/**
 * Tech stack category filtering, cursor spotlight tracking, and CDN icon fallback.
 */

import { createElement, isFinePointer, qsa } from '../utils/dom.js';

export const initSkillsFilter = () => {
    const filterButtons = qsa('.filter-btn');
    const skillItems = qsa('.skill-item');
    const coreCards = qsa('.core-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((other) => {
                const active = other === btn;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-selected', active ? 'true' : 'false');
            });

            skillItems.forEach((item) => {
                const visible = filter === 'all' || item.dataset.category === filter;
                item.classList.toggle('is-hidden', !visible);
            });
        });
    });

    if (isFinePointer()) {
        [...coreCards, ...skillItems].forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });
    }

    [...coreCards, ...skillItems].forEach((card) => {
        const img = card.querySelector('img');
        if (!img) return;
        img.addEventListener('error', () => {
            const name = card.querySelector('.skill-name, .core-name')?.textContent?.trim() || '??';
            const glyph = createElement('span', {
                className: 'skill-glyph',
                text: name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase(),
                attrs: { 'aria-hidden': 'true' }
            });
            img.replaceWith(glyph);
        }, { once: true });
    });
};
