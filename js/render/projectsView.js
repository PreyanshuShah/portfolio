/**
 * Renders alternating Featured Case Study showcases from the single PROJECTS source.
 */

import { PROJECTS } from '../data/projects.js';
import { createElement, qs } from '../utils/dom.js';

export const renderProjects = () => {
    const container = qs('#case-studies');
    const countEl = qs('#projects-count');
    if (countEl) {
        const padded = String(PROJECTS.length).padStart(2, '0');
        countEl.textContent = `( ${padded} PROJECTS )`;
    }
    if (!container) return;

    const total = String(PROJECTS.length).padStart(2, '0');
    const frag = document.createDocumentFragment();

    PROJECTS.forEach((project, idx) => {
        const isReversed = idx % 2 === 1;
        const article = createElement('article', {
            className: `case-study reveal-up${isReversed ? ' is-reversed' : ''}`,
            attrs: { 'data-project': project.id }
        });

        // Media column
        const media = createElement('div', {
            className: 'case-media',
            attrs: {
                'data-cursor': 'OPEN',
                role: 'button',
                tabindex: '0',
                'aria-label': `Open ${project.title} case study`
            }
        });
        media.append(
            createElement('img', {
                className: 'parallax-img',
                attrs: { src: project.image, alt: project.alt, loading: 'lazy' }
            }),
            createElement('span', { className: 'media-badge mono', text: `${project.number} / ${total}` }),
            createElement('div', { className: 'media-scrim', attrs: { 'aria-hidden': 'true' } })
        );

        // Narrative column
        const content = createElement('div', { className: 'case-content' });

        const contrib = createElement('div', { className: 'case-contrib' });
        contrib.append(
            createElement('span', { className: 'mono contrib-label', text: 'CONTRIBUTION' }),
            createElement('p', { text: project.contribution })
        );

        const tags = createElement('ul', {
            className: 'case-tags',
            attrs: { 'aria-label': 'Technologies used' }
        });
        project.tags.forEach((tag) => tags.appendChild(createElement('li', { text: tag })));

        const actions = createElement('div', { className: 'case-actions' });

        const openBtn = createElement('button', {
            className: 'link-action open-modal-btn',
            attrs: { type: 'button', 'data-project': project.id }
        });
        openBtn.append(
            createElement('span', { text: 'Read Case Study' }),
            createElement('span', { text: '↗', attrs: { 'aria-hidden': 'true' } })
        );

        const githubLink = createElement('a', {
            className: 'link-action subtle',
            attrs: {
                href: project.repoUrl,
                target: '_blank',
                rel: 'noopener noreferrer'
            }
        });
        githubLink.append(
            createElement('span', { text: 'GitHub Profile' }),
            createElement('span', { text: '↗', attrs: { 'aria-hidden': 'true' } })
        );

        actions.append(openBtn, githubLink);

        content.append(
            createElement('p', { className: 'case-category mono', text: project.category }),
            createElement('h3', { className: 'case-title', text: project.title }),
            createElement('p', { className: 'case-desc', text: project.description }),
            contrib,
            tags,
            actions
        );

        article.append(media, content);
        frag.appendChild(article);
    });

    container.replaceChildren(frag);
};
