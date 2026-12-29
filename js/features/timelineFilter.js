/**
 * Segmented filter tabs with sliding active indicator for the vertical timeline.
 */

import { qs, qsa } from '../utils/dom.js';

export const initTimelineFilter = (onFilterChange) => {
    const tabGroup = qs('.segmented-tabs');
    const tabs = qsa('.seg-tab');
    const slider = qs('.tab-slider');
    const entries = qsa('.tl-entry');

    const moveSlider = (activeTab) => {
        if (!slider || !tabGroup || !activeTab) return;
        slider.style.width = `${activeTab.offsetWidth}px`;
        slider.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    const initialActive = qs('.seg-tab.is-active');
    if (initialActive) {
        requestAnimationFrame(() => moveSlider(initialActive));
        window.addEventListener('resize', () => moveSlider(qs('.seg-tab.is-active')));
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const kind = tab.dataset.timelineFilter;
            tabs.forEach((other) => {
                const isActive = other === tab;
                other.classList.toggle('is-active', isActive);
                other.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            moveSlider(tab);

            entries.forEach((entry) => {
                const visible = kind === 'all' || entry.dataset.kind === kind;
                entry.classList.toggle('is-hidden', !visible);
            });

            if (typeof onFilterChange === 'function') {
                requestAnimationFrame(onFilterChange);
            }
        });
    });
};
