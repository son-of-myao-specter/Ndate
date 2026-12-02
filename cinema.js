/* =========================================
   NOORY — CINEMA SCENE
   قاعة السينما — اختيار الفيلم والمشاهدة
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const POSTER_SVGS = {
    asal_eswed: `<svg viewBox="0 0 160 82" aria-hidden="true">
      <defs><linearGradient id="asalGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b2618"/><stop offset="100%" stop-color="#c98b3e"/></linearGradient></defs>
      <rect width="160" height="82" fill="url(#asalGrad)"/>
      <circle cx="80" cy="41" r="21" fill="#f7cf76" stroke="#6b3e16" stroke-width="2"/>
      <path d="M68 41c4-6 20-6 24 0" fill="none" stroke="#4f2c10" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    saidi_auc: `<svg viewBox="0 0 160 82" aria-hidden="true">
      <defs><linearGradient id="saidiGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#223a5e"/><stop offset="100%" stop-color="#4e79a7"/></linearGradient></defs>
      <rect width="160" height="82" fill="url(#saidiGrad)"/>
      <polygon points="80,18 48,34 80,48 112,34" fill="#f5d27a" stroke="#2c3e50" stroke-width="1.8"/>
      <rect x="64" y="42" width="32" height="16" rx="4" fill="#fff7e2"/>
    </svg>`,
    morgan_ahmed: `<svg viewBox="0 0 160 82" aria-hidden="true">
      <defs><linearGradient id="morganGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4a2545"/><stop offset="100%" stop-color="#b85d7a"/></linearGradient></defs>
      <rect width="160" height="82" fill="url(#morganGrad)"/>
      <polygon points="80,16 86,32 103,32 89,42 94,58 80,48 66,58 71,42 57,32 74,32" fill="#ffe08a"/>
    </svg>`,
    lilo_stitch: `<svg viewBox="0 0 160 82" aria-hidden="true">
      <defs><linearGradient id="liloGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4e6b"/><stop offset="100%" stop-color="#58a4b0"/></linearGradient></defs>
      <rect width="160" height="82" fill="url(#liloGrad)"/>
      <circle cx="80" cy="43" r="18" fill="#8ecae6" stroke="#1d3557" stroke-width="2"/>
      <ellipse cx="58" cy="36" rx="7" ry="13" fill="#8ecae6" stroke="#1d3557" stroke-width="1.8"/>
      <ellipse cx="102" cy="36" rx="7" ry="13" fill="#8ecae6" stroke="#1d3557" stroke-width="1.8"/>
    </svg>`,
    cat_in_hat: `<svg viewBox="0 0 160 82" aria-hidden="true">
      <defs><linearGradient id="catHatGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38294d"/><stop offset="100%" stop-color="#c94a5a"/></linearGradient></defs>
      <rect width="160" height="82" fill="url(#catHatGrad)"/>
      <rect x="64" y="16" width="32" height="38" rx="4" fill="#ffffff" stroke="#2d2236" stroke-width="2"/>
      <rect x="64" y="24" width="32" height="8" fill="#d94452"/>
      <rect x="64" y="39" width="32" height="8" fill="#d94452"/>
      <ellipse cx="80" cy="55" rx="28" ry="6" fill="#ffffff" stroke="#2d2236" stroke-width="2"/>
    </svg>`
  };

  const SCREEN_SVGS = {
    asal_eswed: `<svg viewBox="0 0 84 58" aria-hidden="true">
      <rect x="4" y="4" width="76" height="50" rx="8" fill="#3b2618" stroke="#f7cf76" stroke-width="2"/>
      <circle cx="42" cy="29" r="14" fill="#f7cf76"/>
    </svg>`,
    saidi_auc: `<svg viewBox="0 0 84 58" aria-hidden="true">
      <rect x="4" y="4" width="76" height="50" rx="8" fill="#223a5e" stroke="#9ecae6" stroke-width="2"/>
      <polygon points="42,14 22,25 42,35 62,25" fill="#f5d27a"/>
    </svg>`,
    morgan_ahmed: `<svg viewBox="0 0 84 58" aria-hidden="true">
      <rect x="4" y="4" width="76" height="50" rx="8" fill="#4a2545" stroke="#f0c6d7" stroke-width="2"/>
      <polygon points="42,12 46,24 58,24 48,31 52,43 42,36 32,43 36,31 26,24 38,24" fill="#ffe08a"/>
    </svg>`,
    lilo_stitch: `<svg viewBox="0 0 84 58" aria-hidden="true">
      <rect x="4" y="4" width="76" height="50" rx="8" fill="#1d4e6b" stroke="#8ecae6" stroke-width="2"/>
      <circle cx="42" cy="30" r="13" fill="#8ecae6"/>
    </svg>`,
    cat_in_hat: `<svg viewBox="0 0 84 58" aria-hidden="true">
      <rect x="4" y="4" width="76" height="50" rx="8" fill="#38294d" stroke="#f49bb4" stroke-width="2"/>
      <rect x="33" y="13" width="18" height="26" rx="2" fill="#ffffff"/>
      <rect x="33" y="21" width="18" height="6" fill="#d94452"/>
    </svg>`
  };

  const FALLBACK_CINEMA_DATA = {
    movies: [
      {
        id: "asal_eswed",
        name: "عسل أسود",
        type: "فيلم مصري",
        isEgyptian: true,
        description: "فيلم مصري كوميدي اجتماعي."
      },
      {
        id: "saidi_auc",
        name: "صعيدي في الجامعة الأمريكية",
        type: "فيلم مصري",
        isEgyptian: true,
        description: "فيلم مصري كوميدي كلاسيكي."
      },
      {
        id: "morgan_ahmed",
        name: "مرجان أحمد مرجان",
        type: "فيلم مصري",
        isEgyptian: true,
        description: "فيلم مصري كوميدي."
      },
      {
        id: "lilo_stitch",
        name: "Lilo & Stitch",
        type: "فيلم عائلي / أنيميشن",
        isEgyptian: false,
        description: "مغامرة لطيفة ومليئة بالدفء."
      },
      {
        id: "cat_in_hat",
        name: "The Cat in the Hat",
        type: "فيلم عائلي / كوميدي",
        isEgyptian: false,
        description: "أجواء مرحة ومواقف خيالية."
      }
    ],
    egyptianDialogue: [
      { speaker: "ناجي", text: "ياخي أكره مصر حرام عليك" },
      { speaker: "نور", text: "يالولي عشاني 😔" },
      { speaker: "ناجي", text: "يحرق أبو مصر واليمن تدللي ياقمر" }
    ],
    nonEgyptianDialogue: [
      { speaker: "ناجي", text: "الحمدلله، خفت تختاري المصري وتذوبني عيونك وأوافق" }
    ]
  };

  function getCinemaConfig() {
    const dlg = (window.NOORY_DIALOGUES && window.NOORY_DIALOGUES.cinema) || FALLBACK_CINEMA_DATA;
    const rawMovies = Array.isArray(dlg.movies) && dlg.movies.length
      ? dlg.movies
      : FALLBACK_CINEMA_DATA.movies;

    const movies = rawMovies.map(m => ({
      ...m,
      posterSvg: POSTER_SVGS[m.id] || POSTER_SVGS.lilo_stitch,
      screenSvg: SCREEN_SVGS[m.id] || SCREEN_SVGS.lilo_stitch
    }));

    const defaultIntro = [
      {
        speaker: "ناجي",
        text: "وصلنا السينما يا ملكتي، اختاري الفيلم اللي تبغيه، بس لا تورطيني في فيلم مصري 😂"
      },
      {
        speaker: "ناجي",
        text: "جهزي الفشار، اليوم السينما كلها لنا."
      }
    ];

    return {
      introLines: Array.isArray(dlg.introLines) && dlg.introLines.length
        ? dlg.introLines
        : defaultIntro,
      movies,
      egyptianDialogue: Array.isArray(dlg.egyptianDialogue) && dlg.egyptianDialogue.length
        ? dlg.egyptianDialogue
        : FALLBACK_CINEMA_DATA.egyptianDialogue,
      nonEgyptianDialogue: Array.isArray(dlg.nonEgyptianDialogue) && dlg.nonEgyptianDialogue.length
        ? dlg.nonEgyptianDialogue
        : FALLBACK_CINEMA_DATA.nonEgyptianDialogue
    };
  }

  window.NOORY_SPECIAL_SCENES.cinema = function (context) {
    const { container, selections, saveGame, goToScene } = context;
    const cfg = getCinemaConfig();
    const movies = cfg.movies;

    const saved = selections.cinema || {
      movie: "",
      seats: "middle",
      snacks: [],
      moment: "",
      lightsDimmed: true
    };

    let movie = movies.some(m => m.id === saved.movie) ? saved.movie : "";
    let seats = saved.seats || "middle";
    let snacks = Array.isArray(saved.snacks) ? [...saved.snacks] : [];
    let moment = saved.moment || "";
    let lightsDimmed = saved.lightsDimmed !== undefined ? Boolean(saved.lightsDimmed) : true;
    let theaterOpen = false;

    const seatOptions = [
      { id: "front", name: "الصف الأمامي" },
      { id: "middle", name: "منتصف القاعة" },
      { id: "back", name: "الصف الخلفي" }
    ];

    const snacksList = [
      {
        id: "popcorn",
        name: "فشار",
        svg: `<svg viewBox="0 0 34 34" aria-hidden="true"><polygon points="9,15 25,15 22,30 12,30" fill="#e65c73"/><circle cx="13" cy="11" r="4.5" fill="#fff7d6"/><circle cx="21" cy="11" r="4.5" fill="#fff7d6"/><circle cx="17" cy="8" r="4.5" fill="#ffe699"/></svg>`
      },
      {
        id: "nachos",
        name: "ناتشوز",
        svg: `<svg viewBox="0 0 34 34" aria-hidden="true"><polygon points="17,7 7,26 27,26" fill="#f2b84b" stroke="#9e6418" stroke-width="1.8"/><circle cx="17" cy="21" r="2.2" fill="#d94e4e"/></svg>`
      },
      {
        id: "cola",
        name: "مشروب",
        svg: `<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="11" y="10" width="12" height="19" rx="3" fill="#8f3d4c" stroke="#521d27" stroke-width="1.6"/><line x1="18" y1="10" x2="22" y2="5" stroke="#d99aaf" stroke-width="2" stroke-linecap="round"/></svg>`
      },
      {
        id: "chocolate",
        name: "شوكولاتة",
        svg: `<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="8" y="8" width="18" height="20" rx="4" fill="#6d3822" stroke="#3f1c0e" stroke-width="1.6"/><line x1="17" y1="8" x2="17" y2="28" stroke="#9e5a3e" stroke-width="1.4"/></svg>`
      },
      {
        id: "candy",
        name: "حلوى",
        svg: `<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="6.5" fill="#f28ca8" stroke="#8f3f57" stroke-width="1.6"/><polygon points="5,13 11,17 5,21" fill="#f7bfd0"/><polygon points="29,13 23,17 29,21" fill="#f7bfd0"/></svg>`
      }
    ];

    const moments = [
      { id: "laugh", text: "نضحك مع بعض طول الفيلم" },
      { id: "quiet", text: "نركز في الفيلم ونعيش الأجواء" },
      { id: "romantic", text: "نخليها جلسة رومانسية هادئة" }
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
        "cinema";

      const rawNoor =
        d.noor ||
        d.noorOutfit ||
        d.female ||
        d.outfitNoor ||
        d.noorStyle ||
        cs.noorOutfit ||
        mgr.noorOutfit ||
        "cinema";

      return {
        naji: normalizeOutfit("naji", rawNaji, "cinema"),
        noor: normalizeOutfit("noor", rawNoor, "cinema")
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

    function getActiveMovieDialogue(selectedMovieObj) {
      if (!selectedMovieObj) return [];
      return selectedMovieObj.isEgyptian ? cfg.egyptianDialogue : cfg.nonEgyptianDialogue;
    }

    function renderMovieDialogueCard(selectedMovieObj, darkTheme) {
      const lines = getActiveMovieDialogue(selectedMovieObj);
      if (!lines.length) return "";
      return `
        <div class="cinema-branch-dialogue ${darkTheme ? "cinema-branch-dark" : ""}">
          ${lines.map(item => `
            <div class="cinema-branch-line ${item.speaker === "نور" ? "is-noor-line" : "is-naji-line"}">
              <span class="cinema-branch-speaker">${item.speaker}</span>
              <p>«${item.text}»</p>
            </div>
          `).join("")}
        </div>
      `;
    }

    function persist() {
      const selectedMovieObj = movies.find(m => m.id === movie) || null;
      selections.cinema = {
        ...saved,
        movie,
        movieTitle: selectedMovieObj ? selectedMovieObj.name : "",
        isEgyptian: selectedMovieObj ? Boolean(selectedMovieObj.isEgyptian) : false,
        seats,
        snacks: [...snacks],
        moment,
        lightsDimmed
      };
      saveGame();
    }

    function render() {
      const outfits = resolveSavedOutfits();
      const najiSrc = getCharacterSrc("naji", outfits.naji);
      const noorSrc = getCharacterSrc("noor", outfits.noor);
      const selectedMovieObj = movies.find(m => m.id === movie) || null;
      const selectedSeatObj = seatOptions.find(s => s.id === seats) || seatOptions[1];
      const selectedMomentObj = moments.find(m => m.id === moment) || null;
      const selectedSnackNames = snacks
        .map(id => {
          const found = snacksList.find(s => s.id === id);
          return found ? found.name : id;
        });

      const egyptianMovies = movies.filter(m => m.isEgyptian);
      const otherMovies = movies.filter(m => !m.isEgyptian);

      function renderMovieCards(list) {
        return list.map(item => `
          <button
            type="button"
            class="movie-card ${movie === item.id ? "cinema-is-chosen" : ""}"
            data-movie="${item.id}">
            <div class="cinema-poster-frame">${item.posterSvg}</div>
            <strong>${item.name}</strong>
            <span class="movie-type">${item.type}</span>
            <small>${item.description}</small>
            <span class="movie-select">
              ${movie === item.id ? "✓ تم الاختيار" : "اختيار الفيلم"}
            </span>
          </button>
        `).join("");
      }

      container.innerHTML = `
        <div class="cinema-scene">

          <div class="cinema-hero">
            <span class="cinema-small-label">NOORY CINEMA EXPERIENCE</span>
            <h2>ليلتنا السينمائية</h2>
            <p>فيلم جميل، فشار، وأحلى شخص بجانبي</p>
          </div>

          <div class="cinema-branch-dialogue" style="margin-top:0;margin-bottom:18px;">
            ${cfg.introLines.map(item => `
              <div class="cinema-branch-line is-naji-line">
                <span class="cinema-branch-speaker">${item.speaker}</span>
                <p>«${item.text}»</p>
              </div>
            `).join("")}
          </div>

          <section class="cinema-section">
            <div class="cinema-heading">
              <span>01</span>
              <div>
                <h3>اختاروا الفيلم</h3>
                <p>الأفلام المصرية أو الأفلام الأخرى</p>
              </div>
            </div>

            <div class="cinema-group-label">الأفلام المصرية</div>
            <div class="movie-grid" style="margin-bottom:14px;">
              ${renderMovieCards(egyptianMovies)}
            </div>

            <div class="cinema-group-label">الأفلام الأخرى</div>
            <div class="movie-grid">
              ${renderMovieCards(otherMovies)}
            </div>

            ${selectedMovieObj ? renderMovieDialogueCard(selectedMovieObj, false) : ""}
          </section>

          <section class="cinema-section">
            <div class="cinema-heading">
              <span>02</span>
              <div>
                <h3>اختيار المقاعد</h3>
                <p>ناجي ونور يجلسان جنب بعضهما في القاعة</p>
              </div>
            </div>

            <div class="screen-preview">
              <div class="screen-light">
                <span class="cinema-screen-title">
                  ${selectedMovieObj ? selectedMovieObj.name : "شاشة السينما"}
                </span>
                <span class="cinema-screen-sub">
                  ${selectedMovieObj ? `نوع العرض: ${selectedMovieObj.type}` : "اختاروا فيلمًا لعرضه على الشاشة"}
                </span>
              </div>

              <div class="cinema-hall-stage">
                <img src="${najiSrc}" alt="ناجي" class="cinema-seated-char">
                <img src="${noorSrc}" alt="نور" class="cinema-seated-char">
              </div>

              <div class="cinema-seat-legend">
                <span><i class="cinema-legend-dot available"></i>مقاعد متاحة</span>
                <span><i class="cinema-legend-dot cinema-dot-selected"></i>المقعد المختار: ${selectedSeatObj.name}</span>
              </div>

              <div class="seat-rows">
                ${seatOptions.map(item => `
                  <button
                    type="button"
                    class="seat-option ${seats === item.id ? "cinema-is-chosen" : ""}"
                    data-seat="${item.id}">
                    <span>${item.name}</span>
                    <span>${seats === item.id ? "✓ مختار" : "اختيار"}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </section>

          <section class="cinema-section">
            <div class="cinema-heading">
              <span>03</span>
              <div>
                <h3>طلبية السينما</h3>
                <p>ما ينفع فيلم بدون سناكات!</p>
              </div>
            </div>

            <div class="snack-grid">
              ${snacksList.map(item => `
                <button
                  type="button"
                  class="snack-card ${snacks.includes(item.id) ? "cinema-is-chosen" : ""}"
                  data-snack="${item.id}">
                  ${item.svg}
                  <strong>${item.name}</strong>
                  <small>
                    ${snacks.includes(item.id) ? "✓ أُضيف" : "+ أضف"}
                  </small>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="cinema-section cinema-moment">
            <div class="cinema-heading">
              <span>04</span>
              <div>
                <h3>أجواء جلستنا</h3>
                <p>كيف تحبوا تكون لحظتنا؟</p>
              </div>
            </div>

            <div class="moment-options">
              ${moments.map(item => `
                <button
                  type="button"
                  class="moment-option ${moment === item.id ? "cinema-is-chosen" : ""}"
                  data-moment="${item.id}">
                  ${item.text}
                  ${moment === item.id ? " ✓" : ""}
                </button>
              `).join("")}
            </div>
          </section>

          <div class="cinema-summary">
            <h3>ملخص الاختيارات قبل بدء الفيلم</h3>

            <div class="cinema-summary-list">
              <div><strong>الفيلم:</strong> ${selectedMovieObj ? `${selectedMovieObj.name} (${selectedMovieObj.type})` : "لم يُحدّد بعد"}</div>
              <div><strong>المقاعد:</strong> ${selectedSeatObj.name}</div>
              <div><strong>السناكات:</strong> ${selectedSnackNames.length ? selectedSnackNames.join("، ") : "بدون سناكات"}</div>
              <div><strong>الأجواء:</strong> ${selectedMomentObj ? selectedMomentObj.text : "لم تُحدّد بعد"}</div>
            </div>

            <button type="button" id="startMovie" class="cinema-start">
              دخول القاعة وبدء الفيلم
            </button>

            <p class="cinema-feedback" id="cinemaFeedback" aria-live="polite"></p>
          </div>

          <div id="movieExperience" class="movie-experience" ${theaterOpen ? "" : "hidden"}></div>

        </div>
      `;

      bindEvents();
      syncMainCharacterStage();

      if (theaterOpen && selectedMovieObj) {
        renderTheaterContent(selectedMovieObj, najiSrc, noorSrc, false);
      }
    }

    function renderTheaterContent(selectedMovieObj, najiSrc, noorSrc, shouldScroll) {
      const experience = container.querySelector("#movieExperience");
      if (!experience || !selectedMovieObj) return;

      experience.hidden = false;
      experience.innerHTML = `
        <div class="movie-theater ${lightsDimmed ? "lights-dimmed" : ""}" id="cinemaTheaterBox">
          <div class="cinema-lights-bar">
            <span>${lightsDimmed ? "الإضاءة خافتة — وضع المشاهدة" : "إضاءة القاعة متوسطة"}</span>
            <button type="button" id="toggleCinemaLights" class="cinema-dim-btn">
              ${lightsDimmed ? "تعديل الإضاءة" : "إطفاء الإضاءة تدريجيًا"}
            </button>
          </div>

          <div class="theater-screen">
            <div class="cinema-screen-art">${selectedMovieObj.screenSvg}</div>
            <h2>${selectedMovieObj.name}</h2>
            <p>${selectedMovieObj.type}</p>
          </div>

          <div class="cinema-viewing-stage">
            <img src="${najiSrc}" alt="ناجي" class="cinema-viewing-char naji">
            <img src="${noorSrc}" alt="نور" class="cinema-viewing-char cinema-noor">
          </div>

          <div class="theater-message">
            ${renderMovieDialogueCard(selectedMovieObj, true)}
          </div>

          <button type="button" id="leaveCinema" class="cinema-start">
            انتهى الفيلم، نكمل ليلتنا
          </button>
        </div>
      `;

      if (shouldScroll) {
        experience.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }

      const dimBtn = experience.querySelector("#toggleCinemaLights");
      if (dimBtn) {
        dimBtn.addEventListener("click", () => {
          lightsDimmed = !lightsDimmed;
          persist();
          renderTheaterContent(selectedMovieObj, najiSrc, noorSrc, false);
        });
      }

      const leaveBtn = experience.querySelector("#leaveCinema");
      if (leaveBtn) {
        leaveBtn.addEventListener("click", () => {
          persist();
          goToScene("restaurantJoke");
        });
      }
    }

    function bindEvents() {
      container.querySelectorAll("[data-movie]").forEach(button => {
        button.addEventListener("click", () => {
          movie = button.dataset.movie;
          persist();
          render();
        });
      });

      container.querySelectorAll("[data-seat]").forEach(button => {
        button.addEventListener("click", () => {
          seats = button.dataset.seat;
          persist();
          render();
        });
      });

      container.querySelectorAll("[data-snack]").forEach(button => {
        button.addEventListener("click", () => {
          const id = button.dataset.snack;

          snacks = snacks.includes(id)
            ? snacks.filter(item => item !== id)
            : [...snacks, id];

          persist();
          render();
        });
      });

      container.querySelectorAll("[data-moment]").forEach(button => {
        button.addEventListener("click", () => {
          moment = button.dataset.moment;
          persist();
          render();
        });
      });

      const startBtn = container.querySelector("#startMovie");
      if (startBtn) {
        startBtn.addEventListener("click", () => {
          const fb = container.querySelector("#cinemaFeedback");
          if (!movie) {
            if (fb) fb.textContent = "اختاروا الفيلم أولًا قبل بدء المشاهدة.";
            return;
          }

          if (!moment) {
            if (fb) fb.textContent = "اختاروا أجواء جلستكم أولًا قبل بدء المشاهدة.";
            return;
          }

          theaterOpen = true;
          lightsDimmed = true;
          persist();

          const outfits = resolveSavedOutfits();
          const najiSrc = getCharacterSrc("naji", outfits.naji);
          const noorSrc = getCharacterSrc("noor", outfits.noor);
          const selectedMovieObj = movies.find(m => m.id === movie);
          renderTheaterContent(selectedMovieObj, najiSrc, noorSrc, true);
        });
      }
    }

    render();
  };
})();
