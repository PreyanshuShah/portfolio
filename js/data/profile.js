/**
 * Core identity, navigation, and social links.
 * Single source of truth for Preyanshu Shah's personal brand metadata.
 */

export const PROFILE = {
    name: 'Preyanshu Shah',
    firstName: 'PREYANSHU',
    lastName: 'SHAH',
    domain: 'preyanshushah.com.np',
    email: 'preyanshushah@gmail.com',
    cvPath: 'cv preyanshu shah.pdf',
    location: 'Dharan, Sunsari, Nepal',
    locationShort: 'DHARAN, NEPAL',
    coordinates: '26.81° N, 87.28° E',
    availability: 'Open to internships, freelance & collaborations',
    portrait: {
        src: 'assets/portrait.jpg',
        alt: 'Portrait of Preyanshu Shah'
    },
    roles: [
        'Full-Stack Developer',
        'Flutter & React Builder',
        'ASP.NET & Node Engineer',
        'Visual Maker',
        'Lifestyle Content Creator'
    ],
    social: {
        github: 'https://github.com/PreyanshuShah',
        linkedin: 'https://www.linkedin.com/in/preyanshu-shah-b58408266/',
        instagram: 'https://instagram.com/preyanshu_shah',
        instagramHandle: '@preyanshu_shah'
    }
};

export const NAVIGATION_ITEMS = [
    { id: 'about', label: 'About', mobileLabel: 'About', index: '01' },
    { id: 'skills', label: 'Stack', mobileLabel: 'Tech Stack', index: '02' },
    { id: 'projects', label: 'Work', mobileLabel: 'Selected Work', index: '03' },
    { id: 'beyond', label: 'Beyond', mobileLabel: 'Beyond the Code', index: '04' },
    { id: 'experience', label: 'Journey', mobileLabel: 'Experience', index: '05' },
    { id: 'contact', label: 'Contact', mobileLabel: 'Contact', index: '06' }
];

export const SOCIAL_LINKS = [
    { label: 'GitHub', href: PROFILE.social.github, external: true },
    { label: 'LinkedIn', href: PROFILE.social.linkedin, external: true },
    { label: 'Instagram', href: PROFILE.social.instagram, external: true },
    { label: 'Email', href: `mailto:${PROFILE.email}`, external: false }
];
