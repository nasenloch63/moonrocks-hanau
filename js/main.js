/* ==========================================================================
   Moonrock's Hanau — Interactive Engine (YasinUI / NASer Solutions)
   - Fluid Cyan / Hot-Pink / Cobalt Ambient Canvas
   - Auto-Hiding Header + Scroll Progress Hairline
   - Radial View-Transition Theme Toggle (Dark / Light)
   - Spring DE / EN Language Switcher
   - Spring SegmentedControl Speisekarte + Real Paired Photos
   - VIP & Gallery Lightbox (Prev / Next / Keyboard)
   - Interruptible FAQ Accordion + Instagram DM Helper + Copy Toast
   ========================================================================== */

(function () {
  'use strict';

  const VERSION = '20261220b';

  const I18N = {
    de: {
      'nav.lounge': 'Lounge',
      'nav.menu': 'Karte',
      'nav.gallery': 'Galerie',
      'nav.reviews': 'Bewertungen',
      'nav.request': 'Anfrage',
      'nav.location': 'Standort',
      'hero.reviewsPill': '25 Bewertungen · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Hanau',
      'hero.lead': 'Deine 420-freundliche Lounge, Café & Gaming-Bar in Hanau-Lamboy. Frische Mini-Pancakes mit Nutella, Siebträger-Kaffee, eiskaltes Chocomel und Popcorn — dazu PlayStation 5, FUN4FOUR, Darts, Boxautomat und Live-Fußball.',
      'hero.menuCta': 'Karte & Angebot',
      'hero.mapsBtn': 'Route in Google Maps',
      'hero.fact1': '420 Smoke ’n Chill Lounge',
      'hero.fact2': 'Mini-Pancakes & Popcorn',
      'hero.fact3': 'PS5 · FUN4FOUR · Darts · Boxer',
      'hero.welcomeTag': 'Schön, dass du da bist',
      'lounge.title': 'Mehr als ein Café — dein Spot zum Abschalten',
      'lounge.desc': 'In der Lamboystraße 18 verbinden wir entspannte 420-Lounge-Kultur, echte Street-Art, frische Snacks und Gaming an einem Ort, an dem man sich wie bei Freunden fühlt.',
      'lounge.c1Title': 'Smoke ’n Chill Lounge',
      'lounge.c1Text': 'Entspannte 420-freundliche Atmosphäre unter UV-Akzenten, Kronleuchter und individuellen Pop-Art-Murals. Schwarze Samt-Booths, Marmor-Tische und familiäre Gastgeber — genau der richtige Ort, um den Kopf freizuschalten.',
      'lounge.c2Title': 'PS5, FUN4FOUR, Darts & Live-Sport',
      'lounge.c2Text': 'Fordere deine Freunde auf PlayStation 5 in EA FC (FIFA) oder UFC 5 heraus, zockt gemeinsam am interaktiven FUN4FOUR-Touchtisch, werft eine Runde am Dartautomaten, testet den Boxer-Automaten oder schaut Fußball & WM-Live auf großen Screens.',
      'lounge.c3Title': 'Mini-Pancakes, Popcorn & Food',
      'lounge.c3Text': 'Frisch gebackene Mini-Pancakes mit Nutella, Erdbeeren & Banane, warmes Popcorn direkt aus der Maschine sowie herzhaftes Food & Fingerfood wie Pizza, Burger und Pommes an der Bar.',
      'lounge.c4Title': 'Siebträger-Kaffee, Çay & Chocomel',
      'lounge.c4Text': 'Frisch bezogener Espresso und Kaffeespezialitäten aus der Profi-Siebträgermaschine, heißer türkischer Tee im Tulpenglas, eiskaltes Chocomel, Red Bull und gekühlte Softdrinks.',
      'lounge.c5Title': 'Import-Sweets, Automaten & Papers',
      'lounge.c5Text': 'Gekühlte Süßigkeiten wie Yogurette, Milka und Kinder Bueno, ausgewählte Import-Snacks, RAW-Zubehör, Spielautomaten und eigene Automaten direkt vor Ort.',
      'menu.title': 'Speisekarte & Bar-Angebot',
      'menu.desc': 'Von warmen Mini-Pancakes und frischem Popcorn bis zu Siebträger-Kaffee, eiskaltem Chocomel und herzhaftem Fingerfood direkt an der Theke.',
      'menu.tabSweets': 'Sweets & Food',
      'menu.tabHot': 'Kaffee & Tee',
      'menu.tabCold': 'Cold Drinks',
      'menu.honestNote': 'Alle Speisen & Getränke gibt es zu fairen Preisen direkt an der Bar. Tagesaktuelle Specials teilen wir regelmäßig auf Instagram.',
      'menu.badgeFav': 'Beliebt',
      'menu.badgeFresh': 'Frisch',
      'menu.badgeClassic': 'Klassiker',
      'menu.s1Name': 'Frische Mini-Pancakes (Poffertjes)',
      'menu.s1Desc': 'Warm serviert mit geschmolzener Nutella, frischen Erdbeeren, Banane & Puderzucker.',
      'menu.s2Name': 'Frisches Popcorn aus der Maschine',
      'menu.s2Desc': 'Direkt aus unserer Moonrock\'s Popcorn-Maschine — perfekt zu Fußball, PS5 & Chill.',
      'menu.s3Name': 'Food & Fingerfood',
      'menu.s3Desc': 'Herzhafte Auswahl vom Bar-Menü: Pizza, Burger, knusprige Pommes & Fingerfood-Snacks.',
      'menu.s4Name': 'Import-Sweets & Snack-Automaten',
      'menu.s4Desc': 'Gekühlte Klassiker wie Yogurette, Milka, Kinder Bueno, M&M\'s sowie ausgewählte Import-Snacks vor Ort.',
      'menu.h1Name': 'Siebträger Espresso & Doppio',
      'menu.h1Desc': 'Frisch gemahlen und direkt aus unserer professionellen Dual-Group Siebträgermaschine gezogen.',
      'menu.h2Name': 'Cappuccino & Latte Macchiato',
      'menu.h2Desc': 'Feinporiger Milchschaum auf kräftigem Espresso — von Gästen für Geschmack und faire Preise gelobt.',
      'menu.h3Name': 'Türkischer Çay im Tulpenglas',
      'menu.h3Desc': 'Frisch aufgebrühter Schwarztee, traditionell heiß im Glas mit Würfelzucker serviert.',
      'menu.h4Name': 'Heiße Schokolade & Specials',
      'menu.h4Desc': 'Cremige Schokolade und wechselnde Bar-Empfehlungen für lange Abende in der Lounge.',
      'menu.c1Name': 'Chocomel (Eiskalt)',
      'menu.c1Desc': 'Der unverzichtbare Smoke-’n-Chill-Klassiker direkt aus dem Kühlschrank — schokoladig und eisgekühlt.',
      'menu.c2Name': 'Red Bull & Energy Drinks',
      'menu.c2Desc': 'Verschiedene Sorten eiskalt serviert — für Gaming-Sessions an der PS5 oder am FUN4FOUR-Tisch.',
      'menu.c3Name': 'Coca-Cola, Fanta, Sprite & Eistees',
      'menu.c3Desc': 'Gut gekühlte Klassiker und Erfrischungsgetränke direkt aus unserem Getränkekühlschrank.',
      'menu.c4Name': 'Alkoholfreie Lounge-Drinks',
      'menu.c4Desc': 'Erfrischende Mix-Getränke und Säfte — entspannt genießen ganz ohne Hektik.',
      'gallery.title': 'Echte Einblicke & Community',
      'gallery.desc': 'Kein Stock-Quatsch — echte Bilder direkt aus der Lamboystraße 18, inklusive VIP-Besuch von Azzi Memo & Schjar.',
      'gallery.vipTitle': 'Von Hanau gefeiert — echte Gäste, echte Vibes',
      'gallery.vipText': 'Ob Stammgäste aus Hanau, Freunde nach Feierabend oder prominenter Besuch wie Azzi Memo & Schjar: Im Moonrock\'s zählt nicht Show, sondern entspannte Energie, respektvoller Umgang und ein Raum, in dem jeder direkt willkommen ist.',
      'gallery.vipBtn': 'Mehr Stories auf @moonrockshanau',
      'reviews.summary': 'Basierend auf 25 verifizierten Google-Bewertungen',
      'reviews.mapsCta': 'Alle Bewertungen auf Google Maps',
      'request.title': 'Tisch, PS5 oder Gruppe anfragen',
      'request.desc': 'Komm spontan vorbei oder schick uns vorab kurz per Instagram DM, wenn ihr zu mehreren für Fußball, FUN4FOUR oder PlayStation 5 plant.',
      'request.occasionLabel': 'Wofür plant ihr?',
      'request.opt1': 'Smoke ’n Chill & Lounge',
      'request.opt2': 'PlayStation 5 / FUN4FOUR',
      'request.opt3': 'Live-Fußball / WM-Abend',
      'request.opt4': 'Größere Gruppe / Geburtstag',
      'request.guestsLabel': 'Personen',
      'request.timeLabel': 'Wunschtag & Uhrzeit',
      'request.timePlaceholder': 'z. B. Freitag 20:00',
      'request.submit': 'Nachricht kopieren & Instagram öffnen',
      'faq.title': 'Häufige Fragen',
      'faq.q1': 'Was erwartet mich im Moonrock\'s Hanau?',
      'faq.a1': 'Eine entspannte 420-freundliche Smoke ’n Chill Lounge mit Café-Bar in der Lamboystraße 18. Bei uns bekommst du frische Mini-Pancakes, Popcorn, Fingerfood, Siebträger-Kaffee, türkischen Çay, Chocomel und kannst PS5, FUN4FOUR, Darts oder Boxer spielen.',
      'faq.q2': 'Muss ich vorher reservieren?',
      'faq.a2': 'Nein, du kannst jederzeit spontan vorbeikommen. Für größere Runden, PlayStation-Sessions oder Top-Fußballspiele lohnt sich eine kurze Nachricht vorab an @moonrockshanau auf Instagram.',
      'faq.q3': 'Wo sehe ich die aktuellen Öffnungszeiten & Specials?',
      'faq.a3': 'Tagesaktuelle Öffnungszeiten, „Wir haben geöffnet“-Updates, Live-Spiele und neue Snacks posten wir direkt in unseren Instagram-Stories auf @moonrockshanau.',
      'faq.q4': 'Wie erreiche ich Moonrock\'s Hanau am besten?',
      'faq.a4': 'Du findest uns direkt in Hanau-Lamboy in der Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — schnell erreichbar aus der Hanauer Innenstadt und dem gesamten Main-Kinzig-Kreis.',
      'location.title': 'Besuch uns in Hanau-Lamboy',
      'location.desc': 'Zentral an der Lamboystraße gelegen — komm auf einen Kaffee, Mini-Pancakes, Chocomel oder eine Runde PS5 & FUN4FOUR vorbei.',
      'location.copy': 'Kopieren',
      'location.hoursTitle': 'Aktuelle Öffnungszeiten & Live-Status',
      'location.hoursDesc': 'Tägliche Updates, Live-Fußball-Termine und Specials findest du immer aktuell in den Stories auf @moonrockshanau.',
      'location.mapsBtn': 'In Google Maps öffnen',
      'footer.tagline': 'Smoke ’n Chill Lounge · Café · Mini-Pancakes & Gaming<br>Lamboystraße 18, 63452 Hanau',
      'footer.imprint': 'Impressum',
      'footer.privacy': 'Datenschutz',
      'footer.credit': 'Website designed & engineered by',
      'toast.copiedAddress': 'Adresse kopiert: Lamboystraße 18, 63452 Hanau',
      'toast.copiedDm': 'Nachricht kopiert — @moonrockshanau wird geöffnet'
    },
    en: {
      'nav.lounge': 'Lounge',
      'nav.menu': 'Menu',
      'nav.gallery': 'Gallery',
      'nav.reviews': 'Reviews',
      'nav.request': 'Request',
      'nav.location': 'Location',
      'hero.reviewsPill': '25 Reviews · Lamboystraße 18',
      'hero.titleSub': 'Smoke ’n Chill Hanau',
      'hero.lead': 'Your 420-friendly lounge, café & gaming bar in Hanau-Lamboy. Fresh mini pancakes with Nutella, portafilter espresso, chilled Chocomel & popcorn — paired with PlayStation 5, FUN4FOUR, darts, punching machine & live football.',
      'hero.menuCta': 'Explore Menu',
      'hero.mapsBtn': 'Directions on Google Maps',
      'hero.fact1': '420 Smoke ’n Chill Lounge',
      'hero.fact2': 'Mini Pancakes & Popcorn',
      'hero.fact3': 'PS5 · FUN4FOUR · Darts · Boxer',
      'hero.welcomeTag': 'Good to have you here',
      'lounge.title': 'More than a café — your spot to unwind',
      'lounge.desc': 'At Lamboystraße 18 we bring together relaxed 420 lounge culture, authentic street art, fresh treats and multiplayer gaming in a welcoming neighborhood vibe.',
      'lounge.c1Title': 'Smoke ’n Chill Lounge',
      'lounge.c1Text': 'Laid-back 420-friendly atmosphere beneath UV glow, crystal chandelier and custom pop-art murals. Plush black velvet booths, marble tables and warm hosts — built to clear your head.',
      'lounge.c2Title': 'PS5, FUN4FOUR, Darts & Live Sports',
      'lounge.c2Text': 'Challenge friends on PlayStation 5 in EA FC (FIFA) or UFC 5, gather around the interactive FUN4FOUR touch table, play electronic darts, test the Boxer machine or watch live football on big screens.',
      'lounge.c3Title': 'Mini Pancakes, Popcorn & Food',
      'lounge.c3Text': 'Freshly made mini pancakes topped with melted Nutella, strawberries & banana, warm popcorn straight from our machine plus savory bar food & finger food like pizza, burgers and fries.',
      'lounge.c4Title': 'Portafilter Coffee, Tea & Chocomel',
      'lounge.c4Text': 'Freshly pulled espresso and coffee specialties from our professional espresso machine, hot Turkish çay in tulip glasses, ice-cold Chocomel, Red Bull and chilled soft drinks.',
      'lounge.c5Title': 'Import Sweets, Vending & Papers',
      'lounge.c5Text': 'Chilled treats including Yogurette, Milka and Kinder Bueno, curated import snacks, RAW rolling accessories, gaming cabinets and on-site snack vending machines.',
      'menu.title': 'Menu & Bar Selection',
      'menu.desc': 'From warm mini pancakes and fresh popcorn to portafilter coffee, ice-cold Chocomel and savory finger food straight from the bar.',
      'menu.tabSweets': 'Sweets & Food',
      'menu.tabHot': 'Coffee & Tea',
      'menu.tabCold': 'Cold Drinks',
      'menu.honestNote': 'All food & drinks are served at fair prices right at the bar. Daily specials are shared regularly on Instagram.',
      'menu.badgeFav': 'Popular',
      'menu.badgeFresh': 'Fresh',
      'menu.badgeClassic': 'Classic',
      'menu.s1Name': 'Fresh Mini Pancakes (Poffertjes)',
      'menu.s1Desc': 'Served warm with melted Nutella, fresh strawberries, banana & powdered sugar.',
      'menu.s2Name': 'Fresh Popcorn from the Machine',
      'menu.s2Desc': 'Straight from our Moonrock\'s popcorn machine — ideal for football, PS5 & chill nights.',
      'menu.s3Name': 'Food & Finger Food',
      'menu.s3Desc': 'Savory picks from our bar board: pizza, burgers, crispy fries & finger food snacks.',
      'menu.s4Name': 'Import Sweets & Snack Vending',
      'menu.s4Desc': 'Chilled favorites like Yogurette, Milka, Kinder Bueno, M&M\'s plus curated import snacks on site.',
      'menu.h1Name': 'Portafilter Espresso & Double',
      'menu.h1Desc': 'Freshly ground and pulled from our professional dual-group portafilter espresso machine.',
      'menu.h2Name': 'Cappuccino & Latte Macchiato',
      'menu.h2Desc': 'Velvety microfoam over rich espresso — praised by guests for great taste and fair prices.',
      'menu.h3Name': 'Turkish Çay in Tulip Glass',
      'menu.h3Desc': 'Freshly brewed black tea served hot in a traditional glass with sugar cubes.',
      'menu.h4Name': 'Hot Chocolate & Bar Specials',
      'menu.h4Desc': 'Rich hot chocolate and rotating bar favorites for long evenings in the lounge.',
      'menu.c1Name': 'Chocomel (Ice-Cold)',
      'menu.c1Desc': 'The iconic smoke-and-chill classic straight from the fridge — creamy chocolate served cold.',
      'menu.c2Name': 'Red Bull & Energy Drinks',
      'menu.c2Desc': 'Multiple flavors served ice-cold for late PS5 matches or FUN4FOUR sessions.',
      'menu.c3Name': 'Coca-Cola, Fanta, Sprite & Iced Teas',
      'menu.c3Desc': 'Crisp classics and soft drinks straight from our chilled beverage cooler.',
      'menu.c4Name': 'Non-Alcoholic Lounge Drinks',
      'menu.c4Desc': 'Refreshing juices and chilled soft mixes — easygoing vibes without the rush.',
      'gallery.title': 'Real Impressions & Community',
      'gallery.desc': 'Zero stock clichés — authentic photos straight from Lamboystraße 18, including VIP guests Azzi Memo & Schjar.',
      'gallery.vipTitle': 'Loved in Hanau — real guests, real energy',
      'gallery.vipText': 'Whether local regulars after work or VIP guests like Azzi Memo & Schjar: Moonrock\'s is about relaxed energy, respect, and a space where everyone immediately feels at home.',
      'gallery.vipBtn': 'More stories on @moonrockshanau',
      'reviews.summary': 'Based on 25 verified Google reviews',
      'reviews.mapsCta': 'Read all reviews on Google Maps',
      'request.title': 'Request a table, PS5 or group spot',
      'request.desc': 'Drop in spontaneously anytime, or send a quick Instagram DM ahead when planning with a group for football, FUN4FOUR or PlayStation 5.',
      'request.occasionLabel': 'What are you planning?',
      'request.opt1': 'Smoke ’n Chill & Lounge',
      'request.opt2': 'PlayStation 5 / FUN4FOUR',
      'request.opt3': 'Live Football / Match Night',
      'request.opt4': 'Larger Group / Birthday',
      'request.guestsLabel': 'Guests',
      'request.timeLabel': 'Preferred day & time',
      'request.timePlaceholder': 'e.g. Friday 20:00',
      'request.submit': 'Copy message & open Instagram',
      'faq.title': 'Frequently Asked Questions',
      'faq.q1': 'What can I expect at Moonrock\'s Hanau?',
      'faq.a1': 'A relaxed 420-friendly Smoke ’n Chill lounge & café bar at Lamboystraße 18 offering fresh mini pancakes, popcorn, finger food, portafilter coffee, Turkish tea, Chocomel, plus PS5, FUN4FOUR, darts and a Boxer punching machine.',
      'faq.q2': 'Do I need a reservation?',
      'faq.a2': 'No — walk-ins are always welcome. For bigger groups, PlayStation sessions or major football matches, a quick DM to @moonrockshanau on Instagram is recommended.',
      'faq.q3': 'Where can I check live opening hours & specials?',
      'faq.a3': 'Daily opening updates, live “We are open” announcements, match screenings and new snacks are posted directly in our Instagram Stories at @moonrockshanau.',
      'faq.q4': 'How do I get to Moonrock\'s Hanau?',
      'faq.a4': 'Find us right in Hanau-Lamboy at Lamboystraße 18, 63452 Hanau (Plus Code 4WRJ+J3 Hanau) — easy to reach from central Hanau and the Main-Kinzig region.',
      'location.title': 'Visit us in Hanau-Lamboy',
      'location.desc': 'Centrally located on Lamboystraße — swing by for coffee, mini pancakes, Chocomel or a round of PS5 & FUN4FOUR.',
      'location.copy': 'Copy',
      'location.hoursTitle': 'Live Opening Hours & Status',
      'location.hoursDesc': 'Daily opening updates, live football screenings and bar specials are always posted fresh in our Stories at @moonrockshanau.',
      'location.mapsBtn': 'Open in Google Maps',
      'footer.tagline': 'Smoke ’n Chill Lounge · Café · Mini Pancakes & Gaming<br>Lamboystraße 18, 63452 Hanau',
      'footer.imprint': 'Imprint',
      'footer.privacy': 'Privacy',
      'footer.credit': 'Website designed & engineered by',
      'toast.copiedAddress': 'Address copied: Lamboystraße 18, 63452 Hanau',
      'toast.copiedDm': 'Message copied — opening @moonrockshanau'
    }
  };

  const MENU_PHOTOS = {
    sweets: {
      src: `assets/images/menu-pancakes-bar.webp?v=${VERSION}`,
      alt: 'Frische Mini-Pancakes mit Nutella und Erdbeeren, Espresso, Chocomel und Popcorn-Maschine bei Moonrock\'s Hanau'
    },
    hot: {
      src: `assets/images/real-welcome-bar.webp?v=${VERSION}`,
      alt: 'Moonrock\'s Hanau Bar mit professioneller Siebträger-Espressomaschine und Popcorn-Maschine'
    },
    cold: {
      src: `assets/images/real-lounge-uv.webp?v=${VERSION}`,
      alt: 'Moonrock\'s Hanau Lounge mit Getränken, türkischem Tee und UV-Ambiente'
    }
  };

  let currentLang = 'de';
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     1. Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------------------------------------------------
     2. Ambient Fluid Cyan / Hot-Pink / Cobalt Background Canvas
     ------------------------------------------------------------------------ */
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.floor(window.innerWidth * 0.5);
      h = Math.floor(window.innerHeight * 0.5);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const blobs = [
      { bx: 0.16, by: 0.18, r: 0.48, sx: 0.00032, sy: 0.00024, p: 0.4, color: 'rgba(0, 229, 255, 0.14)' },
      { bx: 0.84, by: 0.24, r: 0.44, sx: 0.00026, sy: 0.00031, p: 2.1, color: 'rgba(244, 63, 158, 0.13)' },
      { bx: 0.52, by: 0.78, r: 0.52, sx: 0.00021, sy: 0.00027, p: 4.0, color: 'rgba(109, 40, 217, 0.14)' }
    ];

    function render(t) {
      ctx.clearRect(0, 0, w, h);
      const minDim = Math.min(w, h);
      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];
        const cx = (b.bx + Math.sin(t * b.sx + b.p) * 0.09) * w;
        const cy = (b.by + Math.cos(t * b.sy + b.p) * 0.09) * h;
        const rad = Math.max(180, b.r * minDim);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'rgba(5, 6, 11, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     3. Auto-Hiding Header & Scroll Progress
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) {
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docH))})`;
      }
      if (header) {
        if (y > 140 && y > lastY + 8) {
          header.classList.add('is-hidden');
        } else if (y < lastY - 6 || y < 90) {
          header.classList.remove('is-hidden');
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

  /* ------------------------------------------------------------------------
     4. Radial View-Transition Theme Toggle (Dark / Light)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    function applyTheme(next) {
      document.documentElement.setAttribute('data-theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#05060B' : '#F4F7FC');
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
            duration: 480,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      }).catch(() => {});
    });
  }

  /* ------------------------------------------------------------------------
     5. Bilingual DE / EN Switcher
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<br>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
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

  /* ------------------------------------------------------------------------
     6. Spring Segmented Control (Speisekarte)
     ------------------------------------------------------------------------ */
  function initMenuTabs() {
    const tablist = document.getElementById('menuTabs');
    const previewImg = document.getElementById('menuPreviewImg');
    if (!tablist) return;

    const thumb = tablist.querySelector('.segmented-thumb');
    const btns = Array.from(tablist.querySelectorAll('.seg-btn'));

    function activate(index) {
      const btn = btns[index];
      if (!btn) return;
      const tab = btn.getAttribute('data-tab');

      btns.forEach((b, i) => {
        const isAct = i === index;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });

      if (thumb) {
        thumb.style.transform = `translateX(${index * 100}%)`;
      }

      ['sweets', 'hot', 'cold'].forEach((id) => {
        const panel = document.getElementById(`panel-${id}`);
        if (!panel) return;
        const active = id === tab;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });

      if (previewImg && MENU_PHOTOS[tab]) {
        previewImg.classList.add('is-swapping');
        setTimeout(() => {
          previewImg.src = MENU_PHOTOS[tab].src;
          previewImg.alt = MENU_PHOTOS[tab].alt;
          previewImg.classList.remove('is-swapping');
        }, 160);
      }
    }

    btns.forEach((b, idx) => b.addEventListener('click', () => activate(idx)));
  }

  /* ------------------------------------------------------------------------
     7. Mobile Drawer
     ------------------------------------------------------------------------ */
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
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setOpen(false);
    });
    drawer.querySelectorAll('[data-close-drawer]').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     8. Lightbox (VIP + Real Gallery Grid)
     ------------------------------------------------------------------------ */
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
    lb.addEventListener('click', (e) => {
      if (e.target === lb) close();
    });

    window.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ------------------------------------------------------------------------
     9. Interruptible FAQ Accordion
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     10. Request Helper (Copy DM + Open @moonrockshanau) & Address Copy
     ------------------------------------------------------------------------ */
  async function copyText(text) {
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
  }

  function initFormsAndCopy() {
    const copyBtn = document.getElementById('copyAddressBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        await copyText(copyBtn.getAttribute('data-copy') || 'Lamboystraße 18, 63452 Hanau');
        showToast(I18N[currentLang]['toast.copiedAddress']);
      });
    }

    const reqForm = document.getElementById('requestForm');
    if (reqForm) {
      reqForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const occ = document.getElementById('reqOccasion')?.value || 'Lounge';
        const guests = document.getElementById('reqGuests')?.value || '4';
        const time = (document.getElementById('reqTime')?.value || '').trim();
        const msg = currentLang === 'en'
          ? `Hey Moonrock's Hanau! We'd love to come by for ${occ} (${guests} guests${time ? `, ${time}` : ''}). Do you have a spot free?`
          : `Hey Moonrock's Hanau! Wir würden gerne vorbeikommen für ${occ} (${guests} Personen${time ? `, ${time}` : ''}). Habt ihr noch Platz frei?`;

        await copyText(msg);
        showToast(I18N[currentLang]['toast.copiedDm']);
        window.open('https://www.instagram.com/moonrockshanau/', '_blank', 'noopener,noreferrer');
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Legal Modals (Impressum / Datenschutz)
     ------------------------------------------------------------------------ */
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
            <p>Demo- und Präsentations-Website erstellt von <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a>. Vor finalem Livegang sind die vollständigen Register-, Inhaber- und USt-IdNr.-Angaben des Betreibers zu ergänzen.</p>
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
            <p>Website crafted by <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a>. Full operator legal &amp; tax details should be finalized prior to production domain launch.</p>
          `
        }
      },
      datenschutz: {
        de: {
          title: 'Datenschutz',
          html: `
            <h3>1. Allgemeine Hinweise</h3>
            <p>Diese Website speichert keinerlei personenbezogene Nutzerdaten in eigenen Datenbanken und nutzt keine Werbe-Tracker.</p>
            <h3>2. Lokale Einstellungen</h3>
            <p>Für die gewählte Sprache (DE/EN) und das Farbschema (Dark/Light Mode) wird ausschließlich der lokale Browser-Speicher (localStorage) verwendet.</p>
            <h3>3. Externe Dienste &amp; Karten</h3>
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
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  /* ------------------------------------------------------------------------
     12. GPU Scroll Reveal (Unconditional + Safety Fallback)
     ------------------------------------------------------------------------ */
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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));

    // Guarantee visibility for anything in or above viewport on load/fast scroll
    setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15) el.classList.add('is-in');
      });
    }, 350);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initAmbientCanvas();
  initScrollChrome();
  initThemeToggle();
  initLangSwitch();
  initMenuTabs();
  initMobileDrawer();
  initLightbox();
  initFaq();
  initFormsAndCopy();
  initLegalModals();
  initReveals();
})();
