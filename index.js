// 1. MULTI-LANGUAGE DICTIONARY
const i18n = {
  uz: {
    heroBadge: "✨ 1200+ Eksklyuziv 3D va Ultra HD Oboylar",
    heroTitle: "Ekraningiz uchun Mukammal 3D Oboylar",
    heroDesc: "Telefon (9:16) va Kompyuter (16:9) ekranlariga maxsus moslashtirilgan moshinalar, kosmos, tabiat, jonzotlar va mashhur brendlar kolleksiyasi.",
    phoneMode: "Telefon (9:16)",
    pcMode: "Kompyuter (16:9)",
    searchPlaceholder: "Oboy qidirish (masalan: BMW, Galaktika, Tog')...",
    catAll: "Barchasi",
    catCars: "Moshinalar",
    catSpace: "Kosmos",
    catNature: "Tabiat",
    catAnimals: "Jonzotlar",
    catBrands: "Brendlar",
    download: "Yuklab olish",
    loadMore: "Yana yuklash (+24)",
    totalLabel: "Ko‘rsatilmoqda",
    ofLabel: "jami",
    downloading: "Rasm yuklab olinmoqda...",
    downloaded: "Rasm muvaffaqiyatli saqlandi!",
    fallbackOpen: "Rasm yangi oynada ochildi — saqlab oling!",
    footerText: "Barcha qurilmalar uchun 3D va 4K oboylar platformasi."
  },
  ru: {
    heroBadge: "✨ 1200+ Эксклюзивных 3D и Ultra HD Обоев",
    heroTitle: "Идеальные 3D Обои для Вашего Экрана",
    heroDesc: "Коллекция обоев с машинами, космосом, природой, животными и брендами для телефона (9:16) и компьютера (16:9).",
    phoneMode: "Телефон (9:16)",
    pcMode: "Компьютер (16:9)",
    searchPlaceholder: "Поиск обоев (например: BMW, Космос, Горы)...",
    catAll: "Все",
    catCars: "Машины",
    catSpace: "Космос",
    catNature: "Природа",
    catAnimals: "Животные",
    catBrands: "Бренды",
    download: "Скачать",
    loadMore: "Загрузить ещё (+24)",
    totalLabel: "Показано",
    ofLabel: "из",
    downloading: "Скачивание обоев...",
    downloaded: "Обои успешно сохранены!",
    fallbackOpen: "Изображение открыто в новой вкладке — сохраните его!",
    footerText: "Платформа 3D и 4K обоев для всех устройств."
  },
  en: {
    heroBadge: "✨ 1200+ Exclusive 3D & Ultra HD Wallpapers",
    heroTitle: "Stunning 3D Wallpapers for Your Screen",
    heroDesc: "Curated cars, space, nature, wildlife, and luxury brand wallpapers tailored for Phone (9:16) and Desktop (16:9).",
    phoneMode: "Phone (9:16)",
    pcMode: "Desktop (16:9)",
    searchPlaceholder: "Search wallpapers (e.g. Supercar, Galaxy, Forest)...",
    catAll: "All",
    catCars: "Cars",
    catSpace: "Space",
    catNature: "Nature",
    catAnimals: "Animals",
    catBrands: "Brands",
    download: "Download",
    loadMore: "Load More (+24)",
    totalLabel: "Showing",
    ofLabel: "of",
    downloading: "Downloading wallpaper...",
    downloaded: "Wallpaper saved to your device!",
    fallbackOpen: "Opened in new tab — save image!",
    footerText: "3D & 4K Wallpaper platform for every screen."
  }
};

