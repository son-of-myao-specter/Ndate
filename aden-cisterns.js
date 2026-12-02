/* =========================================
   NOORY — ADEN CISTERNS SCENE
   صهاريج عدن — جولة رومانسية سينمائية
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_LINES = [
    {
      speaker: "ناجي",
      role: "صهاريج عدن",
      text: "ماااششااءالله الديت بيكون بالمستشفى لاني بموت من جمالك ياملكه 😱"
    }
  ];

  function getApprovedLines() {
    const dlg =
      window.NOORY_DIALOGUES &&
      window.NOORY_DIALOGUES.adenCisterns &&
      Array.isArray(window.NOORY_DIALOGUES.adenCisterns.lines) &&
      window.NOORY_DIALOGUES.adenCisterns.lines.length
        ? window.NOORY_DIALOGUES.adenCisterns.lines
        : DEFAULT_LINES;
    return dlg;
  }

  function normalizeOutfit(character, rawValue, fallback) {
    if (!rawValue) return fallback;
    const key = String(rawValue).trim().toLowerCase();

    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.normalizeOutfit === "function") {
      const normalized = window.NOORY_CHARACTER_MANAGER.normalizeOutfit(character, key);
      if (normalized) return normalized;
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
    const mgrCurrent =
      (window.NOORY_CHARACTER_MANAGER && window.NOORY_CHARACTER_MANAGER.current) || {};

    const rawNaji =
      d.naji ||
      d.najiOutfit ||
      d.male ||
      d.outfitNaji ||
      d.najiStyle ||
      cs.najiOutfit ||
      mgrCurrent.najiOutfit ||
      "casual";

    const rawNoor =
      d.noor ||
      d.noorOutfit ||
      d.female ||
      d.outfitNoor ||
      d.noorStyle ||
      cs.noorOutfit ||
      mgrCurrent.noorOutfit ||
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

  function render(context) {
    const { container, selections, saveGame, goToScene } = context;

    const outfits = resolveSavedDressupOutfits(selections);
    const savedCisterns =
      (selections && typeof selections.adenCisterns === "object" && selections.adenCisterns) || {};
    const lines = getApprovedLines();

    let stepIndex =
      typeof savedCisterns.stepIndex === "number" &&
      savedCisterns.stepIndex >= 0 &&
      savedCisterns.stepIndex < lines.length
        ? savedCisterns.stepIndex
        : 0;

    let postureMode =
      savedCisterns.posture === "standing" ? "standing" : "walking";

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

    function persistCisternsState() {
      const activeLine = lines[stepIndex] || lines[0];
      selections.adenCisterns = {
        ...savedCisterns,
        najiOutfit: outfits.naji,
        noorOutfit: outfits.noor,
        stepIndex,
        reply: `${activeLine.speaker}: «${activeLine.text}»`,
        posture: postureMode,
        visited: true,
        updatedAt: new Date().toISOString()
      };

      if (typeof saveGame === "function") {
        saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.adenCisterns = selections.adenCisterns;
        window.NOORY_STATE.save(st);
      }
    }

    function renderUI() {
      const currentLine = lines[stepIndex] || lines[0];
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const isWalking = postureMode === "walking";

      container.innerHTML = `
        <section class="cisterns-scene" dir="rtl">

          <header class="cisterns-header">
            <span class="cisterns-kicker">CRATER · ADEN CISTERNS</span>
            <h2>جولتنا في صهاريج عدن 🏛️</h2>
            <p>
              نتمشى معًا بين أقواس الحجر التاريخية في عدن.
            </p>
          </header>

          <div class="cisterns-backdrop">
            <div class="cisterns-stone-arches"></div>

            <div class="cisterns-top-meta">
              <span class="cisterns-place-pill">صهاريج عدن — كريتر</span>
              <span class="cisterns-mode-badge" id="cisternsModeBadge">
                ${isWalking ? "وضعية المشي معًا" : "وضعية الوقوف للحوار"}
              </span>
            </div>

            <div
              class="cisterns-couple-stage ${isWalking ? "is-walking" : "is-standing"}"
              id="cisternsCoupleStage"
            >
              <img
                src="${najiSrc}"
                alt="ناجي"
                class="cisterns-char cisterns-naji"
              >
              <img
                src="${noorSrc}"
                alt="نور"
                class="cisterns-char cisterns-noor"
              >
            </div>

            <div class="cisterns-water-reflection"></div>
          </div>

          <div class="cisterns-controls-bar">
            <button
              type="button"
              id="cisternsWalkBtn"
              class="cisterns-toggle-btn ${isWalking ? "is-active" : ""}"
            >
              وضعية المشي
            </button>

            <button
              type="button"
              id="cisternsStandBtn"
              class="cisterns-toggle-btn ${!isWalking ? "is-active" : ""}"
            >
              وضعية الوقوف للحوار
            </button>

            ${
              lines.length > 1
                ? `
                  <button
                    type="button"
                    id="cisternsNextDialogueBtn"
                    class="cisterns-toggle-btn"
                  >
                    الحوار التالي (${stepIndex + 1}/${lines.length})
                  </button>
                `
                : ""
            }
          </div>

          <div class="cisterns-dialogue-box">
            <div class="cisterns-speaker-row">
              <div class="cisterns-avatar-chip">
                <img
                  src="${currentLine.speaker === "نور" ? noorSrc : najiSrc}"
                  alt="${currentLine.speaker}"
                >
              </div>
              <div class="cisterns-speaker-meta">
                <strong>${currentLine.speaker}</strong>
                <small>${currentLine.role || "صهاريج عدن"}</small>
              </div>
            </div>

            <p class="cisterns-quote">«${currentLine.text}»</p>
          </div>

          <div class="cisterns-next-card">
            <h3>نكمل مشوارنا؟</h3>
            <p>
              بعد الجولة الجميلة في صهاريج عدن، ننتقل إلى استراحة الوافل والكريم الثلجي.
            </p>
            <button
              type="button"
              id="goToWafflesBtn"
              class="cisterns-go-waffles-btn"
            >
              الانتقال إلى الوافل والكريم الثلجي
            </button>
          </div>

        </section>
      `;

      bindEvents();
      syncMainCharacterStage();
      persistCisternsState();
    }

    function bindEvents() {
      const walkBtn = container.querySelector("#cisternsWalkBtn");
      const standBtn = container.querySelector("#cisternsStandBtn");
      const nextDialogueBtn = container.querySelector("#cisternsNextDialogueBtn");
      const goWafflesBtn = container.querySelector("#goToWafflesBtn");

      if (walkBtn) {
        walkBtn.addEventListener("click", () => {
          postureMode = "walking";
          persistCisternsState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      }

      if (standBtn) {
        standBtn.addEventListener("click", () => {
          postureMode = "standing";
          persistCisternsState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      }

      if (nextDialogueBtn) {
        nextDialogueBtn.addEventListener("click", () => {
          stepIndex = (stepIndex + 1) % lines.length;
          postureMode = "standing";
          persistCisternsState();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      }

      if (goWafflesBtn) {
        goWafflesBtn.addEventListener("click", () => {
          persistCisternsState();
          if (typeof goToScene === "function") {
            goToScene("waffles");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.adenCisterns = render;
})();
