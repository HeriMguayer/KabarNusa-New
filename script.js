
"use strict";

/* =====================================
   KABARNUSA - MAIN JAVASCRIPT
===================================== */

/**
 * @typedef {Object} Berita
 * @property {string} kategori
 * @property {string} judul
 * @property {string} deskripsi
 * @property {string} gambar
 */

// =====================================
// TANGGAL OTOMATIS
// =====================================

const dateElement = document.getElementById("tanggal");

if (dateElement) {
  dateElement.textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// =====================================
// MENU MOBILE
// =====================================

const menuButton = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// =====================================
// DATABASE BERITA CONTOH
// =====================================

/** @type {Berita[]} */
const berita = [
  {
    kategori: "Nasional",
    judul: "Perkembangan Terbaru Indonesia",
    deskripsi: "Informasi dan perkembangan berbagai peristiwa di Indonesia.",
    gambar: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800"
  },
  {
    kategori: "Teknologi",
    judul: "Perkembangan Teknologi Digital",
    deskripsi: "Mengenal inovasi teknologi dan perkembangan dunia digital.",
    gambar: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  {
    kategori: "Ekonomi",
    judul: "Mengenal Ekonomi Digital",
    deskripsi: "Informasi bisnis, ekonomi, dan peluang digital.",
    gambar: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
  },
  {
    kategori: "Hiburan",
    judul: "Informasi Dunia Hiburan",
    deskripsi: "Berbagai informasi film, musik, dan budaya populer.",
    gambar: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800"
  },
  {
    kategori: "Olahraga",
    judul: "Informasi Dunia Olahraga",
    deskripsi: "Berita dan informasi olahraga nasional maupun internasional.",
    gambar: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800"
  },
  {
    kategori: "Game",
    judul: "Perkembangan Dunia Gaming",
    deskripsi: "Informasi game Android, PC, dan esports.",
    gambar: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800"
  },
  {
    kategori: "Kuliner",
    judul: "Inspirasi Kuliner Indonesia",
    deskripsi: "Informasi makanan, minuman, dan dunia kuliner.",
    gambar: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
  }
];

// =====================================
// ELEMEN BERITA
// =====================================

const newsContainer = document.getElementById("newsContainer");

/**
 * Menampilkan daftar berita.
 * @param {Berita[]} data
 */
function tampilkanBerita(data) {
  if (!newsContainer) return;

  newsContainer.innerHTML = "";

  if (data.length === 0) {
    newsContainer.innerHTML =
      '<p class="no-result">Berita tidak ditemukan.</p>';
    return;
  }

  data.forEach((item) => {
    const card = document.createElement("article");
    card.className = "news-card";

    const gambar = document.createElement("img");
    gambar.src = item.gambar;
    gambar.alt = item.judul;
    gambar.loading = "lazy";

    const content = document.createElement("div");
    content.className = "news-content";

    const kategori = document.createElement("span");
    kategori.className = "news-category";
    kategori.textContent = item.kategori;

    const judul = document.createElement("h3");
    judul.textContent = item.judul;

    const deskripsi = document.createElement("p");
    deskripsi.textContent = item.deskripsi;

    const link = document.createElement("a");
    link.href = "artikel.html";
    link.textContent = "Baca Selengkapnya";

    content.append(kategori, judul, deskripsi, link);
    card.append(gambar, content);
    newsContainer.appendChild(card);
  });
}

// Tampilkan semua berita
tampilkanBerita(berita);

// =====================================
// PENCARIAN BERITA
// =====================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

/**
 * @param {string} kataKunci
 */
function cariBerita(kataKunci) {
  const kata = kataKunci.toLowerCase().trim();

  const hasil = berita.filter((item) => {
    return (
      item.judul.toLowerCase().includes(kata) ||
      item.kategori.toLowerCase().includes(kata) ||
      item.deskripsi.toLowerCase().includes(kata)
    );
  });

  tampilkanBerita(hasil);
}

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    cariBerita(searchInput.value);
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      cariBerita(searchInput.value);
    }
  });
}

// =====================================
// FILTER KATEGORI
// =====================================

const categoryLinks = document.querySelectorAll(
  ".nav-menu a, .category-link"
);

categoryLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const kategori = link.textContent.trim();

    if (kategori.toLowerCase() === "beranda") {
      event.preventDefault();
      tampilkanBerita(berita);
      return;
    }

    const hasil = berita.filter((item) => {
      return item.kategori.toLowerCase() === kategori.toLowerCase();
    });

    if (hasil.length > 0) {
      event.preventDefault();
      tampilkanBerita(hasil);
    }
  });
});

// =====================================
// SELESAI
// =====================================

console.log("KabarNusa berhasil dimuat.");
console.log("Jumlah berita:", berita.length);
