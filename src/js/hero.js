/* =============================================
   hero.js — Hero Section Component
   ============================================= */

import { KD } from './data.js';

export function renderHero() {
    const root = document.getElementById('hero-root');
    root.innerHTML = `
    <section id="hero">
      <div class="glow-orb glow-orb-1"></div>
      <div class="glow-orb glow-orb-2"></div>
      <div class="container">
        <div class="hero-inner">

          <!-- Left: Text -->
          <div class="hero-content">
            <div class="hero-badge">
              <span class="hero-badge-dot"></span>
              ${KD.available ? 'Available for new projects' : 'Currently unavailable'}
            </div>

            <div class="hero-name">
              Hi, I'm <span class="gradient-text">${KD.name}</span>
            </div>

            <p class="hero-caption">${KD.username} &mdash; ${KD.caption}</p>

            <div class="hero-typewriter">
              <span id="typewriter-text"></span><span class="cursor-blink">|</span>
            </div>

            <p class="hero-desc">${KD.bio}</p>

            <div class="hero-actions">
              <a href="#projects" class="btn btn-primary">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                View My Work
              </a>
              <a href="#contact" class="btn btn-outline">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                Get In Touch
              </a>
            </div>

            <div class="hero-stats">
              <div class="stat">
                <div class="stat-num" data-count="40">0+</div>
                <div class="stat-label">Projects Done</div>
              </div>
              <div class="stat">
                <div class="stat-num" data-count="39">0+</div>
                <div class="stat-label">Happy Clients</div>
              </div>
              <div class="stat">
                <div class="stat-num" data-count="3">0</div>
                <div class="stat-label">Years Exp.</div>
              </div>
            </div>
          </div>

          <!-- Right: Visual -->
          <div class="hero-visual">
            <div class="hero-avatar-wrap">
              <div class="hero-avatar-ring-2"></div>
              <div class="hero-avatar-ring"></div>
              <div class="hero-avatar">
                <div class="hero-avatar-placeholder">
                  <img src="${KD.avatar}" alt="${KD.name}" />
                </div>
              </div>
              <div class="hero-skill-badges">
                <div class="skill-badge b1">⚡ React.js</div>
                <div class="skill-badge b2">🎨 UI / UX</div>
                <div class="skill-badge b3">🚀 Next.js</div>
                <div class="skill-badge b4">🔧 Node.js</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    <div class="section-divider"></div>
  `;

    startTypewriter();
    animateCounters();
}

/* ---- Typewriter ---- */
function startTypewriter() {
    const el = document.getElementById('typewriter-text');
    const roles = KD.roles;
    let ri = 0,
        ci = 0,
        deleting = false;

    function type() {
        const current = roles[ri];
        if (!deleting) {
            el.textContent = current.slice(0, ++ci);
            if (ci === current.length) {
                deleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            el.textContent = current.slice(0, --ci);
            if (ci === 0) {
                deleting = false;
                ri = (ri + 1) % roles.length;
            }
        }
        setTimeout(type, deleting ? 50 : 90);
    }
    setTimeout(type, 800);
}

/* ---- Animated Counters ---- */
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        let count = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count + '+';
            if (count >= target) clearInterval(timer);
        }, 50);
    });
}