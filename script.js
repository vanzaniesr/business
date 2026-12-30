// Ganti nomor WhatsApp bisnis Anda di sini (format 62 tanpa tanda + atau 0 di depan)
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

// 2. Smart Image Loader: mencoba variasi ekstensi & folder, lalu placeholder logo LUMINA
function initSmartImages() {
  const createLuminaPlaceholder = (label) => {
    const safeLabel = (label || 'LUMINA').replace(/[<>&"]/g, '').slice(0, 36);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
        <defs>
          <linearGradient id="luminaBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F8FAFC"/>
            <stop offset="55%" stop-color="#DCEAF7"/>
            <stop offset="100%" stop-color="#A3C9E2"/>
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#luminaBg)"/>
        <g transform="translate(245, 118) scale(1.1)" fill="none">
          <path d="M41 30 C37 23 44 17 39 10" stroke="#628ECB" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M50 28 C46 20 54 13 49 5" stroke="#628ECB" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M59 30 C55 23 62 17 57 10" stroke="#628ECB" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M35 28 A29 29 0 0 0 21 53" stroke="#102A43" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M65 28 A29 29 0 0 1 79 49" stroke="#102A43" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M22 61 A29 29 0 0 0 47 84" stroke="#102A43" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M78 60 A29 29 0 0 1 53 84" stroke="#102A43" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M50 74 C36 66 31 53 33 43 C44 43 52 54 50 74 Z" stroke="#628ECB" stroke-width="3" stroke-linejoin="round"/>
          <path d="M50 74 C64 66 69 53 67 43 C56 43 48 54 50 74 Z" stroke="#628ECB" stroke-width="3" stroke-linejoin="round"/>
          <path d="M50 74 C39 62 39 46 50 36 C61 46 61 62 50 74 Z" stroke="#A3C9E2" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M49 76 C30 74 22 64 19 54 C33 52 44 61 49 76 Z" fill="#F8FAFC" stroke="#102A43" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M51 76 C70 72 78 58 84 46 C70 46 56 58 51 76 Z" fill="#F8FAFC" stroke="#102A43" stroke-width="3.4" stroke-linejoin="round"/>
          <path d="M50 75 L52 89" stroke="#102A43" stroke-width="4" stroke-linecap="round"/>
        </g>
        <text x="300" y="295" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="26" letter-spacing="8" fill="#102A43">LUMINA</text>
        <text x="300" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#486581">${safeLabel}</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  const tryNextCandidate = (img) => {
    const base = img.dataset.base;
    const candidates = base
      ? [
          `${base}.jpg`,
          `${base}.png`,
          `${base}.webp`,
          `${base}.JPEG`,
          `${base}.JPG`,
          `images/${base}.jpeg`,
          `images/${base}.jpg`,
          `images/${base}.png`,
        ]
      : [];

    const idx = parseInt(img.dataset.fallbackIdx || '0', 10);
    if (idx < candidates.length) {
      img.dataset.fallbackIdx = String(idx + 1);
      img.src = candidates[idx];
    } else if (!img.dataset.placeholderApplied) {
      img.dataset.placeholderApplied = 'true';
      img.src = createLuminaPlaceholder(img.alt);
    }
  };

  document.querySelectorAll('img.smart-img').forEach((img) => {
    img.addEventListener('error', () => tryNextCandidate(img));
    if (img.complete && img.naturalWidth === 0) {
      tryNextCandidate(img);
    }
  });
}

// 3. Mobile Hamburger Menu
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

// 4. Efek Navbar & Back-to-Top saat Scroll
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

// 5. Scroll Spy
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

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

// 7. Auto-isi Dropdown & Pesan saat klik tombol "Pesan / Pilih Paket"
function initOrderTriggers() {
  const triggers = document.querySelectorAll('.order-trigger');
  const layananSelect = document.getElementById('layanan');
  const pesanInput = document.getElementById('pesan');

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const service = trigger.dataset.service;
      const product = trigger.dataset.product;

      if (layananSelect && service) {
        const exists = Array.from(layananSelect.options).some((opt) => opt.value === service);
        if (exists) layananSelect.value = service;
      }

      if (pesanInput && product) {
        pesanInput.value = `Halo LUMINA, saya tertarik memesan ${product}. Mohon info ketersediaan dan estimasi pengirimannya.`;
        pesanInput.focus({ preventScroll: true });
      }
    });
  });
}

// 8. FAQ Accordion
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

// 9. Validasi Formulir + Tautan Kirim via WhatsApp (aman dari XSS)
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
    feedback.textContent = '';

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
      `Halo LUMINA!\n` +
      `Nama: ${namaVal}\n` +
      `Email: ${emailVal}\n` +
      `WhatsApp: ${telpClean}\n` +
      `Kebutuhan: ${layananVal}\n` +
      `Pesan: ${pesanVal}`
    );

    const textNode = document.createTextNode(`Terima kasih, ${namaVal}! Data Anda sudah valid dan siap diproses.`);
    const br = document.createElement('br');
    const waLink = document.createElement('a');
    waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.textContent = 'Lanjutkan Kirim via WhatsApp →';

    feedback.append(textNode, br, waLink);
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
