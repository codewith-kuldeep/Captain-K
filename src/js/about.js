/* =============================================
   about.js — About Section Component
   ============================================= */

import { KD } from './data.js';

export function renderAbout() {
    const root = document.getElementById('about-root');

    const skillsHTML = KD.skills
        .map((s, i) => `<span class="skill-pill reveal" style="transition-delay:${i * 40}ms">${s}</span>`)
        .join('');

    const cardsHTML = KD.aboutCards.map(c => `
    <div class="about-card${c.span2 ? ' span2' : ''} reveal">
      <div class="about-card-icon">${c.icon}</div>
      <div class="about-card-title">${c.title}</div>
      <div class="about-card-desc">${c.desc}</div>
    </div>
  `).join('');

    root.innerHTML = `
    <section id="about">
      <div class="container">
        <div class="about-grid">

          <!-- Left: Text + Skills -->
          <div>
            <p class="section-label">About Me</p>
            <h2 class="section-title reveal">
              Turning <span class="gradient-text">ideas</span><br>
              into digital reality
            </h2>
            <p class="reveal" style="color:var(--text-secondary);font-size:1.05rem;line-height:1.9;margin-bottom:1rem;">
              ${KD.bio}
            </p>
            <p class="reveal" style="color:var(--text-secondary);font-size:.95rem;line-height:1.9;margin-bottom:2rem;">
              Based in <strong style="color:var(--text-primary)">${KD.location}</strong>, I work with clients worldwide to deliver web solutions that are not just functional — they're memorable.
            </p>

            <p class="about-skills-title reveal">Tech Stack & Tools</p>
            <div class="skills-cloud reveal">
              ${skillsHTML}
            </div>
          </div>

          <!-- Right: Cards grid -->
          <div class="about-visual">
            ${cardsHTML}
          </div>

        </div>
      </div>
    </section>
    <div class="section-divider"></div>
  `;
}