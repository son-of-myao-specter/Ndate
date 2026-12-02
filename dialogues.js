/* =========================================
   NOORY — CENTRALIZED DIALOGUES
   ملف الحوارات المعتمدة والمقترحة الموافق عليها
========================================= */

(function () {
  "use strict";

  window.NOORY_DIALOGUES = {
    opening: {
      promptSpeaker: "ناجي",
      promptText: "ممكن اخذك على ديت يا ملكتي؟",
      choices: {
        yes: "ايوه",
        paper: "لما تجيب الورقه",
        no: "لا"
      },
      yesReplySpeaker: "ناجي",
      yesReplyText: "يامجنونه لا لازم ورقه",
      yesContinueText: "الانتقال إلى الورقة",
      // مصفوفة ردود محاولات الضغط المتتابعة على زر «لا» (يمكن إضافة عبارات ناجي هنا لاحقًا)
      noEscapeMessages: []
    },

    contract: {
      contractText:
        "اتقدم للملكه أجمل واحلى دكتوره عرفتها الدنيا ، بأني أكون سند ووفي لها طول مااحياني الله",
      signatureLabel: "توقيع موافقة الملكه نوري",
      symbolicNote:
        "هذا عقد رمزي ورومانسي داخل اللعبة، وليس عقدًا قانونيًا حقيقيًا."
    },

    adenCisterns: {
      lines: [
        {
          speaker: "ناجي",
          role: "صهاريج عدن",
          text: "ماااششااءالله الديت بيكون بالمستشفى لاني بموت من جمالك ياملكه 😱"
        }
      ]
    },

    waffles: {
      introLines: [
        {
          speaker: "ناجي",
          text: "ايش رايك ناكل وافل؟ والحساب عليّ طبعًا ياكوين"
        },
        {
          speaker: "ناجي",
          text: "بعد هالجولة لازم ندلّع نفسنا بشي حلو، إيش تشتهي ملكتي؟"
        },
        {
          speaker: "ناجي",
          text: "اختاري كل اللي بخاطرك، اليوم ممنوع كلمة غالي 😂"
        },
        {
          speaker: "ناجي",
          text: "تفضلي خذي اللي تبغي"
        },
        {
          speaker: "ناجي",
          text: "بس عندي شرط… أول لقمة تكون من يدي."
        }
      ],
      afterConfirmLine: {
        speaker: "ناجي",
        text: "بالعافية على أحلى دكتورة، تستاهلي الدنيا وما فيها."
      }
    },

    ohwow: {
      introLines: [
        {
          speaker: "ناجي",
          text: "استني يا ملكتي، عندي لك مفاجأة صغيرة."
        },
        {
          speaker: "ناجي",
          text: "دخلنا OHWOW، واليوم لك حرية تختاري أي شيء يعجبك."
        },
        {
          speaker: "ناجي",
          text: "لا تسأليني عن السعر، أنا اليوم جاي أدلّعك وبس 😂❤️"
        },
        {
          speaker: "ناجي",
          text: "يلا ورّيني ذوقك يا دكتورة."
        }
      ]
    },

    supermarket: {
      introLines: [
        {
          speaker: "ناجي",
          text: "والآن يا ملكتي، عندنا مهمة مهمة جدًا."
        },
        {
          speaker: "ناجي",
          text: "لازم نشتري لنا شوية أشياء قبل ما نكمل يومنا."
        },
        {
          speaker: "ناجي",
          text: "بس عندي قانون في السوبرماركت: ممنوع تتركي أي شيء تشتهيه 😂"
        },
        {
          speaker: "ناجي",
          text: "يلا خذي العربة، وأنا وراك."
        }
      ],
      afterCheckoutLine: {
        speaker: "ناجي",
        text: "واضح إننا اشترينا أشياء تكفينا شهر، مش لبقية اليوم 😂❤️"
      }
    },

    cinema: {
      introLines: [
        {
          speaker: "ناجي",
          text: "وصلنا السينما يا ملكتي، اختاري الفيلم اللي تبغيه، بس لا تورطيني في فيلم مصري 😂"
        },
        {
          speaker: "ناجي",
          text: "جهزي الفشار، اليوم السينما كلها لنا."
        }
      ],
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
        {
          speaker: "ناجي",
          text: "ياخي أكره مصر حرام عليك"
        },
        {
          speaker: "نور",
          text: "يالولي عشاني 😔"
        },
        {
          speaker: "ناجي",
          text: "يحرق أبو مصر واليمن تدللي ياقمر"
        }
      ],
      nonEgyptianDialogue: [
        {
          speaker: "ناجي",
          text: "الحمدلله، خفت تختاري المصري وتذوبني عيونك وأوافق"
        }
      ]
    },

    fishRestaurant: {
      lines: [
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
          text: "لااا آيش بيقول عليا؟",
          flustered: true
        },
        {
          speaker: "ناجي",
          text: "مشينا مشينا مطعم ثاني"
        }
      ]
    },

    luxuryRestaurant: {
      introLines: [
        {
          speaker: "ناجي",
          text: "بعد الجولة الطويلة ذي، تستاهلي عشاء يليق بالملكات."
        },
        {
          speaker: "ناجي",
          text: "عندنا أطباق رئيسية وحلويات، واليوم كل واحد يختار اللي يحبه."
        }
      ],
      noorDessertLine: {
        speaker: "ناجي",
        text: "اطلبي حلا لك، أنا بحلي بعيونك"
      }
    },

    flowers: {
      introLines: [
        {
          speaker: "ناجي",
          text: "تعالي نشتري لك ورود"
        },
        {
          speaker: "البائع",
          text: "أهلا فيكم"
        },
        {
          speaker: "ناجي للبائع",
          text: "كلامك معاي لاتكلمها عشان مااحرق عدن!!!"
        },
        {
          speaker: "البائع",
          text: "ابشر"
        },
        {
          speaker: "ناجي لنور",
          text: "يلا اختاري"
        }
      ],
      afterBouquetLines: [
        {
          speaker: "ناجي",
          text: "كل وردة اخترتيها حلوة، بس ما في وردة تنافسك."
        },
        {
          speaker: "ناجي",
          text: "أتمنى كل ما تشوفيها تتذكري اليوم الحلو ذا."
        }
      ]
    },

    farewell: {
      introLines: [
        {
          speaker: "ناجي",
          text: "خلاص وصلنا، انبسطتي اليوم؟"
        },
        {
          speaker: "ناجي",
          text: "ترى باقي عندي صورة لازم ناخذها قبل ما تنزلي."
        }
      ],
      finalClosingText: "اتمنى استمتعتي وعقبال يكون واقعي"
    }
  };
})();
