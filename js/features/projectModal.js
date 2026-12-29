/**
 * Accessible slide-over case study detail drawer powered by PROJECTS data.
 */

import { PROJECTS, getProjectById } from '../data/projects.js';
import { createElement, qs, qsa } from '../utils/dom.js';

export const initProjectModal = () => {
    const modal = qs('#project-modal');
    if (!modal) return { closeModal: () => {} };

    const modalImage = qs('#modal-image');
    const modalIndex = qs('#modal-index');
    const modalCategory = qs('#modal-category');
    const modalTitle = qs('#modal-title');
    const modalDesc = qs('#modal-desc');
    const modalContrib = qs('#modal-contrib');
    const modalHighlights = qs('#modal-highlights');
    const modalTags = qs('#modal-tags');
    const modalRepoLink = qs('#modal-repo-link');
    const total = String(PROJECTS.length).padStart(2, '0');

    let lastFocused = null;

    const openModal = (projectId) => {
        const project = getProjectById(projectId);
        if (!project) return;
        lastFocused = document.activeElement;

        if (modalImage) {
            modalImage.src = project.image;
            modalImage.alt = project.alt;
        }
        if (modalIndex) modalIndex.textContent = `CASE STUDY ${project.number} / ${total}`;
        if (modalCategory) modalCategory.textContent = project.category;
        if (modalTitle) modalTitle.textContent = project.title;
        if (modalDesc) modalDesc.textContent = project.description;
        if (modalContrib) modalContrib.textContent = project.contribution;
        if (modalRepoLink) modalRepoLink.href = project.repoUrl;

        if (modalHighlights) {
            modalHighlights.replaceChildren(
                ...project.highlights.map((point) => createElement('li', { text: point }))
            );
        }

        if (modalTags) {
            modalTags.replaceChildren(
                ...project.tags.map((tag) => createElement('li', { text: tag }))
            );
        }

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        qs('.modal-close', modal)?.focus();
    };

    const closeModal = () => {
        if (!modal.classList.contains('is-open')) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    qsa('.open-modal-btn, .case-media').forEach((trigger) => {
        const resolveId = () => trigger.dataset.project || trigger.closest('[data-project]')?.dataset.project;
        trigger.addEventListener('click', () => openModal(resolveId()));

        if (trigger.getAttribute('role') === 'button') {
            trigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(resolveId());
                }
            });
        }
    });

    qsa('[data-close-modal]', modal).forEach((el) => el.addEventListener('click', closeModal));

    return { closeModal };
};
