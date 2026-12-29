/**
 * Animated rotating role headline in the hero eyebrow.
 */

import { TIMINGS } from '../constants.js';
import { prefersReducedMotion, qsa } from '../utils/dom.js';

export const initRoleRotator = () => {
    const items = qsa('.role-item');
    if (items.length <= 1 || prefersReducedMotion()) return;

    let current = 0;
    window.setInterval(() => {
        const prev = items[current];
        prev.classList.remove('is-active');
        prev.classList.add('is-exit');

        current = (current + 1) % items.length;
        const next = items[current];
        next.classList.remove('is-exit');
        next.classList.add('is-active');

        window.setTimeout(() => prev.classList.remove('is-exit'), TIMINGS.roleExitCleanupMs);
    }, TIMINGS.roleRotateMs);
};
