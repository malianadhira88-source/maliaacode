// =========================================
// DATA PRODUK DIGITAL MALIAACODE
// =========================================
const products = [
    {
        id: 1,
        title: "Sistem Kasir & Inventory POS Pro",
        category: "Source Code Program",
        icon: "💻",
        price: 350000,
        featured: true,
        tech: ["PHP 8", "MySQL", "Bootstrap 5"],
        shortDesc: "Aplikasi kasir multi-cabang lengkap dengan laporan laba rugi, stok opname, dan cetak struk thermal.",
        fullDesc: "Source code aplikasi Point of Sale (POS) modern untuk minimarket, kafe, dan toko retail. Dilengkapi manajemen hak akses kasir/admin, barcode scanner, dan ekspor laporan ke Excel/PDF.",
        features: [
            "Manajemen stok masuk, keluar, dan peringatan stok menipis",
            "Dukungan printer struk thermal 58mm & 80mm",
            "Dashboard grafik penjualan harian, bulanan, dan tahunan",
            "Full source code bersih + panduan instalasi localhost & hosting"
        ]
    },
    {
        id: 2,
        title: "Cloud Hosting Bisnis NVMe SSD",
        category: "Web Hosting & Domain",
        icon: "☁️",
        price: 299000,
        featured: true,
        tech: ["NVMe SSD", "Free SSL", "LiteSpeed"],
        shortDesc: "Paket hosting tahunan kecepatan tinggi dengan server LiteSpeed, SSL gratis, dan backup harian otomatis.",
        fullDesc: "Infrastruktur cloud hosting yang dirancang untuk website bisnis, portal sekolah, maupun toko online dengan trafik tinggi. Jaminan uptime 99.9% dan panel kontrol yang mudah digunakan.",
        features: [
            "Kapasitas 20 GB NVMe SSD Super Cepat",
            "Gratis Sertifikat SSL & Email Bisnis Profesional",
            "Proteksi Anti-DDoS dan Backup Harian Otomatis",
            "Bantuan migrasi website gratis dari penyedia lama"
        ]
    },
    {
        id: 3,
        title: "Paket Setup Toko Shopee & Ralali B2B",
        category: "Marketplace & E-Commerce",
        icon: "🛍️",
        price: 450000,
        featured: true,
        tech: ["Shopee Mall/Star", "Ralali B2B", "SEO Produk"],
        shortDesc: "Jasa pembuatan & optimasi dekorasi toko marketplace, upload katalog produk, serta integrasi pengiriman.",
        fullDesc: "Solusi lengkap bagi UMKM dan distributor yang ingin ekspansi penjualan ke pasar retail (Shopee) maupun pengadaan grosir B2B (Ralali). Termasuk desain banner toko dan riset kata kunci produk.",
        features: [
            "Desain banner & tampilan etalase toko profesional",
            "Optimasi judul & deskripsi hingga 50 produk",
            "Pengaturan ekspedisi, voucher toko, dan fitur promosi",
            "Panduan pengelolaan pesanan dan performa toko"
        ]
    },
    {
        id: 4,
        title: "Sistem Informasi Akademik & PPDB Sekolah",
        category: "Source Code Program",
        icon: "🎓",
        price: 400000,
        featured: false,
        tech: ["Laravel", "MySQL", "Tailwind CSS"],
        shortDesc: "Platform pendaftaran siswa baru online, manajemen nilai rapor, absensi, dan pembayaran SPP.",
        fullDesc: "Sistem informasi terpadu untuk SMK/SMA guna mendigitalisasi proses penerimaan peserta didik baru (PPDB), pengelolaan jadwal pelajaran, hingga rekapitulasi nilai siswa.",
        features: [
            "Portal pendaftaran PPDB online dengan cetak kartu peserta",
            "Dashboard khusus Admin, Guru, dan Siswa",
            "Manajemen kelas, jadwal, dan presensi digital",
            "Struktur database relasional yang rapi dan mudah dikembangkan"
        ]
    },
    {
        id: 5,
        title: "Domain .COM / .ID + DNS Cloud Manager",
        category: "Web Hosting & Domain",
        icon: "🌐",
        price: 165000,
        featured: false,
        tech: ["Aktivasi Instan", "DNSSEC", "Whois Privacy"],
        shortDesc: "Registrasi nama domain resmi untuk branding bisnis dan portofolio profesional selama 1 tahun penuh.",
        fullDesc: "Amankan identitas digital brand Anda dengan ekstensi domain populer (.com, .id, .co.id). Dilengkapi manajemen DNS cepat dan perlindungan privasi pemilik domain.",
        features: [
            "Aktivasi nama domain instan setelah pembayaran",
            "Akses penuh pengaturan Nameserver & DNS Record",
            "Gratis fitur Domain Forwarding & Email Forwarding",
            "Perlindungan privasi WHOIS aktif"
        ]
    },
    {
        id: 6,
        title: "Modern SaaS & Agency Landing Page UI Kit",
        category: "Template & UI Kit",
        icon: "🎨",
        price: 150000,
        featured: false,
        tech: ["HTML5", "CSS3", "Vanilla JS"],
        shortDesc: "Template website perusahaan teknologi dan portofolio produk digital dengan performa skor Lighthouse 98+.",
        fullDesc: "Kumpulan template halaman depan modern dengan skema warna bersih, komponen responsif siap pakai, dan kode semantik yang ramah SEO.",
        features: [
            "100% Responsif di desktop, tablet, dan smartphone",
            "Tanpa dependensi berat sehingga loading sangat ringan",
            "Komponen siap pakai: Pricing, Testimoni, FAQ, dan Kontak",
            "Lisensi penggunaan untuk proyek pribadi maupun klien"
        ]
    }
];

