import { createVividFamily } from "./create-vivid-family.js";

const family = createVividFamily({
  id: "saint-seiya-gold",
  signaturePrefix: "ssg",
  names: {
    zh: "圣斗士 · 黄金十二宫",
    en: "Saint Seiya · Golden Sanctuary"
  },
  phrases: {
    zh: [
      [
        "艾欧里亚：让这一拳像闪电一样。",
        "艾欧里亚：狮子的勇气，不会退让。"
      ],
      [
        "沙加：静下心，感受小宇宙。",
        "沙加：闭上双眼，也能看见星光。"
      ],
      [
        "穆：圣衣也需要细心照料。",
        "穆：修好这片护甲，再出发。"
      ]
    ],
    en: [
      [
        "Aiolia: Let this fist strike like lightning.",
        "Aiolia: A lion never yields."
      ],
      [
        "Shaka: Be still. Feel your Cosmos.",
        "Shaka: Even closed eyes can see starlight."
      ],
      [
        "Mu: Every Cloth needs careful tending.",
        "Mu: One more repair before we go."
      ]
    ]
  },
  light: {
    paper: "#FBF3E3",
    vividPaper: "#F6EBD6",
    ink: "#3C3043",
    brand: "#79502A",
    brandText: "#FFFFFF",
    signature: "#8B526E",
    deepAccent: "#947329",
    success: "#527452",
    error: "#B04750",
    warning: "#92681C"
  },
  dark: {
    ground: "#141221",
    vividPaper: "#19152A",
    text: "#F4EBD8",
    brand: "#E4BE72",
    brandText: "#2B2031",
    signature: "#C7A1E1",
    deepAccent: "#EDCA83",
    success: "#9CC9A1",
    error: "#EF989C",
    warning: "#E4BE72"
  }
});

family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(42vw, 520px, 54vh)";
family.decor.wallpaperPosition = "right 32px bottom 20px";
family.decor.heroTranslate = "calc(-0.35 * min(42vw, 520px, 54vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(42vw, 520px, 54vh) - 64px)";

family.originalArtworkNames = { zh: "黄金圣殿", en: "Golden Hall" };
family.artworks = [
  {
    id: "jamir-sala",
    names: { zh: "嘉米尔与双树", en: "Jamir & Twin Sala" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["艾欧里亚：连细小的圣衣裂痕在穆手中也会重新焕发光芒。", "艾欧里亚：沙罗双树落花之时，整个夜晚都跟着静下来了。"],
          ["沙加：尘世的器物经过虔诚修补，也似心镜重明。", "沙加：双树花雨悄落，于圆光静定中观照无边星海。"],
          ["穆：一点星尘微光顺着指尖融进肩甲，护具又稳固如初了。", "穆：那轮金环清辉里，浮躁的杂念也自然散去。"],
        ],
        en: [
          ["Aiolia: Even the finest crack shines new again under Mu's care.", "Aiolia: Beneath the falling Sala blossoms, the whole night turns still."],
          ["Shaka: Mended with patience, even golden armor reflects inner clarity.", "Shaka: Golden petals drift softly while mind rests in tranquil radiance."],
          ["Mu: Gentle stardust woven into bronze and gold restores every seam.", "Mu: That golden halo silences every stray ripple in the night."],
        ],
      },
    },
  },
  {
    id: "leo-sagittarius",
    names: { zh: "狮子宫与金箭", en: "Leo & Golden Arrow" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["艾欧里亚：迎着狮子宫晨光走下石阶——守住这一关的信念从未动摇。", "艾欧里亚：哥哥留下的黄金翼张开时，这一箭绝不会偏离正道！"],
          ["沙加：阳光披拂的白氅之后，是狮子毫无畏惧的澄澈本心。", "沙加：星光凝聚于弓弦之上，射穿迷雾。"],
          ["穆：艾欧里亚的背影，越来越像当年那位温柔又坚定的兄长了。", "穆：闪耀双翼的射手黄金箭，永远为同伴照亮夜路。"],
        ],
        en: [
          ["Aiolia: Morning sunbeams across Leo's steps—my resolve never wavers.", "Aiolia: Golden wings spread wide—this arrow pierces straight through night!"],
          ["Shaka: Bright sunbeams frame a lion heart free of hesitation.", "Shaka: Starlight drawn taut along the golden bow dispels all shadow."],
          ["Mu: Carrying that sunlit mantle, Aiolia walks just like his brother.", "Mu: Sagittarius's golden wings illuminate the path for all twelve houses."],
        ],
      },
    },
  },
  {
    id: "sanctuary-zodiac",
    names: { zh: "晨栏与星钟", en: "Terrace & Zodiac Clock" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["艾欧里亚：晨风掠过圣域白栏，卡妙与米罗一静一动各有气象。", "艾欧里亚：十二宫星钟正高悬夜空，穆，一起守到天明吧！"],
          ["沙加：水瓶之沉静与天蝎之炽烈，在白昼栏前相映成趣。", "沙加：星辰十二宫轮转如常，清夜无声却万象昭然。"],
          ["穆：难得看见那两位在晨海微风里并肩远眺。", "穆：金钟星轮之下，我们的黄金圣衣随时响应召唤。"],
        ],
        en: [
          ["Aiolia: Still frost and bright fire sharing the morning sea breeze.", "Aiolia: Under the glowing Zodiac Clock, Mu and I keep watch till dawn!"],
          ["Shaka: Aquarius poise beside Scorpio spark beneath Aegean blue sky.", "Shaka: The twelve houses turn steadily in silent golden starlight."],
          ["Mu: A calm morning overlook before duty calls at the marble steps.", "Mu: Below the celestial clock, our Gold Cloths stand ready together."],
        ],
      },
    },
  },
];

export default family;
