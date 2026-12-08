import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines in sidebar companion order:
// Harth Stonebrew, Jaina Proudmoore, The Lich King, Sir Finley Mrrgglton.
const family = createVividFamily({
  id: "hearthstone-jaina",
  signaturePrefix: "hearthstone",
  names: { zh: "炉石传说", en: "Hearthstone" },
  phrases: {
    zh: [
      ["哈斯：欢迎回到旅店，炉火正旺呢！", "哈斯：先来一杯麦酒，再抽一张好牌。"],
      ["吉安娜：旅店暖和得很，正好整理法术笔记。", "吉安娜：不急，慢慢推演下一步。"],
      ["巫妖王：寒风挡不住酒馆的炉火。", "巫妖王：哪怕冰霜，也得讲点规矩。"],
      ["芬利：阁下，今天的茶点与牌局都很精彩！", "芬利：失礼了，请先用一杯热茶。"],
    ],
    en: [
      ["Harth: Welcome back! The hearth is warm tonight.", "Harth: Pull up a chair and draw a fresh card."],
      ["Jaina: Cozy enough in here to review my notes.", "Jaina: Take a breath, then plan your next turn."],
      ["Lich King: Even the Northrend chill yields to this fire.", "Lich King: Patience wins the longest match."],
      ["Finley: Splendid company and fine tea today!", "Finley: A proper explorer never skips a warm cup."],
    ],
  },
  light: {
    paper: "#F7F1E5",
    vividPaper: "#F1E8D7",
    ink: "#2D2722",
    brand: "#2B5B8E",
    brandText: "#FFFFFF",
    signature: "#A66A24",
    deepAccent: "#8B5720",
    success: "#3E6E52",
    error: "#AD3B47",
    warning: "#94621D",
  },
  dark: {
    ground: "#151923",
    vividPaper: "#1B212F",
    text: "#F4ECE0",
    brand: "#8EC0F2",
    brandText: "#132032",
    signature: "#E4B86B",
    deepAccent: "#E4B86B",
    success: "#8EC9A3",
    error: "#F28B95",
    warning: "#E6C17A",
  },
});

family.dark.textSecondary = "#B8B2A9";

family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(36vw, 460px, 48vh)";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(36vw, 460px, 48vh)) calc(-1 * min(7vh, 72px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(36vw, 460px, 48vh) - 64px)";
family.decor.composerState = {
  light: { line: "#B37426", shimmer: "#3B78BC" },
  dark: { line: "#E4B86B", shimmer: "#7EC2FF" },
};
family.decor.placeholders = {
  zh: "炉火正旺，坐下来出你的下一张牌吧…",
  en: "Pull up a chair by the hearth and play your next turn…",
};
family.decor.deliverableSeal = {
  zh: "炉石印",
  en: "HEARTH",
  light: "#945C1C",
  dark: "#E8BE72",
};

