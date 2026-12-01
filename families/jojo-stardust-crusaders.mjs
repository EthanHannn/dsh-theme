import { createVividFamily } from "./create-vivid-family.js";

// 角色动作对应侧栏短句，浅深采用独立场景。
const family = createVividFamily({
  id: "jojo-stardust-crusaders",
  signaturePrefix: "jojo-stardust-crusaders",
  names: {
    zh: "JOJO · 星尘远征",
    en: "JoJo · Stardust Crusaders",
  },
  phrases: {
    zh: [
      [
        "承太郎：帽子戴稳，继续赶路。",
        "承太郎：先看清眼前这一站。",
      ],
      [
        "白金之星：拳头收好，集中精神。",
        "白金之星：该出手时，干净利落。",
      ],
      [
        "伊奇：咖啡口香糖，记得留一份。",
        "伊奇：这一站，本大爷先歇着。",
      ],
      [
        "承太郎：路线确认过了。",
        "承太郎：收好地图，下一站见。",
      ],
    ],
    en: [
      [
        "Jotaro: Hat steady. Keep moving.",
        "Jotaro: Focus on the stop ahead.",
      ],
      [
        "Star Platinum: Steady fists. Stay focused.",
        "Star Platinum: Make the moment count.",
      ],
      [
        "Iggy: Save some coffee gum for me.",
        "Iggy: I am taking a break at this stop.",
      ],
      [
        "Jotaro: The route is checked.",
        "Jotaro: Fold the map. See you at the next stop.",
      ],
    ],
  },
  light: {
    paper: "#F4F2FA",
    vividPaper: "#E8E1F1",
    ink: "#352D49",
    brand: "#5B4083",
    brandText: "#FFFFFF",
    signature: "#634215",
    deepAccent: "#5B4083",
    success: "#356653",
    error: "#AF354D",
    warning: "#81591E",
  },
  dark: {
    ground: "#181526",
    vividPaper: "#28213E",
    text: "#F3F1ED",
    brand: "#C6B4EF",
    brandText: "#181526",
    signature: "#E7CB8A",
    deepAccent: "#C6B4EF",
    success: "#A4D4B5",
    error: "#F7A5B3",
    warning: "#E8C88C",
  },
});

