import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { PROFILE, NAVIGATION_ITEMS, SOCIAL_LINKS } from '../js/data/profile.js';
import { CORE_SKILLS, SKILLS, SKILL_CATEGORIES } from '../js/data/skills.js';
import { PROJECTS, getProjectById } from '../js/data/projects.js';
import { GALLERY_ITEMS } from '../js/data/gallery.js';
import { CERTIFICATIONS, JOURNEY_ENTRIES, TIMELINE_FILTERS } from '../js/data/journey.js';

const ROOT = process.cwd();
const read = (relPath) => fs.readFileSync(path.join(ROOT, relPath), 'utf8');
const exists = (relPath) => fs.existsSync(path.join(ROOT, relPath));

const collectFiles = (dir, ext) => {
    const entries = fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true });
    const results = [];
    for (const entry of entries) {
        const rel = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectFiles(rel, ext));
        } else if (entry.name.endsWith(ext)) {
            results.push(rel);
        }
    }
    return results;
};

test('data integrity: profile, navigation, and socials', () => {
    assert.equal(PROFILE.name, 'Preyanshu Shah');
    assert.ok(PROFILE.email.includes('@'));
    assert.ok(exists(PROFILE.cvPath), `Missing CV: ${PROFILE.cvPath}`);
    assert.ok(exists(PROFILE.portrait.src), `Missing portrait: ${PROFILE.portrait.src}`);
    assert.equal(NAVIGATION_ITEMS.length, 6);
    assert.equal(SOCIAL_LINKS.length, 4);
});

test('data integrity: skills catalog contains 36 technologies and 10 core items', () => {
    assert.equal(SKILLS.length, 36);
    assert.equal(CORE_SKILLS.length, 10);
    const validCategories = new Set(SKILL_CATEGORIES.map((c) => c.id));
    for (const skill of SKILLS) {
        assert.ok(skill.name, 'Skill name is required');
        assert.ok(validCategories.has(skill.category), `Invalid category: ${skill.category}`);
        assert.ok(skill.icon || skill.glyph, `Skill needs icon or glyph: ${skill.name}`);
    }
});

test('data integrity: projects, case study lookup, and assets', () => {
    assert.equal(PROJECTS.length, 6);
    const ids = new Set(PROJECTS.map((p) => p.id));
    assert.equal(ids.size, PROJECTS.length, 'Project IDs must be unique');

    for (const project of PROJECTS) {
        assert.ok(exists(project.image), `Missing project image: ${project.image}`);
        assert.ok(project.contribution.length > 0, `Missing contribution: ${project.id}`);
        assert.ok(project.highlights.length >= 2, `Expected highlights for ${project.id}`);
        assert.ok(project.tags.length >= 2, `Expected tags for ${project.id}`);
        assert.deepEqual(getProjectById(project.id), project);
    }
    assert.equal(getProjectById('nonexistent-id'), null);
});

test('data integrity: gallery media and timeline entries', () => {
    assert.equal(GALLERY_ITEMS.length, 4);
    for (const item of GALLERY_ITEMS) {
        assert.ok(exists(item.src), `Missing gallery asset: ${item.src}`);
        assert.ok(['image', 'video'].includes(item.type));
    }

    assert.equal(TIMELINE_FILTERS.length, 4);
    assert.equal(CERTIFICATIONS.length, 4);
    assert.equal(JOURNEY_ENTRIES.length, 5);
});

test('HTML security, SEO, zero inline styles, and valid anchors', () => {
    const html = read('index.html');

    // Canonical URL and JSON-LD schema
    assert.ok(html.includes('href="https://preyanshushah.com.np/"'));
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, 'Missing JSON-LD schema');
    const schema = JSON.parse(ldMatch[1]);
    assert.equal(schema['@type'], 'Person');
    assert.equal(schema.name, 'Preyanshu Shah');

    // Security: every target="_blank" has noopener noreferrer
    for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
        assert.ok(match[0].includes('noopener') && match[0].includes('noreferrer'), `Unsafe link: ${match[0]}`);
    }

    // No inline styles or inline event handlers
    assert.equal(html.includes('style="'), false, 'Found inline style attribute in index.html');
    assert.equal(/\son[a-z]+="/i.test(html), false, 'Found inline event handler in index.html');

    // All internal #anchors resolve to existing IDs
    for (const match of html.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(html.includes(`id="${match[1]}"`), `Broken anchor #${match[1]}`);
    }

    // Active local assets exist
    const stripped = html.replace(/<!--[\s\S]*?-->/g, '');
    for (const match of stripped.matchAll(/(?:src|href)="(?!https?:|mailto:|#|data:)([^"]+)"/g)) {
        assert.ok(exists(match[1]), `Missing local asset: ${match[1]}`);
    }

    // Mount points used by render modules exist
    for (const id of ['core-stack-grid', 'skills-filter-bar', 'skills-matrix', 'case-studies', 'beyond-gallery', 'timeline-tabs', 'interactive-timeline']) {
        assert.ok(html.includes(`id="${id}"`), `Missing mount point #${id}`);
    }
});

test('CSS architecture: imports resolve, braces balanced, no dead placeholders', () => {
    const entry = read('styles.css');
    const imports = [...entry.matchAll(/@import url\("([^"]+)"\);/g)].map((m) => m[1]);
    assert.ok(imports.length >= 6, 'Expected modular CSS imports');

    const deadClasses = [
        'aperture-monogram', 'aperture-orbit', 'aperture-ring',
        'film-canvas', 'film-center', 'film-sprockets',
        'frame-slot-tag', 'frame-watermark',
        'portrait-caption', 'portrait-footer-strip', 'portrait-note', 'portrait-placeholder'
    ];

    for (const file of ['styles.css', ...imports]) {
        assert.ok(exists(file), `Missing CSS file: ${file}`);
        const css = read(file);
        const open = (css.match(/\{/g) || []).length;
        const close = (css.match(/\}/g) || []).length;
        assert.equal(open, close, `Unbalanced braces in ${file}: ${open} vs ${close}`);
        for (const dead of deadClasses) {
            assert.equal(css.includes(`.${dead}`), false, `Dead class .${dead} found in ${file}`);
        }
    }
});

test('ES modules: all files pass syntax check and local imports resolve', () => {
    const jsFiles = collectFiles('js', '.js');
    assert.ok(jsFiles.length >= 20, `Expected modular JS files, found ${jsFiles.length}`);
    assert.equal(exists('script.js'), false, 'Obsolete root script.js should be removed');

    for (const file of jsFiles) {
        execFileSync(process.execPath, ['--check', file]);
        const src = read(file);
        for (const match of src.matchAll(/from\s+'(\.[^']+)'/g)) {
            const resolved = path.resolve(path.dirname(path.join(ROOT, file)), match[1]);
            assert.ok(fs.existsSync(resolved), `Broken import "${match[1]}" in ${file}`);
        }
    }
});
