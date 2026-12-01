import { createVividFamily } from "./create-vivid-family.js";

// 角色动作对应侧栏短句，浅深采用独立场景。
const family = createVividFamily({
  id: "jojo-golden-wind",
  signaturePrefix: "jojo-golden-wind",
  names: {
    zh: "JOJO · 黄金之风",
    en: "JoJo · Golden Wind",
  },
  phrases: {
    zh: [
      [
        "乔鲁诺：先让这一点希望发芽。",
        "乔鲁诺：今天，也朝梦想近一点。",
      ],
      [
        "黄金体验：新芽需要一点耐心。",
        "黄金体验：照顾好眼前的小小进展。",
      ],
      [
        "布加拉提：路线我来确认。",
        "布加拉提：大家一起，稳稳往前。",
      ],
      [
        "乔鲁诺：把新芽放在有光的地方。",
        "乔鲁诺：收工时，也留一点期待。",
      ],
    ],
    en: [
      [
        "Giorno: Let this little hope take root.",
        "Giorno: One step closer to the dream.",
      ],
      [
        "Gold Experience: A new shoot needs patience.",
        "Gold Experience: Care for each small sign of progress.",
      ],
      [
        "Bruno: I will check our route.",
        "Bruno: Together, we keep a steady pace.",
      ],
      [
        "Giorno: Leave the sprout where the light falls.",
        "Giorno: Keep a little hope for tomorrow.",
      ],
    ],
  },
  light: {
    paper: "#FBF6ED",
    vividPaper: "#F0E6CE",
    ink: "#493D2E",
    brand: "#805B24",
    brandText: "#FFFFFF",
    signature: "#67315D",
    deepAccent: "#805B24",
    success: "#356653",
    error: "#AF354D",
    warning: "#81591E",
  },
  dark: {
    ground: "#251D24",
    vividPaper: "#3A2D36",
    text: "#F3F1ED",
    brand: "#E8CB90",
    brandText: "#251D24",
    signature: "#E4B6D8",
    deepAccent: "#E8CB90",
    success: "#A4D4B5",
    error: "#F7A5B3",
    warning: "#E8C88C",
  },
});

family.sortKey = "jojo-03-golden-wind";
family.light.textSecondary = "#5A565A";
family.dark.textSecondary = "#D0C8D5";
// 保留纵向角色比例，让正文与输入区域保持清晰。
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "晨蝶与新芽", en: "Dawn Butterfly & Sprout" };
family.artworks = [
  {
    id: "cafe-zipper",
    names: { zh: "晨咖与拉链", en: "Naples Cafe & Zipper Seam" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.78)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["乔鲁诺：清晨那不勒斯的浓缩咖啡香气纯正，柑橘挞也很合胃口。", "乔鲁诺：先坐下来把心情理顺，再决定下一步行动。"],
          ["黄金体验：露台阳光温和，连小点心都透着生机。", "黄金体验：拉链落定之处，冷静的决断已然成型。"],
          ["布加拉提：纳兰迦吃慢些，今天还有港口的路线要核对。", "布加拉提：拉开这道空间拉链，就能直抵今晚的线索。"],
          ["乔鲁诺：跟大家在露天圆桌歇口气，正是难得的上午。", "乔鲁诺：夜色码头很安静，交由钢链手指替我们开路。"],
        ],
        en: [
          ["Giorno: Rich morning espresso and sweet citrus tarts out on the Naples terrace.", "Giorno: Take a calm breath over morning coffee before moving next."],
          ["Gold Experience: Warm Mediterranean sunlight wakes up every small detail.", "Gold Experience: Quiet determination behind every clean spatial seam."],
          ["Bruno: Pace yourself with those tarts, Narancia—we have harbor routes ahead.", "Bruno: One smooth pull unzips a clear passage along the midnight pier."],
          ["Giorno: Sharing an easy morning table before the day's work begins.", "Giorno: Steel Resolve by night—Sticky Fingers opens the way forward."],
        ],
      },
    },
  },
  {
    id: "piazza-blossoms",
    names: { zh: "广场与金花", en: "Sunlit Piazza & Life Blossoms" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.72)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["乔鲁诺：米斯达跟特莉休在广场柱廊难得拌嘴少了一点。", "乔鲁诺：夜幕石阶上绽开的金花，正指向明天的新生机。"],
          ["黄金体验：阳光洒满大理石栏杆，连脚步也跟着轻快。", "黄金体验：掌心微光流转，荒凉夜石也能开出金色毛茛。"],
          ["布加拉提：大家的状态都很稳定，可以放心推进下一个委托。", "布加拉提：见识过你的觉悟后，黑夜里也看得到方向。"],
          ["乔鲁诺：避开第四块地砖——这是米斯达坚持的小规矩。", "乔鲁诺：黄金般的生命力不会熄灭，直到抵达梦想彼岸。"],
        ],
        en: [
          ["Giorno: Mista and Trish actually seem relaxed along the sunny Roman colonnade today.", "Giorno: Golden buttercups blooming in midnight air point straight toward tomorrow."],
          ["Gold Experience: Warm marble sunshine keeps morale bright across the piazza.", "Gold Experience: From quiet open palm, pure life energy breaks into golden petals."],
          ["Bruno: Good spirits all around—makes every step through Italy lighter.", "Bruno: Seeing that golden resolve shine makes the darkest night feel steady."],
          ["Giorno: Just avoid counting to four near Mista and we'll stay right on track.", "Giorno: Life never ceases to bloom—our golden wind keeps blowing forward."],
        ],
      },
    },
  },
  {
    id: "venice-quay",
    names: { zh: "水桥与灯岸", en: "Venice Bridge & Lantern Quay" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.75)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["乔鲁诺：阿帕基和布加拉提正在桥边摊开威尼斯水路地图。", "乔鲁诺：在古老系船石柱旁触醒一朵金花，也算给夜晚留个记号。"],
          ["黄金体验：运河微风吹过白石桥栏，每条水巷都有去路。", "黄金体验：哪怕是冷硬青石，也能长出一点柔软的花香。"],
          ["布加拉提：从圣马可水道往东折返——阿帕基，这里你觉得如何？", "布加拉提：并肩站在运河灯岸旁，比任何誓言都让人踏实。"],
          ["乔鲁诺：仔细对比过地图，天黑前一定能赶到码头集合。", "乔鲁诺：能和布加拉提并肩看这一盏岸灯，是这段旅程最稳的依靠。"],
        ],
        en: [
          ["Giorno: Bruno and Abbacchio checking every Venetian canal crossing on the folded map.", "Giorno: Touching a quiet stone mooring bollard to bloom one golden flower under lanterns."],
          ["Gold Experience: Sparkling lagoon breezes across clean white Istrian stone.", "Gold Experience: Even weathered harbor masonry answers gently to newborn life."],
          ["Bruno: Two canal bridges past this bend—look right here, Abbacchio.", "Bruno: Standing beside you along this quiet lantern quay feels calm and certain."],
          ["Giorno: Map routes double-checked on the sunlit bridge.", "Giorno: Warm harbor glow and shared resolve—ready for whatever awaits tomorrow."],
        ],
      },
    },
  },
];

export default family;
