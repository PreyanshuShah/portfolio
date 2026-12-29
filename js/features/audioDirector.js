/**
 * Unified Audio Director coordinating background soundtrack playback
 * and the 04 / Visual Storytelling video via scroll position.
 */

import { OBSERVER_CONFIG } from '../constants.js';
import { prefersReducedMotion, qs } from '../utils/dom.js';

export const initAudioDirector = () => {
    const storyVideo = qs('#storytelling-video');
    const playBtn = qs('#video-toggle-play');
    const muteBtn = qs('#video-toggle-mute');
    const bgMusic = qs('#bg-music');
    const soundBtn = qs('#sound-toggle');

    const vpLabel = playBtn ? qs('.vp-label', playBtn) : null;
    const vmLabel = muteBtn ? qs('.vm-label', muteBtn) : null;
    const soundLabel = soundBtn ? qs('.sound-label', soundBtn) : null;

    let userPausedVideo = prefersReducedMotion();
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
        if (prefersReducedMotion()) {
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
        }, { threshold: OBSERVER_CONFIG.videoAudioThreshold });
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

        tryStartCurrentAudio();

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
};
