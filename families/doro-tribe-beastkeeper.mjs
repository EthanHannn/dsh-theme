import { createVividFamily } from "./create-vivid-family.js";

// Each role keeps its own costume and distinct light/dark daily activities.
const family = createVividFamily({
  id: "doro-tribe-beastkeeper",
  signaturePrefix: "doro-tribe-beastkeeper",
  names: {
    zh: "咕嘎和 Doro · 魔法部落 · 灵兽营地",
    en: "Guga & Doro · Magical Tribe · Beastkeeper Camp",
  },
  phrases: {
    zh: [
      [
        "doro～抬抬小爪，这颗果子就是奖励。",
        "doro！幼龙今天学会等一等啦。",
      ],
      [
        "doro？软乎乎的小家伙也要喝水。",
        "doro～慢一点，碗沿可不是滑梯。",
      ],
      [
        "doro～月角轻轻碰一下，算打招呼。",
        "doro！你的叶子餐准备好啦。",
      ],
      [
        "doro～翅膀收好，暖窝刚刚铺完。",
        "doro！今天照顾了好多小伙伴。",
      ],
    ],
    en: [
      [
        "Doro~ One little paw up. One little fruit reward.",
        "Doro! Our baby drake learned to wait today.",
      ],
      [
        "Doro? Even little slimes need a drink.",
        "Doro~ Easy. The bowl rim is not a slide.",
      ],
      [
        "Doro~ A gentle antler bump says hello.",
        "Doro! Your leafy supper is ready.",
      ],
      [
        "Doro~ Wings tucked. Your cozy nest is ready.",
        "Doro! So many little friends cared for today.",
      ],
    ],
  },
  light: {
    paper: "#F0F5EF",
    vividPaper: "#E0EBE1",
    ink: "#30483E",
    brand: "#37624F",
    brandText: "#FFFFFF",
    signature: "#684820",
    deepAccent: "#37624F",
    success: "#3F7058",
    error: "#A24C5E",
    warning: "#7D5B25",
  },
  dark: {
    ground: "#202F2B",
    vividPaper: "#30453C",
    text: "#EFF6EA",
    brand: "#B6D6BD",
    brandText: "#202F2B",
    signature: "#EED29D",
    deepAccent: "#B6D6BD",
    success: "#B1D7B7",
    error: "#F1AABB",
    warning: "#ECD49B",
  },
});

family.sortKey = "guga-doro-05-tribe-01-beastkeeper";
family.light.textSecondary = "#4A6155";
family.dark.textSecondary = "#C8DDCE";
// Match apparent head scale while keeping each mode's own pose and story.
family.decor.wallpaperSize = "min(32vw, 460px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)), max(250px, calc((100vw - 1160px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 16px bottom 12px";
family.decor.heroTranslate = "calc(-0.3 * min(32vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(32vw, 460px) - 64px)";
family.originalArtworkNames = { zh: "苔岩抚兽", en: "Mossy Camp" };

// 四组灵兽营地日常共用森绿部落配色、文件夹与侧栏伙伴。
family.artworks = [
  {
    id: "wing-hearth",
    names: { zh: "学飞火塘", en: "First Flight & Tome" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～轻轻托起翠绿小飞龙，一二三，呼扇翅膀试试看！", "doro！靠着暖亮琥珀晶洞翻看兽志，两个小家伙睡得真甜。"],
          ["doro？角兔在蕨叶旁昂起小脑袋，认真替小龙数节拍。", "doro～小龙呼噜、小狮鹫挨着斗篷，夜晚的森林最安心。"],
          ["doro～林间草药和金野果放满藤篮，练飞累了马上补给。", "doro！提灯与晶石柔柔发亮，把今天的灵兽习性记进笔记。"],
          ["doro！小翅膀已经能扇出一阵暖风啦，真了不起！", "doro～热茶端在旁边，伴着两只软乎乎的小睡颜慢慢看书。"],
        ],
        en: [
          ["Doro~ Up you go, little emerald drake—let's practice those wings!", "Doro! Flipping leather beast-lore pages beside glowing amber crystals."],
          ["Doro? Our antlered bunny cheers softly from the mossy fern root.", "Doro~ Both baby dragon and tiny gryphon are fast asleep by the cloak."],
          ["Doro~ Golden woodland berries waiting in our wicker basket.", "Doro! Warm crystal and camp-lantern glow inside the hollow tree."],
          ["Doro! A big happy flutter—our tiny flier is growing stronger!", "Doro~ Quiet bedtime notes next to a steaming glass kettle."],
        ],
      },
    },
  },
  {
    id: "berry-runepool",
    names: { zh: "采果符池", en: "Berries & Rune Pool" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～怀里抱着满满一篮金野果，稳稳走过苔藓独木桥！", "doro！高举琥珀木杖，林间清泉的符文和萤光一起转圈啦。"],
          ["doro？小角兔走在前头探路，小飞龙扑扇着翅膀护航！", "doro～小绿龙仰起头看得目不转睛，星星点点亮满溪池。"],
          ["doro～脚下流水清澈又凉爽，桥上的三叶草绿油油的。", "doro！符石亮起翠绿微光，森林晚风轻轻回应着魔杖。"],
          ["doro！收获满满一篮甜果，回营地大家一起开茶会。", "doro～收起萤光与符阵，祝灵泉今夜好眠。"],
        ],
        en: [
          ["Doro~ Carrying a full willow basket across the mossy log bridge!", "Doro! Raising the amber staff as glowing forest fireflies swirl high."],
          ["Doro? Bunny leads the trail while baby drake flies cheerful scout!", "Doro~ Emerald dragon gazes in awe at the glowing rune spring pool."],
          ["Doro~ Clear creek ripples beneath wildflowers and woodland ferns.", "Doro! Carved moss runestones shimmer softly in emerald starlight."],
          ["Doro! Sweet golden berry harvest ready for everyone back at camp.", "Doro~ Gentle magic circles settle calmly back into the forest."],
        ],
      },
    },
  },
  {
    id: "tent-sparktea",
    names: { zh: "帐篷暖灯", en: "Mortar & Spark Tea" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～帆布小帐篷前用木臼捣香草和甜莓，香气飘满草坪！", "doro！白桦灯串亮起来啦，小飞龙噗地吐出一朵小火花煮茶。"],
          ["doro？小狮鹫探出帆布门帘偷偷瞄，是不是在等果酱点心？", "doro～好乖的小龙，控制住火候正好让陶壶咕嘟响呢。"],
          ["doro～石板台上摆齐草药罐，今天的营地补给手工完成。", "doro！树枝吊灯晃着暖光，和大家围坐苔石聊聊天。"],
          ["doro！香草糊糊捣得又细又香，替伙伴们敷爪子最合适。", "doro～茶香飘散到星光下，灵兽营地暖融融地入睡啦。"],
        ],
        en: [
          ["Doro~ Grinding fresh berries and woodland herbs outside the canvas tent!", "Doro! Helpful little baby drake puffs tiny sparks to warm our kettle."],
          ["Doro? Look at baby gryphon peeking curiously through the tent flap!", "Doro~ Warm amber birch lanterns glowing neatly above mossy hearthstones."],
          ["Doro~ Herbal jars and lavender bundles neatly prepared for camp.", "Doro! Clay teapot bubbling gently beside cozy berry cups."],
          ["Doro! Handcrafted woodland balm ready for our animal friends.", "Doro~ Starry forest camp drifting softly to warm slumber."],
        ],
      },
    },
  },
];

export default family;
