/**
 * Renders the asymmetric Beyond the Code gallery (photos + storytelling video).
 */

import { GALLERY_ITEMS } from '../data/gallery.js';
import { createElement, qs } from '../utils/dom.js';

const createVideoControls = () => {
    const wrap = createElement('div', { className: 'video-controls' });

    const playBtn = createElement('button', {
        className: 'video-pill-btn',
        attrs: { type: 'button', id: 'video-toggle-play', 'aria-label': 'Pause video', 'aria-pressed': 'false' }
    });
    playBtn.appendChild(createElement('span', { className: 'vp-label', text: 'Pause' }));

    const muteBtn = createElement('button', {
        className: 'video-pill-btn',
        attrs: { type: 'button', id: 'video-toggle-mute', 'aria-label': 'Unmute video', 'aria-pressed': 'true' }
    });
    muteBtn.appendChild(createElement('span', { className: 'vm-label', text: 'Unmute' }));

    wrap.append(playBtn, muteBtn);
    return wrap;
};

export const renderGallery = () => {
    const container = qs('#beyond-gallery');
    if (!container) return;

    const frag = document.createDocumentFragment();

    GALLERY_ITEMS.forEach((item) => {
        const isVideo = item.type === 'video';
        const figure = createElement('figure', {
            className: `gallery-frame ${item.layoutClass} has-photo${isVideo ? ' has-video' : ''}`,
            style: { '--frame-accent': item.accent }
        });

        const media = createElement('div', { className: 'gallery-media' });

        if (isVideo) {
            const video = createElement('video', {
                className: 'gallery-video',
                attrs: {
                    id: 'storytelling-video',
                    src: item.src,
                    preload: 'metadata',
                    'aria-label': item.alt
                }
            });
            video.autoplay = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;
            media.appendChild(video);
        } else {
            media.appendChild(
                createElement('img', {
                    attrs: { src: item.src, alt: item.alt, loading: 'lazy' }
                })
            );
        }

        const metaTop = createElement('div', { className: 'film-meta-top mono' });
        metaTop.append(
            createElement('span', { text: item.labelLeft }),
            createElement('span', { text: item.labelRight })
        );

        media.append(
            createElement('div', { className: 'gallery-scrim', attrs: { 'aria-hidden': 'true' } }),
            metaTop
        );

        if (isVideo) {
            media.appendChild(createVideoControls());
        }

        const caption = createElement('figcaption', { className: 'gallery-caption' });
        caption.append(
            createElement('h3', { text: item.title }),
            createElement('p', { text: item.caption })
        );

        figure.append(media, caption);
        frag.appendChild(figure);
    });

    container.replaceChildren(frag);
};
