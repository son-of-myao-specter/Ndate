/* =========================================
   NOORY — FLOWERS SHOP SCENE
   محل الورود — الحوار الأصلي وتصميم الباقة
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_FLOWER_DIALOGUES = [
    {
      speaker: "ناجي",
      text: "تعالي نشتري لك ورود"
    },
    {
      speaker: "البائع",
      text: "أهلا فيكم"
    },
    {
      speaker: "ناجي للبائع",
      text: "كلامك معاي لاتكلمها عشان مااحرق عدن!!!"
    },
    {
      speaker: "البائع",
      text: "ابشر"
    },
    {
      speaker: "ناجي لنور",
      text: "يلا اختاري"
    }
  ];

  const DEFAULT_AFTER_BOUQUET_LINES = [
    {
      speaker: "ناجي",
      text: "كل وردة اخترتيها حلوة، بس ما في وردة تنافسك."
    },
    {
      speaker: "ناجي",
      text: "أتمنى كل ما تشوفيها تتذكري اليوم الحلو ذا."
    }
  ];

  function getFlowerDialogueLines() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.flowers) || {};
    if (Array.isArray(dlg.introLines) && dlg.introLines.length) return dlg.introLines;
    if (Array.isArray(dlg.lines) && dlg.lines.length) return dlg.lines;
    return DEFAULT_FLOWER_DIALOGUES;
  }

  function getAfterBouquetLines() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.flowers) || {};
    return Array.isArray(dlg.afterBouquetLines) && dlg.afterBouquetLines.length
      ? dlg.afterBouquetLines
      : DEFAULT_AFTER_BOUQUET_LINES;
  }

  const FLOWERS = [
    {
      id: "rose",
      name: "الورد الجوري",
      price: 5,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 28v23" stroke="#5a8f63" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M24 38c-6-2-9 2-8 6 4 1 8-2 8-6z" fill="#6da376"/>
          <circle cx="24" cy="19" r="11" fill="${fill}" stroke="#7d3b4d" stroke-width="1.8"/>
          <path d="M18 17c3 4 9 4 12 0" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
      }
    },
    {
      id: "tulip",
      name: "التوليب",
      price: 5,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 29v22" stroke="#5a8f63" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M14 14c0 10 4 16 10 16s10-6 10-16l-5 5-5-6-5 6-5-5z" fill="${fill}" stroke="#7d3b4d" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>`;
      }
    },
    {
      id: "sunflower",
      name: "عباد الشمس",
      price: 4,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 31v20" stroke="#5a8f63" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="24" cy="19" r="12" fill="${fill === "#f5f0e8" ? "#f2c14e" : fill}" stroke="#8a5a18" stroke-width="1.8"/>
          <circle cx="24" cy="19" r="5.5" fill="#633b1b"/>
        </svg>`;
      }
    },
    {
      id: "lily",
      name: "الزنبق",
      price: 6,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 28v23" stroke="#5a8f63" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M24 27L12 14l12 4 12-4-12 13z" fill="${fill}" stroke="#7d5c78" stroke-width="1.8" stroke-linejoin="round"/>
          <circle cx="24" cy="19" r="3" fill="#e8b84b"/>
        </svg>`;
      }
    },
    {
      id: "daisy",
      name: "الأقحوان",
      price: 3,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 29v22" stroke="#5a8f63" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="24" cy="18" r="10.5" fill="${fill}" stroke="#9b7b86" stroke-width="1.6"/>
          <circle cx="24" cy="18" r="4" fill="#f0c24b"/>
        </svg>`;
      }
    },
    {
      id: "baby",
      name: "بيبي روز",
      price: 4,
      makeSvg(fill) {
        return `<svg viewBox="0 0 48 56" aria-hidden="true">
          <path d="M24 29v22" stroke="#5a8f63" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="17" cy="20" r="6.5" fill="${fill}" stroke="#8f5366" stroke-width="1.6"/>
          <circle cx="31" cy="20" r="6.5" fill="${fill}" stroke="#8f5366" stroke-width="1.6"/>
          <circle cx="24" cy="13" r="6.5" fill="${fill}" stroke="#8f5366" stroke-width="1.6"/>
        </svg>`;
      }
    }
  ];

  const COLORS = [
    { id: "pink", name: "وردي", color: "#ef9ab8" },
    { id: "red", name: "أحمر", color: "#c93655" },
    { id: "white", name: "أبيض", color: "#f5f0e8" },
    { id: "purple", name: "بنفسجي", color: "#a98acb" },
    { id: "yellow", name: "أصفر", color: "#f4ce62" }
  ];

  const WRAPPINGS = [
    { id: "cream", name: "كريمي أنيق", color: "#e9dcc6" },
    { id: "pink", name: "وردي ناعم", color: "#efb5c7" },
    { id: "brown", name: "ورق كرافت", color: "#b98b63" },
    { id: "black", name: "أسود فاخر", color: "#29252b" }
  ];

  const RIBBONS = [
    { id: "gold", label: "ذهبية", badgeBg: "#f9edd0", badgeColor: "#7c5819", border: "#d8b467" },
    { id: "pink", label: "وردية", badgeBg: "#fce4ec", badgeColor: "#8f3f58", border: "#e2a3b8" },
    { id: "white", label: "بيضاء", badgeBg: "#ffffff", badgeColor: "#5e4b52", border: "#d8c8ce" }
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

  function resolveSavedOutfits(selections) {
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

  function getSaved(context) {
    const sel = (context && context.selections && context.selections.flowers) || {};
    return {
      flowers: sel.flowers && typeof sel.flowers === "object" ? { ...sel.flowers } : {},
      colors: Array.isArray(sel.colors) && sel.colors.length ? [...sel.colors] : ["pink", "white"],
      wrapping: sel.wrapping || "cream",
      ribbon: sel.ribbon || "gold",
      cardMessage: sel.cardMessage || "",
      completed: Boolean(sel.completed)
    };
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function render(context) {
    const container = context.container;
    const saved = getSaved(context);
    const outfits = resolveSavedOutfits(context.selections);
    const dialogueLines = getFlowerDialogueLines();

    let selectedFlowers = { ...saved.flowers };
    let selectedColors = [...saved.colors];
    let wrapping = saved.wrapping;
    let ribbon = saved.ribbon;
    let cardMessage = saved.cardMessage;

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

    function persist(isCompleted) {
      const data = {
        ...saved,
        flowers: { ...selectedFlowers },
        colors: [...selectedColors],
        wrapping,
        ribbon,
        cardMessage,
        completed: Boolean(isCompleted)
      };
      context.selections.flowers = data;
      if (typeof context.saveGame === "function") {
        context.saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.flowers = data;
        window.NOORY_STATE.save(st);
      }
    }

    function getActiveAccentColor(index) {
      if (!selectedColors.length) return "#ef9ab8";
      const cid = selectedColors[index % selectedColors.length];
      const found = COLORS.find(c => c.id === cid);
      return found ? found.color : "#ef9ab8";
    }

    function renderUI() {
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const total = Object.values(selectedFlowers).reduce((sum, val) => sum + Number(val || 0), 0);
      let price = 0;
      FLOWERS.forEach(fl => {
        price += Number(selectedFlowers[fl.id] || 0) * fl.price;
      });

      const wrapperObj = WRAPPINGS.find(w => w.id === wrapping) || WRAPPINGS[0];
      const ribbonObj = RIBBONS.find(r => r.id === ribbon) || RIBBONS[0];
      const activeFlowerEntries = FLOWERS.filter(fl => Number(selectedFlowers[fl.id] || 0) > 0);
      const isCompactStems = total > 12;

      let bouquetStemsHTML = "";
      if (total > 0) {
        let stemCounter = 0;
        activeFlowerEntries.forEach(fl => {
          const count = Number(selectedFlowers[fl.id] || 0);
          for (let i = 0; i < count; i++) {
            const fillColor = getActiveAccentColor(stemCounter);
            stemCounter++;
            bouquetStemsHTML += `<span class="flowers-stem-piece ${isCompactStems ? "flowers-stem-compact" : ""}">${fl.makeSvg(fillColor)}</span>`;
          }
        });
      } else {
        bouquetStemsHTML = `<span class="flowers-stem-piece">${FLOWERS[1].makeSvg("#efb5c7")}</span>`;
      }

      container.innerHTML = `
        <section class="flowers-scene" dir="rtl">

          <div class="flowers-heading">
            <span class="flowers-kicker">A LITTLE GIFT OF LOVE</span>
            <h2>محل الورود</h2>
          </div>

          <div class="flowers-shop-stage">
            <div class="flowers-shop-top">
              <span class="flowers-shop-pill">محل الورود — زهور طبيعية</span>
            </div>

            <div class="flowers-characters-row">
              <img src="${najiSrc}" alt="ناجي" class="flowers-char-img flowers-naji-char">
              <img src="${noorSrc}" alt="نور" class="flowers-char-img flowers-noor-char">
            </div>

            <div class="flowers-dialogue-script">
              ${dialogueLines.map(line => `
                <div class="flowers-script-line ${line.speaker === "البائع" ? "is-seller-line" : "is-naji-shop-line"}">
                  <span class="flowers-script-speaker">${escapeHTML(line.speaker)}</span>
                  <p>«${escapeHTML(line.text)}»</p>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="bouquet-preview">
            <div class="preview-label">معاينة الباقة المباشرة</div>

            <div class="bouquet-flowers" id="bouquetFlowers">
              ${bouquetStemsHTML}
            </div>

            <div class="bouquet-wrapper" id="bouquetWrapper" style="background:${wrapperObj.color};">
              <span
                class="flowers-ribbon-badge"
                id="bouquetRibbon"
                style="background:${ribbonObj.badgeBg};color:${ribbonObj.badgeColor};border-color:${ribbonObj.border};"
              >
                شريط ${ribbonObj.label}
              </span>
            </div>

            <p id="bouquetCaption">
              ${
                total > 0
                  ? `باقة مكونة من ${total} زهرة — تغليف ${wrapperObj.name}`
                  : "ابدئي باختيار أنواع وعدد الورود لتشكيل باقتك"
              }
            </p>

            <div class="flowers-live-card-preview" id="flowersLiveCardPreview">
              <strong>بطاقة الإهداء</strong>
              <span>${cardMessage.trim() ? escapeHTML(cardMessage.trim()) : "أجمل باقة لملكتي في نهاية يومنا الجميل."}</span>
            </div>
          </div>

          <div class="flower-section">
            <h3>١. اختيار أنواع وعدد الورود</h3>
            <p class="flower-subtitle">يمكن اختيار أكثر من نوع وتحديد العدد دون حد أقصى.</p>
            <div class="flower-grid">
              ${FLOWERS.map(flower => {
                const cnt = Number(selectedFlowers[flower.id] || 0);
                const previewFill = getActiveAccentColor(0);
                return `
                  <div class="flower-option ${cnt > 0 ? "flowers-has-count" : ""}" data-flower="${flower.id}">
                    <div class="flowers-art-thumb">${flower.makeSvg(previewFill)}</div>
                    <strong>${flower.name}</strong>
                    <span class="flower-price">${flower.price} نقاط</span>
                    <div class="flower-counter">
                      <button type="button" data-minus="${flower.id}" aria-label="تقليل ${flower.name}">−</button>
                      <span id="count-${flower.id}">${cnt}</span>
                      <button type="button" data-plus="${flower.id}" aria-label="زيادة ${flower.name}">+</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="flower-section">
            <h3>٢. ألوان الورود</h3>
            <p class="flower-subtitle">تتغير ألوان الباقة مباشرة عند اختيار الألوان.</p>
            <div class="flower-colors">
              ${COLORS.map(color => {
                const isSel = selectedColors.includes(color.id);
                return `
                  <button
                    type="button"
                    class="color-option ${isSel ? "flowers-selected" : ""}"
                    data-color="${color.id}"
                  >
                    <span style="background:${color.color}"></span>
                    ${color.name}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="flower-section">
            <h3>٣. طريقة تغليف الباقة</h3>
            <div class="wrapping-options">
              ${WRAPPINGS.map(item => {
                const isSel = wrapping === item.id;
                return `
                  <button
                    type="button"
                    class="wrapping-option ${isSel ? "flowers-selected" : ""}"
                    data-wrapping="${item.id}"
                  >
                    <span style="background:${item.color}"></span>
                    ${item.name}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="flower-section">
            <h3>٤. لون الشريط</h3>
            <div class="ribbon-options">
              ${RIBBONS.map(rb => {
                const isSel = ribbon === rb.id;
                return `
                  <button
                    type="button"
                    data-ribbon="${rb.id}"
                    class="${isSel ? "flowers-selected" : ""}"
                  >
                    شريط ${rb.label}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <div class="flower-section">
            <h3>٥. بطاقة الإهداء والرسالة الشخصية</h3>
            <p class="flower-subtitle">اكتبي رسالة شخصية تظهر بوضوح على بطاقة الباقة.</p>
            <textarea
              id="flowerCardMessage"
              maxlength="250"
              placeholder="اكتبي رسالتك هنا..."
            >${escapeHTML(cardMessage)}</textarea>
            <div class="message-count">
              <span id="messageCount">${cardMessage.length}</span>/250
            </div>
          </div>

          <div class="bouquet-summary">
            <div>
              <span>عدد الزهور</span>
              <strong id="totalFlowers">${total}</strong>
            </div>
            <div>
              <span>قيمة الباقة</span>
              <strong id="totalPrice">${price} نقطة</strong>
            </div>
          </div>

          <button type="button" class="finish-bouquet" id="finishBouquet">
            اعتماد الباقة وحفظها
          </button>

          <div id="flowersAfterBouquetBox" ${saved.completed ? "" : "hidden"} style="margin-top:14px;">
            <div class="flowers-dialogue-script">
              ${getAfterBouquetLines().map(line => `
                <div class="flowers-script-line is-naji-shop-line">
                  <span class="flowers-script-speaker">${escapeHTML(line.speaker)}</span>
                  <p>«${escapeHTML(line.text)}»</p>
                </div>
              `).join("")}
            </div>
            <button type="button" class="finish-bouquet" id="goToFarewellBtn" style="margin-top:10px;background:linear-gradient(135deg,#694855,#b06e82);">
              الانتقال إلى بيت نور 🌙
            </button>
          </div>

          <p class="bouquet-feedback" id="bouquetFeedback" aria-live="polite"></p>

        </section>
      `;

      bindEvents();
      syncMainCharacterStage();
    }

    function bindEvents() {
      FLOWERS.forEach(flower => {
        const plusBtn = container.querySelector(`[data-plus="${flower.id}"]`);
        const minusBtn = container.querySelector(`[data-minus="${flower.id}"]`);

        if (plusBtn) {
          plusBtn.addEventListener("click", () => {
            selectedFlowers[flower.id] = Number(selectedFlowers[flower.id] || 0) + 1;
            persist(false);
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
              window.NOORY_AUDIO.clickSound();
            }
            renderUI();
          });
        }

        if (minusBtn) {
          minusBtn.addEventListener("click", () => {
            selectedFlowers[flower.id] = Math.max(0, Number(selectedFlowers[flower.id] || 0) - 1);
            persist(false);
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
              window.NOORY_AUDIO.clickSound();
            }
            renderUI();
          });
        }
      });

      container.querySelectorAll("[data-color]").forEach(button => {
        button.addEventListener("click", () => {
          const color = button.dataset.color;
          if (selectedColors.includes(color)) {
            selectedColors = selectedColors.filter(c => c !== color);
          } else {
            selectedColors.push(color);
          }
          persist(false);
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-wrapping]").forEach(button => {
        button.addEventListener("click", () => {
          wrapping = button.dataset.wrapping;
          persist(false);
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      container.querySelectorAll("[data-ribbon]").forEach(button => {
        button.addEventListener("click", () => {
          ribbon = button.dataset.ribbon;
          persist(false);
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      });

      const msgInput = container.querySelector("#flowerCardMessage");
      if (msgInput) {
        msgInput.addEventListener("input", event => {
          cardMessage = event.target.value;
          const cntEl = container.querySelector("#messageCount");
          const cardPrevEl = container.querySelector("#flowersLiveCardPreview span");
          if (cntEl) cntEl.textContent = String(cardMessage.length);
          if (cardPrevEl) {
            cardPrevEl.textContent = cardMessage.trim()
              ? cardMessage.trim()
              : "أجمل باقة لملكتي في نهاية يومنا الجميل.";
          }
          persist(false);
        });
      }

      const goFarewellBtn = container.querySelector("#goToFarewellBtn");
      if (goFarewellBtn) {
        goFarewellBtn.addEventListener("click", () => {
          persist(true);
          if (typeof context.goToScene === "function") {
            context.goToScene("farewell");
          }
        });
      }

      const finishBtn = container.querySelector("#finishBouquet");
      if (finishBtn) {
        finishBtn.addEventListener("click", () => {
          const total = Object.values(selectedFlowers).reduce((sum, val) => sum + Number(val || 0), 0);
          const fb = container.querySelector("#bouquetFeedback");

          if (total === 0) {
            if (fb) fb.textContent = "اختاري زهرة واحدة على الأقل قبل اعتماد الباقة.";
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.errorSound === "function") {
              window.NOORY_AUDIO.errorSound();
            }
            return;
          }

          if (selectedColors.length === 0) {
            if (fb) fb.textContent = "اختاري لونًا واحدًا على الأقل للباقة.";
            if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.errorSound === "function") {
              window.NOORY_AUDIO.errorSound();
            }
            return;
          }

          persist(true);
          if (fb) {
            fb.textContent = "تم اعتماد الباقة وحفظها ❤️";
          }
          finishBtn.textContent = "تم اعتماد الباقة ✓";

          const afterBox = container.querySelector("#flowersAfterBouquetBox");
          if (afterBox) {
            afterBox.hidden = false;
            afterBox.scrollIntoView({ behavior: "smooth", block: "center" });
          }

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.flowers = render;
})();
