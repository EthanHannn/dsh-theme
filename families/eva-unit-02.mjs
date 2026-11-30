import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, not quotations from the series.
const family = createVividFamily({
  "id": "eva-unit-02",
  "signaturePrefix": "ev2",
  "names": {
    "zh": "EVA · 二号机 · 烈焰",
    "en": "Evangelion · Unit-02 · Crimson"
  },
  "phrases": {
    "zh": [
      [
        "明日香：看好了，这才是我的节奏！",
        "明日香：准备完毕，漂亮地完成吧！"
      ],
      [
        "美里：作战之前，先把计划讲清楚。",
        "美里：辛苦啦，记得好好吃饭。"
      ]
    ],
    "en": [
      [
        "Asuka: Watch me set the pace!",
        "Asuka: Ready. Let us make this count!"
      ],
      [
        "Misato: Brief the plan before we begin.",
        "Misato: Good work. Remember to eat."
      ]
    ]
  },
  "light": {
    "paper": "#F7F0EA",
    "vividPaper": "#F3E8E0",
    "ink": "#392E34",
    "brand": "#A53E36",
    "brandText": "#FFFFFF",
    "signature": "#365E79",
    "deepAccent": "#A75B29",
    "success": "#4C725F",
    "error": "#B33450",
    "warning": "#87601B"
  },
  "dark": {
    "ground": "#20151B",
    "vividPaper": "#291B23",
    "text": "#FFF4ED",
    "brand": "#F49780",
    "brandText": "#351C22",
    "signature": "#A3C8E4",
    "deepAccent": "#E9AF70",
    "success": "#A6CCB2",
    "error": "#FFA1B9",
    "warning": "#E7BE79"
  }
});

// Normalize optical artwork mass across modes; keep the central reading area clear.
family.decor.wallpaperSize = "min(40vw, 520px, 52vh)";
family.decor.wallpaperPosition = "right 32px bottom 20px";
family.decor.heroTranslate = "calc(-0.35 * min(40vw, 520px, 52vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(40vw, 520px, 52vh) - 64px)";

family.originalArtworkNames = { zh: "烈焰初临", en: "Crimson Arrival" };
family.artworks = [
  {
    id: "carrier-blade",
    names: { zh: "海风战术刃", en: "Carrier & Blade" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["明日香：海风真舒服——站好甲板栏杆，可别只顾着看风景！", "明日香：探照灯已经打亮湿甲板，高震动刀锋就位，准备迎击！"],
          ["美里：航母编队的海况很好，大家借这阵海风喘口气吧。", "美里：雨夜甲板风浪转急，二号机已进入实战待命姿势。"],
        ],
        en: [
          ["Asuka: Fresh ocean wind on deck—keep up if you want to match my stride!", "Asuka: Naval floodlights locked on the rain deck—blade drawn and ready!"],
          ["Misato: Calm sea breeze along the carrier railing—take a breather while we can.", "Misato: Storm deck illuminated; Unit-02 holding steady with blade armed."],
        ],
      },
    },
  },
  {
    id: "telemetry-stride",
    names: { zh: "绯红整备巡", en: "Hangar & Stride" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["明日香：红色作战服状态完美！走廊标线踩稳，看我一路领先！", "明日香：暮色烟雾里一步不退，这才是属于二号机的正步推进！"],
          ["美里：弹射走廊检测全绿，明日香今天依然干劲十足呢。", "美里：城市暮雾正在上升，二号机推进姿态比预案还稳定。"],
        ],
        en: [
          ["Asuka: Red plugsuit fit is 100%! Stand aside along the launch corridor!", "Asuka: Marching straight through dusk smoke without a single hesitation!"],
          ["Misato: Telemetry hallway checks green—Asuka is fired up today.", "Misato: Steady crimson stride across wet twilight streets; pacing nominal."],
        ],
      },
    },
  },
  {
    id: "rooftop-sync",
    names: { zh: "天台与同步", en: "Rooftop & Sync" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["明日香：天台长椅晒太阳喝橘子汽水最爽啦，片片也很乖哦。", "明日香：红色环形同步光幕全开，心意和二号机四眼视线完全合拍！"],
          ["美里：难得片片肯安安静静蹲在长椅边陪你喝完一罐汽水呢。", "美里：同步光环校准到峰值了——接下来，按你的节奏上吧！"],
        ],
        en: [
          ["Asuka: Cold orange soda on the sunny rooftop bench—even Pen-Pen approves!", "Asuka: Ruby HUD sync rings locked! Full alignment with Unit-02 behind me!"],
          ["Misato: Rare to see Pen-Pen behaving so neatly beside the bench flowers.", "Misato: Red circular telemetry locked tight—she has complete control now."],
        ],
      },
    },
  },
];

export default family;
