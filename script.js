/* ============================================
   ARJUN B N — PORTFOLIO INTERACTIONS
   Scroll Reveals, Sticky Header, Side Nav
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- SCROLL REVEAL ----
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    reveals.forEach(el => revealObserver.observe(el));

    // ---- STICKY HEADER ----
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // ---- SIDE NAV ACTIVE STATE ----
    const sideLinks = document.querySelectorAll('.side-nav a[data-section]');
    const sections = [];

    sideLinks.forEach(link => {
        const sectionId = link.getAttribute('data-section');
        const section = document.getElementById(sectionId);
        if (section) sections.push({ el: section, link: link });
    });

    const sideNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const match = sections.find(s => s.el === entry.target);
            if (match) {
                if (entry.isIntersecting) {
                    sideLinks.forEach(l => l.classList.remove('active'));
                    match.link.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-20% 0px -40% 0px'
    });

    sections.forEach(s => sideNavObserver.observe(s.el));

    // ---- SMOOTH SCROLL FOR NAV LINKS ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- STAGGERED REVEALS ----
    // Add slight delays to cards within grids for a cascading effect
    const staggerContainers = document.querySelectorAll('.certs-grid, .skills-bento, .transition-bento');

    staggerContainers.forEach(container => {
        const children = container.querySelectorAll('.reveal');
        children.forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.08}s`;
        });
    });

    // ---- BENTO NUMBER COUNT-UP ANIMATION ----
    const bentoNumbers = document.querySelectorAll('.bento-number');

    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                const text = entry.target.textContent;
                const match = text.match(/^(\d+)/);
                if (match) {
                    const target = parseInt(match[1]);
                    const suffix = text.replace(match[1], '');
                    let current = 0;
                    const step = Math.max(1, Math.floor(target / 40));
                    const interval = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(interval);
                        }
                        entry.target.innerHTML = current + suffix;
                    }, 30);
                }
            }
        });
    }, { threshold: 0.5 });

    bentoNumbers.forEach(el => countObserver.observe(el));

});
