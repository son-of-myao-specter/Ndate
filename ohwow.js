/* =========================================
   NOORY — OHWOW STORE SCENE
   متجر OHWOW للأشياء اللطيفة والهدايا
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_OHWOW_LINES = [
    { speaker: "ناجي", text: "استني يا ملكتي، عندي لك مفاجأة صغيرة." },
    { speaker: "ناجي", text: "دخلنا OHWOW، واليوم لك حرية تختاري أي شيء يعجبك." },
    { speaker: "ناجي", text: "لا تسأليني عن السعر، أنا اليوم جاي أدلّعك وبس 😂❤️" },
    { speaker: "ناجي", text: "يلا ورّيني ذوقك يا دكتورة." }
  ];

  function getOhwowIntroLines() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.ohwow) || {};
    return Array.isArray(dlg.introLines) && dlg.introLines.length
      ? dlg.introLines
      : DEFAULT_OHWOW_LINES;
  }


  const PRODUCTS = [
    {
      id: "plush_bunny",
      name: "دمية أرنب لطيفة",
      category: "دمى وهدايا",
      price: 25,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <ellipse cx="24" cy="17" rx="5.5" ry="12" fill="#f7cfd9" stroke="#9e5d70" stroke-width="2"/>
        <ellipse cx="40" cy="17" rx="5.5" ry="12" fill="#f7cfd9" stroke="#9e5d70" stroke-width="2"/>
        <circle cx="32" cy="39" r="14" fill="#fff6f8" stroke="#9e5d70" stroke-width="2.2"/>
        <circle cx="27" cy="37" r="2" fill="#5b3b46"/>
        <circle cx="37" cy="37" r="2" fill="#5b3b46"/>
        <circle cx="32" cy="41" r="2.3" fill="#e07b94"/>
      </svg>`
    },
    {
      id: "mini_notebook",
      name: "دفتر ملاحظات مزخرف",
      category: "قرطاسية لطيفة",
      price: 15,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="17" y="12" width="30" height="40" rx="5" fill="#f9d8e2" stroke="#9e5d70" stroke-width="2.2"/>
        <line x1="14" y1="20" x2="21" y2="20" stroke="#7d4757" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="14" y1="32" x2="21" y2="32" stroke="#7d4757" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="14" y1="44" x2="21" y2="44" stroke="#7d4757" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="34" cy="32" r="6" fill="#fff9fb" stroke="#c97d88" stroke-width="1.8"/>
      </svg>`
    },
    {
      id: "cute_mug",
      name: "كوب سيراميك برسومات",
      category: "أكواب وإكسسوارات",
      price: 20,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="15" y="21" width="28" height="27" rx="6" fill="#fffaf7" stroke="#965a6c" stroke-width="2.2"/>
        <path d="M43 26h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#965a6c" stroke-width="2.2"/>
        <path d="M29 39c-5-3.5-6-7.5-3-9.5 1.8-1.2 3 .2 3 1.5 0-1.3 1.2-2.7 3-1.5 3 2 2 6-3 9.5z" fill="#d97a93"/>
      </svg>`
    },
    {
      id: "pastel_pens",
      name: "أقلام ملونة ناعمة",
      category: "قرطاسية لطيفة",
      price: 12,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="18" y="14" width="7" height="34" rx="3" fill="#e598b0" stroke="#7c4556" stroke-width="1.8"/>
        <polygon points="18,48 25,48 21.5,55" fill="#f3cfa4" stroke="#7c4556" stroke-width="1.6"/>
        <rect x="29" y="14" width="7" height="34" rx="3" fill="#a8c9b8" stroke="#4f7563" stroke-width="1.8"/>
        <polygon points="29,48 36,48 32.5,55" fill="#f3cfa4" stroke="#4f7563" stroke-width="1.6"/>
        <rect x="40" y="14" width="7" height="34" rx="3" fill="#e8c47a" stroke="#8a6829" stroke-width="1.8"/>
        <polygon points="40,48 47,48 43.5,55" fill="#f3cfa4" stroke="#8a6829" stroke-width="1.6"/>
      </svg>`
    },
    {
      id: "keychain_charm",
      name: "ميدالية مفاتيح مميزة",
      category: "أكواب وإكسسوارات",
      price: 10,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="18" r="6" fill="none" stroke="#9e6d36" stroke-width="2.4"/>
        <line x1="32" y1="24" x2="32" y2="32" stroke="#9e6d36" stroke-width="2.2"/>
        <circle cx="32" cy="40" r="11" fill="#f9d5e0" stroke="#9e5d70" stroke-width="2.2"/>
        <polygon points="32,33 34.2,37.6 39.2,38.3 35.6,41.8 36.5,46.8 32,44.4 27.5,46.8 28.4,41.8 24.8,38.3 29.8,37.6" fill="#f3c463"/>
      </svg>`
    },
    {
      id: "sticker_pack",
      name: "مجموعة ملصقات لطيفة",
      category: "قرطاسية لطيفة",
      price: 8,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="13" y="16" width="20" height="20" rx="5" fill="#ffd9e4" stroke="#a65d6a" stroke-width="2"/>
        <circle cx="43" cy="24" r="9" fill="#d9efe4" stroke="#5b8872" stroke-width="2"/>
        <rect x="24" y="34" width="24" height="15" rx="6" fill="#fff0c9" stroke="#a67c37" stroke-width="2"/>
      </svg>`
    },
    {
      id: "scented_candle",
      name: "شمعة معطرة صغيرة",
      category: "دمى وهدايا",
      price: 22,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 10c4 5 4 9 0 12-4-3-4-7 0-12z" fill="#f6b94d"/>
        <rect x="20" y="24" width="24" height="28" rx="6" fill="#fce4ec" stroke="#9e5d70" stroke-width="2.2"/>
        <line x1="20" y1="34" x2="44" y2="34" stroke="#d990a6" stroke-width="2"/>
      </svg>`
    },
    {
      id: "hair_clips_set",
      name: "مشابك شعر أنيقة",
      category: "أكواب وإكسسوارات",
      price: 14,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="14" y="24" width="36" height="7" rx="3.5" fill="#f0a8be" stroke="#8e4e62" stroke-width="1.8"/>
        <circle cx="23" cy="27.5" r="3" fill="#fff8fa"/>
        <rect x="16" y="36" width="32" height="7" rx="3.5" fill="#e5c175" stroke="#876526" stroke-width="1.8"/>
        <circle cx="40" cy="39.5" r="3" fill="#fffdf7"/>
      </svg>`
    },
    {
      id: "mini_bag",
      name: "حقيبة صغيرة عصرية",
      category: "أكواب وإكسسوارات",
      price: 30,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M23 24v-4a9 9 0 0 1 18 0v4" fill="none" stroke="#8f5467" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="15" y="24" width="34" height="28" rx="7" fill="#f8dce4" stroke="#8f5467" stroke-width="2.2"/>
        <line x1="15" y1="33" x2="49" y2="33" stroke="#c9889c" stroke-width="2"/>
      </svg>`
    },
    {
      id: "surprise_box",
      name: "صندوق مفاجآت صغير",
      category: "دمى وهدايا",
      price: 28,
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="14" y="26" width="36" height="25" rx="5" fill="#fff0f4" stroke="#965468" stroke-width="2.2"/>
        <rect x="12" y="20" width="40" height="8" rx="4" fill="#f2b8ca" stroke="#965468" stroke-width="2"/>
        <line x1="32" y1="20" x2="32" y2="51" stroke="#a65d6a" stroke-width="2.5"/>
      </svg>`
    }
  ];

  const CATEGORIES = [
    "الكل",
    "دمى وهدايا",
    "قرطاسية لطيفة",
    "أكواب وإكسسوارات"
  ];

  function normalizeOutfit(character, rawValue, fallback) {
    if (!rawValue) return fallback;
    const key = String(rawValue).trim().toLowerCase();

    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.normalizeOutfit === "function") {
      const norm = window.NOORY_CHARACTER_MANAGER.normalizeOutfit(character, key);
      if (norm) return norm;
    }

    const validNaji = ["default", "casual", "formal", "cinema", "dinner"];
    const validNoor = ["default", "casual", "elegant", "cinema", "dinner"];
    const list = character === "naji" ? validNaji : validNoor;

    if (character === "noor" && key === "formal") return "elegant";
    return list.includes(key) ? key : fallback;
  }

  function resolveSavedDressupOutfits(selections) {
    const sel = selections || {};
    const d = (sel.dressup && typeof sel.dressup === "object") ? sel.dressup : {};
    const cs = (sel.characterSettings && typeof sel.characterSettings === "object") ? sel.characterSettings : {};
    const mgr = (window.NOORY_CHARACTER_MANAGER && window.NOORY_CHARACTER_MANAGER.current) || {};

    const rawNaji =
      d.naji ||
      d.najiOutfit ||
      d.male ||
      d.outfitNaji ||
      d.najiStyle ||
      cs.najiOutfit ||
      mgr.najiOutfit ||
      "casual";

    const rawNoor =
      d.noor ||
      d.noorOutfit ||
      d.female ||
      d.outfitNoor ||
      d.noorStyle ||
      cs.noorOutfit ||
      mgr.noorOutfit ||
      "casual";

    return {
      naji: normalizeOutfit("naji", rawNaji, "casual"),
      noor: normalizeOutfit("noor", rawNoor, "casual")
    };
  }

  function getCharacterSrc(character, outfitId) {
    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.getOutfit === "function") {
      const p = window.NOORY_CHARACTER_MANAGER.getOutfit(character, outfitId);
      if (p) return p;
    }
    if (window.NOORY_CHARACTERS && typeof window.NOORY_CHARACTERS.getImage === "function") {
      const p = window.NOORY_CHARACTERS.getImage(character, outfitId);
      if (p) return p;
    }
    return `assets/characters/${character}-${outfitId}.webp`;
  }

  function findProduct(productId) {
    return PRODUCTS.find(p => p.id === productId) || null;
  }

  function render(context) {
    const { container, selections, saveGame, goToScene } = context;

    const outfits = resolveSavedDressupOutfits(selections);
    const savedOhwow =
      (selections && typeof selections.ohwow === "object" && selections.ohwow) || {};

    let activeCategory = CATEGORIES.includes(savedOhwow.activeCategory)
      ? savedOhwow.activeCategory
      : "الكل";

    let quantities = {};
    if (savedOhwow.quantities && typeof savedOhwow.quantities === "object") {
      Object.entries(savedOhwow.quantities).forEach(([id, qty]) => {
        const n = Number(qty || 0);
        if (n > 0 && findProduct(id)) {
          quantities[id] = n;
        }
      });
    } else if (Array.isArray(savedOhwow.items)) {
      savedOhwow.items.forEach(entry => {
        if (typeof entry === "string" && findProduct(entry)) {
          quantities[entry] = (quantities[entry] || 0) + 1;
        } else if (entry && typeof entry === "object" && entry.id && findProduct(entry.id)) {
          quantities[entry.id] = Math.max(1, Number(entry.quantity || entry.qty || 1));
        }
      });
    }

    let giftForNoor = savedOhwow.giftForNoor || "";
    let giftForNaji = savedOhwow.giftForNaji || "";
    let checkedOut = Boolean(savedOhwow.checkedOut);

    function syncMainCharacterStage() {
      const mainStage = document.getElementById("characterStage");
      if (mainStage && window.NOORY_CHARACTERS && typeof window.NOORY_CHARACTERS.render === "function") {
        window.NOORY_CHARACTERS.render(mainStage, {
          najiOutfit: outfits.naji,
          noorOutfit: outfits.noor
        });
      }
      if (window.NOORY_CHARACTER_MANAGER) {
        window.NOORY_CHARACTER_MANAGER.current.najiOutfit = outfits.naji;
        window.NOORY_CHARACTER_MANAGER.current.noorOutfit = outfits.noor;
      }
    }

    function calculateTotal() {
      return Object.entries(quantities).reduce((sum, [id, qty]) => {
        const prod = findProduct(id);
        return sum + (prod ? prod.price * Number(qty || 0) : 0);
      }, 0);
    }

    function persistOhwowState() {
      const cleanQuantities = {};
      const itemsList = [];
      Object.entries(quantities).forEach(([id, qty]) => {
        const n = Number(qty || 0);
        const prod = findProduct(id);
        if (n > 0 && prod) {
          cleanQuantities[id] = n;
          itemsList.push({
            id: prod.id,
            name: prod.name,
            category: prod.category,
            price: prod.price,
            quantity: n
          });
        }
      });

      selections.ohwow = {
        ...savedOhwow,
        activeCategory,
        quantities: cleanQuantities,
        items: itemsList,
        giftForNoor,
        giftForNaji,
        total: calculateTotal(),
        checkedOut,
        updatedAt: new Date().toISOString()
      };

      if (typeof saveGame === "function") {
        saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.ohwow = selections.ohwow;
        window.NOORY_STATE.save(st);
      }
    }

    function renderGiftColumn(recipientKey, titleText, subText, avatarSrc, selectedGiftId) {
      return `
        <div class="ohwow-gift-column">
          <div class="ohwow-gift-column-head">
            <img src="${avatarSrc}" alt="${titleText}">
            <div>
              <strong>${titleText}</strong>
              <small>${subText}</small>
            </div>
          </div>
          <div class="ohwow-gift-options">
            ${PRODUCTS.map(prod => {
              const isChosen = selectedGiftId === prod.id;
              return `
                <button
                  type="button"
                  class="ohwow-gift-btn ${isChosen ? "ohwow-gift-selected" : ""}"
                  data-gift-recipient="${recipientKey}"
                  data-gift-product="${prod.id}"
                >
                  <span>${prod.name} (${prod.price} ر.س)</span>
                  <span>${isChosen ? "✓" : "+"}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    function renderCartSummary() {
      const entries = Object.entries(quantities).filter(([, q]) => Number(q) > 0);
      const total = calculateTotal();
      const prodForNoor = findProduct(giftForNoor);
      const prodForNaji = findProduct(giftForNaji);

      return `
        <div class="ohwow-summary-box">
          <h3>ملخص المشتريات والهدايا</h3>

          <div class="ohwow-cart-list">
            ${
              entries.length
                ? entries.map(([id, qty]) => {
                    const prod = findProduct(id);
                    if (!prod) return "";
                    const lineTotal = prod.price * qty;
                    return `
                      <div class="ohwow-cart-row">
                        <div class="ohwow-cart-row-info">
                          <strong>${prod.name}</strong>
                          <span>سعر الوحدة: ${prod.price} ر.س — المجموع: ${lineTotal} ر.س</span>
                        </div>
                        <div class="ohwow-cart-row-actions">
                          <button type="button" class="ohwow-qty-btn" data-qty-dec="${prod.id}" aria-label="تقليل الكمية">−</button>
                          <span class="ohwow-qty-value">${qty}</span>
                          <button type="button" class="ohwow-qty-btn" data-qty-inc="${prod.id}" aria-label="زيادة الكمية">+</button>
                          <button type="button" class="ohwow-remove-item-btn" data-remove-item="${prod.id}">حذف</button>
                        </div>
                      </div>
                    `;
                  }).join("")
                : `<p class="ohwow-feedback">السلة فارغة حاليًا؛ أضيفوا من منتجات <span class="ohwow-brand-name">OHWOW</span> أو اختاروا هدية.</p>`
            }
          </div>

          <div class="ohwow-gifts-summary-card">
            <h4>ركن الهدايا المتبادلة</h4>
            <p class="ohwow-gift-line">
              <strong>هدية لنور من ناجي:</strong>
              ${prodForNoor ? `${prodForNoor.name} (${prodForNoor.price} ر.س)` : "لم تُحدّد بعد"}
            </p>
            <p class="ohwow-gift-line">
              <strong>هدية لناجي من نور:</strong>
              ${prodForNaji ? `${prodForNaji.name} (${prodForNaji.price} ر.س)` : "لم تُحدّد بعد"}
            </p>
          </div>

          <div class="ohwow-total-bar">
            <span>إجمالي السلة</span>
            <strong>${total} ر.س</strong>
          </div>

          <button
            type="button"
            id="ohwowCheckoutBtn"
            class="ohwow-checkout-btn"
          >
            ${checkedOut ? "تحديث وإتمام التسوق ✓" : "إتمام التسوق في OHWOW"}
          </button>

          <p class="ohwow-feedback" id="ohwowFeedback" aria-live="polite">
            ${
              checkedOut
                ? "تم إتمام التسوق بنجاح! جولة لطيفة مليئة بالمفاجآت والهدايا ❤️"
                : ""
            }
          </p>

          ${
            checkedOut
              ? `
                <div class="ohwow-completed-card" id="ohwowCompletedCard">
                  <h4>أحلى جولة في متجر OHWOW ❤️</h4>
                  <p>
                    تم حفظ مشترياتكم وهداياكم الجميلة. استعدوا الآن لمشوارنا القادم في Géant بعدن مول!
                  </p>
                  <button
                    type="button"
                    id="goToGeantBtn"
                    class="ohwow-next-btn"
                  >
                    الانتقال إلى Géant في عدن مول 🛒
                  </button>
                </div>
              `
              : ""
          }
        </div>
      `;
    }

    function renderUI() {
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const visibleProducts =
        activeCategory === "الكل"
          ? PRODUCTS
          : PRODUCTS.filter(p => p.category === activeCategory);

      container.innerHTML = `
        <section class="ohwow-scene" dir="rtl">

          <header class="ohwow-header">
            <span class="ohwow-kicker">CUTE SHOP &amp; GIFTS</span>
            <h2>متجر <span class="ohwow-brand-name">OHWOW</span> اللطيف 🛍️</h2>
            <p>
              نتجول بين أرفف متجر <span class="ohwow-brand-name">OHWOW</span> ونختار أغراضنا وهدايا بعضنا بحب.
            </p>
          </header>

          <div class="ohwow-store-interior">
            <div class="ohwow-shelves-layer" aria-hidden="true">
              <div class="ohwow-shelf-row">
                <div class="ohwow-shelf-props">
                  ${PRODUCTS.slice(0, 4).map(item => item.svg).join("")}
                </div>
              </div>
              <div class="ohwow-shelf-row">
                <div class="ohwow-shelf-props">
                  ${PRODUCTS.slice(4, 8).map(item => item.svg).join("")}
                </div>
              </div>
              <div class="ohwow-shelf-row">
                <div class="ohwow-shelf-props">
                  ${PRODUCTS.slice(8, 10).map(item => item.svg).join("")}
                </div>
              </div>
            </div>

            <div class="ohwow-interior-top">
              <span class="ohwow-sign-pill">متجر <span class="ohwow-brand-name">OHWOW</span></span>
              <span class="ohwow-shopping-pill">جولة تسوق وهدايا</span>
            </div>

            <div class="ohwow-characters-stage">
              <img
                src="${najiSrc}"
                alt="ناجي"
                class="ohwow-char-img ohwow-char-naji"
              >
              <img
                src="${noorSrc}"
                alt="نور"
                class="ohwow-char-img ohwow-char-noor"
              >
            </div>
          </div>

          <div class="ohwow-dialogue-card">
            ${getOhwowIntroLines().map(line => `
              <div class="ohwow-dialogue-line">
                <span class="ohwow-speaker-badge">${line.speaker}</span>
                <p>«${line.text}»</p>
              </div>
            `).join("")}
          </div>

          <div class="ohwow-category-tabs">
            ${CATEGORIES.map(cat => `
              <button
                type="button"
                class="ohwow-cat-btn ${activeCategory === cat ? "ohwow-is-active" : ""}"
                data-ohwow-cat="${cat}"
              >
                ${cat}
              </button>
            `).join("")}
          </div>

          <div class="ohwow-products-grid">
            ${visibleProducts.map(prod => {
              const qty = quantities[prod.id] || 0;
              const inCart = qty > 0;
              return `
                <div class="ohwow-product-card ${inCart ? "ohwow-in-cart" : ""}">
                  <div class="ohwow-item-artwork">${prod.svg}</div>
                  <strong>${prod.name}</strong>
                  <span class="ohwow-product-cat">${prod.category}</span>
                  <span class="ohwow-product-price">${prod.price} ر.س</span>

                  <div class="ohwow-qty-controls">
                    ${
                      inCart
                        ? `
                          <button type="button" class="ohwow-qty-btn" data-qty-dec="${prod.id}" aria-label="تقليل الكمية">−</button>
                          <span class="ohwow-qty-value">${qty}</span>
                          <button type="button" class="ohwow-qty-btn" data-qty-inc="${prod.id}" aria-label="زيادة الكمية">+</button>
                        `
                        : `
                          <button type="button" class="ohwow-add-btn" data-qty-inc="${prod.id}">
                            + أضف للسلة
                          </button>
                        `
                    }
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="ohwow-gifts-box">
            <h3>اختيار الهدايا بيننا</h3>
            <p class="ohwow-gifts-sub">اختاري هدية لنور من ناجي، وهدية لناجي من نور</p>

            <div class="ohwow-gift-exchange-grid">
              ${renderGiftColumn("noor", "هدية لنور", "من ناجي إلى نور", noorSrc, giftForNoor)}
              ${renderGiftColumn("naji", "هدية لناجي", "من نور إلى ناجي", najiSrc, giftForNaji)}
            </div>
          </div>

          ${renderCartSummary()}

        </section>
      `;

      bindEvents();
      syncMainCharacterStage();
    }

    function bindEvents() {
      container.querySelectorAll("[data-ohwow-cat]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.ohwowCat;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-qty-inc]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.qtyInc;
          if (!findProduct(id)) return;
          quantities[id] = (quantities[id] || 0) + 1;
          checkedOut = false;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-qty-dec]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.qtyDec;
          const nextQty = (quantities[id] || 0) - 1;
          if (nextQty > 0) {
            quantities[id] = nextQty;
          } else {
            delete quantities[id];
          }
          checkedOut = false;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-remove-item]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.removeItem;
          delete quantities[id];
          checkedOut = false;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-gift-recipient]").forEach(btn => {
        btn.addEventListener("click", () => {
          const recipient = btn.dataset.giftRecipient;
          const prodId = btn.dataset.giftProduct;

          if (recipient === "noor") {
            giftForNoor = giftForNoor === prodId ? "" : prodId;
          } else if (recipient === "naji") {
            giftForNaji = giftForNaji === prodId ? "" : prodId;
          }

          checkedOut = false;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      const checkoutBtn = container.querySelector("#ohwowCheckoutBtn");
      if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
          const hasAnyItem = Object.values(quantities).some(q => Number(q) > 0);
          const hasAnyGift = Boolean(giftForNoor || giftForNaji);
          const feedback = container.querySelector("#ohwowFeedback");

          if (!hasAnyItem && !hasAnyGift) {
            if (feedback) {
              feedback.textContent = "اختاري منتجًا واحدًا أو هدية واحدة على الأقل قبل إتمام التسوق.";
            }
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.errorSound === "function") {
              window.NOORY_AUDIO.errorSound();
            }
            return;
          }

          checkedOut = true;
          persistOhwowState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
          renderUI();
        });
      }

      const goGeantBtn = container.querySelector("#goToGeantBtn");
      if (goGeantBtn) {
        goGeantBtn.addEventListener("click", () => {
          persistOhwowState();
          if (typeof goToScene === "function") {
            goToScene("supermarket");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.ohwow = render;
})();
