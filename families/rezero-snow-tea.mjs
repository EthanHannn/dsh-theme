import { createVividFamily } from "./create-vivid-family.js";

// 以专属日常场景组织浅深两种活动，简约配对复用同一色板。
const family = createVividFamily({
  "id": "rezero-snow-tea",
  "phrases": {
    "zh": [
      [
        "爱蜜莉雅：雪景和热茶，刚刚好。",
        "爱蜜莉雅：这一杯，可以再慢慢喝。"
      ],
      [
        "蕾姆：茶已经备好了。",
        "蕾姆：托盘很稳，请放心。"
      ],
      [
        "爱蜜莉雅：谢谢，毯子很暖和。",
        "爱蜜莉雅：天晚了，也还想多坐一会儿。"
      ],
      [
        "蕾姆：杯子还空着，要再添一点吗？",
        "蕾姆：壶里的茶还温着。"
      ]
    ],
    "en": [
      [
        "Emilia: Snow outside, warm tea in hand. Perfect.",
        "Emilia: I can take my time with this cup."
      ],
      [
        "Rem: The tea is ready.",
        "Rem: The tray is steady. Please relax."
      ],
      [
        "Emilia: Thank you. This blanket is lovely and warm.",
        "Emilia: It is getting late, but I would like to stay."
      ],
      [
        "Rem: Shall I top up your cup?",
        "Rem: There is still warm tea in the pot."
      ]
    ]
  },
  "light": {
    "paper": "#F7F6FB",
    "vividPaper": "#ECF0F5",
    "ink": "#34344A",
    "brand": "#63508F",
    "brandText": "#FFFFFF",
    "signature": "#315775",
    "deepAccent": "#63508F",
    "success": "#426B5B",
    "error": "#A64462",
    "warning": "#7A5D2A"
  },
  "dark": {
    "ground": "#1B1D2B",
    "vividPaper": "#232637",
    "text": "#F1F0FA",
    "brand": "#C9B5EE",
    "brandText": "#241F34",
    "signature": "#A9D1EC",
    "deepAccent": "#C9B5EE",
    "success": "#ADD4C5",
    "error": "#F0B0C5",
    "warning": "#E7CE9F"
  },
  "signaturePrefix": "rezero-snow-tea",
  "names": {
    "zh": "Re:从零开始的异世界生活 · 雪庭茶约",
    "en": "Re:Zero · Snow Garden Tea"
  }
});

