/**
 * ApexFlow Plumbing — Interactive JavaScript
 * Pure Vanilla JS | Zero Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initHeaderScroll();
  initMobileDrawer();
  initCustomSelects();
  initScrollReveal();
  initCounters();
  initFilterGrid();
  initGalleryLightbox();
  initFaqAccordion();
  initForms();
  initBackToTop();
  initFloatingWidget();
  initBeforeAfterSlider();
  initIssueWizard();
});

/* 1. Sticky Header Scroll Effect */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const toggleScrolled = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });
}

/* 2. Mobile Navigation Drawer */
function initMobileDrawer() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const closeBtn = document.querySelector('.mobile-close');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-backdrop');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/* 3. Scroll Reveal Animations */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* 4. Animated Statistics Counters */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      el.innerHTML = `${Number(current).toLocaleString()}${suffix ? `<span>${suffix}</span>` : ''}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(counter => observer.observe(counter));
}

/* 5. Filterable Projects & Gallery */
function initFilterGrid() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');

  if (!filterBtns.length || !filterItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterItems.forEach(item => {
        const categories = item.dataset.category.split(' ');
        const match = filter === 'all' || categories.includes(filter);
        item.classList.toggle('hidden', !match);
        if (match) {
          item.classList.remove('revealed');
          requestAnimationFrame(() => item.classList.add('revealed'));
        }
      });
    });
  });
}

/* 6. Gallery Lightbox Modal */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  if (!items.length || !lightbox) return;

  const imgEl = lightbox.querySelector('.lightbox-img');
  const titleEl = lightbox.querySelector('.lightbox-title');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let currentIndex = 0;

  const getVisibleItems = () => items.filter(item => !item.classList.contains('hidden'));

  const showImage = (index) => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    currentIndex = (index + visible.length) % visible.length;
    const item = visible[currentIndex];
    const src = item.querySelector('img').src;
    const title = item.querySelector('h4')?.textContent || '';
    imgEl.src = src;
    imgEl.alt = title;
    titleEl.textContent = title;
  };

  items.forEach(item => {
    item.addEventListener('click', () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      showImage(idx >= 0 ? idx : 0);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showImage(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

/* 7. FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(other => {
        other.classList.remove('open');
        const otherPanel = other.querySelector('.faq-panel');
        if (otherPanel) otherPanel.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

/* 8. Forms & Toast Notification */
function initForms() {
  const forms = document.querySelectorAll('.js-quote-form');
  if (!forms.length) return;

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Request...';

      setTimeout(() => {
        form.reset();
        form.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
          const native = wrapper.querySelector('select');
          const trigger = wrapper.querySelector('.custom-select-trigger');
          const textEl = trigger.querySelector('.selected-text');
          const firstOpt = native.options[0];
          textEl.textContent = firstOpt ? firstOpt.textContent : 'Select...';
          trigger.classList.toggle('placeholder', !firstOpt?.value);
          wrapper.querySelectorAll('.custom-select-option').forEach((optEl, idx) => {
            optEl.classList.toggle('selected', idx === 0 && !!firstOpt?.value);
          });
        });
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        showToast('Request received! Our dispatch team will call you within 15 minutes.');
      }, 700);
    });
  });
}

