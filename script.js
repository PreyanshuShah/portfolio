/* =====================================================================
   PREYANSHU SHAH — PERSONAL BRAND INTERACTIONS & MOTION ENGINE
   Zero-dependency, GPU-accelerated, reduced-motion aware
===================================================================== */

(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- 1. Trigger Cinematic Entrance ---------- */
    const markLoaded = () => document.body.classList.add('is-loaded');
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        requestAnimationFrame(markLoaded);
    } else {
        window.addEventListener('DOMContentLoaded', () => requestAnimationFrame(markLoaded));
    }

    /* ---------- 2. Theme Toggle ---------- */
    const themeToggle = document.querySelector('.theme-toggle');
    const applyTheme = (theme) => {
        document.body.classList.toggle('theme-light', theme === 'light');
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', theme === 'light' ? '#F5F5F1' : '#06070A');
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
            const fmt = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Kathmandu',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });
            timeEl.textContent = `${fmt.format(now)} NPT`;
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
        let rafId = null;
        const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };
        const particles = [];
        const PARTICLE_COUNT = window.innerWidth < 768 ? 26 : 52;

        const resize = () => {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
                    vx: (Math.random() - 0.5) * 0.25,
                    vy: (Math.random() - 0.5) * 0.25,
                    r: 1 + Math.random() * 1.5
                });
            }
        };

        const draw = () => {
            const isLight = document.body.classList.contains('theme-light');
            ctx.clearRect(0, 0, width, height);

            pointer.x += (pointer.tx - pointer.x) * 0.05;
            pointer.y += (pointer.ty - pointer.y) * 0.05;

            const px = pointer.x * width;
            const py = pointer.y * height;

            const grad = ctx.createRadialGradient(px, py, 10, px, py, Math.max(width, height) * 0.44);
            if (isLight) {
                grad.addColorStop(0, 'rgba(45, 91, 255, 0.13)');
                grad.addColorStop(0.5, 'rgba(104, 66, 255, 0.05)');
                grad.addColorStop(1, 'rgba(245, 245, 241, 0)');
            } else {
                grad.addColorStop(0, 'rgba(91, 140, 255, 0.18)');
                grad.addColorStop(0.45, 'rgba(138, 108, 255, 0.09)');
                grad.addColorStop(1, 'rgba(6, 7, 10, 0)');
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            const linkDist = width < 768 ? 100 : 145;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                const dx = p.x - px;
                const dy = p.y - py;
                const dist = Math.hypot(dx, dy);
                if (dist < 180 && dist > 1) {
                    const force = (180 - dist) / 180;
                    p.x += (dx / dist) * force * 0.35;
                    p.y += (dy / dist) * force * 0.35;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = isLight ? 'rgba(13, 15, 20, 0.22)' : 'rgba(244, 245, 247, 0.34)';
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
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

            rafId = requestAnimationFrame(draw);
        };

        resize();
        initParticles();
        draw();

        window.addEventListener('resize', () => { resize(); initParticles(); });
        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            pointer.tx = (e.clientX - rect.left) / rect.width;
            pointer.ty = (e.clientY - rect.top) / rect.height;
        }, { passive: true });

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

    /* ---------- 5. Hero Rotating Role Headline ---------- */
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
        }, 3000);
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

            document.addEventListener('mouseleave', () => document.body.classList.add('cursor-hidden'));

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
                el.style.transform = `translate(${x * 0.17}px, ${y * 0.17}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    /* ---------- 8. Unified Scroll Engine (Header, Progress, Parallax, Timeline Spine) ---------- */
    const header = document.getElementById('site-header');
    const progressBar = document.querySelector('.scroll-progress-bar');
    const heroParallaxEls = document.querySelectorAll('[data-parallax]');
    const projectParallaxImgs = document.querySelectorAll('.case-media .parallax-img');
    const timelineEl = document.getElementById('interactive-timeline');
    const timelineSpineFill = document.getElementById('timeline-spine-fill');
    let scrollTicking = false;

    const updateScrollEffects = () => {
        const y = window.scrollY;
        const vh = window.innerHeight;

        if (header) header.classList.toggle('is-scrolled', y > 40);

        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - vh;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progressBar.style.width = `${pct}%`;
        }

        if (!prefersReducedMotion) {
            // Subtle hero depth shift
            if (y < vh * 1.2) {
                heroParallaxEls.forEach((el) => {
                    const factor = parseFloat(el.dataset.parallax || '0');
                    el.style.transform = `translate3d(0, ${y * factor}px, 0)`;
                });
            }

            // Smooth vertical parallax on case study images
            projectParallaxImgs.forEach((img) => {
                const rect = img.parentElement.getBoundingClientRect();
                if (rect.bottom > -60 && rect.top < vh + 60) {
                    const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
                    const offsetPct = -6 + progress * 5.5;
                    img.style.setProperty('--py', `${offsetPct.toFixed(2)}%`);
                }
            });

            // Scroll-drawn timeline spine fill
            if (timelineEl && timelineSpineFill) {
                const rect = timelineEl.getBoundingClientRect();
                const start = vh * 0.78;
                const progress = (start - rect.top) / (rect.height + vh * 0.15);
                const clamped = Math.max(0, Math.min(1, progress));
                timelineSpineFill.style.transform = `scaleY(${clamped.toFixed(3)})`;
            }
        }

        scrollTicking = false;
    };

    const requestScrollUpdate = () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateScrollEffects);
        }
    };

    updateScrollEffects();
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });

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
    mobileLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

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
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    /* ---------- 12. Tech Stack Filtering, Spotlight & Icon Fallback ---------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillItems = document.querySelectorAll('.skill-item');
    const coreCards = document.querySelectorAll('.core-card');
    const allCountBadge = document.querySelector('.filter-btn[data-filter="all"] .filter-count');
    if (allCountBadge) allCountBadge.textContent = String(skillItems.length);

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
            const glyph = document.createElement('span');
            glyph.className = 'skill-glyph';
            glyph.setAttribute('aria-hidden', 'true');
            glyph.textContent = name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
            img.replaceWith(glyph);
        }, { once: true });
    });

    /* ---------- 13. Interactive Timeline Filter Tabs ---------- */
    const tabGroup = document.querySelector('.segmented-tabs');
    const segTabs = document.querySelectorAll('.seg-tab');
    const tabSlider = document.querySelector('.tab-slider');
    const timelineEntries = document.querySelectorAll('.tl-entry');

    const moveTabSlider = (activeTab) => {
        if (!tabSlider || !tabGroup || !activeTab) return;
        tabSlider.style.width = `${activeTab.offsetWidth}px`;
        tabSlider.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    const initActiveTab = document.querySelector('.seg-tab.is-active');
    if (initActiveTab) {
        requestAnimationFrame(() => moveTabSlider(initActiveTab));
        window.addEventListener('resize', () => moveTabSlider(document.querySelector('.seg-tab.is-active')));
    }

    segTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const kind = tab.dataset.timelineFilter;
            segTabs.forEach((t) => {
                const isActive = t === tab;
                t.classList.toggle('is-active', isActive);
                t.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            moveTabSlider(tab);

            timelineEntries.forEach((entry) => {
                const show = kind === 'all' || entry.dataset.kind === kind;
                entry.classList.toggle('is-hidden', !show);
            });

            requestAnimationFrame(updateScrollEffects);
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
            contrib: 'Built the end-to-end platform combining ASP.NET Core backend services, a React.js storefront, and PostgreSQL inventory tracking.',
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
            contrib: 'Engineered the Flutter scoring and broadcast interface integrated with Supabase for live championship data synchronization.',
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
            contrib: 'Designed and implemented the mobile experience with destination filtering, guide booking, and owner vehicle listings backed by Django and MySQL.',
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
            contrib: 'Developed mobile stock-tracking and sales management flows connected to a Django and MySQL backend.',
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
            contrib: 'Implemented user authentication, monitor catalog/inventory control, and order processing using Java, JSP, JSTL, and MySQL.',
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
            contrib: 'Built the Arduino automation logic integrating LDR ambient sensing and IR/LIDAR object detection for energy-efficient lighting control.',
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
    const modalContrib = document.getElementById('modal-contrib');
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
        if (modalContrib) modalContrib.textContent = data.contrib;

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
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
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

    document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));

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

    /* ---------- 16. Unified Audio Director (Background Soundtrack ↔ 04 / Visual Storytelling Video) ---------- */
    const storyVideo = document.getElementById('storytelling-video');
    const playBtn = document.getElementById('video-toggle-play');
    const muteBtn = document.getElementById('video-toggle-mute');
    const bgMusic = document.getElementById('bg-music');
    const soundBtn = document.getElementById('sound-toggle');

    const vpLabel = playBtn?.querySelector('.vp-label');
    const vmLabel = muteBtn?.querySelector('.vm-label');
    const soundLabel = soundBtn?.querySelector('.sound-label');

    let userPausedVideo = prefersReducedMotion;
    let userMutedVideo = false;
    let userMutedBg = false;
    let isVideoInView = false;
    let bgPausedByVideo = false;

    const syncPlayUI = () => {
        if (!storyVideo) return;
        const paused = storyVideo.paused;
        if (vpLabel) vpLabel.textContent = paused ? 'Play' : 'Pause';
        if (playBtn) {
            playBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
            playBtn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
        }
    };

    const syncMuteUI = () => {
        if (!storyVideo) return;
        const muted = storyVideo.muted;
        if (vmLabel) vmLabel.textContent = muted ? 'Unmute' : 'Mute';
        if (muteBtn) {
            muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
            muteBtn.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
        }
    };

    const syncSoundUI = () => {
        if (!bgMusic || !soundBtn) return;
        const playing = !bgMusic.paused && !bgMusic.muted;
        soundBtn.classList.toggle('is-playing', playing);
        soundBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        soundBtn.setAttribute('aria-label', playing ? 'Mute background music' : 'Play background music');
        if (soundLabel) {
            soundLabel.textContent = bgPausedByVideo && !userMutedBg
                ? 'Video Audio'
                : (playing ? 'Sound On' : 'Play Sound');
        }
    };

    const pauseBgForVideo = () => {
        if (!bgMusic) return;
        if (!bgMusic.paused || !userMutedBg) {
            bgPausedByVideo = !userMutedBg;
            bgMusic.muted = true;
            bgMusic.pause();
            syncSoundUI();
        }
    };

    const resumeBgAfterVideo = () => {
        if (!bgMusic) return;
        const shouldResume = bgPausedByVideo && !userMutedBg;
        bgPausedByVideo = false;
        if (shouldResume) {
            bgMusic.muted = false;
            bgMusic.volume = 1.0;
            bgMusic.play().then(syncSoundUI).catch(syncSoundUI);
        } else {
            syncSoundUI();
        }
    };

    const activateVideoAudio = () => {
        if (!storyVideo || userPausedVideo) return;
        if (!userMutedVideo) {
            pauseBgForVideo();
            storyVideo.muted = false;
            storyVideo.volume = 1.0;
            storyVideo.play()
                .then(() => {
                    syncPlayUI();
                    syncMuteUI();
                })
                .catch(() => {
                    // Browser blocked unmuted autoplay before interaction — play muted until first gesture
                    storyVideo.muted = true;
                    storyVideo.play().catch(() => {});
                    syncPlayUI();
                    syncMuteUI();
                });
        } else {
            storyVideo.muted = true;
            storyVideo.play().catch(() => {});
            syncPlayUI();
            syncMuteUI();
        }
    };

    if (storyVideo) {
        storyVideo.volume = 1.0;
        if (prefersReducedMotion) {
            storyVideo.pause();
            storyVideo.removeAttribute('autoplay');
        }
        syncPlayUI();
        syncMuteUI();

        playBtn?.addEventListener('click', () => {
            if (storyVideo.paused) {
                userPausedVideo = false;
                activateVideoAudio();
            } else {
                userPausedVideo = true;
                storyVideo.pause();
                syncPlayUI();
                if (bgPausedByVideo) resumeBgAfterVideo();
            }
        });

        muteBtn?.addEventListener('click', () => {
            if (storyVideo.muted) {
                userMutedVideo = false;
                storyVideo.muted = false;
                storyVideo.volume = 1.0;
                pauseBgForVideo();
                if (storyVideo.paused) storyVideo.play().catch(() => {});
            } else {
                userMutedVideo = true;
                storyVideo.muted = true;
                if (bgPausedByVideo) resumeBgAfterVideo();
            }
            syncMuteUI();
            syncPlayUI();
        });

        storyVideo.addEventListener('play', syncPlayUI);
        storyVideo.addEventListener('pause', syncPlayUI);

        // Scroll-driven audio handoff when entering/leaving 04 / VISUAL STORYTELLING
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    isVideoInView = true;
                    activateVideoAudio();
                } else if (isVideoInView) {
                    isVideoInView = false;
                    storyVideo.muted = true;
                    storyVideo.pause();
                    syncMuteUI();
                    syncPlayUI();
                    resumeBgAfterVideo();
                }
            });
        }, { threshold: 0.45 });
        videoObserver.observe(storyVideo);
    }

    if (bgMusic && soundBtn) {
        bgMusic.volume = 1.0;

        const tryStartCurrentAudio = () => {
            if (isVideoInView && storyVideo && !userPausedVideo && !userMutedVideo) {
                activateVideoAudio();
                return Promise.resolve(true);
            }
            if (userMutedBg) return Promise.resolve(false);
            bgMusic.muted = false;
            bgMusic.volume = 1.0;
            return bgMusic.play()
                .then(() => {
                    syncSoundUI();
                    return true;
                })
                .catch(() => {
                    syncSoundUI();
                    return false;
                });
        };

        // Attempt immediate full-volume playback on load
        tryStartCurrentAudio();

        // Fallback unlock on first user interaction if browser blocks autoplay
        const unlockEvents = ['pointerdown', 'keydown', 'touchstart'];
        const removeUnlockListeners = () => {
            unlockEvents.forEach((evt) => document.removeEventListener(evt, unlockAudio));
        };
        const unlockAudio = (e) => {
            if (e.target.closest('#sound-toggle, #video-toggle-mute, #video-toggle-play')) {
                removeUnlockListeners();
                return;
            }
            tryStartCurrentAudio().then((started) => {
                if (started) removeUnlockListeners();
            });
        };
        unlockEvents.forEach((evt) => document.addEventListener(evt, unlockAudio, { passive: true }));

        soundBtn.addEventListener('click', () => {
            removeUnlockListeners();
            if (bgMusic.paused || bgMusic.muted) {
                userMutedBg = false;
                bgPausedByVideo = false;
                bgMusic.muted = false;
                bgMusic.volume = 1.0;
                bgMusic.play().then(syncSoundUI).catch(syncSoundUI);
                if (storyVideo && !storyVideo.muted) {
                    userMutedVideo = true;
                    storyVideo.muted = true;
                    syncMuteUI();
                }
            } else {
                userMutedBg = true;
                bgPausedByVideo = false;
                bgMusic.pause();
                syncSoundUI();
            }
        });

        bgMusic.addEventListener('play', syncSoundUI);
        bgMusic.addEventListener('pause', syncSoundUI);
        syncSoundUI();
    }
})();
