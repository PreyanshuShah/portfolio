/**
 * Single source of truth for all 6 featured case studies.
 * Consumed by both the showcase section and the slide-over detail modal.
 */

import { PROFILE } from './profile.js';

export const PROJECTS = [
    {
        id: 'bookery',
        number: '01',
        category: 'Full-Stack Web Platform',
        title: 'Bookery',
        image: 'assets/project-bookery.jpg',
        alt: 'Bookery online bookstore and library management platform showcase',
        description: 'Created an online platform for book purchases and library management, featuring user reviews, secure payments, and real-time inventory tracking.',
        contribution: 'Built the end-to-end platform combining ASP.NET Core backend services, a React.js storefront, and PostgreSQL inventory tracking.',
        highlights: [
            'Full-stack architecture pairing an ASP.NET Core backend with a React.js frontend and PostgreSQL database.',
            'Supports both online book purchases and organized library management workflows.',
            'Includes user reviews, secure payment integration, and real-time inventory tracking.'
        ],
        tags: ['ASP.NET Core', 'React.js', 'PostgreSQL'],
        repoUrl: PROFILE.social.github
    },
    {
        id: 'kurash',
        number: '02',
        category: 'Real-Time Mobile & Broadcast',
        title: 'Kurash Championship Scoreboard App',
        image: 'assets/project-kurash.jpg',
        alt: 'Kurash Championship Scoreboard App live broadcast showcase',
        description: 'Developed a real-time score analysis and broadcasting system for the Kurash Championship, integrating live data management with Supabase.',
        contribution: 'Engineered the Flutter scoring and broadcast interface integrated with Supabase for live championship data synchronization.',
        highlights: [
            'Real-time score analysis and live broadcasting built for tournament match tracking.',
            'Supabase backend handles live data management and instant scoreboard updates.',
            'Cross-platform Flutter interface focused on clarity and fast match-day operation.'
        ],
        tags: ['Flutter', 'Supabase'],
        repoUrl: PROFILE.social.github
    },
    {
        id: 'yatra',
        number: '03',
        category: 'Mobile Application',
        title: 'Yatra App',
        image: 'assets/project-yatra.jpg',
        alt: 'Yatra App vehicle rental and guide booking mobile application showcase',
        description: 'Designed a vehicle rental app offering features like destination search, local guide hiring, listing own vehicles, and specific searches.',
        contribution: 'Designed and implemented the mobile experience with destination filtering, guide booking, and owner vehicle listings backed by Django and MySQL.',
        highlights: [
            'Destination-driven search experience with tailored filters for specific travel needs.',
            'Enables users to hire local guides and list their own vehicles for rental.',
            'Powered by a Flutter mobile client connected to a Django and MySQL backend.'
        ],
        tags: ['Flutter', 'Django', 'MySQL'],
        repoUrl: PROFILE.social.github
    },
    {
        id: 'cloth-manager',
        number: '04',
        category: 'Mobile Inventory System',
        title: 'Cloth Manager',
        image: 'assets/project-cloth-manager.jpg',
        alt: 'Cloth Manager clothing inventory and sales mobile app showcase',
        description: 'Built a mobile app to manage clothing stock, including features like inventory tracking and sales management.',
        contribution: 'Developed mobile stock-tracking and sales management flows connected to a Django and MySQL backend.',
        highlights: [
            'Streamlines clothing retail operations with structured stock and inventory tracking.',
            'Includes daily sales management workflows designed for quick mobile use.',
            'Built using Flutter for the mobile interface backed by Django and MySQL.'
        ],
        tags: ['Flutter', 'Django', 'MySQL'],
        repoUrl: PROFILE.social.github
    },
    {
        id: 'monitor-ecom',
        number: '05',
        category: 'Web E-Commerce',
        title: 'E-commerce for Monitor',
        image: 'assets/project-monitor-ecom.jpg',
        alt: 'E-commerce for Monitor shopping platform showcase',
        description: 'Implemented an online shopping platform to manage monitor inventory, including user authentication and order processing.',
        contribution: 'Implemented user authentication, monitor catalog/inventory control, and order processing using Java, JSP, JSTL, and MySQL.',
        highlights: [
            'Handles user authentication, monitor inventory management, and end-to-end order processing.',
            'Server-rendered web application built with Java, JSP, and JSTL.',
            'Relational data storage powered by MySQL.'
        ],
        tags: ['Java', 'JSTL', 'JSP', 'MySQL'],
        repoUrl: PROFILE.social.github
    },
    {
        id: 'smart-street-light',
        number: '06',
        category: 'Hardware & IoT System',
        title: 'Smart Street Light',
        image: 'assets/project-smart-street-light.jpg',
        alt: 'Smart Street Light automated IoT lighting system showcase',
        description: 'Developed a system that automatically controls street lights based on ambient light and object detection, improving energy efficiency.',
        contribution: 'Built the Arduino automation logic integrating LDR ambient sensing and IR/LIDAR object detection for energy-efficient lighting control.',
        highlights: [
            'Combines ambient light sensing (LDR) with object detection using IR/LIDAR sensors.',
            'Arduino-controlled automation reduces unnecessary power usage.',
            'Practical embedded system demonstrating real-world sensor-driven efficiency.'
        ],
        tags: ['IR/LIDAR Sensors', 'LDR', 'Arduino'],
        repoUrl: PROFILE.social.github
    }
];

export const getProjectById = (id) =>
    PROJECTS.find((project) => project.id === id) || null;
