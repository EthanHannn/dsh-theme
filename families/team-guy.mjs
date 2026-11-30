import { createVividFamily } from "./create-vivid-family.js";

// Team Guy: jumpsuit green on pale training-field paper, Tenten cheongsam
// pink signature, leg-warmer orange as the deep accent.
const family = createVividFamily({
  id: "team-guy",
  signaturePrefix: "tgy",
  names: { zh: "火影忍者 · 凯班", en: "Naruto · Team Guy" },
  phrases: {
    zh: [
      ["小李：负重绑好了，开始修行！", "小李：青春就是永不言弃！", "小李：今天也要稳稳地前进一步！"],
      ["天天：装备都准备好了。", "天天：卷轴可别落下。", "天天：出发前，再检查一遍。"],
      ["宁次：先看清对手的动作。", "宁次：柔拳，准备完毕。", "宁次：稳住呼吸，集中精神。"],
      ["凯老师：燃烧吧，青春！", "凯老师：今天的努力，我看到了！", "凯老师：一起完成下一轮训练！"],
    ],
    en: [
      ["Lee: Weights secured. Time to train!", "Lee: Youth never gives up!", "Lee: One steady step forward today!"],
      ["Tenten: Gear is ready.", "Tenten: Do not forget the scroll.", "Tenten: One more check before we leave."],
      ["Neji: Read your opponent's movements first.", "Neji: Gentle Fist, ready.", "Neji: Breathe steadily. Stay focused."],
      ["Guy: Burn bright, youth!", "Guy: I saw your hard work today!", "Guy: Let's finish the next round together!"],
    ],
  },
  light: { paper: "#F5F6EB", vividPaper: "#EFF3DF", ink: "#28302A", brand: "#3E7C4F", brandText: "#FFFFFF", signature: "#B04A5E", deepAccent: "#C25E2E", success: "#55854A", error: "#B43A34", warning: "#A07A1E" },
  dark: { ground: "#121714", vividPaper: "#151D17", text: "#F0F1E4", brand: "#82C78F", brandText: "#122015", signature: "#E092A6", deepAccent: "#F2B35C", success: "#7CC4A4", error: "#F0816D", warning: "#E3B85C" },
});

// Keep the two Konoha families adjacent in the picker.
family.sortKey = "naruto-team-guy";

family.originalArtworkNames = { zh: "木叶热身", en: "Training Warmup" };
family.artworks = [
  {
    id: "youth-steam",
    names: { zh: "晨跑与翠焰", en: "Dawn Run & Emerald Steam" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["小李：凯老师！绕着木叶跑完五十圈，竖起大拇指冲刺！", "小李：夜色正浓，燃烧的青春查克拉绝不会冷却！"],
          ["天天：一大早就看到这两个闪亮亮的拇指，精神都被点醒了。", "天天：连空气里都在冒绿色热气，小李真是拼啊。"],
          ["宁次：跑步节奏倒是很稳，只是干劲有点刺眼。", "宁次：纯凭体术就能把气场推到这一步，不愧是你。"],
          ["凯老师：漂亮！小李，太阳下并肩跑起来就是最好的修行！", "凯老师：很好！把呼吸稳住，让青春之火在夜里发光吧！"],
        ],
        en: [
          ["Lee: Fifty laps around the pines with Guy-sensei—thumbs up!", "Lee: Under midnight rocks, emerald martial steam never cools!"],
          ["Tenten: Morning sun and matching thumbs-up grins wake everyone right up!", "Tenten: Even the night air shimmers emerald around him!"],
          ["Neji: Their pace is steady, even if that enthusiasm blinds the eyes.", "Neji: Pure taijutsu pushing chakra visibly upward—impressive discipline."],
          ["Guy: Magnificent, Lee! Side-by-side morning sprints build true strength!", "Guy: Keep that breathing rooted—burn bright through the night!"],
        ],
      },
    },
  },
  {
    id: "scroll-trigram",
    names: { zh: "卷轴与八卦", en: "Scrolls & Eight Trigrams" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["小李：天天的卷轴里永远像宝箱一样齐全！", "小李：哇！脚下亮起八卦阵的宁次太帅了！"],
          ["天天：太阳正好，把每把苦无和手里剑擦亮排齐再收卷轴！", "天天：月下这招回天配八卦步，节奏一分都不差。"],
          ["宁次：把忍具保养到毫无偏差，也是一种严谨。", "宁次：八卦六十四掌，起手范围已完全纳入视野。"],
          ["凯老师：工整极了，天天！后勤和近战一样重要！", "凯老师：好一招冷静凌厉的柔拳起势，宁次！"],
        ],
        en: [
          ["Lee: Tenten's summoning scroll always opens like a tidy armory!", "Lee: Whoa—Neji glowing above the trigram seal looks unstoppable!"],
          ["Tenten: Clean sunlight on the porch—every kunai aligned crisp on the scroll!", "Tenten: Calm moonlit posture above the glowing trigrams."],
          ["Neji: Precision with every tool shows true craftsmanship.", "Neji: Eight Trigrams stance locked—every angle within my range."],
          ["Guy: Spotless gear prep, Tenten!", "Guy: Sharp and composed Gentle Fist form, Neji!"],
        ],
      },
    },
  },
  {
    id: "cedar-cliff",
    names: { zh: "杉林与星崖", en: "Cedar & Starlit Cliff" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["小李：单手倒立吃海苔饭团也是一种平衡修行！", "小李：我再去前面冲刺十趟就回来集合！"],
          ["天天：来尝个刚捏好的饭团吧——小李你倒立别掉下来呀！", "天天：星夜下的山崖好安静，村里的灯光都能看得清清楚楚。"],
          ["宁次：杉林荫下泡杯热茶歇脚，比赶路舒服多了。", "宁次：站在高处守望村子，这一天的汗水很有分量。"],
          ["凯老师：哈哈，好一幅充满活力的野餐休息！", "凯老师：记住今晚的星空——第三班，明天继续全力以赴！"],
        ],
        en: [
          ["Lee: Balancing on one hand for a rice ball counts as balance training!", "Lee: Just ten more cliff sprints and I'll catch right up!"],
          ["Tenten: Fresh rice balls on the cedar log—careful not to topple, Lee!", "Tenten: Village lanterns sparkle clear below the starry cliff."],
          ["Neji: Hot tea on a mossy cedar log makes the whole drill worth it.", "Neji: Quiet watch above Konoha at the end of a long day."],
          ["Guy: Haha, now that's a spirited picnic break!", "Guy: Look at those village lights—Team Guy moves forward together!"],
        ],
      },
    },
  },
];

export default family;
