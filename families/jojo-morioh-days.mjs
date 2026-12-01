import { createVividFamily } from "./create-vivid-family.js";

// 角色动作对应侧栏短句，浅深采用独立场景。
const family = createVividFamily({
  id: "jojo-morioh-days",
  signaturePrefix: "jojo-morioh-days",
  names: {
    zh: "JOJO · 杜王町晴日",
    en: "JoJo · Morioh Days",
  },
  phrases: {
    zh: [
      [
        "仗助：头发收拾好，今天也精神点。",
        "仗助：小镇的好天气，别辜负啦。",
      ],
      [
        "疯狂钻石：裂缝接好了，小心拿。",
        "疯狂钻石：慢慢修，总会恢复整齐。",
      ],
      [
        "康一：这一项完成了，真不错！",
        "康一：下一步，我也来帮忙。",
      ],
      [
        "仗助：工具收齐，出门走走。",
        "仗助：忙完一起在街角碰面。",
      ],
    ],
    en: [
      [
        "Josuke: Hair ready. A fresh start.",
        "Josuke: Make the most of this fine day.",
      ],
      [
        "Crazy Diamond: Fixed. Handle it gently.",
        "Crazy Diamond: Piece by piece, it comes together.",
      ],
      [
        "Koichi: One task done. Looking good!",
        "Koichi: I can help with the next step.",
      ],
      [
        "Josuke: Tools packed. Time for a walk.",
        "Josuke: Meet you at the corner after work.",
      ],
    ],
  },
  light: {
    paper: "#F3F8F0",
    vividPaper: "#E2EDDA",
    ink: "#304234",
    brand: "#386647",
    brandText: "#FFFFFF",
    signature: "#5E3568",
    deepAccent: "#386647",
    success: "#356653",
    error: "#AF354D",
    warning: "#81591E",
  },
  dark: {
    ground: "#17241C",
    vividPaper: "#253B2C",
    text: "#F3F1ED",
    brand: "#B0D8AA",
    brandText: "#17241C",
    signature: "#D4BAE4",
    deepAccent: "#B0D8AA",
    success: "#A4D4B5",
    error: "#F7A5B3",
    warning: "#E8C88C",
  },
});

