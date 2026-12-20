/* ==========================================================================
   Moonrock's Hanau — Clean Interactive Engine
   - Auto-Hiding Header + Scroll Progress Hairline
   - Radial View-Transition Theme Toggle (Dark / Light)
   - Bilingual DE / EN Switcher
   - VIP & Gallery Lightbox (Prev / Next / Escape)
   - Interruptible FAQ Accordion + Address Copy Toast + Legal Modals
   Crafted by Naser Solutions
   ========================================================================== */

(function () {
  'use strict';

  const I18N = {
    de: {
      'nav.lounge': 'Lounge',
      'nav.menu': 'Speisekarte',
      'nav.gallery': 'Einblicke',
      'nav.reviews': 'Bewertungen',
      'nav.location': 'Standort',
      'hero.reviewsPill': '(25) · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Lounge · Café · Gaming',
      'hero.lead': '420-freundliche Lounge und Café-Bar in Hanau-Lamboy. Frische Mini-Pancakes, Siebträger-Kaffee, Chocomel und Popcorn — dazu PlayStation 5, FUN4FOUR, Darts, Boxautomat und Live-Fußball.',
      'hero.menuCta': 'Zur Speisekarte',
      'lounge.title': 'Die Lounge',
      'lounge.desc': 'Lounge, Bar und Gaming unter einem Dach in der Lamboystraße 18 — ruhig, gepflegt und ohne Hektik.',
      'lounge.c1Title': 'Smoke ’n Chill',
      'lounge.c1Text': 'Entspannte 420-freundliche Atmosphäre mit schwarzen Samt-Booths, Marmortischen, Kronleuchter und individueller Street-Art an den Wänden.',
      'lounge.c2Title': 'PlayStation 5 & FUN4FOUR',
      'lounge.c2Text': 'EA FC (FIFA) und UFC 5 auf PS5, interaktiver FUN4FOUR-Multiplayer-Touchtisch sowie Live-Fußball und WM-Spiele auf großen Screens.',
      'lounge.c3Title': 'Mini-Pancakes, Kaffee & Bar',
      'lounge.c3Text': 'Frisch gebackene Mini-Pancakes mit Nutella und Früchten, warmes Popcorn, Siebträger-Kaffee, türkischer Çay und eiskaltes Chocomel.',
      'lounge.c4Title': 'Darts, Boxer & Automaten',
      'lounge.c4Text': 'Elektronischer Dartautomat, Boxer-Automat, Spielautomaten sowie eigene Snack-Automaten mit Import-Sweets, Yogurette, Milka und RAW-Zubehör.',
      'menu.title': 'Speisekarte',
      'menu.desc': 'Alles auf einen Blick — frisch an der Bar zubereitet und eiskalt serviert.',
      'menu.tabSweets': 'Sweets & Food',
      'menu.tabHot': 'Kaffee & Tee',
      'menu.tabCold': 'Cold Drinks',
      'menu.honestNote': 'Faire Preise direkt an der Bar · Tagesaktuelle Specials auf @moonrockshanau',
      'menu.s1Name': 'Mini-Pancakes (Poffertjes)',
      'menu.s1Desc': 'Warm mit Nutella, frischen Erdbeeren, Banane & Puderzucker',
      'menu.s2Name': 'Frisches Popcorn',
      'menu.s2Desc': 'Direkt aus der Popcorn-Maschine an der Bar',
      'menu.s3Name': 'Food & Fingerfood',
      'menu.s3Desc': 'Pizza, Burger, knusprige Pommes & Snacks',
      'menu.s4Name': 'Import-Sweets & Automaten',
      'menu.s4Desc': 'Yogurette, Milka, Kinder Bueno, M&M\'s & Import-Auswahl',
      'menu.h1Name': 'Espresso & Doppio',
      'menu.h1Desc': 'Frisch gemahlen aus der Siebträgermaschine',
      'menu.h2Name': 'Cappuccino & Latte Macchiato',
      'menu.h2Desc': 'Kräftiger Espresso mit feinem Milchschaum',
      'menu.h3Name': 'Türkischer Çay',
      'menu.h3Desc': 'Heiß im Tulpenglas mit Würfelzucker serviert',
      'menu.h4Name': 'Heiße Schokolade & Specials',
      'menu.h4Desc': 'Cremige Schokolade und wechselnde Bar-Empfehlungen',
      'menu.c1Name': 'Chocomel',
      'menu.c1Desc': 'Eiskalt direkt aus dem Kühlschrank',
      'menu.c2Name': 'Red Bull & Energy Drinks',
      'menu.c2Desc': 'Verschiedene Sorten eisgekühlt serviert',
      'menu.c3Name': 'Coca-Cola, Fanta, Sprite & Eistee',
      'menu.c3Desc': 'Klassische Softdrinks aus dem Getränkekühlschrank',
      'menu.c4Name': 'Alkoholfreie Lounge-Drinks',
      'menu.c4Desc': 'Erfrischende Säfte und Mix-Getränke',
      'gallery.title': 'Einblicke',
      'gallery.desc': 'Originalaufnahmen direkt aus der Lamboystraße 18.',
      'gallery.vipTitle': 'Zu Besuch: Azzi Memo & Schjar',
      'gallery.vipText': 'Stammgäste aus Hanau, Freunde nach Feierabend oder prominenter Besuch wie @azzimemo und @schjar — im Moonrock\'s trifft man sich entspannt auf Augenhöhe.',
      'reviews.title': 'Bewertungen',
      'reviews.summary': '25 Bewertungen auf Google',
      'reviews.mapsCta': 'Auf Google Maps ansehen',
      'reviews.verified': 'Verifizierte Rezension',
      'location.title': 'Standort & Kontakt',
      'location.desc': 'Lamboystraße 18 in Hanau-Lamboy — komm einfach vorbei oder schreib uns direkt auf Instagram.',
      'location.copy': 'Kopieren',
      'location.hoursTitle': 'Öffnungszeiten & Live-Updates',
      'location.hoursDesc': 'Aktuelle Öffnungszeiten, Live-Fußball-Termine und Specials teilen wir täglich in unseren Stories auf @moonrockshanau.',
      'location.mapsBtn': 'Route in Google Maps',
      'faq.title': 'Häufige Fragen',
      'faq.q1': 'Was erwartet mich im Moonrock\'s Hanau?',
      'faq.a1': 'Eine 420-freundliche Smoke ’n Chill Lounge mit Café-Bar in der Lamboystraße 18. Vor Ort gibt es frische Mini-Pancakes, Popcorn, Fingerfood, Siebträger-Kaffee, türkischen Çay, Chocomel sowie PS5, FUN4FOUR, Darts, Boxer-Automat und Live-Fußball.',
      'faq.q2': 'Muss ich vorher reservieren?',
      'faq.a2': 'Nein, du kannst jederzeit spontan vorbeikommen. Bei größeren Gruppen oder Top-Spielen schreib uns einfach kurz über @moonrockshanau auf Instagram.',
      'faq.q3': 'Wo sehe ich aktuelle Öffnungszeiten & Specials?',
      'faq.a3': 'Tagesaktuelle Öffnungszeiten, „Wir haben geöffnet“-Updates und Live-Fußball-Termine findest du in unseren Stories auf @moonrockshanau.',
      'faq.q4': 'Wie erreiche ich Moonrock\'s Hanau?',
      'faq.a4': 'Direkt in Hanau-Lamboy in der Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — schnell erreichbar aus der Innenstadt und dem gesamten Main-Kinzig-Kreis.',
      'footer.tagline': 'Lamboystraße 18, 63452 Hanau',
      'footer.imprint': 'Impressum',
      'footer.privacy': 'Datenschutz',
      'footer.credit': 'Website by',
      'toast.copiedAddress': 'Adresse kopiert: Lamboystraße 18, 63452 Hanau'
    },
    en: {
      'nav.lounge': 'Lounge',
      'nav.menu': 'Menu',
      'nav.gallery': 'Gallery',
      'nav.reviews': 'Reviews',
      'nav.location': 'Location',
      'hero.reviewsPill': '(25) · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Lounge · Café · Gaming',
      'hero.lead': '420-friendly lounge and café bar in Hanau-Lamboy. Fresh mini pancakes, portafilter coffee, chilled Chocomel and popcorn — plus PlayStation 5, FUN4FOUR, darts, punching machine and live football.',
      'hero.menuCta': 'View Menu',
      'lounge.title': 'The Lounge',
      'lounge.desc': 'Lounge, bar and gaming under one roof at Lamboystraße 18 — calm, clean and welcoming.',
      'lounge.c1Title': 'Smoke ’n Chill',
      'lounge.c1Text': 'Laid-back 420-friendly atmosphere with black velvet booths, marble tables, chandelier and custom street art murals.',
      'lounge.c2Title': 'PlayStation 5 & FUN4FOUR',
      'lounge.c2Text': 'EA FC (FIFA) and UFC 5 on PS5, interactive FUN4FOUR multiplayer touch table plus live football and tournament screenings.',
      'lounge.c3Title': 'Mini Pancakes, Coffee & Bar',
      'lounge.c3Text': 'Freshly made mini pancakes with Nutella and fresh fruit, warm popcorn, portafilter espresso, Turkish çay and ice-cold Chocomel.',
      'lounge.c4Title': 'Darts, Boxer & Vending',
      'lounge.c4Text': 'Electronic dartboard, Boxer punching machine, gaming cabinets plus on-site snack vending with import sweets, Yogurette, Milka and RAW papers.',
      'menu.title': 'Menu',
      'menu.desc': 'Everything at a glance — freshly prepared at the bar and served ice-cold.',
      'menu.tabSweets': 'Sweets & Food',
      'menu.tabHot': 'Coffee & Tea',
      'menu.tabCold': 'Cold Drinks',
      'menu.honestNote': 'Fair prices directly at the bar · Daily specials on @moonrockshanau',
      'menu.s1Name': 'Mini Pancakes (Poffertjes)',
      'menu.s1Desc': 'Served warm with Nutella, fresh strawberries, banana & powdered sugar',
      'menu.s2Name': 'Fresh Popcorn',
      'menu.s2Desc': 'Straight from our bar popcorn machine',
      'menu.s3Name': 'Food & Finger Food',
      'menu.s3Desc': 'Pizza, burgers, crispy fries & bar snacks',
      'menu.s4Name': 'Import Sweets & Vending',
      'menu.s4Desc': 'Yogurette, Milka, Kinder Bueno, M&M\'s & import selection',
      'menu.h1Name': 'Espresso & Doppio',
      'menu.h1Desc': 'Freshly ground on our portafilter machine',
      'menu.h2Name': 'Cappuccino & Latte Macchiato',
      'menu.h2Desc': 'Rich espresso with velvety microfoam',
      'menu.h3Name': 'Turkish Çay',
      'menu.h3Desc': 'Served hot in a tulip glass with sugar cubes',
      'menu.h4Name': 'Hot Chocolate & Specials',
      'menu.h4Desc': 'Rich hot chocolate and rotating bar favorites',
      'menu.c1Name': 'Chocomel',
      'menu.c1Desc': 'Ice-cold straight from the fridge',
      'menu.c2Name': 'Red Bull & Energy Drinks',
      'menu.c2Desc': 'Multiple flavors served ice-cold',
      'menu.c3Name': 'Coca-Cola, Fanta, Sprite & Iced Tea',
      'menu.c3Desc': 'Chilled soft drinks straight from the cooler',
      'menu.c4Name': 'Non-Alcoholic Lounge Drinks',
      'menu.c4Desc': 'Refreshing juices and soft mixes',
      'gallery.title': 'Gallery',
      'gallery.desc': 'Original photos straight from Lamboystraße 18.',
      'gallery.vipTitle': 'Visiting: Azzi Memo & Schjar',
      'gallery.vipText': 'Local regulars from Hanau, friends after work, or VIP guests like @azzimemo and @schjar — everyone meets on equal footing at Moonrock\'s.',
      'reviews.title': 'Reviews',
      'reviews.summary': '25 reviews on Google',
      'reviews.mapsCta': 'View on Google Maps',
      'reviews.verified': 'Verified Review',
      'location.title': 'Location & Contact',
      'location.desc': 'Lamboystraße 18 in Hanau-Lamboy — drop by anytime or reach us directly on Instagram.',
      'location.copy': 'Copy',
      'location.hoursTitle': 'Opening Hours & Live Updates',
      'location.hoursDesc': 'Daily opening hours, live football fixtures and specials are shared every day in our Stories at @moonrockshanau.',
      'location.mapsBtn': 'Directions on Google Maps',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'What can I expect at Moonrock\'s Hanau?',
      'faq.a1': 'A 420-friendly Smoke ’n Chill lounge and café bar at Lamboystraße 18 with fresh mini pancakes, popcorn, finger food, portafilter coffee, Turkish tea, Chocomel, plus PS5, FUN4FOUR, darts, a Boxer punching machine and live football.',
      'faq.q2': 'Do I need a reservation?',
      'faq.a2': 'No, walk-ins are welcome anytime. For bigger groups or major match nights, just send a quick message to @moonrockshanau on Instagram.',
      'faq.q3': 'Where can I check current opening hours & specials?',
      'faq.a3': 'Daily opening hours, live status updates and football screenings are posted in our Stories on @moonrockshanau.',
      'faq.q4': 'How do I get to Moonrock\'s Hanau?',
      'faq.a4': 'Right in Hanau-Lamboy at Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — easy to reach from central Hanau and across the Main-Kinzig region.',
      'footer.tagline': 'Lamboystraße 18, 63452 Hanau',
      'footer.imprint': 'Imprint',
      'footer.privacy': 'Privacy',
      'footer.credit': 'Website by',
      'toast.copiedAddress': 'Address copied: Lamboystraße 18, 63452 Hanau'
    }
  };

  let currentLang = 'de';
  let toastTimer = null;

  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* Auto-Hiding Header & Scroll Progress */
  function initScrollChrome() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
      if (header) {
        if (y > 140 && y > lastY + 8) header.classList.add('is-hidden');
        else if (y < lastY - 6 || y < 90) header.classList.remove('is-hidden');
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

  /* Radial View-Transition Theme Toggle */
  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    function applyTheme(next) {
      document.documentElement.setAttribute('data-theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#09090B' : '#F7F7F8');
      try { localStorage.setItem('moonrocks_theme', next); } catch (e) {}
    }

    btn.addEventListener('click', (e) => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';

      if (typeof document.startViewTransition !== 'function') {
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
            duration: 460,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      }).catch(() => {});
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
    try { localStorage.setItem('moonrocks_lang', lang); } catch (e) {}
  }

  function initLangSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });
    try {
      const saved = localStorage.getItem('moonrocks_lang');
      if (saved === 'en' || saved === 'de') applyLanguage(saved);
    } catch (e) {}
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
            <p>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a><br>Standort: <a href="https://maps.app.goo.gl/CaJfAu2ADyLgaD656" target="_blank" rel="noopener noreferrer">Google Maps Eintrag</a></p>
            <h3>Hinweis</h3>
            <p>Website erstellt von <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">Naser Solutions</a>. Vor finalem Livegang sind die vollständigen Inhaber- und Registerangaben des Betreibers zu ergänzen.</p>
          `
        },
        en: {
          title: 'Imprint',
          html: `
            <h3>Information pursuant to § 5 DDG</h3>
            <p><strong>Moonrock's Hanau</strong><br>Lamboystraße 18<br>63452 Hanau, Germany</p>
            <h3>Contact &amp; Social</h3>
            <p>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a><br>Location: <a href="https://maps.app.goo.gl/CaJfAu2ADyLgaD656" target="_blank" rel="noopener noreferrer">Google Maps Listing</a></p>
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
            <h3>2. Lokale Einstellungen</h3>
            <p>Ausschließlich Sprache (DE/EN) und Farbmodus (Dark/Light) werden lokal im Browser (localStorage) gespeichert.</p>
            <h3>3. Externe Dienste</h3>
            <p>Beim Laden der eingebetteten Google-Maps-Karte sowie beim Öffnen externer Links (Instagram, Google Maps) gelten die Datenschutzbestimmungen der jeweiligen Anbieter.</p>
          `
        },
        en: {
          title: 'Privacy Policy',
          html: `
            <h3>1. General Notice</h3>
            <p>This website does not store personal user data in backend databases and uses no advertising trackers.</p>
            <h3>2. Local Preferences</h3>
            <p>Only browser localStorage is used to remember your language (DE/EN) and color theme (Dark/Light).</p>
            <h3>3. External Links &amp; Map Embed</h3>
            <p>Loading the embedded Google Map or opening external links (Instagram, Google Maps) is subject to the respective provider's privacy policy.</p>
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

  /* GPU Scroll Reveal */
  function initReveals() {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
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
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => io.observe(el));

    setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15) el.classList.add('is-in');
      });
    }, 300);
  }

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initScrollChrome();
  initThemeToggle();
  initLangSwitch();
  initMobileDrawer();
  initLightbox();
  initFaq();
  initCopy();
  initLegalModals();
  initReveals();
})();
