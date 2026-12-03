/* ==========================================================================
   EMBER & SAGE — Shopping Cart & Coupon Engine (localStorage)
   ========================================================================== */

(function () {
  const CART_KEY = "ember_sage_cart_v1";
  const COUPON_KEY = "ember_sage_coupon_v1";

  const COUPONS = {
    EMBER15: { type: "fixed", value: 15, minSubtotal: 40, label: "$15 Off ($40+ order)" },
    WELCOME10: { type: "percent", value: 10, minSubtotal: 0, label: "10% Off Welcome Offer" },
    SAVE5: { type: "fixed", value: 5, minSubtotal: 20, label: "$5 Off ($20+ order)" }
  };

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
      return { ok: false, message: "Please enter a promo code." };
    }
    const coupon = COUPONS[clean];
    if (!coupon) {
      return { ok: false, message: "Invalid promo code. Try EMBER15, WELCOME10, or SAVE5." };
    }
    const { subtotal } = getTotals();
    if (subtotal < coupon.minSubtotal) {
      return { ok: false, message: `Minimum order of $${coupon.minSubtotal.toFixed(2)} required for ${clean}.` };
    }
    localStorage.setItem(COUPON_KEY, clean);
    updateCartUI();
    return { ok: true, message: `Promo code ${clean} applied (${coupon.label})!` };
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

    const chosenPortion = portionLabel || (item.portions && item.portions[0] ? item.portions[0].label : "Standard");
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
      window.showToast(`${item.name} added to your order.`, "success");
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
      window.showToast("Item removed from order.");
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
    const deliveryFee = cart.length > 0 && orderType === "delivery" ? (subtotal >= 75 ? 0 : 4.50) : 0;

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
          <h3 style="margin-bottom:8px;">Your order is empty</h3>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:20px;">
            Explore our wood-fired dishes and add your favorites to get started.
          </p>
          <a href="menu.html" class="btn btn-primary btn-sm">Browse Menu</a>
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
            <button onclick="window.Cart.removeItem('${item.key}')" aria-label="Remove item" style="color:var(--text-muted);display:inline-flex;">
              <i data-lucide="trash-2" style="width:16px;height:16px;"></i>
            </button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin:2px 0 8px;">${item.portion}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div class="qty-control">
              <button onclick="window.Cart.updateQty('${item.key}', -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button onclick="window.Cart.updateQty('${item.key}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <span style="font-weight:700;color:var(--bg-forest);">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const { subtotal } = getTotals("delivery");
    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.95rem;">
        <span>Subtotal</span>
        <strong>$${subtotal.toFixed(2)}</strong>
      </div>
      <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:16px;">
        Free delivery on orders $75+. Promo codes &amp; checkout options on next step.
      </p>
      <a href="order.html" class="btn btn-primary" style="width:100%;">Proceed to Checkout</a>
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
