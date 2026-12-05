/* ==========================================================================
   EMBER & SAGE — Gallery Filtering & Lightbox Navigation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("galleryGrid");
  const pillsWrap = document.getElementById("galleryPills");
  const lightbox = document.getElementById("galleryLightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");
  if (!grid || !window.RESTAURANT_DATA) return;

  const categories = ["All", "Food", "Interior", "Exterior", "Chef & Kitchen", "Events"];
  const getGalLabel = (cat) => window.RESTAURANT_DATA?.galleryCategoryLabels?.[cat] || cat;
  let activeCategory = "All";
  let filteredItems = [...window.RESTAURANT_DATA.gallery];
  let currentIdx = 0;

  function renderPills() {
    pillsWrap.innerHTML = categories
      .map(
        (cat) =>
          `<button class="filter-pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${getGalLabel(cat)}</button>`
      )
      .join("");
    pillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderPills();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    filteredItems =
      activeCategory === "All"
        ? [...window.RESTAURANT_DATA.gallery]
        : window.RESTAURANT_DATA.gallery.filter((g) => g.category === activeCategory);

    grid.innerHTML = filteredItems
      .map(
        (g, idx) => `
      <div class="gallery-item reveal" data-idx="${idx}" tabindex="0" role="button" aria-label="View ${g.title}">
        <img src="${g.image}" alt="${g.title}" loading="lazy">
        <div class="gallery-item-overlay">
          <span style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--accent-gold);">${getGalLabel(g.category)}</span>
          <strong style="font-family:var(--font-serif);font-size:1.3rem;">${g.title}</strong>
          <span style="font-size:0.8rem;opacity:0.85;display:inline-flex;align-items:center;gap:6px;"><i data-lucide="maximize-2" style="width:14px;height:14px;"></i> বড় করে দেখতে ক্লিক করুন</span>
        </div>
      </div>
    `
      )
      .join("");

    grid.querySelectorAll(".gallery-item").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(Number(card.dataset.idx));
        }
      });
    });

    if (window.initScrollReveal) window.initScrollReveal();
    if (window.refreshIcons) window.refreshIcons();
  }

  function openLightbox(idx) {
    currentIdx = idx;
    updateLightbox();
    lightbox.classList.add("open");
  }

  function updateLightbox() {
    const item = filteredItems[currentIdx];
    if (!item) return;
    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbCaption.innerHTML = `<span style="color:var(--accent-gold);font-size:0.8rem;text-transform:uppercase;letter-spacing:0.1em;">${getGalLabel(item.category)}</span><br><strong style="font-family:var(--font-serif);font-size:1.4rem;">${item.title}</strong>`;
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
  }

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => {
    currentIdx = (currentIdx - 1 + filteredItems.length) % filteredItems.length;
    updateLightbox();
  });
  lbNext?.addEventListener("click", () => {
    currentIdx = (currentIdx + 1) % filteredItems.length;
    updateLightbox();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbPrev?.click();
    if (e.key === "ArrowRight") lbNext?.click();
  });

  renderPills();
  renderGallery();
});
