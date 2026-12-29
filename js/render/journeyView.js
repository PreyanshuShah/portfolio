/**
 * Renders the filterable vertical Experience, Education & Certifications timeline.
 */

import { JOURNEY_ENTRIES, TIMELINE_FILTERS } from '../data/journey.js';
import { createElement, qs } from '../utils/dom.js';

export const renderJourney = () => {
    const tabsContainer = qs('#timeline-tabs');
    const timeline = qs('#interactive-timeline');

    if (tabsContainer) {
        const frag = document.createDocumentFragment();
        frag.appendChild(createElement('span', { className: 'tab-slider', attrs: { 'aria-hidden': 'true' } }));

        TIMELINE_FILTERS.forEach((filter, idx) => {
            frag.appendChild(
                createElement('button', {
                    className: `seg-tab${idx === 0 ? ' is-active' : ''}`,
                    text: filter.label,
                    attrs: {
                        type: 'button',
                        role: 'tab',
                        'aria-selected': idx === 0 ? 'true' : 'false',
                        'data-timeline-filter': filter.id
                    }
                })
            );
        });
        tabsContainer.replaceChildren(frag);
    }

    if (!timeline) return;

    const frag = document.createDocumentFragment();
    const spine = createElement('div', { className: 'timeline-spine', attrs: { 'aria-hidden': 'true' } });
    spine.appendChild(createElement('span', { className: 'timeline-spine-fill', attrs: { id: 'timeline-spine-fill' } }));
    frag.appendChild(spine);

    JOURNEY_ENTRIES.forEach((entry) => {
        const article = createElement('article', {
            className: 'tl-entry',
            attrs: { 'data-kind': entry.kind }
        });

        const card = createElement('div', { className: 'tl-card' });

        if (entry.certifications) {
            const list = createElement('div', { className: 'certs-list' });
            entry.certifications.forEach((cert) => {
                const row = createElement('div', { className: 'cert-row' });
                row.append(
                    createElement('span', { className: 'cert-issuer mono', text: cert.issuer }),
                    createElement('h3', { className: 'cert-name', text: cert.name })
                );
                list.appendChild(row);
            });
            card.appendChild(list);
        } else {
            const titleRow = createElement('div', { className: 'timeline-title-row' });
            titleRow.append(
                createElement('h3', { text: entry.title }),
                createElement('span', { className: 'timeline-badge', text: entry.badge }),
                createElement('span', { className: 'tl-kind mono', text: entry.kindLabel })
            );
            card.append(
                titleRow,
                createElement('p', { className: 'timeline-location mono', text: entry.location })
            );

            if (entry.points?.length) {
                const ul = createElement('ul', { className: 'timeline-points' });
                entry.points.forEach((point) => ul.appendChild(createElement('li', { text: point })));
                card.appendChild(ul);
            }
        }

        article.append(
            createElement('span', { className: 'tl-node', attrs: { 'aria-hidden': 'true' } }),
            createElement('div', { className: 'tl-date mono', text: entry.date }),
            card
        );
        frag.appendChild(article);
    });

    timeline.replaceChildren(frag);
};
