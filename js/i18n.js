/* ==========================================================================
   MOONROCKS HANAU — Bilingual i18n Dictionary (DE / EN)
   Modeled after Haze & Chill Coffee (NASer Solutions)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'moonrocks-lang';

  const DICT = {
    de: {
      'meta.title': 'Moonrocks Hanau — Café, Smoking Lounge & Gaming in Lamboy',
      'meta.desc': 'Moonrocks Hanau in der Lamboystraße 18 (63452 Hanau): Café, entspannte Smoking Lounge, PlayStation, Darts, guter Kaffee, Tee, Drinks & Snacks. 4,9 Sterne auf Google.',

      'nav.ariaHome': 'Moonrocks Hanau Startseite',
      'nav.ariaMain': 'Hauptnavigation',
      'nav.ariaLang': 'Sprache wählen',
      'nav.ariaTheme': 'Farbschema wechseln',
      'nav.ariaMenuOpen': 'Menü öffnen',
      'nav.ariaMenuClose': 'Menü schließen',
      'nav.ariaDrawer': 'Mobiles Menü',
      'nav.ariaDock': 'Schnellzugriff',
      'nav.lounge': 'Lounge',
      'nav.menu': 'Karte',
      'nav.gallery': 'Galerie',
      'nav.reviews': 'Bewertungen',
      'nav.location': 'Anfahrt',
      'nav.cta': 'Anfragen',

      'hero.line1': 'Moonrocks',
      'hero.line2': '<em>Hanau.</em>',
      'hero.sub': 'Café, Smoking Lounge &amp; Gaming in der <strong>Lamboystraße 18</strong> — für richtig guten Kaffee, Tee im Tulpenglas, kühle Drinks, PlayStation und eine entspannte Zeit mit Freunden.',
      'hero.cta': 'Tisch anfragen',
      'hero.menuCta': 'Karte &amp; Drinks',
      'hero.loungeCta': 'Lounge &amp; Gaming',
      'hero.igName': 'Instagram',
      'hero.mapsName': 'Google Maps',
      'hero.mapsMeta': '4,9 ★ · 25 Bewertungen',

      'lounge.h1': 'Vom Alltag',
      'lounge.h2': '<em>abschalten.</em>',
      'lounge.lead': 'Schwarze Samt-Booths, goldene Marmortische, Pop-Art Street-Art an der Wand und ein Team, bei dem man sich wie unter Freunden fühlt.',
      'lounge.p1.title': 'Smoking Lounge',
      'lounge.p1.desc': 'Zwanglose Atmosphäre mit tiefem Violett-Licht, Kronleuchter und großzügigen Sitzbereichen zum Runterkommen.',
      'lounge.p2.title': 'PlayStation & Darts',
      'lounge.p2.desc': 'PlayStation direkt an der Couch und ein Dartautomat im hinteren Lounge-Bereich — perfekt für lange Runden.',
      'lounge.p3.title': 'Kaffee, Tee & Drinks',
      'lounge.p3.desc': 'Von Gästen besonders gelobter Kaffee, frisch aufgebrühter Tee im Tulpenglas, Softdrinks und Energy Drinks.',
      'lounge.p4.title': 'Snacks & Automaten',
      'lounge.p4.desc': 'Ausgewählte Snacks an der Theke und eigene Automaten vor Ort für den kleinen Hunger zwischendurch.',
      'lounge.feat.title': 'Wohnzimmer-Gefühl in Hanau-Lamboy',
      'lounge.feat.body': 'Ob allein auf einen guten Kaffee, zu zweit an der Bar oder mit der ganzen Runde an der Konsole — bei Moonrocks sitzt du ohne Hektik.',
      'lounge.feat.r1k': 'Sitzbereiche',
      'lounge.feat.r1v': 'Samt-Booths, Bar &amp; Lounge-Tische',
      'lounge.feat.r2k': 'Entertainment',
      'lounge.feat.r2v': 'PlayStation &amp; Dartautomat',
      'lounge.feat.r3k': 'Preisrahmen',
      'lounge.feat.r3v': 'Fairer Lounge-Tarif (€ – €€)',
      'lounge.feat.r4k': 'Bewertung',
      'lounge.feat.r4v': '4,9 ★ auf Google (25 Stimmen)',
      'lounge.feat.cta': 'Route in Google Maps',

      'menu.h1': 'Getränke',
      'menu.h2': '<em>&amp; Snacks</em>',
      'menu.lead': 'Eine ehrliche Auswahl für lange Abende und entspannte Nachmittage — frisch an der Bar serviert.',
      'menu.ariaTabs': 'Kategorien der Karte',
      'menu.t1': 'Kaffee & Tee',
      'menu.t2': 'Kaltgetränke',
      'menu.t3': 'Snacks & Automaten',

      'menu.hot1.name': 'Espresso & Spezialitätenkaffee',
      'menu.hot1.tag': 'Gäste-Favorit',
      'menu.hot1.desc': 'Kräftiger Espresso, Cappuccino und cremige Kaffeespezialitäten — in den Google-Bewertungen besonders gelobt.',
      'menu.hot2.name': 'Schwarzer Tee im Tulpenglas',
      'menu.hot2.tag': 'Klassiker',
      'menu.hot2.desc': 'Frisch aufgebrühter, aromatischer Tee im traditionellen Glas mit Würfelzucker auf dem Unterteller.',
      'menu.hot3.name': 'Heißgetränke nach Saison',
      'menu.hot3.tag': 'An der Bar',
      'menu.hot3.desc': 'Wechselnde heiße Specials und Milch-Alternativen direkt auf Nachfrage an der Theke.',

      'menu.cold1.name': 'Gekühlte Softdrinks & Limos',
      'menu.cold1.tag': 'Eiskalt',
      'menu.cold1.desc': 'Klassiker und erfrischende Softdrinks auf Eis für entspannte Runden in der Lounge.',
      'menu.cold2.name': 'Energy Drinks & Erfrischungen',
      'menu.cold2.tag': 'Spät-Runde',
      'menu.cold2.desc': 'Eiskalte Energy Drinks und Wachmacher für Gaming-Sessions an der PlayStation oder am Dartautomaten.',
      'menu.cold3.name': 'Iced Coffee & Bar-Specials',
      'menu.cold3.tag': 'Signature',
      'menu.cold3.desc': 'Kühle Kaffee-Varianten und erfrischende Drinks — aktuelle Auswahl direkt an der Bar.',

      'menu.snk1.name': 'Süße & herzhafte Lounge-Snacks',
      'menu.snk1.tag': 'Vor Ort',
      'menu.snk1.desc': 'Knabbereien und Snacks passend zu Kaffee, Tee und langen Gaming-Abenden.',
      'menu.snk2.name': 'Vending- & Snack-Automaten',
      'menu.snk2.tag': 'Direkt verfügbar',
      'menu.snk2.desc': 'Eigene Automaten in der Lounge für spontane Snacks und Erfrischungen ohne Wartezeit.',
      'menu.snk3.name': 'Für Einzelgäste & Gruppen',
      'menu.snk3.tag': 'Lamboystr. 18',
      'menu.snk3.desc': 'Alle Speisen und Getränke werden entspannt direkt vor Ort in der Lounge genossen.',

      'menu.note': 'Tagesaktuelle Getränke, Specials und Preise findest du direkt an der Bar in der Lamboystraße 18 oder in den Stories auf @moonrockshanau.',

      'gal.h1': 'Atmosphäre',
      'gal.h2': '<em>&amp; Street-Art</em>',
      'gal.lead': 'Dunkler Samt, Pop-Art-Mural unter Violett-Licht, goldene Tische und der entspannte Rhythmus von Hanau-Lamboy. Tippe für die Großansicht.',
      'gal.igCta': 'Mehr Eindrücke auf @moonrockshanau',
      'gal.mapsCta': 'Fotos auf Google Maps',

      'rev.h1': 'Echte Stimmen',
      'rev.h2': '<em>aus Hanau</em>',
      'rev.lead': '4,9 von 5 Sternen auf Google — 24 von 25 Gästen vergeben volle fünf Sterne für Atmosphäre, Kaffee und Gastfreundschaft.',
      'rev.count': '25 Bewertungen',
      'rev.q1': '„Moonrocks ist wirklich der beste Ort, um vom Alltag zu entfliehen, den Kopf freizuschalten und mit Freunden eine unvergessliche und lustige Zeit zu verbringen. Jeder dort ist cool und freundlich — Moonrocks ist wie eine Familie.“',
      'rev.q2': '„Der Chef ist überragend, die Location ist sehr gastfreundlich. Für mich die beste Location in Deutschland.“',
      'rev.q3': '„Sehr liebe Menschen, sowohl die Mitarbeiter als auch die Gesellschaft. Ein wunderbarer Rückzugsort mit leckeren Getränken, sehr herzlichem Empfang und besonders gutem Kaffee.“',
      'rev.q4': '„Absolut entspannte Atmosphäre, super freundliches Personal, Getränkekarte lässt keine Wünsche offen — hier bleibt man gerne.“',
      'rev.badge': 'Google Bewertung',
      'rev.allCta': 'Alle 25 Bewertungen auf Google ansehen',

      'inq.h1': 'Tisch oder',
      'inq.h2': '<em>Session anfragen</em>',
      'inq.lead': 'Du willst mit Freunden vorbeikommen, einen Platz an der PlayStation sichern oder aktuelle Zeiten erfragen? Erstelle deine Nachricht in Sekunden für Instagram DM.',
      'inq.cardTitle': 'Direkt an @moonrockshanau',
      'inq.cardSub': 'Deine Anfrage wird automatisch kopiert und Instagram öffnet sich direkt im neuen Tab.',
      'inq.lblTopic': 'Bereich / Anlass',
      'inq.optLounge': 'Lounge-Tisch / Samt-Booth',
      'inq.optPs': 'PlayStation-Session',
      'inq.optDarts': 'Darts & Drinks mit Freunden',
      'inq.optGroup': 'Größere Gruppe / Abendplanung',
      'inq.optHours': 'Aktuelle Öffnungszeiten erfragen',
      'inq.lblName': 'Dein Name',
      'inq.phName': 'z. B. Deniz',
      'inq.lblGuests': 'Personen & Wunschzeit',
      'inq.phGuests': 'z. B. 4 Personen, Freitag abends',
      'inq.lblNotes': 'Hinweis (optional)',
      'inq.phNotes': 'Wunsch-Platz, Gaming oder Frage',
      'inq.submit': 'Text kopieren & Instagram öffnen',
      'inq.mapsBtn': 'Direkt hinfahren',

      'faq.q1': 'Wo genau liegt Moonrocks Hanau?',
      'faq.a1': 'Du findest uns in der Lamboystraße 18, 63452 Hanau (Stadtteil Lamboy, ehemals „Zum deutschen Hof“). Über den Google-Maps-Link auf dieser Seite startest du direkt die Navigation.',
      'faq.q2': 'Was erwartet mich vor Ort?',
      'faq.a2': 'Eine entspannte Smoking Lounge und ein Café mit schwarzer Samt-Bestuhlung, Pop-Art Street-Art, gutem Kaffee, Tee, kalten Drinks, Snacks, Automaten sowie PlayStation und Dartautomat.',
      'faq.q3': 'Wann hat Moonrocks Hanau geöffnet?',
      'faq.a3': 'Da die Zeiten je nach Tag und Events variieren können und auf Google Maps aktuell nicht hinterlegt sind, findest du tagesaktuelle Öffnungszeiten und Hinweise immer direkt auf Instagram unter @moonrockshanau.',
      'faq.q4': 'Kann man spontan vorbeikommen oder mit einer Gruppe?',
      'faq.a4': 'Spontane Besuche — allein auf einen Kaffee oder mit Freunden — sind jederzeit willkommen. Für größere Runden oder einen festen Platz an der PlayStation schreib uns einfach kurz per Instagram DM.',

      'loc.h1': 'Standort',
      'loc.h2': '<em>&amp; Anfahrt</em>',
      'loc.lead': 'Mitten in Hanau-Lamboy, gut erreichbar aus der Innenstadt und dem gesamten Main-Kinzig-Kreis.',
      'loc.addrLbl': 'Adresse',
      'loc.plusLbl': 'Plus Code',
      'loc.igLbl': 'Instagram & Nachrichten',
      'loc.mapsLbl': 'Google Profil',
      'loc.mapsVal': '4,9 ★ (25 Bewertungen)',
      'loc.copy': 'Kopieren',
      'loc.copied': 'Kopiert',
      'loc.open': 'Öffnen',
      'loc.toastAddr': 'Adresse kopiert',
      'loc.toastPlus': 'Plus Code kopiert',
      'loc.toastMsg': 'Anfrage kopiert — jetzt in Instagram DM einfügen',
      'loc.hoursTitle': 'Öffnungszeiten & Tagesinfos',
      'loc.hoursText': 'Für aktuelle Öffnungszeiten, Specials und freie Gaming-Plätze schau direkt in unsere Instagram-Story oder schreib uns kurz eine DM an @moonrockshanau.',
      'loc.hoursCta': 'Instagram @moonrockshanau öffnen',
      'loc.mapFoot': 'Hanau-Lamboy · Lamboystraße 18',
      'loc.route': 'Route planen',

      'foot.tagline': 'Café, Smoking Lounge & Gaming in Hanau-Lamboy — guter Kaffee, Drinks, Snacks, PlayStation und familiäre Atmosphäre.',
      'foot.col1': 'Entdecken',
      'foot.col2': 'Highlights',
      'foot.col3': 'Kontakt',
      'foot.imprint': 'Impressum',
      'foot.privacy': 'Datenschutz',
      'foot.credit': 'Website designed &amp; engineered by <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a>',

      'dock.route': 'Route',
      'dock.book': 'Anfrage',
      'dock.menu': 'Karte',
      'dock.ig': 'Instagram',

      'legal.imprint': `
        <h3>Impressum</h3>
        <p><strong>Moonrocks Hanau</strong><br>Lamboystraße 18<br>63452 Hanau, Deutschland</p>
        <h4>Kontakt</h4>
        <p>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a></p>
        <h4>Hinweis zur Demo-Version</h4>
        <p>Diese Website wurde als Konzept- und Demo-Präsentation von <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a> auf Basis öffentlich zugänglicher Standort- und Bewertungsdaten erstellt. Vollständige Angaben gemäß § 5 DDG (Inhaber/Rechtsform, Telefon, E-Mail, ggf. USt-IdNr.) werden vor der offiziellen Produktivschaltung durch den Betreiber ergänzt.</p>
      `,
      'legal.privacy': `
        <h3>Datenschutzhinweis</h3>
        <p>Diese Website speichert keinerlei Tracking-Cookies und übermittelt keine Formulardaten an einen eigenen Server. Beim Absenden des Anfrage-Assistenten wird der Text ausschließlich lokal in deine Zwischenablage kopiert und Instagram im Browser geöffnet.</p>
        <h4>Eingebettete Dienste</h4>
        <p>Zur Darstellung der Karte wird Google Maps geladen; externe Links führen zu Instagram und Google Maps. Für die Datenverarbeitung dort gelten die Datenschutzrichtlinien der jeweiligen Anbieter.</p>
        <h4>Lokale Einstellungen</h4>
        <p>Sprachauswahl (DE/EN) und Farbschema (Dark/Light) werden ausschließlich lokal im <code>localStorage</code> deines Browsers gespeichert.</p>
      `,
      'dm.greeting': 'Hey Moonrocks Hanau Team! Ich bin {name}.',
      'dm.topic': 'Anfrage: {topic}',
      'dm.guests': 'Personen / Zeit: {guests}',
      'dm.notes': 'Hinweis: {notes}',
      'dm.thanks': 'Danke euch und bis bald!',
    },

    en: {
      'meta.title': 'Moonrocks Hanau — Café, Smoking Lounge & Gaming in Lamboy',
      'meta.desc': 'Moonrocks Hanau at Lamboystraße 18 (63452 Hanau): Café, relaxed smoking lounge, PlayStation, darts, great coffee, tea, cold drinks & snacks. Rated 4.9 stars on Google.',

      'nav.ariaHome': 'Moonrocks Hanau Home',
      'nav.ariaMain': 'Main navigation',
      'nav.ariaLang': 'Choose language',
      'nav.ariaTheme': 'Switch color theme',
      'nav.ariaMenuOpen': 'Open menu',
      'nav.ariaMenuClose': 'Close menu',
      'nav.ariaDrawer': 'Mobile menu',
      'nav.ariaDock': 'Quick actions',
      'nav.lounge': 'Lounge',
      'nav.menu': 'Menu',
      'nav.gallery': 'Gallery',
      'nav.reviews': 'Reviews',
      'nav.location': 'Location',
      'nav.cta': 'Inquire',

      'hero.line1': 'Moonrocks',
      'hero.line2': '<em>Hanau.</em>',
      'hero.sub': 'Café, smoking lounge &amp; gaming at <strong>Lamboystraße 18</strong> — for standout coffee, traditional tulip-glass tea, cold drinks, PlayStation sessions, and unhurried nights with friends.',
      'hero.cta': 'Request a table',
      'hero.menuCta': 'Drinks &amp; snacks',
      'hero.loungeCta': 'Lounge &amp; gaming',
      'hero.igName': 'Instagram',
      'hero.mapsName': 'Google Maps',
      'hero.mapsMeta': '4.9 ★ · 25 reviews',

      'lounge.h1': 'Leave the rush',
      'lounge.h2': '<em>outside.</em>',
      'lounge.lead': 'Black tufted velvet booths, brass-framed marble tables, pop-art street murals under violet light, and a warm crew that feels like family.',
      'lounge.p1.title': 'Smoking Lounge',
      'lounge.p1.desc': 'Laid-back lounge setting bathed in deep violet light, crystal chandelier glow, and generous seating to unwind.',
      'lounge.p2.title': 'PlayStation & Darts',
      'lounge.p2.desc': 'PlayStation right by the sofa plus an electronic dartboard in the back corner — built for long sessions with friends.',
      'lounge.p3.title': 'Coffee, Tea & Drinks',
      'lounge.p3.desc': 'Guest-favorite coffee, freshly brewed amber tea in tulip glasses, chilled soft drinks, and energy drinks.',
      'lounge.p4.title': 'Snacks & Vending',
      'lounge.p4.desc': 'Curated counter snacks plus on-site vending machines whenever late-night cravings hit.',
      'lounge.feat.title': 'Living-room warmth in Hanau-Lamboy',
      'lounge.feat.body': 'Whether you drop in solo for a great cup of coffee, grab bar seats for two, or claim a booth for PlayStation night — Moonrocks keeps it easy.',
      'lounge.feat.r1k': 'Seating',
      'lounge.feat.r1v': 'Velvet booths, bar &amp; marble tables',
      'lounge.feat.r2k': 'Entertainment',
      'lounge.feat.r2v': 'PlayStation &amp; electronic darts',
      'lounge.feat.r3k': 'Price range',
      'lounge.feat.r3v': 'Fair lounge pricing (€ – €€)',
      'lounge.feat.r4k': 'Rating',
      'lounge.feat.r4v': '4.9 ★ on Google (25 reviews)',
      'lounge.feat.cta': 'Directions in Google Maps',

      'menu.h1': 'Drinks',
      'menu.h2': '<em>&amp; Snacks</em>',
      'menu.lead': 'An honest lineup crafted for relaxed afternoons and late lounge sessions — served fresh at the bar.',
      'menu.ariaTabs': 'Menu categories',
      'menu.t1': 'Coffee & Tea',
      'menu.t2': 'Cold Drinks',
      'menu.t3': 'Snacks & Vending',

      'menu.hot1.name': 'Espresso & Specialty Coffee',
      'menu.hot1.tag': 'Guest favorite',
      'menu.hot1.desc': 'Rich espresso, silky cappuccino, and fresh coffee drinks repeatedly praised across Google reviews.',
      'menu.hot2.name': 'Tulip-Glass Black Tea',
      'menu.hot2.tag': 'Classic',
      'menu.hot2.desc': 'Freshly steeped aromatic tea served in a traditional tulip glass with sugar cubes on a glass saucer.',
      'menu.hot3.name': 'Seasonal Hot Drinks',
      'menu.hot3.tag': 'At the bar',
      'menu.hot3.desc': 'Rotating hot specials and milk options prepared fresh on request at the counter.',

      'menu.cold1.name': 'Chilled Soft Drinks & Sodas',
      'menu.cold1.tag': 'Ice cold',
      'menu.cold1.desc': 'Crisp classics and refreshing sodas over ice for unhurried lounge hangouts.',
      'menu.cold2.name': 'Energy Drinks & Refreshers',
      'menu.cold2.tag': 'Late session',
      'menu.cold2.desc': 'Ice-cold energy drinks to keep PlayStation matches and darts rounds going.',
      'menu.cold3.name': 'Iced Coffee & Bar Specials',
      'menu.cold3.tag': 'Signature',
      'menu.cold3.desc': 'Cold coffee pours and refreshing house pours — check the daily lineup right at the bar.',

      'menu.snk1.name': 'Sweet & Savory Lounge Snacks',
      'menu.snk1.tag': 'Dine in',
      'menu.snk1.desc': 'Easy bites and snacks paired with coffee, tea, and long gaming evenings.',
      'menu.snk2.name': 'On-Site Vending Machines',
      'menu.snk2.tag': 'Grab & chill',
      'menu.snk2.desc': 'Dedicated in-lounge vending machines for quick snacks and cold drinks with zero wait.',
      'menu.snk3.name': 'Solo Guests & Groups',
      'menu.snk3.tag': 'Lamboystr. 18',
      'menu.snk3.desc': 'Everything is made to be enjoyed at your own pace inside the lounge.',

      'menu.note': 'See today’s full drinks selection, specials, and prices directly at the bar on Lamboystraße 18 or in our stories at @moonrockshanau.',

      'gal.h1': 'Atmosphere',
      'gal.h2': '<em>&amp; Street Art</em>',
      'gal.lead': 'Tufted dark velvet, pop-art murals under ultraviolet light, brass-gold tables, and the calm pulse of Hanau-Lamboy. Tap any photo to zoom.',
      'gal.igCta': 'More moments on @moonrockshanau',
      'gal.mapsCta': 'Photos on Google Maps',

      'rev.h1': 'Real voices',
      'rev.h2': '<em>from Hanau</em>',
      'rev.lead': 'Rated 4.9 out of 5 on Google — 24 out of 25 guests give full five stars for the vibe, coffee, and hospitality.',
      'rev.count': '25 reviews',
      'rev.q1': '“Moonrocks is truly the best place to escape from everyday life, clear your head, and spend an unforgettable and fun time with friends. Everyone there is cool and friendly — Moonrocks is like a family.”',
      'rev.q2': '“The owner is outstanding and the venue is super welcoming. For me, the best spot in Germany.”',
      'rev.q3': '“Such warm people — both the staff and the crowd. A wonderful retreat with great drinks, a heartfelt welcome, and especially good coffee.”',
      'rev.q4': '“Completely relaxed atmosphere, super friendly staff, and a drink menu that leaves nothing to be desired — a place you genuinely want to stay.”',
      'rev.badge': 'Google Review',
      'rev.allCta': 'Read all 25 reviews on Google',

      'inq.h1': 'Request a',
      'inq.h2': '<em>table or session</em>',
      'inq.lead': 'Planning an evening with friends, want to check PlayStation availability, or confirm today’s hours? Draft your message in seconds for Instagram DM.',
      'inq.cardTitle': 'Direct to @moonrockshanau',
      'inq.cardSub': 'Your message is copied automatically and Instagram opens in a new tab.',
      'inq.lblTopic': 'Area / Occasion',
      'inq.optLounge': 'Lounge table / Velvet booth',
      'inq.optPs': 'PlayStation session',
      'inq.optDarts': 'Darts & drinks with friends',
      'inq.optGroup': 'Group hangout / Evening plan',
      'inq.optHours': 'Ask about today’s hours',
      'inq.lblName': 'Your name',
      'inq.phName': 'e.g. Deniz',
      'inq.lblGuests': 'Guests & preferred time',
      'inq.phGuests': 'e.g. 4 people, Friday evening',
      'inq.lblNotes': 'Note (optional)',
      'inq.phNotes': 'Preferred spot, gaming, or question',
      'inq.submit': 'Copy message & open Instagram',
      'inq.mapsBtn': 'Get directions',

      'faq.q1': 'Where exactly is Moonrocks Hanau located?',
      'faq.a1': 'You’ll find us at Lamboystraße 18, 63452 Hanau (Lamboy district). Tap the Google Maps route link below for direct turn-by-turn navigation.',
      'faq.q2': 'What can I expect inside?',
      'faq.a2': 'A relaxed smoking lounge and café featuring dark velvet booths, bold pop-art murals, standout coffee, tulip-glass tea, cold drinks, snacks, vending machines, PlayStation, and darts.',
      'faq.q3': 'What are the current opening hours?',
      'faq.a3': 'Because hours can vary by day and are not currently published on Google Maps, please check @moonrockshanau on Instagram for today’s live hours and updates.',
      'faq.q4': 'Can I walk in solo or with a group?',
      'faq.a4': 'Walk-ins — whether solo for a coffee or with friends — are always welcome. For larger groups or a dedicated PlayStation spot, send us a quick DM on Instagram.',

      'loc.h1': 'Location',
      'loc.h2': '<em>&amp; Directions</em>',
      'loc.lead': 'Right in Hanau-Lamboy, easy to reach from central Hanau and across the Main-Kinzig region.',
      'loc.addrLbl': 'Address',
      'loc.plusLbl': 'Plus Code',
      'loc.igLbl': 'Instagram & DMs',
      'loc.mapsLbl': 'Google Profile',
      'loc.mapsVal': '4.9 ★ (25 reviews)',
      'loc.copy': 'Copy',
      'loc.copied': 'Copied',
      'loc.open': 'Open',
      'loc.toastAddr': 'Address copied',
      'loc.toastPlus': 'Plus Code copied',
      'loc.toastMsg': 'Message copied — paste it into Instagram DM',
      'loc.hoursTitle': 'Opening Hours & Daily Updates',
      'loc.hoursText': 'For live daily opening hours, lounge specials, and PlayStation availability, check our Instagram stories or send a quick DM to @moonrockshanau.',
      'loc.hoursCta': 'Open @moonrockshanau on Instagram',
      'loc.mapFoot': 'Hanau-Lamboy · Lamboystraße 18',
      'loc.route': 'Plan route',

      'foot.tagline': 'Café, smoking lounge & gaming in Hanau-Lamboy — great coffee, cold drinks, snacks, PlayStation, and family-like hospitality.',
      'foot.col1': 'Explore',
      'foot.col2': 'Highlights',
      'foot.col3': 'Connect',
      'foot.imprint': 'Imprint',
      'foot.privacy': 'Privacy',
      'foot.credit': 'Website designed &amp; engineered by <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a>',

      'dock.route': 'Route',
      'dock.book': 'Inquire',
      'dock.menu': 'Menu',
      'dock.ig': 'Instagram',

      'legal.imprint': `
        <h3>Imprint</h3>
        <p><strong>Moonrocks Hanau</strong><br>Lamboystraße 18<br>63452 Hanau, Germany</p>
        <h4>Contact</h4>
        <p>Instagram: <a href="https://www.instagram.com/moonrockshanau/" target="_blank" rel="noopener noreferrer">@moonrockshanau</a></p>
        <h4>Demo Notice</h4>
        <p>This concept website was crafted by <a href="https://www.naser-solutions.de/" target="_blank" rel="noopener noreferrer">NASer Solutions</a> using publicly available Google Maps and business information. Complete statutory operator details pursuant to § 5 DDG will be added by the venue owner prior to official production launch.</p>
      `,
      'legal.privacy': `
        <h3>Privacy Notice</h3>
        <p>This website sets no tracking cookies and transmits no form submissions to a backend server. Submitting the inquiry helper copies your message locally to your clipboard and opens Instagram in a new tab.</p>
        <h4>Embedded Services</h4>
        <p>Google Maps is embedded to show the venue location, and outbound links open Instagram and Google Maps under their respective privacy policies.</p>
        <h4>Local Preferences</h4>
        <p>Language (DE/EN) and theme (Dark/Light) preferences are stored exclusively in your browser’s <code>localStorage</code>.</p>
      `,
      'dm.greeting': 'Hey Moonrocks Hanau team! I’m {name}.',
      'dm.topic': 'Request: {topic}',
      'dm.guests': 'Guests / Time: {guests}',
      'dm.notes': 'Note: {notes}',
      'dm.thanks': 'Thanks and see you soon!',
    },
  };

  let currentLang = 'de';

  function normalizeLang(raw) {
    if (!raw) return null;
    const v = String(raw).toLowerCase();
    if (v === 'de' || v.startsWith('de-')) return 'de';
    if (v === 'en' || v.startsWith('en-')) return 'en';
    return null;
  }

  function detectInitialLang() {
    try {
      const fromUrl = normalizeLang(new URLSearchParams(window.location.search).get('lang'));
      if (fromUrl) return fromUrl;
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}
    return 'de';
  }

  function t(key, vars) {
    let val = (DICT[currentLang] && DICT[currentLang][key]) || DICT.de[key] || '';
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        val = val.replace(`{${k}}`, v);
      }
    }
    return val;
  }

  function applyLang(lang, persist = true) {
    lang = normalizeLang(lang) || 'de';
    currentLang = lang;
    document.documentElement.lang = lang;

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (k) el.innerHTML = t(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (k) el.setAttribute('aria-label', t(k));
    });
    document.querySelectorAll('[data-i18n-toast]').forEach((el) => {
      const k = el.getAttribute('data-i18n-toast');
      if (k) el.setAttribute('data-toast', t(k));
    });

    const cur = document.getElementById('lang-current');
    if (cur) cur.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-lang-option]').forEach((opt) => {
      const active = opt.getAttribute('data-lang-option') === lang;
      opt.classList.toggle('is-active', active);
      opt.setAttribute('aria-checked', String(active));
    });

    window.dispatchEvent(new CustomEvent('moonrocks:langchange', { detail: { lang } }));
  }

  window.moonrocksI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLang(lang, true),
    t,
  };

  document.addEventListener('DOMContentLoaded', () => {
    const initial = detectInitialLang();
    if (initial !== 'de') {
      applyLang(initial, false);
    } else {
      const cur = document.getElementById('lang-current');
      if (cur) cur.textContent = 'DE';
    }
  });
})();
