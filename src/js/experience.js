/* =============================================
   experience.js — Experience / Timeline Component
   ============================================= */

import { KD } from './data.js';

export function renderExperience() {
    const root = document.getElementById('experience-root');

    const itemsHTML = KD.experience.map(e => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-period">${e.period}</div>
      <h3 class="timeline-role">${e.role}</h3>
      <div class="timeline-company">@ ${e.company}</div>
      <p class="timeline-desc">${e.desc}</p>
      <div class="timeline-tags">
        ${e.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');

  root.innerHTML = `
    <section id="experience">
      <div class="container">
        <p class="section-label">My Journey</p>
        <h2 class="section-title reveal">
          Experience &amp; <span class="gradient-text">Growth</span>
        </h2>
        <p class="reveal" style="color:var(--text-secondary);max-width:560px;line-height:1.8;margin-bottom:1rem;">
          Every project taught me something new. Here's how my story unfolded.
        </p>

        <div class="timeline">
          ${itemsHTML}
        </div>
      </div>
    </section>
    <div class="section-divider"></div>
  `;

  /* Animate timeline items on scroll */
  const items = document.querySelectorAll('.timeline-item');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 150);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => obs.observe(item));
}