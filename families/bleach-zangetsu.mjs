import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines; not quotations from the anime.
const family = createVividFamily({
  "id": "bleach-zangetsu",
  "signaturePrefix": "blz",
  "names": {
    "zh": "死神 · 斩月",
    "en": "Bleach · Zangetsu"
  },
  "phrases": {
    "zh": [
      [
        "一护：想守护的，就握紧手里的刀。",
        "一护：一步一步，越过眼前这一关。"
      ],
      ["魂：今天也轮到我大显身手！", "魂：休息一下，再精神满满地出发！"]
    ],
    "en": [
      [
        "Ichigo: Hold on to what you want to protect.",
        "Ichigo: One step at a time. Keep moving."
      ],
      ["Kon: Time for me to shine!", "Kon: Take a break, then bounce back!"]
    ]
  },
  "light": {
    "paper": "#F4F3F0",
    "vividPaper": "#EEEDE8",
    "ink": "#292E36",
    "brand": "#985020",
    "brandText": "#FFFFFF",
    "signature": "#536984",
    "deepAccent": "#A34E28",
    "success": "#436B60",
    "error": "#B33D47",
    "warning": "#91651F"
  },
  "dark": {
    "ground": "#11161E",
    "vividPaper": "#151C27",
    "text": "#EDF0F4",
    "brand": "#F0AD70",
    "brandText": "#241C18",
    "signature": "#9EBDE5",
    "deepAccent": "#F0AD70",
    "success": "#91C8B3",
    "error": "#FF939B",
    "warning": "#E6C481"
  }
});

// Normalize optical artwork mass across modes; keep the central reading area clear.
family.decor.wallpaperSize = "min(40vw, 520px, 52vh)";
family.decor.wallpaperPosition = "right 32px bottom 20px";
family.decor.heroTranslate = "calc(-0.35 * min(40vw, 520px, 52vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(40vw, 520px, 52vh) - 64px)";

family.originalArtworkNames = { zh: "斩月启程", en: "Zangetsu Awakening" };
family.artworks = [
  {
    id: "karakura-bankai",
    names: { zh: "空座与卍解", en: "Karakura & Bankai" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["一护：放学沿空座河堤散步最轻松，书包再沉也走得快。", "一护：黑衣稳落瓦脊，手中的黑刃绝不会动摇半寸！"],
          ["魂：喂！露琪亚抱这么紧我都快喘不过气啦——但感觉真不错！", "魂：喔哦！这身黑红大氅加灵压气流实在太帅了！"],
        ],
        en: [
          ["Ichigo: Easy walk home along the Karakura riverbank after class.", "Ichigo: Boots steady on the dark roof ridge—this dark blade will not waver!"],
          ["Kon: Hey! Hugging me tight under your arm feels pretty heroic too!", "Kon: Whoa—that billowing crimson-lined coat and wind rush look awesome!"],
        ],
      },
    },
  },
  {
    id: "seireitei-getsuga",
    names: { zh: "石阶与月牙", en: "Seireitei & Getsuga" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["一护：白石阶上碰头整备完，石田那家伙嘴硬其实比谁都靠谱。", "一护：脚步站稳，一记苍蓝月牙弧光干脆利落地劈开夜风！"],
          ["魂：石田的白色装束和一护的阔刀放一起，气场居然这么搭！", "魂：哇啊！那道亮蓝色新月剑波差点把旁边的灰都吹跑了！"],
        ],
        en: [
          ["Ichigo: Pausing on the sunlit stairs—even Uryu keeps his gear spotless.", "Ichigo: Clean footing, one crisp sapphire crescent arc cutting the night air!"],
          ["Kon: Black kimono next to crisp white robes—quite a sharp duo!", "Kon: Watch out! That glowing ice-blue crescent wave packs serious punch!"],
        ],
      },
    },
  },
  {
    id: "porch-rain",
    names: { zh: "廊下与静雨", en: "Porch & Quiet Rain" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["一护：午后木廊晒着太阳抛个大橘子，偷闲喝口气刚刚好。", "一护：雨夜街灯微亮，握刀守在积水石板边，等风停了再走。"],
          ["魂：橘子留我一颗呀！坐木箱上看一护抛橘子，下午超惬意！", "魂：哗……细雨打在灯柱和水面上的倒影好安静，我乖乖看守！"],
        ],
        en: [
          ["Ichigo: Sunny veranda step and a fresh tangerine—nice afternoon breather.", "Ichigo: Quiet night rain under one streetlamp—sword held steady by the puddles."],
          ["Kon: Toss a tangerine my way too! Hanging out on the porch rocks!", "Kon: Raindrops shimmering under golden lamplight feel calm and steady."],
        ],
      },
    },
  },
];

export default family;
