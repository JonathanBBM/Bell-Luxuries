'use strict';

/* ═══════════════════════════════════════════════════════════════
   BELL LUXURIES V3 — MAIN JS
   ═══════════════════════════════════════════════════════════════ */


/* ─────────────────────────────────────────────────────────────
   PRODUCT CONFIG
   ───────────────────────────────────────────────────────────── */
const PRODUCT_CONFIG = {
  discovery: {
    name:        'The Discovery',
    description: 'One of each — all six flavour expressions',
    price:       125,
    image:       'img/BellLuxuries%20-%20Biscuits_6%20piece%20Collection%20no%20background.png',
    imageAlt:    'Bell Luxuries — The Discovery, six-piece shortbread collection',
  },
  collection: {
    name:        'The Collection',
    description: 'Two of each — the complete expression',
    price:       199,
    image:       'img/BellLuxuries%20-%20Box_12-pack%20box%20Mockup.png',
    imageAlt:    'Bell Luxuries — The Collection, twelve-piece shortbread box',
  },
};

const FREE_SHIPPING_THRESHOLD = 10;
const WHATSAPP_NUMBER = '27764142059';


/* ─────────────────────────────────────────────────────────────
   HELPERS
   ───────────────────────────────────────────────────────────── */
function formatCurrency(amount) {
  return 'R' + Number(amount).toLocaleString('en-ZA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}


/* ─────────────────────────────────────────────────────────────
   NAV HTML
   ───────────────────────────────────────────────────────────── */
const NAV_HTML = `
<nav class="nav" id="main-nav" aria-label="Main navigation">
  <div class="nav__inner">

    <a href="index.html" class="nav__brand" aria-label="Bell Luxuries — Home">
      <img
        src="img/BellLuxuries%20-%20Logo_Badge.png"
        alt="Bell Luxuries crest"
        class="nav__crest"
        width="36"
        height="36"
      >
      <div class="nav__brand-copy">
        <span class="nav__brand-name">Bell Luxuries</span>
        <span class="nav__brand-sub">Premium Shortbread</span>
      </div>
    </a>

    <ul class="nav__links" role="list">
      <li><a href="index.html"     class="nav__link" data-nav-page="index">Home</a></li>
      <li><a href="about.html"     class="nav__link" data-nav-page="about">Our Story</a></li>
      <li><a href="corporate.html" class="nav__link" data-nav-page="corporate">Corporate</a></li>
      <li><a href="faq.html"       class="nav__link" data-nav-page="faq">FAQ</a></li>
    </ul>

    <a href="order.html" class="nav__cta" data-nav-page="order">Order</a>

    <button
      class="nav__hamburger"
      id="nav-hamburger"
      aria-label="Open navigation"
      aria-expanded="false"
      aria-controls="nav-overlay"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

  </div>
</nav>

<div
  class="nav__overlay"
  id="nav-overlay"
  role="dialog"
  aria-label="Navigation menu"
  aria-hidden="true"
>
  <button class="nav__overlay-close" id="nav-overlay-close" aria-label="Close navigation">
    &#x2715;
  </button>

  <a href="index.html" class="nav__overlay-brand"><span class="nav__overlay-brand-text shimmer">Bell Luxuries</span></a>

  <nav class="nav__overlay-links" aria-label="Mobile navigation">
    <a href="index.html"     class="nav__overlay-link" data-nav-page="index">Home</a>
    <a href="about.html"     class="nav__overlay-link" data-nav-page="about">Our Story</a>
    <a href="corporate.html" class="nav__overlay-link" data-nav-page="corporate">Corporate</a>
    <a href="faq.html"       class="nav__overlay-link" data-nav-page="faq">FAQ</a>
  </nav>

  <a href="order.html" class="btn-gold nav__overlay-cta">Order Now</a>
</div>
`;


/* ─────────────────────────────────────────────────────────────
   FOOTER HTML
   ───────────────────────────────────────────────────────────── */
const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="footer__inner">

      <div class="footer__brand">
        <img
          src="img/BellLuxuries%20-%20Logo_Badge.png"
          alt="Bell Luxuries crest"
          class="footer__crest"
          width="48"
          height="48"
        >
        <div>
          <p class="footer__brand-name">Bell Luxuries</p>
          <p class="footer__tagline">Small-batch shortbread crafted with intention, presented with the polish and warmth of a luxury gift.</p>
        </div>
      </div>

      <div class="footer__grid">
        <div class="footer__col">
          <p class="footer__col-title">Navigate</p>
          <ul class="footer__links" role="list">
            <li><a href="index.html"     class="footer__link">Home</a></li>
            <li><a href="about.html"     class="footer__link">Our Story</a></li>
            <li><a href="corporate.html" class="footer__link">Corporate Gifting</a></li>
            <li><a href="faq.html"       class="footer__link">FAQ</a></li>
            <li><a href="order.html"     class="footer__link">Order</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__col-title">Collections</p>
          <ul class="footer__links" role="list">
            <li><a href="order.html" class="footer__link">The Discovery &mdash; R125</a></li>
            <li><a href="order.html" class="footer__link">The Collection &mdash; R199</a></li>
            <li><a href="corporate.html" class="footer__link">Corporate Gifting</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__col-title">Experience</p>
          <ul class="footer__links" role="list">
            <li><span class="footer__link">Freshly baked to order</span></li>
            <li><span class="footer__link">Gift-ready presentation</span></li>
            <li><span class="footer__link">Delivered nationally</span></li>
            <li><span class="footer__link">Six flavour expressions</span></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__col-title">Contact</p>
          <ul class="footer__links" role="list">
            <li><a href="https://wa.me/${WHATSAPP_NUMBER}" class="footer__link" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
            <li><a href="mailto:hello@bellluxuries.co.za" class="footer__link">hello@bellluxuries.co.za</a></li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__copy">&copy; 2026 Bell Luxuries. Crafted with care. All rights reserved.</p>
      </div>

    </div>
  </div>
</footer>
`;


/* ─────────────────────────────────────────────────────────────
   INIT
   ───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  initActiveLinks();
  initNavScroll();
  initMobileNav();
  initReveal();
  initParallax();
  initFlavourCards();
  initOrderPage();
  initSubscribePage();
  initFaqAccordion();
});


/* ─────────────────────────────────────────────────────────────
   NAV & FOOTER INJECTION
   ───────────────────────────────────────────────────────────── */
function injectNav() {
  const placeholder = document.getElementById('nav-placeholder');
  if (placeholder) {
    placeholder.outerHTML = NAV_HTML;
  }
}

function injectFooter() {
  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) {
    placeholder.outerHTML = FOOTER_HTML;
  }
}


/* ─────────────────────────────────────────────────────────────
   ACTIVE LINK DETECTION
   ───────────────────────────────────────────────────────────── */
function initActiveLinks() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('[data-nav-page]').forEach(el => {
    if (el.dataset.navPage === page) {
      el.classList.add('is-active');
      el.setAttribute('aria-current', 'page');
    }
  });
}


/* ─────────────────────────────────────────────────────────────
   NAV SCROLL STATE
   ───────────────────────────────────────────────────────────── */
function initNavScroll() {
  const onScroll = () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}


/* ─────────────────────────────────────────────────────────────
   MOBILE NAV
   ───────────────────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const overlay   = document.getElementById('nav-overlay');
  const closeBtn  = document.getElementById('nav-overlay-close');
  if (!hamburger || !overlay) return;

  function openOverlay() {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeOverlay() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openOverlay);
  closeBtn?.addEventListener('click', closeOverlay);

  overlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeOverlay);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeOverlay();
    }
  });
}


/* ─────────────────────────────────────────────────────────────
   SCROLL REVEAL
   ───────────────────────────────────────────────────────────── */
function initReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}


/* ─────────────────────────────────────────────────────────────
   FLAVOUR CARDS — touch tap to reveal overlay
   ───────────────────────────────────────────────────────────── */
function initFlavourCards() {
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (!isTouch) return; // hover devices handled by CSS :hover

  const cards = document.querySelectorAll('.flavour-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const isActive = card.classList.contains('is-active');
      cards.forEach(c => c.classList.remove('is-active'));
      if (!isActive) card.classList.add('is-active');
    });
  });

  // Dismiss when tapping outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.flavour-card')) {
      cards.forEach(c => c.classList.remove('is-active'));
    }
  });
}


/* ─────────────────────────────────────────────────────────────
   PARALLAX
   ───────────────────────────────────────────────────────────── */
function initParallax() {
  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!layers.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 900px)').matches;
  if (prefersReduced || isMobile) return;

  let ticking = false;
  const update = () => {
    layers.forEach(layer => {
      const speed = Number(layer.dataset.parallaxSpeed || 0.18);
      const scale = Number(layer.dataset.parallaxScale || 1.06);
      const section = layer.closest('.hero, .page-hero') || layer.parentElement;
      const sectionTop = section ? section.offsetTop : 0;
      const offset = Math.max(0, window.scrollY - sectionTop) * speed;
      layer.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
    });
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
}


/* ─────────────────────────────────────────────────────────────
   ORDER PAGE
   ───────────────────────────────────────────────────────────── */
function initOrderPage() {
  if (document.body.dataset.page !== 'order') return;

  const state = { discovery: 0, collection: 0 };
  let currentStep = 1;

  // ── QTY CONTROLS ──────────────────────────────────────
  document.querySelectorAll('.qty-control__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = btn.dataset.product;
      const action  = btn.dataset.action;
      if (!product || !PRODUCT_CONFIG[product]) return;

      if (action === 'inc') {
        state[product]++;
      } else if (action === 'dec' && state[product] > 0) {
        state[product]--;
      }

      updateQtyDisplay(product);
      updateSummary();
      updateStep1Next();
      updateDeliveryProgress();
    });
  });

  function updateQtyDisplay(product) {
    const qtyEl    = document.getElementById(`qty-${product}`);
    const totalEl  = document.getElementById(`total-${product}`);
    const cardEl   = document.getElementById(`product-${product}`);
    const qty      = state[product];

    if (qtyEl)   qtyEl.textContent  = qty;
    if (totalEl) totalEl.textContent = qty > 0 ? formatCurrency(PRODUCT_CONFIG[product].price * qty) : 'R0';
    if (cardEl)  cardEl.classList.toggle('is-selected', qty > 0);
  }

  function totalUnits() {
    return state.discovery + state.collection;
  }

  function subtotal() {
    return (state.discovery * PRODUCT_CONFIG.discovery.price) +
           (state.collection * PRODUCT_CONFIG.collection.price);
  }

  // ── SUMMARY SIDEBAR ──────────────────────────────────
  function updateSummary() {
    const linesEl    = document.getElementById('summary-lines');
    const subtotalEl = document.getElementById('summary-subtotal');
    const deliveryEl = document.getElementById('summary-delivery');
    const confirmTotal = document.getElementById('confirm-total');

    const lines = [];
    if (state.discovery > 0) {
      lines.push({ name: `${PRODUCT_CONFIG.discovery.name} ×${state.discovery}`, amount: PRODUCT_CONFIG.discovery.price * state.discovery });
    }
    if (state.collection > 0) {
      lines.push({ name: `${PRODUCT_CONFIG.collection.name} ×${state.collection}`, amount: PRODUCT_CONFIG.collection.price * state.collection });
    }

    if (linesEl) {
      linesEl.innerHTML = lines.length
        ? lines.map(l => `
            <div class="summary-line">
              <span>${l.name}</span>
              <span class="summary-line__amount">${formatCurrency(l.amount)}</span>
            </div>`).join('')
        : '<p class="order-summary-sidebar__empty">No items selected yet.</p>';
    }

    const total = subtotal();
    if (subtotalEl) subtotalEl.textContent = formatCurrency(total);
    if (confirmTotal) confirmTotal.textContent = formatCurrency(total);

    const free = totalUnits() >= FREE_SHIPPING_THRESHOLD;
    if (deliveryEl) {
      deliveryEl.textContent = free ? 'Free' : 'Calculated at checkout';
      deliveryEl.className   = free
        ? 'order-summary-sidebar__value'
        : 'order-summary-sidebar__value order-summary-sidebar__value--muted';
    }
  }

  // ── DELIVERY PROGRESS ────────────────────────────────
  function updateDeliveryProgress() {
    const units       = totalUnits();
    const unlockEl    = document.getElementById('delivery-unlock');
    const progressEl  = document.getElementById('delivery-progress');
    const fillEl      = document.getElementById('delivery-fill');
    const neededEl    = document.getElementById('units-needed');
    const pluralEl    = document.getElementById('units-plural');
    const wrapEl      = document.getElementById('delivery-progress-wrap');

    if (units >= FREE_SHIPPING_THRESHOLD) {
      unlockEl?.classList.add('is-visible');
      if (wrapEl) wrapEl.style.display = 'none';
    } else {
      unlockEl?.classList.remove('is-visible');
      if (wrapEl) wrapEl.style.display = '';
      const remaining = FREE_SHIPPING_THRESHOLD - units;
      if (neededEl)  neededEl.textContent = remaining;
      if (pluralEl)  pluralEl.textContent  = remaining === 1 ? '' : 's';
    }

    const pct = Math.min((units / FREE_SHIPPING_THRESHOLD) * 100, 100);
    if (fillEl)      fillEl.style.width = `${pct}%`;
    if (progressEl)  progressEl.setAttribute('aria-valuenow', units);
  }

  const STEP_HEADERS = [
    { title: 'Choose your box.',     sub: 'Select how many of each you\'d like. Mix as you please.' },
    { title: 'Delivery details.',    sub: 'We\'ll use these details to get your order to you.' },
    { title: 'Confirm your order.',  sub: 'Review everything below before placing your order.' },
  ];

  // ── STEP NAVIGATION ──────────────────────────────────
  function showStep(n) {
    document.querySelectorAll('.order-step').forEach((el, i) => {
      if (i + 1 === n) {
        el.classList.remove('order-step--hidden');
        el.style.animation = 'none';
        requestAnimationFrame(() => {
          el.style.animation = '';
        });
        el.querySelector('[id]')?.focus?.();
      } else {
        el.classList.add('order-step--hidden');
      }
    });

    // Update shared step header with fade
    const hdr = STEP_HEADERS[n - 1];
    const titleEl = document.getElementById('step-title');
    const subEl   = document.getElementById('step-sub');
    [titleEl, subEl].forEach(el => { if (el) el.style.opacity = '0'; });
    requestAnimationFrame(() => {
      if (titleEl && hdr) titleEl.textContent = hdr.title;
      if (subEl   && hdr) subEl.textContent   = hdr.sub;
      [titleEl, subEl].forEach(el => {
        if (el) { el.style.transition = 'opacity 200ms ease'; el.style.opacity = '1'; }
      });
    });

    // Update step indicator
    document.querySelectorAll('[data-step-indicator]').forEach(el => {
      const s = parseInt(el.dataset.stepIndicator, 10);
      el.classList.toggle('is-active', s === n);
      el.classList.toggle('is-done',   s < n);
    });

    currentStep = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── STEP 1 ────────────────────────────────────────────
  function updateStep1Next() {
    const btn = document.getElementById('step1-next');
    if (!btn) return;
    const enabled = totalUnits() > 0;
    btn.disabled = !enabled;
    btn.setAttribute('aria-disabled', String(!enabled));
  }

  document.getElementById('step1-next')?.addEventListener('click', () => {
    if (totalUnits() > 0) showStep(2);
  });

  // ── STEP 2 ────────────────────────────────────────────
  document.getElementById('step2-back')?.addEventListener('click', () => showStep(1));

  document.getElementById('step2-next')?.addEventListener('click', () => {
    const form = document.getElementById('order-form-details');
    if (!form) return;

    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('is-invalid');
        field.focus();
      } else {
        field.classList.remove('is-invalid');
      }
    });

    if (valid) {
      populateConfirmSummary();
      showStep(3);
    }
  });

  // Clear invalid state on input
  document.getElementById('order-form-details')?.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('is-invalid'));
  });

  // ── STEP 3 ────────────────────────────────────────────
  document.getElementById('step3-back')?.addEventListener('click', () => showStep(2));

  function populateConfirmSummary() {
    const el = document.getElementById('confirm-summary');
    if (!el) return;

    const fname   = document.getElementById('first-name')?.value.trim() || '';
    const lname   = document.getElementById('last-name')?.value.trim()  || '';
    const email   = document.getElementById('email')?.value.trim()      || '';
    const phone   = document.getElementById('phone')?.value.trim()      || '';
    const address = document.getElementById('address')?.value.trim()    || '';
    const notes   = document.getElementById('notes')?.value.trim()      || '';

    const itemRows = [];
    if (state.discovery > 0) itemRows.push(`
      <div class="confirm-summary__row">
        <span>${PRODUCT_CONFIG.discovery.name} ×${state.discovery}</span>
        <strong>${formatCurrency(PRODUCT_CONFIG.discovery.price * state.discovery)}</strong>
      </div>`);
    if (state.collection > 0) itemRows.push(`
      <div class="confirm-summary__row">
        <span>${PRODUCT_CONFIG.collection.name} ×${state.collection}</span>
        <strong>${formatCurrency(PRODUCT_CONFIG.collection.price * state.collection)}</strong>
      </div>`);

    const free = totalUnits() >= FREE_SHIPPING_THRESHOLD;

    el.innerHTML = `
      <p class="confirm-summary__section-title">Order</p>
      ${itemRows.join('')}
      <div class="confirm-summary__row">
        <span>Delivery</span>
        <strong>${free ? 'Free' : 'Calculated at checkout'}</strong>
      </div>
      <div class="confirm-summary__total-row">
        <span class="confirm-summary__total-label">Total</span>
        <span class="confirm-summary__total-value">${formatCurrency(subtotal())}</span>
      </div>

      <p class="confirm-summary__section-title" style="margin-top:var(--space-6)">Deliver to</p>
      <div class="confirm-summary__row">
        <span>Name</span>
        <strong>${fname} ${lname}</strong>
      </div>
      <div class="confirm-summary__row">
        <span>Email</span>
        <strong>${email}</strong>
      </div>
      <div class="confirm-summary__row">
        <span>Phone</span>
        <strong>${phone}</strong>
      </div>
      <div class="confirm-summary__row">
        <span>Address</span>
        <strong>${address.replace(/\n/g, ', ')}</strong>
      </div>
      ${notes ? `<div class="confirm-summary__row"><span>Notes</span><strong>${notes}</strong></div>` : ''}
    `;
  }

  // Place order → save total to sessionStorage → redirect to subscribe
  document.getElementById('place-order-btn')?.addEventListener('click', () => {
    sessionStorage.setItem('bl_order_total', subtotal());
    sessionStorage.setItem('bl_order_units', totalUnits());
    // In production: submit payment form first, then redirect
    window.location.href = 'subscribe.html';
  });

  // WhatsApp fallback
  document.getElementById('whatsapp-order-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openWhatsApp({
      name:     `${document.getElementById('first-name')?.value || ''} ${document.getElementById('last-name')?.value || ''}`.trim(),
      email:    document.getElementById('email')?.value    || '',
      phone:    document.getElementById('phone')?.value    || '',
      address:  document.getElementById('address')?.value  || '',
      notes:    document.getElementById('notes')?.value    || '',
      subtotal: subtotal(),
      items: [
        state.discovery > 0 && { name: PRODUCT_CONFIG.discovery.name, qty: state.discovery, price: PRODUCT_CONFIG.discovery.price },
        state.collection > 0 && { name: PRODUCT_CONFIG.collection.name, qty: state.collection, price: PRODUCT_CONFIG.collection.price },
      ].filter(Boolean),
    });
  });

  // Init
  updateSummary();
  updateDeliveryProgress();
  updateStep1Next();
}


/* ─────────────────────────────────────────────────────────────
   WHATSAPP MESSAGE BUILDER
   ───────────────────────────────────────────────────────────── */
function buildWhatsAppMessage(orderData) {
  const lines = [
    '🍪 *Bell Luxuries — New Order*',
    '',
    `*Name:* ${orderData.name || 'Not provided'}`,
    `*Email:* ${orderData.email || 'Not provided'}`,
    `*Phone:* ${orderData.phone || 'Not provided'}`,
    `*Address:* ${orderData.address || 'Not provided'}`,
    '',
    '*Order:*',
  ];

  if (orderData.items) {
    orderData.items.forEach(item => {
      lines.push(`  • ${item.name} x${item.qty} = ${formatCurrency(item.price * item.qty)}`);
    });
  }

  lines.push('');
  lines.push(`*Subtotal:* ${formatCurrency(orderData.subtotal || 0)}`);

  if (orderData.notes) {
    lines.push('');
    lines.push(`*Notes:* ${orderData.notes}`);
  }

  return encodeURIComponent(lines.join('\n'));
}

function openWhatsApp(orderData) {
  const message = buildWhatsAppMessage(orderData);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
}


/* ─────────────────────────────────────────────────────────────
   FAQ ACCORDION
   ───────────────────────────────────────────────────────────── */
function initFaqAccordion() {
  const accordion = document.getElementById('faq-accordion');
  if (!accordion) return;

  accordion.querySelectorAll('.faq-item__trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isOpen   = trigger.getAttribute('aria-expanded') === 'true';
      const bodyId   = trigger.getAttribute('aria-controls');
      const bodyEl   = document.getElementById(bodyId);
      if (!bodyEl) return;

      // Close all others
      accordion.querySelectorAll('.faq-item__trigger').forEach(other => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherId = other.getAttribute('aria-controls');
          const otherBody = document.getElementById(otherId);
          if (otherBody) otherBody.hidden = true;
        }
      });

      // Toggle this one
      trigger.setAttribute('aria-expanded', String(!isOpen));
      bodyEl.hidden = isOpen;
    });
  });
}


/* ─────────────────────────────────────────────────────────────
   SUBSCRIBE PAGE
   ───────────────────────────────────────────────────────────── */
function initSubscribePage() {
  if (document.body.dataset.page !== 'subscribe') return;

  const DISCOUNT_RATE    = 0.15;
  const FREE_DEL_BOXES   = 5;
  const BOX_PRICE        = 199; // use Collection price as reference per-box value

  // Seed from sessionStorage (set by order page on placement)
  const savedTotal = parseFloat(sessionStorage.getItem('bl_order_total')) || 0;
  const savedUnits = parseInt(sessionStorage.getItem('bl_order_units'),  10) || 0;

  // State
  let subQty  = 1;
  let subFreq = 'monthly';

  // DOM refs
  const savingsTodayEl     = document.getElementById('savings-today');
  const savingsNoteEl      = document.getElementById('savings-note');
  const qtyEl              = document.getElementById('sub-qty');
  const qtyDecBtn          = document.getElementById('sub-qty-dec');
  const qtyIncBtn          = document.getElementById('sub-qty-inc');
  const qtyHintEl          = document.getElementById('qty-hint');
  const displayFreqEl      = document.getElementById('sub-display-freq');
  const displayQtyEl       = document.getElementById('sub-display-qty');
  const displayPriceEl     = document.getElementById('sub-display-price');
  const savingsPerDelEl    = document.getElementById('sub-savings-per-delivery');
  const deliveryRowEl      = document.getElementById('sub-delivery-row');
  const acceptBtn          = document.getElementById('sub-accept-btn');
  const declineBtn         = document.getElementById('sub-decline-btn');

  // Show savings on current order, or hide block if no order data
  const savingsBlock = document.querySelector('.sub-savings');
  if (savedTotal > 0) {
    const saving = Math.round(savedTotal * DISCOUNT_RATE);
    if (savingsTodayEl) savingsTodayEl.textContent = formatCurrency(saving);
  } else if (savingsBlock) {
    savingsBlock.style.display = 'none';
  }

  function calcPerDelivery() {
    return subQty * BOX_PRICE;
  }

  function updateCard() {
    const perDelivery = calcPerDelivery();
    const saving      = Math.round(perDelivery * DISCOUNT_RATE);
    const discounted  = perDelivery - saving;
    const freeDelivery = subQty >= FREE_DEL_BOXES;

    displayFreqEl.textContent   = subFreq === 'monthly' ? 'Monthly' : 'Bi-weekly';
    displayQtyEl.textContent    = subQty;
    displayPriceEl.textContent  = formatCurrency(discounted);
    savingsPerDelEl.textContent = formatCurrency(saving);

    // Free delivery row
    if (deliveryRowEl) {
      deliveryRowEl.style.display = freeDelivery ? '' : 'none';
    }

    // Qty hint
    if (qtyHintEl) {
      if (freeDelivery) {
        qtyHintEl.textContent = 'Free delivery included';
        qtyHintEl.classList.add('is-unlocked');
      } else {
        const needed = FREE_DEL_BOXES - subQty;
        qtyHintEl.textContent = `${needed} more box${needed !== 1 ? 'es' : ''} for free delivery`;
        qtyHintEl.classList.remove('is-unlocked');
      }
    }

    // Dec button state
    if (qtyDecBtn) qtyDecBtn.disabled = subQty <= 1;
  }

  // Qty controls
  if (qtyDecBtn) {
    qtyDecBtn.addEventListener('click', () => {
      if (subQty > 1) {
        subQty--;
        qtyEl.textContent = subQty;
        updateCard();
      }
    });
  }

  if (qtyIncBtn) {
    qtyIncBtn.addEventListener('click', () => {
      subQty++;
      qtyEl.textContent = subQty;
      updateCard();
    });
  }

  // Frequency selector
  document.querySelectorAll('input[name="frequency"]').forEach(radio => {
    radio.addEventListener('change', () => {
      subFreq = radio.value;
      updateCard();
    });
  });

  // Accept — save intent + redirect to home
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      sessionStorage.setItem('bl_sub_intent', JSON.stringify({
        freq:  subFreq,
        qty:   subQty,
        total: savedTotal,
        units: savedUnits,
      }));
      sessionStorage.removeItem('bl_order_total');
      sessionStorage.removeItem('bl_order_units');
      window.location.href = 'index.html';
    });
  }

  // Decline — go home, clear storage
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      sessionStorage.removeItem('bl_order_total');
      sessionStorage.removeItem('bl_order_units');
      window.location.href = 'index.html';
    });
  }

  // Initial render
  updateCard();
}
