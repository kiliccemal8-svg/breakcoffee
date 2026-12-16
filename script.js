// Break Coffee Menü Verileri (Demo)
const menuItems = [
  {
    name: "Break Fıstık Kova Waffle",
    category: "waffle",
    price: "199 ₺",
    description: "Çıtır waffle küpleri, sütlü & beyaz çikolata, bol Antep fıstığı, taze muz ve çilek.",
    badges: [
      { label: "İmza Ürün", type: "signature" },
      { label: "+1 Çay / Limonata İkram", type: "gift" }
    ]
  },
  {
    name: "Klasik Dolu Kova Waffle",
    category: "waffle",
    price: "199 ₺",
    description: "Yarım kiloya yakın dolu dolu kova waffle; çikolata şöleni, mevsim meyveleri ve fındık.",
    badges: [
      { label: "Çok Satan", type: "signature" },
      { label: "+1 İçecek Bedava", type: "gift" }
    ]
  },
  {
    name: "Pembe Çikolatalı Kova Waffle",
    category: "waffle",
    price: "199 ₺",
    description: "Meyveli pembe çikolata sosu, Antep fıstığı, renkli drajeler ve sıcak waffle parçaları.",
    badges: [
      { label: "+1 Çay / Limonata İkram", type: "gift" }
    ]
  },
  {
    name: "Filtre Kahve",
    category: "hot-coffee",
    price: "95 ₺",
    description: "Günlük taze çekilmiş, dengeli asidite ve yumuşak içimli sıcak filtre kahve.",
    badges: [{ label: "Waffle Yanı +50 ₺", type: "signature" }]
  },
  {
    name: "Americano",
    category: "hot-coffee",
    price: "105 ₺",
    description: "Double shot espresso ve sıcak su ile hazırlanan yoğun aromalı klasik.",
    badges: [{ label: "Waffle Yanı +50 ₺", type: "signature" }]
  },
  {
    name: "Caffe Latte",
    category: "hot-coffee",
    price: "125 ₺",
    description: "İpeksi süt kreması ve zengin espresso uyumuyla günün her saatine yakışan lezzet.",
    badges: [{ label: "Waffle Yanı +75 ₺", type: "signature" }]
  },
  {
    name: "Cappuccino",
    category: "hot-coffee",
    price: "125 ₺",
    description: "Yoğun espresso, sıcak süt ve bol kadifemsi süt köpüğü.",
    badges: [{ label: "Waffle Yanı +75 ₺", type: "signature" }]
  },
  {
    name: "Ev Yapımı Limonata",
    category: "cold",
    price: "85 ₺",
    description: "Taze sıkılmış limon ve nane ferahlığıyla serinleten doğal lezzet.",
    badges: [{ label: "Waffle ile İkram", type: "gift" }]
  },
  {
    name: "Iced Latte",
    category: "cold",
    price: "135 ₺",
    description: "Buz, soğuk süt ve taze çekilmiş espresso buluşması. İsteğe bağlı karamel/vanilya.",
    badges: [{ label: "Soğuk Favori", type: "signature" }]
  },
  {
    name: "Demleme Türk Çayı",
    category: "tea",
    price: "35 ₺",
    description: "İnce belli bardakta tavşan kanı taze demlenmiş klasik çay keyfi.",
    badges: [{ label: "Waffle ile İkram", type: "gift" }]
  },
  {
    name: "Bitki Çayları",
    category: "tea",
    price: "95 ₺",
    description: "Ihlamur, yeşil çay, papatya veya kış çayı seçenekleriyle rahatlatıcı mola.",
    badges: []
  },
  {
    name: "Bolonez Kase",
    category: "bowl",
    price: "220 ₺",
    description: "Özel soslu, doyurucu ve sıcak servis edilen Break Coffee kase lezzeti.",
    badges: [{ label: "Yeni", type: "signature" }]
  }
];

// Menü Render Fonksiyonu
const menuGrid = document.getElementById("menuGrid");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderMenu(category = "all") {
  const filtered =
    category === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === category);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price}</span>
          </div>
          <p>${item.description}</p>
        </div>
        ${
          item.badges.length
            ? `<div class="menu-badges">
                ${item.badges
                  .map((b) => `<span class="pill ${b.type}">${b.label}</span>`)
                  .join("")}
              </div>`
            : ""
        }
      </article>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderMenu(btn.dataset.category);
  });
});

renderMenu("all");

// Kova Waffle + Kahve Yükseltme Hesaplayıcı
const comboChips = document.querySelectorAll(".combo-chip");
const comboTotalEl = document.getElementById("comboTotal");
const BASE_WAFFLE_PRICE = 199;

comboChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    comboChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const extra = Number(chip.dataset.add || 0);
    comboTotalEl.textContent = `${BASE_WAFFLE_PRICE + extra} ₺`;
  });
});

// SSS Akordeon
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");
    faqItems.forEach((el) => {
      el.classList.remove("active");
      el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("active");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// Canlı Açık/Kapalı Durumu (07:00 - 01:00)
function updateOpenStatus() {
  const now = new Date();
  const hour = now.getHours();
  // 07:00 - 23:59 ve 00:00 - 00:59 arası açık (01:00 - 06:59 kapalı)
  const isOpen = hour >= 7 || hour < 1;
  const pill = document.getElementById("openStatus");
  const text = document.getElementById("openStatusText");

  if (isOpen) {
    pill.classList.remove("closed");
    text.textContent = "Şu An Açık • 07:00 – 01:00";
  } else {
    pill.classList.add("closed");
    text.textContent = "Şu An Kapalı • 07:00'de Açılıyor";
  }
}
updateOpenStatus();

// Mobil Menü & Navbar Gölgesi
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");

hamburgerBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  hamburgerBtn.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});
