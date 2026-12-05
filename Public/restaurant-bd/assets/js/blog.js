/* ==========================================================================
   EMBER & SAGE — Blog Listing, Search, Category Filter & Article Details
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const D = window.RESTAURANT_DATA;
  if (!D) return;

  // Blog Listing Page
  const blogGrid = document.getElementById("blogGrid");
  const featuredWrap = document.getElementById("featuredBlogWrap");
  const pillsWrap = document.getElementById("blogCategoryPills");
  const searchInput = document.getElementById("blogSearchInput");

  if (blogGrid && pillsWrap) {
    const categories = ["All", ...new Set(D.blogs.map((b) => b.category))];
    let activeCat = "All";

    const featured = D.blogs.find((b) => b.featured) || D.blogs[0];
    if (featuredWrap && featured) {
      featuredWrap.innerHTML = `
        <article class="split-grid" style="background:var(--bg-white);border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border-light);box-shadow:var(--shadow-sm);gap:0;">
          <a href="blog-details.html?id=${featured.id}" style="display:block;height:100%;min-height:320px;">
            <img src="${featured.image}" alt="${featured.title}" style="width:100%;height:100%;object-fit:cover;">
          </a>
          <div style="padding:40px;">
            <span class="section-eyebrow">ফিচার্ড স্টোরি · ${featured.category}</span>
            <h2 style="font-size:2.1rem;margin-bottom:14px;"><a href="blog-details.html?id=${featured.id}">${featured.title}</a></h2>
            <p style="color:var(--text-secondary);margin-bottom:20px;">${featured.excerpt}</p>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:24px;">
              লিখেছেন <strong>${featured.author}</strong> · ${featured.date} · ${featured.readTime}
            </div>
            <a href="blog-details.html?id=${featured.id}" class="btn btn-dark">পুরো গল্প পড়ুন <i data-lucide="arrow-right"></i></a>
          </div>
        </article>
      `;
    }

    function renderPills() {
      pillsWrap.innerHTML = categories
        .map((c) => `<button class="filter-pill ${c === activeCat ? "active" : ""}" data-cat="${c}">${c === "All" ? "সবগুলো" : c}</button>`)
        .join("");
      pillsWrap.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderPills();
          renderArticles();
        });
      });
    }

    function renderArticles() {
      const q = (searchInput?.value || "").trim().toLowerCase();
      let list = [...D.blogs];
      if (activeCat !== "All") list = list.filter((b) => b.category === activeCat);
      if (q) {
        list = list.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.excerpt.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q)
        );
      }

      if (list.length === 0) {
        blogGrid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <i data-lucide="newspaper"></i>
            <h3>কোনো আর্টিকেল পাওয়া যায়নি</h3>
            <p style="color:var(--text-secondary);margin-top:8px;">অন্য কীওয়ার্ড দিয়ে খুঁজুন অথবা ক্যাটাগরি পরিবর্তন করুন।</p>
          </div>
        `;
        return;
      }

      blogGrid.innerHTML = list
        .map(
          (b) => `
        <article class="blog-card reveal">
          <a href="blog-details.html?id=${b.id}" class="blog-card-img">
            <img src="${b.image}" alt="${b.title}" loading="lazy">
          </a>
          <div class="blog-card-body">
            <div class="blog-meta">
              <span class="blog-cat">${b.category}</span>
              <span>${b.date}</span>
              <span>${b.readTime}</span>
            </div>
            <h3 class="blog-title"><a href="blog-details.html?id=${b.id}">${b.title}</a></h3>
            <p class="blog-excerpt">${b.excerpt}</p>
            <a href="blog-details.html?id=${b.id}" class="btn-ghost">আরও পড়ুন <i data-lucide="arrow-right" style="width:16px;height:16px;"></i></a>
          </div>
        </article>
      `
        )
        .join("");

      if (window.initScrollReveal) window.initScrollReveal();
      if (window.refreshIcons) window.refreshIcons();
    }

    searchInput?.addEventListener("input", renderArticles);
    renderPills();
    renderArticles();
  }

  // Blog Details Page
  const articleContainer = document.getElementById("blogArticleContainer");
  if (articleContainer) {
    const id = new URLSearchParams(window.location.search).get("id");
    const post = D.blogs.find((b) => b.id === id) || D.blogs[0];

    document.title = `${post.title} | এমবার অ্যান্ড সেজ জার্নাল`;
    const crumb = document.getElementById("crumbArticleTitle");
    if (crumb) crumb.textContent = post.title;

    articleContainer.innerHTML = `
      <div style="margin-bottom:28px;">
        <span class="section-eyebrow">${post.category}</span>
        <h1 class="section-title" style="font-size:clamp(2.2rem,4vw,3.3rem);">${post.title}</h1>
        <div style="display:flex;flex-wrap:wrap;gap:18px;font-size:0.9rem;color:var(--text-muted);margin-top:12px;">
          <span style="display:inline-flex;align-items:center;gap:6px;"><i data-lucide="user" style="color:var(--accent-gold);width:15px;height:15px;"></i> ${post.author} (${post.authorRole})</span>
          <span style="display:inline-flex;align-items:center;gap:6px;"><i data-lucide="calendar" style="color:var(--accent-gold);width:15px;height:15px;"></i> ${post.date}</span>
          <span style="display:inline-flex;align-items:center;gap:6px;"><i data-lucide="clock" style="color:var(--accent-gold);width:15px;height:15px;"></i> ${post.readTime}</span>
        </div>
      </div>

      <img src="${post.image}" alt="${post.title}" style="width:100%;max-height:480px;object-fit:cover;border-radius:var(--radius-md);margin-bottom:32px;box-shadow:var(--shadow-sm);">

      <div class="prose-card" style="margin-bottom:36px;">
        <p style="font-size:1.12rem;color:var(--text-primary);font-weight:500;">${post.excerpt}</p>
        ${post.content}
        <hr style="border:none;border-top:1px solid var(--border-light);margin:28px 0;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <strong style="font-size:0.88rem;">শেয়ার করুন:</strong>
            <a href="#share-fb" class="icon-btn" style="background:var(--bg-cream);color:var(--text-primary);" aria-label="Share on Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#share-tw" class="icon-btn" style="background:var(--bg-cream);color:var(--text-primary);" aria-label="Share on X">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
            </a>
            <a href="#share-li" class="icon-btn" style="background:var(--bg-cream);color:var(--text-primary);" aria-label="Share on LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
          <a href="blog.html" class="btn btn-outline btn-sm"><i data-lucide="arrow-left"></i> জার্নালে ফিরে যান</a>
        </div>
      </div>
    `;

    const relatedGrid = document.getElementById("relatedBlogsGrid");
    if (relatedGrid) {
      const others = D.blogs.filter((b) => b.id !== post.id).slice(0, 3);
      relatedGrid.innerHTML = others
        .map(
          (b) => `
        <article class="blog-card">
          <a href="blog-details.html?id=${b.id}" class="blog-card-img"><img src="${b.image}" alt="${b.title}" loading="lazy"></a>
          <div class="blog-card-body">
            <div class="blog-meta"><span class="blog-cat">${b.category}</span><span>${b.date}</span></div>
            <h3 class="blog-title"><a href="blog-details.html?id=${b.id}">${b.title}</a></h3>
            <a href="blog-details.html?id=${b.id}" class="btn-ghost">আরও পড়ুন <i data-lucide="arrow-right" style="width:16px;height:16px;"></i></a>
          </div>
        </article>
      `
        )
        .join("");
    }
  }
});
