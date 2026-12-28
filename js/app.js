/**
 * MTSS NURUL ILHAM — Interactive Application Logic (Vanilla JS)
 * Renders dynamic sections from SITE_CONFIG and handles UI interactions.
 */
(function () {
  'use strict';

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  /* ------------------------------------------------------------------
     SVG Monoline Icon Library (pure architectural line icons)
  ------------------------------------------------------------------ */
  const ICONS = {
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9.5 12.2l1.8 1.8 3.7-4"/></svg>',
    grid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>',
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>',
    pen:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    book:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 0 2 22V6.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5a2.5 2.5 0 0 1 2.5 2V6.5z"/></svg>',
    disc:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
    chat:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.8A8 8 0 1 1 21 12z"/></svg>',
    file:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    eye:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.7"/></svg>',
    flag:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>'
  };

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${cfg.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan salin teks secara manual.');
    }
  }

  /* ------------------------------------------------------------------
     Theme Toggle (Light / Dark persisted in localStorage)
  ------------------------------------------------------------------ */
  function initThemeToggle() {
    const buttons = $$('[data-theme-toggle]');
    const updateLabels = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute(
          'aria-label',
          isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
        );
        const label = $('[data-theme-label]', btn);
        if (label) label.textContent = isDark ? 'Terang' : 'Gelap';
        const sun = $('[data-icon-sun]', btn);
        const moon = $('[data-icon-moon]', btn);
        if (sun && moon) {
          sun.classList.toggle('hidden', !isDark);
          moon.classList.toggle('hidden', isDark);
        }
      });
    };

    updateLabels();
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('mtss-theme', next);
        } catch {
          // ignore storage errors
        }
        updateLabels();
      });
    });
  }

  /* ------------------------------------------------------------------
     Mobile Navigation Drawer
  ------------------------------------------------------------------ */
  function initMobileDrawer() {
    const openBtn = $('#mobileMenuBtn');
    const closeBtn = $('#mobileDrawerClose');
    const drawer = $('#mobileDrawer');
    const backdrop = $('#mobileDrawerBackdrop');
    if (!openBtn || !drawer || !backdrop) return;

    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('opacity-100', open);
      backdrop.classList.toggle('pointer-events-auto', open);
      backdrop.classList.toggle('opacity-0', !open);
      backdrop.classList.toggle('pointer-events-none', !open);
      openBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    openBtn.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));
    $$('a[href^="#"]', drawer).forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Hydrate Content from SITE_CONFIG
  ------------------------------------------------------------------ */
  function hydrateContent() {
    // Logos
    $$('[data-logo-img]').forEach((img) => {
      img.src = cfg.identity.logoPath;
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const fallback = img.parentElement && img.parentElement.querySelector('[data-logo-fallback]');
        if (fallback) fallback.classList.remove('hidden');
      });
    });

    // Hero
    const heroImg = $('#heroImage');
    if (heroImg) {
      heroImg.src = cfg.media.heroImage;
      heroImg.alt = cfg.media.heroAlt;
    }
    const heroLine1 = $('#heroLine1');
    const heroLine2 = $('#heroLine2');
    const heroSummary = $('#heroSummary');
    if (heroLine1) heroLine1.textContent = cfg.identity.heroHeadlineLine1;
    if (heroLine2) heroLine2.textContent = cfg.identity.heroHeadlineLine2;
    if (heroSummary) heroSummary.textContent = cfg.identity.heroSummary;

    // About
    const aboutTitle = $('#aboutTitle');
    const aboutParagraph = $('#aboutParagraph');
    if (aboutTitle) aboutTitle.textContent = cfg.identity.aboutTitle;
    if (aboutParagraph) {
      aboutParagraph.textContent = cfg.identity.aboutParagraph;
      aboutParagraph.dataset.rawText = cfg.identity.aboutParagraph;
    }

    // 2x2 KPI Stats Grid
    const statsGrid = $('#statsGrid');
    if (statsGrid) {
      statsGrid.innerHTML = cfg.stats
        .map(
          (item) => `
          <div class="kpi-item theme-surface rounded-[24px] p-6 sm:p-7 hairline-all flex flex-col justify-between min-h-[148px]" style="background-color: var(--surface);">
            <p class="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.08] ${item.tabular ? 'tabular-nums' : ''}" style="color: var(--ink);">
              ${escapeHtml(item.value)}
            </p>
            <p class="text-sm leading-relaxed mt-6" style="color: var(--ink-muted);">
              ${escapeHtml(item.label)}
            </p>
          </div>`
        )
        .join('');
    }

    // Identity Strip (duplicated twice for seamless infinite marquee)
    const marqueeTrack = $('#identityMarqueeTrack');
    if (marqueeTrack) {
      const groupHtml = cfg.identityStrip
        .map(
          (item) => `
          <div class="marquee-item">
            <span class="flex items-center justify-center" style="color: var(--ink);">
              ${ICONS[item.icon] || ICONS.shield}
            </span>
            <span class="text-sm sm:text-[15px] font-medium tracking-[-0.01em] ${item.tabular ? 'tabular-nums' : ''}">
              ${escapeHtml(item.label)}
            </span>
          </div>`
        )
        .join('');
      marqueeTrack.innerHTML = `
        <div class="marquee-group">${groupHtml}</div>
        <div class="marquee-group" aria-hidden="true">${groupHtml}</div>
      `;
    }

    // Programs Carousel
    const programTrack = $('#programTrack');
    if (programTrack) {
      programTrack.innerHTML = cfg.programs
        .map(
          (prog) => `
          <article class="program-slide program-reveal-card program-card group flex flex-col">
            <div class="relative aspect-[3/4] rounded-[24px] overflow-hidden hairline-all" style="background-color: var(--surface-muted);">
              <img
                src="${escapeHtml(prog.image)}"
                alt="${escapeHtml(prog.alt)}"
                loading="lazy"
                class="mono-photo w-full h-full object-cover"
              />
            </div>
            <div class="pt-5 flex flex-col flex-1">
              <div class="flex items-baseline justify-between gap-4 pb-3 hairline-b">
                <h3 class="text-xl font-semibold tracking-[-0.02em]" style="color: var(--ink);">
                  ${escapeHtml(prog.title)}
                </h3>
                <span class="text-sm tabular-nums" style="color: var(--ink-muted);">
                  ${escapeHtml(prog.number)}
                </span>
              </div>
              <p class="text-[15px] leading-relaxed mt-3.5" style="color: var(--ink-muted);">
                ${escapeHtml(prog.description)}
              </p>
              <p class="text-sm mt-auto pt-3" style="color: var(--ink);">
                ${escapeHtml(prog.meta)}
              </p>
            </div>
          </article>`
        )
        .join('');
    }

    // Alur Pendaftaran Image + Steps
    const stepsImg = $('#stepsImage');
    if (stepsImg) {
      stepsImg.src = cfg.media.stepsImage;
      stepsImg.alt = cfg.media.stepsAlt;
    }

    const floatingWa = $('#floatingWaBtn');
    if (floatingWa) {
      floatingWa.href = buildWhatsAppUrl(
        `Assalamu'alaikum Panitia PPDB ${cfg.identity.schoolName}, saya ingin konsultasi mengenai pendaftaran Tahun Ajaran ${cfg.identity.academicYear}.`
      );
    }

    const stepsContainer = $('#stepsItems');
    if (stepsContainer) {
      stepsContainer.innerHTML = cfg.steps
        .map(
          (step, idx) => `
          <div class="step-row relative flex gap-5 sm:gap-7 py-7 ${idx === 0 ? 'pt-0' : ''} ${idx < cfg.steps.length - 1 ? 'hairline-b' : ''}">
            <div class="step-circle" data-step-circle>
              ${ICONS[step.icon] || ICONS.check}
            </div>
            <div class="min-w-0 flex-1 pt-1">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="text-lg sm:text-xl font-semibold tracking-[-0.02em]" style="color: var(--ink);">
                  ${escapeHtml(step.title)}
                </h3>
                <span class="text-sm tabular-nums shrink-0" style="color: var(--ink-muted);">
                  ${escapeHtml(step.number)}
                </span>
              </div>
              <p class="text-[15px] leading-relaxed mt-2.5 max-w-[60ch]" style="color: var(--ink-muted);">
                ${escapeHtml(step.description)}
              </p>
            </div>
          </div>`
        )
        .join('');
    }

    // Schedule Table
    const scheduleBody = $('#scheduleList');
    if (scheduleBody) {
      scheduleBody.innerHTML = cfg.schedule
        .map(
          (row, idx) => `
          <div class="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline ${idx < cfg.schedule.length - 1 ? 'hairline-b' : ''}">
            <div class="sm:col-span-5 font-medium text-[15px]" style="color: var(--ink);">
              ${escapeHtml(row.stage)}
            </div>
            <div class="sm:col-span-4 text-[15px] font-medium tabular-nums" style="color: var(--ink);">
              ${escapeHtml(row.date)}
            </div>
            <div class="sm:col-span-3 text-sm sm:text-right" style="color: var(--ink-muted);">
              ${escapeHtml(row.note)}
            </div>
          </div>`
        )
        .join('');
    }

    // Documents Checklist
    const docsList = $('#docsChecklist');
    if (docsList) {
      docsList.innerHTML = cfg.documents
        .map(
          (doc, idx) => `
          <label class="flex items-start gap-3.5 py-4 cursor-pointer select-none ${idx < cfg.documents.length - 1 ? 'hairline-b' : ''}">
            <input
              type="checkbox"
              class="doc-checkbox mt-0.5"
              data-doc-id="${escapeHtml(doc.id)}"
              data-doc-label="${escapeHtml(doc.label)}"
            />
            <span class="flex-1 text-[15px] leading-snug" style="color: var(--ink);">
              ${escapeHtml(doc.label)}
              ${
                doc.required
                  ? ''
                  : `<span class="block text-sm mt-0.5" style="color: var(--ink-muted);">Opsional / sesuai kondisi</span>`
              }
            </span>
          </label>`
        )
        .join('');
    }

    // Facilities
    const facilitiesList = $('#facilitiesList');
    if (facilitiesList) {
      facilitiesList.innerHTML = cfg.facilities
        .map(
          (item, idx) => `
          <div class="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 ${idx < cfg.facilities.length - 1 ? 'hairline-b' : ''}">
            <div class="flex items-baseline gap-4">
              <span class="text-sm tabular-nums shrink-0" style="color: var(--ink-muted);">${escapeHtml(item.code)}</span>
              <span class="text-[15px] font-medium" style="color: var(--ink);">${escapeHtml(item.title)}</span>
            </div>
            <span class="text-sm sm:text-right pl-11 sm:pl-0" style="color: var(--ink-muted);">${escapeHtml(item.status)}</span>
          </div>`
        )
        .join('');
    }

    // Achievements
    const achievementsList = $('#achievementsList');
    if (achievementsList) {
      achievementsList.innerHTML = cfg.achievements
        .map(
          (item, idx) => `
          <div class="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 ${idx < cfg.achievements.length - 1 ? 'hairline-b' : ''}">
            <div class="flex items-baseline gap-4">
              <span class="text-sm tabular-nums shrink-0 w-7" style="color: var(--ink-muted);">${escapeHtml(item.year)}</span>
              <span class="text-[15px] font-medium" style="color: var(--ink);">${escapeHtml(item.title)}</span>
            </div>
            <span class="text-sm sm:text-right pl-11 sm:pl-0" style="color: var(--ink-muted);">${escapeHtml(item.status)}</span>
          </div>`
        )
        .join('');
    }

    // FAQ
    const faqList = $('#faqList');
    if (faqList) {
      faqList.innerHTML = cfg.faqs
        .map(
          (item, idx) => `
          <div class="accordion-item hairline-b" data-open="${idx === 0 ? 'true' : 'false'}">
            <button
              type="button"
              class="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
              aria-expanded="${idx === 0 ? 'true' : 'false'}"
              aria-controls="faq-panel-${idx}"
              id="faq-btn-${idx}"
            >
              <span class="text-[16px] sm:text-lg font-medium tracking-[-0.015em] leading-snug" style="color: var(--ink);">
                ${escapeHtml(item.question)}
              </span>
              <span class="accordion-plus shrink-0 w-9 h-9 rounded-full hairline-all flex items-center justify-center" style="color: var(--ink);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="w-4 h-4" aria-hidden="true">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </span>
            </button>
            <div class="accordion-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}">
              <div class="accordion-inner">
                <p class="pb-6 pr-10 text-[15px] leading-relaxed max-w-[68ch]" style="color: var(--ink-muted);">
                  ${escapeHtml(item.answer)}
                </p>
              </div>
            </div>
          </div>`
        )
        .join('');
    }

    // Contact Details & Actions
    const setText = (id, val) => {
      const el = $(id);
      if (el) el.textContent = val;
    };
    setText('#contactAddress', cfg.contact.address);
    setText('#contactCommittee', cfg.contact.committeeName);
    setText('#contactPhone', cfg.contact.whatsappDisplay);
    setText('#contactHours', cfg.contact.serviceHours);
    setText('#contactSocial', cfg.contact.socialHandle);
    setText('#footerWordmark', cfg.identity.wordmark);
    setText('#footerYear', String(new Date().getFullYear()));

    const contactWaBtn = $('#contactWaBtn');
    if (contactWaBtn) {
      contactWaBtn.href = buildWhatsAppUrl(
        `Assalamu'alaikum Panitia PPDB ${cfg.identity.schoolName}, saya ingin bertanya mengenai informasi pendaftaran Tahun Ajaran ${cfg.identity.academicYear}.`
      );
    }

    const mapsBtn = $('#contactMapsBtn');
    if (mapsBtn) mapsBtn.href = cfg.contact.mapsSearchUrl;

    const igLink = $('#socialInstagram');
    if (igLink) igLink.href = cfg.contact.instagramUrl;

    const ytLink = $('#socialYoutube');
    if (ytLink) ytLink.href = cfg.contact.youtubeUrl;

    // Optional Google Maps iframe embed slot
    const embedSlot = $('#mapsEmbedContainer');
    if (embedSlot && cfg.contact.mapsEmbedUrl) {
      embedSlot.innerHTML = `
        <iframe
          src="${escapeHtml(cfg.contact.mapsEmbedUrl)}"
          title="Peta lokasi ${escapeHtml(cfg.identity.schoolName)}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="w-full h-[320px] sm:h-[380px] border-0 mono-photo"
          allowfullscreen
        ></iframe>`;
      embedSlot.classList.remove('hidden');
    }

    // Program options in form
    const minatSelect = $('#inputMinat');
    if (minatSelect) {
      minatSelect.innerHTML =
        `<option value="">Pilih minat ekstrakurikuler</option>` +
        cfg.programs
          .map((p) => `<option value="${escapeHtml(p.title)}">${escapeHtml(p.title)}</option>`)
          .join('') +
        `<option value="Belum Memilih / Konsultasi">Belum Memilih / Konsultasi</option>`;
    }
  }

  /* ------------------------------------------------------------------
     Program Carousel Controller
  ------------------------------------------------------------------ */
  function initProgramCarousel() {
    const track = $('#programTrack');
    const prevBtn = $('#programPrev');
    const nextBtn = $('#programNext');
    const counter = $('#programCounter');
    if (!track || !prevBtn || !nextBtn) return;

    const slides = $$('.program-slide', track);
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getVisibleCount());
    }

    function updateCarousel(animateCards = false) {
      const maxIndex = getMaxIndex();
      currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

      const firstSlide = slides[0];
      const gap = 24; // 1.5rem
      const stepWidth = firstSlide ? firstSlide.getBoundingClientRect().width + gap : 0;
      const offset = currentIndex * stepWidth;

      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;
      prevBtn.classList.toggle('opacity-35', currentIndex === 0);
      nextBtn.classList.toggle('opacity-35', currentIndex >= maxIndex);
      prevBtn.classList.toggle('cursor-not-allowed', currentIndex === 0);
      nextBtn.classList.toggle('cursor-not-allowed', currentIndex >= maxIndex);

      if (counter) {
        const end = Math.min(slides.length, currentIndex + getVisibleCount());
        counter.textContent = `${String(currentIndex + 1).padStart(2, '0')}–${String(end).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }

      if (animateCards && window.MTSSMotion && typeof window.MTSSMotion.animateCarouselStep === 'function') {
        window.MTSSMotion.animateCarouselStep(slides);
      }
    }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        updateCarousel(true);
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < getMaxIndex()) {
        currentIndex += 1;
        updateCarousel(true);
      }
    });

    // Touch swipe support on mobile
    let touchStartX = 0;
    let touchDeltaX = 0;
    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.touches[0].clientX;
        touchDeltaX = 0;
      },
      { passive: true }
    );
    track.addEventListener(
      'touchmove',
      (e) => {
        touchDeltaX = e.touches[0].clientX - touchStartX;
      },
      { passive: true }
    );
    track.addEventListener('touchend', () => {
      if (Math.abs(touchDeltaX) > 48) {
        if (touchDeltaX < 0 && currentIndex < getMaxIndex()) {
          currentIndex += 1;
          updateCarousel(true);
        } else if (touchDeltaX > 0 && currentIndex > 0) {
          currentIndex -= 1;
          updateCarousel(true);
        }
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => updateCarousel(false), 120);
    });

    updateCarousel(false);
  }

  /* ------------------------------------------------------------------
     Segmented Tabs (Jadwal & Berkas / Formulir Daftar Online)
  ------------------------------------------------------------------ */
  let switchTabFn = null;

  function initTabs() {
    const tabBtns = $$('[data-tab-target]');
    const panels = $$('[data-tab-panel]');
    if (!tabBtns.length || !panels.length) return;

    function activateTab(targetId, focusBtn = false) {
      tabBtns.forEach((btn) => {
        const active = btn.dataset.tabTarget === targetId;
        btn.setAttribute('aria-selected', String(active));
        if (active && focusBtn) btn.focus();
      });
      panels.forEach((panel) => {
        const active = panel.dataset.tabPanel === targetId;
        panel.classList.toggle('hidden', !active);
      });
      if (window.ScrollTrigger) {
        setTimeout(() => window.ScrollTrigger.refresh(), 80);
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.dataset.tabTarget));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const idx = tabBtns.indexOf(btn);
          const nextIdx =
            e.key === 'ArrowRight'
              ? (idx + 1) % tabBtns.length
              : (idx - 1 + tabBtns.length) % tabBtns.length;
          activateTab(tabBtns[nextIdx].dataset.tabTarget, true);
        }
      });
    });

    // Any button/link with [data-open-form-tab] opens the embedded Google Form tab directly
    $$('[data-open-form-tab]').forEach((el) => {
      el.addEventListener('click', () => activateTab('formulir'));
    });

    // Helper buttons to jump to a specific tab
    $$('[data-switch-tab]').forEach((el) => {
      el.addEventListener('click', () => activateTab(el.dataset.switchTab));
    });

    switchTabFn = activateTab;
  }

  /* ------------------------------------------------------------------
     Google Form Embed Controller (from SITE_CONFIG.ppdbForm)
  ------------------------------------------------------------------ */
  function initGoogleFormEmbed() {
    const iframe = $('#ppdbGoogleForm');
    const shell = $('#gformShell');
    const loading = $('#gformLoading');
    const extLink = $('#gformExternalLink');
    const filterBtn = $('#gformFilterToggle');
    const confirmWaBtn = $('#gformConfirmWaBtn');
    if (!iframe || !shell) return;

    if (cfg.ppdbForm) {
      if (cfg.ppdbForm.googleFormEmbedUrl) {
        iframe.src = cfg.ppdbForm.googleFormEmbedUrl;
      }
      if (extLink && cfg.ppdbForm.googleFormUrl) {
        extLink.href = cfg.ppdbForm.googleFormUrl;
      }
    }

    if (confirmWaBtn) {
      confirmWaBtn.href = buildWhatsAppUrl(
        `Assalamu'alaikum Panitia PPDB ${cfg.identity.schoolName}, saya sudah mengisi formulir Google Forms PPDB Tahun Ajaran ${cfg.identity.academicYear}. Mohon konfirmasi dan informasi tahap selanjutnya.`
      );
    }

    // Hide loading overlay once iframe loads (plus failsafe timeout)
    const hideLoader = () => {
      if (loading) loading.classList.add('is-hidden');
    };
    iframe.addEventListener('load', hideLoader);
    setTimeout(hideLoader, 4500);

    // Toggle between monochrome theme-matched mode and original Google Form colors
    if (filterBtn) {
      filterBtn.addEventListener('click', () => {
        const isFiltered = shell.getAttribute('data-theme-filter') !== 'off';
        const next = isFiltered ? 'off' : 'on';
        shell.setAttribute('data-theme-filter', next);
        filterBtn.setAttribute('aria-pressed', String(next === 'on'));
        filterBtn.textContent = next === 'on' ? 'Tema Web: Aktif' : 'Warna Asli Form';
      });
    }
  }

  /* ------------------------------------------------------------------
     Interactive Document Checklist + Counter
  ------------------------------------------------------------------ */
  function getCheckedDocuments() {
    return $$('.doc-checkbox:checked').map((cb) => cb.dataset.docLabel);
  }

  function initDocumentChecklist() {
    const checkboxes = $$('.doc-checkbox');
    const counterText = $('#docCounterText');
    const counterBar = $('#docCounterBar');
    const formDocsSummary = $('#formDocsSummary');
    const gformConfirmWaBtn = $('#gformConfirmWaBtn');
    const gformDocsNote = $('#gformDocsNote');
    if (!checkboxes.length) return;

    function updateCounter() {
      const checked = getCheckedDocuments();
      const total = checkboxes.length;
      if (counterText) {
        counterText.textContent = `${checked.length} / ${total} berkas siap`;
      }
      if (counterBar) {
        counterBar.style.width = `${Math.round((checked.length / total) * 100)}%`;
      }
      if (formDocsSummary) {
        formDocsSummary.textContent =
          checked.length > 0
            ? `${checked.length} dari ${total} berkas sudah dicentang di tab Jadwal & Berkas dan akan disertakan otomatis di pesan WhatsApp.`
            : `Belum ada berkas yang dicentang di tab Jadwal & Berkas. Anda tetap dapat mendaftar dan melengkapi berkas nanti.`;
      }
      if (gformDocsNote) {
        gformDocsNote.textContent =
          checked.length > 0
            ? `${checked.length} dari ${total} berkas sudah ditandai siap di tab Jadwal & Berkas. Lanjutkan pengisian formulir di bawah ini.`
            : `Isi data calon peserta didik di bawah ini. Jika formulir kurang nyaman digulir di layar kecil, buka langsung di tab baru.`;
      }
      if (gformConfirmWaBtn) {
        const docsLine =
          checked.length > 0
            ? `\n\nBerkas siap (${checked.length}/${total}):\n${checked.map((d) => `- [x] ${d}`).join('\n')}`
            : '';
        gformConfirmWaBtn.href = buildWhatsAppUrl(
          `Assalamu'alaikum Panitia PPDB ${cfg.identity.schoolName}, saya sudah mengisi formulir Google Forms PPDB Tahun Ajaran ${cfg.identity.academicYear}.${docsLine}\n\nMohon konfirmasi dan informasi tahap selanjutnya.`
        );
      }
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', updateCounter));
    updateCounter();
  }

  /* ------------------------------------------------------------------
     PPDB Form Validation + WhatsApp Preview Modal (No alert())
  ------------------------------------------------------------------ */
  function initPPDBForm() {
    const form = $('#ppdbForm');
    const modal = $('#waModal');
    const modalPreview = $('#waPreviewText');
    const modalSendBtn = $('#waModalSend');
    const modalCopyBtn = $('#waModalCopy');
    const modalCloseBtns = $$('[data-close-modal]');
    if (!form || !modal) return;

    let lastGeneratedMessage = '';

    function setFieldError(field, message) {
      const errorEl = $(`[data-error-for="${field.id}"]`);
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.remove('hidden');
        }
      } else {
        field.removeAttribute('aria-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.add('hidden');
        }
      }
    }

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('[data-close-modal]');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    modalCloseBtns.forEach((btn) => btn.addEventListener('click', closeModal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', () => {
        copyToClipboard(lastGeneratedMessage, 'Pesan pendaftaran berhasil disalin.');
      });
    }

    // Real-time clear error on input
    $$('input, select, textarea', form).forEach((field) => {
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          setFieldError(field, '');
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nama = $('#inputNama');
      const asal = $('#inputAsal');
      const nisn = $('#inputNisn');
      const minat = $('#inputMinat');
      const ortu = $('#inputOrtu');
      const wa = $('#inputWa');
      const catatan = $('#inputCatatan');

      let firstInvalid = null;
      const check = (field, valid, msg) => {
        if (!valid) {
          setFieldError(field, msg);
          if (!firstInvalid) firstInvalid = field;
        } else {
          setFieldError(field, '');
        }
      };

      const namaVal = nama.value.trim();
      const asalVal = asal.value.trim();
      const nisnVal = nisn.value.trim();
      const minatVal = minat.value.trim();
      const ortuVal = ortu.value.trim();
      const waRaw = wa.value.trim();
      const waDigits = waRaw.replace(/\D/g, '');
      const catatanVal = catatan.value.trim();

      check(nama, namaVal.length >= 3, 'Mohon isi nama lengkap calon siswa (minimal 3 karakter).');
      check(asal, asalVal.length >= 3, 'Mohon isi asal sekolah SD/MI.');
      check(
        nisn,
        nisnVal === '' || /^\d{10}$/.test(nisnVal),
        'NISN bersifat opsional; jika diisi harus terdiri dari 10 digit angka.'
      );
      check(minat, minatVal !== '', 'Mohon pilih salah satu minat ekstrakurikuler.');
      check(ortu, ortuVal.length >= 3, 'Mohon isi nama lengkap orang tua/wali.');
      check(
        wa,
        waDigits.length >= 9 && waDigits.length <= 15,
        'Mohon masukkan nomor WhatsApp aktif yang valid (9–15 digit).'
      );

      if (firstInvalid) {
        firstInvalid.focus();
        showToast('Periksa kembali kolom formulir yang ditandai.');
        return;
      }

      const checkedDocs = getCheckedDocuments();
      const docsText =
        checkedDocs.length > 0
          ? checkedDocs.map((d) => `- [x] ${d}`).join('\n')
          : '- Belum ditandai (akan dikonfirmasi saat verifikasi)';

      lastGeneratedMessage = [
        `Assalamu'alaikum Panitia PPDB ${cfg.identity.schoolName}`,
        `Pendaftaran Calon Peserta Didik Baru TA ${cfg.identity.academicYear}`,
        ``,
        `Nama Lengkap: ${namaVal}`,
        `Asal Sekolah (SD/MI): ${asalVal}`,
        `NISN: ${nisnVal || 'Belum diisi / opsional'}`,
        `Minat Ekstrakurikuler: ${minatVal}`,
        `Nama Orang Tua/Wali: ${ortuVal}`,
        `No. WA Aktif: ${waRaw}`,
        `Catatan: ${catatanVal || '-'}`,
        ``,
        `Checklist Berkas Siap (${checkedDocs.length}/${cfg.documents.length}):`,
        docsText,
        ``,
        `Mohon informasi tahapan pendaftaran selanjutnya. Terima kasih.`
      ].join('\n');

      if (modalPreview) modalPreview.textContent = lastGeneratedMessage;
      if (modalSendBtn) modalSendBtn.href = buildWhatsAppUrl(lastGeneratedMessage);
      openModal();
    });
  }

  /* ------------------------------------------------------------------
     FAQ Accordion
  ------------------------------------------------------------------ */
  function initAccordion() {
    const items = $$('.accordion-item');
    items.forEach((item) => {
      const btn = $('button', item);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.getAttribute('data-open') === 'true';
        // Close siblings for clean architectural rhythm
        items.forEach((other) => {
          other.setAttribute('data-open', 'false');
          const otherBtn = $('button', other);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.setAttribute('data-open', 'true');
          btn.setAttribute('aria-expanded', 'true');
        }
        if (window.ScrollTrigger) {
          setTimeout(() => window.ScrollTrigger.refresh(), 360);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Copy Address Action
  ------------------------------------------------------------------ */
  function initCopyAddress() {
    const btn = $('#copyAddressBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      copyToClipboard(
        `${cfg.identity.schoolName} — ${cfg.contact.address}`,
        'Alamat madrasah berhasil disalin.'
      );
    });
  }

  /* ------------------------------------------------------------------
     Bootstrap
  ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateContent();
    initThemeToggle();
    initMobileDrawer();
    initProgramCarousel();
    initTabs();
    initGoogleFormEmbed();
    initDocumentChecklist();
    initPPDBForm();
    initAccordion();
    initCopyAddress();

    // Signal motion controller once DOM is fully hydrated
    if (window.MTSSMotion && typeof window.MTSSMotion.init === 'function') {
      window.MTSSMotion.init();
    }
  });
})();
