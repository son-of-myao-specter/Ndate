/* =========================================
   NOORY — DIGITAL MEMORY MAGAZINE
   NOORY — A Little World Made Just for You.
   «يوم مع ملكتي ❤️» (11 صفحة)
========================================= */

(function () {
  "use strict";

  window.NOORY_SPECIAL_SCENES = window.NOORY_SPECIAL_SCENES || {};

  const OUTFIT_LABELS = {
    naji: {
      default: "الإطلالة الأساسية",
      casual: "إطلالة الخروج",
      formal: "إطلالة رسمية",
      cinema: "إطلالة السينما",
      dinner: "إطلالة العشاء"
    },
    noor: {
      default: "الإطلالة الأساسية",
      casual: "إطلالة الخروج",
      elegant: "إطلالة أنيقة",
      cinema: "إطلالة السينما",
      dinner: "إطلالة العشاء"
    }
  };

  const WAFFLE_NAMES = {
    classic_waffle: "وافل كلاسيكي",
    belgian_chocolate_waffle: "وافل شوكولاتة بلجيكية",
    strawberry_waffle: "وافل بالفراولة",
    snow_cream_classic: "كريم ثلجي فانيلا وتوت",
    snow_cream_caramel: "كريم ثلجي كراميل وبندق",
    combo_waffle_snow: "ثنائي الوافل والكريم الثلجي"
  };

  const TOPPING_NAMES = {
    chocolate_sauce: "صوص شوكولاتة",
    caramel_drizzle: "رشة كراميل",
    fresh_berries: "توت وفراولة",
    whipped_cream: "كريمة مخفوقة",
    crushed_nuts: "مكسرات محمصة",
    sprinkles: "حبيبات ملونة"
  };

  const OHWOW_NAMES = {
    plush_bunny: "دمية أرنب لطيفة",
    mini_notebook: "دفتر ملاحظات مزخرف",
    cute_mug: "كوب سيراميك برسومات",
    pastel_pens: "أقلام ملونة ناعمة",
    keychain_charm: "ميدالية مفاتيح مميزة",
    sticker_pack: "مجموعة ملصقات لطيفة",
    scented_candle: "شمعة معطرة صغيرة",
    hair_clips_set: "مشابك شعر أنيقة",
    mini_bag: "حقيبة صغيرة عصرية",
    surprise_box: "صندوق مفاجآت صغير"
  };

  const GEANT_NAMES = {
    chips: "شيبس",
    chocolate: "شوكولاتة",
    cookies: "بسكويت",
    juice: "عصير",
    water: "ماء",
    milk: "حليب",
    strawberry: "فراولة",
    grapes: "عنب",
    apples: "تفاح",
    flowers: "ورود صغيرة",
    tissues: "مناديل",
    candy: "حلوى"
  };

  const GEANT_SECTIONS = {
    snacks: "السناكات",
    drinks: "المشروبات",
    fruits: "الفواكه",
    extras: "أشياء إضافية"
  };

  const CINEMA_MOVIES = {
    asal_eswed: { name: "عسل أسود", isEgyptian: true },
    saidi_auc: { name: "صعيدي في الجامعة الأمريكية", isEgyptian: true },
    morgan_ahmed: { name: "مرجان أحمد مرجان", isEgyptian: true },
    lilo_stitch: { name: "Lilo & Stitch", isEgyptian: false },
    cat_in_hat: { name: "The Cat in the Hat", isEgyptian: false }
  };

  const CINEMA_SEATS = {
    front: "الصف الأمامي",
    middle: "منتصف القاعة",
    back: "الصف الخلفي"
  };

  const CINEMA_SNACKS = {
    popcorn: "فشار",
    nachos: "ناتشوز",
    cola: "مشروب",
    chocolate: "شوكولاتة",
    candy: "حلوى"
  };

  const DINNER_MAINS = {
    steak: "ستيك",
    pasta: "باستا",
    chicken: "دجاج مشوي",
    pizza: "بيتزا",
    seafood: "مأكولات بحرية",
    burger: "برجر"
  };

  const DINNER_DESSERTS = {
    cake: "كيك الشوكولاتة",
    icecream: "آيس كريم",
    cheesecake: "تشيز كيك",
    pancake: "بان كيك",
    strawberry: "فراولة بالكريمة"
  };

  const DINNER_ATMOSPHERES = {
    romantic: "أجواء رومانسية وهادئة",
    luxury: "جلسة فخمة وراقية",
    cozy: "جلسة دافئة وبسيطة"
  };

  const FLOWER_NAMES = {
    rose: "الورد الجوري",
    tulip: "التوليب",
    sunflower: "عباد الشمس",
    lily: "الزنبق",
    daisy: "الأقحوان",
    baby: "بيبي روز"
  };

  const COLOR_NAMES = {
    pink: "وردي",
    red: "أحمر",
    white: "أبيض",
    purple: "بنفسجي",
    yellow: "أصفر"
  };

  const WRAPPING_NAMES = {
    cream: "كريمي أنيق",
    pink: "وردي ناعم",
    brown: "ورق كرافت",
    black: "أسود فاخر"
  };

  const RIBBON_NAMES = {
    gold: "ذهبية",
    pink: "وردية",
    white: "بيضاء"
  };

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function getAssetPath(file) {
    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.getPath === "function") {
      return window.NOORY_CHARACTER_MANAGER.getPath(file);
    }
    return "assets/characters/" + file;
  }

  function normalizeOutfit(character, rawValue, fallback) {
    if (!rawValue) return fallback;
    const key = String(rawValue).trim().toLowerCase();
    if (window.NOORY_CHARACTER_MANAGER && typeof window.NOORY_CHARACTER_MANAGER.normalizeOutfit === "function") {
      const norm = window.NOORY_CHARACTER_MANAGER.normalizeOutfit(character, key);
      if (norm) return norm;
    }
    if (character === "noor" && key === "formal") return "elegant";
    return OUTFIT_LABELS[character] && OUTFIT_LABELS[character][key] ? key : fallback;
  }

  function readAllState(context) {
    let loadedState = null;
    try {
      if (window.NOORY_STATE && typeof window.NOORY_STATE.load === "function") {
        loadedState = window.NOORY_STATE.load();
      }
    } catch (e) {}

    const baseState = (loadedState && typeof loadedState === "object")
      ? loadedState
      : ((context && context.state) || {});

    const s = {
      ...(baseState.selections || {}),
      ...((context && context.selections) || {})
    };

    const answers = {
      ...(baseState.answers || {}),
      ...((context && context.answers) || {})
    };

    return {
      lastUpdated: baseState.lastUpdated || "",
      selections: s,
      answers
    };
  }

  function formatArabicDate(isoOrDate) {
    if (!isoOrDate) return "";
    const dt = new Date(isoOrDate);
    if (Number.isNaN(dt.getTime())) return String(isoOrDate);
    try {
      return new Intl.DateTimeFormat("ar", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }).format(dt);
    } catch (e) {
      return dt.toISOString().slice(0, 10);
    }
  }

  function formatGuestWaffleOrder(orderObj, fallbackItem, fallbackToppings) {
    const ord = (orderObj && typeof orderObj === "object")
      ? orderObj
      : { itemId: fallbackItem || "", toppings: Array.isArray(fallbackToppings) ? fallbackToppings : [] };

    if (!ord.itemId) return "لم يتم اختيار صنف بعد.";
    const itemName = WAFFLE_NAMES[ord.itemId] || ord.itemId;
    const tops = Array.isArray(ord.toppings) && ord.toppings.length
      ? ord.toppings.map(t => TOPPING_NAMES[t] || t).join("، ")
      : "بدون إضافات";
    return `${itemName} — الإضافات: ${tops}`;
  }

  function buildElevenPages(context) {
    const all = readAllState(context);
    const s = all.selections;
    const ans = all.answers;
    const dlg = window.NOORY_DIALOGUES || {};

    const opening = s.opening || {};
    const contract = s.contract || {};
    const dressup = s.dressup || {};
    const cs = s.characterSettings || {};
    const cisterns = s.adenCisterns || {};
    const waffles = s.waffles || {};
    const ohwow = s.ohwow || {};
    const market = s.supermarket || {};
    const cinema = s.cinema || {};
    const dinner = s.luxuryRestaurant || {};
    const flowers = s.flowers || {};
    const farewell = s.farewell || {};

    const rawNaji = dressup.naji || dressup.najiOutfit || dressup.male || cs.najiOutfit || "casual";
    const rawNoor = dressup.noor || dressup.noorOutfit || dressup.female || cs.noorOutfit || "casual";
    const najiOutfitKey = normalizeOutfit("naji", rawNaji, "casual");
    const noorOutfitKey = normalizeOutfit("noor", rawNoor, "casual");

    const najiOutfitSrc = getAssetPath(`naji-${najiOutfitKey}.webp`);
    const noorOutfitSrc = getAssetPath(`noor-${noorOutfitKey}.webp`);
    const walkingSrc = getAssetPath("couple-walking.webp");
    const huggingSrc = getAssetPath("couple-hugging.webp");
    const kissingSrc = getAssetPath("couple-kissing.webp");
    const selfieSrc = getAssetPath("couple-selfie.webp");

    const savedDateRaw =
      contract.signedAt ||
      dressup.updatedAt ||
      cisterns.updatedAt ||
      waffles.updatedAt ||
      ohwow.updatedAt ||
      all.lastUpdated ||
      "";
    const formattedDate = formatArabicDate(savedDateRaw);

    const approvedContractText =
      contract.contractText ||
      (dlg.contract && dlg.contract.contractText) ||
      "اتقدم للملكه أجمل واحلى دكتوره عرفتها الدنيا ، بأني أكون سند ووفي لها طول مااحياني الله";
    const queenName = contract.name || ans.contract_contractName || "لم يُدخل الاسم";
    const dedicationText = contract.message || contract.dedication || ans.contract_contractMessage || "لم يُكتب إهداء";
    const signatureData = contract.signature || "";

    // OHWOW summary
    const ohwowEntries = [];
    if (ohwow.quantities && typeof ohwow.quantities === "object") {
      Object.entries(ohwow.quantities).forEach(([id, qty]) => {
        if (Number(qty) > 0) ohwowEntries.push(`${OHWOW_NAMES[id] || id} × ${qty}`);
      });
    } else if (Array.isArray(ohwow.items)) {
      ohwow.items.forEach(it => {
        if (typeof it === "string") ohwowEntries.push(OHWOW_NAMES[it] || it);
        else if (it && it.id) ohwowEntries.push(`${OHWOW_NAMES[it.id] || it.name || it.id} × ${it.quantity || 1}`);
      });
    }
    const giftForNoorText = ohwow.giftForNoor ? (OHWOW_NAMES[ohwow.giftForNoor] || ohwow.giftForNoor) : "لم تُحدّد هدية لنور";
    const giftForNajiText = ohwow.giftForNaji ? (OHWOW_NAMES[ohwow.giftForNaji] || ohwow.giftForNaji) : "لم تُحدّد هدية لناجي";

    // Geant summary
    const geantEntries = [];
    if (market.quantities && typeof market.quantities === "object") {
      Object.entries(market.quantities).forEach(([id, qty]) => {
        if (Number(qty) > 0) geantEntries.push(`${GEANT_NAMES[id] || id} × ${qty}`);
      });
    } else if (Array.isArray(market.items)) {
      market.items.forEach(id => geantEntries.push(GEANT_NAMES[id] || id));
    }

    // Cinema summary + branch dialogue
    const movieMeta = cinema.movie ? CINEMA_MOVIES[cinema.movie] : null;
    const movieText = movieMeta
      ? `${movieMeta.name} (${movieMeta.isEgyptian ? "فيلم مصري" : "فيلم غير مصري"})`
      : (cinema.movieTitle || "لم يُختر فيلم");
    const isEgyptianMovie = movieMeta ? movieMeta.isEgyptian : Boolean(cinema.isEgyptian);
    const cinemaDialogueSnippet = cinema.movie
      ? (isEgyptianMovie
          ? "ناجي: «ياخي أكره مصر حرام عليك» — نور: «يالولي عشاني 😔» — ناجي: «يحرق أبو مصر واليمن تدللي ياقمر»"
          : "ناجي: «الحمدلله، خفت تختاري المصري وتذوبني عيونك وأوافق»")
      : "لم يُختر فيلم بعد.";
    const seatText = cinema.seats ? (CINEMA_SEATS[cinema.seats] || cinema.seats) : "لم يُحدّد مقعد";
    const cinemaSnacksText = Array.isArray(cinema.snacks) && cinema.snacks.length
      ? cinema.snacks.map(id => CINEMA_SNACKS[id] || id).join("، ")
      : "لم تُختر وجبات للسينما";

    // Restaurant summary
    const mainNajiText = dinner.mainNaji ? (DINNER_MAINS[dinner.mainNaji] || dinner.mainNaji) : "لم يُختر طبق رئيسي لناجي";
    const mainNoorText = dinner.mainNoor ? (DINNER_MAINS[dinner.mainNoor] || dinner.mainNoor) : "لم يُختر طبق رئيسي لنور";
    const dessertNajiText = dinner.dessertNaji ? (DINNER_DESSERTS[dinner.dessertNaji] || dinner.dessertNaji) : "لم تُختر حلوى لناجي";
    const dessertNoorText = dinner.dessertNoor ? (DINNER_DESSERTS[dinner.dessertNoor] || dinner.dessertNoor) : "لم تُختر حلوى لنور";

    // Flowers summary
    const flowerCounts = (flowers.flowers && typeof flowers.flowers === "object") ? flowers.flowers : {};
    const pickedFlowersList = Object.entries(flowerCounts)
      .filter(([, cnt]) => Number(cnt) > 0)
      .map(([id, cnt]) => `${FLOWER_NAMES[id] || id} (${cnt})`);
    const pickedColorsList = Array.isArray(flowers.colors) && flowers.colors.length
      ? flowers.colors.map(c => COLOR_NAMES[c] || c).join("، ")
      : "لم تُحدّد ألوان";
    const wrappingText = flowers.wrapping ? (WRAPPING_NAMES[flowers.wrapping] || flowers.wrapping) : "لم يُحدّد تغليف";
    const ribbonText = flowers.ribbon ? (RIBBON_NAMES[flowers.ribbon] || flowers.ribbon) : "لم يُحدّد شريط";
    const cardMessageText = (flowers.cardMessage && flowers.cardMessage.trim())
      ? flowers.cardMessage.trim()
      : "لم تُكتب رسالة على البطاقة.";

    // Farewell summary
    const farewellDoneList = [];
    if (farewell.selfie) farewellDoneList.push("السيلفي");
    if (farewell.hug) farewellDoneList.push("العناق");
    if (farewell.kiss) farewellDoneList.push("القبلة");

    const finalClosingQuote =
      farewell.finalClosingText ||
      (dlg.farewell && dlg.farewell.finalClosingText) ||
      "اتمنى استمتعتي وعقبال يكون واقعي";

    return [
      {
        num: "01 / 11",
        section: "COVER",
        kicker: "الغلاف",
        title: "NOORY — يوم مع ملكتي ❤️",
        html: `
          <div class="mag-cover-box">
            <img src="${walkingSrc}" alt="ناجي ونور" class="mag-cover-couple-img">
            <div class="mag-cover-title">NOORY</div>
            <div class="mag-cover-motto">A Little World Made Just for You.</div>
            <div class="mag-cover-sub">«يوم مع ملكتي ❤️»</div>
            ${formattedDate ? `<span class="mag-cover-date">تاريخ اليوم: ${escapeHTML(formattedDate)}</span>` : ""}
          </div>
          <p>توثيق كامل ليومنا بين ناجي ونور في 11 صفحة.</p>
        `
      },
      {
        num: "02 / 11",
        section: "THE BEGINNING",
        kicker: "بداية الرحلة",
        title: "طلب الديت",
        html: `
          <div class="mag-quote-banner">«ممكن اخذك على ديت يا ملكتي؟»</div>
          <div class="mag-info-card">
            <div><strong>اختيار نور:</strong> ${
              opening.choice === "yes"
                ? "«ايوه» — رد ناجي: «يامجنونه لا لازم ورقه»"
                : (opening.choice === "paper" ? "«لما تجيب الورقه»" : "تم بدء الرحلة نحو توقيع الورقة.")
            }</div>
          </div>
        `
      },
      {
        num: "03 / 11",
        section: "SYMBOLIC CONTRACT",
        kicker: "العقد الرمزي",
        title: "عقد يومنا الجميل",
        html: `
          <div class="mag-quote-banner" style="font-size:13px;">«${escapeHTML(approvedContractText)}»</div>
          <div class="mag-info-card">
            <div><strong>الاسم:</strong> ${escapeHTML(queenName)}</div>
            <div><strong>الإهداء:</strong> ${escapeHTML(dedicationText)}</div>
            <div><strong>الختم:</strong> ختم العهد الرمزي (LOVE)</div>
            ${
              signatureData
                ? `<div><strong>توقيع موافقة الملكه نوري:</strong><img src="${signatureData}" alt="التوقيع" class="mag-sig-preview"></div>`
                : `<div><strong>التوقيع:</strong> لم يُسجّل توقيع بعد.</div>`
            }
          </div>
          <p class="mag-symbolic-note">
            هذا عقد رمزي ورومانسي داخل اللعبة، وليس عقدًا قانونيًا حقيقيًا.
          </p>
        `
      },
      {
        num: "04 / 11",
        section: "OUR OUTFITS",
        kicker: "الإطلالات",
        title: "ملابس الشخصيتين",
        html: `
          <div class="mag-chars-pair">
            <img src="${najiOutfitSrc}" alt="ناجي" class="mag-char-photo">
            <img src="${noorOutfitSrc}" alt="نور" class="mag-char-photo">
          </div>
          <div class="mag-info-card">
            <div><strong>إطلالة ناجي:</strong> ${escapeHTML(OUTFIT_LABELS.naji[najiOutfitKey] || najiOutfitKey)}</div>
            <div><strong>إطلالة نور:</strong> ${escapeHTML(OUTFIT_LABELS.noor[noorOutfitKey] || noorOutfitKey)}</div>
          </div>
        `
      },
      {
        num: "05 / 11",
        section: "ADEN CISTERNS",
        kicker: "صهاريج عدن",
        title: "جولتنا في صهاريج عدن",
        html: `
          <div class="mag-chars-pair">
            <img src="${najiOutfitSrc}" alt="ناجي في صهاريج عدن" class="mag-char-photo">
            <img src="${noorOutfitSrc}" alt="نور في صهاريج عدن" class="mag-char-photo">
          </div>
          <div class="mag-quote-banner" style="font-size:13px;">
            ناجي: «ماااششااءالله الديت بيكون بالمستشفى لاني بموت من جمالك ياملكه 😱»
          </div>
          <div class="mag-info-card">
            <div><strong>المكان:</strong> صهاريج عدن — كريتر</div>
            <div><strong>الوضعية المحفوظة:</strong> ${cisterns.posture === "standing" ? "وقوف للحوار" : "مشي معًا"}</div>
          </div>
        `
      },
      {
        num: "06 / 11",
        section: "WAFFLES & SNOW CREAM",
        kicker: "الحلى",
        title: "الوافل والسنو كريم",
        html: `
          <div class="mag-quote-banner" style="font-size:13px;">
            ناجي: «ايش رايك ناكل وافل؟ والحساب عليّ طبعًا ياكوين»
          </div>
          <div class="mag-info-card">
            <div><strong>طلب ناجي:</strong> ${escapeHTML(formatGuestWaffleOrder(waffles.najiOrder, waffles.najiItem, waffles.najiToppings))}</div>
            <div><strong>طلب نور:</strong> ${escapeHTML(formatGuestWaffleOrder(waffles.noorOrder, waffles.noorItem, waffles.noorToppings))}</div>
          </div>
          <p class="mag-symbolic-note">
            أما عبارة الحلى الخاصة «اطلبي حلا لك، أنا بحلي بعيونك» فموثّقة في موضعها الصحيح ضمن صفحة المطعم الفخم (صفحة 09).
          </p>
        `
      },
      {
        num: "07 / 11",
        section: "SHOPPING · OHWOW & GÉANT",
        kicker: "التسوق",
        title: "OHWOW وجيان — عدن مول",
        html: `
          <div class="mag-info-card">
            <div><strong>مشتريات OHWOW:</strong> ${ohwowEntries.length ? escapeHTML(ohwowEntries.join("، ")) : "لم تُضف منتجات من OHWOW"}</div>
            <div><strong>هدية لنور من ناجي:</strong> ${escapeHTML(giftForNoorText)}</div>
            <div><strong>هدية لناجي من نور:</strong> ${escapeHTML(giftForNajiText)}</div>
            <div><strong>إجمالي OHWOW:</strong> ${typeof ohwow.total === "number" ? `${ohwow.total} ر.س` : "غير محدد"}</div>
            <div><strong>مشتريات جيان (عدن مول):</strong> ${geantEntries.length ? escapeHTML(geantEntries.join("، ")) : "لم تُضف أغراض من جيان"}</div>
            <div><strong>القسم المفضل في جيان:</strong> ${market.favoriteSection ? escapeHTML(GEANT_SECTIONS[market.favoriteSection] || market.favoriteSection) : "لم يُحدّد قسم مفضل"}</div>
          </div>
        `
      },
      {
        num: "08 / 11",
        section: "CINEMA",
        kicker: "السينما",
        title: "الفيلم المختار والحوار",
        html: `
          <div class="mag-info-card">
            <div><strong>الفيلم المختار:</strong> ${escapeHTML(movieText)}</div>
            <div><strong>حوار الاختيار:</strong> ${escapeHTML(cinemaDialogueSnippet)}</div>
            <div><strong>المقاعد:</strong> ${escapeHTML(seatText)}</div>
            <div><strong>الوجبات والسناكات:</strong> ${escapeHTML(cinemaSnacksText)}</div>
          </div>
        `
      },
      {
        num: "09 / 11",
        section: "RESTAURANTS",
        kicker: "المطاعم",
        title: "مطعم السمك والعشاء الفخم",
        html: `
          <div class="mag-info-card">
            <div><strong>مطعم السمك:</strong> ناجي: «يا ملكة، أنا مااعرف اختار سمك ☺️» — نور: «بتصل بأبي، هو بيعرف يختار لنا سهل» — ناجي: «لااا آيش بيقول عليا؟» — «مشينا مشينا مطعم ثاني»</div>
            <div><strong>طبق ناجي الرئيسي:</strong> ${escapeHTML(mainNajiText)}</div>
            <div><strong>طبق نور الرئيسي:</strong> ${escapeHTML(mainNoorText)}</div>
            <div><strong>حلوى ناجي:</strong> ${escapeHTML(dessertNajiText)}</div>
            <div><strong>حلوى نور:</strong> ${escapeHTML(dessertNoorText)}</div>
            <div><strong>عبارة ناجي عند طلب الحلى لنور:</strong> «اطلبي حلا لك، أنا بحلي بعيونك»</div>
            <div><strong>أجواء الطاولة:</strong> ${dinner.atmosphere ? escapeHTML(DINNER_ATMOSPHERES[dinner.atmosphere] || dinner.atmosphere) : "لم تُحدّد أجواء الطاولة"}</div>
          </div>
        `
      },
      {
        num: "10 / 11",
        section: "FLOWERS",
        kicker: "الورود",
        title: "الباقة النهائية وبطاقة الإهداء",
        html: `
          <div class="mag-info-card">
            <div><strong>أنواع وعدد الورود:</strong> ${pickedFlowersList.length ? escapeHTML(pickedFlowersList.join("، ")) : "لم تُختر ورود بعد"}</div>
            <div><strong>ألوان الورود:</strong> ${escapeHTML(pickedColorsList)}</div>
            <div><strong>التغليف:</strong> ${escapeHTML(wrappingText)}</div>
            <div><strong>الشريط:</strong> ${escapeHTML(ribbonText)}</div>
            <div><strong>رسالة بطاقة الإهداء:</strong> «${escapeHTML(cardMessageText)}»</div>
          </div>
        `
      },
      {
        num: "11 / 11",
        section: "FINALE",
        kicker: "الختام",
        title: "السيلفي والعناق والقبلة والختام",
        html: `
          <img src="${farewell.selfie ? selfieSrc : (farewell.kiss ? kissingSrc : (farewell.hug ? huggingSrc : walkingSrc))}" alt="صورة الوداع والسيلفي" class="mag-selfie-img">
          <div class="mag-info-card">
            <div><strong>اللحظات المكتملة:</strong> ${farewellDoneList.length ? escapeHTML(farewellDoneList.join("، ")) : "لم تُستكمل لحظات الوداع بعد"}</div>
            <div><strong>تعليق الصورة:</strong> ${escapeHTML(farewell.caption || "لم يُكتب تعليق للصورة.")}</div>
          </div>
          <div class="mag-final-closing">«${escapeHTML(finalClosingQuote)}»</div>
        `
      }
    ];
  }

  function render(context) {
    const container = context.container;
    const pages = buildElevenPages(context);
    let currentPage = 0;

    container.innerHTML = `
      <section class="magazine-scene" dir="rtl">

        <header class="magazine-header">
          <span class="magazine-brand">NOORY · A Little World Made Just for You.</span>
          <h2>يوم مع ملكتي ❤️</h2>
          <p>مجلة ذكرياتنا الرقمية — 11 صفحة من تفاصيل اليوم.</p>
        </header>

        <div class="magazine-toolbar">
          <span id="magazinePageNumber">01 / 11</span>
          <button type="button" id="printMagazine" class="magazine-print-btn">
            حفظ PDF / طباعة المجلة (11 صفحة)
          </button>
        </div>

        <div class="magazine-book" id="magazineBook"></div>

        <div class="magazine-navigation">
          <button type="button" id="previousPage">السابق</button>
          <div class="magazine-dots" id="magazineDots"></div>
          <button type="button" id="nextPage">التالي</button>
        </div>

        <p class="magazine-hint">
          تنقّلي بين الصفحات الإحدى عشرة أو احفظي المجلة كاملة بصيغة PDF.
        </p>

      </section>
    `;

    const book = container.querySelector("#magazineBook");
    const pageNumber = container.querySelector("#magazinePageNumber");
    const dots = container.querySelector("#magazineDots");
    const previous = container.querySelector("#previousPage");
    const next = container.querySelector("#nextPage");

    function createPageHTML(page) {
      return `
        <article class="magazine-page">
          <div class="mag-page-top">
            <span>NOORY</span>
            <span>${escapeHTML(page.section)}</span>
          </div>

          <div class="mag-page-body">
            <span class="mag-page-kicker">${escapeHTML(page.kicker)}</span>
            <h3>${escapeHTML(page.title)}</h3>
            ${page.html}
          </div>

          <div class="mag-page-bottom">
            <span>A Little World Made Just for You.</span>
            <span><bdi dir="ltr">${escapeHTML(page.num)}</bdi></span>
          </div>
        </article>
      `;
    }

    function removePrintContainer() {
      const existingPrint = document.getElementById("magazinePrintContainer");
      if (existingPrint) {
        existingPrint.remove();
      }
      document.body.classList.remove("printing-magazine");
    }

    function buildPrintContainer() {
      removePrintContainer();
      const allPages = buildElevenPages(context);
      const printContainer = document.createElement("div");
      printContainer.id = "magazinePrintContainer";
      printContainer.className = "magazine-print-container";
      printContainer.setAttribute("dir", "rtl");
      printContainer.innerHTML = allPages.map(pg => createPageHTML(pg)).join("");

      document.body.appendChild(printContainer);
      document.body.classList.add("printing-magazine");
    }

    function renderPage() {
      const latestPages = buildElevenPages(context);
      const page = latestPages[currentPage] || latestPages[0];

      book.innerHTML = createPageHTML(page);
      pageNumber.innerHTML = `<bdi dir="ltr">${String(currentPage + 1).padStart(2, "0")} / ${String(latestPages.length).padStart(2, "0")}</bdi>`;

      previous.disabled = currentPage === 0;
      next.disabled = currentPage === latestPages.length - 1;

      dots.querySelectorAll("button").forEach((dot, idx) => {
        dot.classList.toggle("mag-dot-active", idx === currentPage);
      });
    }

    pages.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `الصفحة ${index + 1}`);
      dot.addEventListener("click", () => {
        currentPage = index;
        renderPage();
        if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
          window.NOORY_AUDIO.clickSound();
        }
      });
      dots.appendChild(dot);
    });

    previous.addEventListener("click", () => {
      if (currentPage > 0) {
        currentPage--;
        renderPage();
        if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
          window.NOORY_AUDIO.clickSound();
        }
      }
    });

    next.addEventListener("click", () => {
      if (currentPage < pages.length - 1) {
        currentPage++;
        renderPage();
        if (window.NOORY_AUDIO && typeof window.NOORY_AUDIO.clickSound === "function") {
          window.NOORY_AUDIO.clickSound();
        }
      }
    });

    const printBtn = container.querySelector("#printMagazine");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        buildPrintContainer();
        window.addEventListener("afterprint", removePrintContainer, { once: true });
        window.print();
      });
    }

    renderPage();
  }

  window.NOORY_SPECIAL_SCENES.magazine = render;
})();
