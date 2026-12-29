/**
 * Live local clock synced to Asia/Kathmandu (NPT).
 */

import { SITE_CONFIG, TIMINGS } from '../constants.js';
import { qs } from '../utils/dom.js';

export const initClock = () => {
    const timeEl = qs('#local-time');
    if (!timeEl) return;

    const update = () => {
        try {
            const fmt = new Intl.DateTimeFormat('en-GB', {
                timeZone: SITE_CONFIG.timeZone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            timeEl.textContent = `${fmt.format(new Date())} ${SITE_CONFIG.timeZoneLabel}`;
        } catch {
            timeEl.textContent = SITE_CONFIG.timeZoneLabel;
        }
    };

    update();
    window.setInterval(update, TIMINGS.clockIntervalMs);
};
