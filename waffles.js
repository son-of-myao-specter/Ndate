/* =========================================
   NOORY — WAFFLES & SNOW CREAM SCENE
   محل الوافل والكريم الثلجي
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_WAFFLE_INTRO = [
    {
      speaker: "ناجي",
      text: "ايش رايك ناكل وافل؟ والحساب عليّ طبعًا ياكوين"
    },
    {
      speaker: "ناجي",
      text: "بعد هالجولة لازم ندلّع نفسنا بشي حلو، إيش تشتهي ملكتي؟"
    },
    {
      speaker: "ناجي",
      text: "اختاري كل اللي بخاطرك، اليوم ممنوع كلمة غالي 😂"
    },
    {
      speaker: "ناجي",
      text: "تفضلي خذي اللي تبغي"
    },
    {
      speaker: "ناجي",
      text: "بس عندي شرط… أول لقمة تكون من يدي."
    }
  ];

  const DEFAULT_WAFFLE_AFTER = {
    speaker: "ناجي",
    text: "بالعافية على أحلى دكتورة، تستاهلي الدنيا وما فيها."
  };

  function getWaffleDialogues() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.waffles) || {};
    return {
      introLines:
        Array.isArray(dlg.introLines) && dlg.introLines.length
          ? dlg.introLines
          : DEFAULT_WAFFLE_INTRO,
      afterConfirmLine:
        dlg.afterConfirmLine && dlg.afterConfirmLine.text
          ? dlg.afterConfirmLine
          : DEFAULT_WAFFLE_AFTER
    };
  }


  const MENU_ITEMS = [
    {
      id: "classic_waffle",
      name: "وافل كلاسيكي",
      category: "وافل",
      desc: "وافل ذهبي مقرمش من الخارج وطري من الداخل",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="11" y="14" width="42" height="36" rx="9" fill="#e8a75d" stroke="#8b5324" stroke-width="2.5"/>
        <path d="M18 22h28M18 32h28M18 42h28M24 16v32M32 16v32M40 16v32" stroke="#b36d32" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "belgian_chocolate_waffle",
      name: "وافل شوكولاتة بلجيكية",
      category: "وافل",
      desc: "وافل غارق في صوص الشوكولاتة البلجيكية الغنية",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="11" y="15" width="42" height="35" rx="9" fill="#df9b52" stroke="#6c3b1e" stroke-width="2.5"/>
        <path d="M12 24c4 0 5 8 9 8s5-10 10-10 5 11 10 11 5-9 11-7v-8H12z" fill="#5e2c16"/>
      </svg>`
    },
    {
      id: "strawberry_waffle",
      name: "وافل بالفراولة",
      category: "وافل",
      desc: "وافل دافئ مع شرائح الفراولة الطازجة ولمسة حلوة",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="11" y="16" width="42" height="34" rx="9" fill="#e7a55b" stroke="#8b5324" stroke-width="2.5"/>
        <circle cx="23" cy="28" r="6.5" fill="#e34a68"/>
        <circle cx="41" cy="28" r="6.5" fill="#e34a68"/>
        <circle cx="32" cy="39" r="6.5" fill="#e34a68"/>
        <path d="M23 20l2 3M41 20l2 3M32 31l2 3" stroke="#4d9b58" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "snow_cream_classic",
      name: "كريم ثلجي فانيلا وتوت",
      category: "كريم ثلجي",
      desc: "كريم ثلجي منعش وناعم بنكهة الفانيلا والتوت البري",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="18,32 46,32 32,57" fill="#dfa058" stroke="#854f22" stroke-width="2.2"/>
        <circle cx="25" cy="27" r="10" fill="#fff9f2" stroke="#d8c3b8" stroke-width="1.8"/>
        <circle cx="39" cy="27" r="10" fill="#f7b7c8" stroke="#c88296" stroke-width="1.8"/>
        <circle cx="32" cy="19" r="9" fill="#f9d3e0" stroke="#c88296" stroke-width="1.8"/>
      </svg>`
    },
    {
      id: "snow_cream_caramel",
      name: "كريم ثلجي كراميل وبندق",
      category: "كريم ثلجي",
      desc: "كريم ثلجي بارد مع صوص الكراميل الذهبي وحبيبات البندق",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="18,32 46,32 32,57" fill="#d9974e" stroke="#7d491d" stroke-width="2.2"/>
        <circle cx="32" cy="24" r="13" fill="#f4d4a6" stroke="#b68348" stroke-width="2"/>
        <path d="M22 22c5-3 15-3 20 0" stroke="#9e5a22" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <circle cx="27" cy="28" r="2.2" fill="#7d491d"/>
        <circle cx="37" cy="27" r="2.2" fill="#7d491d"/>
      </svg>`
    },
    {
      id: "combo_waffle_snow",
      name: "ثنائي الوافل والكريم الثلجي",
      category: "تشكيلة مشتركة",
      desc: "قطعة وافل دافئة مع سكوبات كريم ثلجي منعشة",
      svg: `<svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="9" y="24" width="26" height="26" rx="6" fill="#e6a359" stroke="#844e21" stroke-width="2"/>
        <polygon points="35,34 55,34 45,54" fill="#dfa058" stroke="#844e21" stroke-width="2"/>
        <circle cx="45" cy="27" r="9.5" fill="#ffd4e0" stroke="#c88296" stroke-width="1.8"/>
      </svg>`
    }
  ];

  const TOPPINGS = [
    {
      id: "chocolate_sauce",
      name: "صوص شوكولاتة",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13h14l-2 7H7l-2-7z" fill="#6b341b"/><path d="M7 10c2-3 8-3 10 0" stroke="#6b341b" stroke-width="2.2" fill="none"/></svg>`
    },
    {
      id: "caramel_drizzle",
      name: "رشة كراميل",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="#eab05a" stroke="#9e621c" stroke-width="1.8"/><path d="M9 12h6M12 9v6" stroke="#fff7e6" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "fresh_berries",
      name: "توت وفراولة",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="13" r="4.5" fill="#e24b69"/><circle cx="15" cy="12" r="4" fill="#9c56b8"/></svg>`
    },
    {
      id: "whipped_cream",
      name: "كريمة مخفوقة",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17h10l-1.5-5c2-1 1.5-4-1-4-1-2-4-2-5 0-2.5 0-3 3-1 4L7 17z" fill="#fffaf5" stroke="#c79ba6" stroke-width="1.6"/></svg>`
    },
    {
      id: "crushed_nuts",
      name: "مكسرات محمصة",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="9.5" cy="13" rx="3.5" ry="2.5" fill="#b87942"/><ellipse cx="15" cy="11" rx="3.2" ry="2.2" fill="#8fb369"/><circle cx="13" cy="16" r="2.3" fill="#c98d55"/></svg>`
    },
    {
      id: "sprinkles",
      name: "حبيبات ملونة",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="8" width="5" height="2.4" rx="1.2" transform="rotate(-20 6 8)" fill="#e56b8a"/><rect x="13" y="9" width="5" height="2.4" rx="1.2" transform="rotate(25 13 9)" fill="#6cb4d9"/><rect x="10" y="15" width="5" height="2.4" rx="1.2" transform="rotate(-12 10 15)" fill="#e8b44c"/></svg>`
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

  function getItemMeta(itemId) {
    return MENU_ITEMS.find(item => item.id === itemId) || null;
  }

  function getToppingNames(toppingIds) {
    if (!Array.isArray(toppingIds) || !toppingIds.length) return "بدون إضافات";
    return toppingIds
      .map(id => {
        const found = TOPPINGS.find(t => t.id === id);
        return found ? found.name : id;
      })
      .join("، ");
  }

  function render(context) {
    const { container, selections, saveGame, goToScene } = context;

    const outfits = resolveSavedDressupOutfits(selections);
    const savedWaffles =
      (selections && typeof selections.waffles === "object" && selections.waffles) || {};

    const initialNajiOrder =
      (savedWaffles.najiOrder && typeof savedWaffles.najiOrder === "object")
        ? savedWaffles.najiOrder
        : { itemId: savedWaffles.najiItem || "", toppings: Array.isArray(savedWaffles.najiToppings) ? savedWaffles.najiToppings : [] };

    const initialNoorOrder =
      (savedWaffles.noorOrder && typeof savedWaffles.noorOrder === "object")
        ? savedWaffles.noorOrder
        : { itemId: savedWaffles.noorItem || "", toppings: Array.isArray(savedWaffles.noorToppings) ? savedWaffles.noorToppings : [] };

    let activeGuest = savedWaffles.activeGuest === "noor" ? "noor" : "naji";
    let postureMode = savedWaffles.posture === "standing" ? "standing" : "seated";
    let confirmed = Boolean(savedWaffles.confirmed);

    let najiOrder = {
      itemId: initialNajiOrder.itemId || "",
      toppings: [...(initialNajiOrder.toppings || [])]
    };

    let noorOrder = {
      itemId: initialNoorOrder.itemId || "",
      toppings: [...(initialNoorOrder.toppings || [])]
    };

    function getGuestOrder(guest) {
      return guest === "noor" ? noorOrder : najiOrder;
    }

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

    function persistWafflesOrder() {
      selections.waffles = {
        ...savedWaffles,
        activeGuest,
        posture: postureMode,
        confirmed,
        najiOrder: {
          itemId: najiOrder.itemId,
          toppings: [...najiOrder.toppings]
        },
        noorOrder: {
          itemId: noorOrder.itemId,
          toppings: [...noorOrder.toppings]
        },
        najiItem: najiOrder.itemId,
        noorItem: noorOrder.itemId,
        najiToppings: [...najiOrder.toppings],
        noorToppings: [...noorOrder.toppings],
        updatedAt: new Date().toISOString()
      };

      if (typeof saveGame === "function") {
        saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.waffles = selections.waffles;
        window.NOORY_STATE.save(st);
      }
    }

    function renderPersonSummaryCard(guestKey, arabicName, orderObj) {
      const item = getItemMeta(orderObj.itemId);
      const toppingsText = getToppingNames(orderObj.toppings);

      return `
        <div class="waffles-person-card">
          <h4>طلب ${arabicName}</h4>
          ${
            item
              ? `
                <p class="waffles-person-line"><strong>${item.name}</strong> (${item.category})</p>
                <p class="waffles-person-toppings">الإضافات: ${toppingsText}</p>
                <button
                  type="button"
                  class="waffles-remove-btn"
                  data-remove-guest="${guestKey}"
                >
                  حذف الطلب
                </button>
              `
              : `<p class="waffles-empty-note">لم يُختر صنف بعد</p>`
          }
        </div>
      `;
    }

    function renderReceiptBox() {
      if (!confirmed) return "";

      const najiItem = getItemMeta(najiOrder.itemId);
      const noorItem = getItemMeta(noorOrder.itemId);

      const afterLine = getWaffleDialogues().afterConfirmLine;
      return `
        <div class="waffles-receipt-card" id="wafflesReceiptCard">
          <div class="waffles-dialogue-line" style="margin-bottom:10px;">
            <span class="waffles-speaker-badge">${afterLine.speaker}</span>
            <p>«${afterLine.text}»</p>
          </div>
          <h4>تم تأكيد طلب الوافل والكريم الثلجي ✓</h4>
          <div class="waffles-receipt-row">
            <strong>ناجي:</strong>
            ${najiItem ? `${najiItem.name} — الإضافات: ${getToppingNames(najiOrder.toppings)}` : "بدون طلب"}
          </div>
          <div class="waffles-receipt-row">
            <strong>نور:</strong>
            ${noorItem ? `${noorItem.name} — الإضافات: ${getToppingNames(noorOrder.toppings)}` : "بدون طلب"}
          </div>
          <button
            type="button"
            id="goToOhwowBtn"
            class="waffles-next-btn"
          >
            الانتقال إلى متجر OHWOW 🛍️
          </button>
        </div>
      `;
    }

    function renderUI() {
      const currentOrder = getGuestOrder(activeGuest);
      const activeGuestName = activeGuest === "noor" ? "نور" : "ناجي";
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const isSeated = postureMode === "seated";

      container.innerHTML = `
        <section class="waffles-scene" dir="rtl">

          <header class="waffles-header">
            <span class="waffles-kicker">WAFFLE &amp; SNOW CREAM BAR</span>
            <h2>استراحة الوافل والكريم الثلجي 🧇🍨</h2>
            <p>
              يختار كل من ناجي ونور صنفه المفضل والإضافات والتغطيات التي يحبها.
            </p>
          </header>

          <div class="waffles-shop-backdrop">
            <div class="waffles-shop-garland"></div>

            <div class="waffles-shop-top">
              <span class="waffles-shop-pill">ركن الوافل والكريم الثلجي</span>
              <span class="waffles-posture-pill">
                ${isSeated ? "جلسة دافئة على الطاولة" : "وقفة أمام الكاونتر"}
              </span>
            </div>

            <div class="waffles-characters-row ${isSeated ? "waffles-is-seated" : "waffles-is-standing"}">
              <img
                src="${najiSrc}"
                alt="ناجي"
                class="waffles-char-img"
              >
              <img
                src="${noorSrc}"
                alt="نور"
                class="waffles-char-img"
              >
            </div>

            <div class="waffles-shop-counter"></div>
          </div>

          <div class="waffles-dialogue-card">
            ${getWaffleDialogues().introLines.map(line => `
              <div class="waffles-dialogue-line">
                <span class="waffles-speaker-badge">${line.speaker}</span>
                <p>«${line.text}»</p>
              </div>
            `).join("")}
          </div>

          <div class="waffles-posture-bar">
            <button
              type="button"
              data-waffles-posture="seated"
              class="waffles-posture-btn ${isSeated ? "waffles-active" : ""}"
            >
              وضعية الجلوس
            </button>
            <button
              type="button"
              data-waffles-posture="standing"
              class="waffles-posture-btn ${!isSeated ? "waffles-active" : ""}"
            >
              وضعية الوقوف
            </button>
          </div>

          <div class="waffles-guest-tabs">
            <button
              type="button"
              data-waffles-guest="naji"
              class="waffles-guest-tab ${activeGuest === "naji" ? "waffles-active" : ""}"
            >
              <img src="${najiSrc}" alt="ناجي">
              <span>طلب ناجي</span>
            </button>

            <button
              type="button"
              data-waffles-guest="noor"
              class="waffles-guest-tab ${activeGuest === "noor" ? "waffles-active" : ""}"
            >
              <img src="${noorSrc}" alt="نور">
              <span>طلب نور</span>
            </button>
          </div>

          <div class="waffles-section-box">
            <div class="waffles-section-head">
              <h3>١. اختاري الصنف لـ ${activeGuestName}</h3>
              <span>وافل وكريم ثلجي</span>
            </div>

            <div class="waffles-items-grid">
              ${MENU_ITEMS.map(item => {
                const picked = currentOrder.itemId === item.id;
                return `
                  <button
                    type="button"
                    class="waffles-item-card ${picked ? "waffles-is-picked" : ""}"
                    data-waffles-item="${item.id}"
                  >
                    <div class="waffles-art-box">${item.svg}</div>
                    <strong>${item.name}</strong>
                    <small>${item.desc}</small>
                    <span class="waffles-item-badge">
                      ${picked ? "✓ مختار" : "اختيار الصنف"}
                    </span>
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="waffles-section-box">
            <div class="waffles-section-head">
              <h3>٢. الإضافات والتغطيات لـ ${activeGuestName}</h3>
              <span>اختيار متعدد</span>
            </div>

            <div class="waffles-toppings-grid">
              ${TOPPINGS.map(top => {
                const isTopPicked = currentOrder.toppings.includes(top.id);
                return `
                  <button
                    type="button"
                    class="waffles-topping-btn ${isTopPicked ? "waffles-is-picked" : ""}"
                    data-waffles-topping="${top.id}"
                  >
                    ${top.svg}
                    <span>${top.name} ${isTopPicked ? "✓" : ""}</span>
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="waffles-summary-box">
            <h3>ملخص الطلبات قبل التأكيد</h3>

            <div class="waffles-summary-columns">
              ${renderPersonSummaryCard("naji", "ناجي", najiOrder)}
              ${renderPersonSummaryCard("noor", "نور", noorOrder)}
            </div>

            <button
              type="button"
              id="confirmWafflesOrderBtn"
              class="waffles-confirm-btn"
            >
              ${confirmed ? "تحديث وتأكيد الطلب ✓" : "تأكيد طلب الوافل والكريم الثلجي"}
            </button>

            <p class="waffles-feedback" id="wafflesFeedback" aria-live="polite">
              ${
                confirmed
                  ? "الطلب مؤكد ومحفوظ! يمكنك الانتقال إلى متجر OHWOW الآن."
                  : ""
              }
            </p>

            ${renderReceiptBox()}
          </div>

        </section>
      `;

      bindEvents();
      syncMainCharacterStage();
    }

    function bindEvents() {
      container.querySelectorAll("[data-waffles-posture]").forEach(btn => {
        btn.addEventListener("click", () => {
          postureMode = btn.dataset.wafflesPosture === "standing" ? "standing" : "seated";
          persistWafflesOrder();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-waffles-guest]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeGuest = btn.dataset.wafflesGuest === "noor" ? "noor" : "naji";
          persistWafflesOrder();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-waffles-item]").forEach(btn => {
        btn.addEventListener("click", () => {
          const itemId = btn.dataset.wafflesItem;
          const targetOrder = getGuestOrder(activeGuest);

          targetOrder.itemId = targetOrder.itemId === itemId ? "" : itemId;
          confirmed = false;
          persistWafflesOrder();

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-waffles-topping]").forEach(btn => {
        btn.addEventListener("click", () => {
          const topId = btn.dataset.wafflesTopping;
          const targetOrder = getGuestOrder(activeGuest);

          if (targetOrder.toppings.includes(topId)) {
            targetOrder.toppings = targetOrder.toppings.filter(id => id !== topId);
          } else {
            targetOrder.toppings.push(topId);
          }

          confirmed = false;
          persistWafflesOrder();

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-remove-guest]").forEach(btn => {
        btn.addEventListener("click", () => {
          const g = btn.dataset.removeGuest;
          if (g === "noor") {
            noorOrder = { itemId: "", toppings: [] };
          } else {
            najiOrder = { itemId: "", toppings: [] };
          }
          confirmed = false;
          persistWafflesOrder();

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      const confirmBtn = container.querySelector("#confirmWafflesOrderBtn");
      if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
          const feedback = container.querySelector("#wafflesFeedback");
          if (!najiOrder.itemId && !noorOrder.itemId) {
            if (feedback) {
              feedback.textContent = "اختاري صنفًا واحدًا على الأقل لناجي أو نور قبل التأكيد.";
            }
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.errorSound === "function") {
              window.NOORY_AUDIO.errorSound();
            }
            return;
          }

          confirmed = true;
          persistWafflesOrder();

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
          renderUI();
        });
      }

      const goOhwowBtn = container.querySelector("#goToOhwowBtn");
      if (goOhwowBtn) {
        goOhwowBtn.addEventListener("click", () => {
          persistWafflesOrder();
          if (typeof goToScene === "function") {
            goToScene("cuteStore");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.waffles = render;
})();
