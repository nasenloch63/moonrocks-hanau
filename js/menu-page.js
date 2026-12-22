/* ==========================================================================
   Moonrock's Hanau — Interactive QR Speisekarte, Cart & 🎵 Musikvorschlag Engine
   100% Real Data from js/menu-data.js · Table Orders (Tisch 1–15) · WhatsApp
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.MOONROCKS_MENU;
  if (!DATA) return;

  const CART_KEY = 'moonrocks_qr_cart_v1';
  const ITEM_MAP = new Map();
  DATA.categories.forEach((cat) => {
    cat.items.forEach((item) => {
      ITEM_MAP.set(item.id, { ...item, catId: cat.id, catTitle: cat.title.de });
    });
  });

  const TOTAL_ITEM_COUNT = ITEM_MAP.size;

  const state = {
    cart: loadCart(), // { [itemId]: qty }
    searchQuery: '',
    musicVibe: '',
    musicSong: '',
    musicOpen: false,
    sheetOpen: false,
    lastOrderText: ''
  };

  /* ---- DOM References ---- */
  const menuRoot = document.getElementById('menuCategoriesRoot');
  const searchInput = document.getElementById('menuSearchInput');
  const searchClear = document.getElementById('menuSearchClear');
  const searchCount = document.getElementById('menuSearchCount');
  const catPills = Array.from(document.querySelectorAll('.qr-cat-pill'));

  const cartAside = document.getElementById('cartAside');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartSheetClose = document.getElementById('cartSheetClose');
  const dockOpenCartBtn = document.getElementById('dockOpenCartBtn');
  const dockMusicBtn = document.getElementById('dockMusicBtn');
  const headerMusicBtn = document.getElementById('headerMusicBtn');
  const heroMusicBtn = document.getElementById('heroMusicBtn');

  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotalVal');
  const dockCountEl = document.getElementById('dockCartCount');
  const dockTotalEl = document.getElementById('dockCartTotal');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartClearBtn = document.getElementById('cartClearBtn');

  const orderForm = document.getElementById('orderForm');
  const orderName = document.getElementById('orderName');
  const orderTable = document.getElementById('orderTable');
  const orderNote = document.getElementById('orderNote');
  const orderStatusMsg = document.getElementById('orderStatusMsg');
  const orderPreviewBox = document.getElementById('orderPreviewBox');
  const orderPreviewId = document.getElementById('orderPreviewId');
  const orderPreviewText = document.getElementById('orderPreviewText');
  const orderWaLink = document.getElementById('orderWaLink');
  const copyOrderTextBtn = document.getElementById('copyOrderTextBtn');

  const musicBox = document.getElementById('musikwunsch');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicTogglePill = document.getElementById('musicTogglePill');
  const musicSummarySub = document.getElementById('musicSummarySub');
  const musicVibeChips = document.getElementById('musicVibeChips');
  const musicSongInput = document.getElementById('musicSongInput');
  const sendMusicOnlyBtn = document.getElementById('sendMusicOnlyBtn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  function loadCart() {
    try {
      const raw = sessionStorage.getItem(CART_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      const valid = {};
      Object.entries(parsed).forEach(([id, qty]) => {
        if (ITEM_MAP.has(id) && Number.isInteger(qty) && qty > 0) {
          valid[id] = qty;
        }
      });
      return valid;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- Populate Table Selector (Tisch 1–15) ---- */
  function initTableSelector() {
    if (!orderTable) return;
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= (DATA.tablesCount || 15); i += 1) {
      const opt = document.createElement('option');
      opt.value = `Tisch ${i}`;
      opt.textContent = `Tisch ${i}`;
      frag.appendChild(opt);
    }
    orderTable.appendChild(frag);

    // Optional URL query ?tisch=4 preselection for QR table stickers!
    try {
      const params = new URLSearchParams(window.location.search);
      const tParam = params.get('tisch') || params.get('table');
      if (tParam) {
        const num = parseInt(tParam, 10);
        if (num >= 1 && num <= (DATA.tablesCount || 15)) {
          orderTable.value = `Tisch ${num}`;
        }
      }
    } catch {}
  }

  /* ---- Render All 7 Categories & 89 Items ---- */
  function renderMenu() {
    if (!menuRoot) return;
    const q = state.searchQuery.trim().toLowerCase();
    let visibleTotal = 0;

    const htmlParts = DATA.categories.map((cat) => {
      const matchedItems = q
        ? cat.items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              (item.desc && item.desc.toLowerCase().includes(q)) ||
              cat.title.de.toLowerCase().includes(q)
          )
        : cat.items;

      visibleTotal += matchedItems.length;
      const hiddenAttr = matchedItems.length === 0 ? ' hidden' : '';

      const itemsHtml = matchedItems
        .map((item) => {
          const qty = state.cart[item.id] || 0;
          const tags = [
            item.bestseller ? '<span class="qr-item-tag qr-item-tag--best">Bestseller</span>' : '',
            item.isNew ? '<span class="qr-item-tag qr-item-tag--new">NEU</span>' : ''
          ].join('');

          const controlHtml =
            qty > 0
              ? `<div class="qr-stepper" data-item-stepper="${item.id}">
                  <button type="button" class="qr-step-btn" data-cart-dec="${item.id}" aria-label="${escapeHtml(item.name)} entfernen">−</button>
                  <span class="qr-step-qty tabular-num">${qty}</span>
                  <button type="button" class="qr-step-btn qr-step-btn--plus" data-cart-inc="${item.id}" aria-label="${escapeHtml(item.name)} hinzufügen">+</button>
                </div>`
              : `<button type="button" class="qr-add-btn" data-cart-inc="${item.id}">+ In den Warenkorb</button>`;

          return `
            <article class="qr-item-card${qty > 0 ? ' in-cart' : ''}" data-item-card="${item.id}">
              <div class="qr-item-info">
                <div class="qr-item-name-line">
                  <span class="qr-item-name">${escapeHtml(item.name)}</span>
                  ${tags}
                </div>
                ${item.desc ? `<p class="qr-item-desc">${escapeHtml(item.desc)}</p>` : ''}
              </div>
              <div class="qr-item-right">
                <span class="qr-item-price tabular-num">${DATA.formatEuro(item.price, item.pricePrefix)}</span>
                ${controlHtml}
              </div>
            </article>
          `;
        })
        .join('');

      return `
        <section class="qr-cat-section glass-surface" id="${cat.id}"${hiddenAttr}>
          <div class="qr-cat-head">
            <h2 class="qr-cat-title">${escapeHtml(cat.heading.de)}</h2>
            <span class="qr-cat-meta tabular-num">${matchedItems.length} Artikel</span>
          </div>
          <div class="qr-items-grid">
            ${itemsHtml}
          </div>
        </section>
      `;
    });

    const emptyHtml = `
      <div class="qr-empty-search glass-surface" id="emptySearchBox"${visibleTotal > 0 ? ' hidden' : ''}>
        <p style="margin:0 0 12px; font-weight:600; color:var(--ink);">Kein Treffer für „${escapeHtml(state.searchQuery)}“</p>
        <button type="button" class="btn-glass btn-sm" id="resetSearchInlineBtn">Alle ${TOTAL_ITEM_COUNT} Artikel anzeigen</button>
      </div>
    `;

    menuRoot.innerHTML = htmlParts.join('') + emptyHtml;

    if (searchCount) {
      searchCount.textContent =
        visibleTotal === TOTAL_ITEM_COUNT
          ? `${TOTAL_ITEM_COUNT} Artikel`
          : `${visibleTotal} / ${TOTAL_ITEM_COUNT}`;
    }

    const resetBtn = document.getElementById('resetSearchInlineBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (searchClear) searchClear.hidden = true;
        renderMenu();
      });
    }
  }

  /* ---- Update a Single Product Card Control Without Full Rerender ---- */
  function syncProductCard(itemId) {
    const card = menuRoot && menuRoot.querySelector(`[data-item-card="${itemId}"]`);
    if (!card) return;
    const item = ITEM_MAP.get(itemId);
    if (!item) return;
    const qty = state.cart[itemId] || 0;
    card.classList.toggle('in-cart', qty > 0);
    const rightEl = card.querySelector('.qr-item-right');
    if (!rightEl) return;

    const controlHtml =
      qty > 0
        ? `<div class="qr-stepper" data-item-stepper="${item.id}">
            <button type="button" class="qr-step-btn" data-cart-dec="${item.id}" aria-label="${escapeHtml(item.name)} entfernen">−</button>
            <span class="qr-step-qty tabular-num">${qty}</span>
            <button type="button" class="qr-step-btn qr-step-btn--plus" data-cart-inc="${item.id}" aria-label="${escapeHtml(item.name)} hinzufügen">+</button>
          </div>`
        : `<button type="button" class="qr-add-btn" data-cart-inc="${item.id}">+ In den Warenkorb</button>`;

    rightEl.innerHTML = `<span class="qr-item-price tabular-num">${DATA.formatEuro(item.price, item.pricePrefix)}</span>${controlHtml}`;
  }

  /* ---- Cart Mutations & Rendering ---- */
  function updateCartQty(itemId, delta) {
    if (!ITEM_MAP.has(itemId)) return;
    const next = (state.cart[itemId] || 0) + delta;
    if (next <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = next;
    }
    saveCart();
    syncProductCard(itemId);
    renderCart();
    clearOrderError();
    if (delta > 0 && next === 1) {
      const item = ITEM_MAP.get(itemId);
      showToast(`${item.name} im Warenkorb`);
    }
  }

  function clearCart() {
    const prevIds = Object.keys(state.cart);
    state.cart = {};
    saveCart();
    prevIds.forEach(syncProductCard);
    renderCart();
    if (orderPreviewBox) orderPreviewBox.hidden = true;
    showToast('Warenkorb geleert');
  }

  function getCartStats() {
    let count = 0;
    let total = 0;
    const entries = [];
    Object.entries(state.cart).forEach(([id, qty]) => {
      const item = ITEM_MAP.get(id);
      if (!item || qty <= 0) return;
      count += qty;
      total += item.price * qty;
      entries.push({ item, qty, lineTotal: item.price * qty });
    });
    return { count, total, entries };
  }

  function renderCart() {
    const { count, total, entries } = getCartStats();
    const formattedTotal = DATA.formatEuro(total);

    if (cartCountEl) cartCountEl.textContent = String(count);
    if (cartTotalEl) cartTotalEl.textContent = formattedTotal;
    if (dockCountEl) dockCountEl.textContent = String(count);
    if (dockTotalEl) dockTotalEl.textContent = formattedTotal;
    if (cartClearBtn) cartClearBtn.hidden = count === 0;

    if (!cartItemsList) return;
    if (entries.length === 0) {
      cartItemsList.innerHTML = '<p class="qr-cart-empty">Noch keine Produkte im Warenkorb.</p>';
      return;
    }

    cartItemsList.innerHTML = entries
      .map(
        ({ item, qty, lineTotal }) => `
        <div class="qr-cart-item">
          <div class="qr-cart-item-meta">
            <span class="qr-cart-item-name">${escapeHtml(item.name)}</span>
            <span class="qr-cart-item-sub tabular-num">${qty} × ${DATA.formatEuro(item.price, item.pricePrefix)} = ${DATA.formatEuro(lineTotal)}</span>
          </div>
          <div class="qr-stepper">
            <button type="button" class="qr-step-btn" data-cart-dec="${item.id}" aria-label="${escapeHtml(item.name)} reduzieren">−</button>
            <span class="qr-step-qty tabular-num">${qty}</span>
            <button type="button" class="qr-step-btn qr-step-btn--plus" data-cart-inc="${item.id}" aria-label="${escapeHtml(item.name)} erhöhen">+</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  /* ---- 🎵 Musikvorschlag (Song Request) Studio ---- */
  function initMusicStudio() {
    if (!musicVibeChips) return;
    const vibes = DATA.musicVibes || ['Deutschrap', 'RnB & Hip-Hop', 'Afrobeats', 'Chill Vibes', 'Oriental / Türkisch'];
    musicVibeChips.innerHTML = vibes
      .map((vibe) => `<button type="button" class="qr-vibe-chip" data-vibe="${escapeHtml(vibe)}" aria-pressed="false">${escapeHtml(vibe)}</button>`)
      .join('');

    musicVibeChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vibe]');
      if (!btn) return;
      const chosen = btn.dataset.vibe;
      state.musicVibe = state.musicVibe === chosen ? '' : chosen;
      musicVibeChips.querySelectorAll('.qr-vibe-chip').forEach((chip) => {
        const active = chip.dataset.vibe === state.musicVibe;
        chip.classList.toggle('is-selected', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncMusicUi();
    });

    if (musicSongInput) {
      musicSongInput.addEventListener('input', () => {
        state.musicSong = musicSongInput.value.trim();
        syncMusicUi();
        clearOrderError();
      });
    }

    if (musicToggleBtn) {
      musicToggleBtn.addEventListener('click', () => {
        setMusicOpen(!state.musicOpen);
      });
    }

    if (sendMusicOnlyBtn) {
      sendMusicOnlyBtn.addEventListener('click', () => {
        prepareWhatsAppMessage({ musicOnly: true });
      });
    }

    // Header, Hero & Mobile Dock quick Music Request buttons
    [headerMusicBtn, heroMusicBtn, dockMusicBtn].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener('click', () => openMusicStudioFocus());
    });

    // Support direct anchor link /speisekarte/#musikwunsch from main page
    if (window.location.hash === '#musikwunsch') {
      setTimeout(() => openMusicStudioFocus(), 180);
    }
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#musikwunsch') {
        openMusicStudioFocus();
      }
    });
  }

  function setMusicOpen(open) {
    state.musicOpen = open;
    if (musicBox) musicBox.classList.toggle('is-open', open);
    if (musicToggleBtn) musicToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    syncMusicUi();
  }

  function openMusicStudioFocus() {
    if (window.innerWidth < 1120) {
      setCartSheetOpen(true);
    }
    setMusicOpen(true);
    setTimeout(() => {
      if (musicBox) {
        musicBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (musicSongInput) musicSongInput.focus();
    }, 120);
  }

  function getFormattedMusicWish() {
    const song = state.musicSong.trim();
    const vibe = state.musicVibe.trim();
    if (!song && !vibe) return '';
    if (vibe && song) return `[${vibe}] ${song}`;
    return song || `Vibe: ${vibe}`;
  }

  function syncMusicUi() {
    const wish = getFormattedMusicWish();
    const hasWish = Boolean(wish);
    if (musicBox) musicBox.classList.toggle('has-wish', hasWish);
    if (headerMusicBtn) headerMusicBtn.classList.toggle('has-wish', hasWish);
    if (dockMusicBtn) dockMusicBtn.classList.toggle('has-wish', hasWish);

    if (musicSummarySub) {
      musicSummarySub.textContent = hasWish
        ? `Aktiv: ${wish}`
        : 'Wünsch dir einen Song für die Lounge';
    }
    if (musicTogglePill) {
      if (state.musicOpen) {
        musicTogglePill.textContent = 'Fertig';
      } else {
        musicTogglePill.textContent = hasWish ? 'Ändern' : '+ Song';
      }
    }
  }

  /* ---- Mobile Bottom Sheet Toggle ---- */
  function setCartSheetOpen(open) {
    state.sheetOpen = open;
    if (cartAside) cartAside.classList.toggle('is-sheet-open', open);
    if (cartBackdrop) {
      cartBackdrop.classList.toggle('is-open', open);
      cartBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
    document.body.style.overflow = open && window.innerWidth < 1120 ? 'hidden' : '';
  }

  /* ---- WhatsApp Order & Song-Request Preparation ---- */
  function clearOrderError() {
    if (orderStatusMsg) {
      orderStatusMsg.hidden = true;
      orderStatusMsg.textContent = '';
    }
    if (orderTable) orderTable.classList.remove('is-error');
    if (musicSongInput) musicSongInput.classList.remove('is-error');
  }

  function showOrderError(msg, focusEl) {
    if (orderStatusMsg) {
      orderStatusMsg.textContent = msg;
      orderStatusMsg.hidden = false;
    }
    if (focusEl) {
      focusEl.classList.add('is-error');
      focusEl.focus();
    }
    showToast(msg);
  }

  function generateOrderId() {
    const code = Math.floor(1000 + Math.random() * 9000);
    return `MR-${code}`;
  }

  function prepareWhatsAppMessage({ musicOnly = false } = {}) {
    clearOrderError();
    const { count, total, entries } = getCartStats();
    const tableVal = orderTable ? orderTable.value.trim() : '';
    const nameVal = orderName ? orderName.value.trim() : '';
    const noteVal = orderNote ? orderNote.value.trim() : '';
    const wishVal = getFormattedMusicWish();

    if (musicOnly) {
      if (!wishVal) {
        setMusicOpen(true);
        showOrderError('Bitte gib zuerst einen Song, Artist oder Vibe ein.', musicSongInput);
        return;
      }
      if (!tableVal) {
        showOrderError('Bitte wähle deinen Tisch (Tisch 1–15) aus.', orderTable);
        return;
      }
    } else {
      if (count === 0 && !wishVal) {
        showOrderError('Bitte wähle mindestens ein Produkt oder einen Musikvorschlag aus.');
        return;
      }
      if (!tableVal) {
        showOrderError('Bitte wähle deinen Tisch (Tisch 1–15) aus.', orderTable);
        return;
      }
    }

    const orderId = generateOrderId();
    const lines = [];

    if (musicOnly || count === 0) {
      lines.push("🌙 Moonrock's Hanau — Musikvorschlag");
      lines.push(`Wunsch-ID: ${orderId}`);
      lines.push(`Tisch: ${tableVal}`);
      if (nameVal) lines.push(`Name: ${nameVal}`);
      lines.push('');
      lines.push(`🎵 Musikvorschlag: ${wishVal}`);
      if (noteVal) lines.push(`Hinweis: ${noteVal}`);
    } else {
      lines.push("🌙 Moonrock's Hanau — Tischbestellung");
      lines.push(`Bestellnummer: ${orderId}`);
      lines.push('Bestellart: Vor-Ort-Bestellung am Tisch');
      lines.push(`Tisch: ${tableVal}`);
      if (nameVal) lines.push(`Name: ${nameVal}`);
      lines.push('');
      lines.push('Bestellung:');
      entries.forEach(({ item, qty, lineTotal }) => {
        lines.push(`• ${qty}× ${item.name} (${DATA.formatEuro(lineTotal)})`);
      });
      lines.push('');
      lines.push(`Gesamt: ${DATA.formatEuro(total)}`);
      if (noteVal) lines.push(`Hinweis: ${noteVal}`);
      if (wishVal) {
        lines.push('');
        lines.push(`🎵 Musikvorschlag: ${wishVal}`);
      }
    }

    const message = lines.join('\n');
    const waUrl = `${DATA.whatsappBase}?text=${encodeURIComponent(message)}`;
    state.lastOrderText = message;

    if (orderPreviewId) orderPreviewId.textContent = orderId;
    if (orderPreviewText) orderPreviewText.textContent = message;
    if (orderWaLink) orderWaLink.href = waUrl;
    if (orderPreviewBox) {
      orderPreviewBox.hidden = false;
      orderPreviewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    showToast(musicOnly ? `Musikvorschlag ${orderId} bereit!` : `Bestellung ${orderId} für WhatsApp bereit!`);
  }

  /* ---- Event Delegation & Listeners ---- */
  function initInteractions() {
    // Delegated Add / Increment / Decrement across Menu Grid & Cart Panel
    document.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) {
        updateCartQty(inc.dataset.cartInc, 1);
        return;
      }
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) {
        updateCartQty(dec.dataset.cartDec, -1);
      }
    });

    if (cartClearBtn) cartClearBtn.addEventListener('click', clearCart);

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value;
        if (searchClear) searchClear.hidden = !state.searchQuery;
        renderMenu();
      });
    }
    if (searchClear) {
      searchClear.addEventListener('click', () => {
        state.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        searchClear.hidden = true;
        renderMenu();
      });
    }

    if (orderForm) {
      orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        prepareWhatsAppMessage({ musicOnly: false });
      });
    }

    if (orderTable) {
      orderTable.addEventListener('change', clearOrderError);
    }

    if (copyOrderTextBtn) {
      copyOrderTextBtn.addEventListener('click', () => {
        if (!state.lastOrderText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(state.lastOrderText)
            .then(() => showToast('Bestelltext kopiert!'))
            .catch(() => showToast('Text markieren zum Kopieren'));
        }
      });
    }

    // Mobile Sheet Open/Close
    if (dockOpenCartBtn) dockOpenCartBtn.addEventListener('click', () => setCartSheetOpen(true));
    if (cartSheetClose) cartSheetClose.addEventListener('click', () => setCartSheetOpen(false));
    if (cartBackdrop) cartBackdrop.addEventListener('click', () => setCartSheetOpen(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.sheetOpen) setCartSheetOpen(false);
    });

    // Copy Address Button
    const copyAddr = document.getElementById('copyAddressBtn');
    if (copyAddr) {
      copyAddr.addEventListener('click', () => {
        const text = copyAddr.dataset.copy || 'Lamboystraße 18, 63452 Hanau';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(text)
            .then(() => showToast('Adresse kopiert: Lamboystraße 18'))
            .catch(() => {});
        }
      });
    }
  }

  /* ---- Scroll-Spy for Sticky Category Pills ---- */
  function initScrollSpy() {
    if (!catPills.length || !('IntersectionObserver' in window)) return;
    const targets = catPills
      .map((pill) => document.getElementById(pill.dataset.navTarget))
      .filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          catPills.forEach((pill) => {
            const active = pill.dataset.navTarget === id;
            pill.classList.toggle('is-active', active);
            if (active && pill.parentElement) {
              // Keep active pill visible horizontally without jarring vertical scroll
              const parent = pill.parentElement;
              const pillLeft = pill.offsetLeft;
              const pillRight = pillLeft + pill.offsetWidth;
              if (pillLeft < parent.scrollLeft || pillRight > parent.scrollLeft + parent.clientWidth) {
                parent.scrollTo({ left: Math.max(0, pillLeft - 16), behavior: 'smooth' });
              }
            }
          });
        });
      },
      { rootMargin: '-180px 0px -60% 0px', threshold: 0.01 }
    );

    targets.forEach((el) => io.observe(el));
  }

  /* ---- GPU Scroll Choreography (UV Chandelier Backdrop + Progress Beam) ---- */
  function initScrollChoreography() {
    const progressEl = document.getElementById('scrollProgress');
    const latticeEl = document.getElementById('uvCrystalLattice');
    const travelGlowEl = document.getElementById('uvTravelGlow');
    const prismRaysEl = document.getElementById('uvPrismRays');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    function onFrame() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, y / docH));

      if (progressEl) progressEl.style.transform = `scaleX(${pct.toFixed(4)})`;
      if (!reduced) {
        if (latticeEl) latticeEl.style.transform = `translate3d(0, ${(-pct * 150).toFixed(1)}px, 0)`;
        if (travelGlowEl) travelGlowEl.style.transform = `translate3d(0, ${(pct * 64 - 8).toFixed(1)}vh, 0)`;
        if (prismRaysEl) prismRaysEl.style.transform = `translate3d(${(pct * 22 - 11).toFixed(1)}px, ${(-pct * 38).toFixed(1)}px, 0)`;
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onFrame);
        }
      },
      { passive: true }
    );
    onFrame();
  }

  /* ---- Scroll-Activated Neon Headings & Reveal ---- */
  function initRevealsAndNeon() {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const neonHeads = Array.from(document.querySelectorAll('.neon-heading'));

    function sweepVisible() {
      const cutoff = window.innerHeight * 1.06;
      reveals.forEach((el) => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < cutoff) {
          el.classList.add('is-in');
        }
      });
      neonHeads.forEach((el) => {
        if (!el.classList.contains('is-lit') && el.getBoundingClientRect().top < cutoff) {
          el.classList.add('is-lit');
        }
      });
    }

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'));
      neonHeads.forEach((el) => el.classList.add('is-lit'));
      return;
    }

    const revIo = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );
    reveals.forEach((el) => revIo.observe(el));

    const neonIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-lit');
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 20px 0px' }
    );
    neonHeads.forEach((el) => neonIo.observe(el));

    window.addEventListener('scroll', sweepVisible, { passive: true });
    sweepVisible();
  }

  /* ---- Radial Dark / Light Theme Toggle ---- */
  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      const apply = () => {
        html.setAttribute('data-theme', next);
        try {
          localStorage.setItem('moonrocks_theme', next);
        } catch {}
      };
      if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const x = e.clientX || window.innerWidth - 40;
        const y = e.clientY || 32;
        const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const vt = document.startViewTransition(apply);
        vt.ready
          .then(() => {
            document.documentElement.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
              { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
            );
          })
          .catch(() => {});
      } else {
        apply();
      }
    });
  }

  /* ---- Highlight Today's Opening Hours & Year ---- */
  function initMeta() {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    const today = new Date().getDay();
    document.querySelectorAll('.hours-row[data-days]').forEach((row) => {
      const days = row.dataset.days.split(',').map((d) => parseInt(d, 10));
      if (days.includes(today)) row.classList.add('is-today');
    });
  }

  /* ---- Boot ---- */
  initTableSelector();
  renderMenu();
  renderCart();
  initMusicStudio();
  initInteractions();
  initScrollSpy();
  initScrollChoreography();
  initRevealsAndNeon();
  initThemeToggle();
  initMeta();
})();
