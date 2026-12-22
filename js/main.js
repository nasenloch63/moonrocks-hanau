/* ==========================================================================
   Moonrock's Hanau — Ultraviolet Neon-Glass Interactive Engine
   - GPU Scroll Parallax for UV Chandelier Prism & Crystal Lattice Backdrop
   - Scroll-Activated Neon Ambiance Headings (.neon-heading.is-lit)
   - Live 7-Category / 89-Item QR-Aligned Speisekarte Board + Filter Pills
   - Auto-Highlighted Opening Hours, Radial Dark/Light Toggle, DE/EN, Lightbox
   Crafted by Naser Solutions
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    de: {
      'nav.lounge': 'Lounge',
      'nav.orderMenu': 'Speisekarte',
      'nav.gallery': 'Einblicke',
      'nav.reviews': 'Bewertungen',
      'nav.location': 'Standort',
      'hero.reviewsPill': '(25) · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Lounge · Café · Gaming',
      'hero.lead': '420-freundliche Lounge und Café-Bar in Hanau-Lamboy. Mini-Pancakes, Kaffee, Chocomel, Smoothies und Fingerfood — dazu PS5, FUN4FOUR, Darts, Boxer-Automat und Live-Fußball.',
      'hero.orderCta': 'Speisekarte & Bestellen',
      'hero.menuPreview': 'Alle Preise',
      'hero.trustLine': 'So–Do 15:00–02:00 · Fr & Sa 15:00–04:00 · WhatsApp +49 1521 2648876',
      'lounge.title': 'Die Lounge',
      'lounge.desc': 'UV-Kronleuchter, Samt-Booths, Bar und Gaming unter einem Dach in der Lamboystraße 18.',
      'lounge.c1Title': 'Smoke ’n Chill',
      'lounge.c1Text': 'Entspannte 420-freundliche Atmosphäre mit schwarzen Samt-Booths, Marmortischen, Kristall-Kronleuchter im UV-Licht und individueller Street-Art.',
      'lounge.c2Title': 'PlayStation 5 & FUN4FOUR',
      'lounge.c2Text': 'EA FC (FIFA) und UFC 5 auf PS5, interaktiver FUN4FOUR-Multiplayer-Touchtisch sowie Live-Fußball und WM-Spiele auf großen Screens.',
      'lounge.c3Title': 'Mini-Pancakes, Kaffee & Bar',
      'lounge.c3Text': 'Frische Mini-Pancakes ab 4,00 €, zehn Toppings, Smoothies, Siebträger-Kaffee, türkischer Çay, eiskaltes Chocomel und Fingerfood.',
      'lounge.c4Title': 'Darts, Boxer & Kiosk',
      'lounge.c4Text': 'Elektronischer Dartautomat, Boxer-Automat, Spielautomaten sowie Kiosk-Auswahl mit Snacks, RAW/OCB/Elements-Papers, Cones und PURIZE-Filtern.',
      'menu.title': 'Speisekarte',
      'menu.desc': 'Alle 7 Kategorien und 89 Originalpreise auf einen Blick — oder direkt am Tisch über unsere digitale QR-Speisekarte bestellen.',
      'menu.openSubpage': 'Zur Tischbestellung & Musikwunsch →',
      'menu.allLabel': 'Alle',
      'menu.itemsUnit': 'Artikel',
      'menu.qrTitle': 'Vor Ort an Tisch 1–15? Direkt per QR-Speisekarte bestellen',
      'menu.qrDesc': 'Wähle deine Drinks, Pancakes oder Snacks, hänge optional direkt deinen Musikwunsch für die Lounge an und schicke alles per WhatsApp an unser Team.',
      'menu.qrBtn': 'Digitale Speisekarte öffnen',
      'menu.musicBtn': '🎵 Musikvorschlag',
      'gallery.title': 'Einblicke',
      'gallery.desc': 'Originalaufnahmen direkt aus der Lamboystraße 18.',
      'gallery.vipTitle': 'Zu Besuch: Azzi Memo & Schjar',
      'gallery.vipText': 'Stammgäste aus Hanau, Freunde nach Feierabend oder prominenter Besuch wie @azzimemo und @schjar — im Moonrock\'s trifft man sich entspannt auf Augenhöhe.',
      'reviews.title': 'Bewertungen',
      'reviews.summary': '25 Bewertungen auf Google',
      'reviews.mapsCta': 'Auf Google Maps ansehen',
      'reviews.verified': 'Verifizierte Rezension',
      'location.title': 'Standort & Kontakt',
      'location.desc': 'Lamboystraße 18 in Hanau-Lamboy — komm einfach vorbei, bestell direkt am Tisch oder schreib uns per WhatsApp & Instagram.',
      'location.copy': 'Kopieren',
      'location.hoursTitle': 'Öffnungszeiten',
      'location.hoursSunThu': 'Sonntag – Donnerstag',
      'location.hoursFriSat': 'Freitag & Samstag',
      'location.whatsappLabel': 'Telefon & WhatsApp-Tischbestellung',
      'location.mapsBtn': 'Route in Google Maps',
      'faq.title': 'Häufige Fragen',
      'faq.q1': 'Was erwartet mich im Moonrock\'s Hanau?',
      'faq.a1': 'Eine 420-freundliche Smoke ’n Chill Lounge mit Café-Bar in der Lamboystraße 18. Vor Ort gibt es frische Mini-Pancakes, Fingerfood, Siebträger-Kaffee, Çay, Chocomel, Smoothies sowie PS5, FUN4FOUR, Darts, Boxer-Automat und Live-Fußball.',
      'faq.q2': 'Wie funktioniert die digitale Speisekarte & Musikwunsch?',
      'faq.a2': 'Über unsere Speisekarten-Unterseite wählst du direkt an Tisch 1–15 deine Drinks, Pancakes oder Snacks aus, fügst auf Wunsch direkt einen Song für die Lounge hinzu und sendest die fertige Bestellung per WhatsApp an die Bar.',
      'faq.q3': 'Wann hat Moonrock\'s Hanau geöffnet?',
      'faq.a3': 'Sonntag bis Donnerstag von 15:00 bis 02:00 Uhr sowie Freitag und Samstag von 15:00 bis 04:00 Uhr. Tagesaktuelle Specials und Fußball-Termine posten wir zusätzlich auf @moonrockshanau.',
      'faq.q4': 'Wie erreiche ich Moonrock\'s Hanau?',
      'faq.a4': 'Direkt in Hanau-Lamboy in der Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — schnell erreichbar aus der Innenstadt und dem gesamten Main-Kinzig-Kreis.',
      'footer.tagline': 'Lamboystraße 18, 63452 Hanau · +49 1521 2648876',
      'footer.imprint': 'Impressum',
      'footer.privacy': 'Datenschutz',
      'footer.credit': 'Website by',
      'toast.copiedAddress': 'Adresse kopiert: Lamboystraße 18, 63452 Hanau'
    },
    en: {
      'nav.lounge': 'Lounge',
      'nav.orderMenu': 'Menu',
      'nav.gallery': 'Gallery',
      'nav.reviews': 'Reviews',
      'nav.location': 'Location',
      'hero.reviewsPill': '(25) · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Lounge · Café · Gaming',
      'hero.lead': '420-friendly lounge and café bar in Hanau-Lamboy. Fresh mini pancakes, coffee, chilled Chocomel, smoothies and finger food — plus PS5, FUN4FOUR, darts, punching machine and live football.',
      'hero.orderCta': 'Menu & Table Order',
      'hero.menuPreview': 'All Prices',
      'hero.trustLine': 'Sun–Thu 15:00–02:00 · Fri & Sat 15:00–04:00 · WhatsApp +49 1521 2648876',
      'lounge.title': 'The Lounge',
      'lounge.desc': 'UV crystal chandelier, velvet booths, bar and gaming under one roof at Lamboystraße 18.',
      'lounge.c1Title': 'Smoke ’n Chill',
      'lounge.c1Text': 'Laid-back 420-friendly atmosphere with black velvet booths, marble tables, UV crystal chandelier lighting and custom street art murals.',
      'lounge.c2Title': 'PlayStation 5 & FUN4FOUR',
      'lounge.c2Text': 'EA FC (FIFA) and UFC 5 on PS5, interactive FUN4FOUR multiplayer touch table plus live football and tournament screenings.',
      'lounge.c3Title': 'Mini Pancakes, Coffee & Bar',
      'lounge.c3Text': 'Fresh mini pancakes from €4.00, ten toppings, fruit smoothies, portafilter coffee, Turkish çay, ice-cold Chocomel and finger food.',
      'lounge.c4Title': 'Darts, Boxer & Kiosk',
      'lounge.c4Text': 'Electronic dartboard, Boxer punching machine, gaming cabinets plus kiosk snacks, RAW/OCB/Elements papers, cones and PURIZE filters.',
      'menu.title': 'Menu',
      'menu.desc': 'All 7 categories and 89 verified prices at a glance — or order straight from your table via our digital QR menu.',
      'menu.openSubpage': 'Open Table Order & Song Request →',
      'menu.allLabel': 'All',
      'menu.itemsUnit': 'items',
      'menu.qrTitle': 'Sitting at Table 1–15? Order directly via our digital QR menu',
      'menu.qrDesc': 'Pick your drinks, pancakes or snacks, optionally attach your song request for the lounge, and send everything straight to our team on WhatsApp.',
      'menu.qrBtn': 'Open Digital Menu',
      'menu.musicBtn': '🎵 Song Request',
      'gallery.title': 'Gallery',
      'gallery.desc': 'Original photos straight from Lamboystraße 18.',
      'gallery.vipTitle': 'Visiting: Azzi Memo & Schjar',
      'gallery.vipText': 'Local regulars from Hanau, friends after work, or VIP guests like @azzimemo and @schjar — everyone meets on equal footing at Moonrock\'s.',
      'reviews.title': 'Reviews',
      'reviews.summary': '25 reviews on Google',
      'reviews.mapsCta': 'View on Google Maps',
      'reviews.verified': 'Verified Review',
      'location.title': 'Location & Contact',
      'location.desc': 'Lamboystraße 18 in Hanau-Lamboy — drop by anytime, order right from your table, or reach us on WhatsApp & Instagram.',
      'location.copy': 'Copy',
      'location.hoursTitle': 'Opening Hours',
      'location.hoursSunThu': 'Sunday – Thursday',
      'location.hoursFriSat': 'Friday & Saturday',
      'location.whatsappLabel': 'Phone & WhatsApp Table Orders',
      'location.mapsBtn': 'Directions on Google Maps',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'What can I expect at Moonrock\'s Hanau?',
      'faq.a1': 'A 420-friendly Smoke ’n Chill lounge and café bar at Lamboystraße 18 with fresh mini pancakes, finger food, portafilter coffee, Turkish tea, Chocomel, smoothies, plus PS5, FUN4FOUR, darts, a Boxer punching machine and live football.',
      'faq.q2': 'How do the digital menu & song requests work?',
      'faq.a2': 'On our digital menu page you pick your drinks, pancakes or snacks for Tables 1–15, optionally attach a song request for the lounge speakers, and send the prepared order straight to our bar via WhatsApp.',
      'faq.q3': 'When is Moonrock\'s Hanau open?',
      'faq.a3': 'Sunday through Thursday from 15:00 to 02:00 and Friday & Saturday from 15:00 to 04:00. Daily specials and football fixtures are also posted on @moonrockshanau.',
      'faq.q4': 'How do I get to Moonrock\'s Hanau?',
      'faq.a4': 'Right in Hanau-Lamboy at Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — easy to reach from central Hanau and across the Main-Kinzig region.',
      'footer.tagline': 'Lamboystraße 18, 63452 Hanau · +49 1521 2648876',
      'footer.imprint': 'Imprint',
      'footer.privacy': 'Privacy',
      'footer.credit': 'Website by',
      'toast.copiedAddress': 'Address copied: Lamboystraße 18, 63452 Hanau'
    }
  };

  let currentLang = 'de';
  let activeMenuCat = 'all';
  let toastTimer = null;

  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Render QR-Aligned Speisekarte Board (7 Categories, 89 Real Items) */
  function renderMenuSection() {
    const data = window.MOONROCKS_MENU;
    const filterBar = document.getElementById('menuFilterBar');
    const grid = document.getElementById('menuGrid');
    if (!data || !filterBar || !grid) return;

    const totalItems = data.categories.reduce((acc, c) => acc + c.items.length, 0);
    const allLabel = I18N[currentLang]['menu.allLabel'] || 'Alle';
    const itemsUnit = I18N[currentLang]['menu.itemsUnit'] || 'Artikel';

    // Category filter pills
    const pillsHtml = [
      `<button type="button" class="menu-pill${activeMenuCat === 'all' ? ' is-active' : ''}" data-cat="all" role="tab" aria-selected="${activeMenuCat === 'all'}">${escapeHtml(allLabel)} <span class="menu-pill-count tabular-num">(${totalItems})</span></button>`
    ];

    data.categories.forEach((cat) => {
      const label = cat.title[currentLang] || cat.title.de;
      const isActive = activeMenuCat === cat.id;
      pillsHtml.push(
        `<button type="button" class="menu-pill${isActive ? ' is-active' : ''}" data-cat="${cat.id}" role="tab" aria-selected="${isActive}">${escapeHtml(label)} <span class="menu-pill-count tabular-num">${cat.items.length}</span></button>`
      );
    });
    filterBar.innerHTML = pillsHtml.join('');

    // Reorder for visual balance on desktop when "all" is selected:
    // Row 1: Pancakes (11) | Heiße Getränke (8)
    // Row 2: Protein & Smoothies (9) | Speisen & Fingerfood (9)
    // Row 3: Softdrinks & Säfte (19, wide 2-col)
    // Row 4: Snacks & Kiosk (24, wide 2-col)
    // Row 5: Alkoholische Getränke (9, wide 2-col so ZERO half-empty bottom row!)
    const orderedIds = ['cat1', 'cat3', 'cat4', 'cat6', 'cat5', 'cat2', 'cat7'];
    const orderedCats = orderedIds
      .map((id) => data.categories.find((c) => c.id === id))
      .filter(Boolean);

    grid.classList.toggle('is-filtered', activeMenuCat !== 'all');
    grid.innerHTML = orderedCats
      .map((cat) => {
        const heading = cat.heading[currentLang] || cat.heading.de;
        const isWide = cat.wide || cat.id === 'cat7';
        const hidden = activeMenuCat !== 'all' && activeMenuCat !== cat.id;
        const rowsHtml = cat.items
          .map((item) => {
            const badges = [];
            if (item.bestseller) badges.push('<span class="badge-best">Bestseller</span>');
            if (item.isNew) badges.push('<span class="badge-new">NEU</span>');
            const noteHtml = item.desc
              ? `<span class="menu-item-note">${escapeHtml(item.desc)}</span>`
              : '';
            return `
              <li class="menu-item">
                <div class="menu-item-top">
                  <span class="menu-item-name">${escapeHtml(item.name)}${badges.join('')}</span>
                  <span class="menu-leader" aria-hidden="true"></span>
                  <span class="menu-price tabular-num">${escapeHtml(data.formatEuro(item.price, item.pricePrefix))}</span>
                </div>
                ${noteHtml}
              </li>`;
          })
          .join('');

        return `
          <article class="menu-cat-card glass-surface${isWide ? ' is-wide' : ''}${hidden ? ' is-hidden' : ''}" data-cat-card="${cat.id}">
            <div class="menu-cat-head">
              <h3 class="menu-cat-title">${escapeHtml(heading)}</h3>
              <span class="menu-cat-meta tabular-num">${cat.items.length} ${escapeHtml(itemsUnit)}</span>
            </div>
            <ul class="menu-items" role="list">${rowsHtml}</ul>
          </article>`;
      })
      .join('');

    filterBar.querySelectorAll('.menu-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeMenuCat = btn.getAttribute('data-cat') || 'all';
        renderMenuSection();
      });
    });
  }

  /* Highlight Today's Opening Hours Row */
  function initOpeningHours() {
    const today = String(new Date().getDay());
    document.querySelectorAll('.hours-row[data-days]').forEach((row) => {
      const days = (row.getAttribute('data-days') || '').split(',');
      row.classList.toggle('is-today', days.includes(today));
    });
  }

  /* Auto-Hiding Header, Scroll Progress Beam & GPU Chandelier Parallax */
  function initScrollChrome() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    const lattice = document.getElementById('uvCrystalLattice');
    const travelGlow = document.getElementById('uvTravelGlow');
    const prismRays = document.getElementById('uvPrismRays');
    const heroVisual = document.getElementById('heroVisual');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / docH));

      if (bar) bar.style.transform = `scaleX(${progress})`;
      if (header) {
        if (y > 140 && y > lastY + 8) header.classList.add('is-hidden');
        else if (y < lastY - 6 || y < 90) header.classList.remove('is-hidden');
      }

      if (!reducedMotion) {
        if (lattice) {
          lattice.style.transform = `translate3d(0, ${(-progress * 135).toFixed(1)}px, 0)`;
        }
        if (travelGlow) {
          const glowY = -10 + progress * 68;
          const glowX = Math.sin(progress * Math.PI) * 8;
          travelGlow.style.transform = `translate3d(${glowX.toFixed(1)}%, ${glowY.toFixed(1)}vh, 0)`;
        }
        if (prismRays) {
          prismRays.style.transform = `translate3d(${(-progress * 18).toFixed(1)}px, ${(-progress * 44).toFixed(1)}px, 0)`;
        }
        if (heroVisual && window.innerWidth >= 1024) {
          const heroP = Math.min(1, y / Math.max(1, window.innerHeight));
          heroVisual.style.transform = `translate3d(0, ${(-heroP * 26).toFixed(1)}px, 0)`;
        } else if (heroVisual) {
          heroVisual.style.transform = '';
        }
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* Scroll-Activated Neon Ambiance Headings */
  function initNeonHeadings() {
    const headings = Array.from(document.querySelectorAll('.neon-heading'));
    if (!headings.length) return;
    if (!('IntersectionObserver' in window)) {
      headings.forEach((h) => h.classList.add('is-lit'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-lit');
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px' }
    );
    headings.forEach((h) => io.observe(h));
  }

  /* Radial View-Transition Theme Toggle */
  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    function applyTheme(next) {
      document.documentElement.setAttribute('data-theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#07050C' : '#F9F7FC');
      try { localStorage.setItem('moonrocks_theme', next); } catch (e) {}
    }

    let transitioning = false;
    btn.addEventListener('click', (e) => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';

      if (transitioning || typeof document.startViewTransition !== 'function') {
        applyTheme(next);
        return;
      }

      const rect = btn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      transitioning = true;
      const transition = document.startViewTransition(() => applyTheme(next));
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 420,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      }).catch(() => {});
      transition.finished.finally(() => { transitioning = false; });
    });
  }

  /* Bilingual DE / EN Switcher */
  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    const sw = document.querySelector('[data-lang-switch]');
    if (sw) {
      sw.setAttribute('data-active', lang);
      sw.querySelectorAll('.lang-btn').forEach((b) => {
        const active = b.getAttribute('data-lang') === lang;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
    renderMenuSection();
    try { localStorage.setItem('moonrocks_lang', lang); } catch (e) {}
  }

  function initLangSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });
    try {
      const saved = localStorage.getItem('moonrocks_lang');
      if (saved === 'en' || saved === 'de') {
        applyLanguage(saved);
        return;
      }
    } catch (e) {}
    renderMenuSection();
  }

  /* Mobile Drawer */
  function initMobileDrawer() {
    const openBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileDrawerClose');
    const drawer = document.getElementById('mobileDrawer');
    if (!openBtn || !drawer) return;

    function setOpen(state) {
      drawer.classList.toggle('is-open', state);
      drawer.setAttribute('aria-hidden', state ? 'false' : 'true');
      openBtn.setAttribute('aria-expanded', state ? 'true' : 'false');
      document.body.style.overflow = state ? 'hidden' : '';
    }

    openBtn.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.addEventListener('click', (e) => { if (e.target === drawer) setOpen(false); });
    drawer.querySelectorAll('[data-close-drawer]').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* Lightbox */
  function initLightbox() {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lbImg');
    const closeBtn = document.getElementById('lbClose');
    const prevBtn = document.getElementById('lbPrev');
    const nextBtn = document.getElementById('lbNext');
    if (!lb || !img) return;

    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    let idx = 0;

    function show(i) {
      idx = (i + triggers.length) % triggers.length;
      img.src = triggers[idx].getAttribute('data-lightbox-src');
      img.alt = triggers[idx].getAttribute('data-lightbox-alt') || '';
    }
    function open(i) {
      show(i);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((t, i) => t.addEventListener('click', () => open(i)));
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => show(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* Interruptible FAQ Accordion */
  function initFaq() {
    const items = Array.from(document.querySelectorAll('#faqList .faq-item'));
    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          const b = other.querySelector('.faq-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* Address Copy */
  function initCopy() {
    const copyBtn = document.getElementById('copyAddressBtn');
    if (!copyBtn) return;
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.getAttribute('data-copy') || 'Lamboystraße 18, 63452 Hanau';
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
      showToast(I18N[currentLang]['toast.copiedAddress']);
    });
  }

  /* Legal Modals */
  function initLegalModals() {
    const modal = document.getElementById('legalModal');
    const title = document.getElementById('legalModalTitle');
    const body = document.getElementById('legalModalBody');
    const closeBtn = document.getElementById('legalModalClose');
    if (!modal || !title || !body) return;

    const CONTENT = {
      impressum: {
        de: {
          title: 'Impressum',
          html: `
            <h3>Angaben gemäß § 5 DDG</h3>
            <p><strong>Moonrock's Hanau</strong><br>Lamboystraße 18<br>63452 Hanau, Deutschland</p>
            <h3>Kontakt &amp; Social Media</h3>
            <p>Telefon / WhatsApp: <a href="tel:+4915212648876">+49 1521 2648876</a><br>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a><br>Standort: <a href="https://maps.app.goo.gl/CaJfAu2ADyLgaD656" target="_blank" rel="noopener noreferrer">Google Maps Eintrag</a></p>
            <h3>Hinweis</h3>
            <p>Website erstellt von <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">Naser Solutions</a>. Vor finalem Livegang sind Betreibername/Firma, Rechtsform, E-Mail-Adresse und ggf. Umsatzsteuer-ID zu ergänzen.</p>
          `
        },
        en: {
          title: 'Imprint',
          html: `
            <h3>Information pursuant to § 5 DDG</h3>
            <p><strong>Moonrock's Hanau</strong><br>Lamboystraße 18<br>63452 Hanau, Germany</p>
            <h3>Contact &amp; Social</h3>
            <p>Phone / WhatsApp: <a href="tel:+4915212648876">+49 1521 2648876</a><br>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a><br>Location: <a href="https://maps.app.goo.gl/CaJfAu2ADyLgaD656" target="_blank" rel="noopener noreferrer">Google Maps Listing</a></p>
            <h3>Notice</h3>
            <p>Website crafted by <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">Naser Solutions</a>. Full operator legal details should be finalized prior to production domain launch.</p>
          `
        }
      },
      datenschutz: {
        de: {
          title: 'Datenschutz',
          html: `
            <h3>1. Allgemeine Hinweise</h3>
            <p>Diese Website speichert keinerlei personenbezogene Daten in eigenen Datenbanken und nutzt keine Werbe-Tracker.</p>
            <h3>2. Tischbestellung über WhatsApp</h3>
            <p>Auf der Speisekarten-Unterseite werden Bestellungen ausschließlich lokal im Browser zusammengestellt und erst nach aktivem Klick über WhatsApp an die offizielle Moonrock’s-Nummer übermittelt.</p>
            <h3>3. Lokale Einstellungen &amp; Externe Dienste</h3>
            <p>Nur Sprache (DE/EN) und Farbmodus (Dark/Light) werden lokal im Browser gespeichert. Beim Laden von Google Maps oder Öffnen von Instagram/WhatsApp gelten die Datenschutzrichtlinien der jeweiligen Anbieter.</p>
          `
        },
        en: {
          title: 'Privacy Policy',
          html: `
            <h3>1. General Notice</h3>
            <p>This website does not store personal user data in backend databases and uses no advertising trackers.</p>
            <h3>2. WhatsApp Table Orders</h3>
            <p>On the digital menu page, orders are composed locally in your browser and transmitted via WhatsApp only when you actively send them.</p>
            <h3>3. Local Preferences &amp; External Services</h3>
            <p>Only language (DE/EN) and color theme (Dark/Light) are saved in browser localStorage. External links and Google Maps are governed by their providers' privacy policies.</p>
          `
        }
      }
    };

    function open(kind) {
      const entry = CONTENT[kind]?.[currentLang] || CONTENT[kind]?.de;
      if (!entry) return;
      title.textContent = entry.title;
      body.innerHTML = entry.html;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', () => open(btn.getAttribute('data-modal')));
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  /* GPU Scroll Reveal (Guaranteed Visibility on Scroll & Anchor Jumps) */
  function initReveals() {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const headings = Array.from(document.querySelectorAll('.neon-heading'));

    function sweep() {
      const cutoff = window.innerHeight * 1.08;
      els.forEach((el) => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < cutoff) {
          el.classList.add('is-in');
        }
      });
      headings.forEach((h) => {
        if (!h.classList.contains('is-lit') && h.getBoundingClientRect().top < cutoff) {
          h.classList.add('is-lit');
        }
      });
    }

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      headings.forEach((h) => h.classList.add('is-lit'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );
    els.forEach((el) => io.observe(el));

    window.addEventListener('scroll', sweep, { passive: true });
    sweep();
    setTimeout(sweep, 260);
  }

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initOpeningHours();
  initScrollChrome();
  initNeonHeadings();
  initThemeToggle();
  initLangSwitch();
  initMobileDrawer();
  initLightbox();
  initFaq();
  initCopy();
  initLegalModals();
  initReveals();
})();
