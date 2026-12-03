/* ==========================================================================
   EMBER & SAGE — Menu Page Filtering, Search & Sorting
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("menuGrid");
  const pillsWrap = document.getElementById("menuCategoryPills");
  const dietaryWrap = document.getElementById("menuDietaryPills");
  const searchInput = document.getElementById("menuSearchInput");
  const sortSelect = document.getElementById("menuSortSelect");
  const countEl = document.getElementById("menuResultCount");
  if (!grid || !window.RESTAURANT_DATA) return;

  const categories = ["All", "Starters", "Main Course", "Pizza", "Burgers", "Pasta", "Seafood", "Desserts", "Drinks"];
  const dietaryOptions = [
    { key: "All", label: "All Dietary", icon: "sparkles" },
    { key: "Vegetarian", label: "Vegetarian", icon: "leaf" },
    { key: "Vegan", label: "Vegan", icon: "sprout" },
    { key: "Gluten-Free", label: "Gluten-Free", icon: "wheat-off" },
    { key: "Spicy", label: "Spicy", icon: "flame" }
  ];
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "All";
  let activeDietary = "All";
  if (!categories.includes(activeCategory)) activeCategory = "All";

  function renderPills() {
    pillsWrap.innerHTML = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${cat === activeCategory ? "active" : ""}" data-category="${cat}">${cat}</button>`
      )
      .join("");

    pillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderPills();
        renderMenu();
      });
    });
  }

  function renderDietaryPills() {
    if (!dietaryWrap) return;
    dietaryWrap.innerHTML =
      `<span class="dietary-filter-label">Dietary:</span>` +
      dietaryOptions
        .map(
          (d) =>
            `<button type="button" class="dietary-pill ${d.key === activeDietary ? "active" : ""}" data-diet="${d.key}">
              <i data-lucide="${d.icon}"></i>
              <span>${d.label}</span>
            </button>`
        )
        .join("");
    dietaryWrap.querySelectorAll(".dietary-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDietary = btn.dataset.diet;
        renderDietaryPills();
        renderMenu();
      });
    });
    if (window.refreshIcons) window.refreshIcons();
  }

  function renderMenu() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const sortBy = sortSelect?.value || "default";

    let items = [...window.RESTAURANT_DATA.menuItems];

    if (activeCategory !== "All") {
      items = items.filter((i) => i.category === activeCategory);
    }

    if (activeDietary !== "All") {
      items = items.filter((i) => (i.dietary || []).includes(activeDietary));
    }

    if (query) {
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(query) ||
          i.shortDesc.toLowerCase().includes(query) ||
          i.category.toLowerCase().includes(query)
      );
    }

    if (sortBy === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      items.sort((a, b) => b.rating - a.rating);
    }

    if (countEl) {
      countEl.textContent = `Showing ${items.length} ${items.length === 1 ? "dish" : "dishes"}`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <i data-lucide="utensils"></i>
          <h3>No dishes found</h3>
          <p style="color:var(--text-secondary);margin:8px 0 18px;">Try clearing your search or selecting another category.</p>
          <button class="btn btn-primary btn-sm" id="resetMenuFilters">Reset Filters</button>
        </div>
      `;
      document.getElementById("resetMenuFilters")?.addEventListener("click", () => {
        activeCategory = "All";
        activeDietary = "All";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "default";
        renderPills();
        renderDietaryPills();
        renderMenu();
      });
      return;
    }

    grid.innerHTML = items.map(window.createFoodCardHTML).join("");
    if (window.initScrollReveal) window.initScrollReveal();
    if (window.refreshIcons) window.refreshIcons();
  }

  searchInput?.addEventListener("input", renderMenu);
  sortSelect?.addEventListener("change", renderMenu);

  renderPills();
  renderDietaryPills();
  renderMenu();
});