// 2. CURATED HIGH-QUALITY PHOTO SEEDS BY CATEGORY
const categorySeeds = {
  cars: [
    { id: "1503376780353-7e6692767b70", title: "Porsche 911 GT3" },
    { id: "1544636331-e26879cd4d9b", title: "Lamborghini Aventador" },
    { id: "1555215695-3004980ad54e", title: "BMW M4 Competition" },
    { id: "1618843479313-40f8afb4b4d8", title: "Mercedes AMG GT" },
    { id: "1583121274602-3e2820c69888", title: "Ferrari F8 Tributo" },
    { id: "1552519507-da3b142c6e3d", title: "Chevrolet Corvette" },
    { id: "1542362567-b07e54358753", title: "Audi R8 V10" },
    { id: "1603584173870-7f23fdae1b7a", title: "Nissan GT-R Nismo" }
  ],
  space: [
    { id: "1462331940025-496dfbfc7564", title: "Orion Nebula 3D" },
    { id: "1451187580459-43490279c0fa", title: "Earth Orbit Night" },
    { id: "1446776811953-b23d57bd21aa", title: "Astronaut Deep Space" },
    { id: "1419242902214-272b3f66ee7a", title: "Milky Way Core" },
    { id: "1534796636912-3b95b3ab5986", title: "Cosmic Purple Dust" },
    { id: "1614730321146-b6fa6a46bcb4", title: "Saturn Rings 4K" },
    { id: "1506318137071-a8e063b4bec0", title: "Andromeda Galaxy" },
    { id: "1464802686167-b939a6910659", title: "Supernova Glow" }
  ],
  nature: [
    { id: "1506744038136-46273834b3fb", title: "Yosemite Valley" },
    { id: "1470071459604-3b5ec3a7fe05", title: "Misty Alpine Forest" },
    { id: "1469474968028-56623f02e42e", title: "Golden Mountain Peak" },
    { id: "1507525428034-b723cf961d3e", title: "Tropical Ocean Wave" },
    { id: "1518837695005-2083093ee35b", title: "Emerald Waterfall" },
    { id: "1464822759023-fed622ff2c3b", title: "Dolomites Sunset" },
    { id: "1531366936337-7c912a4589a7", title: "Aurora Borealis" },
    { id: "1501785888041-af3ef285b470", title: "Crystal Lake Reflection" }
  ],
  animals: [
    { id: "1546182990-dffeafbe841d", title: "Majestic Lion 3D" },
    { id: "1474511320723-9a56873867b5", title: "Arctic Fox" },
    { id: "1564349683136-77e08dba1ef7", title: "Bengal Tiger" },
    { id: "1557050543-4d5f4e07ef46", title: "Wild Mustang" },
    { id: "1518709268805-4e9042af9f23", title: "Golden Eagle" },
    { id: "1535591273668-578e31182c4f", title: "Deep Blue Whale" },
    { id: "1437622368342-7a3d73a34c8f", title: "Sea Turtle Reef" },
    { id: "1551963831-b3b1ca40c98e", title: "Snow Leopard" }
  ],
  brands: [
    { id: "1517336714731-489689fd1ca8", title: "Apple Pro Minimal" },
    { id: "1542291026-7eec264c27ff", title: "Nike Air Studio" },
    { id: "1523275335684-37898b6baf30", title: "Luxury Watch 3D" },
    { id: "1600185365483-26d7a4cc7519", title: "Jordan Retro Edition" },
    { id: "1526170375885-4d8ecf77b99f", title: "Polaroid Iconic" },
    { id: "1505740420928-5e560c06d30e", title: "Studio Audio Dark" },
    { id: "1585386959984-a4155224a1ad", title: "Noir Perfume Glass" },
    { id: "1593642632823-8f785ba67e45", title: "Tech Workstation" }
  ]
};

// 3. GENERATE 1200+ WALLPAPER DATABASE (600 Phone 9:16 + 600 PC 16:9)
const wallpapers = [];
const categoriesList = ["cars", "space", "nature", "animals", "brands"];
const styleTags = ["3D Render", "4K AMOLED", "Ultra HD", "Neon Edition", "Dark Mode", "RTX Raytracing", "Pro Max", "Studio"];

let idCounter = 1;
["phone", "pc"].forEach((device) => {
  categoriesList.forEach((cat) => {
    const seeds = categorySeeds[cat];
    for (let i = 0; i < 120; i++) {
      const seed = seeds[i % seeds.length];
      const tag = styleTags[i % styleTags.length];
      const num = Math.floor(i / seeds.length) + 1;
      const width = device === "phone" ? 1080 : 2560;
      const height = device === "phone" ? 1920 : 1440;
      const thumbW = device === "phone" ? 540 : 800;
      const thumbH = device === "phone" ? 960 : 450;

      wallpapers.push({
        id: idCounter++,
        device,
        category: cat,
        title: `${seed.title} • ${tag} #${num}`,
        thumbUrl: `https://images.unsplash.com/photo-${seed.id}?auto=format&fit=crop&w=${thumbW}&h=${thumbH}&q=80`,
        fullUrl: `https://images.unsplash.com/photo-${seed.id}?auto=format&fit=crop&w=${width}&h=${height}&q=95`,
        resolution: device === "phone" ? "9:16 • 2K" : "16:9 • 4K"
      });
    }
  });
});

// 4. APPLICATION STATE
let currentLang = "uz";
let currentDevice = window.innerWidth < 768 ? "phone" : "pc";
let currentCategory = "all";
let searchQuery = "";
let visibleCount = 24;
let activeModalItem = null;

// DOM Elements
const gridEl = document.getElementById("wallpaperGrid");
const btnPhone = document.getElementById("btnPhone");
const btnPc = document.getElementById("btnPc");
const searchInput = document.getElementById("searchInput");
const categoryBar = document.getElementById("categoryBar");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const countText = document.getElementById("countText");
const formatHint = document.getElementById("formatHint");
const toastEl = document.getElementById("toast");

