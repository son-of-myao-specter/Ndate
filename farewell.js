/* =========================================
   NOORY — FAREWELL SCENE
   بيت نور — لحظة الوداع والجملة الختامية المعتمدة
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const DEFAULT_FAREWELL_INTRO = [
    {
      speaker: "ناجي",
      text: "خلاص وصلنا، انبسطتي اليوم؟"
    },
    {
      speaker: "ناجي",
      text: "ترى باقي عندي صورة لازم ناخذها قبل ما تنزلي."
    }
  ];

  const DEFAULT_FAREWELL_CLOSING = "اتمنى استمتعتي وعقبال يكون واقعي";

  function getFarewellDialogues() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.farewell) || {};
    return {
      introLines:
        Array.isArray(dlg.introLines) && dlg.introLines.length
          ? dlg.introLines
          : DEFAULT_FAREWELL_INTRO,
      finalClosingText:
        dlg.finalClosingText || DEFAULT_FAREWELL_CLOSING
    };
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

  function getCouplePoseSrc(poseKey) {
    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.getPath === "function") {
      const map = {
        walking: "couple-walking.webp",
        hugging: "couple-hugging.webp",
        kissing: "couple-kissing.webp",
        selfie: "couple-selfie.webp"
      };
      return window.NOORY_CHARACTER_MANAGER.getPath(map[poseKey] || "couple-walking.webp");
    }
    if (window.NOORY_CHARACTERS && typeof window.NOORY_CHARACTERS.getCoupleImage === "function") {
      return window.NOORY_CHARACTERS.getCoupleImage(poseKey);
    }
    return `assets/characters/couple-${poseKey}.webp`;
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
    const outfits = resolveSavedOutfits(context.selections);
    const dlg = getFarewellDialogues();

    const saved = context.selections.farewell || {
      selfie: false,
      hug: false,
      kiss: false,
      caption: "أجمل يوم مع أجمل إنسانة"
    };

    let selfie = Boolean(saved.selfie);
    let hug = Boolean(saved.hug);
    let kiss = Boolean(saved.kiss);
    let caption = saved.caption !== undefined ? saved.caption : "أجمل يوم مع أجمل إنسانة";
    let justCaptured = false;

    const najiSrc = getCharacterSrc("naji", outfits.naji);
    const noorSrc = getCharacterSrc("noor", outfits.noor);
    const walkingCoupleSrc = getCouplePoseSrc("walking");
    const huggingCoupleSrc = getCouplePoseSrc("hugging");
    const kissingCoupleSrc = getCouplePoseSrc("kissing");
    const selfieCoupleSrc = getCouplePoseSrc("selfie");

    function getCurrentStagePose() {
      if (kiss) return { key: "kissing", label: "قبلة على الجبين", src: kissingCoupleSrc, heart: "♥" };
      if (hug) return { key: "hugging", label: "عناق الوداع", src: huggingCoupleSrc, heart: "♡" };
      if (selfie) return { key: "selfie", label: "سيلفي قبل الوداع", src: selfieCoupleSrc, heart: "♡" };
      return { key: "approach", label: "أمام بيت نور", src: "", heart: "♡" };
    }

    function syncMainStage() {
      const mainStage = document.getElementById("characterStage");
      if (!mainStage) return;
      if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.renderForScene === "function") {
        window.NOORY_CHARACTER_MANAGER.renderForScene(
          mainStage,
          { id: "farewell" },
          context.selections
        );
      }
    }

    function save() {
      const poseInfo = getCurrentStagePose();
      const data = {
        ...saved,
        selfie,
        hug,
        kiss,
        caption,
        pose: poseInfo.key,
        selfieImage: selfie ? selfieCoupleSrc : "",
        finalClosingText: dlg.finalClosingText,
        completed: Boolean(selfie && hug && kiss)
      };
      context.selections.farewell = data;
      if (typeof context.saveGame === "function") {
        context.saveGame();
      } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        const st = window.NOORY_STATE.load();
        st.selections = st.selections || {};
        st.selections.farewell = data;
        window.NOORY_STATE.save(st);
      }
    }

    function renderUI() {
      const poseInfo = getCurrentStagePose();
      const allDone = Boolean(selfie && hug && kiss);

      if (allDone) {
        container.innerHTML = `
          <section class="farewell-scene" dir="rtl">
            <div class="farewell-final-solo-screen" id="farewellFinalSoloScreen">
              <p class="farewell-final-solo-quote">«${escapeHTML(dlg.finalClosingText)}»</p>
            </div>

            <button type="button" id="magazineButton">
              فتح مجلة ذكرياتنا
            </button>
          </section>
        `;
        bindEvents();
        syncMainStage();
        return;
      }

      container.innerHTML = `
        <section class="farewell-scene" dir="rtl">

          <div class="farewell-header">
            <span class="farewell-kicker">THE LAST MOMENT · NOOR'S HOME</span>
            <h2>بيت نور — لحظة الوداع</h2>
          </div>

          <div class="farewell-illustration">
            <div class="farewell-sky">
              <span class="farewell-evening-tag">${poseInfo.label}</span>
              <svg class="farewell-moon-svg" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M22 6a11 11 0 1 0 5 19.5A9.5 9.5 0 0 1 22 6z" fill="#fff0c2"/>
              </svg>
            </div>

            <div class="farewell-house-row">
              <svg class="farewell-house-svg" viewBox="0 0 96 86" aria-hidden="true">
                <polygon points="10,40 48,12 86,40" fill="#7d4a56" stroke="#f2d6c4" stroke-width="2"/>
                <rect x="20" y="40" width="56" height="40" rx="5" fill="#fff6eb" stroke="#9e7664" stroke-width="2"/>
                <rect x="42" y="54" width="14" height="26" rx="2" fill="#8b5a44"/>
                <rect x="26" y="48" width="11" height="11" rx="2" fill="#ffe19c" stroke="#9e7664" stroke-width="1.5"/>
                <rect x="61" y="48" width="11" height="11" rx="2" fill="#ffe19c" stroke="#9e7664" stroke-width="1.5"/>
              </svg>

              <div class="farewell-stage-visual farewell-step-transition" id="farewellStageVisual">
                ${
                  poseInfo.src
                    ? `
                      <img src="${poseInfo.src}" alt="${poseInfo.label}" class="farewell-couple-pose-img">
                      <span class="farewell-heart" id="farewellHeart">${poseInfo.heart}</span>
                    `
                    : `
                      <img src="${najiSrc}" alt="ناجي" class="farewell-char-img">
                      <span class="farewell-heart" id="farewellHeart">${poseInfo.heart}</span>
                      <img src="${noorSrc}" alt="نور" class="farewell-char-img">
                    `
                }
              </div>
            </div>

            <div class="farewell-ground"></div>
          </div>

          <div class="farewell-dialogue-card">
            ${dlg.introLines.map(line => `
              <div class="farewell-dialogue-line">
                <span class="farewell-speaker-tag">${escapeHTML(line.speaker)}</span>
                <p>«${escapeHTML(line.text)}»</p>
              </div>
            `).join("")}
          </div>

          <div class="selfie-section" style="margin-top:0;margin-bottom:16px;">
            <div class="selfie-heading">
              <h3>١. صورة السيلفي</h3>
              <p>لقطة تذكارية تجمعنا قبل الوداع.</p>
            </div>

            <div class="selfie-frame ${justCaptured ? "selfie-captured" : ""}" id="selfieFrame">
              <div class="selfie-flash-overlay"></div>
              <div class="selfie-characters">
                <img
                  src="${selfie ? selfieCoupleSrc : walkingCoupleSrc}"
                  alt="صورة ناجي ونور"
                  class="selfie-couple-photo"
                >
              </div>
              <div class="selfie-caption" id="selfieCaption">
                ${escapeHTML(caption)}
              </div>
              <div class="selfie-date">NOOR'S HOME · MEMORY SNAPSHOT</div>
            </div>

            <input
              id="selfieCaptionInput"
              type="text"
              maxlength="65"
              value="${escapeHTML(caption)}"
              placeholder="اكتب تعليقًا قصيرًا للصورة..."
            >

            <button type="button" id="selfieButton">
              ${selfie ? "تم التقاط السيلفي ✓" : "التقاط الصورة"}
            </button>

            <p id="selfieFeedback" aria-live="polite">
              ${selfie ? "تم حفظ صورة السيلفي وتعليقها ضمن ذكريات اليوم." : ""}
            </p>
          </div>

          <div class="farewell-moments">

            <article class="farewell-moment ${hug ? "moment-completed" : ""}" id="hugMoment">
              <div class="moment-icon">
                <img src="${huggingCoupleSrc}" alt="العناق">
              </div>
              <div class="moment-content">
                <h3>٢. لحظة العناق</h3>
                <button type="button" id="hugButton" ${selfie ? "" : "disabled"}>
                  ${hug ? "تم العناق ✓" : "عناق الوداع"}
                </button>
              </div>
            </article>

            <article class="farewell-moment ${kiss ? "moment-completed" : ""}" id="kissMoment">
              <div class="moment-icon">
                <img src="${kissingCoupleSrc}" alt="القبلة">
              </div>
              <div class="moment-content">
                <h3>٣. لحظة القبلة</h3>
                <button type="button" id="kissButton" ${hug ? "" : "disabled"}>
                  ${kiss ? "تمت القبلة ✓" : "قبلة على الجبين"}
                </button>
              </div>
            </article>

          </div>

          <p class="farewell-progress" id="farewellProgress">
            ${
              hug
                ? "بقي إتمام لحظة القبلة لإنهاء المشهد."
                : (selfie ? "بقي لحظة العناق ثم لحظة القبلة." : "ابدأ بالتقاط صورة السيلفي ثم العناق ثم القبلة.")
            }
          </p>

        </section>
      `;

      justCaptured = false;
      bindEvents();
      syncMainStage();
    }

    function bindEvents() {
      const captionInput = container.querySelector("#selfieCaptionInput");
      const selfieBtn = container.querySelector("#selfieButton");
      const hugBtn = container.querySelector("#hugButton");
      const kissBtn = container.querySelector("#kissButton");
      const magBtn = container.querySelector("#magazineButton");

      if (captionInput) {
        captionInput.addEventListener("input", event => {
          caption = event.target.value;
          const capEl = container.querySelector("#selfieCaption");
          if (capEl) capEl.textContent = caption;
          save();
        });
      }

      if (selfieBtn) {
        selfieBtn.addEventListener("click", () => {
          selfie = true;
          justCaptured = true;
          save();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
          renderUI();
        });
      }

      if (hugBtn) {
        hugBtn.addEventListener("click", () => {
          if (!selfie) return;
          hug = true;
          save();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }
          renderUI();
        });
      }

      if (kissBtn) {
        kissBtn.addEventListener("click", () => {
          if (!hug) return;
          kiss = true;
          save();
          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }
          renderUI();
        });
      }

      if (magBtn) {
        magBtn.addEventListener("click", () => {
          if (!(selfie && hug && kiss)) return;
          save();
          if (typeof context.goToScene === "function") {
            context.goToScene("magazine");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.farewell = render;
})();
