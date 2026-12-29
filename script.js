/* =====================================================================
   PREYANSHU SHAH — PORTFOLIO INTERACTIONS & MOTION ENGINE
   Zero-dependency, 60fps, reduced-motion aware
===================================================================== */

(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- 1. Trigger Cinematic Entrance ---------- */
    const markLoaded = () => {
        document.body.classList.add('is-loaded');
    };
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        requestAnimationFrame(markLoaded);
    } else {
        window.addEventListener('DOMContentLoaded', () => requestAnimationFrame(markLoaded));
    }

    /* ---------- 2. Theme Toggle (Preserves Local Storage) ---------- */
    const themeToggle = document.querySelector('.theme-toggle');
    const applyTheme = (theme) => {
        document.body.classList.toggle('theme-light', theme === 'light');
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', theme === 'light' ? '#F6F6F2' : '#07080B');
        }
    };

    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme === 'light' ? 'light' : 'dark');

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.classList.contains('theme-light') ? 'dark' : 'light';
            localStorage.setItem('theme', nextTheme);
            applyTheme(nextTheme);
        });
    }

    /* ---------- 3. Live Nepal Local Time ---------- */
    const timeEl = document.getElementById('local-time');
    const updateLocalTime = () => {
        if (!timeEl) return;
        try {
            const now = new Date();
            const formatter = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Kathmandu',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            timeEl.textContent = `${formatter.format(now)} NPT`;
        } catch {
            timeEl.textContent = 'NPT';
        }
    };
    updateLocalTime();
    setInterval(updateLocalTime, 30000);

    /* ---------- 4. Interactive Hero Ambient Canvas ---------- */
    const canvas = document.getElementById('hero-canvas');
    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = null;
        let pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };

        const particles = [];
        const PARTICLE_COUNT = window.innerWidth < 768 ? 28 : 54;

        const resize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const initParticles = () => {
            particles.length = 0;
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.28,
                    vy: (Math.random() - 0.5) * 0.28,
                    r: 1 + Math.random() * 1.6
                });
            }
        };

        const draw = () => {
            const isLight = document.body.classList.contains('theme-light');
            ctx.clearRect(0, 0, width, height);

            // Smooth pointer easing
            pointer.x += (pointer.tx - pointer.x) * 0.05;
            pointer.y += (pointer.ty - pointer.y) * 0.05;

            const px = pointer.x * width;
            const py = pointer.y * height;

            // Soft interactive orbital glow following cursor
            const grad = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.42);
            if (isLight) {
                grad.addColorStop(0, 'rgba(45, 91, 255, 0.14)');
                grad.addColorStop(0.5, 'rgba(104, 66, 255, 0.06)');
                grad.addColorStop(1, 'rgba(246, 246, 242, 0)');
            } else {
                grad.addColorStop(0, 'rgba(91, 140, 255, 0.18)');
                grad.addColorStop(0.45, 'rgba(138, 108, 255, 0.08)');
                grad.addColorStop(1, 'rgba(7, 8, 11, 0)');
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Subtle architectural dot/constellation network
            const linkDist = width < 768 ? 105 : 145;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Gentle attraction away from cursor
                const dx = p.x - px;
                const dy = p.y - py;
                const dist = Math.hypot(dx, dy);
                if (dist < 180 && dist > 1) {
                    const force = (180 - dist) / 180;
                    p.x += (dx / dist) * force * 0.4;
                    p.y += (dy / dist) * force * 0.4;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = isLight ? 'rgba(14, 16, 21, 0.24)' : 'rgba(244, 245, 247, 0.34)';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < linkDist) {
                        const alpha = (1 - d / linkDist) * (isLight ? 0.12 : 0.14);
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

            rafId = requestAnimationFrame(draw);
        };

        resize();
        initParticles();
        draw();

        window.addEventListener('resize', () => {
            resize();
            initParticles();
        });

        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.tx = (e.clientX - rect.left) / rect.width;
            pointer.ty = (e.clientY - rect.top) / rect.height;
        }, { passive: true });

        // Pause animation when hero is scrolled out of view for peak performance
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (!rafId) draw();
                } else if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            });
        }, { threshold: 0 });
        heroObserver.observe(canvas.parentElement);
    }

    /* ---------- 5. Hero Rotating Role Subtitle ---------- */
    const roleItems = document.querySelectorAll('.role-item');
    if (roleItems.length > 1 && !prefersReducedMotion) {
        let currentRole = 0;
        setInterval(() => {
            const prev = roleItems[currentRole];
            prev.classList.remove('is-active');
            prev.classList.add('is-exit');

            currentRole = (currentRole + 1) % roleItems.length;
            const next = roleItems[currentRole];
            next.classList.remove('is-exit');
            next.classList.add('is-active');

            setTimeout(() => prev.classList.remove('is-exit'), 600);
        }, 3200);
    }

    /* ---------- 6. Custom Cursor Follower ---------- */
    if (isFinePointer && !prefersReducedMotion) {
        const dot = document.querySelector('.cursor-dot');
        const ring = document.querySelector('.cursor-ring');
        const label = document.querySelector('.cursor-label');

        if (dot && ring) {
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

            const loopCursor = () => {
                rx += (mx - rx) * 0.16;
                ry += (my - ry) * 0.16;
                ring.style.left = `${rx}px`;
                ring.style.top = `${ry}px`;
                requestAnimationFrame(loopCursor);
            };
            loopCursor();

            document.addEventListener('mouseover', (e) => {
                const cursorTarget = e.target.closest('[data-cursor]');
                const interactive = e.target.closest('a, button, [role="button"]');
                if (cursorTarget) {
                    document.body.classList.add('cursor-labeled');
                    document.body.classList.remove('cursor-hover');
                    if (label) label.textContent = cursorTarget.dataset.cursor;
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
        }
    }

    /* ---------- 7. Magnetic Buttons ---------- */
    if (isFinePointer && !prefersReducedMotion) {
        document.querySelectorAll('.magnetic').forEach((el) => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    /* ---------- 8. Header Scroll State & Progress Hairline ---------- */
    const header = document.getElementById('site-header');
    const progressBar = document.querySelector('.scroll-progress-bar');

    const handleScroll = () => {
        const y = window.scrollY;
        if (header) {
            header.classList.toggle('is-scrolled', y > 40);
        }
        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progressBar.style.width = `${pct}%`;
        }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ---------- 9. Active Navigation Section Tracking ---------- */
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = Array.from(document.querySelectorAll('main section[id], footer[id]'));

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach((link) => {
                    link.classList.toggle('is-active', link.dataset.section === id);
                });
            }
        });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });

    trackedSections.forEach((sec) => sectionObserver.observe(sec));

    /* ---------- 10. Mobile Drawer Menu ---------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const setMenuOpen = (open) => {
        if (!menuToggle || !mobileMenu) return;
        document.body.classList.toggle('menu-open', open);
        mobileMenu.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            setMenuOpen(!document.body.classList.contains('menu-open'));
        });
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    /* ---------- 11. Scroll Reveal Animations ---------- */
    const revealEls = document.querySelectorAll('.reveal-up');
    if (prefersReducedMotion) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    /* ---------- 12. Skills Category Filtering & Spotlight ---------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillItems = document.querySelectorAll('.skill-item');
    const allCountBadge = document.querySelector('.filter-btn[data-filter="all"] .filter-count');
    if (allCountBadge) {
        allCountBadge.textContent = String(skillItems.length);
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-selected', active ? 'true' : 'false');
            });

            skillItems.forEach((item) => {
                const show = filter === 'all' || item.dataset.category === filter;
                item.classList.toggle('is-hidden', !show);
            });
        });
    });

    if (isFinePointer) {
        skillItems.forEach((item) => {
            item.addEventListener('mousemove', (e) => {
                const rect = item.getBoundingClientRect();
                item.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                item.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });
    }

    // Graceful icon fallback if any external CDN icon fails to load
    skillItems.forEach((item) => {
        const img = item.querySelector('img');
        if (!img) return;
        img.addEventListener('error', () => {
            const name = item.querySelector('.skill-name')?.textContent?.trim() || '??';
            const glyph = document.createElement('span');
            glyph.className = 'skill-glyph';
            glyph.setAttribute('aria-hidden', 'true');
            glyph.textContent = name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
            img.replaceWith(glyph);
        }, { once: true });
    });

    /* ---------- 13. Segmented Tabs with Sliding Pill ---------- */
    const tabGroup = document.querySelector('.segmented-tabs');
    const segTabs = document.querySelectorAll('.seg-tab');
    const tabSlider = document.querySelector('.tab-slider');
    const timelinePanels = document.querySelectorAll('.timeline-panel');

    const moveTabSlider = (activeTab) => {
        if (!tabSlider || !tabGroup || !activeTab) return;
        tabSlider.style.width = `${activeTab.offsetWidth}px`;
        tabSlider.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    const activeInitTab = document.querySelector('.seg-tab.is-active');
    if (activeInitTab) {
        // Measure after fonts settle
        requestAnimationFrame(() => moveTabSlider(activeInitTab));
        window.addEventListener('resize', () => {
            moveTabSlider(document.querySelector('.seg-tab.is-active'));
        });
    }

    segTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.target;
            segTabs.forEach((t) => {
                const isActive = t === tab;
                t.classList.toggle('is-active', isActive);
                t.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            moveTabSlider(tab);

            timelinePanels.forEach((panel) => {
                const isActive = panel.id === targetId;
                panel.classList.toggle('is-active', isActive);
                panel.toggleAttribute('hidden', !isActive);
            });
        });
    });

    /* ---------- 14. Case Study Detail Drawer / Modal ---------- */
    const projectData = {
        bookery: {
            index: 'CASE STUDY 01 / 06',
            category: 'Full-Stack Web Platform',
            title: 'Bookery',
            image: 'assets/project-bookery.jpg',
            alt: 'Bookery online bookstore and library management platform showcase',
            desc: 'Created an online platform for book purchases and library management, featuring user reviews, secure payments, and real-time inventory tracking.',
            highlights: [
                'Full-stack architecture pairing an ASP.NET Core backend with a React.js frontend and PostgreSQL database.',
                'Supports both online book purchases and organized library management workflows.',
                'Includes user reviews, secure payment integration, and real-time inventory tracking.'
            ],
            tags: ['ASP.NET Core', 'React.js', 'PostgreSQL']
        },
        kurash: {
            index: 'CASE STUDY 02 / 06',
            category: 'Real-Time Mobile & Broadcast',
            title: 'Kurash Championship Scoreboard App',
            image: 'assets/project-kurash.jpg',
            alt: 'Kurash Championship Scoreboard App live broadcast showcase',
            desc: 'Developed a real-time score analysis and broadcasting system for the Kurash Championship, integrating live data management with Supabase.',
            highlights: [
                'Real-time score analysis and live broadcasting built for tournament match tracking.',
                'Supabase backend handles live data management and instant scoreboard updates.',
                'Cross-platform Flutter interface focused on clarity and fast match-day operation.'
            ],
            tags: ['Flutter', 'Supabase']
        },
        yatra: {
            index: 'CASE STUDY 03 / 06',
            category: 'Mobile Application',
            title: 'Yatra App',
            image: 'assets/project-yatra.jpg',
            alt: 'Yatra App vehicle rental and guide booking mobile application showcase',
            desc: 'Designed a vehicle rental app offering features like destination search, local guide hiring, listing own vehicles, and specific searches.',
            highlights: [
                'Destination-driven search experience with tailored filters for specific travel needs.',
                'Enables users to hire local guides and list their own vehicles for rental.',
                'Powered by a Flutter mobile client connected to a Django and MySQL backend.'
            ],
            tags: ['Flutter', 'Django', 'MySQL']
        },
        'cloth-manager': {
            index: 'CASE STUDY 04 / 06',
            category: 'Mobile Inventory System',
            title: 'Cloth Manager',
            image: 'assets/project-cloth-manager.jpg',
            alt: 'Cloth Manager clothing inventory and sales mobile app showcase',
            desc: 'Built a mobile app to manage clothing stock, including features like inventory tracking and sales management.',
            highlights: [
                'Streamlines clothing retail operations with structured stock and inventory tracking.',
                'Includes daily sales management workflows designed for quick mobile use.',
                'Built using Flutter for the mobile interface backed by Django and MySQL.'
            ],
            tags: ['Flutter', 'Django', 'MySQL']
        },
        'monitor-ecom': {
            index: 'CASE STUDY 05 / 06',
            category: 'Web E-Commerce',
            title: 'E-commerce for Monitor',
            image: 'assets/project-monitor-ecom.jpg',
            alt: 'E-commerce for Monitor shopping platform showcase',
            desc: 'Implemented an online shopping platform to manage monitor inventory, including user authentication and order processing.',
            highlights: [
                'Handles user authentication, monitor inventory management, and end-to-end order processing.',
                'Server-rendered web application built with Java, JSP, and JSTL.',
                'Relational data storage powered by MySQL.'
            ],
            tags: ['Java', 'JSTL', 'JSP', 'MySQL']
        },
        'smart-street-light': {
            index: 'CASE STUDY 06 / 06',
            category: 'Hardware & IoT System',
            title: 'Smart Street Light',
            image: 'assets/project-smart-street-light.jpg',
            alt: 'Smart Street Light automated IoT lighting system showcase',
            desc: 'Developed a system that automatically controls street lights based on ambient light and object detection, improving energy efficiency.',
            highlights: [
                'Combines ambient light sensing (LDR) with object detection using IR/LIDAR sensors.',
                'Arduino-controlled automation reduces unnecessary power usage.',
                'Practical embedded system demonstrating real-world sensor-driven efficiency.'
            ],
            tags: ['IR/LIDAR Sensors', 'LDR', 'Arduino']
        }
    };

    const modal = document.getElementById('project-modal');
    const modalImage = document.getElementById('modal-image');
    const modalIndex = document.getElementById('modal-index');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalTags = document.getElementById('modal-tags');
    let lastFocused = null;

    const openModal = (key) => {
        const data = projectData[key];
        if (!data || !modal) return;
        lastFocused = document.activeElement;

        modalImage.src = data.image;
        modalImage.alt = data.alt;
        modalIndex.textContent = data.index;
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;

        modalHighlights.innerHTML = '';
        data.highlights.forEach((point) => {
            const li = document.createElement('li');
            li.textContent = point;
            modalHighlights.appendChild(li);
        });

        modalTags.innerHTML = '';
        data.tags.forEach((tag) => {
            const li = document.createElement('li');
            li.textContent = tag;
            modalTags.appendChild(li);
        });

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        if (!modal || !modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    document.querySelectorAll('.open-modal-btn, .case-media').forEach((trigger) => {
        const getKey = () => trigger.dataset.project || trigger.closest('[data-project]')?.dataset.project;
        trigger.addEventListener('click', () => openModal(getKey()));
        if (trigger.getAttribute('role') === 'button') {
            trigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(getKey());
                }
            });
        }
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            setMenuOpen(false);
        }
    });

    /* ---------- 15. One-Click Email Copy ---------- */
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        const copyText = copyBtn.querySelector('.copy-text');
        let resetTimer = null;

        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
            } catch {
                // Fallback for non-HTTPS or restricted contexts
                const textarea = document.createElement('textarea');
                textarea.value = email;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                textarea.remove();
            }

            copyBtn.classList.add('is-copied');
            if (copyText) copyText.textContent = 'Copied ✓';
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copyBtn.classList.remove('is-copied');
                if (copyText) copyText.textContent = 'Copy Email';
            }, 2200);
        });
    }
})();