let selectedCategory = "Semua";
let cart = [];

// =========================================
// FORMAT RUPIAH
// =========================================
function formatRupiah(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

// =========================================
// SPA NAVIGATION
// =========================================
function navigateTo(pageId) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById("page-" + pageId);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageId);
    });

    document.getElementById("navLinks").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileMenu() {
    document.getElementById("navLinks").classList.toggle("open");
}

function filterAndGo(category) {
    selectedCategory = category;
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.textContent.trim() === category);
    });
    renderCatalog();
    navigateTo("produk");
}

// =========================================
// RENDER PRODUCT CARDS
// =========================================
function createProductCardHTML(item) {
    return `
        <article class="product-card">
            <div class="product-thumb">
                <span class="thumb-badge">${item.category}</span>
                <div class="thumb-icon">${item.icon}</div>
            </div>
            <div class="product-body">
                <h3>${item.title}</h3>
                <p>${item.shortDesc}</p>
                <div class="product-tech">
                    ${item.tech.map(t => `<span>${t}</span>`).join("")}
                </div>
                <div class="product-footer">
                    <div class="price-tag">
                        <small>Mulai dari</small>
                        <strong>${formatRupiah(item.price)}</strong>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="openProductDetail(${item.id})">Detail</button>
                </div>
            </div>
        </article>
    `;
}

function renderFeatured() {
    const container = document.getElementById("featuredProductsGrid");
    if (!container) return;
    const featured = products.filter(p => p.featured);
    container.innerHTML = featured.map(createProductCardHTML).join("");
}

function setCategory(cat, btnEl) {
    selectedCategory = cat;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    renderCatalog();
}

