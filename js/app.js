/**
 * MTSS NURUL ILHAM - Interactive Application Logic (Vanilla JS)
 * Renders dynamic sections from SITE_CONFIG and handles UI interactions.
 */
(function () {
  'use strict';

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const ICONS = {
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
      if (window.MTSSMotion && typeof window.MTSSMotion.setScrollLocked === 'function') {
        window.MTSSMotion.setScrollLocked(open);
      }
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
    $$('[data-logo-img]').forEach((img) => {
      img.src = cfg.identity.logoPath;
      img.addEventListener('error', () => {
        img.classList.add('hidden');
        const fallback = img.parentElement && img.parentElement.querySelector('[data-logo-fallback]');
        if (fallback) fallback.classList.remove('hidden');
      });
    });

    const heroImg = $('#heroImage');
    const firstSlide = Array.isArray(cfg.heroSlides) && cfg.heroSlides[0];
    if (heroImg) {
      heroImg.src = firstSlide ? firstSlide.image : cfg.media.heroImage;
      heroImg.alt = firstSlide ? firstSlide.alt : cfg.media.heroAlt;
      if (firstSlide && firstSlide.objectPosition) {
        heroImg.style.objectPosition = firstSlide.objectPosition;
      }
    }
    const heroLine1 = $('#heroLine1');
    const heroLine2 = $('#heroLine2');
    const heroSummary = $('#heroSummary');
    const heroTag = $('#heroTag');
    const heroCaption = $('#heroCaption');
    if (heroLine1) heroLine1.textContent = cfg.identity.heroHeadlineLine1;
    if (heroLine2) heroLine2.textContent = cfg.identity.heroHeadlineLine2;
    if (heroSummary) heroSummary.textContent = cfg.identity.heroSummary;
    if (heroTag && firstSlide) heroTag.textContent = firstSlide.tag;
    if (heroCaption && firstSlide) heroCaption.textContent = firstSlide.caption;

    const aboutTitle = $('#aboutTitle');
    const aboutParagraph = $('#aboutParagraph');
    if (aboutTitle) aboutTitle.textContent = cfg.identity.aboutTitle;
    if (aboutParagraph) {
      aboutParagraph.textContent = cfg.identity.aboutParagraph;
      aboutParagraph.dataset.rawText = cfg.identity.aboutParagraph;
    }

    const statsGrid = $('#statsGrid');
    if (statsGrid) {
      statsGrid.innerHTML = cfg.stats
        .map(
          (item) => `
          <div class="kpi-item hero-metric-item">
            <p class="hero-metric-val ${item.tabular ? 'tabular-nums' : ''}">
              ${escapeHtml(item.value)}
            </p>
            <p class="hero-metric-desc">
              ${escapeHtml(item.label)}
            </p>
          </div>`
        )
        .join('');
    }

    const showcaseBannerImg = $('#showcaseBannerImg');
    if (showcaseBannerImg && cfg.media.showcaseBanner) {
      showcaseBannerImg.src = cfg.media.showcaseBanner;
      showcaseBannerImg.alt = cfg.media.showcaseBannerAlt || showcaseBannerImg.alt;
    }

    const programTrack = $('#programTrack');
    if (programTrack) {
      programTrack.innerHTML = cfg.programs
        .map(
          (prog) => `
          <article class="program-slide program-card group rounded-[22px] p-5 sm:p-6 hairline-all theme-surface flex flex-col" style="background-color: var(--surface-card); box-shadow: var(--shadow-soft);">
            <div class="relative aspect-[4/3] max-h-[36svh] rounded-[16px] overflow-hidden hairline-all" style="background-color: var(--surface-muted);">
              <img
                src="${escapeHtml(prog.image)}"
                alt="${escapeHtml(prog.alt)}"
                loading="eager"
                style="object-position: ${escapeHtml(prog.objectPosition || 'center center')};"
                class="mono-photo w-full h-full object-cover"
              />
            </div>
            <div class="pt-4 flex flex-col flex-1">
              <div class="flex items-baseline justify-between gap-4 pb-2.5 hairline-b">
                <h3 class="text-lg sm:text-xl font-bold tracking-[-0.02em]" style="color: var(--ink);">
                  ${escapeHtml(prog.title)}
                </h3>
                <span class="text-xs sm:text-sm font-bold tabular-nums" style="color: var(--lime-text);">
                  ${escapeHtml(prog.number)}
                </span>
              </div>
              <p class="text-[14px] leading-relaxed mt-3" style="color: var(--ink-muted);">
                ${escapeHtml(prog.description)}
              </p>
              <div class="mt-auto pt-4">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold" style="background-color: var(--lime-soft); color: var(--lime-text);">
                  ${escapeHtml(prog.meta)}
                </span>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    const stepsImg = $('#stepsImage');
    if (stepsImg) {
      stepsImg.src = cfg.media.stepsImage;
      stepsImg.alt = cfg.media.stepsAlt;
    }

    const floatingWa = $('#floatingWaBtn');
    if (floatingWa) {
      floatingWa.href = buildWhatsAppUrl(
        `Assalamu'alaikum Panitia SPMB ${cfg.identity.schoolName}, saya ingin bertanya mengenai pendaftaran murid baru Tahun Ajaran ${cfg.identity.academicYear}.`
      );
    }

    const stepsContainer = $('#stepsItems');
    if (stepsContainer) {
      stepsContainer.innerHTML = cfg.steps
        .map(
          (step, idx) => `
          <div class="step-row relative flex gap-3.5 sm:gap-6 py-3.5 ${idx === 0 ? 'pt-0' : ''}">
            <div class="step-circle w-10 h-10 sm:w-12 sm:h-12 mt-2" data-step-circle>
              ${ICONS[step.icon] || ICONS.check}
            </div>
            <div class="pin-card min-w-0 flex-1">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="text-lg sm:text-xl font-bold tracking-[-0.02em]" style="color: var(--ink);">
                  ${escapeHtml(step.title)}
                </h3>
                <span class="text-sm font-bold tabular-nums shrink-0" style="color: var(--lime-text);">
                  ${escapeHtml(step.number)}
                </span>
              </div>
              <p class="text-[14.5px] leading-relaxed mt-2 max-w-[60ch]" style="color: var(--ink-muted);">
                ${escapeHtml(step.description)}
              </p>
            </div>
          </div>`
        )
        .join('');
    }

    const scheduleBody = $('#scheduleList');
    if (scheduleBody) {
      scheduleBody.innerHTML = cfg.schedule
        .map(
          (row, idx) => `
          <div class="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline ${idx < cfg.schedule.length - 1 ? 'hairline-b' : ''}">
            <div class="sm:col-span-5 font-semibold text-[15px]" style="color: var(--ink);">
              ${escapeHtml(row.stage)}
            </div>
            <div class="sm:col-span-4 text-[14.5px] font-medium tabular-nums" style="color: var(--ink);">
              ${escapeHtml(row.date)}
            </div>
            <div class="sm:col-span-3 text-sm sm:text-right" style="color: var(--ink-muted);">
              ${escapeHtml(row.note)}
            </div>
          </div>`
        )
        .join('');
    }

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
            <span class="flex-1 text-[14.5px] font-medium leading-snug" style="color: var(--ink);">
              ${escapeHtml(doc.label)}
              ${
                doc.required
                  ? ''
                  : `<span class="block text-xs font-normal mt-0.5" style="color: var(--ink-muted);">Opsional / sesuai kondisi</span>`
              }
            </span>
          </label>`
        )
        .join('');
    }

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
              <span class="text-[16px] sm:text-lg font-semibold tracking-[-0.015em] leading-snug" style="color: var(--ink);">
                ${escapeHtml(item.question)}
              </span>
              <span class="accordion-plus shrink-0 w-9 h-9 rounded-[10px] hairline-all flex items-center justify-center" style="color: var(--ink);">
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
        `Assalamu'alaikum Panitia SPMB ${cfg.identity.schoolName}, saya ingin bertanya mengenai informasi pendaftaran Tahun Ajaran ${cfg.identity.academicYear}.`
      );
    }

    const mapsBtn = $('#contactMapsBtn');
    if (mapsBtn) mapsBtn.href = cfg.contact.mapsSearchUrl;

    const igLink = $('#socialInstagram');
    if (igLink) igLink.href = cfg.contact.instagramUrl;

    const ytLink = $('#socialYoutube');
    if (ytLink) ytLink.href = cfg.contact.youtubeUrl;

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
  }

  /* ------------------------------------------------------------------
     Ekstrakurikuler Carousel Controller (Fallback only when GSAP off)
  ------------------------------------------------------------------ */
  function initProgramCarousel() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMotionActive =
      !prefersReduced &&
      document.documentElement.classList.contains('motion') &&
      !document.documentElement.classList.contains('motion-fallback') &&
      window.gsap &&
      window.ScrollTrigger;
    if (isMotionActive) return;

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

    function updateCarousel() {
      const maxIndex = getMaxIndex();
      currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

      const firstSlide = slides[0];
      const gap = 24;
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
    }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < getMaxIndex()) {
        currentIndex += 1;
        updateCarousel();
      }
    });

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
          updateCarousel();
        } else if (touchDeltaX > 0 && currentIndex > 0) {
          currentIndex -= 1;
          updateCarousel();
        }
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateCarousel, 120);
    });

    updateCarousel();
  }

  /* ------------------------------------------------------------------
     Segmented Tabs (Formulir SPMB / Jadwal & Syarat)
  ------------------------------------------------------------------ */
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

    $$('[data-open-form-tab]').forEach((el) => {
      el.addEventListener('click', () => activateTab('formulir'));
    });

    $$('[data-switch-tab]').forEach((el) => {
      el.addEventListener('click', () => activateTab(el.dataset.switchTab));
    });
  }

  /* ------------------------------------------------------------------
     Native Multi-Step SPMB Form (Submits Directly to Google Forms)
  ------------------------------------------------------------------ */
  const DRAFT_STORAGE_KEY = 'mtss-spmb-draft-v1';

  function getFieldErrorMessage(field, input, otherInput) {
    if (field.type === 'radio') {
      const checked = document.querySelector(`input[name="entry.${field.entryId}"]:checked`);
      if (field.required && !checked) {
        return 'Pilih salah satu opsi yang tersedia.';
      }
      if (checked && checked.value === '__other_option__' && otherInput && !otherInput.value.trim()) {
        return 'Tuliskan keterangan untuk pilihan Lainnya.';
      }
      return '';
    }

    const val = (input.value || '').trim();
    if (field.required && !val) {
      return 'Kolom ini wajib diisi.';
    }
    if (!val) return '';

    if (field.pattern) {
      const re = new RegExp(`^(?:${field.pattern})$`);
      if (!re.test(val)) {
        if (field.pattern === '\\d{16}') return 'Masukkan tepat 16 digit angka sesuai KK/KTP.';
        if (field.pattern === '\\d{10}') return 'Masukkan tepat 10 digit angka NISN.';
        if (field.pattern === '\\d{5}') return 'Masukkan tepat 5 digit kode pos.';
        if (field.type === 'tel') return 'Masukkan nomor HP atau WhatsApp yang valid (9-16 digit).';
        return 'Format isian belum sesuai contoh.';
      }
    }
    return '';
  }

  function renderNativeField(field, sectionIdx) {
    const id = `gf-${field.entryId}`;
    const hintId = field.hint ? `${id}-hint` : '';
    const errId = `${id}-error`;
    const reqBadge = field.required
      ? `<span class="spmb-req" aria-hidden="true">*</span><span class="visually-hidden">(wajib diisi)</span>`
      : '';
    const hintHtml = field.hint
      ? `<span id="${hintId}" class="spmb-hint">${escapeHtml(field.hint)}</span>`
      : '';
    const fullSpan = field.type === 'textarea' || field.type === 'radio' ? 'spmb-field--full' : '';

    if (field.type === 'radio') {
      const gridClass = field.compactGrid ? 'spmb-radio-grid spmb-radio-grid--compact' : 'spmb-radio-grid';
      const opts = (field.options || []).map((opt, oIdx) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const lbl = typeof opt === 'string' ? opt : opt.label;
        const optId = `${id}-opt-${oIdx}`;
        return `
          <label class="spmb-radio-card" for="${optId}">
            <input
              type="radio"
              id="${optId}"
              name="entry.${field.entryId}"
              value="${escapeHtml(val)}"
              class="spmb-radio-input"
              ${field.required && oIdx === 0 ? 'required' : ''}
              data-entry-id="${field.entryId}"
              data-step-idx="${sectionIdx}"
              data-error="${errId}"
            />
            <span class="spmb-radio-text">${escapeHtml(lbl)}</span>
          </label>`;
      });

      if (field.allowOther) {
        const otherOptId = `${id}-opt-other`;
        opts.push(`
          <label class="spmb-radio-card" for="${otherOptId}">
            <input
              type="radio"
              id="${otherOptId}"
              name="entry.${field.entryId}"
              value="__other_option__"
              class="spmb-radio-input"
              data-entry-id="${field.entryId}"
              data-step-idx="${sectionIdx}"
              data-error="${errId}"
              data-other-trigger="true"
            />
            <span class="spmb-radio-text">Lainnya...</span>
          </label>`);
      }

      const otherInputHtml = field.allowOther
        ? `
          <div id="${id}-other-wrap" class="spmb-other-wrap hidden">
            <label for="${id}-other" class="visually-hidden">Tuliskan ${escapeHtml(field.label)} lainnya</label>
            <input
              type="text"
              id="${id}-other"
              name="entry.${field.entryId}.other_option_response"
              class="spmb-input"
              placeholder="Tuliskan pilihan lainnya..."
              aria-invalid="false"
              data-entry-id="${field.entryId}"
              data-other-input="true"
              data-error="${errId}"
            />
          </div>`
        : '';

      return `
        <div class="spmb-field ${fullSpan}" data-field-entry="${field.entryId}">
          <fieldset class="spmb-fieldset" ${hintId ? `aria-describedby="${hintId}"` : ''}>
            <legend class="spmb-label">${escapeHtml(field.label)}${reqBadge}</legend>
            ${hintHtml}
            <div class="${gridClass}">
              ${opts.join('')}
            </div>
            ${otherInputHtml}
          </fieldset>
          <div id="${errId}" class="spmb-field-error">
            <span aria-hidden="true">!</span>
            <span data-error-text>Pilih salah satu opsi yang tersedia.</span>
          </div>
        </div>`;
    }

    const commonAttrs = [
      `id="${id}"`,
      `name="entry.${field.entryId}"`,
      field.required ? 'required' : '',
      field.autocomplete ? `autocomplete="${escapeHtml(field.autocomplete)}"` : '',
      field.inputMode ? `inputmode="${escapeHtml(field.inputMode)}"` : '',
      field.maxLength ? `maxlength="${Number(field.maxLength)}"` : '',
      field.pattern ? `pattern="${escapeHtml(field.pattern)}"` : '',
      hintId ? `aria-describedby="${hintId}"` : '',
      'aria-invalid="false"',
      `data-entry-id="${field.entryId}"`,
      `data-step-idx="${sectionIdx}"`,
      `data-error="${errId}"`,
      field.inputMode === 'numeric' || field.type === 'tel'
        ? 'autocorrect="off" autocapitalize="none" spellcheck="false"'
        : ''
    ]
      .filter(Boolean)
      .join(' ');

    let controlHtml = '';
    if (field.type === 'select') {
      const selectOpts = (field.options || [])
        .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
        .join('');
      controlHtml = `
        <select ${commonAttrs} class="spmb-select">
          <option value="" disabled selected>Pilih ${escapeHtml(field.label)}...</option>
          ${selectOpts}
        </select>`;
    } else if (field.type === 'textarea') {
      controlHtml = `<textarea ${commonAttrs} rows="3" enterkeyhint="next" class="spmb-textarea"></textarea>`;
    } else {
      const inputType = field.type === 'date' ? 'date' : field.type === 'tel' ? 'tel' : 'text';
      controlHtml = `<input type="${inputType}" ${commonAttrs} enterkeyhint="next" class="spmb-input" />`;
    }

    return `
      <div class="spmb-field ${fullSpan}" data-field-entry="${field.entryId}">
        <label class="spmb-label" for="${id}">${escapeHtml(field.label)}${reqBadge}</label>
        ${hintHtml}
        ${controlHtml}
        <div id="${errId}" class="spmb-field-error">
          <span aria-hidden="true">!</span>
          <span data-error-text>Kolom ini wajib diisi.</span>
        </div>
      </div>`;
  }

  function initNativeSpmbForm() {
    const form = $('#spmbNativeForm');
    const stepsRoot = $('#spmbFormSteps');
    const stepNav = $('#spmbStepNav');
    const progressNav = $('#spmbProgressNav');
    const stepBadge = $('#spmbStepBadge');
    const stepName = $('#spmbStepName');
    const progressFill = $('#spmbProgressFill');
    const prevBtn = $('#spmbPrevBtn');
    const nextBtn = $('#spmbNextBtn');
    const submitBtn = $('#spmbSubmitBtn');
    const submitLabel = $('#spmbSubmitLabel');
    const submitSpinner = $('#spmbSubmitSpinner');
    const submitIcon = $('#spmbSubmitIcon');
    const errorSummary = $('#spmbErrorSummary');
    const submitError = $('#spmbSubmitError');
    const successState = $('#spmbSuccessState');
    const successTitle = $('#spmbSuccessTitle');
    const successMsg = $('#spmbSuccessMsg');
    const successSummary = $('#spmbSuccessSummary');
    const successWaBtn = $('#spmbSuccessWaBtn');
    const resetFormBtn = $('#spmbResetFormBtn');
    const draftStatus = $('#spmbDraftStatus');
    const clearDraftBtn = $('#spmbClearDraftBtn');
    const bottomBar = $('#spmbBottomBar');
    const extLink = $('#gformExternalLink');
    const fallbackLink = $('#spmbFallbackFormLink');
    const confirmWaBtn = $('#gformConfirmWaBtn');

    if (!form || !stepsRoot || !cfg.spmbForm || !Array.isArray(cfg.spmbForm.sections)) return;

    const sections = cfg.spmbForm.sections;
    const fieldMap = new Map();
    sections.forEach((sec, sIdx) => {
      sec.fields.forEach((f) => fieldMap.set(String(f.entryId), { field: f, sectionIdx: sIdx }));
    });

    if (cfg.spmbForm.formResponseUrl) form.action = cfg.spmbForm.formResponseUrl;
    if (extLink && cfg.spmbForm.googleFormUrl) extLink.href = cfg.spmbForm.googleFormUrl;
    if (fallbackLink && cfg.spmbForm.googleFormUrl) fallbackLink.href = cfg.spmbForm.googleFormUrl;
    if (confirmWaBtn) {
      confirmWaBtn.href = buildWhatsAppUrl(
        `Assalamu'alaikum Panitia SPMB ${cfg.identity.schoolName}, saya sudah mengisi formulir SPMB Tahun Ajaran ${cfg.identity.academicYear}. Mohon konfirmasi tahap berikutnya.`
      );
    }

    stepsRoot.innerHTML = sections
      .map((sec, idx) => {
        let lastSubGroup = '';
        const fieldsHtml = sec.fields
          .map((field) => {
            let groupHeader = '';
            if (field.subGroup && field.subGroup !== lastSubGroup) {
              lastSubGroup = field.subGroup;
              groupHeader = `
                <div class="spmb-subgroup">
                  <h4 class="text-[15px] font-extrabold tracking-[-0.01em]" style="color: var(--ink);">${escapeHtml(field.subGroup)}</h4>
                  <p class="text-[13px] mt-1" style="color: var(--ink-muted);">Opsional, pilih Ya atau Tidak sesuai riwayat imunisasi siswa.</p>
                </div>`;
            }
            return groupHeader + renderNativeField(field, idx);
          })
          .join('');

        return `
          <section class="spmb-step" data-step-index="${idx}" ${idx === 0 ? '' : 'hidden'}>
            <div class="spmb-step-header">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 id="spmb-step-heading-${idx}" tabindex="-1" class="text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em]" style="color: var(--ink);">
                  ${escapeHtml(sec.title)}
                </h3>
                ${
                  sec.optional
                    ? `<span class="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full" style="background-color: var(--surface-muted); color: var(--ink-muted);">Opsional</span>`
                    : `<span class="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full" style="background-color: var(--lime-soft); color: var(--lime-text);">Wajib Dilengkapi</span>`
                }
              </div>
              ${sec.desc ? `<p class="text-[13.5px] mt-1.5 leading-relaxed" style="color: var(--ink-muted);">${escapeHtml(sec.desc)}</p>` : ''}
            </div>
            <div class="spmb-fields-grid">
              ${fieldsHtml}
            </div>
          </section>`;
      })
      .join('');

    if (stepNav) {
      stepNav.innerHTML = sections
        .map(
          (sec, idx) => `
          <li>
            <button
              type="button"
              class="spmb-step-pill"
              data-step-jump="${idx}"
              ${idx === 0 ? 'aria-current="step"' : ''}
            >
              <span class="spmb-step-num tabular-nums">${idx + 1}</span>
              <span>${escapeHtml(sec.shortTitle)}</span>
            </button>
          </li>`
        )
        .join('');
    }

    // Polite live announcer for field validation (modern-web-guidance)
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.appendChild(announcer);
    let announceTimer = null;

    const linkErrorDescribedBy = (el, shown) => {
      if (!el) return;
      const errId = el.dataset.error;
      if (!errId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((item) => item && item !== errId);
      if (shown) ids.push(errId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncRadioCards = (entryId) => {
      const radios = $$(`input[name="entry.${entryId}"]`, form);
      let otherSelected = false;
      radios.forEach((r) => {
        const card = r.closest('.spmb-radio-card');
        if (card) card.classList.toggle('is-checked', r.checked);
        if (r.checked && r.value === '__other_option__') otherSelected = true;
      });
      const otherWrap = $(`#gf-${entryId}-other-wrap`, form);
      const otherInput = $(`#gf-${entryId}-other`, form);
      if (otherWrap && otherInput) {
        otherWrap.classList.toggle('hidden', !otherSelected);
        otherInput.required = otherSelected;
        if (!otherSelected) {
          otherInput.classList.remove('is-invalid');
          otherInput.setAttribute('aria-invalid', 'false');
        }
      }
    };

    const validateField = (entryId, announce = false) => {
      const meta = fieldMap.get(String(entryId));
      if (!meta) return true;
      const { field } = meta;
      const wrapper = $(`[data-field-entry="${entryId}"]`, form);
      if (!wrapper) return true;
      const input = $(`#gf-${entryId}`, form);
      const otherInput = $(`#gf-${entryId}-other`, form);
      const errBox = $(`#gf-${entryId}-error`, form);
      const errTextEl = errBox ? $('[data-error-text]', errBox) : null;

      const msg = getFieldErrorMessage(field, input, otherInput);
      const hasError = Boolean(msg);
      wrapper.classList.toggle('has-error', hasError);
      if (errTextEl && hasError) errTextEl.textContent = msg;

      if (field.type === 'radio') {
        const firstRadio = $(`input[name="entry.${entryId}"]`, form);
        if (firstRadio) {
          firstRadio.setAttribute('aria-invalid', String(hasError));
          linkErrorDescribedBy(firstRadio, hasError);
        }
        if (otherInput && !otherInput.closest('.hidden')) {
          const otherInvalid = hasError && !otherInput.value.trim();
          otherInput.classList.toggle('is-invalid', otherInvalid);
          otherInput.setAttribute('aria-invalid', String(otherInvalid));
        }
      } else if (input) {
        input.classList.toggle('is-invalid', hasError);
        input.setAttribute('aria-invalid', String(hasError));
        linkErrorDescribedBy(input, hasError);
      }

      if (hasError && announce) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
        announceTimer = setTimeout(() => {
          announcer.textContent = `${field.label}: ${msg}`;
        }, 450);
      }

      return !hasError;
    };

    let currentStep = 0;
    let maxVisitedStep = 0;
    const dirtyFields = new WeakSet();

    const updateStepUI = (focusHeading = false) => {
      $$('.spmb-step', stepsRoot).forEach((secEl, idx) => {
        const active = idx === currentStep;
        secEl.hidden = !active;
      });

      const sec = sections[currentStep];
      if (stepBadge) stepBadge.textContent = `Bagian ${currentStep + 1} dari ${sections.length}`;
      if (stepName) stepName.textContent = sec.title.replace(/^BAGIAN \d+:\s*/i, '');
      if (progressFill) {
        progressFill.style.width = `${Math.round(((currentStep + 1) / sections.length) * 100)}%`;
      }

      if (stepNav) {
        $$('.spmb-step-pill', stepNav).forEach((pill, idx) => {
          const isCurrent = idx === currentStep;
          const isDone = idx < maxVisitedStep && !isCurrent;
          if (isCurrent) pill.setAttribute('aria-current', 'step');
          else pill.removeAttribute('aria-current');
          pill.classList.toggle('is-done', isDone);
          const numEl = $('.spmb-step-num', pill);
          if (numEl) numEl.textContent = isDone ? '✓' : String(idx + 1);
        });
        const activePill = $(`[data-step-jump="${currentStep}"]`, stepNav);
        if (activePill && typeof activePill.scrollIntoView === 'function') {
          activePill.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' });
        }
      }

      if (prevBtn) prevBtn.disabled = currentStep === 0;
      const isLast = currentStep === sections.length - 1;
      if (nextBtn) nextBtn.classList.toggle('hidden', isLast);
      if (submitBtn) submitBtn.classList.toggle('hidden', !isLast);

      if (errorSummary) {
        errorSummary.classList.add('hidden');
        errorSummary.innerHTML = '';
      }
      if (submitError) submitError.classList.add('hidden');

      if (focusHeading) {
        const heading = $(`#spmb-step-heading-${currentStep}`, form);
        if (heading) heading.focus({ preventScroll: true });
        const spmbSec = $('#spmb');
        if (spmbSec) {
          const headerH = $('.site-header')?.offsetHeight || 84;
          const top = spmbSec.getBoundingClientRect().top + window.scrollY - headerH - 12;
          if (window.scrollY > top + 40 || window.scrollY < top - 160) {
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          }
        }
      }

      if (window.MTSSMotion && typeof window.MTSSMotion.refresh === 'function') {
        setTimeout(() => window.MTSSMotion.refresh(), 60);
      }
    };

    const collectDraftValues = () => {
      const values = {};
      sections.forEach((sec) => {
        sec.fields.forEach((field) => {
          const eid = String(field.entryId);
          if (field.type === 'radio') {
            const checked = $(`input[name="entry.${eid}"]:checked`, form);
            if (checked) values[eid] = checked.value;
            if (field.allowOther) {
              const otherInput = $(`#gf-${eid}-other`, form);
              if (otherInput && otherInput.value.trim()) {
                values[`${eid}.other`] = otherInput.value;
              }
            }
          } else {
            const input = $(`#gf-${eid}`, form);
            if (input && input.value) values[eid] = input.value;
          }
        });
      });
      return values;
    };

    const saveDraft = () => {
      const values = collectDraftValues();
      const hasData = Object.keys(values).length > 0;
      try {
        if (hasData) {
          localStorage.setItem(
            DRAFT_STORAGE_KEY,
            JSON.stringify({ step: currentStep, maxStep: maxVisitedStep, values })
          );
        } else {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
        }
      } catch {
        // ignore storage restrictions
      }
      if (draftStatus) draftStatus.classList.toggle('hidden', !hasData);
      if (clearDraftBtn) clearDraftBtn.classList.toggle('hidden', !hasData);
    };

    const restoreDraft = () => {
      try {
        const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || !parsed.values) return;
        const vals = parsed.values;
        sections.forEach((sec) => {
          sec.fields.forEach((field) => {
            const eid = String(field.entryId);
            if (field.type === 'radio') {
              if (vals[eid]) {
                const radio = $$(`input[name="entry.${eid}"]`, form).find((r) => r.value === vals[eid]);
                if (radio) radio.checked = true;
              }
              if (field.allowOther && vals[`${eid}.other`]) {
                const otherInput = $(`#gf-${eid}-other`, form);
                if (otherInput) otherInput.value = vals[`${eid}.other`];
              }
              syncRadioCards(eid);
            } else if (vals[eid]) {
              const input = $(`#gf-${eid}`, form);
              if (input) input.value = vals[eid];
            }
          });
        });
        if (typeof parsed.step === 'number' && parsed.step >= 0 && parsed.step < sections.length) {
          currentStep = parsed.step;
        }
        if (typeof parsed.maxStep === 'number' && parsed.maxStep >= currentStep) {
          maxVisitedStep = Math.min(sections.length - 1, parsed.maxStep);
        } else {
          maxVisitedStep = currentStep;
        }
        const hasData = Object.keys(vals).length > 0;
        if (draftStatus) draftStatus.classList.toggle('hidden', !hasData);
        if (clearDraftBtn) clearDraftBtn.classList.toggle('hidden', !hasData);
      } catch {
        // ignore invalid draft
      }
    };

    const clearDraft = () => {
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      if (draftStatus) draftStatus.classList.add('hidden');
      if (clearDraftBtn) clearDraftBtn.classList.add('hidden');
    };

    const validateStep = (stepIdx) => {
      const sec = sections[stepIdx];
      const invalidItems = [];
      sec.fields.forEach((field) => {
        const ok = validateField(field.entryId, false);
        if (!ok) {
          const target =
            field.type === 'radio'
              ? $(`input[name="entry.${field.entryId}"]:checked`, form)?.value === '__other_option__'
                ? $(`#gf-${field.entryId}-other`, form)
                : $(`input[name="entry.${field.entryId}"]`, form)
              : $(`#gf-${field.entryId}`, form);
          invalidItems.push({ field, target });
        }
      });

      if (invalidItems.length > 0 && errorSummary) {
        errorSummary.innerHTML = `
          <p class="font-bold">Masih ada ${invalidItems.length} isian yang perlu dilengkapi atau diperiksa pada ${escapeHtml(sec.title)}:</p>
          <ul class="mt-1.5 list-disc pl-5 space-y-0.5 text-[13px]">
            ${invalidItems
              .slice(0, 5)
              .map((item) => `<li>${escapeHtml(item.field.label)}</li>`)
              .join('')}
          </ul>`;
        errorSummary.classList.remove('hidden');
        const firstTarget = invalidItems[0].target;
        if (firstTarget) {
          firstTarget.focus({ preventScroll: false });
        } else {
          errorSummary.focus();
        }
        return false;
      }

      if (errorSummary) {
        errorSummary.classList.add('hidden');
        errorSummary.innerHTML = '';
      }
      return true;
    };

    const buildGoogleFormPayload = () => {
      const params = new URLSearchParams();
      params.append('fvv', '1');
      params.append('pageHistory', cfg.spmbForm.pageHistory || '0,1,2,3,4,5,6');

      sections.forEach((sec) => {
        sec.fields.forEach((field) => {
          const eid = String(field.entryId);
          if (field.type === 'date') {
            const input = $(`#gf-${eid}`, form);
            const val = input ? input.value.trim() : '';
            if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
              const [y, m, d] = val.split('-');
              params.append(`entry.${eid}_year`, y);
              params.append(`entry.${eid}_month`, String(Number(m)));
              params.append(`entry.${eid}_day`, String(Number(d)));
            }
          } else if (field.type === 'radio') {
            const checked = $(`input[name="entry.${eid}"]:checked`, form);
            if (checked) {
              params.append(`entry.${eid}`, checked.value);
              if (checked.value === '__other_option__' && field.allowOther) {
                const otherInput = $(`#gf-${eid}-other`, form);
                const otherVal = otherInput ? otherInput.value.trim() : '';
                if (otherVal) params.append(`entry.${eid}.other_option_response`, otherVal);
              }
            }
          } else {
            const input = $(`#gf-${eid}`, form);
            const val = input ? input.value.trim() : '';
            if (val) params.append(`entry.${eid}`, val);
          }
        });
      });
      return params;
    };

    // Event bindings: blur/change validation, input recovery, draft autosave
    form.addEventListener(
      'blur',
      (e) => {
        const el = e.target;
        const eid = el?.dataset?.entryId;
        if (!eid || el.type === 'radio') return;
        if (dirtyFields.has(el)) validateField(eid, true);
      },
      true
    );

    form.addEventListener('input', (e) => {
      const el = e.target;
      const eid = el?.dataset?.entryId;
      if (!eid) return;
      dirtyFields.add(el);
      const wrapper = $(`[data-field-entry="${eid}"]`, form);
      if (wrapper && wrapper.classList.contains('has-error')) {
        validateField(eid, false);
      }
      saveDraft();
    });

    form.addEventListener('change', (e) => {
      const el = e.target;
      const eid = el?.dataset?.entryId;
      if (!eid) return;
      dirtyFields.add(el);
      if (el.type === 'radio') {
        syncRadioCards(eid);
        if (el.value === '__other_option__') {
          const otherInput = $(`#gf-${eid}-other`, form);
          if (otherInput) otherInput.focus();
        }
      }
      validateField(eid, true);
      saveDraft();
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep -= 1;
          updateStepUI(true);
          saveDraft();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!validateStep(currentStep)) return;
        if (currentStep < sections.length - 1) {
          currentStep += 1;
          maxVisitedStep = Math.max(maxVisitedStep, currentStep);
          updateStepUI(true);
          saveDraft();
        }
      });
    }

    if (stepNav) {
      stepNav.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-step-jump]');
        if (!btn) return;
        const targetIdx = Number(btn.dataset.stepJump);
        if (Number.isNaN(targetIdx) || targetIdx === currentStep) return;
        if (targetIdx > currentStep && !validateStep(currentStep)) return;
        currentStep = targetIdx;
        maxVisitedStep = Math.max(maxVisitedStep, currentStep);
        updateStepUI(true);
        saveDraft();
      });
    }

    if (clearDraftBtn) {
      clearDraftBtn.addEventListener('click', () => {
        form.reset();
        sections.forEach((sec) =>
          sec.fields.forEach((f) => {
            const w = $(`[data-field-entry="${f.entryId}"]`, form);
            if (w) w.classList.remove('has-error');
            const inp = $(`#gf-${f.entryId}`, form);
            if (inp) {
              inp.classList.remove('is-invalid');
              inp.setAttribute('aria-invalid', 'false');
              linkErrorDescribedBy(inp, false);
            }
            if (f.type === 'radio') syncRadioCards(f.entryId);
          })
        );
        currentStep = 0;
        maxVisitedStep = 0;
        clearDraft();
        updateStepUI(true);
        showToast('Draf formulir berhasil dikosongkan.');
      });
    }

    let isSubmitting = false;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      // Validate all required steps up to current step so jumping via pill never skips required sections
      for (let idx = 0; idx < sections.length; idx += 1) {
        if (!sections[idx].optional && !validateStep(idx)) {
          if (idx !== currentStep) {
            currentStep = idx;
            updateStepUI(false);
            validateStep(idx);
          }
          return;
        }
      }
      if (!validateStep(currentStep)) return;

      isSubmitting = true;
      if (submitError) submitError.classList.add('hidden');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (submitLabel) submitLabel.textContent = 'Mengirim Pendaftaran...';
      if (submitSpinner) submitSpinner.classList.remove('hidden');
      if (submitIcon) submitIcon.classList.add('hidden');

      const payload = buildGoogleFormPayload();
      const studentName = ($('#gf-189230190', form)?.value || '').trim() || 'Calon Murid Baru';
      const schoolOrigin = ($('#gf-836893064', form)?.value || '').trim() || '-';

      try {
        await fetch(cfg.spmbForm.formResponseUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
          },
          body: payload.toString()
        });

        clearDraft();
        form.classList.add('hidden');
        if (progressNav) progressNav.classList.add('hidden');
        if (bottomBar) bottomBar.classList.add('hidden');
        if (successMsg) {
          successMsg.textContent =
            cfg.spmbForm.confirmationMessage ||
            'Terima kasih. Data pendaftaran SPMB 2026/2027 MTSS Nurul Ilham telah berhasil dikirim.';
        }
        if (successSummary) {
          const sentAt = new Intl.DateTimeFormat('id-ID', {
            dateStyle: 'medium',
            timeStyle: 'short'
          }).format(new Date());
          successSummary.innerHTML = `
            <div>
              <dt class="text-[11.5px] font-semibold" style="color: var(--ink-muted);">Nama Calon Siswa</dt>
              <dd class="text-[14px] font-bold mt-0.5 break-words" style="color: var(--ink);">${escapeHtml(studentName)}</dd>
            </div>
            <div>
              <dt class="text-[11.5px] font-semibold" style="color: var(--ink-muted);">Asal Sekolah</dt>
              <dd class="text-[14px] font-bold mt-0.5 break-words" style="color: var(--ink);">${escapeHtml(schoolOrigin)}</dd>
            </div>
            <div>
              <dt class="text-[11.5px] font-semibold" style="color: var(--ink-muted);">Waktu Pengiriman</dt>
              <dd class="text-[14px] font-bold mt-0.5 tabular-nums" style="color: var(--ink);">${escapeHtml(sentAt)}</dd>
            </div>`;
        }
        if (successWaBtn) {
          const checked = getCheckedDocuments();
          const docsLine =
            checked.length > 0
              ? `\nBerkas siap (${checked.length}/${$$('.doc-checkbox').length}):\n${checked.map((d) => `- ${d}`).join('\n')}`
              : '';
          successWaBtn.href = buildWhatsAppUrl(
            `Assalamu'alaikum Panitia SPMB ${cfg.identity.schoolName}, saya sudah mengirim formulir pendaftaran SPMB Tahun Ajaran ${cfg.identity.academicYear}.\n\nNama Siswa: ${studentName}\nAsal Sekolah: ${schoolOrigin}${docsLine}\n\nMohon konfirmasi tahap berikutnya.`
          );
        }
        if (successState) successState.classList.remove('hidden');
        if (successTitle) successTitle.focus();
        if (window.MTSSMotion && typeof window.MTSSMotion.refresh === 'function') {
          setTimeout(() => window.MTSSMotion.refresh(), 80);
        }
      } catch {
        if (submitError) {
          submitError.classList.remove('hidden');
          submitError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
        if (submitLabel) submitLabel.textContent = 'Kirim Pendaftaran SPMB';
        if (submitSpinner) submitSpinner.classList.add('hidden');
        if (submitIcon) submitIcon.classList.remove('hidden');
      }
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        form.reset();
        sections.forEach((sec) =>
          sec.fields.forEach((f) => {
            const w = $(`[data-field-entry="${f.entryId}"]`, form);
            if (w) w.classList.remove('has-error');
            const inp = $(`#gf-${f.entryId}`, form);
            if (inp) {
              inp.classList.remove('is-invalid');
              inp.setAttribute('aria-invalid', 'false');
              linkErrorDescribedBy(inp, false);
            }
            if (f.type === 'radio') syncRadioCards(f.entryId);
          })
        );
        currentStep = 0;
        maxVisitedStep = 0;
        clearDraft();
        if (successState) successState.classList.add('hidden');
        if (progressNav) progressNav.classList.remove('hidden');
        if (bottomBar) bottomBar.classList.remove('hidden');
        form.classList.remove('hidden');
        updateStepUI(true);
      });
    }

    restoreDraft();
    updateStepUI(false);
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
      if (gformDocsNote) {
        gformDocsNote.textContent =
          checked.length > 0
            ? `${checked.length} dari ${total} syarat berkas sudah ditandai siap pada tab Jadwal & Syarat. Lengkapi formulir pendaftaran di bawah ini.`
            : `Isi seluruh data sesuai Kartu Keluarga (KK), Akta Kelahiran, dan Ijazah/Raport SD/MI. Pengiriman langsung masuk ke Google Forms resmi madrasah.`;
      }
      if (gformConfirmWaBtn) {
        const docsLine =
          checked.length > 0
            ? `\n\nBerkas siap (${checked.length}/${total}):\n${checked.map((d) => `- [x] ${d}`).join('\n')}`
            : '';
        gformConfirmWaBtn.href = buildWhatsAppUrl(
          `Assalamu'alaikum Panitia SPMB ${cfg.identity.schoolName}, saya sudah mengisi formulir SPMB Tahun Ajaran ${cfg.identity.academicYear}.${docsLine}\n\nMohon konfirmasi tahap berikutnya.`
        );
      }
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', updateCounter));
    updateCounter();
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
        `${cfg.identity.schoolName}, ${cfg.contact.address}`,
        'Alamat madrasah berhasil disalin.'
      );
    });
  }

  /* ------------------------------------------------------------------
     Hero Photo Switcher (< > controls below centered hero stage)
  ------------------------------------------------------------------ */
  function initHeroSlider() {
    const slides = Array.isArray(cfg.heroSlides) && cfg.heroSlides.length ? cfg.heroSlides : null;
    const img = $('#heroImage');
    const prevBtn = $('#heroPrev');
    const nextBtn = $('#heroNext');
    if (!slides || !img || !prevBtn || !nextBtn) return;

    const tagEl = $('#heroTag');
    const captionEl = $('#heroCaption');
    const counterEl = $('#heroSlideCounter');
    let idx = 0;

    function renderSlide(nextIdx) {
      idx = (nextIdx + slides.length) % slides.length;
      const s = slides[idx];
      img.style.opacity = '0.35';
      setTimeout(() => {
        img.src = s.image;
        img.alt = s.alt;
        img.style.objectPosition = s.objectPosition || 'center center';
        img.style.opacity = '1';
      }, 110);
      if (tagEl) tagEl.textContent = s.tag;
      if (captionEl) captionEl.textContent = s.caption;
      if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    prevBtn.addEventListener('click', () => renderSlide(idx - 1));
    nextBtn.addEventListener('click', () => renderSlide(idx + 1));
  }

  /* ------------------------------------------------------------------
     Bootstrap
  ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateContent();
    initHeroSlider();
    initThemeToggle();
    initMobileDrawer();
    initProgramCarousel();
    initTabs();
    initNativeSpmbForm();
    initDocumentChecklist();
    initAccordion();
    initCopyAddress();

    if (window.MTSSMotion && typeof window.MTSSMotion.init === 'function') {
      window.MTSSMotion.init();
    }
  });
})();
