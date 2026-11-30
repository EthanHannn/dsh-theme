import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, paired with each sidebar companion.
const family = createVividFamily({
  "id": "conan-osaka",
  "signaturePrefix": "conan-osaka",
  "names": {
    "zh": "名侦探柯南 · 大阪同行",
    "en": "Detective Conan · Osaka Companions",
  },
  "phrases": {
    "zh": [
      [
        "柯南：这条路线，好像还有另一种走法。",
      ],
      [
        "平次：先吃一口，线索又不会跑。",
      ],
      [
        "和叶：护身符可要收好哦。",
      ],
      [
        "小兰：走慢一点，大家一起看。",
      ]
    ],
    "en": [
      [
        "Conan: This route might have another turn.",
      ],
      [
        "Heiji: One bite first. The clue can wait.",
      ],
      [
        "Kazuha: Keep that little charm safe.",
      ],
      [
        "Ran: Slow down. Let us all have a look.",
      ]
    ],
  },
  "light": {
    "paper": "#FAF5EC",
    "vividPaper": "#F5EBD9",
    "ink": "#283445",
    "brand": "#356D72",
    "brandText": "#FFFFFF",
    "signature": "#A24E38",
    "deepAccent": "#A24E38",
    "success": "#3D6D59",
    "error": "#B13D51",
    "warning": "#826021",
  },
  "dark": {
    "ground": "#14262B",
    "vividPaper": "#193036",
    "text": "#F0F4FC",
    "brand": "#A2D6D6",
    "brandText": "#152336",
    "signature": "#ECB392",
    "deepAccent": "#ECB392",
    "success": "#A3CEB4",
    "error": "#F3A5B7",
    "warning": "#E1C989",
  }
});

// Keep secondary labels readable on tinted hover surfaces.
family.dark.textSecondary = "#B2BAC1";

// Keep the group compact and the central reading area clear.
family.decor.wallpaperSize = "min(36vw, 460px, 48vh)";
family.decor.wallpaperPosition = "right 24px bottom 20px";
family.decor.heroTranslate = "calc(-0.32 * min(36vw, 460px, 48vh)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(36vw, 460px, 48vh) - 64px)";

family.originalArtworkNames = { zh: "街角与城灯", en: "Corner & Castle Walk" };
family.artworks = [
  {
    id: "okonomiyaki-alley",
    names: { zh: "大阪烧与夜巷", en: "Okonomiyaki & Alley" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["柯南：服部，你的大阪烧铁铲都快戳到我手里的地图啦。", "柯南：街灯石巷尽头的轮胎印有点在意，跟紧摩托这边看看。"],
          ["平次：先吃一口热乎的再找路，在大阪没吃饱哪来灵感！", "平次：喂工藤，这辆重机刚停稳，线索正好顺着巷子连上去了。"],
          ["和叶：他们俩怎么一边捧着大阪烧一边还在比划路线呀！", "和叶：夜巷风凉，平次骑车时可得戴稳头盔小心看路。"],
          ["小兰：河畔护栏晒着太阳吃小吃，这趟大阪之行真热闹。", "小兰：石板路夜色真好看，查完线索早点回旅馆休息吧。"],
        ],
        en: [
          ["Conan: Easy with that hot spatula, Hattori—you're blocking my map!", "Conan: Look down that cobblestone lane past the headlight—fresh clue."],
          ["Heiji: Taste real Osaka okonomiyaki first, Kudo—clues can wait a bite!", "Heiji: Just parked the green bike right here—let's check the alley."],
          ["Kazuha: Those two somehow debate mysteries even over hot snacks!", "Kazuha: Night breeze picks up down the canal—ride safely back later."],
          ["Ran: Warm Osaka canal sunshine and sizzling treats make the trip fun.", "Ran: Cozy streetlamps along the old cobble street—just don't stay late."],
        ],
      },
    },
  },
  {
    id: "shrine-kendo",
    names: { zh: "神社与剑道场", en: "Shrine & Kendo Dojo" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["柯南：小兰跟和叶在神社抽完御守笑得好开心，正好缓口气。", "柯南：换上靛蓝剑道服取下帽子的服部，眼神还真够锐利的。"],
          ["平次：好啦好啦，买好护身符记得收稳，别又迷糊弄丢。", "平次：凝神守住中段正中构——道场月光下挥剑最能沉淀思绪。"],
          ["和叶：快看！我给小兰也求了这枚超精致的樱花御守！", "和叶：他在月色道场练习时总是那副特别认真的表情。"],
          ["小兰：红叶配精致御守太可爱了，和叶挑眼光真好！", "小兰：静悄悄的木质道场加上竹剑正中构，气势好沉稳啊。"],
        ],
        en: [
          ["Conan: Kazuha and Ran look thrilled showing off those lucky shrine charms.", "Conan: Taking off the cap in dark indigo kendo robes—Hattori means business."],
          ["Heiji: Just keep those omamori charms tucked safe this time, okay?", "Heiji: Calm chudan guard beneath the moonlit dojo windows—mind crystal clear."],
          ["Kazuha: Look, Ran! Matching cherry and blue omamori charms for good luck!", "Kazuha: He always looks completely focused practicing in the quiet dojo."],
          ["Ran: Autumn shrine sunshine makes those embroidered charms sparkle!", "Ran: Dignified upright stance—you can feel his calm discipline."],
        ],
      },
    },
  },
  {
    id: "castle-canal",
    names: { zh: "古城与运河夜推", en: "Castle & Canal Night" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["柯南：踩上太阳能滑板在古城大道滑一圈——前面风景超赞，快跟上！", "柯南：扶稳镜框再梳理一遍时间线，夜风吹来时拼图就齐了。"],
          ["平次：哇靠这小子脚下有滑板跑这么快，前面小吃袋别洒了！", "平次：倚着石桥栏杆迎运河晚风——哈哈，这次咱俩想到一处了。"],
          ["和叶：小柯南慢点滑呀，我们的热面包袋快追不上啦！", "和叶：道顿堀水面上映满红橙灯火，晚上看起来真浪漫。"],
          ["小兰：古城墙外晴空真舒服，边走边吃点心太惬意了。", "小兰：看那一大一小又凑在桥栏边推理起来，真是默契十足。"],
        ],
        en: [
          ["Conan: Cruising along the Osaka Castle moat—hurry up with the snacks!", "Conan: Pushing my glasses straight by the canal rail—all pieces align."],
          ["Heiji: Hey, slow that solar skateboard down before the pastry bags fly!", "Heiji: Arms folded at the stone canal rail—looks like we nailed the same hunch."],
          ["Kazuha: Careful on those corners, Conan! Wait up for us!", "Kazuha: Amber lantern reflections across Dotonbori make midnight shine."],
          ["Ran: Clear blue skies over Osaka Castle and warm pastries to share.", "Ran: Those two detectives back-to-back at the bridge—classic duo."],
        ],
      },
    },
  },
];

export default family;
