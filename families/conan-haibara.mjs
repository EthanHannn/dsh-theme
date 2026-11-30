import { createVividFamily } from "./create-vivid-family.js";

// Sage cloth, auburn hair and amber glass: a quiet day off / a late lab night.
const family = createVividFamily({
  id: "conan-haibara",
  signaturePrefix: "haibara",
  names: { zh: "名侦探柯南 · 灰原哀 · 琥珀微光", en: "Detective Conan · Ai Haibara · Amber Quiet" },
  phrases: {
    // Original lines for the coffee, research and kitten companions, in order.
    zh: [
      ["灰原：咖啡还温着，先坐一会儿。", "灰原：下过雨，空气倒是清爽了。", "灰原：今天也留一点时间给自己。", "灰原：不必每件事都急着找答案。"],
      ["灰原：假设不错，证据呢？", "灰原：这个细节，再核对一次。", "灰原：别熬太晚，明天还要继续。", "灰原：慢一点，记录要写清楚。"],
      ["灰原：轻一点，它刚睡着。", "灰原：它好像很喜欢这里。", "灰原：看来今天得陪它一会儿。", "灰原：嘘，休息时间。"],
    ],
    en: [
      ["Haibara: The coffee's still warm. Sit awhile.", "Haibara: The rain left the air so clear.", "Haibara: Save a little time for yourself.", "Haibara: Some answers can wait."],
      ["Haibara: A good hypothesis. Where's the evidence?", "Haibara: Check that detail once more.", "Haibara: Don't stay up too late.", "Haibara: Take your time with those notes."],
      ["Haibara: Gently. It just fell asleep.", "Haibara: It seems to like it here.", "Haibara: I think I'll keep it company.", "Haibara: Shh. Time for a break."],
    ],
  },
  light: {
    paper: "#F6F7F1", vividPaper: "#EEF2E9", ink: "#293B35",
    brand: "#436A5C", brandText: "#FFFFFF", signature: "#936035",
    deepAccent: "#805438", success: "#3E7059", error: "#B13E4A", warning: "#85621E",
    parameter: "#7B536C", function: "#865C37",
  },
  dark: {
    ground: "#101C1B", vividPaper: "#142321", text: "#E6EEE7",
    brand: "#A1C9B5", brandText: "#16332A", signature: "#DFB17A",
    deepAccent: "#E1BD8D", success: "#A2C9A8", error: "#EE96A1", warning: "#DBBE84",
    parameter: "#C9AEC3", function: "#E1BD8D",
  },
});

family.sortKey = "conan-haibara";
// The green-grey paper needs a brighter secondary label on layered hover fills.
family.dark.textSecondary = "#BDCCC3";
family.decor.wallpaperSize = "min(34vw, 440px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.heroTranslate = "calc(-0.34 * min(34vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(34vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "花房与实验桌", en: "Sunroom & Study" };
family.artworks = [
  {
    id: "cafe-microscope",
    names: { zh: "咖啡窗与显微镜", en: "Café & Microscope" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["灰原：卡其风衣配意式浓缩和浆果小挞，难得偷半天闲。", "灰原：先别急着出结论，先把镜下样本再比对三遍。"],
          ["灰原：窗边这盆鼠尾草倒长得很精神……咖啡要凉了。", "灰原：黄铜显微镜的焦距调好了，今晚就查到这一步。"],
          ["灰原：晒完这会儿午后阳光，精神倒是比想象中好。", "灰原：等试管收好架子，再回去好好睡一觉。"],
        ],
        en: [
          ["Haibara: Trench coat weather, espresso, and a berry tart—nice quiet pause.", "Haibara: Wait for the third slide check before calling that a conclusion."],
          ["Haibara: Even the potted sage on the café table seems unhurried today.", "Haibara: Brass lens aligned clean—one more amber sample before calling it a night."],
          ["Haibara: Afternoon light by the café glass clears the mind.", "Haibara: Rack the vials neatly, then it's time to rest."],
        ],
      },
    },
  },
  {
    id: "rain-bookshelf",
    names: { zh: "绣球雨与书架", en: "Hydrangea & Library" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(30vw, 400px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(30vw, 400px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(30vw, 400px) - 64px)",
      phrases: {
        zh: [
          ["灰原：雨后的绣球开得正好，撑一把透明伞慢慢走也不错。", "灰原：旧药典的夹页笔记记着好几味古方，字迹依然清晰。"],
          ["灰原：湿度刚降下来，适合把风衣领口扣整出门散散步。", "灰原：一盏黄铜烛台陪着翻完这一章，效率比想象中更高。"],
          ["灰原：看路边那丛蓝紫绣球，倒像替雨天留了点小色彩。", "灰原：合上书脊吹熄蜡烛——明天早起继续比对。"],
        ],
        en: [
          ["Haibara: Fresh blue hydrangeas after rain—a clear umbrella suits the street.", "Haibara: Old botanical field notes stay legible even a century later."],
          ["Haibara: Crisp post-rain air makes walking in a camel coat pleasant.", "Haibara: Warm candlelight makes a dense reference volume surprisingly restful."],
          ["Haibara: A small splash of sky-blue petals brightens the grey pavement.", "Haibara: Bookmark placed cleanly—sleep first, analyze again tomorrow."],
        ],
      },
    },
  },
  {
    id: "bench-balcony",
    names: { zh: "樱椅与夜茶", en: "Park Bench & Night Tea" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["灰原：风吹起花瓣落上长椅，连带着下午茶时光也轻了不少。", "灰原：夜里阳台还是有些凉，裹好格纹围巾抱杯热茶刚刚好。"],
          ["灰原：帆布袋收在手边，今天不用看表赶任何行程。", "灰原：星光下的住宅区那么安静……明天应该也是好天气。"],
          ["灰原：慢点蹭过来，它好像特别认得我的掌心呢。", "灰原：茶气还在轻轻冒着白烟——今天辛苦了。"],
        ],
        en: [
          ["Haibara: Cherry petals along the wooden bench make the afternoon feel weightless.", "Haibara: Tartan wool scarf and a steaming mug make cool balcony air cozy."],
          ["Haibara: Tote bag tucked neatly beside me—no deadlines this hour.", "Haibara: Quiet starry neighborhood outside; tomorrow looks calm too."],
          ["Haibara: Easy, little tabby—you remember who brought treats yesterday.", "Haibara: Warm steam rising gently in the moonlight. Good night."],
        ],
      },
    },
  },
];

export default family;
