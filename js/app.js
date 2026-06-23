/**
 * CORE JAVASCRIPT LANDING PAGE TRAVEL MVP
 * Mengambil data dari packages.js dan mengatur interaktivitas halaman
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inisialisasi Konfigurasi Kontak & Telepon
  initConfiguration();

  // 2. Render Komponen Dinamis
  renderHeroDropdown();
  renderTravelPackages();
  renderBenefits();
  renderTestimonials();
  renderGallery();

  // 3. Efek Interaktif & Event Listeners
  initScrollHeader();
  initLightbox();
});

/**
 * Mengisi seluruh informasi kontak di landing page berdasarkan travelConfig di packages.js
 */
function initConfiguration() {
  if (typeof travelConfig === "undefined") return;

  const phoneLink = `tel:${travelConfig.phoneNumber}`;
  const phoneText = travelConfig.phoneNumberFormatted || travelConfig.phoneNumber;

  // Update Telepon di Header
  const headerCallBtn = document.getElementById("header-call-btn");
  if (headerCallBtn) {
    headerCallBtn.setAttribute("href", phoneLink);
    const spanText = headerCallBtn.querySelector("span");
    if (spanText) spanText.textContent = phoneText;
  }

  // Update Telepon di Hero Card
  const heroPhoneLink = document.getElementById("hero-phone-link");
  if (heroPhoneLink) {
    heroPhoneLink.setAttribute("href", phoneLink);
    heroPhoneLink.textContent = phoneText;
  }

  // Update Telepon di Hero Utama
  const heroCallBtnMain = document.getElementById("hero-call-btn-main");
  if (heroCallBtnMain) {
    heroCallBtnMain.setAttribute("href", phoneLink);
  }

  // Update Telepon di Contact Section Info
  const contactPhoneLink = document.getElementById("contact-phone-link");
  if (contactPhoneLink) {
    contactPhoneLink.setAttribute("href", phoneLink);
    contactPhoneLink.textContent = phoneText;
  }

  // Update Alamat di Contact Info
  const contactAddress = document.getElementById("contact-address");
  if (contactAddress) {
    contactAddress.textContent = travelConfig.address;
  }

  // Update Jam Kerja di Contact Info
  const contactHours = document.getElementById("contact-hours");
  if (contactHours) {
    contactHours.textContent = travelConfig.workingHours;
  }

  // Update Telepon Besar di Contact CTA Card
  const bigPhoneNum = document.getElementById("big-phone-num");
  if (bigPhoneNum) {
    bigPhoneNum.setAttribute("href", phoneLink);
    bigPhoneNum.textContent = phoneText;
  }

  // Update CTA Utama Telepon di Contact Card
  const cardCallBtn = document.getElementById("card-call-btn");
  if (cardCallBtn) {
    cardCallBtn.setAttribute("href", phoneLink);
  }

  // Update Link Sosial Media
  const instaLinks = document.querySelectorAll(".social-instagram");
  instaLinks.forEach(el => el.setAttribute("href", travelConfig.socialMedia.instagram));

  const fbLinks = document.querySelectorAll(".social-facebook");
  fbLinks.forEach(el => el.setAttribute("href", travelConfig.socialMedia.facebook));

  const tiktokLinks = document.querySelectorAll(".social-tiktok");
  tiktokLinks.forEach(el => el.setAttribute("href", travelConfig.socialMedia.tiktok));
}

/**
 * Mengisi pilihan paket travel secara dinamis pada dropdown form di Hero
 */
function renderHeroDropdown() {
  const selectElement = document.getElementById("hero-package-select");
  if (!selectElement || typeof travelPackages === "undefined") return;

  // Clear existing options except placeholder
  selectElement.innerHTML = '<option value="" disabled selected>Pilih Paket Destinasi...</option>';

  travelPackages.forEach(pkg => {
    const option = document.createElement("option");
    option.value = pkg.title;
    option.textContent = `${pkg.title} (${pkg.duration})`;
    selectElement.appendChild(option);
  });

  // Handle Form Submission / Inquiry Call
  const heroForm = document.getElementById("hero-inquiry-form");
  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const selectedPkg = selectElement.value;
      if (!selectedPkg) {
        alert("Silakan pilih paket destinasi terlebih dahulu!");
        return;
      }
      
      // Mengarahkan ke click-to-call langsung
      window.location.href = `tel:${travelConfig.phoneNumber}`;
    });
  }
}