// 炉石符文石徽标：鎏金铜边、暗石底座与发光奥术蓝漩涡，浅深两套调校明度与描边。
const hearthstoneMark = ({ rimHi, rimMid, rimDeep, rimStroke, stoneHi, stoneMid, stoneDeep, halo, swirlHi, swirlMid, swirlDeep, core }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<linearGradient id="rim" x1="15%" y1="10%" x2="85%" y2="90%">` +
  `<stop offset="0%" stop-color="${rimHi}"/>` +
  `<stop offset="52%" stop-color="${rimMid}"/>` +
  `<stop offset="100%" stop-color="${rimDeep}"/>` +
  `</linearGradient>` +
  `<radialGradient id="stone" cx="42%" cy="36%" r="66%">` +
  `<stop offset="0%" stop-color="${stoneHi}"/>` +
  `<stop offset="60%" stop-color="${stoneMid}"/>` +
  `<stop offset="100%" stop-color="${stoneDeep}"/>` +
  `</radialGradient>` +
  `<linearGradient id="swirl" x1="20%" y1="15%" x2="85%" y2="85%">` +
  `<stop offset="0%" stop-color="${swirlHi}"/>` +
  `<stop offset="55%" stop-color="${swirlMid}"/>` +
  `<stop offset="100%" stop-color="${swirlDeep}"/>` +
  `</linearGradient>` +
  `</defs>` +
  `<circle cx="12" cy="12" r="10.2" fill="url(#rim)" stroke="${rimStroke}" stroke-width="1"/>` +
  `<circle cx="12" cy="12" r="8.1" fill="url(#stone)" stroke="${rimDeep}" stroke-opacity=".75" stroke-width=".7"/>` +
  `<circle cx="12" cy="2.9" r=".62" fill="${rimHi}" fill-opacity=".85"/>` +
  `<circle cx="21.1" cy="12" r=".62" fill="${rimHi}" fill-opacity=".75"/>` +
  `<circle cx="12" cy="21.1" r=".62" fill="${rimHi}" fill-opacity=".75"/>` +
  `<circle cx="2.9" cy="12" r=".62" fill="${rimHi}" fill-opacity=".85"/>` +
  `<path d="M12.2 12.1C12.9 11.4 13.7 12.1 13.3 13C12.7 14.2 10.7 14.1 10.2 12.7C9.5 10.7 11.1 8.8 13.4 9.1C16 9.5 16.8 12.5 15.5 14.8C14 17.3 10.2 17.6 8.1 15.5C5.9 13.3 6.2 9.4 8.8 7.5C11.1 5.9 14.4 6.1 16.3 7.9" fill="none" stroke="${halo}" stroke-opacity=".3" stroke-width="3.2" stroke-linecap="round"/>` +
  `<path d="M12.2 12.1C12.9 11.4 13.7 12.1 13.3 13C12.7 14.2 10.7 14.1 10.2 12.7C9.5 10.7 11.1 8.8 13.4 9.1C16 9.5 16.8 12.5 15.5 14.8C14 17.3 10.2 17.6 8.1 15.5C5.9 13.3 6.2 9.4 8.8 7.5C11.1 5.9 14.4 6.1 16.3 7.9" fill="none" stroke="url(#swirl)" stroke-width="1.8" stroke-linecap="round"/>` +
  `<circle cx="12.2" cy="12" r="1.05" fill="${core}"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "炉石传说", en: "Hearthstone" },
  mark: {
    light: hearthstoneMark({
      rimHi: "#F6D584", rimMid: "#C98B2E", rimDeep: "#7E4E14", rimStroke: "#5E370D",
      stoneHi: "#355078", stoneMid: "#1E2F4C", stoneDeep: "#121D31",
      halo: "#64D4FF", swirlHi: "#DEF9FF", swirlMid: "#62C7FF", swirlDeep: "#2A7EE8", core: "#F0FCFF",
    }),
    dark: hearthstoneMark({
      rimHi: "#FBE09B", rimMid: "#D89A3B", rimDeep: "#8C5819", rimStroke: "#6B4110",
      stoneHi: "#3A5884", stoneMid: "#213454", stoneDeep: "#142038",
      halo: "#7CE0FF", swirlHi: "#ECFCFF", swirlMid: "#78D2FF", swirlDeep: "#3990F4", core: "#FFFFFF",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "炉火正旺，且来一局",
    en: "Warm hearth, fresh draw",
  },
  ambient: {
    kind: "hearth-embers",
    light: {
      motes: ["#D98B2B", "#3B7BC2", "#E6B458", "#B56A20"],
      star: "#C67C22",
      glows: ["#E8AE52", "#4B8DD6"],
      alpha: 0.42,
      glowAlpha: 0.1,
    },
    dark: {
      motes: ["#F2BC63", "#7CC0FA", "#FFE09E", "#D98A36"],
      star: "#FFD77A",
      glows: ["#E4A84B", "#5AA8F5"],
      alpha: 0.5,
      glowAlpha: 0.11,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #3D7AC0, #234E82)",
    shadow: "0 2px 8px rgba(35, 78, 130, 0.3)",
  },
  dark: {
    background: "linear-gradient(135deg, #5395DC, #2F68A8)",
    shadow: "0 2px 10px rgba(83, 149, 220, 0.28)",
  },
  // 向上发送箭锋 + 底部金色法力水晶菱芒，浅深蓝底高对比且贴合炉石法力意象。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.5L14.2 8.1L12.75 9.5L10 6.65V11.6H8V6.65L5.25 9.5L3.8 8.1L9 2.5Z" fill="#FFFFFF"/>` +
    `<path d="M9 12.25L11.2 14.45L9 16.65L6.8 14.45L9 12.25Z" fill="#FFE494"/>` +
    `<path d="M9 13.05L10.2 14.45L9 15.85L7.8 14.45L9 13.05Z" fill="#FFF9E0"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡法力水晶、探险罗盘镜、奥术符环与火漆卷轴封套。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path fill="currentColor" stroke="none" d="M8 4.9 10.1 7.2 8 9.5 5.9 7.2 8 4.9Z"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.7" cy="6.7" r="4.8"/><path d="m10.2 10.2 4.3 4.3"/><path stroke-width=".7" d="M6.7 3.7v1.1M6.7 8.6v1.1M3.7 6.7h1.1M8.6 6.7h1.1"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<circle cx="8" cy="8" r="5.9" stroke-dasharray="9.5 2.8"/><path d="M8 3.3 11.6 8 8 12.7 4.4 8 8 3.3Z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.2V2.2h5.1l2.5 2.5v4.5M9.3 2.2V4.9h2.5M2.3 8.4l5.7 2.7 5.7-2.7v5.5H2.3Z"/><path fill="currentColor" stroke="none" d="M8 5.45 9.35 6.8 8 8.15 6.65 6.8 8 5.45Z"/>'),
};

family.originalArtworkNames = { zh: "旅店炉火", en: "Fireside Tavern" };
family.legacyFamilies = [
  { id: "hearthstone-lich-king", artwork: "frozen-throne" },
];
family.artworks = [
  {
    id: "frost-arcane",
    names: { zh: "冰霜咏唱", en: "Frost & Arcane" },
    decor: {
      composerState: {
        light: { line: "#2E64A3", shimmer: "#78A9F0" },
        dark: { line: "#78B8F7", shimmer: "#C5E4FF" },
      },
      hero: {
        headline: {
          zh: "凝神咏唱，法力自明",
          en: "Focus the mind, shape the arcane",
        },
        ambient: {
          light: {
            motes: ["#3B79C4", "#7C64C4", "#55A6DB", "#B48BE8"],
            star: "#3A74C4",
            glows: ["#6DA8EB", "#9B82E0"],
          },
          dark: {
            motes: ["#82C6FF", "#B79CFF", "#7CE4FF", "#E2F2FF"],
            star: "#A8E0FF",
            glows: ["#59A4F5", "#9B7DF2"],
          },
        },
      },
      placeholders: {
        zh: "翻开奥术典籍，写下你要推演的难题…",
        en: "Open the arcane tome — what spell or problem shall we work through?",
      },
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px, 50vh) - 64px)",
      phrases: {
        zh: [
          ["哈斯：达拉然的法师们总爱点热可可！", "哈斯：小心别把吧台也冻住啦。"],
          ["吉安娜：先理清思路，再凝聚法力。", "吉安娜：灯下静读，胜过盲目施法。"],
          ["巫妖王：肯瑞托的冰霜，倒也算凌厉。", "巫妖王：寒意渐起，正合我意。"],
          ["芬利：悬浮书塔的藏书真叫人大开眼界！", "芬利：水元素先生，请别打湿我的笔记。"],
        ],
        en: [
          ["Harth: Dalaran mages always order something warm!", "Harth: Careful not to frost over the counter."],
          ["Jaina: Clear your mind, then gather your mana.", "Jaina: Quiet study sharpens every spell."],
          ["Lich King: Kirin Tor frost has a keen edge.", "Lich King: A crisp chill suits the night."],
          ["Finley: Dalaran's libraries are simply marvelous!", "Finley: Mind the ink, little water elemental."],
        ],
      },
    },
  },
  {
    id: "frozen-throne",
    names: { zh: "冰冠王座", en: "Frozen Throne" },
    decor: {
      composerState: {
        light: { line: "#2B5D87", shimmer: "#65B6E8" },
        dark: { line: "#69B9F0", shimmer: "#B8EEFF" },
      },
      hero: {
        headline: {
          zh: "霜雪纵烈，心火不熄",
          en: "Steady heart against the frost",
        },
        ambient: {
          light: {
            drift: "down",
            motes: ["#4F93C7", "#7FBCE0", "#A6CBE0", "#326B99"],
            star: "#2F74AD",
            glows: ["#6CB2E0", "#95C9E8"],
            alpha: 0.44,
          },
          dark: {
            drift: "down",
            motes: ["#8FD8FF", "#C4EEFF", "#6AB6E8", "#E6F8FF"],
            star: "#B8F0FF",
            glows: ["#58B2EB", "#8EDBFF"],
            alpha: 0.52,
          },
        },
      },
      placeholders: {
        zh: "寒风渐起，交出棘手任务，一步步拆解…",
        en: "The Northrend wind rises — lay out the tough task and break it down…",
      },
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px, 50vh) - 64px)",
      phrases: {
        zh: [
          ["哈斯：诺森德可真冷，快进屋烤烤火！", "哈斯：哪怕冰冠堡垒的客人也欢迎打一局。"],
          ["吉安娜：面对寒冰，更要守住内心的清醒。", "吉安娜：再凛冽的风雪终会散去。"],
          ["巫妖王：寒冰也需要耐心雕琢。", "巫妖王：冰冠之巅，静候下一场对决。"],
          ["芬利：此处颇有寒意，幸好带了保温茶壶！", "芬利：那头小霜龙看起来精力十足。"],
        ],
        en: [
          ["Harth: Chilly up in Northrend—step by the hearth!", "Harth: Even Citadel guests are welcome for a match."],
          ["Jaina: Stay steady and clear-headed in the cold.", "Jaina: Even the harshest blizzard passes."],
          ["Lich King: Even ice takes patience to shape.", "Lich King: Icecrown awaits the next challenger."],
          ["Finley: Quite brisk up here—good thing I brought hot tea!", "Finley: That little frost wyrm is remarkably spirited."],
        ],
      },
    },
  },
  {
    id: "explorers",
    names: { zh: "寻宝奇兵", en: "League of Explorers" },
    decor: {
      composerState: {
        light: { line: "#A66A24", shimmer: "#3E7A5F" },
        dark: { line: "#E4B86B", shimmer: "#8EC9A3" },
      },
      hero: {
        headline: {
          zh: "展图启程，必有奇遇",
          en: "Unroll the map, seek the wonder",
        },
        ambient: {
          light: {
            motes: ["#C9862A", "#4A8A6A", "#DFB156", "#8F5F26"],
            star: "#B57322",
            glows: ["#E4B65E", "#5A9B7B"],
          },
          dark: {
            motes: ["#F2C46D", "#8AD0A8", "#FFE29C", "#D69745"],
            star: "#FFE08A",
            glows: ["#E6B85C", "#6CB58D"],
          },
        },
      },
      placeholders: {
        zh: "摊开星图与罗盘，今天去探索哪片未知？",
        en: "Unroll the star map — what discovery are we charting today?",
      },
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(40vw, 500px, 48vh)",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.32 * min(40vw, 500px, 48vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(40vw, 500px, 48vh) - 64px)",
      phrases: {
        zh: [
          ["哈斯：探险者协会又带着满箱故事回来了！", "哈斯：雷诺，别把沙子抖进酒桶里。"],
          ["吉安娜：星象图上的奥术坐标很有意思。", "吉安娜：做好标注，旅程才不会迷路。"],
          ["巫妖王：寻宝者倒是一如既往地热闹。", "巫妖王：古老遗迹里，往往藏着真正的秘密。"],
          ["芬利：出发！罗盘指向全新的发现！", "芬利：先喝完这杯茶，我们立刻核对星图。"],
        ],
        en: [
          ["Harth: The Explorers are back with another tall tale!", "Harth: Mind the sand near the ale casks, Reno."],
          ["Jaina: Those celestial coordinates look intriguing.", "Jaina: Careful notes keep any expedition on track."],
          ["Lich King: Treasure hunters are never short on noise.", "Lich King: Ancient ruins rarely keep quiet for long."],
          ["Finley: Tally-ho! The compass points to discovery!", "Finley: One sip of tea, then straight to the star map."],
        ],
      },
    },
  },
];

export default family;
