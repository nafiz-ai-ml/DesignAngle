/**
 * Solstice Voyages — Global Interactive Scripts
 * Handles navigation, mobile drawer, 5-slide hero Ken Burns, custom selects,
 * scroll reveal, counters, filters, lightbox, FAQ accordion, and dynamic service details.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initHeroSlider();
  initCustomSelects();
  initScrollReveal();
  initCounters();
  initFilterBars();
  initGalleryLightbox();
  initFaqAccordion();
  initBookingCalculator();
  initServiceDetailsPage();
  initBookingAndContactForms();
  initCurrencySwitcher();
  initNewsletterForm();
  initWhatsAppFab();
});

/* Sticky Header State */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Mobile Navigation Drawer (hides hamburger & staggers links) */
function initMobileDrawer() {
  const openBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const closeBtn = document.querySelector('.mobile-drawer__close');

  if (!openBtn || !drawer) return;

  const links = drawer.querySelectorAll('.mobile-drawer__link');
  links.forEach((link, idx) => {
    link.style.transitionDelay = `${idx * 45}ms`;
  });

  const toggle = (show) => {
    drawer.classList.toggle('is-open', show);
    document.body.classList.toggle('drawer-open', show);
    document.body.style.overflow = show ? 'hidden' : '';
  };

  openBtn.addEventListener('click', () => toggle(true));
  closeBtn?.addEventListener('click', () => toggle(false));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) toggle(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) toggle(false);
  });
}

/* 5-Image Hero Ken Burns Slideshow */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length < 2) return;

  let current = 0;
  let timer;

  const goTo = (index) => {
    slides[current].classList.remove('is-active');
    dots[current]?.classList.remove('is-active');

    current = (index + slides.length) % slides.length;

    // Restart Ken Burns CSS animation cleanly
    const nextSlide = slides[current];
    nextSlide.classList.remove('is-active');
    void nextSlide.offsetWidth;
    nextSlide.classList.add('is-active');
    dots[current]?.classList.add('is-active');
  };

  const startAuto = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 4600);
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goTo(idx);
      startAuto();
    });
  });

  startAuto();
}

/* Modern Custom Dropdown Enhancer for all <select> elements */
function initCustomSelects() {
  const selects = document.querySelectorAll('select');
  if (!selects.length) return;

  selects.forEach((nativeSelect) => {
    if (nativeSelect.closest('.custom-select')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select';
    nativeSelect.parentNode.insertBefore(wrapper, nativeSelect);
    wrapper.appendChild(nativeSelect);
    nativeSelect.classList.add('custom-select__native');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select__trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const labelSpan = document.createElement('span');
    labelSpan.textContent = nativeSelect.options[nativeSelect.selectedIndex]?.text || 'Select';

    const arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrowSvg.setAttribute('viewBox', '0 0 24 24');
    arrowSvg.setAttribute('fill', 'none');
    arrowSvg.setAttribute('stroke', 'currentColor');
    arrowSvg.setAttribute('stroke-width', '2.2');
    arrowSvg.setAttribute('stroke-linecap', 'round');
    arrowSvg.setAttribute('stroke-linejoin', 'round');
    arrowSvg.classList.add('custom-select__arrow');
    arrowSvg.innerHTML = '<polyline points="6 9 12 15 18 9"></polyline>';

    trigger.appendChild(labelSpan);
    trigger.appendChild(arrowSvg);

    const menu = document.createElement('div');
    menu.className = 'custom-select__menu';
    menu.setAttribute('role', 'listbox');

    Array.from(nativeSelect.options).forEach((opt, idx) => {
      const optBtn = document.createElement('button');
      optBtn.type = 'button';
      optBtn.className = 'custom-select__option';
      if (idx === nativeSelect.selectedIndex) optBtn.classList.add('is-selected');
      optBtn.innerHTML = `<span>${opt.text}</span>`;

      optBtn.addEventListener('click', () => {
        nativeSelect.selectedIndex = idx;
        nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));
        labelSpan.textContent = opt.text;
        menu.querySelectorAll('.custom-select__option').forEach((b) => b.classList.remove('is-selected'));
        optBtn.classList.add('is-selected');
        wrapper.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      });

      menu.appendChild(optBtn);
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrapper.classList.contains('is-open');
      document.querySelectorAll('.custom-select.is-open').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.custom-select__trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        wrapper.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select.is-open').forEach((openSel) => {
      openSel.classList.remove('is-open');
      openSel.querySelector('.custom-select__trigger')?.setAttribute('aria-expanded', 'false');
    });
  });
}

