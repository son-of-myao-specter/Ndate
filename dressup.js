/* =========================================
   NOORY — DRESS UP SCENE
   Outfit selection, live preview & persistence
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const NAJI_OUTFITS = [
    {
      id: "default",
      label: "الإطلالة الأساسية",
      subtitle: "قميص مربعات كلاسيكي",
      file: "naji-default.webp"
    },
    {
      id: "casual",
      label: "إطلالة الخروج",
      subtitle: "قميص زيتوني مريح",
      file: "naji-casual.webp"
    },
    {
      id: "formal",
      label: "إطلالة رسمية",
      subtitle: "بدلة أنيقة بلمسة ذهبية",
      file: "naji-formal.webp"
    },
    {
      id: "cinema",
      label: "إطلالة السينما",
      subtitle: "هودي دافئ ومريح",
      file: "naji-cinema.webp"
    },
    {
      id: "dinner",
      label: "إطلالة العشاء",
      subtitle: "قميص عنابي فاخر",
      file: "naji-dinner.webp"
    }
  ];

  const NOOR_OUTFITS = [
    {
      id: "default",
      label: "الإطلالة الأساسية",
      subtitle: "طقم أبيض ناعم بالدانتيل",
      file: "noor-default.webp"
    },
    {
      id: "casual",
      label: "إطلالة الخروج",
      subtitle: "بلوزة وردية وجينز",
      file: "noor-casual.webp"
    },
    {
      id: "elegant",
      label: "إطلالة أنيقة",
      subtitle: "فستان وردي ناعم",
      file: "noor-elegant.webp"
    },
    {
      id: "cinema",
      label: "إطلالة السينما",
      subtitle: "كارديغان دافئ ومريح",
      file: "noor-cinema.webp"
    },
    {
      id: "dinner",
      label: "إطلالة العشاء",
      subtitle: "فستان سهرة عنابي",
      file: "noor-dinner.webp"
    }
  ];

  function getAssetPath(file) {
    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.getPath === "function") {
      return window.NOORY_CHARACTER_MANAGER.getPath(file);
    }
    return "assets/characters/" + file;
  }

  function normalizeOutfitId(character, rawValue, fallback) {
    if (!rawValue) return fallback;
    const key = String(rawValue).trim().toLowerCase();

    if (character === "noor" && key === "formal") {
      return "elegant";
    }

    const list = character === "naji" ? NAJI_OUTFITS : NOOR_OUTFITS;
    return list.some(item => item.id === key) ? key : fallback;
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

    const hasExistingSaved = Boolean(
      d.confirmed ||
      d.naji ||
      d.najiOutfit ||
      d.male ||
      d.noor ||
      d.noorOutfit ||
      d.female ||
      cs.najiOutfit ||
      cs.noorOutfit
    );

    return {
      naji: normalizeOutfitId("naji", rawNaji, "casual"),
      noor: normalizeOutfitId("noor", rawNoor, "casual"),
      hasExistingSaved
    };
  }

  function findOutfitMeta(character, id) {
    const list = character === "naji" ? NAJI_OUTFITS : NOOR_OUTFITS;
    return list.find(item => item.id === id) || list[0];
  }

  function render(context) {
    const { container, selections, saveGame, goToScene } = context;
    const initial = resolveSavedOutfits(selections);

    let confirmedNaji = initial.naji;
    let confirmedNoor = initial.noor;
    let previewNaji = initial.naji;
    let previewNoor = initial.noor;
    let isConfirmed = initial.hasExistingSaved;

    function syncStagePreview() {
      if (
        window.NOORY_CHARACTER_MANAGER &&
        typeof window.NOORY_CHARACTER_MANAGER.previewOutfits === "function"
      ) {
        window.NOORY_CHARACTER_MANAGER.previewOutfits(previewNaji, previewNoor);
      } else if (
        window.NOORY_CHARACTERS &&
        typeof window.NOORY_CHARACTERS.render === "function"
      ) {
        const stage = document.getElementById("characterStage");
        if (stage) {
          window.NOORY_CHARACTERS.render(stage, {
            najiOutfit: previewNaji,
            noorOutfit: previewNoor
          });
        }
      }
    }

    function renderCards(character, outfits, selectedId) {
      return outfits.map(item => {
        const isSelected = item.id === selectedId;
        const imgSrc = getAssetPath(item.file);

        return `
          <button
            type="button"
            class="dressup-card ${isSelected ? "is-chosen" : ""}"
            data-dressup-char="${character}"
            data-dressup-outfit="${item.id}"
            aria-pressed="${isSelected ? "true" : "false"}"
          >
            <div class="dressup-card-thumb">
              <img src="${imgSrc}" alt="${item.label}" loading="lazy">
            </div>
            <strong>${item.label}</strong>
            <small>${item.subtitle}</small>
            <span class="dressup-card-check">
              ${isSelected ? "✓ محدد" : "اختيار"}
            </span>
          </button>
        `;
      }).join("");
    }

    function renderUI() {
      const najiMeta = findOutfitMeta("naji", previewNaji);
      const noorMeta = findOutfitMeta("noor", previewNoor);
      const hasUnsavedChanges =
        !isConfirmed ||
        previewNaji !== confirmedNaji ||
        previewNoor !== confirmedNoor;

      container.innerHTML = `
        <section class="dressup-scene" dir="rtl">

          <header class="dressup-header">
            <span class="dressup-kicker">OUR OUTFITS</span>
            <h2>اختاري إطلالتنا لليوم ✨</h2>
            <p>
              جرّبي الإطلالات وشاهدي تناسقنا معًا قبل تأكيد وحفظ الاختيار.
            </p>
          </header>

          <div class="dressup-preview-card">
            <div class="dressup-preview-topbar">
              <span class="dressup-preview-title">معاينة الإطلالة معًا</span>
              <span
                id="dressupStatusBadge"
                class="dressup-status-badge ${hasUnsavedChanges ? "" : "is-saved"}"
              >
                ${hasUnsavedChanges ? "وضع التجربة — بانتظار التأكيد" : "محفوظة في قصتنا ✓"}
              </span>
            </div>

            <div class="dressup-preview-stage" id="dressupPreviewStage">
              <div class="dressup-preview-slot">
                <div class="dressup-preview-figure">
                  <img
                    id="dressupPreviewNajiImg"
                    class="dressup-preview-img"
                    src="${getAssetPath(najiMeta.file)}"
                    alt="ناجي — ${najiMeta.label}"
                  >
                </div>
                <div class="dressup-preview-meta">
                  <strong>ناجي</strong>
                  <span id="dressupPreviewNajiLabel">${najiMeta.label}</span>
                </div>
              </div>

              <div class="dressup-preview-slot">
                <div class="dressup-preview-figure">
                  <img
                    id="dressupPreviewNoorImg"
                    class="dressup-preview-img"
                    src="${getAssetPath(noorMeta.file)}"
                    alt="نور — ${noorMeta.label}"
                  >
                </div>
                <div class="dressup-preview-meta">
                  <strong>نور</strong>
                  <span id="dressupPreviewNoorLabel">${noorMeta.label}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="dressup-section">
            <div class="dressup-section-header">
              <div class="dressup-section-title">
                <span class="dressup-section-num">٠١</span>
                <h3>إطلالة ناجي</h3>
              </div>
              <span class="dressup-current-tag">${najiMeta.label}</span>
            </div>

            <div class="dressup-grid">
              ${renderCards("naji", NAJI_OUTFITS, previewNaji)}
            </div>
          </div>

          <div class="dressup-section">
            <div class="dressup-section-header">
              <div class="dressup-section-title">
                <span class="dressup-section-num">٠٢</span>
                <h3>إطلالة نور</h3>
              </div>
              <span class="dressup-current-tag">${noorMeta.label}</span>
            </div>

            <div class="dressup-grid">
              ${renderCards("noor", NOOR_OUTFITS, previewNoor)}
            </div>
          </div>

          <div class="dressup-actions">
            <div class="dressup-action-row">
              <button type="button" id="tryOutfitsButton" class="dressup-try-btn">
                جرّبي الإطلالات ✨
              </button>

              <button type="button" id="confirmDressupButton" class="dressup-confirm-btn">
                تأكيد وحفظ الإطلالة ❤️
              </button>
            </div>

            <button
              type="button"
              id="continueFromDressupButton"
              class="dressup-continue-btn"
              ${isConfirmed ? "" : "disabled"}
            >
              نكمل مغامرتنا إلى صهاريج عدن 🏛️
            </button>

            <p class="dressup-feedback" id="dressupFeedback" aria-live="polite">
              ${
                hasUnsavedChanges
                  ? "اختاري الزي المناسب لكلينا ثم اضغطي على تأكيد وحفظ الإطلالة."
                  : "تم حفظ إطلالتكما! يمكنكما المتابعة أو تعديلها في أي وقت ❤️"
              }
            </p>
          </div>

        </section>
      `;

      bindEvents();
      syncStagePreview();
    }

    function bindEvents() {
      container.querySelectorAll("[data-dressup-char]").forEach(button => {
        button.addEventListener("click", () => {
          const char = button.dataset.dressupChar;
          const outfit = button.dataset.dressupOutfit;

          if (char === "naji") {
            previewNaji = normalizeOutfitId("naji", outfit, previewNaji);
          } else if (char === "noor") {
            previewNoor = normalizeOutfitId("noor", outfit, previewNoor);
          }

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }

          renderUI();
        });
      });

      const tryButton = container.querySelector("#tryOutfitsButton");
      if (tryButton) {
        tryButton.addEventListener("click", () => {
          const previewStage = container.querySelector("#dressupPreviewStage");
          const najiMeta = findOutfitMeta("naji", previewNaji);
          const noorMeta = findOutfitMeta("noor", previewNoor);

          if (previewStage) {
            previewStage.classList.remove("trying-on");
            void previewStage.offsetWidth;
            previewStage.classList.add("trying-on");
          }

          syncStagePreview();

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
            window.NOORY_AUDIO.clickSound();
          }

          const feedback = container.querySelector("#dressupFeedback");
          if (feedback) {
            feedback.textContent =
              `تجربة التنسيق: ناجي (${najiMeta.label}) مع نور (${noorMeta.label}) — اضغطي «تأكيد وحفظ الإطلالة» لاعتمادها ✨`;
          }
        });
      }

      const confirmButton = container.querySelector("#confirmDressupButton");
      if (confirmButton) {
        confirmButton.addEventListener("click", () => {
          confirmedNaji = previewNaji;
          confirmedNoor = previewNoor;
          isConfirmed = true;

          // Preserve all legacy keys in selections.dressup without breaking existing data
          selections.dressup = {
            ...(selections.dressup || {}),
            naji: confirmedNaji,
            noor: confirmedNoor,
            najiOutfit: confirmedNaji,
            noorOutfit: confirmedNoor,
            male: confirmedNaji,
            female: confirmedNoor,
            confirmed: true,
            updatedAt: new Date().toISOString()
          };

          if (
            window.NOORY_CHARACTER_MANAGER &&
            typeof window.NOORY_CHARACTER_MANAGER.setOutfits === "function"
          ) {
            window.NOORY_CHARACTER_MANAGER.setOutfits(confirmedNaji, confirmedNoor);
          }

          if (typeof saveGame === "function") {
            saveGame();
          } else if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
            const st = window.NOORY_STATE.load();
            st.selections = st.selections || {};
            st.selections.dressup = selections.dressup;
            window.NOORY_STATE.save(st);
          }

          if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.successSound === "function") {
            window.NOORY_AUDIO.successSound();
          }

          renderUI();

          const feedback = container.querySelector("#dressupFeedback");
          if (feedback) {
            feedback.textContent =
              "تم تأكيد وحفظ إطلالتكما بنجاح! ستظهر معكما في جميع المحطات القادمة ❤️";
          }
        });
      }

      const continueButton = container.querySelector("#continueFromDressupButton");
      if (continueButton) {
        continueButton.addEventListener("click", () => {
          if (!isConfirmed) {
            const feedback = container.querySelector("#dressupFeedback");
            if (feedback) {
              feedback.textContent = "يرجى تأكيد وحفظ الإطلالة أولًا قبل الانتقال ❤️";
            }
            return;
          }

          if (typeof goToScene === "function") {
            goToScene("adenCisterns");
          }
        });
      }
    }

    renderUI();
  }

  window.NOORY_SPECIAL_SCENES.dressup = render;
})();
