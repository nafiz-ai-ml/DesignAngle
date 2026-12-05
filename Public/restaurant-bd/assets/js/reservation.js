/* ==========================================================================
   EMBER & SAGE — Table Reservation Form & Validation (localStorage Demo)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservationForm");
  const dateInput = document.getElementById("resDate");
  const resultBox = document.getElementById("reservationConfirmation");
  const zonesGrid = document.getElementById("seatingZonesGrid");
  const seatingInput = document.getElementById("resSeating");
  if (!form) return;

  if (zonesGrid && seatingInput && window.RESTAURANT_DATA?.seatingZones) {
    const zones = window.RESTAURANT_DATA.seatingZones;
    zonesGrid.innerHTML = zones
      .map(
        (z, idx) => `
      <button type="button" class="zone-card ${idx === 0 ? "active" : ""}" data-zone="${z.id}">
        <div class="zone-card-img">
          <img src="${z.image}" alt="${z.title}" loading="lazy">
          <span class="zone-card-check"><i data-lucide="check" style="width:14px;height:14px;"></i></span>
        </div>
        <div class="zone-card-body">
          <div class="zone-card-cap">${z.capacity}</div>
          <div class="zone-card-title">${z.title}</div>
          <div class="zone-card-desc">${z.ambiance}</div>
        </div>
      </button>
    `
      )
      .join("");

    zonesGrid.querySelectorAll(".zone-card").forEach((card) => {
      card.addEventListener("click", () => {
        zonesGrid.querySelectorAll(".zone-card").forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        seatingInput.value = card.dataset.zone;
      });
    });
    window.refreshIcons?.();
  }

  const todayStr = new Date().toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = todayStr;
    dateInput.value = todayStr;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll("[required]").forEach((input) => {
      const group = input.closest(".form-group");
      const val = input.value.trim();
      let fieldValid = Boolean(val);

      if (input.type === "email" && val) {
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      if (input.id === "resDate" && val) {
        fieldValid = val >= todayStr;
      }

      if (!fieldValid) {
        group?.classList.add("has-error");
        valid = false;
      } else {
        group?.classList.remove("has-error");
      }
    });

    if (!valid) {
      window.showToast("অনুগ্রহ করে চিহ্নিত তথ্যগুলো সঠিকভাবে পূরণ করুন।", "error");
      return;
    }

    const reservation = {
      ref: "RES-" + Math.floor(10000 + Math.random() * 90000),
      name: document.getElementById("resName").value.trim(),
      email: document.getElementById("resEmail").value.trim(),
      phone: document.getElementById("resPhone").value.trim(),
      date: document.getElementById("resDate").value,
      time: document.getElementById("resTime").value,
      guests: document.getElementById("resGuests").value,
      seating: document.getElementById("resSeating").value,
      notes: document.getElementById("resNotes").value.trim(),
      createdAt: new Date().toISOString()
    };

    const saved = JSON.parse(localStorage.getItem("ember_sage_reservations_v1") || "[]");
    saved.unshift(reservation);
    localStorage.setItem("ember_sage_reservations_v1", JSON.stringify(saved));

    form.style.display = "none";
    resultBox.style.display = "block";
    resultBox.innerHTML = `
      <div style="text-align:center;padding:12px 0;">
        <div style="width:64px;height:64px;margin:0 auto 16px;border-radius:50%;background:rgba(46,111,64,0.12);color:var(--success);display:flex;align-items:center;justify-content:center;">
          <i data-lucide="calendar-check" style="width:28px;height:28px;"></i>
        </div>
        <span class="section-eyebrow center">রিজার্ভেশন অনুরোধ সংরক্ষিত</span>
        <h3 style="font-size:2rem;margin-bottom:10px;">আপনাকে স্বাগত জানাতে আমরা উন্মুখ, ${reservation.name}</h3>
        <p style="color:var(--text-secondary);margin-bottom:24px;">
          আপনার রেফারেন্স নম্বর <strong>${reservation.ref}</strong> সংরক্ষণ করা হয়েছে। আমাদের হোস্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।
        </p>
        <div style="background:var(--bg-cream);padding:20px;border-radius:var(--radius-sm);text-align:left;max-width:460px;margin:0 auto 24px;display:grid;gap:8px;font-size:0.92rem;">
          <div><strong>তারিখ:</strong> ${reservation.date}</div>
          <div><strong>সময়:</strong> ${reservation.time}</div>
          <div><strong>অতিথি সংখ্যা:</strong> ${reservation.guests} জন</div>
          <div><strong>সিটিং জোন:</strong> ${reservation.seating}</div>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" onclick="window.openTrackerDrawer && window.openTrackerDrawer()">
            <i data-lucide="clipboard-list"></i> আমার বুকিং দেখুন
          </button>
          <button type="button" class="btn btn-outline" id="newReservationBtn">নতুন বুকিং করুন</button>
        </div>
      </div>
    `;

    window.refreshIcons?.();
    document.getElementById("newReservationBtn")?.addEventListener("click", () => {
      form.reset();
      if (dateInput) dateInput.value = todayStr;
      resultBox.style.display = "none";
      form.style.display = "block";
    });

    window.showToast("আপনার টেবিল বুকিং অনুরোধ সফলভাবে সংরক্ষিত হয়েছে!", "success");
  });
});