family.sortKey = "jojo-01-stardust-crusaders";
family.light.textSecondary = "#5A565A";
family.dark.textSecondary = "#D0C8D5";
// 保留纵向角色比例，让正文与输入区域保持清晰。
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "沙岭与夜憩", en: "Desert Ridge & Rest" };
family.artworks = [
  {
    id: "cairo-starlight",
    names: { zh: "薄荷茶与星指", en: "Cairo Tea & Starlight Point" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.8)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["承太郎：老头子和花京院总算找到荫凉桌喝上薄荷茶，借这功夫整顿装备。", "承太郎：呀嘞呀嘞，夜风一起就该指向真正的终点——看清那道星光。"],
          ["白金之星：午后热茶稳住士气，下一段路才能更有把握。", "白金之星：紫金星辰护在身侧，指锋所向绝不退缩！"],
          ["伊奇：薄荷叶没兴趣——本大爷只关心茶点盘里有没有甜方糖！", "伊奇：在月光天台摆出那副指人造型时，连星斗都跟着闪光。"],
          ["承太郎：开罗市集人潮太吵，喝完这一杯就继续汇合。", "承太郎：所有疑问和对手，今晚一次性做个了断。"],
        ],
        en: [
          ["Jotaro: Old man and Kakyoin finally found shade for brass-pot mint tea.", "Jotaro: Yare yare daze. Starlight rooftop tonight—pointing straight at the truth."],
          ["Star Platinum: Calm rest at the bazaar before midnight tension kicks in.", "Star Platinum: Violet-and-gold astral guard locked steadily behind Jotaro."],
          ["Iggy: Keep your fancy mint leaves—just toss down one of those sugar cubes!", "Iggy: Even Cairo's rooftop stars snap to attention when these two lock eyes."],
          ["Jotaro: One refreshing glass of Cairo mint tea before hitting the streets again.", "Jotaro: Target sighted across the midnight skyline—move out cleanly."],
        ],
      },
    },
  },
  {
    id: "nile-campfire",
    names: { zh: "尼罗船与绿洲", en: "Nile Deck & Oasis Campfire" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1.15)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["承太郎：尼罗河白栏杆甲板海风够劲，波鲁纳雷夫别只顾着摆姿势遮住航线。", "承太郎：绿洲篝火亮着，老头子和阿布德尔把埃及古地图最后一段也标出来了。"],
          ["白金之星：白昼顺着蔚蓝河水航向南岸，船舷视野开阔得很。", "白金之星：铜壶里煮着香料热茶，营火温暖着漫长的沙漠之夜。"],
          ["伊奇：白天吹船风太晒了！还是夜里守着营火啃咖啡口香糖最惬意！", "伊奇：阿布德尔这壶热茶香气挺正，本大爷就破例陪你们盯会地图吧。"],
          ["承太郎：波鲁纳雷夫与阿布德尔搭档看航图时难得这么正经。", "承太郎：穿过最后这片绿洲与沙丘，五十天远征就近在眼前。"],
        ],
        en: [
          ["Jotaro: Bright sun on the Nile timber rail—quit hogging the spotlight, Polnareff.", "Jotaro: Oasis campfire embers and parchment maps—marking every mile toward Cairo."],
          ["Star Platinum: Turquoise river waves speeding the whole team smoothly upstream.", "Star Platinum: Warm kettle steam and quiet camaraderie beside desert palms."],
          ["Iggy: Too bright on deck! Wake me when we pass the coffee-gum by the fire!", "Iggy: Nothing beats lounging on woven camp rugs under clear oasis stars."],
          ["Jotaro: Polnareff and Avdol keep steady watch along the white ship rail.", "Jotaro: Check the river bend on Joseph's parchment—almost at the finish line."],
        ],
      },
    },
  },
  {
    id: "colonnade-temple",
    names: { zh: "石柱与月殿", en: "Colonnade & Temple Horizon" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["承太郎：太阳晒暖的古代砂岩柱廊下，难得大家都能安心喘一口气。", "承太郎：新月垂落神殿石台，花京院掌心的翡翠晶石映着远征的微光。"],
          ["白金之星：古殿巨柱投下清凉阴翳，正好与两位可靠战友稍作歇息。", "白金之星：三枚法皇绿晶光静静悬浮，与夜色保持极佳默契。"],
          ["伊奇：倚靠在凉丝丝的古埃及石柱旁歇脚，比赶路舒服一百倍。", "伊奇：夜里神殿石台上这么平整——正适合本大爷舒舒服服趴着打盹。"],
          ["承太郎：花京院的笑意和波鲁纳雷夫抱臂的自信，这一路没白走。", "承太郎：凝望同一片星光地平线，所有并肩走过的日夜都作数。"],
        ],
        en: [
          ["Jotaro: Cool sandstone shadows along the colonnade with Kakyoin and Polnareff.", "Jotaro: Quiet crescent moon horizon—watching three glowing emerald facets beside Iggy."],
          ["Star Platinum: Steady stride past ancient pillars carved centuries before our journey.", "Star Platinum: Translucent emerald crystals glimmer calmly beside the ancient plinth."],
          ["Iggy: Resting against cool desert limestone beats another bumpy jeep ride.", "Iggy: Carved stone pedestals make surprisingly comfortable midnight pillows."],
          ["Jotaro: Walk at an unhurried pace while afternoon sun gilds the ancient stones.", "Jotaro: Silent horizon under stars—every step of the crusade stays etched in memory."],
        ],
      },
    },
  },
];

export default family;
