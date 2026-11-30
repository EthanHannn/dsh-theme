import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines; not quotations from the anime.
const family = createVividFamily({
  "id": "bleach-senbonzakura",
  "signaturePrefix": "bls",
  "names": {
    "zh": "死神 · 千本樱",
    "en": "Bleach · Senbonzakura"
  },
  "phrases": {
    "zh": [
      [
        "白哉：静心，方能看清下一步。",
        "白哉：让每一片花瓣各归其位。"
      ],
      [
        "露琪亚：今天也向前走吧。",
        "露琪亚：先歇一会儿，雪会慢慢停。"
      ]
    ],
    "en": [
      [
        "Byakuya: Still your mind. See the next step.",
        "Byakuya: Let every petal find its place."
      ],
      [
        "Rukia: Let us keep moving today.",
        "Rukia: Rest a while. The snow will settle."
      ]
    ]
  },
  "light": {
    "paper": "#F7F1F4",
    "vividPaper": "#F2E9EF",
    "ink": "#362C3E",
    "brand": "#8A4569",
    "brandText": "#FFFFFF",
    "signature": "#4C7288",
    "deepAccent": "#81547D",
    "success": "#466E68",
    "error": "#B33F61",
    "warning": "#89631F"
  },
  "dark": {
    "ground": "#1A1522",
    "vividPaper": "#211A2C",
    "text": "#F1EAF4",
    "brand": "#E4A3C8",
    "brandText": "#302039",
    "signature": "#9ACFE6",
    "deepAccent": "#C8B4ED",
    "success": "#9ACABF",
    "error": "#FF9DB5",
    "warning": "#DFC48E"
  }
});

// Normalize optical artwork mass across modes; keep the central reading area clear.
family.decor.wallpaperSize = "min(40vw, 520px, 52vh)";
family.decor.wallpaperPosition = "right 32px bottom 20px";
family.decor.heroTranslate = "calc(-0.35 * min(40vw, 520px, 52vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(40vw, 520px, 52vh) - 64px)";

family.originalArtworkNames = { zh: "樱庭兔画", en: "Manor & Snow" };
family.artworks = [
  {
    id: "veranda-petals",
    names: { zh: "樱庭与景严", en: "Veranda & Petals" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["白哉：庭前樱枝微垂，品一杯清茶，难得庭院如此宁静。", "白哉：花落无声，千瓣刃光自随心意静静回旋。"],
          ["露琪亚：大白哥哥也在廊下站着，先悄悄把画本上的恰比涂完！", "露琪亚：夜晚的樱瓣漫庭飞舞，只要站稳就一点也不觉凉。"],
        ],
        en: [
          ["Byakuya: Warm cedar tea under morning blossoms—quiet moments are rare.", "Byakuya: Still your breath; a thousand petal blades gather on command."],
          ["Rukia: Cushion set by the pillar—finishing my Chappy doodle in peace!", "Rukia: Luminous blossoms fill the night courtyard with calm grace."],
        ],
      },
    },
  },
  {
    id: "snow-hakuren",
    names: { zh: "雪园月白舞", en: "Snow & Pale Moon" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["白哉：雪石园径虽寒，长带随锋的起势却极为端正沉稳。", "白哉：冰轮映雪，如镜池面上一笔划出的弧光格外清绝。"],
          ["露琪亚：春雪落在袖白雪的缎带上，晨练把每一步都踩稳。", "露琪亚：初舞，月白——脚下冰环凝成的那一刻，夜风也停止了。"],
        ],
        en: [
          ["Byakuya: Even amidst winter petals, her stance holds crisp discipline.", "Byakuya: Frost curves neatly across dark ice under steady moonlight."],
          ["Rukia: Pure white ribbon trailing crisp snow crystals through morning light.", "Rukia: Pale ice ring traced cleanly—even night frost listens in stillness."],
        ],
      },
    },
  },
  {
    id: "blossom-vigil",
    names: { zh: "樱桥与夜守", en: "Bridge & Twin Vigil" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["白哉：漆盒公文既已封妥，红栏樱桥上且缓步而行。", "白哉：夜樱花瓣与冰晶同守于此，今宵自当高枕无忧。"],
          ["露琪亚：红桥漫步有恋次抱盒随行，大哥的脚步也慢了许多呢。", "露琪亚：墨色死霸装配雪刃，与大白哥哥并肩而立便是定心。"],
        ],
        en: [
          ["Byakuya: Scrolls secured in the lacquer box—walk steadily across the bridge.", "Byakuya: Pink petals beside pale frost—nothing crosses this courtyard tonight."],
          ["Rukia: Spring bridge strolls look peaceful with Renji carrying the dispatch box.", "Rukia: Black shihakusho and pure white blade—standing side by side at watch."],
        ],
      },
    },
  },
];

export default family;
