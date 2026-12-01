import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines; not quotations from the source.
const family = createVividFamily({
  "id": "yu-gi-oh",
  "signaturePrefix": "col9",
  "names": {
    "zh": "游戏王 · 决斗之魂",
    "en": "Yu-Gi-Oh! · Heart of the Duel",
  },
  "phrases": {
    "zh": [
      [
        "游戏：相信自己的下一步。",
      ],
      [
        "黑魔术师：专注，力量便会凝聚。",
      ],
    ],
    "en": [
      [
        "Yugi: Believe in your next move.",
      ],
      [
        "Dark Magician: Focus, and power will gather.",
      ],
    ],
  },
  "light": {
    "paper": "#F5EFE2",
    "vividPaper": "#F2EAD8",
    "ink": "#2B2E39",
    "brand": "#76539B",
    "brandText": "#FFFFFF",
    "signature": "#886923",
    "deepAccent": "#886923",
    "success": "#416D57",
    "error": "#AE3B51",
    "warning": "#82611D",
  },
  "dark": {
    "ground": "#1C162E",
    "vividPaper": "#211A35",
    "text": "#FFF8F2",
    "brand": "#CBB1EF",
    "brandText": "#20212B",
    "signature": "#E6CB86",
    "deepAccent": "#E6CB86",
    "success": "#A9D4B8",
    "error": "#FFABBA",
    "warning": "#E5CB8A",
  },
});

// Normalize optical artwork mass across modes; keep the central reading area clear.
family.decor.wallpaperSize = "min(34vw, 450px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 0.72)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(34vw, 450px)) calc(-1 * min(7vh, 72px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(34vw, 450px) - 64px)";

family.originalArtworkNames = { zh: "决斗之魂", en: "Heart of the Duel" };
family.artworks = [
  {
    id: "kamegame-magician",
    names: { zh: "龟游与黑魔导", en: "Kame Game & Dark Magician" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 450px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.76)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 450px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 450px) - 64px)",
      phrases: {
        zh: [
          ["游戏：城之内你看，爷爷的龟之游戏屋玻璃柜里又进了好多稀有好卡！", "游戏：深夜魔法阵金环展开，与我最信赖的伙伴黑魔术师一同抽卡！"],
          ["黑魔术师：白昼在卡片店里攒下的羁绊，正是召唤时最稳的契约。", "黑魔术师：魔导法杖凝聚翠玉星辉，奉我主之命镇守这张决斗台！"],
        ],
        en: [
          ["Yugi: Look, Joey—Grandpa's Kame Game counter got a fresh batch of rare cards!", "Yugi: Golden spell seal beneath midnight sandstone—draw cleanly, Dark Magician!"],
          ["Dark Magician: Warm afternoon bonds behind the card shop become true strength at night.", "Dark Magician: Jade orb staff raised high—standing guard beside my Pharaoh."],
        ],
      },
    },
  },
  {
    id: "bridge-blueeyes",
    names: { zh: "大桥与青眼", en: "Domino Bridge & Blue-Eyes" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.8)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["游戏：海马带着圭平拎着银色手提箱走过童实野大桥，连休假日也在研究新卡吗？", "游戏：摩天楼停机坪上那道纯白银青色全息巨龙展开双翼，果然震撼！"],
          ["黑魔术师：白衣决斗者对力量与秩序的执着，连跨海桥风都吹不散。", "黑魔术师：青眼白龙振翅的冷光划破夜幕——值得敬重的强大对手。"],
        ],
        en: [
          ["Yugi: Kaiba and Mokuba crossing Domino Bridge with that gleaming KC silver briefcase again!", "Yugi: Silver-sapphire wings of Blue-Eyes White Dragon soaring above the midnight helipad!"],
          ["Dark Magician: Sharp focus beside brotherly loyalty along sunlit harbor steel.", "Dark Magician: That proud white dragon hologram radiates relentless duelist pride."],
        ],
      },
    },
  },
  {
    id: "harbor-temple",
    names: { zh: "港湾与神殿", en: "Harbor Friends & Temple Truce" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.84)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["游戏：在海港木栈道和杏子、城之内肩并肩吹着海风吃可丽饼，这就是最好的珍宝！", "游戏：星夜神殿石阶火盆燃起暖光，宿敌亦可收起决斗盘静静同行。"],
          ["黑魔术师：温暖的友情画圆了白昼，古老的敬意守住了黑夜的沉稳。", "黑魔术师：火盆余烬映着黑袍与白衣并立于阶前——真正跨越千年的信赖。"],
        ],
        en: [
          ["Yugi: Harbor boardwalk breezes with Téa and Joey—friends are still the rarest deck card of all!", "Yugi: Warm braziers on starlit Egyptian steps—rivals standing side-by-side with folded Duel Disks."],
          ["Dark Magician: Sweet afternoon laughter along sunny harbor planks guards the light.", "Dark Magician: Even bitter rivalry rests peacefully beneath ancient starlight."],
        ],
      },
    },
  },
];

export default family;
