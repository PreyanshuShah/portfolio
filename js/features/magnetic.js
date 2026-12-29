/**
 * Subtle magnetic cursor pull on primary buttons and interactive links.
 */

import { CANVAS_CONFIG } from '../constants.js';
import { isFinePointer, prefersReducedMotion, qsa } from '../utils/dom.js';

export const initMagneticButtons = () => {
    if (!isFinePointer() || prefersReducedMotion()) return;

    qsa('.magnetic').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const offsetX = e.clientX - rect.left - rect.width / 2;
            const offsetY = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${offsetX * CANVAS_CONFIG.magneticStrength}px, ${offsetY * CANVAS_CONFIG.magneticStrength}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
};