family.sortKey = "jojo-02-morioh-days";
family.light.textSecondary = "#5A565A";
family.dark.textSecondary = "#D0C8D5";
// 保留纵向角色比例，让正文与输入区域保持清晰。
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "街角与夜茶", en: "Street Corner & Evening Tea" };
family.artworks = [
  {
    id: "trattoria-restore",
    names: { zh: "意面与修复", en: "Trattoria Lunch & Restoration" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["仗助：托尼欧先生做的卡普雷塞意面跟冰水，吃完整个人精神百倍——Gureto！", "仗助：晚上散步撞见裂了缝的花灯笼，让疯狂钻石顺手复原成崭新模样！"],
          ["疯狂钻石：Dorara——红白格子餐桌上可容不下半点磕碰。", "疯狂钻石：金漆丝线慢慢接回原来的位置，灯火又能安心亮到天明。"],
          ["康一：听亿泰说光是喝一口那里的矿泉水就爽快得不得了呀！", "康一：仗助总是用温和的替身能力悄悄照顾大家呢。"],
          ["仗助：亿泰别光顾着大口吃西红柿，水留着点慢慢喝！", "仗助：杜王町的傍晚小巷，果然还是亮着灯最让人放心。"],
        ],
        en: [
          ["Josuke: Chef Tonio's spaghetti and caprese salad—one forkful and I'm fired up! Gureto!", "Josuke: Spotted a cracked porcelain lane lantern—Crazy Diamond puts it right back together!"],
          ["Crazy Diamond: Sunlight on red-checkered cotton calls for spotless plating.", "Crazy Diamond: Shimmering rose-gold sparks mend fine ceramic without a scar."],
          ["Koichi: Even Okuyasu swore that simple glass of cold spring water felt miraculous!", "Koichi: Josuke always uses his restoration gently when nobody expects it."],
          ["Josuke: Save room for mozzarella, Okuyasu—this lunch is half the reason we cut class early!", "Josuke: Warm evening lanes look much cozier once every lamp is mended."],
        ],
      },
    },
  },
  {
    id: "rohan-shrine",
    names: { zh: "写生与月阶", en: "Hillside Sketch & Shrine Steps" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["仗助：康一又跑到露伴老师家端茶帮忙啦？我就不上去凑那个热闹了。", "仗助：能跟承太郎先生一边下神社石阶一边聊几句，比什么都踏实！"],
          ["疯狂钻石：沾水钢笔在素描纸上沙沙落线，比我出拳还要快几分。", "疯狂钻石：神社木灯照稳每级青石台阶，夜晚也安安静静。"],
          ["康一：露伴老师蘸水笔起稿的速度快到眼花，茶可千万得稳稳端住！", "康一：两位乔斯达家的前辈一起散步的气场，真让人安心呀。"],
          ["仗助：下次写生记得多给我的飞机头画两笔好评价啊露伴老师！", "仗助：夜风吹过神社鸟居，小镇今夜依然平平安安。"],
        ],
        en: [
          ["Josuke: Koichi's helping serve tea at Rohan's veranda again—I'll happily sit this one out.", "Josuke: Walking down moonlit shrine steps chatting with Jotaro beats rushing any day."],
          ["Crazy Diamond: Swift G-pen strokes flying across crisp cream sketch paper.", "Crazy Diamond: Warm cedar lanterns keep every carved stone step calm at night."],
          ["Koichi: Mr. Rohan sketches at lightning speed—I'd better keep these teacups steady!", "Koichi: Josuke and Mr. Jotaro make the steadiness team in all of Morioh."],
          ["Josuke: Just draw my pompadour properly if I ever end up on your page, Rohan!", "Josuke: Clear moon, peaceful shrine—our town stays in good hands tonight."],
        ],
      },
    },
  },
  {
    id: "seaside-vending",
    names: { zh: "海堤与夜饮", en: "Seaside Walk & Vending Corner" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.88)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["仗助：放学顺着海堤步道搭肩瞎晃悠，吹吹海风笑一笑就够啦！", "仗助：半夜蹲在自动贩卖机红砖墙边各来一罐热玉米浓汤跟热可可，绝配！"],
          ["疯狂钻石：蓝汽水冰得叮当响，最配午后晴朗的海岸线。", "疯狂钻石：贩卖机柔和的夜光，正是小城里最平常却最温暖的角落。"],
          ["康一：拎着书包赶在前面走，听着仗助和亿泰大笑心情也明朗起来了！", "康一：记得帮我也按一罐热麦茶呀，夜里风稍微有点凉。"],
          ["仗助：冰汽水见底前正好聊完今天的新鲜事，明天继续并肩走！", "仗助：亿泰你手里的热可可暖和吧？休息完再回家。"],
        ],
        en: [
          ["Josuke: After-school ocean breeze with Okuyasu and Koichi beats rushing straight home!", "Josuke: Hot canned corn soup and cocoa by the humming midnight vending corner—classic!"],
          ["Crazy Diamond: Chilled blue soda sparkling under crisp sunny coastal clouds.", "Crazy Diamond: Soft pastel machine glow warms up a quiet brick neighborhood lane."],
          ["Koichi: Carrying my bookbag beside these two always turns any walk into a comedy.", "Koichi: Grab me a hot drink from the bottom row too before we head back!"],
          ["Josuke: Laughs down the sunlit seawall—nothing beats days like this in Morioh.", "Josuke: Enjoy that warm cocoa on the curb, Okuyasu—no hurry tonight."],
        ],
      },
    },
  },
];

export default family;
