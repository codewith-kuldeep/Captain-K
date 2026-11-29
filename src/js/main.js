/* =============================================
   main.js — Bootstrap / App Entry Point
   ============================================= */

import { initCanvas } from './animations.js';
import { initScrollReveal } from './animations.js';
import { initCursor } from './animations.js';
import { initSmoothScroll } from './animations.js';

import { renderNavbar } from './navbar.js';
import { renderHero } from './hero.js';
import { renderAbout } from './about.js';
import { renderExperience } from './experience.js';
import { renderProjects } from './projects.js';
import { renderContact } from './contact.js';
import { renderFooter } from './footer.js';


import './about.js';
import './animations.js'
import './contact.js';
import './data.js'
import './experience.js';
import './footer.js';
import './hero.js';
import './navbar.js';
import './projects.js';





document.addEventListener('DOMContentLoaded', () => {

    /* 1. Render all sections */
    renderNavbar();
    renderHero();
    renderAbout();
    renderExperience();
    renderProjects();
    renderContact();
    renderFooter();

    /* 2. Init canvas particles */
    initCanvas();

    /* 3. Init scroll reveal */
    initScrollReveal();

    /* 4. Init custom cursor */
    initCursor();

    /* 5. Smooth scroll */
    initSmoothScroll();

    /* 6. Hide loader after short delay */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    });
    /* Fallback if load event already fired */
    setTimeout(() => loader.classList.add('hidden'), 2500);

    /* 7. Re-run scroll reveal after all render */
    setTimeout(initScrollReveal, 300);
});