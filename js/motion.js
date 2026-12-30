/**
 * MTSS NURUL ILHAM — Glowtide-Inspired Motion, Scroll & Lenis Controller
 * Active across desktop, tablet, and mobile viewports (with prefers-reduced-motion respect).
 */
(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let initialized = false;
  let lenisInstance = null;

  function triggerFallback() {
    document.documentElement.classList.remove('motion');
    document.documentElement.classList.add('motion-fallback');
  }

  const failsafeTimer = setTimeout(() => {
    if (!initialized) triggerFallback();
  }, 5000);

  function setScrollLocked(locked) {
    if (!lenisInstance) return;
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }

  function refresh() {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  function splitWordsForLight(el) {
    if (!el || el.dataset.wordsSplit === 'true') return [];
    const raw = (el.dataset.rawText || el.textContent || '').trim();
    if (!raw) return [];
    el.innerHTML = raw
      .split(/\s+/)
      .map((word) => `<span data-light>${word}</span>`)
      .join(' ');
    el.dataset.wordsSplit = 'true';
    return Array.from(el.querySelectorAll('[data-light]'));
  }

  function onEnter(els, fn, margin = '0px 0px 12% 0px') {
    const list = Array.from(els || []);
    if (!list.length) return;
    if (!('IntersectionObserver' in window)) {
      fn(list);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const hits = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        hits.forEach((t) => io.unobserve(t));
        if (hits.length) fn(hits);
      },
      { rootMargin: margin }
    );
    list.forEach((el) => io.observe(el));
  }

  function init() {
    if (prefersReduced || !window.gsap || !window.ScrollTrigger) {
      clearTimeout(failsafeTimer);
      triggerFallback();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,load,resize'
    });

    const root = document.documentElement;
    root.classList.remove('motion-fallback');
    root.classList.add('motion');
    initialized = true;
    clearTimeout(failsafeTimer);

    const desk = window.matchMedia('(min-width: 768px)');
    const scrollToTarget = (target, offset = 0, duration = 1.15) => {
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset, duration });
      } else {
        const top =
          typeof target === 'number'
            ? target
            : target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };

    // --------------------------------------------------------------
    // 0. Lenis Smooth Scroll synced to GSAP ticker (Glowtide lerp: 0.1)
    // --------------------------------------------------------------
    if (window.Lenis) {
      lenisInstance = new window.Lenis({ lerp: 0.1, smoothWheel: true });
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenisInstance.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      const headerH = document.querySelector('.site-header')?.offsetHeight || 78;
      const offset =
        target.id === 'beranda'
          ? 0
          : target.classList.contains('hscroll-section')
            ? -headerH
            : -(headerH + 16);
      scrollToTarget(target, offset, 1.25);
    });

    // Top 2px Scroll Progress Bar
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });
    }

    // --------------------------------------------------------------
    // 1. HERO: Entrance stagger & unobstructed campus stage parallax
    // --------------------------------------------------------------
    const heroCopyItems = document.querySelectorAll('#heroContent > *');
    if (heroCopyItems.length) {
      gsap.from(heroCopyItems, {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity'
      });
    }

    const heroStage = document.querySelector('.school-hero-stage');
    if (heroStage) {
      gsap.from(heroStage, {
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'opacity'
      });
    }

    const heroImg = document.getElementById('heroImage');
    const heroMedia = document.querySelector('.school-hero-media');
    if (heroImg && heroMedia) {
      gsap.fromTo(
        heroImg,
        { scale: 1.05, yPercent: -1.5 },
        {
          scale: 1.1,
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: heroMedia,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    // --------------------------------------------------------------
    // 2. GENERAL REVEALS & IMAGE PARALLAX
    // --------------------------------------------------------------
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]')).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.96
    );
    if (revealEls.length) {
      gsap.set(revealEls, { autoAlpha: 0, y: 22 });
      onEnter(revealEls, (els) => {
        gsap.to(els, {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: 'expo.out',
          clearProps: 'transform'
        });
      });
    }

    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const v = parseFloat(el.dataset.parallax) || 0.08;
      const safeScale = v <= 0.06 ? 1.1 : 1.14;
      gsap.fromTo(
        el,
        { scale: safeScale, yPercent: -v * 100 },
        {
          scale: safeScale,
          yPercent: v * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // --------------------------------------------------------------
    // 3. TENTANG KAMI: Scrubbed word-by-word illumination (opacity only)
    // --------------------------------------------------------------
    const aboutParagraph = document.getElementById('aboutParagraph');
    const lightWords = splitWordsForLight(aboutParagraph);
    if (lightWords.length) {
      gsap.fromTo(
        lightWords,
        { opacity: 0.24 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: aboutParagraph,
            start: 'top 86%',
            end: 'bottom 52%',
            scrub: true
          }
        }
      );
    }

    // --------------------------------------------------------------
    // 4. UNIFIED PINNED VERTICAL -> HORIZONTAL SCROLL (Desktop & Mobile)
    // --------------------------------------------------------------
    function setupHorizontalSection(opts) {
      const sec = document.getElementById(opts.sectionId);
      const stage = sec && sec.querySelector('.hscroll-stage');
      const track = document.getElementById(opts.trackId);
      if (!sec || !stage || !track) return null;

      const fill = opts.fillId ? document.getElementById(opts.fillId) : null;
      const counter = opts.counterId ? document.getElementById(opts.counterId) : null;
      const prevBtn = opts.prevId ? document.getElementById(opts.prevId) : null;
      const nextBtn = opts.nextId ? document.getElementById(opts.nextId) : null;
      const items = Array.from(track.querySelectorAll(opts.itemSelector));
      const count = items.length;
      let activeIdx = 0;

      const getStickyTop = () => parseFloat(getComputedStyle(stage).top) || 0;
      const dist = () => Math.max(0, track.scrollWidth - stage.clientWidth);
      const getTravel = () => {
        const d = dist();
        if (d <= 0) return 0;
        const ratio = window.innerWidth >= 1024 ? 0.68 : 0.85;
        return Math.max(Math.round(d * ratio), Math.min(d, 320));
      };
      const setH = () => {
        const travel = getTravel();
        const cs = getComputedStyle(sec);
        const borderY =
          (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
        const stageH = stage.offsetHeight;
        sec.style.height = travel > 0 ? `${Math.round(travel + stageH + borderY)}px` : 'auto';
      };

      ScrollTrigger.addEventListener('refreshInit', setH);
      setH();

      const updateNav = (progress) => {
        const idx = count > 1 ? Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1)))) : 0;
        activeIdx = idx;
        if (counter && count > 0) {
          counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
        }
        if (fill) gsap.set(fill, { scaleX: progress });
        if (prevBtn) {
          const disabled = idx === 0;
          prevBtn.disabled = disabled;
          prevBtn.classList.toggle('opacity-35', disabled);
        }
        if (nextBtn) {
          const disabled = idx >= count - 1;
          nextBtn.disabled = disabled;
          nextBtn.classList.toggle('opacity-35', disabled);
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sec,
          start: () => `top ${getStickyTop()}px`,
          end: () => `bottom ${getStickyTop() + stage.offsetHeight}px`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateNav(self.progress),
          onRefresh: (self) => updateNav(self.progress)
        }
      });

      tl.to(track, { x: () => -dist(), duration: 1 }, 0);

      const imgs = opts.imgSelector ? track.querySelectorAll(opts.imgSelector) : [];
      if (imgs.length) {
        gsap.set(imgs, { scale: 1.15 });
        tl.fromTo(imgs, { xPercent: -6 }, { xPercent: 6, duration: 1 }, 0);
      }

      if (opts.orbSelector) {
        sec.querySelectorAll(opts.orbSelector).forEach((orb, i) => {
          tl.fromTo(
            orb,
            { x: () => window.innerWidth * (0.25 + i * 0.2) },
            { x: () => -window.innerWidth * (0.5 + i * 0.25), duration: 1 },
            0
          );
        });
      }

      const jumpToIndex = (targetIdx) => {
        const st = tl.scrollTrigger;
        if (!st || count <= 1) return;
        const clamped = Math.max(0, Math.min(count - 1, targetIdx));
        const targetY = st.start + (clamped / (count - 1)) * (st.end - st.start);
        scrollToTarget(targetY, 0, 0.8);
      };

      if (prevBtn) prevBtn.addEventListener('click', () => jumpToIndex(activeIdx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => jumpToIndex(activeIdx + 1));
      updateNav(0);
      return tl;
    }

    function setupProgramStackingCards() {
      const sec = document.getElementById('program');
      const track = document.getElementById('programTrack');
      if (!sec || !track) return;

      const items = Array.from(track.querySelectorAll('.prog-stack-item'));
      const count = items.length;
      if (!count) return;

      const fill = document.getElementById('programProgressFill');
      const counter = document.getElementById('programCounter');
      const prevBtn = document.getElementById('programPrev');
      const nextBtn = document.getElementById('programNext');
      let activeIdx = 0;

      const getStickyTop = (el, fallback) => parseFloat(getComputedStyle(el).top) || fallback;

      // Immune to sticky displacement: compute natural document Y from track top + stacked heights
      const getCardScrollY = (idx) => {
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const gap = parseFloat(getComputedStyle(track).rowGap) || 0;
        let y = trackTop;
        for (let k = 0; k < idx; k++) y += items[k].offsetHeight + gap;
        return Math.max(0, Math.round(y - getStickyTop(items[idx], 90) + 2));
      };

      const updateNav = (progress) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const idx = count > 1 ? Math.min(count - 1, Math.round(clamped * (count - 1))) : 0;
        activeIdx = idx;
        if (counter) {
          counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
        }
        if (fill) gsap.set(fill, { scaleX: clamped });
        if (prevBtn) {
          const disabled = idx === 0;
          prevBtn.disabled = disabled;
          prevBtn.classList.toggle('opacity-35', disabled);
        }
        if (nextBtn) {
          const disabled = idx >= count - 1;
          nextBtn.disabled = disabled;
          nextBtn.classList.toggle('opacity-35', disabled);
        }
      };

      const lastItem = items[count - 1];
      const getEndPos = () => `top ${getStickyTop(lastItem, 190)}px`;

      items.forEach((item, i) => {
        if (i >= count - 1) return;
        const card = item.querySelector('.prog-stack-card');
        const dim = item.querySelector('.prog-stack-dim');
        const depth = count - 1 - i;
        const targetScale = 1 - depth * 0.04;
        const triggerOpts = {
          trigger: items[i + 1],
          start: 'top 86%',
          endTrigger: lastItem,
          end: getEndPos,
          scrub: true,
          invalidateOnRefresh: true
        };

        if (card) {
          gsap.fromTo(card, { scale: 1 }, { scale: targetScale, ease: 'none', scrollTrigger: triggerOpts });
        }
        if (dim) {
          gsap.fromTo(dim, { opacity: 0 }, { opacity: depth * 0.08, ease: 'none', scrollTrigger: triggerOpts });
        }
      });

      ScrollTrigger.create({
        trigger: track,
        start: () => `top ${getStickyTop(items[0], 90)}px`,
        endTrigger: lastItem,
        end: getEndPos,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateNav(self.progress),
        onRefresh: (self) => updateNav(self.progress)
      });

      if (prevBtn) prevBtn.addEventListener('click', () => scrollToTarget(getCardScrollY(Math.max(0, activeIdx - 1)), 0, 0.85));
      if (nextBtn) nextBtn.addEventListener('click', () => scrollToTarget(getCardScrollY(Math.min(count - 1, activeIdx + 1)), 0, 0.85));
      updateNav(0);
    }

    setupProgramStackingCards();

    setupHorizontalSection({
      sectionId: 'galeri',
      trackId: 'galTrack',
      fillId: 'galProgressFill',
      counterId: 'galCounter',
      prevId: 'galPrev',
      nextId: 'galNext',
      itemSelector: '.shot',
      imgSelector: '.shot-frame img'
    });

    // --------------------------------------------------------------
    // 5. 4-CARD UNFOLDING DECK (#keunggulan: backdrop opens -> text reveals -> 3 cards cascade)
    // --------------------------------------------------------------
    const showcaseBanner = document.querySelector('#keunggulan .mint-showcase-banner');
    const showcaseBackdrop = showcaseBanner && showcaseBanner.querySelector('.mint-showcase-backdrop');
    const showcasePhoto = showcaseBanner && document.getElementById('showcaseBannerImg');
    const showcaseHead = showcaseBanner && showcaseBanner.querySelector('.mint-showcase-head');
    const passGrid = showcaseBanner && showcaseBanner.querySelector('.pass-grid');

    if (showcaseBanner && showcaseBackdrop && showcaseHead && passGrid && passGrid.children.length) {
      const cards = Array.from(passGrid.children);

      // Accumulate layout offsets ignoring CSS transforms so Scrub calculations stay pure
      const getRelRect = (el, ancestor) => {
        let left = 0;
        let top = 0;
        let cur = el;
        while (cur && cur !== ancestor) {
          left += cur.offsetLeft || 0;
          top += cur.offsetTop || 0;
          cur = cur.offsetParent;
        }
        return { left, top, width: el.offsetWidth, height: el.offsetHeight };
      };

      const getDeckLayout = () => {
        const bw = showcaseBanner.offsetWidth;
        const bh = showcaseBanner.offsetHeight;
        const ref = getRelRect(cards[0], showcaseBanner);
        const deckTop = window.innerWidth >= 768 ? 48 : 34;
        const deckLeft = (bw - ref.width) / 2;

        // Bottom-aligned deck so every peeking card + 4th backdrop card reads cleanly on all viewports
        const cardPositions = cards.map((card, i) => {
          const r = getRelRect(card, showcaseBanner);
          const targetBottom = deckTop + ref.height + i * 18;
          return {
            x: deckLeft + (ref.width - r.width) / 2 - r.left,
            y: targetBottom - (r.top + r.height),
            scale: 1 - i * 0.05,
            rotation: [-1.4, 0.8, 1.8][i] || 0
          };
        });

        const bgScale = 0.85;
        const bgBottom = deckTop + ref.height + 56;
        const bgTop = Math.max(0, bgBottom - ref.height * bgScale);
        const insTop = Math.round(bgTop);
        const insBottom = Math.max(0, Math.round(bh - bgBottom));
        const insSide = Math.max(0, Math.round((bw - ref.width * bgScale) / 2));

        return {
          cards: cardPositions,
          bgClipClosed: `inset(${insTop}px ${insSide}px ${insBottom}px ${insSide}px round 22px)`
        };
      };

      const getStart = () => {
        const bannerDocTop = showcaseBanner.getBoundingClientRect().top + window.scrollY;
        const ratio = Math.min(0.56, Math.max(0.30, (bannerDocTop - 24) / window.innerHeight));
        return `top ${Math.round(ratio * 100)}%`;
      };

      const getEnd = () => {
        const bannerDocTop = showcaseBanner.getBoundingClientRect().top + window.scrollY;
        const startRatio = Math.min(0.56, Math.max(0.30, (bannerDocTop - 24) / window.innerHeight));
        const endRatio = window.innerWidth >= 768 ? 0.10 : 0.12;
        if ((startRatio - endRatio) * window.innerHeight < 360) {
          return '+=420';
        }
        return `top ${Math.round(endRatio * 100)}%`;
      };

      const deckTl = gsap.timeline({
        scrollTrigger: {
          trigger: showcaseBanner,
          start: getStart,
          end: getEnd,
          scrub: true,
          invalidateOnRefresh: true
        }
      });

      // Step 1: 4th bottom backdrop card expands smoothly to full showcase width & height
      deckTl.fromTo(
        showcaseBackdrop,
        { clipPath: () => getDeckLayout().bgClipClosed },
        { clipPath: 'inset(0px 0px 0px 0px round 28px)', duration: 0.44, ease: 'power2.out' },
        0
      );

      if (showcasePhoto) {
        deckTl.fromTo(showcasePhoto, { scale: 1.12 }, { scale: 1, duration: 0.44, ease: 'power2.out' }, 0);
      }

      // Step 2: Heading & subtitle fade up cleanly inside the opened canvas
      deckTl.fromTo(
        showcaseHead,
        { opacity: 0, y: 26, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power2.out' },
        0.22
      );

      // Step 3: Cards 1..3 cascade down and fan outward into their final slots
      cards.forEach((card, i) => {
        deckTl.fromTo(
          card,
          {
            x: () => getDeckLayout().cards[i].x,
            y: () => getDeckLayout().cards[i].y,
            scale: () => getDeckLayout().cards[i].scale,
            rotation: () => getDeckLayout().cards[i].rotation
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.56,
            ease: 'power2.out'
          },
          0.28 + i * 0.08
        );
      });
    }

    // Botanical leaves organic scroll sway (#mulai-spmb)
    const ctaBand = document.getElementById('mulai-spmb');
    const leftLeaf = ctaBand && ctaBand.querySelector('.mint-cta-leaf--left');
    const rightLeaf = ctaBand && ctaBand.querySelector('.mint-cta-leaf--right');
    if (ctaBand && (leftLeaf || rightLeaf)) {
      const leafTrigger = {
        trigger: ctaBand,
        start: 'top 92%',
        end: 'bottom 35%',
        scrub: true
      };
      if (leftLeaf) {
        gsap.fromTo(
          leftLeaf,
          { y: 16, rotation: -6, scale: 0.95 },
          { y: 0, rotation: 2, scale: 1, ease: 'none', scrollTrigger: leafTrigger }
        );
      }
      if (rightLeaf) {
        gsap.fromTo(
          rightLeaf,
          { y: 16, rotation: 6, scale: 0.95 },
          { y: 0, rotation: -2, scale: 1, ease: 'none', scrollTrigger: leafTrigger }
        );
      }
    }

    // --------------------------------------------------------------
    // 6. ALUR PENDAFTARAN: Scrubbed Ripple-Slab + Vertical Steps Rail
    // --------------------------------------------------------------
    const slab = document.querySelector('.ripple-slab');
    const rippleSvg = slab && slab.querySelector('.ripple-rings');
    const rippleMedia = slab && slab.querySelector('.ripple-slab-media');
    const stepsImg = document.getElementById('stepsImage');

    if (slab && rippleMedia) {
      const NS = 'http://www.w3.org/2000/svg';
      const rings = [];
      if (rippleSvg) {
        rippleSvg.innerHTML = '';
        for (let i = 0; i < 6; i++) {
          const g = document.createElementNS(NS, 'g');
          [
            [14, 0.16],
            [1.8, 0.85]
          ].forEach(([w, op]) => {
            const c = document.createElementNS(NS, 'circle');
            c.setAttribute('cx', '88%');
            c.setAttribute('cy', '12%');
            c.setAttribute('r', '0');
            c.setAttribute('fill', 'none');
            c.setAttribute('stroke', 'var(--lime)');
            c.setAttribute('stroke-width', String(w));
            c.setAttribute('stroke-opacity', String(op));
            g.append(c);
          });
          rippleSvg.append(g);
          rings.push(g);
        }
      }

      const reach = () => Math.hypot(slab.clientWidth, slab.clientHeight) + 60;
      const rippleTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: slab,
          start: 'top 92%',
          end: 'top 35%',
          scrub: true,
          invalidateOnRefresh: true
        }
      });

      rings.forEach((g, i) => {
        rippleTl
          .fromTo(g.children, { attr: { r: 0 } }, { attr: { r: reach }, duration: 1 }, i * 0.13)
          .fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: 'power1.in' }, i * 0.13 + 0.55);
      });

      rippleTl.fromTo(
        rippleMedia,
        { clipPath: 'circle(12% at 88% 12%)' },
        { clipPath: () => `circle(${reach()}px at 88% 12%)`, duration: 1, ease: 'power1.in' },
        0.08
      );

      if (stepsImg) {
        rippleTl.fromTo(stepsImg, { scale: 1.16 }, { scale: 1, duration: 1.2 }, 0);
      }
    }

    const stepsList = document.getElementById('stepsList');
    const stepsFill = document.getElementById('stepsFill');
    const stepItems = Array.from(document.querySelectorAll('#stepsItems > *'));
    const stepCircles = Array.from(document.querySelectorAll('[data-step-circle]'));

    if (stepsList && stepsFill && stepCircles.length) {
      gsap.set(stepsFill, { scaleY: 0 });
      let marks = [];
      const measure = () => {
        const h = stepsList.offsetHeight || 1;
        marks = stepItems.length
          ? stepItems.map((el) => (el.offsetTop + 24) / h)
          : stepCircles.map((_, i) => (stepCircles.length > 1 ? i / (stepCircles.length - 1) : 0));
      };
      measure();
      ScrollTrigger.create({
        trigger: stepsList,
        start: 'top 65%',
        end: 'bottom 62%',
        scrub: true,
        onRefresh: measure,
        onUpdate: (s) => {
          gsap.set(stepsFill, { scaleY: s.progress });
          stepCircles.forEach((circle, i) => {
            circle.classList.toggle('is-lit', s.progress >= (marks[i] ?? 0) - 0.04);
          });
        }
      });
    }

    // --------------------------------------------------------------
    // 8. KONTAK & FOOTER: Diagonal entrance + Giant scrubbed wordmark
    // --------------------------------------------------------------
    const contactDiag = document.querySelector('.contact-diagonal');
    if (contactDiag) {
      gsap.set(contactDiag, { x: desk.matches ? 44 : 20, y: 16, rotation: 1, autoAlpha: 0 });
      onEnter([contactDiag], (els) => {
        gsap.to(els, {
          x: 0,
          y: 0,
          rotation: 0,
          autoAlpha: 1,
          duration: 0.65,
          ease: 'expo.out',
          clearProps: 'transform'
        });
      });
    }

    const footerWordmark = document.getElementById('footerWordmark');
    const footerEl = document.querySelector('footer');
    if (footerWordmark && footerEl) {
      gsap.fromTo(
        footerWordmark,
        { yPercent: 52 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerEl,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true
          }
        }
      );
    }

    // --------------------------------------------------------------
    // 9. RELIABLE REFRESH LIFECYCLE (Fonts, Load, Width-only Resize)
    // --------------------------------------------------------------
    ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh());

    let lastWidth = window.innerWidth;
    let resizeTimer;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
  }

  window.MTSSMotion = {
    init,
    setScrollLocked,
    refresh
  };
})();
