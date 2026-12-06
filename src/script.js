'use strict';

const controls = [...document.querySelectorAll('[data-lang]')];
const texts = [...document.querySelectorAll('[data-i18n]')];
const images = [...document.querySelectorAll('[data-alt]')];
const labels = [...document.querySelectorAll('[data-label]')];
const status = document.querySelector('#status');
const description = document.querySelector('meta[name="description"]');
let current = 'en';

function switchLanguage(lang) {
    if (!['en', 'kk', 'ru'].includes(lang)) {
        return;
    }

    const dictionary = typeof translations !== 'undefined' ? translations[lang] : null;
    const keys = [
        ...texts.map(el => el.dataset.i18n),
        ...labels.map(el => el.dataset.label),
        ...images.map(el => el.dataset.alt),
        'lightTheme',
        'darkTheme',
        'title',
        'description',
        'error'
    ];

    if (!dictionary || !keys.every(key => typeof dictionary[key] === 'string' && dictionary[key].trim())) {
        status.textContent = typeof translations !== 'undefined'
            ? (translations[current]?.error || 'Language could not be changed.')
            : 'Language could not be changed.';
        return;
    }

    texts.forEach(el => {
        el.textContent = dictionary[el.dataset.i18n];
    });

    labels.forEach(el => {
        el.setAttribute('aria-label', dictionary[el.dataset.label]);
    });

    images.forEach(el => {
        el.alt = dictionary[el.dataset.alt];
    });

    document.documentElement.lang = lang;
    document.title = dictionary.title;
    description.content = dictionary.description;

    controls.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });

    current = lang;
    updateThemeButton();
    status.textContent = '';
}

controls.forEach(button => {
    button.addEventListener('click', () => switchLanguage(button.dataset.lang));
});

const menu = document.querySelector('[data-testid="menu"]');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
    nav.hidden = mobile.matches && !open;
    menu.setAttribute('aria-expanded', String(open));
}

function syncMenu() {
    menu.hidden = !mobile.matches;
    setMenu(false);
}

menu.addEventListener('click', () => {
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
});

nav.addEventListener('click', event => {
    if (mobile.matches && event.target.closest('a')) {
        setMenu(false);
    }
});

menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        setMenu(false);
    }
});

nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches) {
        setMenu(false);
        menu.focus();
    }
});

mobile.addEventListener('change', syncMenu);
syncMenu();

// Theme selection stays in memory for the current page.
const themeButton = document.querySelector('.theme-toggle');
let lightTheme = false;

function updateThemeButton() {
    const key = lightTheme ? 'darkTheme' : 'lightTheme';
    const dictionary = typeof translations !== 'undefined' ? translations[current] : null;
    themeButton.textContent = dictionary?.[key] || (lightTheme ? 'Dark theme' : 'Light theme');
    themeButton.setAttribute('aria-pressed', String(lightTheme));
}

themeButton.addEventListener('click', () => {
    lightTheme = !lightTheme;
    document.documentElement.dataset.theme = lightTheme ? 'light' : 'dark';
    updateThemeButton();
});
updateThemeButton();

// Native horizontal scrolling supports touch swipes and trackpads.
const gallery = document.querySelector('#interest-gallery');
const previous = document.querySelector('#gallery-prev');
const next = document.querySelector('#gallery-next');

function moveGallery(direction) {
    const card = gallery.querySelector('figure');
    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gallery.scrollBy({
        left: direction * (card.getBoundingClientRect().width + gap),
        behavior: reducedMotion ? 'instant' : 'smooth'
    });
}

previous.addEventListener('click', () => moveGallery(-1));
next.addEventListener('click', () => moveGallery(1));
