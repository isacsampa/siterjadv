/* ===================================================
   JR Advocacia — main.js  (performance-optimized)
   =================================================== */

(function () {
  'use strict';

  // ── Utilitário: executa apenas após o DOM estar pronto ──
  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); }
    else { document.addEventListener('DOMContentLoaded', fn, { once: true }); }
  }

  ready(function () {

    // ────────────────────────────────────────────────────
    // 1. Efeito de scroll no navbar (rAF + throttle)
    //    Não acessa o DOM no scroll handler — apenas flags
    // ────────────────────────────────────────────────────
    const navEl = document.querySelector('nav.site-nav');
    if (navEl) {
      let ticking = false;
      let lastScrollY = 0;

      window.addEventListener('scroll', function () {
        lastScrollY = window.scrollY;
        if (!ticking) {
          requestAnimationFrame(function () {
            navEl.classList.toggle('nav-scrolled', lastScrollY > 60);
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }

    // ────────────────────────────────────────────────────
    // 2. Menu mobile (hamburger toggle)
    // ────────────────────────────────────────────────────
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-menu-panel');
    if (mobileBtn && mobilePanel) {
      mobileBtn.addEventListener('click', function () {
        const isOpen = mobilePanel.classList.toggle('is-open');
        const icon = mobileBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = isOpen ? 'close' : 'menu';
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // ────────────────────────────────────────────────────
    // 3. Filtros da página Insights
    // ────────────────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterBtns.forEach(function (b) { b.classList.remove('active-filter'); });
          btn.classList.add('active-filter');
        });
      });
    }

    // ────────────────────────────────────────────────────
    // 4. Formulário de contato — feedback visual
    // ────────────────────────────────────────────────────
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const successEl = document.getElementById('form-success');
        const originalHTML = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando…';

        // Substituir por fetch() real quando necessário
        setTimeout(function () {
          submitBtn.innerHTML = '✓ &nbsp;Mensagem Enviada!';
          if (successEl) successEl.classList.add('is-visible');
          contactForm.reset();
          setTimeout(function () {
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            if (successEl) successEl.classList.remove('is-visible');
          }, 4000);
        }, 1500);
      });
    }

    // ────────────────────────────────────────────────────
    // 5. Smooth scroll para âncoras internas
    //    (fallback para browsers sem scroll-behavior nativo)
    // ────────────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ────────────────────────────────────────────────────
    // 6. Animações de entrada via Intersection Observer
    //    Usa rootMargin para iniciar antes da viewport
    // ────────────────────────────────────────────────────
    if ('IntersectionObserver' in window) {
      // Respeita prefer-reduced-motion
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!prefersReduced) {
        const observer = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in');
              obs.unobserve(entry.target); // Observa apenas uma vez
            }
          });
        }, {
          threshold: 0.08,
          rootMargin: '0px 0px -40px 0px'
        });

        document.querySelectorAll('.observe-me').forEach(function (el) {
          observer.observe(el);
        });
      } else {
        // Motion reduzida: exibe tudo imediatamente
        document.querySelectorAll('.observe-me').forEach(function (el) {
          el.classList.add('animate-in');
        });
      }
    }

    // ────────────────────────────────────────────────────
    // 7. Lazy load de imagens via Intersection Observer
    //    (reforça atributos loading="lazy" nativos)
    // ────────────────────────────────────────────────────
    if ('IntersectionObserver' in window && 'loading' in HTMLImageElement.prototype === false) {
      // Apenas para browsers sem suporte nativo a loading="lazy"
      const imgObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            obs.unobserve(img);
          }
        });
      }, { rootMargin: '200px 0px' });

      document.querySelectorAll('img[data-src]').forEach(function (img) {
        imgObserver.observe(img);
      });
    }

  });

})();