/**
 * Me-render daftar paket travel dari js/packages.js ke HTML
 */
function renderTravelPackages() {
  const container = document.getElementById("packages-container");
  if (!container || typeof travelPackages === "undefined") return;

  container.innerHTML = ""; // Bersihkan kontainer

  travelPackages.forEach(pkg => {
    // Generate features list HTML
    const featuresHTML = pkg.features.map(feat => `
      <li class="package-feat-li">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
        ${feat}
      </li>
    `).join("");

    // Setup badges
    let badgeHTML = "";
    if (pkg.badge) {
      badgeHTML += `<span class="package-badge-tag ${pkg.badge === "Terpopuler" ? "accent" : ""}">${pkg.badge}</span>`;
    }
    if (pkg.discountBadge) {
      badgeHTML += `<span class="package-discount-badge">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 12px; height: 12px; stroke-width: 3px;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
        ${pkg.discountBadge}
      </span>`;
    }

    const cardHTML = `
      <article class="package-card">
        <div class="package-img-wrapper">
          <img src="${pkg.image}" alt="${pkg.title}" class="package-img" loading="lazy" />
          <div class="package-overlay"></div>
          <div class="package-badges-left">
            ${badgeHTML}
          </div>
          <div class="package-duration-badge">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ${pkg.duration}
          </div>
        </div>
        <div class="package-body">
          <h3 class="package-title">${pkg.title}</h3>
          <p class="package-tagline">${pkg.tagline}</p>
          
          <h4 class="package-feats-title">Fasilitas Termasuk:</h4>
          <ul class="package-feats">
            ${featuresHTML}
          </ul>
          
          <div class="package-footer">
            <div class="package-price-box">
              <span class="package-price-label">Mulai Dari</span>
              ${pkg.originalPrice ? `<span class="package-old-price">${pkg.originalPrice}</span>` : ""}
              <div class="package-price">${pkg.price}<span>/pax</span></div>
            </div>
            <a href="tel:${travelConfig.phoneNumber}" class="btn btn-primary package-btn btn-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.18-4.156-6.98-6.979l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Pesan Sekarang
            </a>
          </div>
        </div>
      </article>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

/**
 * Me-render keunggulan layanan travel
 */
function renderBenefits() {
  const container = document.getElementById("benefits-container");
  if (!container) return;

  const benefits = [
    {
      title: "Driver & Guide Profesional",
      desc: "Didampingi oleh crew berlisensi resmi, ramah, komunikatif, dan jago fotografi handphone/kamera.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>`
    },
    {
      title: "Armada Prima & Terbaru",
      desc: "Semua unit kendaraan darat dan laut dalam kondisi prima, selalu dibersihkan, dan dirawat secara rutin.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.312-5.021a3.375 3.375 0 00-3.314-3.17H6.75m11.25 9.25V14.25m0 0l-.75-7.5M12 7.5v6.75m-6.75-6.75H18" />
      </svg>`
    },
    {
      title: "Jadwal Fleksibel (Private)",
      desc: "Khusus paket privat, atur jadwal liburan Anda dengan leluasa tanpa terikat grup lain yang mengganggu kenyamanan.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
      </svg>`
    },
    {
      title: "Harga Jujur & Transparan",
      desc: "Tidak ada biaya tersembunyi (hidden fees). Semua yang tertulis di kesepakatan awal dijamin 100% terlaksana.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110.5 21a3.745 3.745 0 01-3.068-1.593 3.746 3.746 0 01-3.296-1.043 3.746 3.746 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0113.5 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>`
    },
    {
      title: "Pemesanan Instan & Cepat",
      desc: "Proses reservasi mudah, tanpa formulir berbelit-belit. Cukup hubungi admin telepon langsung, deal, dan siap berangkat.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>`
    },
    {
      title: "Jaminan Asuransi & Keamanan",
      desc: "Keselamatan Anda prioritas kami. Seluruh perjalanan dilindungi asuransi perjalanan terpercaya untuk ketenangan pikiran.",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>`
    }
  ];

  container.innerHTML = "";

  benefits.forEach(benefit => {
    const cardHTML = `
      <div class="benefit-card">
        <div class="benefit-icon-box">
          ${benefit.icon}
        </div>
        <h3>${benefit.title}</h3>
        <p>${benefit.desc}</p>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

/**
 * Me-render testimonial customer dari js/packages.js
 */
function renderTestimonials() {
  const container = document.getElementById("testimonials-container");
  if (!container || typeof testimonialItems === "undefined") return;

  container.innerHTML = "";

  testimonialItems.forEach(testi => {
    // Generate star SVG HTML
    let starsHTML = "";
    for (let i = 0; i < testi.rating; i++) {
      starsHTML += `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" d="M10.788 2.903a.75.75 0 011.424 0l2.082 5.007 5.404.433a.75.75 0 01.428 1.324l-4.008 3.553 1.185 5.289a.75.75 0 01-1.127.818L12 18.254l-4.887 2.806a.75.75 0 01-1.127-.818l1.185-5.289-4.008-3.553a.75.75 0 01.428-1.324l5.404-.433 2.082-5.007z" clip-rule="evenodd" />
        </svg>
      `;
    }

    const cardHTML = `
      <div class="testimonial-card">
        <div class="testimonial-quote-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fill-rule="evenodd" d="M4.804 21.644A6.707 6.707 0 006 21.75a6.75 6.75 0 006.75-6.75V11.25c0-1.242-1.008-2.25-2.25-2.25h-3.75V6.75a2.25 2.25 0 012.25-2.25h.75a.75.75 0 000-1.5h-.75a3.75 3.75 0 00-3.75 3.75v5.25a3.75 3.75 0 003.75 3.75h.75a2.25 2.25 0 01-2.25 2.25H4.5a.75.75 0 00-.45 1.35.75.75 0 00.754.044zm9.75 0A6.707 6.707 0 0015.75 21.75a6.75 6.75 0 006.75-6.75V11.25c0-1.242-1.008-2.25-2.25-2.25h-3.75V6.75a2.25 2.25 0 012.25-2.25h.75a.75.75 0 000-1.5h-.75a3.75 3.75 0 00-3.75 3.75v5.25a3.75 3.75 0 003.75 3.75h.75a2.25 2.25 0 01-2.25 2.25H14.25a.75.75 0 00-.45 1.35.75.75 0 00.754.044z" clip-rule="evenodd" />
          </svg>
        </div>
        <div class="testimonial-stars">
          ${starsHTML}
        </div>
        <p class="testimonial-text">"${testi.comment}"</p>
        <div class="testimonial-author">
          <img src="${testi.avatar}" alt="${testi.name}" class="testimonial-avatar" loading="lazy" />
          <div class="testimonial-meta">
            <h4>${testi.name}</h4>
            <span>${testi.location}</span>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

/**
 * Me-render galeri foto dari js/packages.js
 */
function renderGallery() {
  const container = document.getElementById("gallery-container");
  if (!container || typeof galleryItems === "undefined") return;

  container.innerHTML = "";

  galleryItems.forEach(item => {
    const cardHTML = `
      <div class="gallery-card" data-src="${item.image}" data-title="${item.title}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="gallery-hover-overlay">
          <span class="gallery-cat">${item.category}</span>
          <h4 class="gallery-title">${item.title}</h4>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

/**
 * Mengubah style header saat di-scroll ke bawah
 */
function initScrollHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/**
 * Fungsionalitas Lightbox untuk Gallery foto
 */
function initLightbox() {
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) return;

  galleryCards.forEach(card => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-src");
      const title = card.getAttribute("data-title");

      lightboxImg.setAttribute("src", src);
      lightboxCaption.textContent = title;
      lightbox.style.display = "flex";
      document.body.style.overflow = "hidden"; // Disable scroll
    });
  });

  // Tutup lightbox
  const closeLightbox = () => {
    lightbox.style.display = "none";
    document.body.style.overflow = ""; // Enable scroll
    lightboxImg.setAttribute("src", ""); // Clear src
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Tutup dengan ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.style.display === "flex") {
      closeLightbox();
    }
  });
}
