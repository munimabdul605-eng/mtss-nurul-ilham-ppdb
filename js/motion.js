/**
 * MTSS NURUL ILHAM — Motion, ScrollTrigger & Lenis Controller
 * Progressive enhancement with prefers-reduced-motion respect & 2.5s failsafe.
 */
(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let initialized = false;
  let lenisInstance = null;

  function triggerFallback() {
    document.documentElement.classList.add('motion-fallback');
  }

  // Failsafe timeout: content can never remain stuck hidden if CDNs stall
  const failsafeTimer = setTimeout(() => {
    if (!initialized) {
      triggerFallback();
    }
  }, 2500);

  function splitWordsForLight(el) {
    if (!el || el.dataset.wordsSplit === 'true') return [];
    const raw = (el.dataset.rawText || el.textContent || '').trim();
    if (!raw) return [];
    const words = raw.split(/\s+/);
    el.innerHTML = words
      .map((word) => `<span data-light>${word}</span>`)
      .join(' ');
    el.dataset.wordsSplit = 'true';
    return Array.from(el.querySelectorAll('[data-light]'));
  }

  function init() {
    if (prefersReduced) {
      clearTimeout(failsafeTimer);
      triggerFallback();
      return;
    }

    if (!window.gsap || !window.ScrollTrigger) {
      clearTimeout(failsafeTimer);
      triggerFallback();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Ensure motion class is active for CSS progressive enhancement
    document.documentElement.classList.add('motion');
    initialized = true;
    clearTimeout(failsafeTimer);

    // --------------------------------------------------------------
    // 0. Lenis Smooth Scroll + GSAP Ticker + Top 2px Progress Bar
    // --------------------------------------------------------------
    if (window.Lenis) {
      lenisInstance = new window.Lenis({
        lerp: 0.1,
        smoothWheel: true
      });
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Smooth anchor navigation with sticky header offset
    const headerOffset = 80;
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -headerOffset, duration: 1.05 });
        } else {
          const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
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
    // 1. HERO: Scrub parallax background + subtle content drift
    // --------------------------------------------------------------
    const heroSection = document.getElementById('beranda');
    const heroImage = document.getElementById('heroImage');
    const heroContent = document.getElementById('heroContent');

    if (heroSection && heroImage) {
      gsap.to(heroImage, {
        yPercent: 14,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    if (heroSection && heroContent) {
      gsap.to(heroContent, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // --------------------------------------------------------------
    // 2. TENTANG KAMI: Word-by-word illumination + Elastic KPI grid
    // --------------------------------------------------------------
    const aboutParagraph = document.getElementById('aboutParagraph');
    const lightWords = splitWordsForLight(aboutParagraph);
    if (lightWords.length) {
      gsap.fromTo(
        lightWords,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutParagraph,
            start: 'top 84%',
            end: 'bottom 52%',
            scrub: true
          }
        }
      );
    }

    const kpiItems = document.querySelectorAll('.kpi-item');
    if (kpiItems.length) {
      gsap.to(kpiItems, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.05,
        stagger: 0.09,
        ease: 'elastic.out(1, 0.72)',
        scrollTrigger: {
          trigger: '#statsGrid',
          start: 'top 84%',
          once: true
        }
      });
    }

    // --------------------------------------------------------------
    // 3. STRIP IDENTITAS: Infinite horizontal marquee with hover & viewport pause
    // --------------------------------------------------------------
    const marqueeViewport = document.getElementById('identityMarqueeViewport');
    const marqueeTrack = document.getElementById('identityMarqueeTrack');
    if (marqueeViewport && marqueeTrack) {
      const marqueeTween = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1
      });

      let isHovered = false;
      let isInView = true;

      const syncMarquee = () => {
        if (!isHovered && isInView) {
          marqueeTween.play();
        } else {
          marqueeTween.pause();
        }
      };

      marqueeViewport.addEventListener('mouseenter', () => {
        isHovered = true;
        syncMarquee();
      });
      marqueeViewport.addEventListener('mouseleave', () => {
        isHovered = false;
        syncMarquee();
      });

      ScrollTrigger.create({
        trigger: marqueeViewport,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          isInView = self.isActive;
          syncMarquee();
        }
      });
    }

    // --------------------------------------------------------------
    // 4. PROGRAM & EKSTRAKURIKULER: Clip-path inset reveal
    // --------------------------------------------------------------
    const programCards = document.querySelectorAll('.program-reveal-card');
    if (programCards.length) {
      gsap.to(programCards, {
        clipPath: 'inset(0% 0% 0% 0% round 24px)',
        opacity: 1,
        duration: 1.0,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#program',
          start: 'top 76%',
          once: true
        }
      });
    }

    // --------------------------------------------------------------
    // 5. ALUR PENDAFTARAN: Ripple-slab + 4 radiating SVG rings + Steps Fill Rail
    // --------------------------------------------------------------
    const rippleMedia = document.querySelector('.ripple-slab-media');
    const rippleRings = document.querySelectorAll('.ripple-ring');
    const alurSection = document.getElementById('alur');

    if (alurSection && rippleMedia) {
      const rippleTl = gsap.timeline({
        scrollTrigger: {
          trigger: alurSection,
          start: 'top 76%',
          once: true
        }
      });

      rippleTl.to(rippleMedia, {
        clipPath: 'circle(155% at 88% 12%)',
        duration: 1.15,
        ease: 'expo.out'
      });

      if (rippleRings.length) {
        rippleTl.fromTo(
          rippleRings,
          { scale: 0.28, opacity: 0.85 },
          {
            scale: 1.9,
            opacity: 0,
            duration: 1.45,
            stagger: 0.16,
            ease: 'power2.out'
          },
          '-=0.95'
        );
      }
    }

    const stepsList = document.getElementById('stepsList');
    const stepsFill = document.getElementById('stepsFill');
    const stepCircles = Array.from(document.querySelectorAll('[data-step-circle]'));

    if (stepsList && stepsFill && stepCircles.length) {
      ScrollTrigger.create({
        trigger: stepsList,
        start: 'top 68%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(stepsFill, { scaleY: p });

          stepCircles.forEach((circle, idx) => {
            const threshold = stepCircles.length > 1 ? idx / (stepCircles.length - 1) : 0;
            circle.classList.toggle('is-lit', p >= threshold - 0.04);
          });
        }
      });
    }

    // --------------------------------------------------------------
    // 6. KONTAK & FOOTER: Diagonal contact entrance + Giant Wordmark rise
    // --------------------------------------------------------------
    const contactDiag = document.querySelector('.contact-diagonal');
    if (contactDiag) {
      gsap.to(contactDiag, {
        x: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.0,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#kontak',
          start: 'top 78%',
          once: true
        }
      });
    }

    const footerWordmark = document.getElementById('footerWordmark');
    const footerEl = document.querySelector('footer');
    if (footerWordmark && footerEl) {
      gsap.to(footerWordmark, {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: footerEl,
          start: 'top 95%',
          end: 'bottom bottom',
          scrub: true
        }
      });
    }

    // Final layout measurement once fonts/images finish
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  function animateCarouselStep(slides) {
    if (prefersReduced || !window.gsap || !slides || !slides.length) return;
    window.gsap.fromTo(
      slides,
      { y: 12, opacity: 0.72 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity'
      }
    );
  }

  window.MTSSMotion = {
    init,
    animateCarouselStep
  };
})();
