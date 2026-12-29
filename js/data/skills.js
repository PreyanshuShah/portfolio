/**
 * Structured technology catalog — exact 36 verified technologies
 * from the existing portfolio and CV. No invented skills or percentages.
 */

const SIMPLE_ICON = (slug, hex) => `https://cdn.simpleicons.org/${slug}/${hex}`;

export const SKILL_CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'languages', label: 'Languages' },
    { id: 'frontend', label: 'Frontend & Mobile' },
    { id: 'backend', label: 'Backend & Data' },
    { id: 'cloud', label: 'Cloud & DevTools' },
    { id: 'design', label: 'Design & Workflow' }
];

export const SKILLS = [
    // Languages (6)
    { name: 'JavaScript', category: 'languages', type: 'Language', color: '#F7DF1E', icon: SIMPLE_ICON('javascript', 'F7DF1E') },
    { name: 'TypeScript', category: 'languages', type: 'Language', color: '#3178C6', icon: SIMPLE_ICON('typescript', '3178C6'), core: true, coreRole: 'Language' },
    { name: 'Python', category: 'languages', type: 'Language', color: '#3776AB', icon: SIMPLE_ICON('python', '3776AB') },
    { name: 'Java', category: 'languages', type: 'Language', color: '#ED8B00', glyph: 'Jv' },
    { name: 'HTML', category: 'languages', type: 'Language', color: '#E34F26', icon: SIMPLE_ICON('html5', 'E34F26') },
    { name: 'CSS', category: 'languages', type: 'Language', color: '#663399', icon: SIMPLE_ICON('css', '663399') },

    // Frontend & Mobile (6)
    { name: 'React.js', category: 'frontend', type: 'Frontend', color: '#61DAFB', icon: SIMPLE_ICON('react', '61DAFB'), core: true, coreRole: 'Web UI' },
    { name: 'Next.js', category: 'frontend', type: 'Framework', color: '#E5E7EB', icon: SIMPLE_ICON('nextdotjs', 'E5E7EB'), core: true, coreRole: 'Full-Stack Web' },
    { name: 'React Native', category: 'frontend', type: 'Mobile', color: '#61DAFB', icon: SIMPLE_ICON('react', '61DAFB') },
    { name: 'Flutter', category: 'frontend', type: 'Mobile', color: '#02569B', icon: SIMPLE_ICON('flutter', '02569B'), core: true, coreRole: 'Cross-Platform' },
    { name: 'Tailwind CSS', category: 'frontend', type: 'Styling', color: '#06B6D4', icon: SIMPLE_ICON('tailwindcss', '06B6D4'), core: true, coreRole: 'Styling' },
    { name: 'Zustand', category: 'frontend', type: 'State', color: '#94A3B8', glyph: 'Zu' },

    // Backend & Data (10)
    { name: 'Node.js', category: 'backend', type: 'Runtime', color: '#5FA04E', icon: SIMPLE_ICON('nodedotjs', '5FA04E'), core: true, coreRole: 'Runtime' },
    { name: 'Express.js', category: 'backend', type: 'Backend', color: '#E5E7EB', icon: SIMPLE_ICON('express', 'E5E7EB') },
    { name: 'ASP.NET Core', category: 'backend', type: 'Backend', color: '#512BD4', icon: SIMPLE_ICON('dotnet', '512BD4'), core: true, coreRole: 'Backend API' },
    { name: 'Django', category: 'backend', type: 'Backend', color: '#44B78B', icon: SIMPLE_ICON('django', '44B78B'), core: true, coreRole: 'Python Web' },
    { name: 'Prisma', category: 'backend', type: 'ORM', color: '#E5E7EB', icon: SIMPLE_ICON('prisma', 'E5E7EB') },
    { name: 'PostgreSQL', category: 'backend', type: 'Database', color: '#4169E1', icon: SIMPLE_ICON('postgresql', '4169E1'), core: true, coreRole: 'Database' },
    { name: 'MySQL', category: 'backend', type: 'Database', color: '#4479A1', icon: SIMPLE_ICON('mysql', '4479A1') },
    { name: 'MongoDB', category: 'backend', type: 'Database', color: '#47A248', icon: SIMPLE_ICON('mongodb', '47A248') },
    { name: 'Firebase', category: 'backend', type: 'BaaS', color: '#FFCA28', icon: SIMPLE_ICON('firebase', 'FFCA28') },
    { name: 'Supabase', category: 'backend', type: 'BaaS', color: '#3FCF8E', icon: SIMPLE_ICON('supabase', '3FCF8E'), core: true, coreRole: 'Realtime Data' },

    // Cloud & DevTools (10)
    { name: 'AWS', category: 'cloud', type: 'Cloud', color: '#FF9900', glyph: 'AWS' },
    { name: 'Docker', category: 'cloud', type: 'DevOps', color: '#2496ED', icon: SIMPLE_ICON('docker', '2496ED') },
    { name: 'Git', category: 'cloud', type: 'Version Ctrl', color: '#F05032', icon: SIMPLE_ICON('git', 'F05032') },
    { name: 'GitHub', category: 'cloud', type: 'Platform', color: '#E5E7EB', icon: SIMPLE_ICON('github', 'E5E7EB') },
    { name: 'Vercel', category: 'cloud', type: 'Deploy', color: '#E5E7EB', icon: SIMPLE_ICON('vercel', 'E5E7EB') },
    { name: 'Netlify', category: 'cloud', type: 'Deploy', color: '#00C7B7', icon: SIMPLE_ICON('netlify', '00C7B7') },
    { name: 'Railway', category: 'cloud', type: 'Deploy', color: '#E5E7EB', icon: SIMPLE_ICON('railway', 'E5E7EB') },
    { name: 'Postman', category: 'cloud', type: 'API Testing', color: '#FF6C37', icon: SIMPLE_ICON('postman', 'FF6C37') },
    { name: 'Jest', category: 'cloud', type: 'Testing', color: '#C21325', icon: SIMPLE_ICON('jest', 'C21325') },
    { name: 'Linux', category: 'cloud', type: 'System', color: '#FCC624', icon: SIMPLE_ICON('linux', 'FCC624') },

    // Design & Workflow (4)
    { name: 'Figma', category: 'design', type: 'Design', color: '#F24E1E', icon: SIMPLE_ICON('figma', 'F24E1E') },
    { name: 'Balsamiq', category: 'design', type: 'Wireframing', color: '#9CA3AF', glyph: 'Bq' },
    { name: 'VS Code', category: 'design', type: 'Editor', color: '#3B82F6', glyph: 'VS' },
    { name: 'Eclipse', category: 'design', type: 'IDE', color: '#7C68E8', icon: SIMPLE_ICON('eclipseide', '7C68E8') }
];

const CORE_ORDER = [
    'React.js',
    'Next.js',
    'Flutter',
    'TypeScript',
    'Node.js',
    'ASP.NET Core',
    'Django',
    'PostgreSQL',
    'Supabase',
    'Tailwind CSS'
];

export const CORE_SKILLS = CORE_ORDER
    .map((name) => SKILLS.find((skill) => skill.name === name))
    .filter(Boolean);
