/* ==========================================================================
   EMBER & SAGE — Main Shared UI, Navigation, Footer, Modals & Helpers
   ========================================================================== */

(function () {
  const FALLBACK_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#1D211D"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#C89D54" font-family="Georgia,serif" font-size="32">Ember &amp; Sage</text>
        <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#FAF7F2" font-family="sans-serif" font-size="16" opacity="0.7">Wood-Fired Craft · Seasonal Soul</text>
      </svg>`
    );

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function getBrandLogoHTML() {
    return `
      <svg class="brand-svg-logo" viewBox="0 0 210 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1.5" y="3" width="38" height="38" rx="9" fill="#182922" stroke="#C89D54" stroke-width="1.4"/>
        <path d="M20.5 11C20.5 11 26.5 16.2 26.5 22.2C26.5 25.8 23.8 28.8 20.5 28.8C17.2 28.8 14.5 25.8 14.5 22.2C14.5 19.6 15.8 17.3 17.5 15.6C17.5 18.2 19 19.5 20.2 19.5C21.2 19.5 21.8 18.4 21.5 16.5C21.2 14.6 20.5 11 20.5 11Z" fill="#C89D54"/>
        <path d="M20.5 29.2C23.5 29.2 26 31.2 26.5 33.2H14.5C15 31.2 17.5 29.2 20.5 29.2Z" fill="#B85D3B"/>
        <text x="50" y="23" fill="#FAF7F2" font-family="'Cormorant Garamond', Georgia, serif" font-size="21" font-weight="700" letter-spacing="1.6">EMBER &amp; SAGE</text>
        <text x="51" y="36" fill="#C89D54" font-family="'Plus Jakarta Sans', sans-serif" font-size="8.5" font-weight="600" letter-spacing="3.4">KITCHEN &amp; BAR</text>
      </svg>
    `;
  }

  function renderHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const current = getCurrentPage();
    const isHome = current === "index.html";
    header.className = `site-header ${isHome ? "header-transparent" : "header-solid"}`;

    const desktopNavItems = [
      { label: "Home", href: "index.html" },
      { label: "Menu", href: "menu.html" },
      { label: "Order Online", href: "order.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" }
    ];

    const mobileNavItems = [
      { label: "Home", href: "index.html", icon: "home" },
      { label: "About Us", href: "about.html", icon: "info" },
      { label: "Our Menu", href: "menu.html", icon: "book-open" },
      { label: "Online Order", href: "order.html", icon: "shopping-bag" },
      { label: "Reservation", href: "reservation.html", icon: "calendar-check" },
      { label: "Gallery", href: "gallery.html", icon: "image" },
      { label: "Journal & Blog", href: "blog.html", icon: "newspaper" },
      { label: "Contact", href: "contact.html", icon: "mail" }
    ];

    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand-logo" aria-label="Ember and Sage Home">
          ${getBrandLogoHTML()}
        </a>

        <nav class="nav-menu" aria-label="Main Navigation">
          ${desktopNavItems
            .map(
              (item) =>
                `<a href="${item.href}" class="nav-link ${current === item.href ? "active" : ""}">${item.label}</a>`
            )
            .join("")}
        </nav>

        <div class="header-actions">
          <button class="icon-btn header-search-desktop" id="openSearchBtn" aria-label="Search menu" title="Search Menu">
            <i data-lucide="search"></i>
          </button>
          <button class="icon-btn" id="openTrackerBtn" aria-label="Track orders and reservations" title="My Orders &amp; Bookings">
            <i data-lucide="clipboard-list"></i>
          </button>
          <button class="icon-btn" id="openCartBtn" aria-label="Open shopping cart" title="Your Cart">
            <i data-lucide="shopping-bag"></i>
            <span class="cart-badge empty">0</span>
          </button>
          <a href="reservation.html" class="btn btn-primary btn-sm header-cta-desktop">Book a Table</a>
          <button class="mobile-toggle" id="openMobileNavBtn" aria-label="Toggle mobile menu" aria-expanded="false">
            <span class="hamburger-line line-1"></span>
            <span class="hamburger-line line-2"></span>
            <span class="hamburger-line line-3"></span>
          </button>
        </div>
      </div>
    `;

    // Inject Mobile Drawer, Cart Drawer, Search Modal, Floating Buttons, Toast Container
    const globalShell = document.createElement("div");
    globalShell.innerHTML = `
      <div class="mobile-nav-overlay" id="mobileNavOverlay"></div>
      <aside class="mobile-nav-drawer" id="mobileNavDrawer" aria-label="Mobile Navigation">
        <div>
          <div class="mobile-nav-header">
            <a href="index.html" class="brand-logo" aria-label="Ember and Sage Home">
              ${getBrandLogoHTML()}
            </a>
            <button id="closeMobileNavBtn" aria-label="Close menu" style="color:var(--accent-gold);width:36px;height:36px;border-radius:50%;background:rgba(200,157,84,0.1);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
              <i data-lucide="x" style="width:18px;height:18px;"></i>
            </button>
          </div>
          <button type="button" class="mobile-drawer-search-btn" id="mobileDrawerSearchBtn">
            <i data-lucide="search" style="width:16px;height:16px;color:var(--accent-gold);"></i>
            <span>Search dishes, ingredients...</span>
          </button>
          <div class="mobile-nav-links">
            ${mobileNavItems
              .map(
                (item, idx) =>
                  `<a href="${item.href}" class="${current === item.href ? "active" : ""}" style="transition-delay:${0.04 * (idx + 1)}s;">
                    <span class="nav-item-icon"><i data-lucide="${item.icon}"></i></span>
                    <span>${item.label}</span>
                  </a>`
              )
              .join("")}
          </div>
        </div>
        <div>
          <a href="reservation.html" class="btn btn-primary" style="width:100%;margin-bottom:14px;">
            <i data-lucide="calendar-check"></i> Book a Table
          </a>
          <p style="font-size:0.82rem;color:var(--text-light-muted);">148 Crosby St, SoHo, NY<br>(212) 555-0184</p>
        </div>
      </aside>

      <div class="cart-drawer-overlay" id="cartDrawerOverlay"></div>
      <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping Cart">
        <div class="cart-drawer-header">
          <h3 style="font-size:1.4rem;">Your Order</h3>
          <button id="closeCartBtn" aria-label="Close cart" style="color:var(--text-secondary);display:inline-flex;">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="cart-drawer-body" id="cartDrawerBody"></div>
        <div class="cart-drawer-footer" id="cartDrawerFooter"></div>
      </aside>

      <div class="cart-drawer-overlay" id="trackerDrawerOverlay"></div>
      <aside class="cart-drawer" id="trackerDrawer" aria-label="My Orders and Reservations">
        <div class="cart-drawer-header">
          <h3 style="font-size:1.4rem;">My Orders &amp; Bookings</h3>
          <button id="closeTrackerBtn" aria-label="Close tracker" style="color:var(--text-secondary);display:inline-flex;">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="tracker-tabs">
          <button type="button" class="tracker-tab active" data-tracker-tab="orders">Live Orders</button>
          <button type="button" class="tracker-tab" data-tracker-tab="reservations">Reservations</button>
        </div>
        <div class="cart-drawer-body" id="trackerDrawerBody"></div>
      </aside>

      <div class="search-modal" id="searchModal" role="dialog" aria-modal="true" aria-label="Search Menu">
        <div class="search-modal-box">
          <div class="search-modal-input-wrap">
            <i data-lucide="search" style="color:var(--accent-gold);width:20px;height:20px;"></i>
            <input type="text" id="globalSearchInput" placeholder="Search dishes, ingredients, or categories...">
            <button id="closeSearchBtn" aria-label="Close search" style="color:var(--text-secondary);display:inline-flex;">
              <i data-lucide="x"></i>
            </button>
          </div>
          <div class="search-modal-results" id="globalSearchResults">
            <p style="color:var(--text-muted);font-size:0.9rem;padding:12px 0;">Type to search our seasonal wood-fired menu...</p>
          </div>
        </div>
      </div>

      <div class="floating-actions">
        <a href="https://wa.me/12125550184" target="_blank" rel="noopener" class="float-btn float-whatsapp" aria-label="Chat on WhatsApp" title="WhatsApp Concierge">
          <i data-lucide="message-circle" style="width:22px;height:22px;"></i>
        </a>
      </div>

      <button class="back-to-top" id="backToTopBtn" aria-label="Back to top">
        <i data-lucide="arrow-up" style="width:20px;height:20px;"></i>
      </button>

      <div class="toast-container" id="toastContainer" aria-live="polite"></div>
    `;
    document.body.appendChild(globalShell);
  }

  function renderFooter() {
    const footer = document.getElementById("siteFooter");
    if (!footer) return;

    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-logo" aria-label="Ember and Sage Home">
              ${getBrandLogoHTML()}
            </a>
            <p class="footer-desc">
              Modern wood-fired casual fine dining in the heart of SoHo. Seasonal Hudson Valley ingredients, open-hearth craft, and warm hospitality.
            </p>
            <div class="hero-social-links" style="justify-content:flex-start;">
              <a href="#instagram" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#facebook" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#share" aria-label="Website"><i data-lucide="globe" style="width:16px;height:16px;"></i></a>
            </div>
          </div>

          <div>
            <h4 class="footer-heading">Navigation</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="menu.html">Our Menu</a></li>
              <li><a href="order.html">Online Order</a></li>
              <li><a href="reservation.html">Reservations</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="blog.html">Journal &amp; Blog</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">Menu Categories</h4>
            <ul class="footer-links">
              <li><a href="menu.html?category=Starters">Starters</a></li>
              <li><a href="menu.html?category=Main+Course">Main Course</a></li>
              <li><a href="menu.html?category=Pizza">Wood-Fired Pizza</a></li>
              <li><a href="menu.html?category=Burgers">Artisan Burgers</a></li>
              <li><a href="menu.html?category=Pasta">Handmade Pasta</a></li>
              <li><a href="menu.html?category=Seafood">Coastal Seafood</a></li>
              <li><a href="menu.html?category=Desserts">Desserts</a></li>
              <li><a href="menu.html?category=Drinks">Craft Drinks</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-heading">Visit &amp; Newsletter</h4>
            <ul class="footer-contact-list">
              <li><i data-lucide="map-pin"></i><span>148 Crosby Street, SoHo, New York, NY 10012</span></li>
              <li><i data-lucide="phone"></i><span>(212) 555-0184</span></li>
              <li><i data-lucide="mail"></i><span>hello@emberandsage.com</span></li>
              <li><i data-lucide="clock"></i><span>Mon–Thu: 11:30am – 10pm<br>Fri–Sat: 11:30am – 11:30pm<br>Sun: 11am – 9:30pm</span></li>
            </ul>
            <form class="footer-newsletter" data-newsletter-form>
              <input type="email" placeholder="Your email address" required aria-label="Newsletter email">
              <button type="submit" class="btn btn-primary btn-sm">Join</button>
            </form>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; 2026 Ember &amp; Sage Kitchen &amp; Bar. Portfolio Demo crafted by <strong style="color:var(--accent-gold);">DesignAngle</strong>.</p>
          <div class="footer-legal-links">
            <a href="privacy-policy.html">Privacy Policy</a>
            <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    `;
  }

  function bindGlobalEvents() {
    const header = document.getElementById("siteHeader");
    const backToTop = document.getElementById("backToTopBtn");

    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 40);
      if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 400);
    });

    if (backToTop) {
      backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Mobile Nav
    const mobileOverlay = document.getElementById("mobileNavOverlay");
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    const openMobile = document.getElementById("openMobileNavBtn");
    const closeMobile = document.getElementById("closeMobileNavBtn");
    const toggleMobile = (open) => {
      const next = typeof open === "boolean" ? open : !mobileDrawer?.classList.contains("open");
      mobileOverlay?.classList.toggle("open", next);
      mobileDrawer?.classList.toggle("open", next);
      openMobile?.classList.toggle("is-open", next);
      openMobile?.setAttribute("aria-expanded", String(next));
      document.body.style.overflow = next ? "hidden" : "";
    };
    openMobile?.addEventListener("click", () => toggleMobile());
    closeMobile?.addEventListener("click", () => toggleMobile(false));
    mobileOverlay?.addEventListener("click", () => toggleMobile(false));

    // Button Click Icon Micro-Animation
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn, .icon-btn, .carousel-btn");
      if (!btn) return;
      btn.classList.remove("btn-clicked");
      void btn.offsetWidth;
      btn.classList.add("btn-clicked");
      setTimeout(() => btn.classList.remove("btn-clicked"), 450);
    });

    // Cart Drawer
    const cartOverlay = document.getElementById("cartDrawerOverlay");
    const cartDrawer = document.getElementById("cartDrawer");
    const openCart = document.getElementById("openCartBtn");
    const closeCart = document.getElementById("closeCartBtn");
    const toggleCart = (open) => {
      cartOverlay?.classList.toggle("open", open);
      cartDrawer?.classList.toggle("open", open);
    };
    openCart?.addEventListener("click", () => toggleCart(true));
    closeCart?.addEventListener("click", () => toggleCart(false));
    cartOverlay?.addEventListener("click", () => toggleCart(false));
    window.openCartDrawer = () => toggleCart(true);

    // Orders & Bookings Tracker Drawer
    const trackerOverlay = document.getElementById("trackerDrawerOverlay");
    const trackerDrawer = document.getElementById("trackerDrawer");
    const openTracker = document.getElementById("openTrackerBtn");
    const closeTracker = document.getElementById("closeTrackerBtn");
    const trackerBody = document.getElementById("trackerDrawerBody");
    let activeTrackerTab = "orders";

    function renderTracker() {
      if (!trackerBody) return;
      if (activeTrackerTab === "orders") {
        const orders = JSON.parse(localStorage.getItem("ember_sage_orders_v1") || "[]");
        if (orders.length === 0) {
          trackerBody.innerHTML = `
            <div class="empty-state" style="border:none;">
              <i data-lucide="clipboard-list"></i>
              <h4 style="margin-bottom:6px;">No Demo Orders Yet</h4>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:16px;">Place an order from our menu to watch live kitchen status tracking.</p>
              <a href="menu.html" class="btn btn-primary btn-sm">Browse Menu</a>
            </div>
          `;
          refreshIcons();
          return;
        }
        const steps = ["Received", "On Hearth", "Packed", "Out / Ready"];
        trackerBody.innerHTML = orders
          .slice(0, 5)
          .map((ord, idx) => {
            const stage = typeof ord.stage === "number" ? ord.stage : 1;
            return `
              <div class="tracker-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <strong style="color:var(--bg-forest);">${ord.orderNumber}</strong>
                  <span style="font-size:0.75rem;font-weight:600;color:var(--success);">${steps[stage]}</span>
                </div>
                <div style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:8px;">
                  ${ord.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}
                </div>
                <div class="order-timeline">
                  ${steps
                    .map(
                      (s, sIdx) => `
                    <div class="timeline-step ${sIdx <= stage ? "done" : ""}">
                      <div class="timeline-bar"></div>
                      <span>${s}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:0.82rem;">
                  <strong>Total: $${ord.totals.total.toFixed(2)}</strong>
                  ${
                    stage < 3
                      ? `<button type="button" class="btn btn-outline btn-sm" data-advance-order="${idx}" style="padding:5px 10px;font-size:0.72rem;">Advance Stage</button>`
                      : `<span style="color:var(--success);font-weight:600;">Completed</span>`
                  }
                </div>
              </div>
            `;
          })
          .join("");

        trackerBody.querySelectorAll("[data-advance-order]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.advanceOrder);
            const list = JSON.parse(localStorage.getItem("ember_sage_orders_v1") || "[]");
            if (list[idx]) {
              list[idx].stage = Math.min(3, (typeof list[idx].stage === "number" ? list[idx].stage : 1) + 1);
              localStorage.setItem("ember_sage_orders_v1", JSON.stringify(list));
              renderTracker();
            }
          });
        });
      } else {
        const resList = JSON.parse(localStorage.getItem("ember_sage_reservations_v1") || "[]");
        if (resList.length === 0) {
          trackerBody.innerHTML = `
            <div class="empty-state" style="border:none;">
              <i data-lucide="calendar-check"></i>
              <h4 style="margin-bottom:6px;">No Demo Reservations Yet</h4>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:16px;">Request a table to see your booking summary here.</p>
              <a href="reservation.html" class="btn btn-primary btn-sm">Book a Table</a>
            </div>
          `;
          refreshIcons();
          return;
        }
        trackerBody.innerHTML = resList
          .slice(0, 5)
          .map(
            (r) => `
            <div class="tracker-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="color:var(--bg-forest);">${r.ref}</strong>
                <span style="font-size:0.75rem;font-weight:600;color:var(--accent-gold-hover);">Requested (Demo)</span>
              </div>
              <div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.6;">
                <strong>${r.date}</strong> at <strong>${r.time}</strong> · ${r.guests} Guests<br>
                Seating: ${r.seating}
              </div>
            </div>
          `
          )
          .join("");
      }
      refreshIcons();
    }

    const toggleTracker = (open) => {
      if (open) renderTracker();
      trackerOverlay?.classList.toggle("open", open);
      trackerDrawer?.classList.toggle("open", open);
    };
    openTracker?.addEventListener("click", () => toggleTracker(true));
    closeTracker?.addEventListener("click", () => toggleTracker(false));
    trackerOverlay?.addEventListener("click", () => toggleTracker(false));
    document.querySelectorAll(".tracker-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tracker-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activeTrackerTab = tab.dataset.trackerTab;
        renderTracker();
      });
    });
    window.openTrackerDrawer = () => toggleTracker(true);

    // Search Modal
    const searchModal = document.getElementById("searchModal");
    const openSearch = document.getElementById("openSearchBtn");
    const closeSearch = document.getElementById("closeSearchBtn");
    const searchInput = document.getElementById("globalSearchInput");
    const searchResults = document.getElementById("globalSearchResults");

    openSearch?.addEventListener("click", () => {
      searchModal?.classList.add("open");
      setTimeout(() => searchInput?.focus(), 100);
    });
    document.getElementById("mobileDrawerSearchBtn")?.addEventListener("click", () => {
      toggleMobile(false);
      searchModal?.classList.add("open");
      setTimeout(() => searchInput?.focus(), 120);
    });
    closeSearch?.addEventListener("click", () => searchModal?.classList.remove("open"));
    searchModal?.addEventListener("click", (e) => {
      if (e.target === searchModal) searchModal.classList.remove("open");
    });

    searchInput?.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchResults.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;padding:12px 0;">Type to search our seasonal wood-fired menu...</p>`;
        return;
      }
      const matches = (window.RESTAURANT_DATA?.menuItems || []).filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.shortDesc.toLowerCase().includes(q)
      );
      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;padding:12px 0;">No dishes matched "${q}".</p>`;
        return;
      }
      searchResults.innerHTML = matches
        .slice(0, 6)
        .map(
          (m) => `
          <a href="food-details.html?id=${m.id}" class="search-result-item">
            <img src="${m.image}" alt="${m.name}">
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--text-primary);">${m.name}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);">${m.category}</div>
            </div>
            <strong style="color:var(--bg-forest);">$${m.price.toFixed(2)}</strong>
          </a>
        `
        )
        .join("");
    });

    // Newsletter Forms
    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (form.matches("[data-newsletter-form]")) {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (input && input.value.trim()) {
          showToast("Thank you for subscribing to Ember & Sage updates!", "success");
          input.value = "";
        }
      }
    });

    // Global image fallback
    document.addEventListener(
      "error",
      (e) => {
        if (e.target.tagName === "IMG" && !e.target.dataset.fallbackApplied) {
          e.target.dataset.fallbackApplied = "1";
          e.target.src = FALLBACK_SVG;
        }
      },
      true
    );
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon =
      type === "success"
        ? "check-circle-2"
        : type === "error"
        ? "alert-circle"
        : "info";
    toast.innerHTML = `<i data-lucide="${icon}" style="color:var(--accent-gold);width:18px;height:18px;flex-shrink:0;"></i><span style="font-size:0.9rem;">${message}</span>`;
    container.appendChild(toast);
    refreshIcons();
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(24px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function createFoodCardHTML(item) {
    const badgeHTML = item.badge
      ? `<span class="food-badge ${item.badge === "Popular" ? "popular" : ""}">${item.badge}</span>`
      : "";
    const dietaryHTML =
      item.dietary && item.dietary.length
        ? `<div class="dietary-tags-wrap">${item.dietary
            .map((d) => {
              const cls = d === "Spicy" ? "tag-spicy" : d === "Gluten-Free" ? "tag-gf" : "";
              return `<span class="dietary-tag ${cls}">${d}</span>`;
            })
            .join("")}</div>`
        : "";
    return `
      <article class="food-card reveal">
        <div class="food-card-media">
          <a href="food-details.html?id=${item.id}">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
          </a>
          ${badgeHTML}
        </div>
        <div class="food-card-body">
          <div class="food-card-meta">
            <span class="food-category-tag">${item.category}</span>
            <span class="food-rating"><i data-lucide="star"></i> ${item.rating.toFixed(1)}</span>
          </div>
          <h3 class="food-card-title"><a href="food-details.html?id=${item.id}">${item.name}</a></h3>
          ${dietaryHTML}
          <p class="food-card-desc">${item.shortDesc}</p>
          <div class="food-card-footer">
            <span class="food-price">$${item.price.toFixed(2)}</span>
            <div class="food-card-actions">
              <a href="food-details.html?id=${item.id}" class="btn btn-outline btn-sm">Details</a>
              <button class="btn btn-primary btn-sm" onclick="window.Cart.addItem('${item.id}')">
                <i data-lucide="plus"></i> Add
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function initCustomDropdowns() {
    document.querySelectorAll("select.form-control").forEach((select) => {
      if (select.dataset.customized) return;
      select.dataset.customized = "1";

      const isPill = select.style.borderRadius.includes("full") || select.id === "menuSortSelect";
      const wrapper = document.createElement("div");
      wrapper.className = `custom-select ${isPill ? "pill-variant" : ""}`;

      select.parentNode.insertBefore(wrapper, select);
      wrapper.appendChild(select);
      select.classList.add("custom-select-native");

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "custom-select-trigger";
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");

      const labelSpan = document.createElement("span");
      labelSpan.className = "custom-select-label";

      const arrowSpan = document.createElement("span");
      arrowSpan.className = "custom-select-arrow";
      arrowSpan.innerHTML = '<i data-lucide="chevron-down"></i>';

      trigger.appendChild(labelSpan);
      trigger.appendChild(arrowSpan);

      const menu = document.createElement("div");
      menu.className = "custom-select-menu";
      menu.setAttribute("role", "listbox");

      function syncOptions() {
        const selectedOption = select.options[select.selectedIndex];
        labelSpan.textContent = selectedOption ? selectedOption.textContent : "";
        menu.innerHTML = "";
        Array.from(select.options).forEach((opt, idx) => {
          const item = document.createElement("button");
          item.type = "button";
          item.className = `custom-select-option ${idx === select.selectedIndex ? "selected" : ""}`;
          item.setAttribute("role", "option");
          item.setAttribute("aria-selected", idx === select.selectedIndex ? "true" : "false");
          item.innerHTML = `<span>${opt.textContent}</span><i data-lucide="check" class="check-icon" style="width:14px;height:14px;"></i>`;
          item.addEventListener("click", () => {
            select.selectedIndex = idx;
            select.dispatchEvent(new Event("change", { bubbles: true }));
            syncOptions();
            wrapper.classList.remove("open");
            trigger.setAttribute("aria-expanded", "false");
          });
          menu.appendChild(item);
        });
      }

      syncOptions();
      wrapper.appendChild(trigger);
      wrapper.appendChild(menu);

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = wrapper.classList.contains("open");
        document.querySelectorAll(".custom-select.open").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          wrapper.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      select.addEventListener("change", syncOptions);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".custom-select")) {
        document.querySelectorAll(".custom-select.open").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  window.showToast = showToast;
  window.createFoodCardHTML = createFoodCardHTML;
  window.initScrollReveal = initScrollReveal;
  window.initCustomDropdowns = initCustomDropdowns;
  window.refreshIcons = refreshIcons;

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    bindGlobalEvents();
    initCustomDropdowns();
    if (window.Cart) window.Cart.updateCartUI();
    initScrollReveal();
    refreshIcons();
  });
})();
