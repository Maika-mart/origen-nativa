/**
 * ============================================================================
 * ORIGEN NATIVA — Interactividad Editorial
 * ============================================================================
 * - Renderizado dinámico de productos y experiencias desde config.js
 * - Filtrado por línea (Todos / Facial / Capilar)
 * - Ficha técnica interactiva (modal con 4 pestañas y acceso por teclado)
 * - Comparativa visual interactiva Antes / Después en testimonios
 * - Navegación glassmorphism con scroll-spy y menú móvil accesible
 * - Enlaces directos de WhatsApp e Instagram centralizados
 */

(function () {
  'use strict';

  const config = window.ORIGEN_NATIVA_CONFIG;
  if (!config) return;

  /* --------------------------------------------------------------------------
     Helpers de URL para WhatsApp e Instagram
  -------------------------------------------------------------------------- */
  function buildWhatsAppUrl(message) {
    const cleanPhone = String(config.contacto.whatsappNumero || '').replace(/\D/g, '');
    const text = encodeURIComponent(message || config.contacto.whatsappMensajeGeneral);
    return `https://wa.me/${cleanPhone}?text=${text}`;
  }

  function applyBrandLinks() {
    const generalWaUrl = buildWhatsAppUrl(config.contacto.whatsappMensajeGeneral);
    document.querySelectorAll('[data-wa-general]').forEach((el) => {
      el.setAttribute('href', generalWaUrl);
    });

    document.querySelectorAll('[data-wa-display]').forEach((el) => {
      el.textContent = config.contacto.whatsappDisplay;
    });

    document.querySelectorAll('[data-ig-link]').forEach((el) => {
      el.setAttribute('href', config.contacto.instagramUrl);
    });

    document.querySelectorAll('[data-ig-handle]').forEach((el) => {
      el.textContent = config.contacto.instagramUsuario;
    });
  }

  /* --------------------------------------------------------------------------
     Íconos SVG reutilizables (línea limpia)
  -------------------------------------------------------------------------- */
  const ICONS = {
    whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    bookOpen: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    compareArrows: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 3 12 9 6"/><polyline points="15 6 21 12 15 18"/></svg>`
  };

  /* --------------------------------------------------------------------------
     Renderizado del Catálogo de Productos Destacados
  -------------------------------------------------------------------------- */
  function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = config.productos
      .map((prod, idx) => {
        const chipsHtml = prod.chips
          .map((chip) => `<span class="active-chip">${chip}</span>`)
          .join('');
        const waUrl = buildWhatsAppUrl(prod.whatsappMensaje);

        return `
          <article class="product-card reveal reveal-delay-${idx + 1}" data-category="${prod.categoria}">
            <div class="product-card__media">
              <img src="${prod.imagen}" alt="${prod.nombre} — Origen Nativa" loading="lazy" width="900" height="1125" />
              <span class="product-card__badge">${prod.categoriaLabel}</span>
            </div>
            <div class="product-card__body">
              <span class="product-card__volume">${prod.volumen}</span>
              <h3 class="product-card__title">${prod.nombre}</h3>
              <p class="product-card__summary">${prod.resumen}</p>
              <div class="product-card__actives" aria-label="Activos botánicos principales">
                ${chipsHtml}
              </div>
              <div class="product-card__actions">
                <button type="button" class="btn btn--outline-olive" data-open-product="${prod.id}">
                  ${ICONS.bookOpen}
                  <span>Ver ficha botánica</span>
                </button>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">
                  ${ICONS.whatsapp}
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     Filtros de Catálogo (Todos / Línea Facial / Línea Capilar)
  -------------------------------------------------------------------------- */
  function setupCatalogFilters() {
    const buttons = document.querySelectorAll('.filter-pill');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle('is-active', isCurrent);
          b.setAttribute('aria-pressed', String(isCurrent));
        });

        document.querySelectorAll('.product-card').forEach((card) => {
          const match = filter === 'todos' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Modal de Ficha Técnica Interactiva (4 Pestañas)
  -------------------------------------------------------------------------- */
  const modal = document.getElementById('product-modal');
  let lastFocusedTrigger = null;

  function openProductModal(productId, triggerEl) {
    const prod = config.productos.find((p) => p.id === productId);
    if (!prod || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    document.getElementById('modal-img').src = prod.imagen;
    document.getElementById('modal-img').alt = `${prod.nombre} — Origen Nativa`;
    document.getElementById('modal-eyebrow').textContent = `${prod.categoriaLabel} · ${prod.volumen}`;
    document.getElementById('modal-title').textContent = prod.nombre;

    // Tab 1: Descripción
    document.getElementById('panel-descripcion').innerHTML = prod.descripcion
      .map((p) => `<p>${p}</p>`)
      .join('');

    // Tab 2: Beneficios
    document.getElementById('panel-beneficios').innerHTML = `
      <ul class="modal-list">
        ${prod.beneficios
          .map((item) => `<li><span class="modal-list__bullet" aria-hidden="true"></span><span>${item}</span></li>`)
          .join('')}
      </ul>
    `;

    // Tab 3: Activos / Fórmula
    document.getElementById('panel-activos').innerHTML = `
      <div class="actives-list">
        ${prod.activos
          .map(
            (act) => `
          <div class="active-item">
            <span class="active-item__name">${act.nombre}</span>
            <p class="active-item__desc">${act.detalle}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    // Tab 4: Modo de uso
    document.getElementById('panel-uso').innerHTML = `
      <ol class="ritual-steps">
        ${prod.modoUso
          .map(
            (step, i) => `
          <li class="ritual-step">
            <span class="ritual-step__num" aria-hidden="true">${i + 1}</span>
            <p>${step}</p>
          </li>
        `
          )
          .join('')}
      </ol>
    `;

    // Enlace WhatsApp del producto en modal
    const modalWa = document.getElementById('modal-wa-btn');
    modalWa.setAttribute('href', buildWhatsAppUrl(prod.whatsappMensaje));

    // Reiniciar pestaña activa a Descripción
    activateModalTab('descripcion');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProductModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function activateModalTab(tabKey) {
    modal.querySelectorAll('.modal-tab').forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    modal.querySelectorAll('.modal-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabKey}`);
    });
  }

  function setupProductModal() {
    if (!modal) return;

    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-product]');
      if (openBtn) {
        openProductModal(openBtn.dataset.openProduct, openBtn);
      }
    });

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeProductModal);
    });

    modal.querySelectorAll('.modal-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => activateModalTab(tabBtn.dataset.tab));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeProductModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Renderizado de Experiencia de Clientes + Comparador Antes / Después
  -------------------------------------------------------------------------- */
  function renderTestimonials() {
    const grid = document.getElementById('testimonials-grid');
    if (!grid) return;

    grid.innerHTML = config.testimonios
      .map((item, idx) => {
        const mediaHtml = item.modoUnico
          ? `
            <div class="compare-box">
              <img class="compare-box__img" src="${item.imagenDespues}" alt="Resultado de ${item.nombre}" loading="lazy" width="800" height="600" />
              <span class="compare-box__tag compare-box__tag--after">Resultado real</span>
            </div>
          `
          : `
            <div class="compare-box" data-compare-box style="--pos: 50%">
              <img class="compare-box__img" src="${item.imagenDespues}" alt="Después — ${item.nombre}" loading="lazy" width="800" height="600" />
              <div class="compare-box__before-wrap">
                <img class="compare-box__img" src="${item.imagenAntes}" alt="Antes — ${item.nombre}" loading="lazy" width="800" height="600" />
              </div>
              <span class="compare-box__tag compare-box__tag--before">Antes</span>
              <span class="compare-box__tag compare-box__tag--after">Después</span>
              <div class="compare-box__divider" aria-hidden="true"></div>
              <div class="compare-box__handle" aria-hidden="true">${ICONS.compareArrows}</div>
              <input
                type="range"
                min="6"
                max="94"
                value="50"
                class="compare-box__range"
                aria-label="Deslizar comparativa antes y después de ${item.nombre}"
              />
            </div>
          `;

        return `
          <article class="testimonial-card reveal reveal-delay-${idx + 1}">
            ${mediaHtml}
            <div class="testimonial-card__body">
              <span class="testimonial-card__focus">${item.foco}</span>
              <h3 class="testimonial-card__headline">${item.titular}</h3>
              <p class="testimonial-card__quote">${item.cita}</p>
              <div class="testimonial-card__author">
                <div>
                  <span class="author-name">${item.nombre}, ${item.edad}</span>
                  <span class="author-meta">${item.tiempoUso}</span>
                </div>
                <span class="testimonial-card__product">${item.productoUsado}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    // Vincular cada slider Antes / Después
    document.querySelectorAll('[data-compare-box]').forEach((box) => {
      const range = box.querySelector('.compare-box__range');
      if (!range) return;
      const updatePos = () => {
        box.style.setProperty('--pos', `${range.value}%`);
      };
      range.addEventListener('input', updatePos);
      range.addEventListener('change', updatePos);
    });
  }

  /* --------------------------------------------------------------------------
     Header Sticky, Scroll-Spy & Menú Móvil
  -------------------------------------------------------------------------- */
  function setupNavigation() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    const onScroll = () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      }

      const scrollPos = window.scrollY + 140;
      let currentId = '';
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = `#${sec.id}`;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === currentId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const toggleBtn = document.getElementById('nav-toggle');
    if (!drawer || !toggleBtn) return;

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    };

    toggleBtn.addEventListener('click', openDrawer);
    drawer.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations (suaves, editoriales y progresivas)
  -------------------------------------------------------------------------- */
  function setupScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 0.96) {
        el.classList.add('is-visible');
      }
    });

    document.documentElement.classList.add('js-reveal-ready');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Año dinámico del Footer & Inicialización
  -------------------------------------------------------------------------- */
  function init() {
    renderProducts();
    renderTestimonials();
    applyBrandLinks();
    setupCatalogFilters();
    setupProductModal();
    setupNavigation();
    setupScrollReveal();

    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