function renderCatalog() {
    const container = document.getElementById("catalogGrid");
    if (!container) return;
    const query = (document.getElementById("searchInput")?.value || "").toLowerCase();

    const filtered = products.filter(p => {
        const matchCat = selectedCategory === "Semua" || p.category === selectedCategory;
        const matchQuery =
            p.title.toLowerCase().includes(query) ||
            p.shortDesc.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query);
        return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p style="color:#64748b;">Produk tidak ditemukan untuk kata kunci tersebut.</p>`;
        return;
    }

    container.innerHTML = filtered.map(createProductCardHTML).join("");
}

// =========================================
// DETAIL PRODUK
// =========================================
let activeDetailProduct = null;
let selectedLicenseMultiplier = 1;
let selectedLicenseLabel = "Lisensi Personal / 1 Proyek";

function openProductDetail(id) {
    const item = products.find(p => p.id === id);
    if (!item) return;
    activeDetailProduct = item;
    selectedLicenseMultiplier = 1;
    selectedLicenseLabel = "Lisensi Personal / 1 Proyek";

    const container = document.getElementById("productDetailContainer");
    container.innerHTML = `
        <div class="detail-main">
            <div class="detail-hero-box">
                <span class="thumb-badge">${item.category}</span>
                <h1>${item.icon} ${item.title}</h1>
                <p>${item.shortDesc}</p>
            </div>
            <h3>Deskripsi Produk</h3>
            <p style="color:#334155; margin-top:8px;">${item.fullDesc}</p>

            <h3 style="margin-top:24px;">Fitur &amp; Keunggulan Utama</h3>
            <ul class="feature-list">
                ${item.features.map(f => `<li>✅ ${f}</li>`).join("")}
            </ul>

            <h3 style="margin-top:24px;">Teknologi / Spesifikasi</h3>
            <div class="product-tech" style="margin-top:10px;">
                ${item.tech.map(t => `<span>${t}</span>`).join("")}
            </div>
        </div>

        <div class="detail-sidebar">
            <h3 style="margin-bottom:14px;">Pilih Paket Lisensi</h3>
            <div class="license-option selected" id="lic-1" onclick="selectLicense(1, 'Lisensi Personal / 1 Proyek', this)">
                <div>
                    <strong>Personal / 1 Domain</strong>
                    <small style="display:block; color:#64748b;">Untuk 1 proyek atau bisnis</small>
                </div>
                <strong>${formatRupiah(item.price)}</strong>
            </div>

            <div class="license-option" id="lic-2" onclick="selectLicense(1.8, 'Lisensi Developer / Unlimited', this)">
                <div>
                    <strong>Developer / Agency</strong>
                    <small style="display:block; color:#64748b;">Bebas pakai untuk banyak klien</small>
                </div>
                <strong>${formatRupiah(Math.round(item.price * 1.8))}</strong>
            </div>

            <div style="margin:20px 0; padding-top:16px; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center;">
                <span style="color:#64748b; font-weight:600;">Total Harga</span>
                <strong id="detailFinalPrice" style="font-size:22px; color:#1d4ed8;">${formatRupiah(item.price)}</strong>
            </div>

            <button class="btn btn-primary btn-block" onclick="addDetailToCart()">🛒 Tambah ke Keranjang</button>
            <button class="btn btn-outline btn-block" style="margin-top:10px;" onclick="navigateTo('kontak')">Tanya via Konsultasi</button>
        </div>
    `;

    navigateTo("detail");
}

function selectLicense(multiplier, label, el) {
    selectedLicenseMultiplier = multiplier;
    selectedLicenseLabel = label;
    document.querySelectorAll(".license-option").forEach(opt => opt.classList.remove("selected"));
    el.classList.add("selected");

    const finalPrice = Math.round(activeDetailProduct.price * multiplier);
    document.getElementById("detailFinalPrice").textContent = formatRupiah(finalPrice);
}

function addDetailToCart() {
    if (!activeDetailProduct) return;
    const finalPrice = Math.round(activeDetailProduct.price * selectedLicenseMultiplier);
    cart.push({
        title: `${activeDetailProduct.title} (${selectedLicenseLabel})`,
        price: finalPrice
    });
    updateCartUI();
    toggleCart(true);
}

// =========================================
// KERANJANG & CHECKOUT WHATSAPP
// =========================================
function toggleCart(forceOpen = null) {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");
    const shouldOpen = forceOpen !== null ? forceOpen : !drawer.classList.contains("open");

    drawer.classList.toggle("open", shouldOpen);
    overlay.classList.toggle("open", shouldOpen);
}

function updateCartUI() {
    document.getElementById("cartCount").textContent = cart.length;
    const listEl = document.getElementById("cartItems");
    const totalEl = document.getElementById("cartTotal");

    if (cart.length === 0) {
        listEl.innerHTML = `<p class="empty-cart" style="color:#64748b;">Keranjang masih kosong.</p>`;
        totalEl.textContent = "Rp 0";
        return;
    }

    let total = 0;
    listEl.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <h4>${item.title}</h4>
                    <small>${formatRupiah(item.price)}</small>
                </div>
                <button class="remove-item" onclick="removeCartItem(${idx})">Hapus</button>
            </div>
        `;
    }).join("");

    totalEl.textContent = formatRupiah(total);
}

function removeCartItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong. Silakan pilih produk terlebih dahulu.");
        return;
    }
    const itemsText = cart.map((c, i) => `${i + 1}. ${c.title} - ${formatRupiah(c.price)}`).join("%0A");
    const total = cart.reduce((acc, cur) => acc + cur.price, 0);
    const msg = `Halo MALIAACODE, saya ingin memesan produk digital berikut:%0A%0A${itemsText}%0A%0ATotal: *${formatRupiah(total)}*`;
    window.open(`https://wa.me/6283853692972?text=${msg}`, "_blank");
}

// =========================================
// CEK DOMAIN & FORM KONTAK
// =========================================
function checkDomain(event) {
    event.preventDefault();
    const raw = document.getElementById("domainInput").value.trim().toLowerCase();
    const ext = document.getElementById("domainExt").value;
    const resultEl = document.getElementById("domainResult");

    if (!raw) return;
    const cleanName = raw.replace(/\.(com|id|co\.id|my\.id|net|org)$/i, "").replace(/[^a-z0-9-]/g, "");
    const fullDomain = cleanName + ext;

    resultEl.innerHTML = `<span style="color:#059669;">✅ Selamat! Domain <strong>${fullDomain}</strong> tersedia untuk didaftarkan.</span>`;
}

function submitContact(event) {
    event.preventDefault();
    const name = document.getElementById("cName").value;
    const service = document.getElementById("cService").value;
    const feedback = document.getElementById("contactFeedback");

    feedback.textContent = `Terima kasih, ${name}! Permintaan konsultasi untuk "${service}" telah kami terima. Tim MALIAACODE akan segera menghubungi Anda.`;
    event.target.reset();
}

// =========================================
// INIT
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    renderFeatured();
    renderCatalog();
});