/* IntersectionObserver Scroll Reveal */
function initScrollReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* Animated Number Counters */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1300;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target % 1 === 0 ? Math.round(target * eased) : (target * eased).toFixed(1);
          el.textContent = `${current}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* Category Filter Pills */
function initFilterBars() {
  const bars = document.querySelectorAll('[data-filter-group]');
  bars.forEach((bar) => {
    const targetSelector = bar.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector);
    const pills = bar.querySelectorAll('.filter-pill');

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        const category = pill.getAttribute('data-filter');

        items.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          const match = category === 'all' || itemCat === category;
          item.style.display = match ? '' : 'none';
        });
      });
    });
  });
}

/* Lightbox for Gallery */
function initGalleryLightbox() {
  const lightbox = document.getElementById('galleryLightbox');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('.lightbox__img');
  const captionEl = lightbox.querySelector('.lightbox__caption');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.getAttribute('data-title') || img?.alt || '';
      if (imgEl && img) imgEl.src = img.src;
      if (captionEl) captionEl.textContent = title;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}

/* Smooth Animated FAQ Accordion */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      items.forEach((other) => other.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
}

/* Live Price Calculator on booking.html */
function initBookingCalculator() {
  const pkgSelect = document.getElementById('packageSelect');
  const guestInput = document.getElementById('guestCount');
  const totalEl = document.getElementById('bookingTotal');
  const depositEl = document.getElementById('bookingDeposit');
  const perGuestEl = document.getElementById('perGuestPrice');

  if (!pkgSelect || !guestInput || !totalEl) return;

  const updateTotals = () => {
    const selectedOption = pkgSelect.options[pkgSelect.selectedIndex];
    const basePrice = parseFloat(selectedOption?.getAttribute('data-price') || '3450');
    const guests = Math.max(1, parseInt(guestInput.value || '2', 10));
    const total = basePrice * guests;
    const deposit = Math.round(total * 0.3);

    if (perGuestEl) perGuestEl.textContent = `$${basePrice.toLocaleString()}`;
    totalEl.textContent = `$${total.toLocaleString()}`;
    if (depositEl) depositEl.textContent = `$${deposit.toLocaleString()}`;
  };

  pkgSelect.addEventListener('change', updateTotals);
  guestInput.addEventListener('input', updateTotals);
  updateTotals();
}

/* Dynamic Service Details Loader for service-details.html */
function initServiceDetailsPage() {
  const titleEl = document.getElementById('serviceDetailTitle');
  if (!titleEl) return;

  const servicesData = {
    amalfi: {
      title: 'Mediterranean Cliffside Villa Service',
      meta: '7 Days / 6 Nights • Amalfi Coast, Ravello & Capri, Italy',
      price: '$3,450',
      img: 'assets/images/coastal-sanctuary.jpg',
      summary: 'Experience Italy’s most iconic coastline from private limestone cliffside suites, complete with Riva yacht charters, vineyard tastings, and chauffeur-driven coastal transfers.',
      stops: ['Naples Airport', 'Ravello Cliffs', 'Positano Cove', 'Capri Island'],
      days: [
        { day: 'Day 01', heading: 'Naples VIP Arrival & Sorrentine Transfer', desc: 'Private tarmac welcome, luxury sedan transfer to Ravello, and sunset aperitivo overlooking the Gulf of Salerno.' },
        { day: 'Day 02', heading: 'Ravello Gardens & Organic Lemon Grove', desc: 'Guided architectural walk through historic cliffside villas followed by a private chef farm-to-table lunch.' },
        { day: 'Day 03', heading: 'Private Riva Yacht to Capri', desc: 'Full-day private boat charter around Capri’s sea caves, hidden swimming coves, and seaside dining in Nerano.' },
        { day: 'Day 04–06', heading: 'Positano Leisure & Path of the Gods', desc: 'Sunrise alpine coastal trek, cliffside spa rituals, and a Michelin-starred farewell tasting menu.' },
        { day: 'Day 07', heading: 'Espresso Morning & Private Departure', desc: 'Relaxed coastal breakfast and fast-track VIP airport departure.' }
      ]
    },
    nordic: {
      title: 'Nordic Fjord & Aurora Eco-Lodge Service',
      meta: '6 Days / 5 Nights • Lofoten Fjords, Norway',
      price: '$2,890',
      img: 'assets/images/eco-mountain-lodge.jpg',
      summary: 'Disconnect in architectural A-frame timber lodges along calm mountain lakes, with private glacier hikes, fjord kayaking, and Northern Lights viewing.',
      stops: ['Oslo Lounge', 'Svolvær Port', 'Novem Lake', 'Reine Fjord'],
      days: [
        { day: 'Day 01', heading: 'Arctic Arrival & Lakefront Check-In', desc: 'Scenic coastal transfer to Novem Natural Eco Resort with warm Nordic welcome dinner.' },
        { day: 'Day 02', heading: 'Guided Glacier & Pine Trail Expedition', desc: 'Private alpine guide leads you through misty fjord ridges followed by cedarwood sauna rituals.' },
        { day: 'Day 03–04', heading: 'Fjord Kayaking & Aurora Night Watch', desc: 'Paddle mirror-calm glacial waters and enjoy an astronomer-hosted Northern Lights campfire.' },
        { day: 'Day 05–06', heading: 'Coastal Village Craft & Departure', desc: 'Visit local Arctic artisans before your seamless return transfer.' }
      ]
    },
    maldives: {
      title: 'Azure Atoll Overwater Sanctuary Service',
      meta: '8 Days / 7 Nights • Baa Atoll, Maldives',
      price: '$4,200',
      img: 'assets/images/hero-ocean-resort.jpg',
      summary: 'Seaplane transfers straight to your private infinity-pool overwater villa, featuring coral reef conservation dives and candlelit sandbank dining.',
      stops: ['Malé VIP', 'Seaplane Hop', 'Baa Atoll Villa', 'Coral Sandbank'],
      days: [
        { day: 'Day 01', heading: 'Malé VIP Lounge & Seaplane Transfer', desc: 'Private lounge welcome and scenic 35-minute seaplane flight over turquoise atolls.' },
        { day: 'Day 02–04', heading: 'Manta Ray Snorkeling & Spa Immersion', desc: 'Marine biologist-led reef excursions and overwater Ayurvedic spa treatments.' },
        { day: 'Day 05–07', heading: 'Private Sandbank Sunset & Yachting', desc: 'Dine under the stars on a secluded coral sandbank with a private acoustic musician.' },
        { day: 'Day 08', heading: 'Sunrise Lagoon Swim & Departure', desc: 'Leisurely breakfast before your return seaplane.' }
      ]
    },
    kyoto: {
      title: 'Kyoto Autumn Ryokan & Cultural Service',
      meta: '9 Days / 8 Nights • Kyoto & Nara, Japan',
      price: '$4,650',
      img: 'assets/images/kyoto-ryokan.jpg',
      summary: 'After-hours temple garden access, private tea master ceremonies, kaiseki gastronomy, and cedarwood onsen ryokan stays.',
      stops: ['Tokyo Express', 'Gion Machiya', 'Arashiyama', 'Nara Sanctuary'],
      days: [
        { day: 'Day 01–02', heading: 'Kyoto Arrival & Private Machiya Stay', desc: 'Shinkansen first-class arrival and evening lantern walk through Gion.' },
        { day: 'Day 03–05', heading: 'Maple Temple Gardens & Tea Ceremony', desc: 'Exclusive morning entry to Zen gardens and a private matcha ceremony with a 15th-generation master.' },
        { day: 'Day 06–08', heading: 'Nara Heritage & Cedar Onsen Retreat', desc: 'Day trip to Nara’s ancient shrines followed by two nights in a mountain hot-spring ryokan.' },
        { day: 'Day 09', heading: 'Artisan Craft Farewell & Departure', desc: 'Private transfer to Kansai Airport.' }
      ]
    },
    sahara: {
      title: 'Sahara Starlight Dune Sanctuary Service',
      meta: '7 Days / 6 Nights • Marrakech & Erg Chebbi, Morocco',
      price: '$2,950',
      img: 'assets/images/morocco-desert.jpg',
      summary: 'Private riad courtyards in Marrakech paired with luxury solar-powered tented pavilions deep in the golden Sahara dunes.',
      stops: ['Marrakech Riad', 'High Atlas', 'Dades Valley', 'Erg Chebbi Dunes'],
      days: [
        { day: 'Day 01–02', heading: 'Marrakech Private Riad & Souk Curator', desc: 'Explore hidden spice markets, Majorelle gardens, and rooftop tagine feasts.' },
        { day: 'Day 03–05', heading: 'Atlas Crossing & Sahara Dune Camp', desc: '4x4 expedition over the High Atlas to lantern-lit desert suites with Berber stargazing.' },
        { day: 'Day 06–07', heading: 'Oasis Hammam & Departure', desc: 'Restorative traditional hammam spa ritual before your return flight.' }
      ]
    },
    swiss: {
      title: 'Swiss Alpine Chalet & Glacier Express Service',
      meta: '6 Days / 5 Nights • Zermatt & Engadin, Switzerland',
      price: '$3,890',
      img: 'assets/images/swiss-alps.jpg',
      summary: 'First-class panoramic rail journeys, private timber chalets facing snow-capped peaks, and alpine wellness terraces.',
      stops: ['Zurich Arrival', 'Zermatt Chalet', 'Glacier Express', 'St. Moritz Spa'],
      days: [
        { day: 'Day 01–02', heading: 'Zermatt Chalet & Matterhorn Views', desc: 'Scenic mountain rail arrival and private chalet terrace dining.' },
        { day: 'Day 03–04', heading: 'Glacier Express Excellence Class', desc: 'Champagne panoramic train journey across 291 bridges to St. Moritz.' },
        { day: 'Day 05–06', heading: 'Alpine Thermal Spa & Departure', desc: 'Mineral thermal baths overlooking snow peaks before your Zurich transfer.' }
      ]
    }
  };

  const params = new URLSearchParams(window.location.search);
  const key = params.get('service') || 'amalfi';
  const data = servicesData[key] || servicesData.amalfi;

  titleEl.textContent = data.title;
  const metaEl = document.getElementById('serviceDetailMeta');
  const priceEl = document.getElementById('serviceDetailPrice');
  const bgEl = document.getElementById('serviceDetailBg');
  const summaryEl = document.getElementById('serviceDetailSummary');
  const itineraryEl = document.getElementById('serviceDetailItinerary');
  const routeStopsEl = document.getElementById('routeStopsPills');

  if (metaEl) metaEl.textContent = `${data.meta} • ${data.price} per guest`;
  if (priceEl) {
    const num = parseFloat(data.price.replace(/[^0-9.]/g, ''));
    priceEl.setAttribute('data-usd', String(num));
    priceEl.innerHTML = `${data.price} <span style="font-size: 0.95rem; font-weight: 400; color: var(--text-secondary);">/ guest</span>`;
  }
  if (bgEl) bgEl.src = data.img;
  if (summaryEl) summaryEl.textContent = data.summary;
  if (routeStopsEl && data.stops) {
    routeStopsEl.innerHTML = data.stops
      .map((stop, idx) => `<button type="button" class="route-stop-pill${idx === 0 ? ' is-active' : ''}" data-stop-idx="${idx}">${idx + 1}. ${stop}</button>`)
      .join('');
    routeStopsEl.querySelectorAll('.route-stop-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        routeStopsEl.querySelectorAll('.route-stop-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
      });
    });
  }
  if (itineraryEl) {
    itineraryEl.innerHTML = data.days
      .map(
        (d) => `
      <div class="itinerary-day">
        <span class="itinerary-day__badge">${d.day}</span>
        <div>
          <h3>${d.heading}</h3>
          <p>${d.desc}</p>
        </div>
      </div>`
      )
      .join('');
  }
}

/* Interactive Forms */
function initBookingAndContactForms() {
  const bookingForm = document.getElementById('heroBookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = bookingForm.querySelector('#destinationInput')?.value || 'your dream destination';
      showToast(`Searching curated travel services for ${dest}...`);
      setTimeout(() => {
        window.location.href = 'services.html';
      }, 1100);
    });
  }

  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const traveler = checkoutForm.querySelector('#travelerName')?.value || 'Traveler';
      showToast(`Reservation request confirmed for ${traveler}! Our concierge will send your invoice shortly.`);
      checkoutForm.reset();
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#fullName')?.value || 'Traveler';
      showToast(`Thank you, ${name}! Our travel concierge will respond within 2 hours.`);
      contactForm.reset();
    });
  }
}

/* Currency Switcher (USD / EUR / BDT) across all pages */
function initCurrencySwitcher() {
  const headerActions = document.querySelector('.header-actions');
  if (!headerActions) return;

  const rates = {
    USD: { symbol: '$', rate: 1 },
    EUR: { symbol: '€', rate: 0.92 },
    BDT: { symbol: '৳', rate: 120 }
  };

  // Cache base USD prices on cards & glass showcase
  document.querySelectorAll('.travel-card__price, .glass-price, #serviceDetailPrice').forEach((el) => {
    if (!el.getAttribute('data-usd')) {
      const match = el.textContent.replace(/,/g, '').match(/\d+(\.\d+)?/);
      if (match) el.setAttribute('data-usd', match[0]);
    }
  });

  const switcher = document.createElement('div');
  switcher.className = 'currency-switcher';
  switcher.setAttribute('aria-label', 'Currency Switcher');
  ['USD', 'EUR', 'BDT'].forEach((code) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'currency-btn';
    btn.textContent = code;
    btn.setAttribute('data-currency', code);
    switcher.appendChild(btn);
  });

  headerActions.insertBefore(switcher, headerActions.firstChild);

  const applyCurrency = (code) => {
    const cfg = rates[code] || rates.USD;
    localStorage.setItem('solstice_currency', code);

    switcher.querySelectorAll('.currency-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-currency') === code);
    });

    document.querySelectorAll('[data-usd]').forEach((el) => {
      const usd = parseFloat(el.getAttribute('data-usd'));
      const converted = Math.round(usd * cfg.rate).toLocaleString();
      const span = el.querySelector('span');
      const spanHtml = span ? ` ${span.outerHTML}` : '';
      el.innerHTML = `${cfg.symbol}${converted}${spanHtml}`;
    });

    // Sync booking.html calculator if present
    const pkgSelect = document.getElementById('packageSelect');
    const guestInput = document.getElementById('guestCount');
    const totalEl = document.getElementById('bookingTotal');
    const depositEl = document.getElementById('bookingDeposit');
    const perGuestEl = document.getElementById('perGuestPrice');
    if (pkgSelect && guestInput && totalEl) {
      const selectedOption = pkgSelect.options[pkgSelect.selectedIndex];
      const baseUsd = parseFloat(selectedOption?.getAttribute('data-price') || '3450');
      const guests = Math.max(1, parseInt(guestInput.value || '2', 10));
      const perGuest = Math.round(baseUsd * cfg.rate);
      const total = perGuest * guests;
      const deposit = Math.round(total * 0.3);
      if (perGuestEl) perGuestEl.textContent = `${cfg.symbol}${perGuest.toLocaleString()}`;
      totalEl.textContent = `${cfg.symbol}${total.toLocaleString()}`;
      if (depositEl) depositEl.textContent = `${cfg.symbol}${deposit.toLocaleString()}`;
    }
  };

  switcher.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyCurrency(btn.getAttribute('data-currency')));
  });

  const saved = localStorage.getItem('solstice_currency') || 'USD';
  applyCurrency(saved);
}

/* Seasonal Newsletter Form */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]')?.value || '';
    showToast(`Subscribed ${email}! Watch your inbox for private seasonal rates.`);
    form.reset();
  });
}

/* Global Floating WhatsApp Concierge Button */
function initWhatsAppFab() {
  if (document.querySelector('.whatsapp-fab')) return;
  const fab = document.createElement('a');
  fab.href = 'https://wa.me/18005550199?text=Hello%20Solstice%20Voyages!%20I%20would%20like%20to%20plan%20a%20trip.';
  fab.target = '_blank';
  fab.rel = 'noopener';
  fab.className = 'whatsapp-fab';
  fab.setAttribute('aria-label', 'Chat with Travel Concierge on WhatsApp');
  fab.innerHTML = `
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.38-.15-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.59-.36.79-.36.2 0 .4.01.57.01.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.48.12.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z"/></svg>
    <span>Chat Concierge</span>
  `;
  document.body.appendChild(fab);
}

/* Toast Helper */
function showToast(message) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e06d3b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4200);
}
