/* =========================================
   NOORY — FISH RESTAURANT SCENE
   مطعم السمك — الحوار الأصلي والانتقال
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_FISH_LINES = [
    {
      speaker: "ناجي",
      text: "يا ملكة، أنا مااعرف اختار سمك ☺️"
    },
    {
      speaker: "نور",
      text: "بتصل بأبي، هو بيعرف يختار لنا سهل"
    },
    {
      speaker: "ناجي",
      text: "لااا آيش بيقول عليا؟"
    },
    {
      speaker: "ناجي",
      text: "مشينا مشينا مطعم ثاني"
    }
  ];

  function getFishLines() {
    return (
      window.NOORY_DIALOGUES &&
      window.NOORY_DIALOGUES.fishRestaurant &&
      Array.isArray(window.NOORY_DIALOGUES.fishRestaurant.lines) &&
      window.NOORY_DIALOGUES.fishRestaurant.lines.length
        ? window.NOORY_DIALOGUES.fishRestaurant.lines
        : DEFAULT_FISH_LINES
    );
  }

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

  window.NOORY_SPECIAL_SCENES.restaurantJoke = function (context) {
    const { container, selections, saveGame, goToScene } = context;
    const lines = getFishLines();
    const outfits = resolveSavedOutfits(selections);

    const saved = selections.restaurantJoke || {
      revealedCount: 1,
      completed: false
    };

    let revealedCount =
      typeof saved.revealedCount === "number" && saved.revealedCount >= 1
        ? Math.min(saved.revealedCount, lines.length)
        : 1;
    let completed = Boolean(saved.completed);

    function syncMainStage() {
      const mainStage = document.getElementById("characterStage");
      if (mainStage && window.NOORY_CHARACTERS && typeof window.NOORY_CHARACTERS.render === "function") {
        window.NOORY_CHARACTERS.render(mainStage, {
          najiOutfit: outfits.naji,
          noorOutfit: outfits.noor
        });
      }
    }

    function persist() {
      selections.restaurantJoke = {
        ...saved,
        revealedCount,
        completed: revealedCount >= lines.length || completed
      };
      saveGame();
    }

    function render() {
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const visibleLines = lines.slice(0, revealedCount);
      const allRevealed = revealedCount >= lines.length;

      container.innerHTML = `
        <div class="fish-joke-scene" dir="rtl">

          <div class="fish-hero">
            <div class="fish-svg-badge" aria-hidden="true">
              <svg viewBox="0 0 64 40" width="58" height="36">
                <ellipse cx="30" cy="20" rx="18" ry="11" fill="#8fd3de" stroke="#e8f8fa" stroke-width="2"/>
                <polygon points="47,20 60,10 60,30" fill="#8fd3de" stroke="#e8f8fa" stroke-width="2"/>
                <circle cx="21" cy="18" r="2.2" fill="#1d3b4a"/>
              </svg>
            </div>
            <span>SEAFOOD RESTAURANT</span>
            <h2>مطعم السمك</h2>
            <p>وصلنا إلى مطعم السمك لاختيار عشائنا.</p>
          </div>

          <div class="fish-restaurant-card">
            <div class="fish-couple-stage">
              <img src="${najiSrc}" alt="ناجي" class="fish-char-img">
              <img src="${noorSrc}" alt="نور" class="fish-char-img">
            </div>
            <h3>قائمة المأكولات البحرية</h3>
            <p>طاولة العشاء في مطعم السمك</p>
          </div>

          <div class="fish-dialogue-list">
            ${visibleLines.map(item => {
              const isNoor = item.speaker === "نور";
              const isFlustered = Boolean(item.flustered);
              return `
                <div class="fish-dialogue ${isNoor ? "fish-line-noor" : "fish-line-naji"} ${isFlustered ? "fish-line-flustered" : ""}">
                  <div class="dialogue-avatar">
                    <img
                      src="${isNoor ? noorSrc : najiSrc}"
                      alt="${item.speaker}"
                      style="width:42px;height:42px;object-fit:cover;object-position:top center;border-radius:50%;"
                    >
                  </div>
                  <div class="dialogue-bubble">
                    <strong class="fish-speaker-name">${item.speaker}</strong>
                    <div>«${item.text}»</div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="fish-reveal">
            ${
              !allRevealed
                ? `
                  <button type="button" id="nextFishLineBtn" class="reveal-button">
                    متابعة الحوار (${revealedCount}/${lines.length})
                  </button>
                `
                : `
                  <button type="button" id="goLuxuryRestaurant" class="reveal-button">
                    الانتقال إلى المطعم الفاخر ✨
                  </button>
                `
            }
          </div>

        </div>
      `;

      bindEvents();
      syncMainStage();
    }

    function bindEvents() {
      const nextLineBtn = container.querySelector("#nextFishLineBtn");
      if (nextLineBtn) {
        nextLineBtn.addEventListener("click", () => {
          revealedCount = Math.min(lines.length, revealedCount + 1);
          if (revealedCount >= lines.length) {
            completed = true;
          }
          persist();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          render();
        });
      }

      const nextRestaurantBtn = container.querySelector("#goLuxuryRestaurant");
      if (nextRestaurantBtn) {
        nextRestaurantBtn.addEventListener("click", () => {
          completed = true;
          persist();
          goToScene("luxuryRestaurant");
        });
      }
    }

    render();
  };
})();
