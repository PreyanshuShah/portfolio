/**
 * Centralized application constants and configuration values.
 */
export const SITE_CONFIG = {
    domain: 'https://preyanshushah.com.np/',
    timeZone: 'Asia/Kathmandu',
    timeZoneLabel: 'NPT',
    storageKeys: {
        theme: 'theme'
    }
};

export const TIMINGS = {
    clockIntervalMs: 30_000,
    roleRotateMs: 3_000,
    roleExitCleanupMs: 600,
    copyResetMs: 2_200
};

export const BREAKPOINTS = {
    mobileCanvas: 768
};

export const CANVAS_CONFIG = {
    mobileParticleCount: 26,
    desktopParticleCount: 52,
    mobileLinkDistance: 100,
    desktopLinkDistance: 145,
    repelRadius: 180,
    pointerLerp: 0.05,
    cursorLerp: 0.16,
    magneticStrength: 0.17
};

export const MEDIA_QUERY = {
    reducedMotion: '(prefers-reduced-motion: reduce)',
    finePointer: '(hover: hover) and (pointer: fine)'
};

export const OBSERVER_CONFIG = {
    sectionMargin: '-38% 0px -52% 0px',
    revealThreshold: 0.1,
    revealMargin: '0px 0px -40px 0px',
    videoAudioThreshold: 0.45
};
