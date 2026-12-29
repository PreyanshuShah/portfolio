/**
 * Interactive ambient constellation canvas for the hero section.
 * Automatically pauses when scrolled out of view and respects reduced motion.
 */

import { BREAKPOINTS, CANVAS_CONFIG } from '../constants.js';
import { prefersReducedMotion, qs } from '../utils/dom.js';

export const initHeroCanvas = () => {
    const canvas = qs('#hero-canvas');
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };
    const particles = [];

    const resize = () => {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
        const count = window.innerWidth < BREAKPOINTS.mobileCanvas
            ? CANVAS_CONFIG.mobileParticleCount
            : CANVAS_CONFIG.desktopParticleCount;
        particles.length = 0;
        for (let i = 0; i < count; i += 1) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: 1 + Math.random() * 1.5
            });
        }
    };

    const renderFrame = () => {
        const isLight = document.body.classList.contains('theme-light');
        ctx.clearRect(0, 0, width, height);

        pointer.x += (pointer.tx - pointer.x) * CANVAS_CONFIG.pointerLerp;
        pointer.y += (pointer.ty - pointer.y) * CANVAS_CONFIG.pointerLerp;

        const px = pointer.x * width;
        const py = pointer.y * height;

        const glow = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.44);
        if (isLight) {
            glow.addColorStop(0, 'rgba(45, 91, 255, 0.13)');
            glow.addColorStop(0.5, 'rgba(104, 66, 255, 0.05)');
            glow.addColorStop(1, 'rgba(245, 245, 241, 0)');
        } else {
            glow.addColorStop(0, 'rgba(91, 140, 255, 0.18)');
            glow.addColorStop(0.45, 'rgba(138, 108, 255, 0.09)');
            glow.addColorStop(1, 'rgba(6, 7, 10, 0)');
        }
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        const linkDist = width < BREAKPOINTS.mobileCanvas
            ? CANVAS_CONFIG.mobileLinkDistance
            : CANVAS_CONFIG.desktopLinkDistance;

        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            const dx = p.x - px;
            const dy = p.y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < CANVAS_CONFIG.repelRadius && dist > 1) {
                const force = (CANVAS_CONFIG.repelRadius - dist) / CANVAS_CONFIG.repelRadius;
                p.x += (dx / dist) * force * 0.35;
                p.y += (dy / dist) * force * 0.35;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = isLight ? 'rgba(13, 15, 20, 0.22)' : 'rgba(244, 245, 247, 0.34)';
            ctx.fill();

            for (let j = i + 1; j < particles.length; j += 1) {
                const q = particles[j];
                const d = Math.hypot(p.x - q.x, p.y - q.y);
                if (d < linkDist) {
                    const alpha = (1 - d / linkDist) * (isLight ? 0.11 : 0.14);
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = isLight
                        ? `rgba(45, 91, 255, ${alpha})`
                        : `rgba(91, 140, 255, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        rafId = requestAnimationFrame(renderFrame);
    };

    resize();
    seedParticles();
    renderFrame();

    window.addEventListener('resize', () => {
        resize();
        seedParticles();
    });

    window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer.tx = (e.clientX - rect.left) / rect.width;
        pointer.ty = (e.clientY - rect.top) / rect.height;
    }, { passive: true });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (!rafId) renderFrame();
            } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        });
    }, { threshold: 0 });
    observer.observe(canvas.parentElement);
};
