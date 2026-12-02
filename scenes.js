/* =========================================
   NOORY — STORY SCENES
========================================= */

window.NOORY_SCENES = {


    /* =====================================
       SCENE 1 — OPENING
    ===================================== */

    opening: {

        id: "opening",

        number: 1,

        title: "ممكن اخذك على ديت يا ملكتي؟",

        eyebrow: "إلى ملكتي",

        text:

        "اليوم ما يشبه أي يوم... " +
        "لأن تفاصيله الصغيرة كلها بتكون لنا.",

        caption: "حكاية لنا، على مهل.",

        type: "dialogue",

        choices: [

            {

                id: "yes",

                text: "ايوه",

                primary: true

            },

            {

                id: "paper",

                text: "لما تجيب الورقه",

                next: "contract"

            },

            {

                id: "no",

                text: "لا"

            }

        ]

    },


    /* =====================================
       SCENE 2 — SYMBOLIC CONTRACT
    ===================================== */

    contract: {

        id: "contract",

        number: 2,

        title: "عقد يومنا الجميل",

        eyebrow: "وعد رمزي",

        text:

        "هذا عقد رمزي ورومانسي داخل اللعبة، وليس عقدًا قانونيًا حقيقيًا.",

        caption: "وعد صغير، وذكرى كبيرة.",

        type: "contract",

        specialRenderer: "contract",

        inputFields: [],

        choices: [

            {

                text: "توقيع موافقة الملكه نوري",

                next: "contractSigned",

                primary: true,

                action: "saveContract"

            }

        ]

    },


    /* =====================================
       SCENE 3 — CONTRACT SIGNED
    ===================================== */

    contractSigned: {

        id: "contractSigned",

        number: 2,

        title: "تم الاتفاق على يوم مليء بالحب!",

        eyebrow: "تم التوقيع",

        text:

        "تم حفظ هذه اللحظة في دفتر حكايتنا. " +
        "والباقي... مغامرة صغيرة " +
        "على ذوقك أنتِ.",

        caption: "بداية حكاية جميلة ♡",

        type: "dialogue",

        choices: [

            {

                text: "يلا نبدأ مغامرتنا!",

                next: "dressup",

                primary: true

            }

        ]

    },


    /* =====================================
       SCENE 4 — DRESS UP
    ===================================== */

    dressup: {

        id: "dressup",

        number: 3,

        title: "قبل أن نخرج... اختاري إطلالتنا!",

        eyebrow: "لحظة تجهيز",

        text:

        "لدينا يوم طويل وجميل. " +
        "لكن قبل أن نغادر، " +
        "نحتاج إلى اختيار ملابسنا.",

        caption: "إطلالة اليوم",

        type: "character",

        specialRenderer: "dressup",

        inputFields: [],

        characterConfig: {

            enabled: true,

            characterSlots: [

                "male",

                "female"

            ],

            customizationEnabled: true

        },

        choices: []

    },


    /* =====================================
       SCENE 5 — ADEN CISTERNS
    ===================================== */

    adenCisterns: {

        id: "adenCisterns",

        number: 4,

        title: "أول محطة... صهاريج عدن!",

        eyebrow: "عدن الجميلة",

        text:

        "وصلنا إلى صهاريج عدن.",

        caption: "صهاريج عدن",

        type: "scene",

        specialRenderer: "adenCisterns",

        inputFields: [],

        choices: []

    },


    /* =====================================
       SCENE 6 — WAFFLES
    ===================================== */

    waffles: {

        id: "waffles",

        number: 5,

        title: "الوافل والسنو كريم",

        eyebrow: "حلى ومزاج",

        text:

        "استراحة حلوة مع الوافل والسنو كريم.",

        caption: "الوافل والسنو كريم",

        type: "food",

        specialRenderer: "waffles",

        inputFields: [],

        choices: []

    },


    /* =====================================
       SCENE 7 — CUTE STORE (OHWOW)
    ===================================== */

    cuteStore: {

        id: "cuteStore",

        number: 6,

        title: "متجر OHWOW",

        eyebrow: "أشياء صغيرة",

        text:

        "جولتنا داخل متجر OHWOW.",

        caption: "OHWOW",

        type: "shop",

        specialRenderer: "ohwow",

        inputFields: [],

        choices: []

    },


    /* =====================================
       SCENE 8 — GEANT
    ===================================== */

    supermarket: {
      id: "supermarket",
      number: 7,
      title: "جيان — عدن مول",
      eyebrow: "Aden Mall",
      text: "دخلنا جيان في عدن مول نتسوق مع بعض.",
      specialRenderer: "supermarket",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 9 — CINEMA
    ===================================== */

    cinema: {
      id: "cinema",
      number: 8,
      title: "السينما",
      eyebrow: "Our Movie Night",
      text: "اختاروا الفيلم والمقاعد والسناكات.",
      specialRenderer: "cinema",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 10 — FISH RESTAURANT
    ===================================== */

    restaurantJoke: {
      id: "restaurantJoke",
      number: 9,
      title: "مطعم السمك",
      eyebrow: "محطة العشاء الأولى",
      text: "وصلنا إلى مطعم السمك لاختيار عشائنا.",
      specialRenderer: "restaurantJoke",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 11 — LUXURY RESTAURANT
    ===================================== */

    luxuryRestaurant: {
      id: "luxuryRestaurant",
      number: 10,
      title: "المطعم الفخم",
      eyebrow: "A Special Evening",
      text: "وصلنا إلى المطعم الفخم لأمسية عشائنا.",
      specialRenderer: "luxuryRestaurant",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 12 — FLOWERS
    ===================================== */

    flowers: {
      id: "flowers",
      number: 11,
      specialRenderer: "flowers",
      eyebrow: "A FLOWER FOR MY QUEEN",
      title: "محل الورود",
      text: "وصلنا لمحل الورود لاختيار باقتك.",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 13 — FAREWELL
    ===================================== */

    farewell: {
      id: "farewell",
      number: 12,
      specialRenderer: "farewell",
      eyebrow: "UNTIL WE MEET AGAIN",
      title: "بيت نور — لحظة الوداع",
      text: "وصلنا إلى بيت نور في ختام يومنا.",
      inputFields: [],
      choices: []
    },


    /* =====================================
       SCENE 14 — MAGAZINE
    ===================================== */

    magazine: {
      id: "magazine",
      number: 13,
      specialRenderer: "magazine",
      eyebrow: "A Little World Made Just for You.",
      title: "NOORY — يوم مع ملكتي ❤️",
      text: "إحدى عشرة صفحة تحفظ تفاصيل يومنا الجميل.",
      inputFields: [],
      choices: []
    }

};
