/* =========================================
   NOORY CHARACTER MANAGER
   Character outfits, poses and scene control
========================================= */

(function () {
  "use strict";

  let engineSelectionsRef = null;
  let activeSceneRef = null;

  const CharacterManager = {
    current: {
      najiOutfit: "casual",
      noorOutfit: "casual",
      pose: "normal"
    },

    outfitMap: {
      naji: {
        default: "naji-default.webp",
        casual: "naji-casual.webp",
        formal: "naji-formal.webp",
        cinema: "naji-cinema.webp",
        dinner: "naji-dinner.webp"
      },

      noor: {
        default: "noor-default.webp",
        casual: "noor-casual.webp",
        elegant: "noor-elegant.webp",
        cinema: "noor-cinema.webp",
        dinner: "noor-dinner.webp"
      }
    },

    poseMap: {
      normal: "",
      walking: "couple-walking.webp",
      sitting: "couple-sitting.webp",
      hugging: "couple-hugging.webp",
      kissing: "couple-kissing.webp",
      selfie: "couple-selfie.webp"
    },

    getPath(file) {
      return `assets/characters/${file}`;
    },

    getOutfit(character, outfit) {
      const outfits = this.outfitMap[character];

      if (!outfits || !outfits[outfit]) {
        return "";
      }

      return this.getPath(outfits[outfit]);
    },

    normalizeOutfit(character, rawOutfit) {
      if (!rawOutfit) return null;
      const key = String(rawOutfit).trim().toLowerCase();
      if (character === "noor" && key === "formal") {
        return "elegant";
      }
      return this.outfitMap[character] && this.outfitMap[character][key] ? key : null;
    },

    previewOutfits(naji, noor) {
      const normNaji = this.normalizeOutfit("naji", naji) || this.current.najiOutfit;
      const normNoor = this.normalizeOutfit("noor", noor) || this.current.noorOutfit;

      const stage = document.getElementById("characterStage");
      if (stage && window.NOORY_CHARACTERS) {
        window.NOORY_CHARACTERS.render(stage, {
          najiOutfit: normNaji,
          noorOutfit: normNoor
        });
      }
    },

    setOutfit(character, outfit) {
      const normalized = this.normalizeOutfit(character, outfit);
      if (!normalized) return;

      if (character === "naji") {
        this.current.najiOutfit = normalized;
      } else if (character === "noor") {
        this.current.noorOutfit = normalized;
      }

      this.save();
      this.refreshCurrentStage();
    },

    setOutfits(naji, noor) {
      const normNaji = this.normalizeOutfit("naji", naji);
      const normNoor = this.normalizeOutfit("noor", noor);

      if (normNaji) {
        this.current.najiOutfit = normNaji;
      }

      if (normNoor) {
        this.current.noorOutfit = normNoor;
      }

      this.save();
      this.refreshCurrentStage();
    },

    setPose(pose) {
      if (Object.prototype.hasOwnProperty.call(this.poseMap, pose)) {
        this.current.pose = pose;
      }

      this.save();
      this.refreshCurrentStage();
    },

    syncFromSelections(selections) {
      if (!selections || typeof selections !== "object") return this.current;

      if (selections.characterSettings && typeof selections.characterSettings === "object") {
        const cs = selections.characterSettings;
        const normNaji = this.normalizeOutfit("naji", cs.najiOutfit);
        const normNoor = this.normalizeOutfit("noor", cs.noorOutfit);
        if (normNaji) this.current.najiOutfit = normNaji;
        if (normNoor) this.current.noorOutfit = normNoor;
        if (cs.pose && Object.prototype.hasOwnProperty.call(this.poseMap, cs.pose)) {
          this.current.pose = cs.pose;
        }
      }

      if (selections.dressup && typeof selections.dressup === "object") {
        const d = selections.dressup;
        const rawNaji = d.naji || d.najiOutfit || d.male || d.outfitNaji || d.najiStyle;
        const rawNoor = d.noor || d.noorOutfit || d.female || d.outfitNoor || d.noorStyle;
        const normNaji = this.normalizeOutfit("naji", rawNaji);
        const normNoor = this.normalizeOutfit("noor", rawNoor);
        if (normNaji) this.current.najiOutfit = normNaji;
        if (normNoor) this.current.noorOutfit = normNoor;
      }

      return this.current;
    },

    save() {
      try {
        const stateApi = window.NOORY_STATE;

        if (engineSelectionsRef && typeof engineSelectionsRef === "object") {
          engineSelectionsRef.characterSettings = { ...this.current };
          engineSelectionsRef.dressup = {
            ...(engineSelectionsRef.dressup || {}),
            naji: this.current.najiOutfit,
            noor: this.current.noorOutfit,
            najiOutfit: this.current.najiOutfit,
            noorOutfit: this.current.noorOutfit,
            male: this.current.najiOutfit,
            female: this.current.noorOutfit
          };
        }

        if (stateApi && typeof stateApi.load === "function" && typeof stateApi.save === "function") {
          const fullState = stateApi.load();
          fullState.selections = fullState.selections || {};
          fullState.selections.characterSettings = { ...this.current };
          fullState.selections.dressup = {
            ...(fullState.selections.dressup || {}),
            naji: this.current.najiOutfit,
            noor: this.current.noorOutfit,
            najiOutfit: this.current.najiOutfit,
            noorOutfit: this.current.noorOutfit,
            male: this.current.najiOutfit,
            female: this.current.noorOutfit
          };
          stateApi.save(fullState);
        }
      } catch (error) {
        console.error("NOORY character settings could not be saved:", error);
      }
    },

    load() {
      try {
        const stateApi = window.NOORY_STATE;
        const legacyKey = "NOORY_CHARACTER_SETTINGS";
        let fullState = null;

        if (stateApi && typeof stateApi.load === "function") {
          fullState = stateApi.load();
          this.syncFromSelections(fullState.selections || {});
        }

        // Migrate the older standalone character key instead of deleting it blindly.
        // The current story-state key remains the single source of truth after migration.
        const storage = stateApi && typeof stateApi.getStorage === "function"
          ? stateApi.getStorage()
          : window.localStorage;
        const legacyRaw = storage.getItem(legacyKey);
        if (legacyRaw && fullState && stateApi && typeof stateApi.save === "function") {
          let legacy = null;
          try {
            legacy = JSON.parse(legacyRaw);
          } catch (parseError) {
            console.warn("NOORY legacy character settings are not valid JSON; keeping the backup key.", parseError);
          }

          if (legacy && typeof legacy === "object") {
            const legacySettings = (legacy.current && typeof legacy.current === "object")
              ? legacy.current
              : legacy;
            const existing = (fullState.selections && fullState.selections.characterSettings) || {};
            const migrated = {
              najiOutfit: existing.najiOutfit || legacySettings.najiOutfit || legacySettings.naji || this.current.najiOutfit,
              noorOutfit: existing.noorOutfit || legacySettings.noorOutfit || legacySettings.noor || this.current.noorOutfit,
              pose: existing.pose || legacySettings.pose || this.current.pose
            };

            fullState.selections = fullState.selections || {};
            fullState.selections.characterSettings = migrated;
            this.syncFromSelections(fullState.selections);

            // Remove the old key only after the migrated state has been saved successfully.
            if (stateApi.save(fullState)) {
              storage.removeItem(legacyKey);
            }
          }
        }
      } catch (error) {
        console.error("NOORY character settings could not be loaded:", error);
      }

      return this.current;
    },

    reset() {
      this.current = {
        najiOutfit: "casual",
        noorOutfit: "casual",
        pose: "normal"
      };
      activeSceneRef = null;
    },

    renderCouple(container, options = {}) {
      if (!container) return;

      const pose = options.pose || this.current.pose;
      const coupleImage = this.poseMap[pose];

      if (coupleImage) {
        const imagePath = this.getPath(coupleImage);

        container.className = "character-stage";
        container.innerHTML = `
          <div class="noory-couple-scene">
            <img
              src="${imagePath}"
              alt="Naji and Noor"
              class="noory-couple-illustration"
              onerror="this.style.display='none'"
            >
          </div>
        `;

        return;
      }

      if (window.NOORY_CHARACTERS) {
        window.NOORY_CHARACTERS.render(container, {
          najiOutfit: options.najiOutfit || this.current.najiOutfit,
          noorOutfit: options.noorOutfit || this.current.noorOutfit,
          pose: options.stagePose || ""
        });
      }
    },

    getFarewellPose(selections) {
      const fw = (selections && selections.farewell) || {};
      // Match farewell.js progression: the latest completed moment takes priority.
      if (fw.kiss) return "kissing";
      if (fw.hug) return "hugging";
      if (fw.selfie) return "selfie";
      return "walking";
    },

    renderForScene(container, scene, selections) {
      if (!container || !scene) return;

      activeSceneRef = scene;
      if (selections && typeof selections === "object") {
        engineSelectionsRef = selections;
        this.syncFromSelections(selections);
      }

      const sceneId = scene.id;

      if (sceneId === "magazine") {
        container.className = "character-stage";
        container.innerHTML = "";
        return;
      }

      if (sceneId === "opening" || sceneId === "contract" || sceneId === "contractSigned") {
        if (window.NOORY_CHARACTERS) {
          window.NOORY_CHARACTERS.render(container, {
            najiOutfit: "default",
            noorOutfit: "default"
          });
        }
        return;
      }

      if (sceneId === "farewell") {
        const farewellPose = this.getFarewellPose(selections);
        this.current.pose = farewellPose;
        this.renderCouple(container, { pose: farewellPose });
        return;
      }

      this.current.pose = "normal";
      if (window.NOORY_CHARACTERS) {
        window.NOORY_CHARACTERS.render(container, {
          najiOutfit: this.current.najiOutfit,
          noorOutfit: this.current.noorOutfit
        });
      }
    },

    enhanceSpecialScene(scene, selections) {
      if (!scene) return;
      if (selections && typeof selections === "object") {
        engineSelectionsRef = selections;
        this.syncFromSelections(selections);
      }

      const sceneId = scene.id;

      if (sceneId === "restaurantJoke") {
        const avatar = document.querySelector(".fish-dialogue .dialogue-avatar");
        if (avatar && !avatar.querySelector("img")) {
          const najiSrc = this.getOutfit("naji", this.current.najiOutfit) || this.getOutfit("naji", "dinner");
          avatar.innerHTML = `<img src="${najiSrc}" alt="ناجي" style="width:42px;height:42px;object-fit:cover;object-position:top center;border-radius:50%;">`;
        }
      }

      if (sceneId === "farewell") {
        this.syncFarewellUI(selections);
      }

      if (sceneId === "magazine") {
        const coverCouple = document.querySelector(".magazine-scene .cover-couple");
        if (coverCouple && !coverCouple.querySelector("img")) {
          coverCouple.innerHTML = `<img src="${this.getPath("couple-walking.webp")}" alt="ناجي ونور" style="width:190px;height:185px;object-fit:contain;">`;
        }
      }
    },

    syncFarewellUI(selections) {
      const fw = (selections && selections.farewell) || {};
      const heartSymbol = fw.kiss ? "💕" : (fw.hug ? "💗" : "🤍");
      const mainPose = fw.kiss
        ? "kissing"
        : (fw.hug ? "hugging" : (fw.selfie ? "selfie" : "walking"));

      const coupleBox = document.querySelector(".farewell-scene .farewell-couple");
      if (coupleBox) {
        coupleBox.innerHTML = `
          <img
            src="${this.getPath(this.poseMap[mainPose])}"
            alt="ناجي ونور"
            class="farewell-couple-img"
          >
          <div class="farewell-heart" id="farewellHeart">${heartSymbol}</div>
        `;
      }

      const selfieBox = document.querySelector(".farewell-scene .selfie-characters");
      if (selfieBox) {
        selfieBox.innerHTML = `
          <img
            src="${this.getPath(this.poseMap.selfie)}"
            alt="سيلفي ناجي ونور"
            class="farewell-selfie-img"
          >
        `;
      }
    },

    refreshCurrentStage() {
      const stage = document.getElementById("characterStage");
      if (!stage || !activeSceneRef) return;
      this.renderForScene(stage, activeSceneRef, engineSelectionsRef);
    },

    bindUIEvents() {
      const specialContainer = document.getElementById("specialSceneContainer");
      if (!specialContainer) return;

      specialContainer.addEventListener("click", event => {
        const target = event.target.closest("button");
        if (!target) return;

        // Handle farewell moment buttons (hug / kiss / selfie)
        if (activeSceneRef && activeSceneRef.id === "farewell") {
          if (target.id === "hugButton" || target.id === "kissButton" || target.id === "selfieButton") {
            setTimeout(() => {
              const stage = document.getElementById("characterStage");
              const farewellPose = this.getFarewellPose(engineSelectionsRef);
              this.setPose(farewellPose);
              if (stage) {
                this.renderCouple(stage, { pose: farewellPose });
              }
              this.syncFarewellUI(engineSelectionsRef);
            }, 0);
          }
        }
      });
    },

    init() {
      this.load();
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.bindUIEvents());
      } else {
        this.bindUIEvents();
      }
    }
  };

  window.NOORY_CHARACTER_MANAGER = CharacterManager;

  CharacterManager.init();

})();