// Modal Elements
const previewModal = document.getElementById("previewModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalSub = document.getElementById("modalSub");
const modalDownloadBtn = document.getElementById("modalDownloadBtn");
const closeModal = document.getElementById("closeModal");

// 5. HELPER FUNCTIONS
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}

function getCategoryLabel(catKey) {
  const map = {
    cars: i18n[currentLang].catCars,
    space: i18n[currentLang].catSpace,
    nature: i18n[currentLang].catNature,
    animals: i18n[currentLang].catAnimals,
    brands: i18n[currentLang].catBrands
  };
  return map[catKey] || catKey;
}

// Direct Download with Fallback
async function downloadWallpaper(item) {
  showToast(i18n[currentLang].downloading);
  const safeName = `Fozilov-Walpaper-${item.device}-${item.id}.jpg`;

  try {
    const response = await fetch(item.fullUrl, { mode: "cors" });
    if (!response.ok) throw new Error("Network error");
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    showToast(i18n[currentLang].downloaded);
  } catch (err) {
    const fallbackLink = document.createElement("a");
    fallbackLink.href = item.fullUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.download = safeName;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
    showToast(i18n[currentLang].fallbackOpen);
  }
}

// 3D Tilt Interaction
function attach3DTilt(card) {
  const glare = card.querySelector(".card-glare");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9;
    const rotateY = ((x - centerX) / centerX) * 9;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    if (glare) {
      glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.22), transparent 65%)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  });
}

// 6. RENDER WALLPAPERS
function getFilteredWallpapers() {
  return wallpapers.filter((item) => {
    const matchDevice = item.device === currentDevice;
    const matchCat = currentCategory === "all" || item.category === currentCategory;
    const matchSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery) ||
      getCategoryLabel(item.category).toLowerCase().includes(searchQuery);
    return matchDevice && matchCat && matchSearch;
  });
}

function renderGrid(reset = true) {
  if (reset) {
    visibleCount = 24;
    gridEl.innerHTML = "";
  }

  gridEl.className = `wallpaper-grid mode-${currentDevice}`;
  btnPhone.classList.toggle("active", currentDevice === "phone");
  btnPc.classList.toggle("active", currentDevice === "pc");

  formatHint.textContent =
    currentDevice === "phone"
      ? "Format: 9:16 (1080×1920)"
      : "Format: 16:9 (2560×1440)";

  const filtered = getFilteredWallpapers();
  const sliceStart = reset ? 0 : gridEl.children.length;
  const itemsToRender = filtered.slice(sliceStart, visibleCount);

  itemsToRender.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "wall-card";
    card.style.animationDelay = `${(index % 12) * 0.04}s`;

    card.innerHTML = `
      <div class="card-glare"></div>
      <div class="img-wrap">
        <span class="badge-3d">3D</span>
        <span class="badge-res">${item.resolution}</span>
        <img src="${item.thumbUrl}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="card-footer">
        <div class="card-meta">
          <h3 class="card-title" title="${item.title}">${item.title}</h3>
          <span class="card-cat">${getCategoryLabel(item.category)}</span>
        </div>
        <button class="download-btn" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>${i18n[currentLang].download}</span>
        </button>
      </div>
    `;

    card.querySelector(".img-wrap").addEventListener("click", () => {
      activeModalItem = item;
      modalImg.src = item.fullUrl;
      modalTitle.textContent = item.title;
      modalSub.textContent = `${getCategoryLabel(item.category)} • ${item.resolution}`;
      previewModal.classList.add("open");
    });

    card.querySelector(".download-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      downloadWallpaper(item);
    });

    attach3DTilt(card);
    gridEl.appendChild(card);
  });

  const shown = Math.min(visibleCount, filtered.length);
  countText.textContent = `${i18n[currentLang].totalLabel}: ${shown} / ${filtered.length} (${i18n[currentLang].ofLabel} 1200+)`;
  loadMoreBtn.style.display = visibleCount >= filtered.length ? "none" : "inline-block";
}

// 7. LANGUAGE SWITCHER LOGIC
function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  searchInput.placeholder = i18n[lang].searchPlaceholder;
  renderGrid(true);
}

// 8. EVENT LISTENERS
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

btnPhone.addEventListener("click", () => {
  currentDevice = "phone";
  renderGrid(true);
});

btnPc.addEventListener("click", () => {
  currentDevice = "pc";
  renderGrid(true);
});

categoryBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.dataset.cat;
  renderGrid(true);
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderGrid(true);
});

loadMoreBtn.addEventListener("click", () => {
  visibleCount += 24;
  renderGrid(false);
});

closeModal.addEventListener("click", () => previewModal.classList.remove("open"));
previewModal.addEventListener("click", (e) => {
  if (e.target === previewModal) previewModal.classList.remove("open");
});

modalDownloadBtn.addEventListener("click", () => {
  if (activeModalItem) downloadWallpaper(activeModalItem);
});

// Initial Render
applyLanguage("uz");