family.sortKey = "rezero-01-snow-tea";
family.light.textSecondary = "#5D6074";
family.dark.textSecondary = "#CDD0E2";
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "雪庭茶约", en: "Snow Garden Tea" };
family.artworks = [
  {
    id: "twins-library",
    names: { zh: "雪院与书库", en: "Manor Twins & Forbidden Library" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.72)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["爱蜜莉雅：清早白石庭院下过新雪，雷姆和拉姆已经开始忙碌啦。", "爱蜜莉雅：提着黄铜烛台陪碧翠丝翻书，书库夜晚也变得暖融融了。"],
          ["蕾姆：篮子里的冬日香草刚好采齐，清晨的庄园安静极了。", "蕾姆：只要爱蜜莉雅大人与碧翠丝大人在书库歇息，随时都可以送去热茶。"],
          ["爱蜜莉雅：姊妹俩并肩站在石阶上的模样，怎么看都叫人安心。", "爱蜜莉雅：碧翠丝怀里的鎏金古籍泛着微光，真是静谧的夜晚啊。"],
          ["蕾姆：姐姐拿鸡毛掸子的样子一如既往从容呢，今天也顺顺利利完成扫除！", "蕾姆：蜡烛不要点太久，夜深了请早点回房间休息吧。"],
        ],
        en: [
          ["Emilia: Fresh morning snow across the manor courtyard—Rem and Ram are already on duty!", "Emilia: Holding a warm brass candle beside Beatrice in the quiet forbidden library."],
          ["Rem: Winter herbs gathered neatly in my basket before the guests wake.", "Rem: Warm tea is always ready whenever Lady Emilia rests among the books."],
          ["Emilia: Seeing both twin maids smiling together makes every winter morning bright.", "Emilia: Gentle gold filigree glow across quiet midnight library shelves."],
          ["Rem: Sister handles her feather duster with effortless poise as always!", "Rem: Don't stay reading by candlelight too late tonight, please."],
        ],
      },
    },
  },
  {
    id: "market-iceflower",
    names: { zh: "王都与冰花", en: "Capital Market & Ice Flowers" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.78)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["爱蜜莉雅：王都街市晒太阳逛一圈，昴手里那只红苹果看着真脆！", "爱蜜莉雅：趁着月光在霜栏边轻抬掌心，让淡蓝冰晶花安静盛开吧。"],
          ["蕾姆：请昴少爷不要再把苹果抛那么高啦，接不住可就浪费了。", "蕾姆：月色下的水晶霜花和帕克，配着露台雪光真是太美了。"],
          ["爱蜜莉雅：布袋里还装了新鲜面包与苹果，回去正好分给大家！", "爱蜜莉雅：微光冰晶跟着帕克轻轻旋转，一点也不冷哦。"],
          ["蕾姆：能看着大家在阳光集市无忧无虑地笑着散步，真好。", "蕾姆：阳台霜露凝重，赏完冰花请披好外衣吧。"],
        ],
        en: [
          ["Emilia: Sunny cobblestone stroll through Lugunica—watch where you toss that bright red appa, Subaru!", "Emilia: Calm crescent moonlight—blooming translucent azure ice flowers softly from open palms."],
          ["Rem: Carelessness with market apples means extra chores later, Subaru-kun!", "Rem: Crystalline frost blossoms glimmering around Lady Emilia look ethereal tonight."],
          ["Emilia: Linen market bag packed full with fresh loaves and fruit—and Puck's stealing a snack!", "Emilia: Puck hovers happily amidst gentle silver-lavender winter sparkles."],
          ["Rem: Peaceful daylight market errands make even busy weeks feel cheerful.", "Rem: Stay warm out on the frosted stone balustrade under midnight stars."],
        ],
      },
    },
  },
  {
    id: "snowman-cocoa",
    names: { zh: "雪人与炉火", en: "Snowman Cider & Fireside Cocoa" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1.05)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["爱蜜莉雅：哼哼～系上紫色小围巾的小雪人，是不是跟帕克一样可爱？", "爱蜜莉雅：壁炉火光暖呼呼的，棉花糖热可可大家一起干杯！"],
          ["蕾姆：托盘上的肉桂热苹果汁刚好端来，爱蜜莉雅大人捏完雪人请暖暖手。", "蕾姆：能和大家围坐柔软抱枕干杯，是最温暖的冬日夜晚。"],
          ["爱蜜莉雅：两颗红果纽扣按上去就大功告成啦——蕾姆也来看看！", "爱蜜莉雅：连帕克都在毛绒靠垫上睡着了，今天玩得真开心。"],
          ["蕾姆：堆完雪人喝杯热饮最舒服不过，小心别烫到舌头哦。", "蕾姆：愿炉火长明，让这个温柔的雪夜一直延续下去。"],
        ],
        en: [
          ["Emilia: There—two berry buttons and a lavender scarf make this little snowman adorable!", "Emilia: Warm hearth glow and marshmallow cocoa—cheers to a cozy winter night!"],
          ["Rem: Spiced hot cider on a wooden tray to warm chilly fingers right away!", "Rem: Sharing steaming cocoa mugs around soft cushions beats the sharpest frost outside."],
          ["Emilia: Look, Rem! I finished the snow-bunny sculpture right beside the path!", "Emilia: Even Puck curled up asleep on the wool cushion beside our glowing table."],
          ["Rem: Sip the warm apple cider slowly while the fresh snow settles quietly.", "Rem: Safe, warm, and together beside the fireplace—the best end to winter."],
        ],
      },
    },
  },
];

export default family;
