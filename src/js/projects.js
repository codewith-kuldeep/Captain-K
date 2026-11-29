/* =============================================
   projects.js — Projects Showcase Component
   ============================================= */


import { KD } from './data.js';

let activeFilter = 'all';


export function renderProjects() {
    const root = document.getElementById('projects-root');

    const categories = ['all', ...new Set(KD.projects.map(p => p.category))];

    const filtersHTML = categories.map(cat => `
    <button class="filter-btn${cat === 'all' ? ' active' : ''}" data-filter="${cat}">
      ${cat.charAt(0).toUpperCase() + cat.slice(1)}
    </button>
  `).join('');

    root.innerHTML = `
    <section id="projects">
      <div class="container">
        <p class="section-label">Portfolio</p>
        <h2 class="section-title reveal">
          Featured <span class="gradient-text">Projects</span>
        </h2>
        <p class="reveal" style="color:var(--text-secondary);max-width:560px;line-height:1.8;">
          A curated showcase of my work — from client websites to personal experiments.
          Each project is built with care, craft, and clean code.
        </p>

        <!-- Filters -->
        <div class="projects-filter reveal">
          ${filtersHTML}
        </div>

        <!-- Grid -->
        <div class="projects-grid" id="projects-grid"></div>
      </div>
    </section>
    <div class="section-divider"></div>
  `;

    /* Render cards */
    renderCards('all');

    /* Filter buttons */
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCards(btn.dataset.filter);
        });
    });
}

function renderCards(filter) {
    const grid = document.getElementById('projects-grid');
    const filtered = filter === 'all' ?
        KD.projects :
        KD.projects.filter(p => p.category === filter);

    grid.innerHTML = filtered.map((p, i) => `
    <div class="project-card" style="transition-delay:${i * 80}ms">
      <div class="project-thumb">
        <span style="font-size:3.5rem">${p.emoji}</span>
        <span class="project-status ${p.status}">${p.status === 'live' ? '🟢 Live' : '🔨 WIP'}</span>
      </div>
      <div class="project-body">
        <div class="project-tags">
          ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-links">
          <a href="${p.demo}" class="project-link demo" target="_blank" rel="noopener">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Live Demo
          </a>
          <a href="${p.code}" class="project-link code" target="_blank" rel="noopener">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>
            Code
          </a>
        </div>
      </div>
    </div>
  `).join('');

  /* Animate newly rendered cards */
  setTimeout(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.project-card').forEach(c => obs.observe(c));
  }, 50);
}