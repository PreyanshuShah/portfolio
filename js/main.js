/**
 * Application entry point.
 * Renders data-driven sections first, then initializes interactive features.
 */

import { renderSkills } from './render/skillsView.js';
import { renderProjects } from './render/projectsView.js';
import { renderGallery } from './render/galleryView.js';
import { renderJourney } from './render/journeyView.js';

import { initTheme } from './features/theme.js';
import { initClock } from './features/clock.js';
import { initHeroCanvas } from './features/heroCanvas.js';
import { initRoleRotator } from './features/roleRotator.js';
import { initCursor } from './features/cursor.js';
import { initMagneticButtons } from './features/magnetic.js';
import { initNavigation } from './features/navigation.js';
import { initScrollEffects } from './features/scrollEffects.js';
import { initSkillsFilter } from './features/skillsFilter.js';
import { initTimelineFilter } from './features/timelineFilter.js';
import { initProjectModal } from './features/projectModal.js';
import { initEmailCopy } from './features/clipboard.js';
import { initAudioDirector } from './features/audioDirector.js';

const bootstrap = () => {
    // 1. Render structured content modules
    renderSkills();
    renderProjects();
    renderGallery();
    renderJourney();

    // 2. Initialize UI & interactive subsystems
    initTheme();
    initClock();
    initHeroCanvas();
    initRoleRotator();
    initCursor();
    initMagneticButtons();

    const { closeMenu } = initNavigation();
    const { update: updateScroll } = initScrollEffects();

    initSkillsFilter();
    initTimelineFilter(updateScroll);

    const { closeModal } = initProjectModal();
    initEmailCopy();
    initAudioDirector();

    // 3. Global keyboard dismissal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeMenu();
        }
    });

    // 4. Trigger hero entrance animation
    requestAnimationFrame(() => document.body.classList.add('is-loaded'));
};

if (document.readyState === 'interactive' || document.readyState === 'complete') {
    bootstrap();
} else {
    window.addEventListener('DOMContentLoaded', bootstrap, { once: true });
}