/* 9. Modern Custom Select Dropdowns */
function initCustomSelects() {
  const selects = document.querySelectorAll('select.form-control');
  if (!selects.length) return;

  selects.forEach(select => {
    if (select.closest('.custom-select-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    select.classList.add('custom-select-native');
    select.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    const initialOption = select.options[select.selectedIndex];
    if (!initialOption || !initialOption.value) {
      trigger.classList.add('placeholder');
    }
    trigger.innerHTML = `
      <span class="selected-text">${initialOption ? initialOption.textContent : 'Select...'}</span>
      <svg class="custom-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    `;

    const dropdown = document.createElement('div');
    dropdown.className = 'custom-select-dropdown';
    dropdown.setAttribute('role', 'listbox');

    Array.from(select.options).forEach((option, index) => {
      if (!option.value && index === 0) return;
      const optEl = document.createElement('div');
      optEl.className = 'custom-select-option';
      if (option.selected && option.value) optEl.classList.add('selected');
      optEl.dataset.value = option.value || option.textContent;
      optEl.innerHTML = `
        <span>${option.textContent}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;

      optEl.addEventListener('click', () => {
        select.selectedIndex = index;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        trigger.querySelector('.selected-text').textContent = option.textContent;
        trigger.classList.remove('placeholder');
        dropdown.querySelectorAll('.custom-select-option').forEach(el => el.classList.remove('selected'));
        optEl.classList.add('selected');
        wrapper.classList.remove('open');
      });

      dropdown.appendChild(optEl);
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = wrapper.classList.contains('open');
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => w.classList.remove('open'));
      if (!isOpen) wrapper.classList.add('open');
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(dropdown);
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select-wrapper.open').forEach(w => w.classList.remove('open'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => w.classList.remove('open'));
    }
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span class="toast-msg"></span>
    `;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-msg').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

/* 10. Back to Top Button */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* 11. Scroll Progress Bar */
function initScrollProgress() {
  let bar = document.querySelector('.scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.prepend(bar);
  }

  const updateBar = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  updateBar();
  window.addEventListener('scroll', updateBar, { passive: true });
}

/* 12. Floating Quick-Action Widget (Desktop) & Mobile Sticky Bar */
function initFloatingWidget() {
  if (!document.querySelector('.floating-widget')) {
    const widget = document.createElement('div');
    widget.className = 'floating-widget';
    widget.innerHTML = `
      <div class="floating-popover" role="dialog" aria-label="Quick Dispatch Options">
        <div class="floating-popover-header">
          <h4>Need a Plumber Now?</h4>
          <button class="floating-popover-close" aria-label="Close">&times;</button>
        </div>
        <p style="font-size: 0.85rem; color: var(--slate-600); margin: 0;">Average emergency arrival: <strong style="color: var(--copper-500);">35–45 mins</strong></p>
        <div class="floating-actions-list">
          <a href="tel:+18005550199" class="floating-action-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ea580c" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>Call 24/7 Dispatch: (800) 555-0199</span>
          </a>
          <a href="contact.html" class="floating-action-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0b1b2b" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>Book Online in 60 Seconds</span>
          </a>
          <a href="service-areas.html" class="floating-action-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>Check Live Coverage Areas</span>
          </a>
        </div>
      </div>
      <button class="floating-trigger" aria-label="Quick Dispatch">
        <span class="pulse-dot" style="background: #fff;"></span>
        <span>24/7 Dispatch</span>
      </button>
    `;
    document.body.appendChild(widget);

    const trigger = widget.querySelector('.floating-trigger');
    const closeBtn = widget.querySelector('.floating-popover-close');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      widget.classList.toggle('open');
    });

    closeBtn.addEventListener('click', () => widget.classList.remove('open'));
    document.addEventListener('click', (e) => {
      if (!widget.contains(e.target)) widget.classList.remove('open');
    });
  }

  if (!document.querySelector('.mobile-sticky-bar')) {
    const bar = document.createElement('div');
    bar.className = 'mobile-sticky-bar';
    bar.innerHTML = `
      <a href="tel:+18005550199" class="btn btn-outline">Call Now</a>
      <a href="contact.html" class="btn btn-primary">Book Service</a>
    `;
    document.body.appendChild(bar);
  }
}

/* 13. Draggable Before / After Comparison Slider */
function initBeforeAfterSlider() {
  const sliders = document.querySelectorAll('.ba-slider');
  if (!sliders.length) return;

  sliders.forEach(slider => {
    const afterWrap = slider.querySelector('.ba-after-wrap');
    const divider = slider.querySelector('.ba-divider');
    const handle = slider.querySelector('.ba-handle');
    let isDragging = false;

    const updatePosition = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let percent = ((clientX - rect.left) / rect.width) * 100;
      percent = Math.max(4, Math.min(96, percent));
      afterWrap.style.clipPath = `inset(0 0 0 ${percent}%)`;
      divider.style.left = `${percent}%`;
      handle.style.left = `${percent}%`;
    };

    slider.addEventListener('pointerdown', (e) => {
      isDragging = true;
      slider.setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    });

    slider.addEventListener('pointerup', () => { isDragging = false; });
    slider.addEventListener('pointercancel', () => { isDragging = false; });
  });
}

/* 14. 3-Step Interactive Issue Finder Wizard */
function initIssueWizard() {
  const wizard = document.querySelector('.wizard-card');
  if (!wizard) return;

  const panels = wizard.querySelectorAll('.wizard-panel');
  const stepPills = wizard.querySelectorAll('.wizard-step-pill');
  const backBtn = wizard.querySelector('.wizard-back');
  const resetBtn = wizard.querySelector('.wizard-reset');

  const state = { issue: '', location: '', urgency: '' };
  let currentStep = 1;

  const recommendations = {
    leak: {
      title: 'Acoustic Leak Detection & Pipe Repair',
      desc: 'A licensed master plumber will isolate the pressure drop, pinpoint the leak non-invasively, and perform a permanent Type-L copper or PEX-A repair.',
      tip: 'Safety Tip: Locate your main water shutoff valve (usually near the front foundation or meter) and turn it clockwise to stop active water flow.'
    },
    'no-hot-water': {
      title: 'Water Heater Diagnostics & Tankless Service',
      desc: 'We test thermostats, heating elements, gas valves, and descaling manifolds—with stocked replacement parts on our truck for same-day restoration.',
      tip: 'Safety Tip: If you smell gas near a water heater, leave the area immediately and call our emergency line from outside.'
    },
    clog: {
      title: 'HD Sewer Camera Scope & Hydro-Jetting',
      desc: 'We inspect the drain line with a fiber-optic camera and clear grease, scale, or root intrusion using 4,000 PSI hydro-jetting.',
      tip: 'Safety Tip: Avoid pouring harsh chemical drain cleaners—they generate heat that can warp PVC pipes and damage older cast-iron seals.'
    },
    remodel: {
      title: 'Custom Architectural Plumbing Consultation',
      desc: 'Our remodeling lead will review your layout, water pressure capacity, and fixture specs to provide an itemized flat-rate rough-in proposal.',
      tip: 'Pro Tip: Have your faucet/shower valve model numbers ready so we can ensure exact rough-in depth behind your tile.'
    }
  };

  const showStep = (step) => {
    currentStep = step;
    panels.forEach((p, idx) => p.classList.toggle('active', idx + 1 === step));
    stepPills.forEach((pill, idx) => {
      pill.classList.toggle('active', idx + 1 === step);
      pill.classList.toggle('done', idx + 1 < step);
    });
    if (backBtn) backBtn.style.visibility = step > 1 && step <= 3 ? 'visible' : 'hidden';

    if (step === 4) {
      const rec = recommendations[state.issue] || recommendations.leak;
      const eta = state.urgency === 'emergency' ? '35–45 Minutes (Priority Dispatch)' : 'Same-Day or Next-Morning Window';
      wizard.querySelector('.js-res-title').textContent = rec.title;
      wizard.querySelector('.js-res-desc').textContent = rec.desc;
      wizard.querySelector('.js-res-tip').textContent = rec.tip;
      wizard.querySelector('.js-res-eta').textContent = eta;
    }
  };

  wizard.querySelectorAll('.wizard-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const val = btn.dataset.value;
      if (key && val) state[key] = val;
      if (currentStep < 4) showStep(currentStep + 1);
    });
  });

  backBtn?.addEventListener('click', () => {
    if (currentStep > 1) showStep(currentStep - 1);
  });

  resetBtn?.addEventListener('click', () => {
    state.issue = '';
    state.location = '';
    state.urgency = '';
    showStep(1);
  });
}
