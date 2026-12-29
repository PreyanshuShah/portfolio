/**
 * One-click email copy button with confirmation feedback.
 */

import { TIMINGS } from '../constants.js';
import { copyToClipboard, qs } from '../utils/dom.js';

export const initEmailCopy = () => {
    const copyBtn = qs('#copy-email-btn');
    if (!copyBtn) return;

    const copyText = qs('.copy-text', copyBtn);
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email;
        if (!email) return;

        const ok = await copyToClipboard(email);
        if (!ok) return;

        copyBtn.classList.add('is-copied');
        if (copyText) copyText.textContent = 'Copied ✓';

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            if (copyText) copyText.textContent = 'Copy Email';
        }, TIMINGS.copyResetMs);
    });
};
