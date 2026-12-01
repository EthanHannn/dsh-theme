import { createVividFamily } from "./create-vivid-family.js";

// 猫猫辨药与灯下核对药笺形成浅深两段日常。
const family = createVividFamily({
  id: "apothecary-lantern-herbs",
  signaturePrefix: "apothecary-lantern-herbs",
  names: {
    zh: "药屋少女的呢喃 · 药香夜话",
    en: "The Apothecary Diaries · Herbs by Lanternlight",
  },
  phrases: {
    zh: [
      ["猫猫：这片叶子，倒是有点意思。", "猫猫：先闻一闻，再下结论。"],
      ["壬氏：这只香囊，劳烦你看看。", "壬氏：不必着急，我等你的答案。"],
      ["猫猫：药材要分清，事情也一样。", "猫猫：少放一点，反而更合适。"],
      ["壬氏：灯还亮着，慢慢来。", "壬氏：今天的药笺，就整理到这里吧。"],
    ],
    en: [
      ["Maomao: This leaf is rather interesting.", "Maomao: Smell it first. Conclusions can wait."],
      ["Jinshi: Would you take a look at this sachet?", "Jinshi: Take your time. I can wait for your answer."],
      ["Maomao: Sort the herbs. The same goes for thoughts.", "Maomao: Sometimes a little less is just right."],
      ["Jinshi: The lantern is still lit. No need to hurry.", "Jinshi: That is enough sorting for tonight."],
    ],
  },
  light: {
    paper: "#F5F4EB",
    vividPaper: "#EDEFE3",
    ink: "#293B34",
    brand: "#356749",
    brandText: "#FFFFFF",
    signature: "#714B77",
    deepAccent: "#356749",
    success: "#3C6A4C",
    error: "#A83C4F",
    warning: "#79591F",
  },
  dark: {
    ground: "#141D1A",
    vividPaper: "#1D2825",
    text: "#F2EEE4",
    brand: "#ACD3AE",
    brandText: "#141D1A",
    signature: "#D4B8DB",
    deepAccent: "#ACD3AE",
    success: "#ABD2AC",
    error: "#F0A9B6",
    warning: "#E3C486",
  },
});

family.sortKey = "apothecary-01-lantern-herbs";
family.light.textSecondary = "#505D52";
family.dark.textSecondary = "#CDD3C9";
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "药香夜话", en: "Herbs by Lanternlight" };
family.artworks = [
  {
    id: "courtyard-mortar",
    names: { zh: "晒药与研钵", en: "Herb Courtyard & Mortar" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["猫猫：晒干的金盏菊得按品相筛好，小兰别只顾着挥手。", "猫猫：夜深了，趁这盏烛火把鲜草药再磨细三分。"],
          ["壬氏：这竹匾里的药香隔着月亮门都能闻见。", "壬氏：研钵声很稳，不过也别忙到忘了歇息。"],
          ["猫猫：药材放稳晒透才不会走味，每一味都要自己过手。", "猫猫：白瓷研钵衬着烛光刚好，多添两片翠叶试试。"],
          ["壬氏：既然你肯安心坐下来，这盏烛台便留给你慢慢用。", "壬氏：配好这帖药方，今夜也算有所交代。"],
        ],
        en: [
          ["Maomao: Dried chrysanthemums need careful sorting—eyes on the tray, Xiaolan!", "Maomao: Quiet candlelight keeps the pace steady while grinding fresh leaves."],
          ["Jinshi: One can smell those sun-dried herbs clean across the courtyard moon gate.", "Jinshi: Smooth strokes on the mortar—just remember to rest before midnight."],
          ["Maomao: Every dried petal gets checked by hand before going into the drawer.", "Maomao: Clean porcelain bowl under warm candle glow keeps my focus sharp."],
          ["Jinshi: If this table keeps your mind at ease, take all the time you need.", "Jinshi: Finish this blend gently and call it a peaceful night."],
        ],
      },
    },
  },
  {
    id: "peach-lotus-bridge",
    names: { zh: "桃亭与莲桥", en: "Peach Pavilion & Lotus Bridge" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["猫猫：先别急着递茶点，让我闻闻这碗茶里有没有奇怪草木气。", "猫猫：提着药篮过莲池石桥倒挺凉快，就是宫灯太显眼了点。"],
          ["壬氏：桃亭日暖，陪我歇一盏茶的工夫总不算为难你吧？", "壬氏：夜桥风露微寒，跟在灯笼光里慢慢走稳些。"],
          ["猫猫：甜软的桃包配清茶勉强及格——下次能换成干燥药草包吗？", "猫猫：石桥下睡莲都闭上了花瓣，今晚确实适合安心回去。"],
          ["壬氏：只要你愿意多留半刻，亭子里的花果点心我随时吩咐。", "壬氏：竹篮里的夜露药草已经收齐，一路踏着月色回去吧。"],
        ],
        en: [
          ["Maomao: Hold off on the snacks—let me check the aroma of this tea first.", "Maomao: Evening breeze over the lotus bridge feels nice, even under a bright lantern."],
          ["Jinshi: Sunny pavilion and fresh steamed peach buns—hardly a chore, is it?", "Jinshi: Watch your step on the moonlit stones; stay close to the lantern glow."],
          ["Maomao: Tea and peach buns are pleasant enough—though I still prefer rare roots.", "Maomao: Night-blooming lotuses beside the bridge mean it is getting late."],
          ["Jinshi: You are welcome at this balustrade whenever the afternoon sun grows kind.", "Jinshi: Herb basket full and path lit warm—time to walk back calmly."],
        ],
      },
    },
  },
  {
    id: "herb-bed-terrace",
    names: { zh: "药圃与星台", en: "Herb Bed & Starlit Terrace" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["猫猫：石槽里这株酢浆草长得正水灵，拿黄铜剪修几枝收进布袋。", "猫猫：抱着药卷靠在石台吹风，难得抬头看见这么干净的夜色。"],
          ["壬氏：连蝴蝶都落进你挑中的花圃里，看来这批苗木照料得极好。", "壬氏：星台风静，难得见你不再只盯着地上的野草看了。"],
          ["猫猫：采药袋系好蓝绳，明天就能晾出第一批新茶药材。", "猫猫：风把天灯吹远了……偶尔偷闲发一会儿呆也不赖。"],
          ["壬氏：记下今日花圃长势便足够，不必事事都赶在同一天。", "壬氏：夜空清朗如洗，明日的茶香与药方都会顺遂的。"],
        ],
        en: [
          ["Maomao: Crisp wood-sorrel sprigs right in the limestone planter—snip clean with brass shears.", "Maomao: Hugging a medicine scroll on the starry terrace is a rare quiet moment."],
          ["Jinshi: Even butterflies prefer your royal herb beds now.", "Jinshi: Calm midnight sky—you rarely look up from your leaves this long."],
          ["Maomao: Linen pouch tied tight; tomorrow we sun-dry this fresh harvest.", "Maomao: Watching a distant lantern drift past feels unexpectedly peaceful."],
          ["Jinshi: Leave the rest of the garden notes for morning sunlight.", "Jinshi: Under stars this clear, even tomorrow's tedious ledger feels lighter."],
        ],
      },
    },
  },
];

export default family;
