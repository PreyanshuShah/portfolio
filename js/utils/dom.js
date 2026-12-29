/**
 * Lightweight DOM & environment utilities with safe HTML escaping.
 */

import { MEDIA_QUERY } from '../constants.js';

export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export const prefersReducedMotion = () =>
    window.matchMedia(MEDIA_QUERY.reducedMotion).matches;

export const isFinePointer = () =>
    window.matchMedia(MEDIA_QUERY.finePointer).matches;

const HTML_ESCAPE_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
};

export const escapeHtml = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);

/**
 * Create an element with optional class name, attributes, and text content.
 */
export const createElement = (tag, options = {}) => {
    const el = document.createElement(tag);
    if (options.className) el.className = options.className;
    if (options.text !== undefined) el.textContent = options.text;
    if (options.attrs) {
        Object.entries(options.attrs).forEach(([key, val]) => {
            if (val !== undefined && val !== null) el.setAttribute(key, String(val));
        });
    }
    if (options.style) {
        Object.entries(options.style).forEach(([prop, val]) => {
            el.style.setProperty(prop, String(val));
        });
    }
    return el;
};

/**
 * Copy text to clipboard with legacy textarea fallback for restricted contexts.
 */
export const copyToClipboard = async (text) => {
    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Fall through to legacy execCommand fallback
        }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
        copied = document.execCommand('copy');
    } catch {
        copied = false;
    } finally {
        textarea.remove();
    }
    return copied;
};
