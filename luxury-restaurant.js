/* =========================================
   NOORY — LUXURY RESTAURANT SCENE
   المطعم الفاخر — أمسية عشاء رومانسية
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_LUXURY_INTRO = [
    {
      speaker: "ناجي",
      text: "بعد الجولة الطويلة ذي، تستاهلي عشاء يليق بالملكات."
    },
    {
      speaker: "ناجي",
      text: "عندنا أطباق رئيسية وحلويات، واليوم كل واحد يختار اللي يحبه."
    }
  ];

  const DEFAULT_NOOR_DESSERT_LINE = {
    speaker: "ناجي",
    text: "اطلبي حلا لك، أنا بحلي بعيونك"
  };

  function getLuxuryDialogues() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.luxuryRestaurant) || {};
    return {
      introLines:
        Array.isArray(dlg.introLines) && dlg.introLines.length
          ? dlg.introLines
          : DEFAULT_LUXURY_INTRO,
      noorDessertLine:
        dlg.noorDessertLine && dlg.noorDessertLine.text
          ? dlg.noorDessertLine
          : DEFAULT_NOOR_DESSERT_LINE
    };
  }


  window.NOORY_SPECIAL_SCENES.luxuryRestaurant = function (context) {
    const { container, selections, saveGame, goToScene } = context;

    const saved = selections.luxuryRestaurant || {
      mainNaji: "",
      mainNoor: "",
      dessertNaji: "",
      dessertNoor: "",
      atmosphere: "",
      poseMode: "warm"
    };

    let choices = {
      ...saved,
      mainNaji: saved.mainNaji || "",
      mainNoor: saved.mainNoor || "",
      dessertNaji: saved.dessertNaji || "",
      dessertNoor: saved.dessertNoor || "",
      atmosphere: saved.atmosphere || "",
      poseMode: saved.poseMode === "toast" ? "toast" : "warm"
    };

    const mains = [
      {
        id: "steak",
        name: "ستيك",
        desc: "شريحة لحم طرية مشوية بإتقان مع أعشاب عطرية",
        price: 55,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="24" rx="14" ry="10" fill="#8b3a2b" stroke="#4d1d14" stroke-width="2"/><path d="M14 22c4-3 12-3 16 0" stroke="#e5a99c" stroke-width="1.6" fill="none"/></svg>`
      },
      {
        id: "pasta",
        name: "باستا",
        desc: "باستا كريمية غنية بالأعشاب وجبن البارميزان",
        price: 38,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="26" rx="15" ry="8" fill="#f7e7c6" stroke="#b8986c" stroke-width="2"/><path d="M12 24c4-4 16-4 20 0" stroke="#e8b85b" stroke-width="2.4" fill="none"/></svg>`
      },
      {
        id: "chicken",
        name: "دجاج مشوي",
        desc: "صدر دجاج مشوي متبّل بلمسة ليمون وتوابل راقية",
        price: 36,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="23" rx="13" ry="10" fill="#d98a4e" stroke="#7d441b" stroke-width="2"/><rect x="31" y="20" width="7" height="4" rx="2" fill="#f5e6d3"/></svg>`
      },
      {
        id: "pizza",
        name: "بيتزا",
        desc: "عجينة مخبوزة بحجر الفرن مع جبن ذائب وصلصة مميزة",
        price: 40,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><polygon points="22,8 8,35 36,35" fill="#f2be5c" stroke="#9e621c" stroke-width="2"/><circle cx="22" cy="24" r="2.5" fill="#c94444"/><circle cx="17" cy="30" r="2.2" fill="#5d9c59"/><circle cx="27" cy="30" r="2.2" fill="#c94444"/></svg>`
      },
      {
        id: "seafood",
        name: "مأكولات بحرية",
        desc: "تشكيلة بحرية مختارة بعناية بنكهة ساحلية دافئة",
        price: 58,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="25" rx="15" ry="8" fill="#e8f3f5" stroke="#6c8e99" stroke-width="2"/><path d="M14 23c4-5 12-5 16 0" stroke="#e36d5b" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`
      },
      {
        id: "burger",
        name: "برجر",
        desc: "برجر محضّر بعناية مع صوص خاص وخضار طازجة",
        price: 34,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M10 19c0-6 24-6 24 0H10z" fill="#e09f54" stroke="#7d4b18" stroke-width="1.8"/><rect x="9" y="21" width="26" height="5" rx="2.5" fill="#6b341c"/><rect x="10" y="28" width="24" height="6" rx="3" fill="#e09f54" stroke="#7d4b18" stroke-width="1.8"/></svg>`
      }
    ];

    const desserts = [
      {
        id: "cake",
        name: "كيك الشوكولاتة",
        desc: "طبقة شوكولاتة داكنة ناعمة تذوب بلطف",
        price: 22,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="9" y="18" width="26" height="15" rx="4" fill="#6e3824" stroke="#421d10" stroke-width="1.8"/><path d="M9 22c4 0 5 5 9 5s5-6 9-6 5 5 9 4v-6H9v4z" fill="#472113"/></svg>`
      },
      {
        id: "icecream",
        name: "آيس كريم",
        desc: "سكوبات باردة ومنعشة لختام الأمسية",
        price: 18,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><polygon points="13,22 31,22 22,38" fill="#dfa058" stroke="#854f22" stroke-width="1.8"/><circle cx="18" cy="17" r="7" fill="#fff8f0"/><circle cx="26" cy="17" r="7" fill="#f7b9ca"/></svg>`
      },
      {
        id: "cheesecake",
        name: "تشيز كيك",
        desc: "قوام كريمي ناعم فوق قاعدة بسكويت مقرمشة",
        price: 24,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><polygon points="9,32 35,20 35,34 9,34" fill="#f8ebd2" stroke="#9e7a52" stroke-width="1.8"/><rect x="9" y="31" width="26" height="4" fill="#c9965b"/></svg>`
      },
      {
        id: "pancake",
        name: "بان كيك",
        desc: "قطع بان كيك خفيفة مع عسل وقطرات كراميل",
        price: 20,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><ellipse cx="22" cy="29" rx="13" ry="5" fill="#e5a65c" stroke="#854f22" stroke-width="1.8"/><ellipse cx="22" cy="23" rx="13" ry="5" fill="#ebb26c" stroke="#854f22" stroke-width="1.8"/><ellipse cx="22" cy="17" rx="13" ry="5" fill="#f2be7c" stroke="#854f22" stroke-width="1.8"/></svg>`
      },
      {
        id: "strawberry",
        name: "فراولة بالكريمة",
        desc: "فراولة طازجة مع كريمة مخفوقة خفيفة",
        price: 21,
        svg: `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M11 21h22l-3 14H14l-3-14z" fill="#fff5f7" stroke="#b57d8d" stroke-width="1.8"/><circle cx="18" cy="17" r="4.5" fill="#e34b69"/><circle cx="26" cy="17" r="4.5" fill="#e34b69"/></svg>`
      }
    ];

    const atmospheres = [
      { id: "romantic", text: "أجواء رومانسية وهادئة 🕯️" },
      { id: "luxury", text: "جلسة فخمة وراقية ✨" },
      { id: "cozy", text: "جلسة دافئة وبسيطة ❤️" }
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

    function resolveSavedOutfits() {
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
        "dinner";

      const rawNoor =
        d.noor ||
        d.noorOutfit ||
        d.female ||
        d.outfitNoor ||
        d.noorStyle ||
        cs.noorOutfit ||
        mgr.noorOutfit ||
        "dinner";

      return {
        naji: normalizeOutfit("naji", rawNaji, "dinner"),
        noor: normalizeOutfit("noor", rawNoor, "dinner")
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

    function syncMainCharacterStage() {
      const mainStage = document.getElementById("characterStage");
      const outfits = resolveSavedOutfits();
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

    function persist() {
      selections.luxuryRestaurant = { ...choices };
      saveGame();
    }

    function renderOptions(items, selected, type) {
      return items.map(item => `
        <button
          type="button"
          class="luxury-item ${selected === item.id ? "luxury-is-chosen" : ""}"
          data-type="${type}"
          data-value="${item.id}">
          <div class="luxury-dish-art">${item.svg}</div>
          <strong>${item.name}</strong>
          <span class="luxury-item-desc">${item.desc}</span>
          <span class="luxury-item-price">${item.price} ر.س</span>
          <small>${selected === item.id ? "✓ تم الاختيار" : "اختيار"}</small>
        </button>
      `).join("");
    }

    function render() {
      const outfits = resolveSavedOutfits();
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);

      const mainNajiObj = mains.find(m => m.id === choices.mainNaji) || null;
      const mainNoorObj = mains.find(m => m.id === choices.mainNoor) || null;
      const dessertNajiObj = desserts.find(d => d.id === choices.dessertNaji) || null;
      const dessertNoorObj = desserts.find(d => d.id === choices.dessertNoor) || null;
      const atmObj = atmospheres.find(a => a.id === choices.atmosphere) || null;

      const totalBill =
        (mainNajiObj ? mainNajiObj.price : 0) +
        (mainNoorObj ? mainNoorObj.price : 0) +
        (dessertNajiObj ? dessertNajiObj.price : 0) +
        (dessertNoorObj ? dessertNoorObj.price : 0);

      const atmClass =
        choices.atmosphere === "luxury"
          ? "luxury-atm-luxury"
          : (choices.atmosphere === "cozy" ? "luxury-atm-cozy" : "luxury-atm-romantic");

      container.innerHTML = `
        <div class="luxury-scene">

          <div class="luxury-hero">
            <span>AN EVENING TO REMEMBER</span>
            <h2>Our Luxury Dinner</h2>
            <p>أمسية عشاء دافئة وراقية على طاولتنا الخاصة</p>
          </div>

          <div class="luxury-dining-room ${atmClass}">
            <div class="luxury-room-top">
              <span class="luxury-room-badge">طاولة العشاء الفاخرة</span>
              <div class="luxury-mood-controls">
                <button
                  type="button"
                  id="luxuryWarmBtn"
                  class="luxury-mood-btn ${choices.poseMode === "warm" ? "luxury-mood-active" : ""}"
                >
                  جلسة هادئة
                </button>
                <button
                  type="button"
                  id="luxuryToastBtn"
                  class="luxury-mood-btn ${choices.poseMode === "toast" ? "luxury-mood-active" : ""}"
                >
                  تحية الأمسية
                </button>
              </div>
            </div>

            <div class="luxury-seated-couple ${choices.poseMode === "toast" ? "luxury-pose-toast" : "luxury-pose-warm"}">
              <img src="${najiSrc}" alt="ناجي" class="luxury-char-img luxury-naji">
              <img src="${noorSrc}" alt="نور" class="luxury-char-img luxury-noor">
            </div>

            <div class="luxury-table-showcase">
              <div class="luxury-table-decor">
                <div class="luxury-decor-slot">
                  <svg viewBox="0 0 30 30" aria-hidden="true">
                    <path d="M15 3c3 4 3 7 0 9-3-2-3-5 0-9z" fill="#f5b342"/>
                    <rect x="12" y="13" width="6" height="13" rx="2" fill="#fff7e6" stroke="#a67c4e" stroke-width="1.5"/>
                  </svg>
                  <span>شموع دافئة</span>
                </div>

                <div class="luxury-decor-slot">
                  <svg viewBox="0 0 30 30" aria-hidden="true">
                    <circle cx="15" cy="12" r="6.5" fill="#e67a96" stroke="#9e435d" stroke-width="1.5"/>
                    <path d="M15 18.5v8M15 22l-4-2.5M15 23l4-2.5" stroke="#538f5d" stroke-width="1.8" stroke-linecap="round"/>
                  </svg>
                  <span>ورود الطاولة</span>
                </div>

                <div class="luxury-decor-slot">
                  <svg viewBox="0 0 30 30" aria-hidden="true">
                    <path d="M9 5h12l-2 9h-8L9 5z" fill="#e8f4f8" stroke="#7c9aa6" stroke-width="1.5"/>
                    <line x1="15" y1="14" x2="15" y2="25" stroke="#7c9aa6" stroke-width="1.8"/>
                    <line x1="10" y1="25" x2="20" y2="25" stroke="#7c9aa6" stroke-width="1.8"/>
                  </svg>
                  <span>مشروبات الأمسية</span>
                </div>
              </div>

              <div class="luxury-table-plates">
                <div class="luxury-guest-plate">
                  <strong>طاولة ناجي</strong>
                  <span>الطبق: ${mainNajiObj ? `${mainNajiObj.name} (${mainNajiObj.price} ر.س)` : "بانتظار الاختيار"}</span>
                  <span>الحلوى: ${dessertNajiObj ? `${dessertNajiObj.name} (${dessertNajiObj.price} ر.س)` : "بانتظار الاختيار"}</span>
                </div>

                <div class="luxury-guest-plate">
                  <strong>طاولة نور</strong>
                  <span>الطبق: ${mainNoorObj ? `${mainNoorObj.name} (${mainNoorObj.price} ر.س)` : "بانتظار الاختيار"}</span>
                  <span>الحلوى: ${dessertNoorObj ? `${dessertNoorObj.name} (${dessertNoorObj.price} ر.س)` : "بانتظار الاختيار"}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="luxury-draft-note">
            ${getLuxuryDialogues().introLines.map(line => `
              <p style="margin-bottom:6px;">
                <strong>${line.speaker}:</strong> «${line.text}»
              </p>
            `).join("")}
          </div>

          <section class="luxury-section">
            <div class="luxury-section-heading">
              <span>01</span>
              <h3>وجبة ناجي الرئيسية</h3>
            </div>

            <div class="luxury-grid">
              ${renderOptions(mains, choices.mainNaji, "mainNaji")}
            </div>
          </section>

          <section class="luxury-section">
            <div class="luxury-section-heading">
              <span>02</span>
              <h3>وجبة نور الرئيسية</h3>
            </div>

            <div class="luxury-grid">
              ${renderOptions(mains, choices.mainNoor, "mainNoor")}
            </div>
          </section>

          <section class="luxury-section">
            <div class="luxury-section-heading">
              <span>03</span>
              <h3>حلوى ناجي</h3>
            </div>

            <div class="luxury-grid">
              ${renderOptions(desserts, choices.dessertNaji, "dessertNaji")}
            </div>
          </section>

          <section class="luxury-section">
            <div class="luxury-section-heading">
              <span>04</span>
              <h3>حلوى نور</h3>
            </div>

            <div class="luxury-draft-note" style="margin-bottom:12px;border-right:3px solid #a67c4e;">
              <p>
                <strong>${getLuxuryDialogues().noorDessertLine.speaker}:</strong>
                «${getLuxuryDialogues().noorDessertLine.text}»
              </p>
            </div>

            <div class="luxury-grid">
              ${renderOptions(desserts, choices.dessertNoor, "dessertNoor")}
            </div>
          </section>

          <section class="luxury-section">
            <div class="luxury-section-heading">
              <span>05</span>
              <h3>أجواء الطاولة</h3>
            </div>

            <div class="luxury-atmospheres">
              ${atmospheres.map(item => `
                <button
                  type="button"
                  class="luxury-atmosphere ${choices.atmosphere === item.id ? "luxury-is-chosen" : ""}"
                  data-atmosphere="${item.id}">
                  ${item.text}
                  ${choices.atmosphere === item.id ? " ✓" : ""}
                </button>
              `).join("")}
            </div>
          </section>

          <div class="luxury-summary">
            <h3>ملخص عشاء الأمسية</h3>

            <div class="luxury-summary-card">
              <div><strong>طبق ناجي:</strong> ${mainNajiObj ? `${mainNajiObj.name} (${mainNajiObj.price} ر.س)` : "لم يُحدّد بعد"}</div>
              <div><strong>طبق نور:</strong> ${mainNoorObj ? `${mainNoorObj.name} (${mainNoorObj.price} ر.س)` : "لم يُحدّد بعد"}</div>
              <div><strong>حلوى ناجي:</strong> ${dessertNajiObj ? `${dessertNajiObj.name} (${dessertNajiObj.price} ر.س)` : "لم تُحدّد بعد"}</div>
              <div><strong>حلوى نور:</strong> ${dessertNoorObj ? `${dessertNoorObj.name} (${dessertNoorObj.price} ر.س)` : "لم تُحدّد بعد"}</div>
              <div><strong>الأجواء:</strong> ${atmObj ? atmObj.text : "لم تُحدّد بعد"}</div>
              <div><strong>إجمالي العشاء:</strong> ${totalBill} ر.س</div>
            </div>

            <div class="luxury-finale-box">
              <strong>لحظة ختام العشاء</strong>
              <p>أحلى عشاء هو اللي نتشاركه مع بعض، والآن نكمل ليلتنا باختيار باقة من محل الورود.</p>
            </div>

            <button type="button" id="finishLuxuryDinner" class="luxury-finish-btn">
              نكمل إلى محل الورود 🌹
            </button>

            <p class="luxury-feedback" id="luxuryFeedback" aria-live="polite"></p>
          </div>

        </div>
      `;

      bindEvents();
      syncMainCharacterStage();
    }

    function bindEvents() {
      const warmBtn = container.querySelector("#luxuryWarmBtn");
      const toastBtn = container.querySelector("#luxuryToastBtn");

      if (warmBtn) {
        warmBtn.addEventListener("click", () => {
          choices.poseMode = "warm";
          persist();
          render();
        });
      }

      if (toastBtn) {
        toastBtn.addEventListener("click", () => {
          choices.poseMode = "toast";
          persist();
          render();
        });
      }

      container.querySelectorAll("[data-type]").forEach(button => {
        button.addEventListener("click", () => {
          const type = button.dataset.type;
          choices[type] = button.dataset.value;
          persist();
          render();
        });
      });

      container.querySelectorAll("[data-atmosphere]").forEach(button => {
        button.addEventListener("click", () => {
          choices.atmosphere = button.dataset.atmosphere;
          persist();
          render();
        });
      });

      const finishBtn = container.querySelector("#finishLuxuryDinner");
      if (finishBtn) {
        finishBtn.addEventListener("click", () => {
          const required = [
            "mainNaji",
            "mainNoor",
            "dessertNaji",
            "dessertNoor",
            "atmosphere"
          ];

          const missing = required.some(key => !choices[key]);

          if (missing) {
            const fb = container.querySelector("#luxuryFeedback");
            if (fb) {
              fb.textContent = "خلونا نكمل اختيارات الأطباق والحلويات والأجواء أولًا.";
            }
            return;
          }

          persist();
          goToScene("flowers");
        });
      }
    }

    render();
  };
})();
