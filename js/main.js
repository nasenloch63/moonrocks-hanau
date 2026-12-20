/* ==========================================================================
   MOONROCKS HANAU — Cosmic Warp Shader & YasinUI Motion Engine
   60fps GPU-only scroll choreography, pointer-reactive silk warp canvas,
   radial circular Dark/Light View Transition, sliding spring SegmentedControl,
   Lightbox Prev/Next browsing, and Instagram DM inquiry helper.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 1. Hero Single Clean Entrance
  const hero = document.getElementById('hero');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (hero) hero.setAttribute('data-enter', 'ready');
    });
  });

  // 2. Signature Hero Moment: Pointer-Reactive Cosmic Warp Canvas (Haze & Chill inspired)
  const warpCanvas = document.getElementById('cosmic-warp');
  if (warpCanvas && warpCanvas.getContext) {
    const ctx = warpCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.45;
    let smoothX = 0.5;
    let smoothY = 0.45;
    let heroVisible = true;
    let rafId = 0;

    const resize = () => {
      const rect = warpCanvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      // Low-res fluid canvas upscaled smoothly by GPU for silky 60fps with tiny CPU footprint
      width = Math.max(240, Math.round(rect.width * 0.35));
      height = Math.max(180, Math.round(rect.height * 0.35));
      warpCanvas.width = width;
      warpCanvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (!heroVisible || !hero) return;
      const r = hero.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      pointerX = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
      pointerY = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.max(1, r.height)));
    }, { passive: true });

    if ('IntersectionObserver' in window && hero) {
      const heroIO = new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (heroVisible && !rafId) rafId = requestAnimationFrame(draw);
      }, { threshold: 0.02 });
      heroIO.observe(hero);
    }

    const orbs = [
      { bx: 0.24, by: 0.3, r: 0.58, color: 'rgba(109, 40, 217, 0.52)', sx: 0.28, sy: 0.22, p: 0.0 },
      { bx: 0.72, by: 0.62, r: 0.52, color: 'rgba(229, 192, 123, 0.24)', sx: -0.22, sy: 0.26, p: 2.1 },
      { bx: 0.56, by: 0.24, r: 0.44, color: 'rgba(232, 67, 147, 0.22)', sx: 0.2, sy: -0.24, p: 4.0 },
      { bx: 0.38, by: 0.76, r: 0.48, color: 'rgba(139, 92, 246, 0.34)', sx: -0.18, sy: -0.19, p: 5.2 },
    ];

    const draw = (now) => {
      rafId = 0;
      if (!heroVisible || !ctx || width === 0 || height === 0) return;

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;
      const t = now * 0.00035;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const pxShift = (smoothX - 0.5) * width * 0.14;
      const pyShift = (smoothY - 0.5) * height * 0.12;
      const dim = Math.max(width, height);

      for (const orb of orbs) {
        const cx = orb.bx * width + Math.sin(t + orb.p) * width * 0.1 + pxShift * (orb.sx * 2.2);
        const cy = orb.by * height + Math.cos(t * 0.85 + orb.p) * height * 0.09 + pyShift * (orb.sy * 2.2);
        const rad = dim * orb.r;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, '0.08)'));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
  }

  // 3. Radial Circular Dark/Light Theme Switch (View Transitions API)
  const themeBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme-color');

  const applyTheme = (isDark) => {
    document.documentElement.classList.toggle('dark', isDark);
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#07060B' : '#FAF9FC');
    try { localStorage.setItem('moonrocks-theme', isDark ? 'dark' : 'light'); } catch (e) {}
  };

  themeBtn?.addEventListener('click', (e) => {
    const nextDark = !document.documentElement.classList.contains('dark');
    if (typeof document.startViewTransition !== 'function') {
      applyTheme(nextDark);
      return;
    }
    const rect = themeBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme(nextDark));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  });

  // 4. Unified 60fps Scroll Loop: Progress Bar, Auto-Hide Navbar, Inner-Photo Parallax, Mobile Dock
  const progressBar = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  const mobileDock = document.getElementById('mobile-dock');
  const locationSection = document.getElementById('standort');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
    el,
    speed: parseFloat(el.getAttribute('data-parallax') || '18'),
  }));

  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scale3d(${progress.toFixed(4)}, 1, 1)`;
    }

    if (header) {
      const delta = scrollY - lastScrollY;
      if (scrollY > 120 && delta > 6) {
        header.classList.add('is-hidden');
        setLangMenu(false);
      } else if (delta < -6 || scrollY <= 80) {
        header.classList.remove('is-hidden');
      }
    }

    if (mobileDock && window.innerWidth < 768) {
      let hideForLocation = false;
      if (locationSection) {
        const r = locationSection.getBoundingClientRect();
        hideForLocation = r.top < window.innerHeight * 0.72;
      }
      mobileDock.classList.toggle('is-visible', scrollY > 440 && !hideForLocation);
    } else if (mobileDock) {
      mobileDock.classList.remove('is-visible');
    }

    lastScrollY = scrollY;

    const vh = window.innerHeight;
    const isMobile = window.innerWidth < 768;
    for (const item of parallaxEls) {
      const parent = item.el.parentElement;
      if (!parent) continue;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom < -60 || rect.top > vh + 60) continue;
      const norm = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.7);
      const maxBleed = Math.max(5, rect.height * 0.035);
      const amp = Math.min(maxBleed, isMobile ? item.speed * 0.45 : item.speed);
      const y = Math.max(-amp, Math.min(amp, norm * amp));
      item.el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale3d(1.07, 1.07, 1)`;
    }
  };

  const requestScrollTick = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  };

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateScroll();

  // 5. IntersectionObserver for Masked Headings, Rules & Staggered Reveals
  const observed = document.querySelectorAll('.reveal, .observe');
  if ('IntersectionObserver' in window) {
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            revealIO.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    observed.forEach((el) => revealIO.observe(el));
  } else {
    observed.forEach((el) => el.classList.add('is-inview'));
  }

  // 6. Scroll-Spy Active Nav Link
  const navLinks = Array.from(document.querySelectorAll('#nav-links a'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spyIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
        }
      },
      { rootMargin: '-36% 0px -54% 0px' }
    );
    sections.forEach((s) => spyIO.observe(s));
  }

  // 7. Sliding Spring SegmentedControl (Menu + Stage Image Sync)
  const menuStageImgs = Array.from(document.querySelectorAll('.menu-stage__img'));
  const positionThumb = (group) => {
    const thumb = group.querySelector('.segmented__thumb');
    const active = group.querySelector('.segmented__btn[aria-selected="true"]');
    if (!thumb || !active) return;
    const gRect = group.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    thumb.style.width = `${aRect.width}px`;
    thumb.style.transform = `translate3d(${aRect.left - gRect.left - group.clientLeft}px, 0, 0)`;
  };

  const segmentedGroups = Array.from(document.querySelectorAll('[data-segmented]'));
  segmentedGroups.forEach((group) => {
    const buttons = Array.from(group.querySelectorAll('.segmented__btn'));
    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('aria-controls');
        buttons.forEach((b) => {
          b.setAttribute('aria-selected', String(b === btn));
          const pid = b.getAttribute('aria-controls');
          const panel = pid ? document.getElementById(pid) : null;
          if (panel) panel.classList.toggle('is-active', pid === targetId);
        });
        menuStageImgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
        positionThumb(group);
      });
    });
    positionThumb(group);
  });

  const syncAllThumbs = () => segmentedGroups.forEach(positionThumb);
  window.addEventListener('resize', syncAllThumbs, { passive: true });
  window.addEventListener('moonrocks:langchange', () => requestAnimationFrame(syncAllThumbs));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllThumbs);
  }

  // 8. Interruptible FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const open = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', String(!open));
      trigger.setAttribute('aria-expanded', String(!open));
    });
  });

  // 9. Spring Mobile Navigation Drawer
  const navToggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('mobile-drawer-close');

  const setDrawer = (open) => {
    if (!drawer || !navToggle) return;
    drawer.setAttribute('data-open', String(open));
    drawer.inert = !open;
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      header?.classList.remove('is-hidden');
      drawerClose?.focus();
    }
  };

  navToggle?.addEventListener('click', () => setDrawer(true));
  drawerClose?.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // 10. Tactile CopyButton + Dust Toast
  const tr = (key, vars) => (window.moonrocksI18n ? window.moonrocksI18n.t(key, vars) : key);
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.setAttribute('data-open', 'true');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.setAttribute('data-open', 'false'), 2400);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy') || '';
      const msg = btn.getAttribute('data-toast') || tr('loc.copied');
      await copyText(val);
      btn.classList.add('is-copied');
      const label = btn.querySelector('span');
      if (label) label.textContent = tr('loc.copied');
      showToast(msg);
      setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = tr('loc.copy');
      }, 1800);
    });
  });

  // 11. Instagram DM Inquiry Helper (Copies formatted message + opens @moonrockshanau)
  const inquiryForm = document.getElementById('inquiry-form');
  inquiryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const sel = document.getElementById('inquiry-topic');
    const topic = sel?.options[sel.selectedIndex]?.textContent?.trim() || 'Lounge';
    const name = document.getElementById('inquiry-name')?.value.trim() || 'Gast';
    const guests = document.getElementById('inquiry-guests')?.value.trim() || '';
    const notes = document.getElementById('inquiry-notes')?.value.trim() || '';

    const lines = [
      tr('dm.greeting', { name }),
      tr('dm.topic', { topic }),
    ];
    if (guests) lines.push(tr('dm.guests', { guests }));
    if (notes) lines.push(tr('dm.notes', { notes }));
    lines.push(tr('dm.thanks'));

    await copyText(lines.join('\n'));
    showToast(tr('loc.toastMsg'));
    window.open('https://www.instagram.com/moonrockshanau/', '_blank', 'noopener,noreferrer');
  });

  // 12. Lightbox (with Prev/Next + Counter + Keyboard) & Legal Modals
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const legalModal = document.getElementById('legal-modal');
  const legalContent = document.getElementById('legal-content');
  const legalClose = document.getElementById('legal-close');

  let lbList = [];
  let lbIdx = -1;

  const setModal = (el, open) => {
    if (!el) return;
    el.setAttribute('data-open', String(open));
    el.setAttribute('aria-hidden', String(!open));
    el.inert = !open;
    if (open) el.removeAttribute('inert');
    else el.setAttribute('inert', '');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  const renderLb = (idx) => {
    if (!lightboxImg || !lbList.length) return;
    lbIdx = (idx + lbList.length) % lbList.length;
    const item = lbList[lbIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    const multi = lbList.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
    if (lightboxCounter) {
      lightboxCounter.hidden = !multi;
      lightboxCounter.textContent = multi ? `${lbIdx + 1} / ${lbList.length}` : '';
    }
  };

  const galleryTriggers = Array.from(document.querySelectorAll('.js-lightbox'));
  galleryTriggers.forEach((trigger, i) => {
    trigger.addEventListener('click', () => {
      lbList = galleryTriggers.map((el) => ({
        src: el.getAttribute('data-src') || '',
        alt: el.getAttribute('data-alt') || '',
      })).filter((x) => x.src);
      renderLb(i);
      setModal(lightbox, true);
      lightboxClose?.focus();
    });
  });

  lightboxPrev?.addEventListener('click', (e) => { e.stopPropagation(); renderLb(lbIdx - 1); });
  lightboxNext?.addEventListener('click', (e) => { e.stopPropagation(); renderLb(lbIdx + 1); });
  lightboxClose?.addEventListener('click', () => setModal(lightbox, false));
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) setModal(lightbox, false); });

  document.getElementById('open-impressum')?.addEventListener('click', () => {
    if (legalContent) legalContent.innerHTML = tr('legal.imprint');
    setModal(legalModal, true);
    legalClose?.focus();
  });
  document.getElementById('open-datenschutz')?.addEventListener('click', () => {
    if (legalContent) legalContent.innerHTML = tr('legal.privacy');
    setModal(legalModal, true);
    legalClose?.focus();
  });
  legalClose?.addEventListener('click', () => setModal(legalModal, false));
  legalModal?.addEventListener('click', (e) => { if (e.target === legalModal) setModal(legalModal, false); });

  // 13. Spring Language Dropdown (DE / EN)
  const langSwitch = document.getElementById('lang-switch');
  const langToggle = document.getElementById('lang-toggle');
  const langMenu = document.getElementById('lang-menu');

  function setLangMenu(open) {
    if (!langMenu || !langToggle) return;
    langMenu.setAttribute('data-open', String(open));
    langMenu.setAttribute('aria-hidden', String(!open));
    langMenu.inert = !open;
    if (open) langMenu.removeAttribute('inert');
    else langMenu.setAttribute('inert', '');
    langToggle.setAttribute('aria-expanded', String(open));
  }

  langToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    setLangMenu(langMenu?.getAttribute('data-open') !== 'true');
  });

  document.querySelectorAll('[data-lang-option]').forEach((opt) => {
    opt.addEventListener('click', () => {
      window.moonrocksI18n?.setLang(opt.getAttribute('data-lang-option') || 'de');
      setLangMenu(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (langSwitch && !langSwitch.contains(e.target)) setLangMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setLangMenu(false);
      setDrawer(false);
      setModal(lightbox, false);
      setModal(legalModal, false);
      return;
    }
    if (lightbox?.getAttribute('data-open') === 'true' && lbList.length > 1) {
      if (e.key === 'ArrowLeft') renderLb(lbIdx - 1);
      if (e.key === 'ArrowRight') renderLb(lbIdx + 1);
    }
  });
});
