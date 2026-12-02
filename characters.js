(function () {
  "use strict";

  window.NOORY_CHARACTERS = {
    assetsPath: "assets/characters/",

    characters: {
      naji: {
        name: "Naji",
        default: "naji-default.webp",
        outfits: {
          default: "naji-default.webp",
          casual: "naji-casual.webp",
          formal: "naji-formal.webp",
          cinema: "naji-cinema.webp",
          dinner: "naji-dinner.webp"
        }
      },

      noor: {
        name: "Noor",
        default: "noor-default.webp",
        outfits: {
          default: "noor-default.webp",
          casual: "noor-casual.webp",
          elegant: "noor-elegant.webp",
          cinema: "noor-cinema.webp",
          dinner: "noor-dinner.webp"
        }
      }
    },

    couples: {
      walking: "couple-walking.webp",
      sitting: "couple-sitting.webp",
      hugging: "couple-hugging.webp",
      kissing: "couple-kissing.webp",
      selfie: "couple-selfie.webp"
    },

    getImage(character, outfit) {
      const data = this.characters[character];

      if (!data) return "";

      const file = data.outfits[outfit] || data.default;

      return this.assetsPath + file;
    },

    getCoupleImage(pose) {
      const file = this.couples[pose] || this.couples.walking;
      return this.assetsPath + file;
    },

    render(container, options = {}) {
      if (!container) return;

      const najiOutfit = options.najiOutfit || "casual";
      const noorOutfit = options.noorOutfit || "casual";

      const najiVisible = options.showNaji !== false;
      const noorVisible = options.showNoor !== false;

      container.className = "character-stage";

      if (options.pose) {
        container.classList.add(options.pose);
      }

      container.innerHTML = `
        <div class="character-scene-background"></div>

        <img
          class="character naji ${najiVisible ? "" : "hidden"}"
          src="${this.getImage("naji", najiOutfit)}"
          alt="Naji"
          onerror="this.style.visibility='hidden'"
        >

        <img
          class="character noor ${noorVisible ? "" : "hidden"}"
          src="${this.getImage("noor", noorOutfit)}"
          alt="Noor"
          onerror="this.style.visibility='hidden'"
        >
      `;
    }
  };

})();
