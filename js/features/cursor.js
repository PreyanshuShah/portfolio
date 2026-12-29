/**
 * Custom magnetic cursor dot & trailing ring (desktop fine-pointer devices only).
 */

import { CANVAS_CONFIG } from '../constants.js';
import { isFinePointer, prefersReducedMotion, qs } from '../utils/dom.js';

export const initCursor = () => {
    if (!isFinePointer() || prefersReducedMotion()) return;

    const dot = qs('.cursor-dot');
    const ring = qs('.cursor-ring');
    const label = qs('.cursor-label');
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;
        document.body.classList.remove('cursor-hidden');
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        document.body.classList.add('cursor-hidden');
    });

    const animateRing = () => {
        rx += (mx - rx) * CANVAS_CONFIG.cursorLerp;
        ry += (my - ry) * CANVAS_CONFIG.cursorLerp;
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
        requestAnimationFrame(animateRing);
    };
    animateRing();

    document.addEventListener('mouseover', (e) => {
        const labeledTarget = e.target.closest('[data-cursor]');
        const interactive = e.target.closest('a, button, [role="button"]');
        if (labeledTarget) {
            document.body.classList.add('cursor-labeled');
            document.body.classList.remove('cursor-hover');
            if (label) label.textContent = labeledTarget.dataset.cursor;
        } else if (interactive) {
            document.body.classList.add('cursor-hover');
            document.body.classList.remove('cursor-labeled');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('[data-cursor], a, button, [role="button"]')) {
            document.body.classList.remove('cursor-labeled', 'cursor-hover');
        }
    });
};
