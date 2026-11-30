import { createVividFamily } from "./create-vivid-family.js";

// Each role keeps its own costume and distinct light/dark daily activities.
const family = createVividFamily({
  id: "doro-chef-hearth",
  signaturePrefix: "doro-chef-hearth",
  names: {
    zh: "咕嘎和 Doro · 厨师 · 暖锅小馆",
    en: "Guga & Doro · Chef Life · Little Hearth Kitchen",
  },
  phrases: {
    zh: [
      [
        "doro～揉圆一点，明天的餐包也会松软。",
        "doro？面团是不是也在偷偷长肚皮？",
      ],
      [
        "doro！第一只小餐包，烤得刚刚好。",
        "doro～掰开看看，里面还暖着呢。",
      ],
      [
        "doro～最后尝一口，盐放得刚好。",
        "doro！忙完一天，也要好好喝碗汤。",
      ],
      [
        "doro～木板擦干净，小馆收工啦。",
        "doro！帽子歪一点点，今天很努力。",
      ],
    ],
    en: [
      [
        "Doro~ Round and soft. A little roll in the making.",
        "Doro? Is this dough growing a tiny belly too?",
      ],
      [
        "Doro! Our first little roll is just right.",
        "Doro~ Break it open. Still warm inside.",
      ],
      [
        "Doro~ One last taste. Just enough salt.",
        "Doro! A busy day deserves a warm bowl.",
      ],
      [
        "Doro~ Board wiped. Kitchen closed for today.",
        "Doro! A slightly crooked hat after a busy day.",
      ],
    ],
  },
  light: {
    paper: "#F8F2E9",
    vividPaper: "#EDE2D1",
    ink: "#493D30",
    brand: "#68533A",
    brandText: "#FFFFFF",
    signature: "#6B442E",
    deepAccent: "#68533A",
    success: "#3F7058",
    error: "#A24C5E",
    warning: "#7D5B25",
  },
  dark: {
    ground: "#2C2A26",
    vividPaper: "#413B32",
    text: "#F6EFDF",
    brand: "#D6C39D",
    brandText: "#2C2A26",
    signature: "#F1CCA4",
    deepAccent: "#D6C39D",
    success: "#B1D7B7",
    error: "#F1AABB",
    warning: "#ECD49B",
  },
});

family.sortKey = "guga-doro-07-chef-01-hearth";
family.light.textSecondary = "#655746";
family.dark.textSecondary = "#DBD0BA";
// Match apparent head scale while keeping each mode's own pose and story.
family.decor.wallpaperSize = "min(32vw, 460px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)), max(250px, calc((100vw - 1160px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 16px bottom 12px";
family.decor.heroTranslate = "calc(-0.3 * min(32vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(32vw, 460px) - 64px)";
family.originalArtworkNames = { zh: "揉面暖汤", en: "Dough & Soup" };

// 四组厨师小馆日常共用暖色纸面、文件夹与侧栏伙伴。
family.artworks = [
  {
    id: "herb-oven",
    names: { zh: "香草烤炉", en: "Herb & Brick Oven" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～清晨踩上小木凳，剪一篮带露水的迷迭香。", "doro！红砖烤炉刚预热好，面香飘满整间小馆。"],
          ["doro？这盆小番茄也红透了，挑几颗点缀餐盘。", "doro～木铲一托，两只金黄酥脆的欧包稳稳出炉！"],
          ["doro～小铁壶在花盆旁歇着，香草味比昨天还浓。", "doro！炉火暖融融的，烤出脆壳的声音最治愈。"],
          ["doro～陶盆摆整齐，小馆的清晨充满阳光。", "doro！关上窑门歇口气，今晚面包管够啦。"],
        ],
        en: [
          ["Doro~ Up on the step stool for fresh morning rosemary.", "Doro! The red brick oven is glowing warm tonight."],
          ["Doro? These cherry tomatoes are bright ripe today.", "Doro~ Two crusty golden loaves slid right off the peel!"],
          ["Doro~ A little watering can keeps every herb perky.", "Doro! Crackling crust straight out of cozy brick heat."],
          ["Doro~ Pots lined up neatly in morning sun.", "Doro! Brick hearth humming nicely for dinner service."],
        ],
      },
    },
  },
  {
    id: "crepe-ramen",
    names: { zh: "煎饼拉面", en: "Crepe & Ramen" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～推开奶油棚的小餐车，清晨第一张薄饼翻面成功！", "doro！挂起蓝门帘和纸灯笼，暖呼呼的深夜拉面摊开张。"],
          ["doro！蓝莓和蜂蜜罐准备好了，甜味刚刚好。", "doro～溏心蛋和葱花铺满一碗，先暖胃再慢慢聊。"],
          ["doro～铁锅轻颠一下，金黄蛋皮卷起一整天的元气。", "doro！大骨汤冒着热气，路过的小夜风也不冷了。"],
          ["doro～小木轮吱呀呀停稳，街角甜甜的香气散开啦。", "doro！瓷碗递过去，今晚辛苦的你请慢用。"],
        ],
        en: [
          ["Doro~ Cream-awning crepe cart open! First flip nailed!", "Doro! Paper lanterns lit and indigo noren curtains hung."],
          ["Doro! Honey jar and blueberries ready beside the griddle.", "Doro~ Golden noodles, soft egg, and scallions served piping hot."],
          ["Doro~ One happy pan toss for a sunny breakfast wrap.", "Doro! Rich broth steam keeps the evening breeze cozy."],
          ["Doro~ Wooden cart parked steady for cheerful street treats.", "Doro! A warm ceramic bowl to end a busy evening."],
        ],
      },
    },
  },
  {
    id: "tart-cocoa",
    names: { zh: "甜点暖猫", en: "Berry Tart & Cocoa" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～小圆桌铺好啦，给浆果塔挤一圈云朵奶油花。", "doro！坐在炉火台阶捧着肉桂热可可，暖到指尖啦。"],
          ["doro？蓝莓和草莓排排坐，最后这朵糖花挤在哪边好？", "doro～小橘猫在羊毛巾上睡得香香的，动作要轻一点。"],
          ["doro～阳光落在茶杯和花束上，甜点时光刚刚开始。", "doro！提灯点亮台阶，今晚伴着呼噜声慢喝可可。"],
          ["doro！裱花袋收好，第一盘莓果小塔完美登场。", "doro～风铃和书本都在旁守夜，安心歇一会儿吧。"],
        ],
        en: [
          ["Doro~ Marble bistro table set—piping whipped cream swirls!", "Doro! Holding cinnamon hot cocoa by the warm hearth steps."],
          ["Doro? Strawberries and berries lined up just right on top.", "Doro~ Shh, the little ginger kitten is fast asleep on the towel."],
          ["Doro~ Afternoon sun keeps pastries and wildflowers bright.", "Doro! Candlelight and brass lantern glow beside quiet purrs."],
          ["Doro! Piping bag tucked away—fresh berry tartlets ready!", "Doro~ Warm cocoa, stacked books, and gentle hearth peace."],
        ],
      },
    },
  },
];

export default family;
