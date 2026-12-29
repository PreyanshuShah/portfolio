/**
 * Renders the Core Technologies spotlight and the filterable 36-item matrix.
 */

import { CORE_SKILLS, SKILLS, SKILL_CATEGORIES } from '../data/skills.js';
import { createElement, qs } from '../utils/dom.js';

const createSkillVisual = (skill) => {
    if (skill.icon) {
        return createElement('img', {
            attrs: { src: skill.icon, alt: '', loading: 'lazy', 'aria-hidden': 'true' }
        });
    }
    return createElement('span', {
        className: 'skill-glyph',
        text: skill.glyph || skill.name.slice(0, 2).toUpperCase(),
        attrs: { 'aria-hidden': 'true' }
    });
};

export const renderSkills = () => {
    const coreGrid = qs('#core-stack-grid');
    const filterBar = qs('#skills-filter-bar');
    const matrix = qs('#skills-matrix');

    if (coreGrid) {
        const frag = document.createDocumentFragment();
        CORE_SKILLS.forEach((skill) => {
            const card = createElement('div', {
                className: 'core-card',
                style: { '--brand': skill.color }
            });
            card.append(
                createSkillVisual(skill),
                createElement('span', { className: 'core-name', text: skill.name }),
                createElement('span', { className: 'mono core-role', text: skill.coreRole || skill.type })
            );
            frag.appendChild(card);
        });
        coreGrid.replaceChildren(frag);
    }

    if (filterBar) {
        const frag = document.createDocumentFragment();
        SKILL_CATEGORIES.forEach((cat, idx) => {
            const isAll = cat.id === 'all';
            const btn = createElement('button', {
                className: `filter-btn${idx === 0 ? ' is-active' : ''}`,
                attrs: {
                    type: 'button',
                    role: 'tab',
                    'aria-selected': idx === 0 ? 'true' : 'false',
                    'data-filter': cat.id
                }
            });
            btn.append(document.createTextNode(cat.label));
            if (isAll) {
                btn.append(
                    document.createTextNode(' '),
                    createElement('span', { className: 'filter-count', text: String(SKILLS.length) })
                );
            }
            frag.appendChild(btn);
        });
        filterBar.replaceChildren(frag);
    }

    if (matrix) {
        const frag = document.createDocumentFragment();
        SKILLS.forEach((skill) => {
            const item = createElement('div', {
                className: `skill-item${skill.core ? ' is-core' : ''}`,
                attrs: { 'data-category': skill.category },
                style: { '--brand': skill.color }
            });

            const meta = createElement('div', { className: 'skill-meta' });
            meta.append(
                createElement('span', { className: 'skill-name', text: skill.name }),
                createElement('span', { className: 'skill-cat mono', text: skill.type })
            );

            item.append(createSkillVisual(skill), meta);
            frag.appendChild(item);
        });
        matrix.replaceChildren(frag);
    }
};
