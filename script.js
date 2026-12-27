// Ubah nomor WhatsApp bisnis Anda di sini (format internasional tanpa tanda + atau 0 di depan)
const WHATSAPP_NUMBER = '6289604792836';

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initSmartImages();
  initMobileNav();
  initScrollEffects();
  initScrollSpy();
  initProductFilter();
  initOrderTriggers();
  initFaqAccordion();
  initContactForm();
  initRevealAnimation();
});

// 1. Tahun otomatis di footer
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// 2. Smart Image Loader: otomatis coba ekstensi lain jika .jpg gagal, plus fallback visual rapi
function initSmartImages() {
  const fallbackExts = ['.jpeg', '.png', '.JPG', '.JPEG', '.PNG', '.webp', '.jpg.jpg'];

  const createPlaceholderSvg = (label) => {
    const safeLabel = (label || 'Lumina Candle').replace(/[<>&"]/g, '');
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F3ECE1"/>
            <stop offset="100%" stop-color="#E5D5C3"/>
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#bg)"/>
        <rect x="245" y="170" width="110" height="145" rx="14" fill="#A85D3B" opacity="0.88"/>
        <ellipse cx="300" cy="170" rx="55" ry="12" fill="#C98A68"/>
        <path d="M300 112 C314 134 314 152 300 160 C286 152 286 134 300 112 Z" fill="#E8B96A"/>
        <text x="300" y="365" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#5A4A3E">${safeLabel}</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  const tryNextSource = (img) => {
    const base = img.dataset.base;
    let index = parseInt(img.dataset.fallbackIndex || '0', 10);

    if (base && index < fallbackExts.length) {
      img.dataset.fallbackIndex = String(index + 1);
      img.src = `${base}${fallbackExts[index]}`;
    } else if (!img.dataset.placeholderApplied) {
      img.dataset.placeholderApplied = 'true';
      img.src = createPlaceholderSvg(img.alt);
    }
  };

  document.querySelectorAll('img.smart-img').forEach((img) => {
    img.addEventListener('error', () => tryNextSource(img));

    // Tangani kasus gambar sudah gagal dimuat sebelum DOMContentLoaded selesai
    if (img.complete && img.naturalWidth === 0) {
      tryNextSource(img);
    }
  });
}

// 3. Mobile Hamburger Menu + tutup dengan klik link / tombol Escape
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// 4. Efek bayangan navbar & tombol kembali ke atas
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('show', y > 420);
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 5. Scroll Spy untuk menyorot menu navigasi aktif
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === activeId);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

// 6. Filter Katalog Produk
function initProductFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// 7. Auto-isi dropdown & kolom pesan saat tombol "Pesan / Pilih Paket" diklik
function initOrderTriggers() {
  const triggers = document.querySelectorAll('.order-trigger');
  const layananSelect = document.getElementById('layanan');
  const pesanInput = document.getElementById('pesan');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const service = trigger.dataset.service;
      const product = trigger.dataset.product;

      if (layananSelect && service) {
        const optionExists = Array.from(layananSelect.options).some((opt) => opt.value === service);
        if (optionExists) layananSelect.value = service;
      }

      if (pesanInput && product) {
        pesanInput.value = `Halo Lumina Candle, saya tertarik memesan ${product}. Mohon informasi ketersediaan dan estimasi pengirimannya.`;
        pesanInput.focus({ preventScroll: true });
      }
    });
  });
}

// 8. FAQ Accordion (otomatis menutup item lain agar rapi)
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');

      items.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

// 9. Validasi Formulir + Tautan Kirim ke WhatsApp
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    nama: document.getElementById('nama'),
    email: document.getElementById('email'),
    telepon: document.getElementById('telepon'),
    layanan: document.getElementById('layanan'),
    pesan: document.getElementById('pesan'),
  };
  const feedback = document.getElementById('formFeedback');

  const setError = (key, msg) => {
    const input = fields[key];
    const errEl = document.getElementById(`err-${key}`);
    if (!input || !errEl) return;
    input.classList.toggle('input-error', Boolean(msg));
    errEl.textContent = msg;
  };

  // Hapus pesan error saat pengguna mulai mengetik ulang
  Object.keys(fields).forEach((key) => {
    const input = fields[key];
    if (!input) return;
    input.addEventListener('input', () => setError(key, ''));
    input.addEventListener('change', () => setError(key, ''));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    feedback.classList.remove('show');

    const namaVal = fields.nama.value.trim();
    const emailVal = fields.email.value.trim();
    const telpClean = fields.telepon.value.replace(/[\s-]/g, '');
    const layananVal = fields.layanan.value;
    const pesanVal = fields.pesan.value.trim();

    if (namaVal.length < 3) {
      setError('nama', 'Nama minimal terdiri dari 3 karakter.');
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError('email', 'Masukkan alamat email yang valid.');
      valid = false;
    }

    if (!/^(\+62|62|0)[0-9]{9,13}$/.test(telpClean)) {
      setError('telepon', 'Masukkan nomor WhatsApp yang valid (contoh: 081234567890).');
      valid = false;
    }

    if (!layananVal) {
      setError('layanan', 'Silakan pilih kebutuhan atau paket terlebih dahulu.');
      valid = false;
    }

    if (pesanVal.length < 10) {
      setError('pesan', 'Mohon isi detail pesan minimal 10 karakter.');
      valid = false;
    }

    if (!valid) return;

    const waText = encodeURIComponent(
      `Halo Lumina Candle!\n` +
      `Nama: ${namaVal}\n` +
      `Email: ${emailVal}\n` +
      `WhatsApp: ${telpClean}\n` +
      `Kebutuhan: ${layananVal}\n` +
      `Pesan: ${pesanVal}`
    );
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    feedback.innerHTML = `
      Terima kasih, <strong>${namaVal}</strong>! Data pesanan Anda sudah valid dan siap diproses.<br>
      <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Lanjutkan Kirim via WhatsApp &rarr;</a>
    `;
    feedback.classList.add('show');
    form.reset();
  });
}

// 10. Animasi Scroll Reveal
function initRevealAnimation() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}
