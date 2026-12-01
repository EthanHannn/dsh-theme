import { createVividFamily } from "./create-vivid-family.js";

const family = createVividFamily({
  id: "dragon-maid",
  signaturePrefix: "dgm",
  names: { zh: "小林家的龙女仆", en: "Miss Kobayashi's Dragon Maid" },
  phrases: {
    zh: [
      ["托尔：蛋包饭做好了，趁热吃吧！", "托尔：小林小姐，午餐交给我吧！"],
      ["托尔：轻一点，康娜已经睡着了。", "托尔：餐盘擦好，今天也辛苦了。"],
      ["艾露玛：先吃一口。", "艾露玛：最后一口，真的。"],
    ],
    en: [
      ["Tohru: Omurice is ready. Enjoy it while it's hot!", "Tohru: Miss Kobayashi, leave lunch to me!"],
      ["Tohru: Quietly now. Kanna is asleep.", "Tohru: Plates dried. You've worked hard today."],
      ["Elma: Just one bite first.", "Elma: Last bite. Really."],
    ],
  },
  light: { paper: "#FFF5E8", vividPaper: "#FCEEDD", ink: "#30323B", brand: "#397B65", brandText: "#FFFFFF", signature: "#C95D43", deepAccent: "#6F4D87", success: "#4D8964", error: "#BF4E49", warning: "#A86D22" },
  dark: { ground: "#10141A", vividPaper: "#131820", text: "#F5EDE2", brand: "#83C9AD", brandText: "#10271F", signature: "#F08A6D", deepAccent: "#D7A7EA", success: "#8ED0A5", error: "#F07C76", warning: "#E7B85C" },
});

family.originalArtworkNames = { zh: "灶间蛋包饭", en: "Kitchen Omurice" };
family.artworks = [
  {
    id: "shopping-balcony",
    names: { zh: "采购与星翼", en: "Shopping Stroll & Starlit Wings" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.8)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["托尔：商店街的大葱和红苹果都很新鲜，今晚加菜啦！", "托尔：晚风里舒展一下双翼，捧着热可可等小林小姐下班。"],
          ["托尔：牵着康娜散步采购，就是最幸福的日常！", "托尔：星光落满阳台，今晚也帮小林小姐把房间暖好。"],
          ["艾露玛：路过商店街我也顺手买了一份奶油面包哦。", "艾露玛：夜风这么舒服，可别把热可可吹凉了。"],
        ],
        en: [
          ["Tohru: Fresh leeks and crisp apples from the morning street—dinner's going to be great!", "Tohru: Stretching my wings under the stars with a steaming mug of hot cocoa."],
          ["Tohru: Walking home hand-in-hand with groceries beats anything else!", "Tohru: Cool midnight breeze on the balcony while keeping the house cozy."],
          ["Elma: I definitely picked up an extra cream bun on the way past that street too!", "Elma: Careful not to let that warm cocoa go cold out under the stars."],
        ],
      },
    },
  },
  {
    id: "bakery-yukata",
    names: { zh: "烘焙与花火", en: "Bakery Treats & Yukata Sparkler" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["托尔：面包店长椅上的草莓可丽饼看起来真诱人呀！", "托尔：牵着康娜逛夏日祭典，团扇和亮晶晶的苹果糖都备齐啦！"],
          ["托尔：多挑一盒小蛋糕带回去给小林小姐当下午茶。", "托尔：浴衣花火闪闪发亮，小心举稳手中的仙女棒哦。"],
          ["艾露玛：唔——松脆的奶油螺管面包果然是世间至高幸福！", "艾露玛：夜市苹果糖看起来超甜……我也好想咬一口！"],
        ],
        en: [
          ["Tohru: Fresh whipped strawberry crepes on the sunny bakery bench—looking good!", "Tohru: Fan and glazed candied apple ready for a bright yukata festival night!"],
          ["Tohru: Better save an extra pastry box for Miss Kobayashi's tea break.", "Tohru: Hold that golden sparkler steady, Kanna—summer festival vibes!"],
          ["Elma: Mm—flaky cream horns from this bakery are pure heaven!", "Elma: Candied festival apples look way too tempting over there!"],
        ],
      },
    },
  },
  {
    id: "laundry-kotatsu",
    names: { zh: "晾衣与暖桌", en: "Balcony Laundry & Warm Kotatsu" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.88)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["托尔：趁着上午阳光足，把小林小姐的白衬衫晒得蓬松干爽！", "托尔：钻进暖桌来碗热腾腾的米饭和蜜橘，冬夜也变暖融融的！"],
          ["托尔：康娜乖乖抱好抱枕，蝴蝶停在衣角边啦。", "托尔：热茶壶已经沏好，大家今天都慢悠悠地歇一会儿吧。"],
          ["艾露玛：晒过太阳的衬衫闻起来真干净呀，下次教我怎么折。", "艾露玛：橘子配暖被桌简直是懒洋洋的终极享受！"],
        ],
        en: [
          ["Tohru: Bright morning sunshine gets Miss Kobayashi's crisp white shirts dry in no time!", "Tohru: Steaming rice bowls, warm green tea, and cozy orange kotatsu evenings!"],
          ["Tohru: Look Kanna, a bright butterfly landed right by our laundry rack.", "Tohru: Plenty of fresh mandarins by the kotatsu—everyone relax tonight!"],
          ["Elma: Sun-dried laundry smells wonderful—and that kotatsu spreads pure peace.", "Elma: Peel one more sweet mandarin under that warm tangerine quilt!"],
        ],
      },
    },
  },
];

export default family;
