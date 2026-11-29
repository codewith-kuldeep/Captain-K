/* =============================================
   navbar.js — Navigation Component
   ============================================= */

export function renderNavbar() {
    const root = document.getElementById('navbar-root');
    root.innerHTML = `
    <div id="scroll-progress"></div>
    <nav id="navbar">
      <a href="#hero" class="nav-logo">Captain K </a>

      <ul class="nav-links" id="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact" class="nav-cta">Hire Me</a></li>
      </ul>

      <div class="nav-hamburger" id="hamburger" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </div>
    </nav>
  `;

    /* Hamburger */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.classList.remove('open');
        });
    });

    /* Scroll shrink + progress */
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        progress.style.width = scrolled + '%';
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* Active link highlighting */
    const sections = document.querySelectorAll('section[id]');
    const links = navLinks.querySelectorAll('a[href^="#"]');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const active = navLinks.querySelector(`a[href="#${e.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: .4 });
    sections.forEach(s => observer.observe(s));
}