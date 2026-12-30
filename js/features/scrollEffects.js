/**
 * Unified scroll engine: header state, progress bar, hero & project parallax,
 * timeline spine fill, and IntersectionObserver scroll reveals.
 */

import { OBSERVER_CONFIG } from '../constants.js';
import { prefersReducedMotion, qs, qsa } from '../utils/dom.js';

export const initScrollEffects = () => {
    const header = qs('#site-header');
    const progressBar = qs('.scroll-progress-bar');
    const heroParallaxEls = qsa('[data-parallax]');
    const projectParallaxImgs = qsa('.case-media .parallax-img');
    const timelineEl = qs('#interactive-timeline');
    const timelineSpineFill = qs('#timeline-spine-fill');
    const reduced = prefersReducedMotion();

    let ticking = false;

    const update = () => {
        const y = window.scrollY;
        const vh = window.innerHeight;

        header?.classList.toggle('is-scrolled', y > 40);

        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - vh;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progressBar.style.width = `${pct}%`;
        }

        if (!reduced) {
            const isMobile = window.innerWidth <= 840;

            // Keep hero parallax for desktop/tablet to prevent mobile URL-bar jitter
            if (!isMobile && y < vh * 1.2) {
                heroParallaxEls.forEach((el) => {
                    const factor = Number.parseFloat(el.dataset.parallax || '0');
                    el.style.transform = `translate3d(0, ${y * factor}px, 0)`;
                });
            } else if (isMobile) {
                heroParallaxEls.forEach((el) => {
                    el.style.transform = '';
                });
            }

            if (!isMobile) {
                projectParallaxImgs.forEach((img) => {
                    const rect = img.parentElement.getBoundingClientRect();
                    if (rect.bottom > -60 && rect.top < vh + 60) {
                        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
                        const offsetPct = -6 + progress * 5.5;
                        img.style.setProperty('--py', `${offsetPct.toFixed(2)}%`);
                    }
                });
            }

            if (timelineEl && timelineSpineFill) {
                const rect = timelineEl.getBoundingClientRect();
                const start = vh * 0.78;
                const progress = (start - rect.top) / (rect.height + vh * 0.15);
                const clamped = Math.max(0, Math.min(1, progress));
                timelineSpineFill.style.transform = `scaleY(${clamped.toFixed(3)})`;
            }
        }

        ticking = false;
    };

    const requestUpdate = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });

    const revealEls = qsa('.reveal-up');
    if (reduced) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: OBSERVER_CONFIG.revealThreshold, rootMargin: OBSERVER_CONFIG.revealMargin });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    return { update };
};
