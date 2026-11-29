/**
 * ====================================================================
 * BLUE PASTEL CARRD JAVASCRIPT CONTROLLER
 * Splashscreen, Compact App Grid, Bottom Sheet Modal, Sticky UX
 * ====================================================================
 */

let activeTab = 'pricelist';
let activeCategory = 'all';
let searchQuery = '';
let viewMode = 'grid'; // 'grid' (default anti-scroll) or 'list'
let currentModalAppId = null;
let currentModalVariantIdx = -1; // -1 = all

document.addEventListener('DOMContentLoaded', () => {
  initSplashScreen();
  initStoreDetails();
  initTabs();
  renderCategoryPills();
  renderPricelist();
  renderContactTab();
  renderProofTab();
  setupSearchListener();
  setupScrollListener();
  setupKeyboardListener();

  // Cek hash URL awal (#pricelist, #contact, #proof)
  const hash = window.location.hash.replace('#', '');
  if (['pricelist', 'contact', 'proof'].includes(hash)) {
    switchTab(hash, false);
  }
});

/**
 * Splashscreen Controller
 */
function initSplashScreen() {
  const splash = document.getElementById('splashScreen');
  if (!splash) return;

  setTimeout(() => {
    dismissSplashScreen();
  }, 1350);
}

function dismissSplashScreen() {
  const splash = document.getElementById('splashScreen');
  if (!splash || splash.classList.contains('hide')) return;
  splash.classList.add('hide');
}

/**
 * Inisialisasi Info Toko
 */
function initStoreDetails() {
  document.querySelectorAll('.store-name-text').forEach(el => el.textContent = STORE_CONFIG.storeName);
  document.querySelectorAll('.store-handle-text').forEach(el => el.textContent = STORE_CONFIG.storeHandle);
  document.querySelectorAll('.store-bio-text').forEach(el => el.textContent = STORE_CONFIG.storeBio);
  document.querySelectorAll('.working-hours-text').forEach(el => el.textContent = STORE_CONFIG.workingHours);
}

/**
 * Navigasi 3 Tab Utama
 */
function initTabs() {
  const tabBtns = document.querySelectorAll('.carrd-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      switchTab(target, true);
    });
  });
}

function switchTab(tabId, shouldScroll = true) {
  activeTab = tabId;

  document.querySelectorAll('.carrd-tab-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
  });

  document.querySelectorAll('.carrd-tab-pane').forEach(p => {
    p.classList.toggle('active', p.id === `tab-${tabId}`);
  });

  history.replaceState(null, null, `#${tabId}`);
  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Render Pill Kategori di Pricelist (dengan jumlah aplikasi per kategori)
 */
