/* ==========================================================================
   Leak Busters AZ — Interactive Behavior
   Before/After Drag Slider, Package Pre-Selection, Lightbox & Quote Form
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Elevation & Mobile Drawer
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 14);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggleDrawer = (open) => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle?.addEventListener('click', () => toggleDrawer(true));
  menuClose?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer || e.target.closest('a')) {
      toggleDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     2. Interactive Before / After Pinpoint Slider
     ------------------------------------------------------------------------ */
  const showcases = [
    {
      beforeSrc: 'assets/hero-02-xmarks-the-spot-vertical.jpg',
      beforeAlt: 'Red X markers taped onto concrete pool deck pinpointing underground leak',
      afterSrc: 'assets/maps-03-pvc-deck-repair.jpg',
      afterAlt: 'Clean rectangular concrete cutout showing repaired white PVC pool pipe',
      beforeLabel: 'Before: Pinpoint X Mark',
      afterLabel: 'After: Surgical PVC Repair',
      tag: 'Non-Invasive Acoustic & Pressure Testing',
      title: 'Exact Pinpointing Means Minimal Deck Disturbance',
      desc: 'Instead of guessing or tearing up entire patios, our technicians isolate underground plumbing lines, mark the exact leak location with an X, and expose only the exact PVC elbow that needs repair.',
      points: [
        'We do not drill exploratory holes to find your leak',
        'Protects travertine, flagstone, cool-decking & landscaping',
        'Backed by our 90-day Find-It-the-First-Time guarantee'
      ]
    },
    {
      beforeSrc: 'assets/service-01-negative-edge-crack.jpg',
      beforeAlt: 'Structural crack traced across mosaic-tiled pool negative edge',
      afterSrc: 'assets/maps-04-sunset-spillway-pool.jpg',
      afterAlt: 'Restored resort-style backyard pool and stone waterfall spillway at sunset',
      beforeLabel: 'Before: Negative-Edge Crack',
      afterLabel: 'After: Resort Waterfall Oasis',
      tag: 'Structural Dye & Underwater Inspection',
      title: 'Stop Structural & Negative-Edge Water Loss Fast',
      desc: 'Hairline cracks along infinity spillways, mosaic tile beds, and skimmers silently drain hundreds of gallons every week. Underwater dye testing reveals every entry point cleanly.',
      points: [
        'Pinpoints tile, plaster, light niche & skimmer throat leaks',
        'Preserves luxury desert stone and negative-edge finishes',
        'Full diagnostic walkthrough with clear repair recommendations'
      ]
    },
    {
      beforeSrc: 'assets/service-03-pool-and-spa-plugs.jpg',
      beforeAlt: 'Spa jets plugged with air compressor and hoses for active pressure testing',
      afterSrc: 'assets/hero-06-pool-over-mountain.jpg',
      afterAlt: 'Crystal-clear stone infinity spa overlooking Arizona mountains',
      beforeLabel: 'Before: Line Pressure Testing',
      afterLabel: 'After: Crystal Infinity Spa',
      tag: 'Pressure Testing & Water Conservation',
      title: 'Every Spa Jet, Main Drain & Return Line Verified',
      desc: 'Complex spas and raised water features hide leaks behind rockwork and walls. We plug and pressure-test each line independently so you never pay for guesswork.',
      points: [
        'Isolates spa jets, returns, suction lines & aerators individually',
        'Eliminates chronic hot tub water loss that other companies miss',
        'Honest, transparent findings with zero unnecessary upselling'
      ]
    }
  ];

  const baStage = document.getElementById('baStage');
  const baBeforeWrap = document.getElementById('baBeforeWrap');
  const baBeforeImg = document.getElementById('baBeforeImg');
  const baAfterImg = document.getElementById('baAfterImg');
  const baLine = document.getElementById('baLine');
  const baHandle = document.getElementById('baHandle');
  const baBeforeLabel = document.getElementById('baBeforeLabel');
  const baAfterLabel = document.getElementById('baAfterLabel');
  const baStoryTag = document.getElementById('baStoryTag');
  const baStoryTitle = document.getElementById('baStoryTitle');
  const baStoryDesc = document.getElementById('baStoryDesc');
  const baStoryPoints = document.getElementById('baStoryPoints');
  const baTabs = document.querySelectorAll('.ba-tab');

  let sliderPct = 50;
  let isDragging = false;

  const setSliderPosition = (pct) => {
    sliderPct = Math.max(4, Math.min(96, pct));
    if (baBeforeWrap) {
      baBeforeWrap.style.clipPath = `inset(0 ${100 - sliderPct}% 0 0)`;
    }
    if (baLine) baLine.style.left = `${sliderPct}%`;
    if (baHandle) baHandle.style.left = `${sliderPct}%`;
    if (baStage) baStage.setAttribute('aria-valuenow', String(Math.round(sliderPct)));
  };

  const updateFromClientX = (clientX) => {
    if (!baStage) return;
    const rect = baStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(pct);
  };

  if (baStage) {
    baStage.addEventListener('pointerdown', (e) => {
      isDragging = true;
      baStage.classList.add('is-dragging');
      baStage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    baStage.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    const stopDrag = () => {
      isDragging = false;
      baStage.classList.remove('is-dragging');
    };

    baStage.addEventListener('pointerup', stopDrag);
    baStage.addEventListener('pointercancel', stopDrag);

    baStage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSliderPosition(sliderPct - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSliderPosition(sliderPct + 5);
      }
    });

    setSliderPosition(50);
  }

  const checkSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

  baTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.baIndex);
      const item = showcases[idx];
      if (!item) return;

      baTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (baBeforeImg) {
        baBeforeImg.src = item.beforeSrc;
        baBeforeImg.alt = item.beforeAlt;
      }
      if (baAfterImg) {
        baAfterImg.src = item.afterSrc;
        baAfterImg.alt = item.afterAlt;
      }
      if (baBeforeLabel) baBeforeLabel.textContent = item.beforeLabel;
      if (baAfterLabel) baAfterLabel.textContent = item.afterLabel;
      if (baStoryTag) baStoryTag.textContent = item.tag;
      if (baStoryTitle) baStoryTitle.textContent = item.title;
      if (baStoryDesc) baStoryDesc.textContent = item.desc;
      if (baStoryPoints) {
        baStoryPoints.innerHTML = item.points
          .map((pt) => `<li>${checkSvg}<span>${pt}</span></li>`)
          .join('');
      }
      setSliderPosition(50);
    });
  });

  /* ------------------------------------------------------------------------
     3. Package Pre-Selection into Quote Form
     ------------------------------------------------------------------------ */
  const packageSelect = document.getElementById('packageSelect');
  const fieldName = document.getElementById('fieldName');

  document.querySelectorAll('[data-select-package]').forEach((el) => {
    el.addEventListener('click', () => {
      const pkg = el.getAttribute('data-select-package');
      if (packageSelect && pkg) {
        for (const opt of packageSelect.options) {
          if (opt.value === pkg) {
            packageSelect.value = pkg;
            break;
          }
        }
      }
      setTimeout(() => fieldName?.focus({ preventScroll: true }), 450);
    });
  });

  /* ------------------------------------------------------------------------
     4. Fieldwork Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = btn.getAttribute('data-lightbox') || '';
      lightboxImg.alt = btn.getAttribute('data-caption') || 'Leak Busters AZ project photo';
      lightboxCaption.textContent = btn.getAttribute('data-caption') || '';
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     5. Interactive Quote Form & Mailto Handoff
     ------------------------------------------------------------------------ */
  const quoteForm = document.getElementById('quoteForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessDetail = document.getElementById('formSuccessDetail');
  const mailtoHandoff = document.getElementById('mailtoHandoff');
  const resetFormBtn = document.getElementById('resetFormBtn');

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fieldName')?.value.trim() || '';
    const email = document.getElementById('fieldEmail')?.value.trim() || '';
    const phone = document.getElementById('fieldPhone')?.value.trim() || '';
    const address = document.getElementById('fieldAddress')?.value.trim() || '';
    const subject = document.getElementById('fieldSubject')?.value.trim() || '';
    const message = document.getElementById('fieldMessage')?.value.trim() || '';
    const pkg = packageSelect?.value || 'Leak Detection Quote';

    if (!name) {
      document.getElementById('fieldName')?.focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('fieldEmail')?.focus();
      return;
    }

    const emailSubject = encodeURIComponent(`[Website Quote] ${pkg} — ${name}`);
    const emailBody = encodeURIComponent(
      `Service Requested: ${pkg}\n` +
      `Name: ${name}\n` +
      `Phone: ${phone || 'Not provided'}\n` +
      `Email: ${email}\n` +
      `Address: ${address || 'Not provided'}\n` +
      `Subject: ${subject || 'N/A'}\n\n` +
      `Message:\n${message || 'Please contact me to schedule.'}`
    );

    if (mailtoHandoff) {
      mailtoHandoff.href = `mailto:darren@leakbustersaz.com?cc=GotaLeak@LeakBustersaz.com&subject=${emailSubject}&body=${emailBody}`;
    }
    if (formSuccessDetail) {
      formSuccessDetail.textContent = `Thank you, ${name}! Your request for "${pkg}" is ready. Our Goodyear office is open Mon–Fri 9 AM–4 PM, or tap below to email or call (480) 489-7760 right away.`;
    }

    quoteForm.style.display = 'none';
    formSuccess?.classList.add('is-visible');
  });

  resetFormBtn?.addEventListener('click', () => {
    if (!quoteForm) return;
    quoteForm.reset();
    quoteForm.style.display = '';
    formSuccess?.classList.remove('is-visible');
  });

  /* ------------------------------------------------------------------------
     6. Gentle Scroll Reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
