/**
 * Experience, education, and certifications timeline data.
 * Dates and details preserved verbatim from portfolio and CV.
 */

export const TIMELINE_FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'work', label: 'Work' },
    { id: 'education', label: 'Education' },
    { id: 'certs', label: 'Certifications' }
];

export const CERTIFICATIONS = [
    { issuer: 'AWS Academy', name: 'AWS Academy Graduate — Cloud Foundations' },
    { issuer: 'AWS Academy', name: 'AWS Academy Graduate — Machine Learning Foundations' },
    { issuer: 'LinkedIn Learning', name: 'Python Essential Training' },
    { issuer: 'LinkedIn Learning', name: 'Getting Started with Network Administration' }
];

export const JOURNEY_ENTRIES = [
    {
        kind: 'work',
        kindLabel: 'Work',
        date: '06/2024 — 09/2024',
        title: 'CS Nepal',
        badge: 'Flutter Intern',
        location: 'Yanglung Chowk, Dharan-10',
        points: [
            'Conducted code reviews ensuring quality and consistency in Flutter codebases.',
            'Integrated user feedback for improved app performance and user satisfaction.',
            'Utilized Git for collaborative development and version control.',
            'Diagnosed and fixed issues to maintain high app performance.'
        ]
    },
    {
        kind: 'education',
        kindLabel: 'Education',
        date: 'May 2022 — July 2025',
        title: 'Itahari International College',
        badge: 'BSc (Hons) Computing',
        location: 'Sundar Haraicha, Dulhari · London Metropolitan University',
        points: []
    },
    {
        kind: 'work',
        kindLabel: 'Work',
        date: '2020 — 2022',
        title: 'Clothing Store',
        badge: 'Sales Associate',
        location: 'Retail & Customer Operations',
        points: [
            'Assisted customers in product selection and purchases.',
            'Built positive customer relationships to encourage repeat sales.',
            'Handled billing, stock arrangement, and daily sales support.',
            'Improved communication and persuasion skills through direct selling.'
        ]
    },
    {
        kind: 'education',
        kindLabel: 'Education',
        date: '2021',
        title: 'Summit Secondary School',
        badge: 'SLC / +2',
        location: 'Dharan-9, Sunsari',
        points: []
    },
    {
        kind: 'certs',
        date: 'CERTIFICATIONS',
        certifications: CERTIFICATIONS
    }
];