function renderCategoryPills() {
  const container = document.getElementById('categoryPills');
  if (!container) return;

  container.innerHTML = PRICELIST_CATEGORIES.map(cat => {
    const count = cat.id === 'all'
      ? PRICELIST.length
      : PRICELIST.filter(app => app.category === cat.id).length;

    return `
      <button class="carrd-pill-btn ${cat.id === activeCategory ? 'active' : ''}" data-category="${cat.id}">
        <i class="${cat.icon}"></i>
        <span>${cat.name}</span>
        <span class="pill-count">${count}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.carrd-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.carrd-pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      renderPricelist();
    });
  });
}

/**
 * Setup Live Search & Clear Button
 */
function setupSearchListener() {
  const input = document.getElementById('carrdSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (!input) return;

  input.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', searchQuery.length === 0);
    }
    renderPricelist();
  });
}

function clearSearchInput() {
  const input = document.getElementById('carrdSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchQuery = '';
  if (input) {
    input.value = '';
    input.focus();
  }
  if (clearBtn) clearBtn.classList.add('hidden');
  renderPricelist();
}

/**
 * Toggle View Mode (Grid Kompak vs List Kompak)
 */
function toggleViewMode() {
  viewMode = viewMode === 'grid' ? 'list' : 'grid';
  const btn = document.getElementById('viewModeToggle');
  if (btn) {
    btn.classList.toggle('list-active', viewMode === 'list');
    btn.innerHTML = viewMode === 'grid'
      ? '<i class="fa-solid fa-list-ul"></i>'
      : '<i class="fa-solid fa-grip"></i>';
    btn.title = viewMode === 'grid' ? 'Ubah ke tampilan List' : 'Ubah ke tampilan Grid';
  }
  renderPricelist();
}

/**
 * Render Pricelist (Compact App Grid / List + Bottom Sheet Detail)
 */
function renderPricelist() {
  const container = document.getElementById('pricelistContent');
  if (!container) return;

  const filtered = PRICELIST.filter(app => {
    const matchCat = (activeCategory === 'all') || (app.category === activeCategory);
    const matchSearch = app.name.toLowerCase().includes(searchQuery) ||
                        app.notes.some(n => n.toLowerCase().includes(searchQuery)) ||
                        app.variants.some(v => v.type.toLowerCase().includes(searchQuery));
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 bg-blue-50/60 rounded-2xl border border-blue-100">
        <i class="fa-solid fa-magnifying-glass text-2xl text-blue-300 mb-2"></i>
        <p class="font-bold text-sm text-[#0F2744]">Aplikasi tidak ditemukan</p>
        <p class="text-xs text-[#587696] mt-1">Coba cari dengan nama lain atau tanyakan ke admin.</p>
        <button onclick="resetPricelistFilter()" class="btn-direct-order mt-3">
          Reset Filter
        </button>
      </div>
    `;
    return;
  }

  const categoriesPresent = PRICELIST_CATEGORIES.filter(c => c.id !== 'all');
  let html = '';

  categoriesPresent.forEach(cat => {
    const itemsInCat = filtered.filter(item => item.category === cat.id);
    if (itemsInCat.length === 0) return;

    html += `
      <div class="carrd-category-divider">
        <i class="${cat.icon} text-[#2563EB]"></i>
        <span>${cat.name}</span>
        <span class="cat-count-badge">${itemsInCat.length}</span>
      </div>
    `;

    if (viewMode === 'grid') {
      html += `<div class="carrd-app-grid">`;
      itemsInCat.forEach((app, idx) => {
        const delay = Math.min(idx * 25, 250);
        html += `
          <button
            type="button"
            class="carrd-app-tile"
            style="animation-delay: ${delay}ms"
            onclick="openAppModal('${app.id}')"
            aria-label="Lihat harga ${app.name}"
          >
            <div class="carrd-tile-logo-wrap">
              <img
                src="${app.logo}"
                alt="${app.name}"
                class="carrd-tile-logo"
                loading="lazy"
              />
            </div>
            <div class="carrd-tile-name">${app.name}</div>
            <span class="carrd-tile-price">Mulai ${app.startingPrice}</span>
          </button>
        `;
      });
      html += `</div>`;
    } else {
      html += `<div class="carrd-compact-list">`;
      itemsInCat.forEach((app, idx) => {
        const delay = Math.min(idx * 20, 220);
        const variantCount = app.variants.length;
        html += `
          <div
            class="carrd-list-row"
            style="animation-delay: ${delay}ms"
            onclick="openAppModal('${app.id}')"
          >
            <img
              src="${app.logo}"
              alt="${app.name}"
              class="carrd-list-logo"
              loading="lazy"
            />
            <div class="min-w-0 flex-1">
              <div class="carrd-list-name truncate">${app.name}</div>
              <div class="carrd-list-meta">${variantCount} tipe paket • tap untuk detail</div>
            </div>
            <span class="carrd-badge-price">Mulai ${app.startingPrice}</span>
            <i class="fa-solid fa-chevron-right text-[11px] text-[#60A5FA]"></i>
          </div>
        `;
      });
      html += `</div>`;
    }
  });

  html += `
    <div class="text-center text-xs text-[#587696] py-3.5 bg-blue-50/80 rounded-xl border border-blue-100 mt-4">
      Tidak menemukan aplikasi yang dicari?<br />
      <a href="${STORE_CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1 mt-1">
        <span>Request APK ke Admin WhatsApp</span>
        <i class="fa-brands fa-whatsapp text-[#16A34A]"></i>
      </a>
    </div>
  `;

  container.innerHTML = html;
}

/**
 * Bottom Sheet Modal: Detail Harga & Catatan Aplikasi
 */
function openAppModal(appId) {
  const app = PRICELIST.find(item => item.id === appId);
  if (!app) return;

  currentModalAppId = appId;
  currentModalVariantIdx = -1;

  renderAppModalContent(app);

  const modal = document.getElementById('appDetailModal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function selectModalVariant(variantIdx) {
  currentModalVariantIdx = variantIdx;
  const app = PRICELIST.find(item => item.id === currentModalAppId);
  if (app) renderAppModalContent(app);
}

function renderAppModalContent(app) {
  const body = document.getElementById('appDetailBody');
  if (!body) return;

  const catInfo = PRICELIST_CATEGORIES.find(c => c.id === app.category);
  const hasMultipleVariants = app.variants.length > 1;
  const visibleVariants = currentModalVariantIdx === -1
    ? app.variants
    : [app.variants[currentModalVariantIdx]].filter(Boolean);

  body.innerHTML = `
    <!-- Header Aplikasi -->
    <div class="sheet-header">
      <img src="${app.logo}" alt="${app.name}" class="sheet-app-logo" />
      <div class="min-w-0">
        <div class="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
          <i class="${catInfo ? catInfo.icon : 'fa-solid fa-cube'} mr-1"></i>${catInfo ? catInfo.name : app.category}
        </div>
        <h2 class="font-extrabold text-base text-[#0F2744] leading-tight truncate">${app.name}</h2>
        <span class="inline-block mt-1 text-[11px] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded-full">
          Mulai ${app.startingPrice}
        </span>
      </div>
      <button class="sheet-close-btn" onclick="closeAppModal()" aria-label="Tutup">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    ${hasMultipleVariants ? `
      <div class="sheet-variant-tabs">
        <button class="sheet-variant-tab ${currentModalVariantIdx === -1 ? 'active' : ''}" onclick="selectModalVariant(-1)">
          Semua (${app.variants.length})
        </button>
        ${app.variants.map((v, vIdx) => `
          <button class="sheet-variant-tab ${currentModalVariantIdx === vIdx ? 'active' : ''}" onclick="selectModalVariant(${vIdx})">
            ${v.type}
          </button>
        `).join('')}
      </div>
    ` : ''}

    <!-- Daftar Paket & Harga -->
    <div class="mt-1">
      ${visibleVariants.map(variant => `
        <div class="carrd-variant-block">
          <div class="carrd-variant-label">
            <i class="fa-solid fa-tag text-[10px]"></i>
            <span>${variant.type}</span>
          </div>
          <div>
            ${variant.items.map(item => `
              <div class="carrd-price-row">
                <span class="carrd-row-duration">${item.duration}</span>
                <span class="carrd-row-price">${item.price}</span>
                <a
                  href="${STORE_CONFIG.whatsappLink}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-direct-order"
                  title="Order ${app.name} ${variant.type} ${item.duration}">
                  <span>Order</span>
                  <i class="fa-brands fa-whatsapp"></i>
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Catatan Produk -->
    ${app.notes && app.notes.length > 0 ? `
      <div class="carrd-app-notes">
        <div class="font-bold text-[#1D4ED8] mb-1 flex items-center gap-1.5">
          <i class="fa-solid fa-circle-info"></i>
          <span>Catatan Produk</span>
        </div>
        ${app.notes.map(n => `<div>• ${n}</div>`).join('')}
      </div>
    ` : ''}
  `;
}

function closeAppModal() {
  const modal = document.getElementById('appDetailModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

function resetPricelistFilter() {
  activeCategory = 'all';
  searchQuery = '';
  const searchInput = document.getElementById('carrdSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');
  renderCategoryPills();
  renderPricelist();
}

/**
 * Render Tab Contact (Kontak, SnK, Rekening)
 */
function renderContactTab() {
  const container = document.getElementById('contactContent');
  if (!container) return;

  container.innerHTML = `
    <!-- Tombol Kontak Resmi (WhatsApp & Twitter Saja) -->
    <div class="mb-4 space-y-2">
      <a href="${STORE_CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" class="carrd-contact-btn bg-[#25D366] text-white">
        <span class="flex items-center gap-2">
          <i class="fa-brands fa-whatsapp text-lg"></i>
          <span>WhatsApp Admin</span>
        </span>
        <i class="fa-solid fa-arrow-right text-xs"></i>
      </a>

      <a href="${STORE_CONFIG.twitterLink}" target="_blank" rel="noopener noreferrer" class="carrd-contact-btn bg-[#0F172A] text-white hover:bg-[#1E293B]">
        <span class="flex items-center gap-2">
          <i class="fa-brands fa-x-twitter text-lg"></i>
          <span>Twitter / X ${STORE_CONFIG.twitterHandle}</span>
        </span>
        <i class="fa-solid fa-arrow-right text-xs"></i>
      </a>
    </div>

    <!-- Syarat & Ketentuan (SnK) -->
    <div class="carrd-snk-card">
      <div class="carrd-snk-header">
        <i class="fa-solid fa-file-shield text-[#2563EB]"></i>
        <span>Syarat dan Ketentuan (SnK)</span>
      </div>
      <div class="space-y-1.5 text-xs text-[#33557A]">
        ${STORE_CONFIG.rules.map(rule => `
          <div class="flex items-start gap-2">
            <span class="text-[#3B82F6] font-bold">•</span>
            <span>${rule}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Pembayaran QRIS Resmi -->
    <div class="bg-[#FFFFFF] border border-[#BFDBFE] rounded-2xl p-4 mb-2 text-center shadow-sm">
      <div class="font-bold text-xs text-[#0F2744] mb-1 flex items-center justify-center gap-1.5">
        <i class="fa-solid fa-qrcode text-[#2563EB]"></i>
        <span>QRIS Pembayaran Resmi</span>
      </div>
      <p class="text-[11px] text-[#587696] mb-3">
        Bisa scan via semua E-Wallet & Mobile Banking
      </p>

      <!-- Poster QRIS Gambar Asli dari User -->
      <div class="cursor-pointer max-w-[260px] mx-auto rounded-2xl overflow-hidden shadow-sm border-2 border-blue-100 hover:border-[#60A5FA] transition-all hover:scale-[1.02]" onclick="openLightboxModal('${STORE_CONFIG.qrisImage}', 'QRIS Pembayaran allyouneed')">
        <img
          src="${STORE_CONFIG.qrisImage}"
          alt="QRIS allyouneed"
          class="w-full h-auto object-contain block"
        />
      </div>

      <div class="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button onclick="openLightboxModal('${STORE_CONFIG.qrisImage}', 'QRIS Pembayaran allyouneed')" class="btn-copy-rek text-[11px] py-1.5 px-3">
          <i class="fa-solid fa-expand mr-1"></i> Perbesar QRIS
        </button>
        <a href="${STORE_CONFIG.whatsappLink}" target="_blank" rel="noopener noreferrer" class="btn-direct-order text-[11px] py-1.5 px-3">
          <i class="fa-brands fa-whatsapp mr-1"></i> Kirim Bukti Transfer
        </a>
      </div>

      <div class="text-[10px] text-[#587696] mt-3 italic">
        *Jangan lupa kirim bukti transfer ke WhatsApp admin ya!
      </div>
    </div>
  `;
}

let activeProofFilter = 'all';

/**
 * Render Tab Proof (Bukti Transaksi dengan Filter & Grid Kompak)
 */
function renderProofTab() {
  const container = document.getElementById('proofContent');
  if (!container) return;

  const proofFilters = [
    { id: 'all', label: `Semua (${PROOF_ITEMS.length})` },
    { id: 'netflix', label: 'Netflix' },
    { id: 'turnitin', label: 'Turnitin' },
    { id: 'capcut', label: 'CapCut' },
    { id: 'other', label: 'Lainnya' }
  ];

  const filteredProofs = PROOF_ITEMS.filter(item => {
    const t = item.title.toLowerCase();
    if (activeProofFilter === 'all') return true;
    if (activeProofFilter === 'netflix') return t.includes('netflix');
    if (activeProofFilter === 'turnitin') return t.includes('turnitin');
    if (activeProofFilter === 'capcut') return t.includes('capcut');
    return !t.includes('netflix') && !t.includes('turnitin') && !t.includes('capcut');
  });

  container.innerHTML = `
    <div class="text-center mb-2.5">
      <h3 class="font-bold text-xs text-[#0F2744]">Bukti Transaksi (${PROOF_ITEMS.length})</h3>
      <p class="text-[10px] text-[#587696] mt-0.5">Klik foto untuk melihat ukuran penuh</p>
    </div>

    <!-- Filter Pill Proof -->
    <div class="carrd-filter-pills justify-start sm:justify-center mb-3">
      ${proofFilters.map(f => `
        <button class="carrd-pill-btn ${activeProofFilter === f.id ? 'active' : ''}" onclick="setProofFilter('${f.id}')">
          <span>${f.label}</span>
        </button>
      `).join('')}
    </div>

    <!-- Grid Thumbnail Kompak 3 Kolom -->
    <div class="carrd-proof-grid">
      ${filteredProofs.map((item) => `
        <div class="carrd-proof-card group" onclick="openLightboxModal('${item.image}', '${item.title} • ${item.time}')">
          <div class="carrd-proof-thumb">
            <img
              src="${item.image}"
              alt="${item.title}"
              class="carrd-proof-img"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-[#0F2744]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs">
              <i class="fa-solid fa-magnifying-glass-plus"></i>
            </div>
          </div>
          <div class="carrd-proof-meta">
            <div class="carrd-proof-title" title="${item.title}">${item.title}</div>
            <div class="carrd-proof-time">${item.time}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="text-center p-3 bg-blue-50/80 rounded-xl border border-blue-100 text-xs text-[#587696]">
      Ingin melihat update & testimoni lainnya?<br />
      <a href="${STORE_CONFIG.twitterLink}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1 mt-1">
        <i class="fa-brands fa-x-twitter"></i>
        <span>Kunjungi Twitter / X ${STORE_CONFIG.twitterHandle}</span>
        <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
      </a>
    </div>
  `;
}

function setProofFilter(filterId) {
  activeProofFilter = filterId;
  renderProofTab();
}

/**
 * Floating Back To Top & Scroll Listener
 */
function setupScrollListener() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 240);
  }, { passive: true });
}

function scrollToTopSmooth() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupKeyboardListener() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAppModal();
      closeLightboxModal();
      dismissSplashScreen();
    }
  });
}

/**
 * Salin Rekening & Tampilkan Toast
 */
function copyAccount(account, name) {
  navigator.clipboard.writeText(account).then(() => {
    showToast(`Nomor ${name} (${account}) berhasil disalin!`);
  }).catch(() => {
    const el = document.createElement('textarea');
    el.value = account;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(`Nomor ${name} berhasil disalin!`);
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;

  toastText.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

/**
 * Lightbox Modal Preview
 */
function openLightboxModal(src, caption) {
  const modal = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!modal || !img) return;

  img.src = src;
  if (cap) cap.textContent = caption;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightboxModal() {
  const modal = document.getElementById('lightboxModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}
