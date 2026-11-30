import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, paired with each sidebar companion.
const family = createVividFamily({
  "id": "gundam-nu",
  "signaturePrefix": "gundam-nu",
  "names": {
    "zh": "高达 · ν高达",
    "en": "Gundam · Nu Gundam",
  },
  "phrases": {
    "zh": [
      [
        "ν高达：沿着光，继续向前。",
        "ν高达：航路已确认。",
      ],
      [
        "航行记录：把下一步看清楚。",
        "航行记录：细微的变化，也值得留意。",
      ],
      [
        "哈啰：哈啰，准备好了！",
        "哈啰：今天也一起出发！",
      ]
    ],
    "en": [
      [
        "Nu Gundam: Follow the light onward.",
        "Nu Gundam: Flight path confirmed.",
      ],
      [
        "Flight log: Keep the next step in sight.",
        "Flight log: Small changes matter too.",
      ],
      [
        "Haro: Haro! Ready to go!",
        "Haro: Let us set off together!",
      ]
    ],
  },
  "light": {
    "paper": "#F4F7F7",
    "vividPaper": "#E8EFF0",
    "ink": "#29333D",
    "brand": "#3D586F",
    "brandText": "#FFFFFF",
    "signature": "#8A543C",
    "deepAccent": "#3E665C",
    "success": "#386B55",
    "error": "#AD3D4E",
    "warning": "#806024",
  },
  "dark": {
    "ground": "#111D28",
    "vividPaper": "#192B39",
    "text": "#F2F7F8",
    "brand": "#B1CCD9",
    "brandText": "#15242B",
    "signature": "#E7BF8C",
    "deepAccent": "#A7D2C4",
    "success": "#A7D2B4",
    "error": "#F1A8B2",
    "warning": "#E7C58B",
  }
});

// Keep secondary labels readable on tinted hover surfaces.
family.dark.textSecondary = "#B3BABE";

// Use the portrait height while keeping its width within the reading gutter.
family.decor.wallpaperSize = "min(34vw, 450px, calc(58vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(34vw, 450px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(34vw, 450px) - 64px)";

family.originalArtworkNames = { zh: "轨道出库", en: "Orbital Rollout" };
family.artworks = [
  {
    id: "hangar-funnel",
    names: { zh: "整备架与浮游炮", en: "Hangar & Fin Funnels" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["ν高达：格纳库黄架校准完成，六枚翼状感应炮状态极佳。", "ν高达：感应炮阵列已按防御半径展开，航线全清。"],
          ["航行记录：白蓝装甲接缝公差零点零二毫米，一切精准。", "航行记录：六角翠绿光网稳定维持中。"],
          ["哈罗：哈罗！整备灯绿灯！", "哈罗：哈罗！护盾阵列展开完毕！"],
        ],
        en: [
          ["Nu Gundam: Hangar gantry checks clear; all six Fin Funnels calibrated.", "Nu Gundam: Asymmetric funnel array deployed—defensive perimeter active."],
          ["Flight log: Armor alignment verified within 0.02mm tolerance.", "Flight log: Geometric barrier harmonics holding crisp and steady."],
          ["Haro: Haro! Bay lights green!", "Haro: Haro! Funnel barrier online!"],
        ],
      },
    },
  },
  {
    id: "bazooka-sazabi",
    names: { zh: "火箭炮与沙扎比", en: "Bazooka & Sazabi" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["ν高达：肩扛新型超绝火箭炮就位，弹射轨道清空！", "ν高达：那抹深空赤红重甲……老对手也已经入场了。"],
          ["航行记录：重火力模块挂载稳定，瞄准线直指地球云海上方。", "航行记录：捕获高出力赤红机型热源——做好全神贯注的准备。"],
          ["哈罗：哈罗！弹射器充能完毕！", "哈罗：哈罗！注意前方赤红机型！"],
        ],
        en: [
          ["Nu Gundam: New Hyper Bazooka shoulder-locked on the sunlit rail.", "Nu Gundam: That unmistakable crimson silhouette... my rival enters orbit."],
          ["Flight log: Heavy ordnance seated clean above the cloud horizon.", "Flight log: High-output red flagship spotted against deep stars."],
          ["Haro: Haro! Catapult launch primed!", "Haro: Haro! Crimson flagship detected!"],
        ],
      },
    },
  },
  {
    id: "catwalk-axis",
    names: { zh: "栈道与翠绿微光", en: "Catwalk & Psycho-Frame" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["ν高达：出击前再和驾驶员检查一遍，今天也会稳稳同行。", "ν高达：精神感应框架泛起暖翠微光，哪怕微弱的光也要守到底。"],
          ["航行记录：栈道晨光下的短暂停留，阿姆罗神情很放松。", "航行记录：翡翠色光带环绕机体缓缓流转，推开冰冷星夜。"],
          ["哈罗：哈罗！阿姆罗抱得好稳！", "哈罗：哈罗！温暖的绿光亮起来了！"],
        ],
        en: [
          ["Nu Gundam: Morning briefing on the yellow catwalk before launch.", "Nu Gundam: Warm emerald Psycho-Frame light rises to push back the dark."],
          ["Flight log: Quiet sunrise pause with Amuro and Haro beside the bay.", "Flight log: Translucent jade ribbons drifting calm across midnight stars."],
          ["Haro: Haro! Right in Amuro's arms!", "Haro: Haro! Emerald resonance glowing bright!"],
        ],
      },
    },
  },
];

export default family;
