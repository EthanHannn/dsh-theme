import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, paired with each sidebar companion.
const family = createVividFamily({
  "id": "gundam-seed",
  "signaturePrefix": "gundam-seed",
  "names": {
    "zh": "高达 · 自由与正义",
    "en": "Gundam · Freedom and Justice",
  },
  "phrases": {
    "zh": [
      [
        "自由：航路已经展开。",
      ],
      [
        "正义：与你并肩，准备出发。",
      ],
      [
        "哈罗：哈罗，检查完成！",
      ]
    ],
    "en": [
      [
        "Freedom: The route is open.",
      ],
      [
        "Justice: Alongside you, ready to launch.",
      ],
      [
        "Haro: Haro! Checks complete!",
      ]
    ],
  },
  "light": {
    "paper": "#F5F6FC",
    "vividPaper": "#EDF0FA",
    "ink": "#273345",
    "brand": "#375A98",
    "brandText": "#FFFFFF",
    "signature": "#9B4769",
    "deepAccent": "#9B4769",
    "success": "#356B58",
    "error": "#AE3B52",
    "warning": "#7D5F21",
  },
  "dark": {
    "ground": "#111C2F",
    "vividPaper": "#16223A",
    "text": "#F0F4FF",
    "brand": "#ABC9F4",
    "brandText": "#162337",
    "signature": "#EBAFCA",
    "deepAccent": "#EBAFCA",
    "success": "#9FD4B6",
    "error": "#F4A6B6",
    "warning": "#E4C98B",
  }
});

// Keep secondary labels readable on tinted hover surfaces.
family.dark.textSecondary = "#B2B8C5";

// Use the portrait height while keeping its width within the reading gutter.
family.decor.wallpaperSize = "min(34vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(34vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(34vw, 460px) - 64px)";

family.originalArtworkNames = { zh: "晴空并翼", en: "Twin Ascent" };
family.artworks = [
  {
    id: "freedom-wings",
    names: { zh: "巡空与光之翼", en: "Sky Patrol & Wing of Light" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 470px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 470px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 470px) - 64px)",
      phrases: {
        zh: [
          ["自由：晴空万里无云，八翼展开稳稳护航。", "自由：全弹系统上线，苍蓝光之翼照亮整片轨道！"],
          ["正义：苍穹之上的金色骨架非常稳定，按节奏巡航。", "正义：推进羽翼展开得漂亮，侧翼交给我照应！"],
          ["哈罗：哈罗！晴空航线畅通！", "哈罗：哈罗！八枚浮游炮信号全绿！"],
        ],
        en: [
          ["Freedom: Clear blue sky above cumulus clouds—all eight wings spread steady.", "Freedom: Full Burst linked—Wings of Light burning clean across orbit!"],
          ["Justice: Golden inner frame cruising smoothly at high altitude.", "Justice: Wings of Light dazzling above Earth—flank watch secured!"],
          ["Haro: Haro! Clear sky patrol nominal!", "Haro: Haro! All DRAGOON signals synchronized!"],
        ],
      },
    },
  },
  {
    id: "justice-saber",
    names: { zh: "甲板与双刃", en: "Deck & Twin Saber" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 470px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 470px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 470px) - 64px)",
      phrases: {
        zh: [
          ["自由：甲板整备完成，绯红机体的推进状态好极了。", "自由：玫瑰红光剑划破深空尾焰，利落干脆！"],
          ["正义：战舰弹射甲板就位，光束护盾与步枪确认完毕。", "正义：Fatum 翼展全开，双头光束军刀清扫前方障碍！"],
          ["哈罗：哈罗！正义准备出击！", "哈罗：哈罗！双刃输出满分！"],
        ],
        en: [
          ["Freedom: Deck launch checklist clear—crimson partner looking sharp.", "Freedom: Twin rose beam sabers cutting clean through midnight trails!"],
          ["Justice: Carrier launch deck ready—rifle and beam shield primed.", "Justice: Fatum flight pack open—twin beam sabers sweeping orbit!"],
          ["Haro: Haro! Infinite Justice launch ready!", "Haro: Haro! Twin saber output full!"],
        ],
      },
    },
  },
  {
    id: "archangel-orbit",
    names: { zh: "大天使与月轨", en: "Archangel & Orbit" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["自由：白昼天窗机库里并列停泊，一切数据令人放心。", "自由：夜轨背靠相守，这片蔚蓝星海值得全力守护。"],
          ["正义：并肩待命于格纳库架，下一场护航随时可动。", "正义：月光洒在两机肩甲上，有你在背侧毫无疑虑。"],
          ["哈罗：哈罗！双机同库停泊完毕！", "哈罗：哈罗！地球轨道平稳守望！"],
        ],
        en: [
          ["Freedom: Docked calm beneath sunny hangar skylights.", "Freedom: Quiet orbital guard back-to-back above Earth's blue curve."],
          ["Justice: Twin mobile suits checked and ready side by side.", "Justice: Moonlight along crimson shoulders—trusted wingman at my back."],
          ["Haro: Haro! Dual gantry locks green!", "Haro: Haro! Peaceful watch over the planet!"],
        ],
      },
    },
  },
];

export default family;
