/* =========================================
   NOORY — GÉANT SUPERMARKET SCENE
   Géant في عدن مول — تجربة تسوق وتفاعل
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const PRODUCTS = [
    {
      id: "chips",
      name: "شيبس",
      category: "snacks",
      price: 6,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M12 14c7-4 17-4 24 0 2 8 2 16 0 24-7 4-17 4-24 0-2-8-2-16 0-24z" fill="#f3c564" stroke="#9e6d22" stroke-width="2"/>
        <path d="M16 21c5 3 11 3 16 0M16 29c5-3 11-3 16 0" stroke="#c88d32" stroke-width="1.8" fill="none"/>
      </svg>`
    },
    {
      id: "chocolate",
      name: "شوكولاتة",
      category: "snacks",
      price: 10,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="11" y="10" width="26" height="28" rx="5" fill="#6d3822" stroke="#421e10" stroke-width="2"/>
        <line x1="24" y1="10" x2="24" y2="38" stroke="#96563b" stroke-width="1.6"/>
        <line x1="11" y1="19" x2="37" y2="19" stroke="#96563b" stroke-width="1.6"/>
        <line x1="11" y1="29" x2="37" y2="29" stroke="#96563b" stroke-width="1.6"/>
      </svg>`
    },
    {
      id: "cookies",
      name: "بسكويت",
      category: "snacks",
      price: 8,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="14" fill="#e5ab67" stroke="#8a5422" stroke-width="2"/>
        <circle cx="19" cy="20" r="2" fill="#683816"/>
        <circle cx="29" cy="21" r="2" fill="#683816"/>
        <circle cx="22" cy="30" r="2" fill="#683816"/>
        <circle cx="29" cy="29" r="1.8" fill="#683816"/>
      </svg>`
    },
    {
      id: "juice",
      name: "عصير",
      category: "drinks",
      price: 7,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="15" y="15" width="18" height="24" rx="4" fill="#f7b267" stroke="#9c5621" stroke-width="2"/>
        <path d="M26 15l5-7h5" fill="none" stroke="#4f8f5b" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "water",
      name: "ماء",
      category: "drinks",
      price: 3,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 9c6 8 11 13 11 19a11 11 0 0 1-22 0c0-6 5-11 11-19z" fill="#9ad1ea" stroke="#497f99" stroke-width="2"/>
      </svg>`
    },
    {
      id: "milk",
      name: "حليب",
      category: "drinks",
      price: 7,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="16,15 32,15 35,21 35,39 13,39 13,21" fill="#fffdf9" stroke="#7c8f9c" stroke-width="2"/>
        <rect x="17" y="24" width="14" height="9" rx="2" fill="#d9eef7"/>
      </svg>`
    },
    {
      id: "strawberry",
      name: "فراولة",
      category: "fruits",
      price: 12,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M13 18c0-3 22-3 22 0 0 11-11 21-11 21S13 29 13 18z" fill="#e34b69" stroke="#8f243b" stroke-width="2"/>
        <path d="M18 14l6 4 6-4" fill="none" stroke="#489956" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "grapes",
      name: "عنب",
      category: "fruits",
      price: 11,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="19" cy="20" r="4.5" fill="#9c6ade"/>
        <circle cx="29" cy="20" r="4.5" fill="#9c6ade"/>
        <circle cx="24" cy="27" r="4.5" fill="#8553c9"/>
        <circle cx="19" cy="33" r="4.2" fill="#8553c9"/>
        <circle cx="29" cy="33" r="4.2" fill="#8553c9"/>
      </svg>`
    },
    {
      id: "apples",
      name: "تفاح",
      category: "fruits",
      price: 9,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="27" r="12" fill="#df4c58" stroke="#8a232d" stroke-width="2"/>
        <path d="M24 15v-5M24 12c4-2 7-1 8 1" fill="none" stroke="#4d8f56" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "flowers",
      name: "ورود صغيرة",
      category: "extras",
      price: 14,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="21" r="8" fill="#f29cb8" stroke="#9e4d69" stroke-width="2"/>
        <path d="M24 29v10M24 34l-5-3M24 36l5-3" stroke="#538f5d" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "tissues",
      name: "مناديل",
      category: "extras",
      price: 5,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="11" y="22" width="26" height="15" rx="4" fill="#fffaf5" stroke="#8c7a80" stroke-width="2"/>
        <path d="M18 22c0-7 12-7 12 0" fill="#ffffff" stroke="#8c7a80" stroke-width="1.8"/>
      </svg>`
    },
    {
      id: "candy",
      name: "حلوى",
      category: "extras",
      price: 6,
      svg: `<svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="9" fill="#f59ab4" stroke="#964960" stroke-width="2"/>
        <polygon points="8,18 15,24 8,30" fill="#f7c2d2" stroke="#964960" stroke-width="1.6"/>
        <polygon points="40,18 33,24 40,30" fill="#f7c2d2" stroke="#964960" stroke-width="1.6"/>
      </svg>`
    }
  ];

  const SECTIONS = [
    {
      id: "snacks",
      name: "السناكات",
      svg: `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="7" width="16" height="15" rx="4" fill="#f3c564" stroke="#8e5e1f" stroke-width="1.8"/></svg>`
    },
    {
      id: "drinks",
      name: "المشروبات",
      svg: `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="9" y="8" width="10" height="14" rx="3" fill="#9ad1ea" stroke="#497f99" stroke-width="1.8"/></svg>`
    },
    {
      id: "fruits",
      name: "الفواكه",
      svg: `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="15" r="7.5" fill="#e34b69" stroke="#8f243b" stroke-width="1.8"/></svg>`
    },
    {
      id: "extras",
      name: "أشياء إضافية",
      svg: `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="10" width="16" height="12" rx="3.5" fill="#f5b3c8" stroke="#964960" stroke-width="1.8"/></svg>`
    }
  ];

  const DEFAULT_GEANT_INTRO = [
    {
      speaker: "ناجي",
      text: "والآن يا ملكتي، عندنا مهمة مهمة جدًا."
    },
    {
      speaker: "ناجي",
      text: "لازم نشتري لنا شوية أشياء قبل ما نكمل يومنا."
    },
    {
      speaker: "ناجي",
      text: "بس عندي قانون في السوبرماركت: ممنوع تتركي أي شيء تشتهيه 😂"
    },
    {
      speaker: "ناجي",
      text: "يلا خذي العربة، وأنا وراك."
    }
  ];

  const DEFAULT_GEANT_AFTER = {
    speaker: "ناجي",
    text: "واضح إننا اشترينا أشياء تكفينا شهر، مش لبقية اليوم 😂❤️"
  };

  function getGeantDialogues() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.supermarket) || {};
    return {
      introLines:
        Array.isArray(dlg.introLines) && dlg.introLines.length
          ? dlg.introLines
          : DEFAULT_GEANT_INTRO,
      afterCheckoutLine:
        dlg.afterCheckoutLine && dlg.afterCheckoutLine.text
          ? dlg.afterCheckoutLine
          : DEFAULT_GEANT_AFTER
    };
  }

  const SHARED_MOMENTS = [
    {
      id: "cinema_treat",
      label: "اختيار وجبة خفيفة للسينما 🎬",
      note: "اتفقنا نأخذ سناكات ومشروب يرافقنا في قاعة السينما."
    },
    {
      id: "home_basket",
      label: "شراء شيء لطيف للمنزل 🏡",
      note: "أضفنا أغراضًا لطيفة نأخذها معنا للبيت بعد انتهاء جولتنا."
    }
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

  function findProduct(id) {
    return PRODUCTS.find(item => item.id === id) || null;
  }

  function render(context) {
    const { container, selections, saveGame, goToScene } = context;

    const outfits = resolveSavedDressupOutfits(selections);
    const saved =
      (selections && typeof selections.supermarket === "object" && selections.supermarket) || {};

    let activeSection = SECTIONS.some(s => s.id === saved.activeSection)
      ? saved.activeSection
      : "snacks";

    let quantities = {};
    if (saved.quantities && typeof saved.quantities === "object") {
      Object.entries(saved.quantities).forEach(([id, qty]) => {
        const n = Number(qty || 0);
        if (n > 0 && findProduct(id)) {
          quantities[id] = n;
        }
      });
    } else if (Array.isArray(saved.items)) {
      saved.items.forEach(item => {
        if (typeof item === "string" && findProduct(item)) {
          quantities[item] = (quantities[item] || 0) + 1;
        } else if (item && typeof item === "object" && item.id && findProduct(item.id)) {
          quantities[item.id] = Math.max(1, Number(item.quantity || item.qty || 1));
        }
      });
    }

    let favoriteSection = saved.favoriteSection || "";
    let sharedChoice = saved.sharedChoice || "";

    let finishedShopping = Boolean(saved.finishedShopping);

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

    function getTotalCount() {
      return Object.values(quantities).reduce((sum, q) => sum + Number(q || 0), 0);
    }

    function getTotalPrice() {
      return Object.entries(quantities).reduce((sum, [id, q]) => {
        const prod = findProduct(id);
        return sum + (prod ? prod.price * Number(q || 0) : 0);
      }, 0);
    }

    function persist(checkoutMessageText) {
      const itemIds = Object.entries(quantities)
        .filter(([, q]) => Number(q) > 0)
        .map(([id]) => id);

      selections.supermarket = {
        ...saved,
        items: itemIds,
        quantities: { ...quantities },
        activeSection,
        favoriteSection,
        sharedChoice,
        totalPrice: getTotalPrice(),
        finishedShopping,
        checkoutMessage: checkoutMessageText ?? saved.checkoutMessage ?? ""
      };

      if (typeof saveGame === "function") {
        saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.supermarket = selections.supermarket;
        window.NOORY_STATE.save(st);
      }
    }

    function renderUI() {
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const sectionProducts = PRODUCTS.filter(p => p.category === activeSection);
      const cartEntries = Object.entries(quantities).filter(([, q]) => Number(q) > 0);
      const totalCount = getTotalCount();
      const totalPrice = getTotalPrice();
      const chosenShared = SHARED_MOMENTS.find(m => m.id === sharedChoice);

      container.innerHTML = `
        <section class="geant-scene" dir="rtl">

          <header class="geant-header">
            <span class="geant-kicker">ADEN MALL · GÉANT</span>
            <h2>سوبرماركت <span class="geant-brand">Géant</span> في عدن مول 🛒</h2>
            <p>
              نتجول بين ممرات <span class="geant-brand">Géant</span> في عدن مول ونجمع أغراضنا بروح حلوة.
            </p>
          </header>

          <div class="geant-store-banner">
            <div class="geant-aisle-grid" aria-hidden="true">
              <div class="geant-shelf-column">
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#f3c564;"></span>
                  <span class="geant-shelf-dot" style="background:#e598b0;"></span>
                  <span class="geant-shelf-dot" style="background:#9ad1ea;"></span>
                </div>
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#e34b69;"></span>
                  <span class="geant-shelf-dot" style="background:#9c6ade;"></span>
                  <span class="geant-shelf-dot" style="background:#f7b267;"></span>
                </div>
              </div>

              <div class="geant-shelf-column">
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#9ad1ea;"></span>
                  <span class="geant-shelf-dot" style="background:#f3c564;"></span>
                  <span class="geant-shelf-dot" style="background:#f59ab4;"></span>
                </div>
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#8553c9;"></span>
                  <span class="geant-shelf-dot" style="background:#df4c58;"></span>
                  <span class="geant-shelf-dot" style="background:#e5ab67;"></span>
                </div>
              </div>

              <div class="geant-shelf-column">
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#f29cb8;"></span>
                  <span class="geant-shelf-dot" style="background:#9ad1ea;"></span>
                  <span class="geant-shelf-dot" style="background:#f59ab4;"></span>
                </div>
                <div class="geant-shelf-tier">
                  <span class="geant-shelf-dot" style="background:#e5ab67;"></span>
                  <span class="geant-shelf-dot" style="background:#e34b69;"></span>
                  <span class="geant-shelf-dot" style="background:#9c6ade;"></span>
                </div>
              </div>
            </div>

            <div class="geant-store-top">
              <span class="geant-logo-pill"><span class="geant-brand">Géant</span> · عدن مول</span>
              <span class="geant-mode-pill">وضعية التسوق والمشي بين الأرفف</span>
            </div>

            <div class="geant-characters-row">
              <img
                src="${najiSrc}"
                alt="ناجي"
                class="geant-char-img geant-char-naji"
              >
              <img
                src="${noorSrc}"
                alt="نور"
                class="geant-char-img geant-char-noor"
              >
            </div>
          </div>

          <div class="geant-interaction-card">
            ${getGeantDialogues().introLines.map(item => `
              <div style="margin-bottom:8px;">
                <div class="geant-dialogue-top" style="margin-bottom:4px;">
                  <div class="geant-dialogue-speaker">
                    <img
                      src="${item.speaker === "نور" ? noorSrc : najiSrc}"
                      alt="${item.speaker}"
                    >
                    <div>
                      <strong>${item.speaker}</strong>
                    </div>
                  </div>
                </div>
                <p class="geant-dialogue-quote" style="margin-bottom:6px;">«${item.text}»</p>
              </div>
            `).join("")}

            <span class="geant-shared-label">لحظة اختيار مشتركة بيننا:</span>
            <div class="geant-shared-options">
              ${SHARED_MOMENTS.map(m => `
                <button
                  type="button"
                  class="geant-shared-btn ${sharedChoice === m.id ? "geant-is-chosen" : ""}"
                  data-geant-shared="${m.id}"
                >
                  ${m.label}
                </button>
              `).join("")}
            </div>

            <p class="geant-feedback" id="geantSharedFeedback" aria-live="polite">
              ${chosenShared ? chosenShared.note : ""}
            </p>
          </div>

          <div class="geant-section-head">
            <h3>اختاروا القسم داخل <span class="geant-brand">Géant</span></h3>
            <span>أقسام السوبرماركت</span>
          </div>

          <div class="geant-tabs">
            ${SECTIONS.map(sec => `
              <button
                type="button"
                class="geant-tab-btn ${activeSection === sec.id ? "geant-tab-active" : ""}"
                data-geant-section="${sec.id}"
              >
                ${sec.svg}
                <span>${sec.name}</span>
              </button>
            `).join("")}
          </div>

          <div class="geant-products-grid">
            ${sectionProducts.map(prod => {
              const qty = quantities[prod.id] || 0;
              const inCart = qty > 0;
              return `
                <div class="geant-product-card ${inCart ? "geant-in-cart" : ""}">
                  <div class="geant-art-box">${prod.svg}</div>
                  <strong>${prod.name}</strong>
                  <span class="geant-product-price">${prod.price} ر.س</span>

                  <div class="geant-qty-box">
                    ${
                      inCart
                        ? `
                          <button type="button" class="geant-qty-btn" data-geant-dec="${prod.id}" aria-label="تقليل الكمية">−</button>
                          <span class="geant-qty-num">${qty}</span>
                          <button type="button" class="geant-qty-btn" data-geant-inc="${prod.id}" aria-label="زيادة الكمية">+</button>
                        `
                        : `
                          <button type="button" class="geant-add-btn" data-geant-inc="${prod.id}">
                            + أضف للسلة
                          </button>
                        `
                    }
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="geant-cart-box">
            <div class="geant-cart-top">
              <h3>عربة تسوق <span class="geant-brand">Géant</span></h3>
              <span class="geant-cart-count">${totalCount} أغراض</span>
            </div>

            <div class="geant-cart-items">
              ${
                cartEntries.length
                  ? cartEntries.map(([id, qty]) => {
                      const prod = findProduct(id);
                      if (!prod) return "";
                      return `
                        <div class="geant-cart-row">
                          <div class="geant-cart-info">
                            <strong>${prod.name}</strong>
                            <span>${prod.price} ر.س × ${qty} = ${prod.price * qty} ر.س</span>
                          </div>
                          <div class="geant-cart-actions">
                            <button type="button" class="geant-qty-btn" data-geant-dec="${prod.id}" aria-label="تقليل الكمية">−</button>
                            <span class="geant-qty-num">${qty}</span>
                            <button type="button" class="geant-qty-btn" data-geant-inc="${prod.id}" aria-label="زيادة الكمية">+</button>
                            <button type="button" class="geant-del-btn" data-geant-remove="${prod.id}">حذف</button>
                          </div>
                        </div>
                      `;
                    }).join("")
                  : `<p class="geant-feedback">العربة فارغة بعد، اختاروا ما يعجبكم من الأرفف ❤️</p>`
              }
            </div>

            <div class="geant-total-row">
              <span>إجمالي المشتريات</span>
              <strong>${totalPrice} ر.س</strong>
            </div>
          </div>

          <div class="geant-favorite-box">
            <h3>أي قسم استمتعتوا فيه أكثر؟</h3>
            <p>اختاروا القسم المفضل لديكما داخل <span class="geant-brand">Géant</span> عدن مول</p>

            <div class="geant-fav-pills">
              ${SECTIONS.map(sec => `
                <button
                  type="button"
                  class="geant-fav-btn ${favoriteSection === sec.id ? "geant-fav-chosen" : ""}"
                  data-geant-favorite="${sec.id}"
                >
                  ${sec.name} ${favoriteSection === sec.id ? "✓" : ""}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="geant-checkout-box">
            <h3>ملخص التسوق في <span class="geant-brand">Géant</span></h3>
            <p>
              عدد الأغراض: <strong>${totalCount}</strong> — الإجمالي: <strong>${totalPrice} ر.س</strong>
              ${chosenShared ? `<br>الاختيار المشترك: <strong>${chosenShared.label}</strong>` : ""}
            </p>

            <button
              type="button"
              id="geantFinishBtn"
              class="geant-finish-btn"
            >
              ${finishedShopping ? "تحديث ملخص التسوق ✓" : "إتمام التسوق في Géant ❤️"}
            </button>

            <p class="geant-feedback" id="geantCheckoutFeedback" aria-live="polite">
              ${
                finishedShopping
                  ? "انتهى التسوق بنجاح! جولة لطيفة ومليئة بالبهجة في عدن مول ❤️"
                  : ""
              }
            </p>

            ${
              finishedShopping
                ? `
                  <div class="geant-done-card" id="geantDoneCard">
                    <p class="geant-dialogue-quote" style="margin-bottom:10px;text-align:right;">
                      <strong>${getGeantDialogues().afterCheckoutLine.speaker}:</strong>
                      «${getGeantDialogues().afterCheckoutLine.text}»
                    </p>
                    <h4>أحلى مشوار تسوق معًا ❤️</h4>
                    <p>
                      رتبنا مشترياتنا وهدايانا وصار الوقت مناسبًا لسهرتنا السينمائية.
                    </p>
                    <button
                      type="button"
                      id="geantGoCinemaBtn"
                      class="geant-cinema-btn"
                    >
                      الانتقال إلى السينما 🎬
                    </button>
                  </div>
                `
                : ""
            }
          </div>

        </section>
      `;

      bindEvents();
      syncMainCharacterStage();
    }

    function bindEvents() {
      container.querySelectorAll("[data-geant-shared]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.geantShared;
          sharedChoice = sharedChoice === id ? "" : id;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-geant-section]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeSection = btn.dataset.geantSection;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-geant-inc]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.geantInc;
          if (!findProduct(id)) return;
          quantities[id] = (quantities[id] || 0) + 1;
          finishedShopping = false;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-geant-dec]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.geantDec;
          const nextQty = (quantities[id] || 0) - 1;
          if (nextQty > 0) {
            quantities[id] = nextQty;
          } else {
            delete quantities[id];
          }
          finishedShopping = false;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-geant-remove]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.geantRemove;
          delete quantities[id];
          finishedShopping = false;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-geant-favorite]").forEach(btn => {
        btn.addEventListener("click", () => {
          favoriteSection = btn.dataset.geantFavorite;
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      const finishBtn = container.querySelector("#geantFinishBtn");
      if (finishBtn) {
        finishBtn.addEventListener("click", () => {
          const fb = container.querySelector("#geantCheckoutFeedback");
          if (getTotalCount() === 0) {
            if (fb) {
              fb.textContent = "اختاروا غرضًا واحدًا على الأقل من Géant قبل إتمام التسوق ❤️";
            }
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.errorSound === "function") {
              window.NOORY_AUDIO.errorSound();
            }
            return;
          }

          finishedShopping = true;
          persist("انتهى التسوق بنجاح ❤️");
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
          renderUI();
        });
      }

      const cinemaBtn = container.querySelector("#geantGoCinemaBtn");
      if (cinemaBtn) {
        cinemaBtn.addEventListener("click", () => {
          persist("انتهى التسوق بنجاح ❤️");
          if (typeof goToScene === "function") {
            goToScene("cinema");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.supermarket = render;
})();
