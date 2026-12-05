/* ==========================================================================
   EMBER & SAGE (বাংলাদেশ) — Shopping Cart & Coupon Engine (localStorage)
   ========================================================================== */

(function () {
  const CART_KEY = "ember_sage_cart_v1";
  const COUPON_KEY = "ember_sage_coupon_v1";

  const COUPONS = {
    EMBER500: { type: "fixed", value: 500, minSubtotal: 2000, label: "৳500 ছাড় (৳2,000+ অর্ডারে)" },
    WELCOME10: { type: "percent", value: 10, minSubtotal: 0, label: "১০% ওয়েলকাম ছাড়" },
    SAVE200: { type: "fixed", value: 200, minSubtotal: 1000, label: "৳200 ছাড় (৳1,000+ অর্ডারে)" }
  };

  function fmt(amount) {
    if (window.formatPrice) return window.formatPrice(amount);
    return `৳${Math.round(Number(amount || 0)).toLocaleString("en-IN")}`;
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartUI();
  }

  function getActiveCoupon() {
    try {
      const code = localStorage.getItem(COUPON_KEY);
      return code && COUPONS[code] ? { code, ...COUPONS[code] } : null;
    } catch {
      return null;
    }
  }

  function applyCoupon(code) {
    const clean = (code || "").trim().toUpperCase();
    if (!clean) {
      localStorage.removeItem(COUPON_KEY);
      updateCartUI();
      return { ok: false, message: "অনুগ্রহ করে একটি প্রোমো কোড লিখুন।" };
    }
    const coupon = COUPONS[clean];
    if (!coupon) {
      return { ok: false, message: "সঠিক প্রোমো কোড নয়। EMBER500, WELCOME10 অথবা SAVE200 ব্যবহার করুন।" };
    }
    const { subtotal } = getTotals();
    if (subtotal < coupon.minSubtotal) {
      return { ok: false, message: `${clean} ব্যবহার করতে ন্যূনতম ${fmt(coupon.minSubtotal)} টাকার অর্ডার প্রয়োজন।` };
    }
    localStorage.setItem(COUPON_KEY, clean);
    updateCartUI();
    return { ok: true, message: `প্রোমো কোড ${clean} প্রয়োগ হয়েছে (${coupon.label})!` };
  }

  function removeCoupon() {
    localStorage.removeItem(COUPON_KEY);
    updateCartUI();
  }

  function addItem(itemId, qty = 1, portionLabel = null, priceOverride = null, notes = "") {
    const data = window.RESTAURANT_DATA;
    if (!data) return;
    const item = data.menuItems.find((m) => m.id === itemId);
    if (!item) return;

    const chosenPortion = portionLabel || (item.portions && item.portions[0] ? item.portions[0].label : "স্ট্যান্ডার্ড");
    const unitPrice = priceOverride !== null ? Number(priceOverride) : Number(item.price);
    const key = `${item.id}__${chosenPortion}`;

    const cart = getCart();
    const existing = cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += qty;
      if (notes) existing.notes = notes;
    } else {
      cart.push({
        key,
        id: item.id,
        name: item.name,
        portion: chosenPortion,
        price: unitPrice,
        image: item.image,
        qty,
        notes
      });
    }
    saveCart(cart);
    if (window.showToast) {
      window.showToast(`${item.name} আপনার অর্ডারে যোগ করা হয়েছে।`, "success");
    }
  }

  function updateQty(key, delta) {
    const cart = getCart();
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function setQty(key, qty) {
    const cart = getCart();
    const idx = cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    const parsed = parseInt(qty, 10);
    if (isNaN(parsed) || parsed <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].qty = parsed;
    }
    saveCart(cart);
  }

  function removeItem(key) {
    const cart = getCart().filter((c) => c.key !== key);
    saveCart(cart);
    if (window.showToast) {
      window.showToast("আইটেমটি অর্ডার থেকে সরানো হয়েছে।");
    }
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    localStorage.removeItem(COUPON_KEY);
    updateCartUI();
  }

  function getItemCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getTotals(orderType = "delivery") {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = cart.length > 0 && orderType === "delivery" ? (subtotal >= 2500 ? 0 : 80) : 0;

    let discount = 0;
    const coupon = getActiveCoupon();
    if (coupon && subtotal >= coupon.minSubtotal) {
      discount = coupon.type === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
      discount = Math.min(discount, subtotal);
    }

    const total = Math.max(0, subtotal + deliveryFee - discount);
    return { subtotal, deliveryFee, discount, total, coupon };
  }

  function renderCartDrawer() {
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    if (!body || !footer) return;

    const cart = getCart();
    if (cart.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none;">
          <i data-lucide="shopping-bag"></i>
          <h3 style="margin-bottom:8px;">আপনার কার্ট খালি</h3>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:20px;">
            আমাদের কাঠের আগুনে তৈরি সুস্বাদু মেনু দেখুন এবং পছন্দের খাবার যোগ করুন।
          </p>
          <a href="menu.html" class="btn btn-primary btn-sm">মেনু দেখুন</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-drawer-item">
        <img src="${item.image}" alt="${item.name}">
        <div style="flex:1;">
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <strong style="font-size:0.95rem;">${item.name}</strong>
            <button onclick="window.Cart.removeItem('${item.key}')" aria-label="আইটেম সরান" style="color:var(--text-muted);display:inline-flex;">
              <i data-lucide="trash-2" style="width:16px;height:16px;"></i>
            </button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin:2px 0 8px;">${item.portion}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div class="qty-control">
              <button onclick="window.Cart.updateQty('${item.key}', -1)" aria-label="পরিমাণ কমান">-</button>
              <span>${item.qty}</span>
              <button onclick="window.Cart.updateQty('${item.key}', 1)" aria-label="পরিমাণ বাড়ান">+</button>
            </div>
            <span style="font-weight:700;color:var(--bg-forest);">${fmt(item.price * item.qty)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const { subtotal } = getTotals("delivery");
    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.95rem;">
        <span>সাবটোটাল</span>
        <strong>${fmt(subtotal)}</strong>
      </div>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:16px;">
        ৳2,500+ অর্ডারে ফ্রি ডেলিভারি (ঢাকা)। প্রোমো কোড ও পেমেন্ট অপশন পরবর্তী ধাপে।
      </p>
      <a href="order.html" class="btn btn-primary" style="width:100%;">চেকআউটে যান</a>
    `;
  }

  function updateCartUI() {
    const count = getItemCount();
    document.querySelectorAll(".cart-badge").forEach((badge) => {
      badge.textContent = count;
      badge.classList.toggle("empty", count === 0);
    });
    renderCartDrawer();
    if (window.refreshIcons) window.refreshIcons();
    document.dispatchEvent(new CustomEvent("cart:updated", { detail: { count } }));
  }

  window.Cart = {
    getCart,
    addItem,
    updateQty,
    setQty,
    removeItem,
    clearCart,
    getItemCount,
    getTotals,
    applyCoupon,
    removeCoupon,
    updateCartUI
  };

  document.addEventListener("DOMContentLoaded", updateCartUI);
})();
