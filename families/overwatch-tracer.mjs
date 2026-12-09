import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines in sidebar companion order:
// Tracer, Mercy, Winston, Bastion & Ganymede.
const family = createVividFamily({
  id: "overwatch-tracer",
  signaturePrefix: "overwatch",
  names: { zh: "守望先锋", en: "Overwatch" },
  phrases: {
    zh: [
      ["猎空：别眨眼，我这就闪回来！", "猎空：晚风不错，喝完这杯热咖啡再出发。"],
      ["天使：注意安全，别冲太快哦。", "天使：状态良好，需要支援随时叫我。"],
      ["温斯顿：时空加速器读数稳定，继续保持！", "温斯顿：今晚的路线我都标好了。"],
      ["堡垒：哔——嘟嘟！（妮妮轻轻啄了啄肩甲）", "堡垒：嘟——哔！（小黄鸟展开翅膀打招呼）"],
    ],
    en: [
      ["Tracer: Blink and you'll miss me!", "Tracer: Nice evening breeze—one warm coffee before we head out."],
      ["Mercy: Stay safe out there, love.", "Mercy: Vitals look steady. Call if you need backup."],
      ["Winston: Chronal accelerator readings look solid!", "Winston: I've charted the route for tonight."],
      ["Bastion: Beep-boop! (Ganymede chirps happily on its shoulder)", "Bastion: Dwee-boop! (The little yellow bird flutters hello)"],
    ],
  },
  light: {
    paper: "#F6F5F0",
    vividPaper: "#EFECE4",
    ink: "#262B35",
    brand: "#2A6196",
    brandText: "#FFFFFF",
    signature: "#C46312",
    deepAccent: "#9E5313",
    success: "#356F54",
    error: "#B53844",
    warning: "#945E16",
  },
  dark: {
    ground: "#121824",
    vividPaper: "#182030",
    text: "#EEF2F7",
    brand: "#82BEF5",
    brandText: "#101E30",
    signature: "#F5A345",
    deepAccent: "#F5A345",
    success: "#7ECBA3",
    error: "#F58B94",
    warning: "#F0C36B",
  },
});

family.dark.textSecondary = "#B2BCCB";

// 全四景统一按真实图片宽高比做高度限幅，避免竖图过高或宽图失衡。
family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))) calc(-1 * min(7vh, 72px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1))) - 64px)";
family.decor.composerState = {
  light: { line: "#C46312", shimmer: "#2A7EB5" },
  dark: { line: "#F5A345", shimmer: "#5CE0FF" },
};
family.decor.placeholders = {
  zh: "国王大道的钟声刚敲响，说说现在要冲刺哪项任务…",
  en: "King's Row chimes just rang — what mission are we blinking into…",
};
family.decor.deliverableSeal = {
  zh: "守望档案",
  en: "OVERWATCH",
  light: "#9E5313",
  dark: "#F5A345",
};

// 守望先锋折翼双人字纹徽：非圆形切角翼盾轮廓 + 顶部双裂琥珀翼冠 + 钛白上扬双人字锋 + 底部青蓝时空核心，浅深双版确保四面高对比。
const overwatchMark = ({ amberHi, amberDeep, wingHi, wingDeep, core, edge }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<linearGradient id="oa" x1="15%" y1="5%" x2="85%" y2="90%">` +
  `<stop offset="0%" stop-color="${amberHi}"/>` +
  `<stop offset="100%" stop-color="${amberDeep}"/>` +
  `</linearGradient>` +
  `<linearGradient id="ow" x1="20%" y1="10%" x2="80%" y2="95%">` +
  `<stop offset="0%" stop-color="${wingHi}"/>` +
  `<stop offset="100%" stop-color="${wingDeep}"/>` +
  `</linearGradient>` +
  `</defs>` +
  `<path d="M10.45 2.7L3.85 6.05L1.85 11.45L4.95 12.25L6.55 8.15L10.75 6.05Z" fill="url(#oa)" stroke="${edge}" stroke-width=".9" stroke-linejoin="round"/>` +
  `<path d="M13.55 2.7L20.15 6.05L22.15 11.45L19.05 12.25L17.45 8.15L13.25 6.05Z" fill="url(#oa)" stroke="${edge}" stroke-width=".9" stroke-linejoin="round"/>` +
  `<path d="M3.15 13.35L6.35 19.35L12 22.05L17.65 19.35L20.85 13.35L17.45 14.05L15.45 17.25L12 18.85L8.55 17.25L6.55 14.05Z" fill="url(#ow)" stroke="${edge}" stroke-width=".9" stroke-linejoin="round"/>` +
  `<path d="M7.55 16.45L11.25 8.15V12.55L9.55 16.45Z" fill="url(#ow)" stroke="${edge}" stroke-width=".85" stroke-linejoin="round"/>` +
  `<path d="M16.45 16.45L12.75 8.15V12.55L14.45 16.45Z" fill="url(#ow)" stroke="${edge}" stroke-width=".85" stroke-linejoin="round"/>` +
  `<path d="M12 13.95L13.55 15.65L12 17.35L10.45 15.65Z" fill="${core}" stroke="${edge}" stroke-width=".65" stroke-linejoin="round"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "守望先锋", en: "Overwatch" },
  subtitle: { zh: "英雄集结", en: "Heroes Assemble" },
  mark: {
    light: overwatchMark({
      amberHi: "#FFB443", amberDeep: "#D97014",
      wingHi: "#FFFFFF", wingDeep: "#CDD8E6",
      core: "#46D6FF", edge: "#1B2638",
    }),
    dark: overwatchMark({
      amberHi: "#FFC561", amberDeep: "#EA8324",
      wingHi: "#FFFFFF", wingDeep: "#D7E4F2",
      core: "#6EE4FF", edge: "#131C2B",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "时空闪现，即刻驰援",
    en: "Blink fast, arrive on time",
  },
  ambient: {
    kind: "hearth-embers",
    light: {
      motes: ["#2594C8", "#D9731A", "#58B8E0", "#E69B38"],
      star: "#C46312",
      alpha: 0.42,
    },
    dark: {
      motes: ["#5CE0FF", "#F5A345", "#82BEF5", "#FFD08A"],
      star: "#6CE4FF",
      alpha: 0.5,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #E3841C, #B65A0F)",
    shadow: "0 2px 8px rgba(182, 90, 15, 0.30)",
  },
  dark: {
    background: "linear-gradient(135deg, #F5A345, #C46B16)",
    shadow: "0 2px 10px rgba(245, 163, 69, 0.30)",
  },
  // 向上箭锋 + 底部双人字推进翼，以守望琥珀橙作主色，与停止红明显区分。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.4L14.2 8.0L12.75 9.4L10 6.55V11.5H8V6.55L5.25 9.4L3.8 8.0L9 2.4Z" fill="#FFFFFF"/>` +
    `<path d="M5.6 13.7L9 11.45L12.4 13.7L11.55 15.1L9 13.45L6.45 15.1L5.6 13.7Z" fill="#D8F6FF"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡双人字翼、战术准星放大镜、六边形护盾核心与任务卷宗夹。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path d="M5.6 8.9 8 5.6l2.4 3.3"/><path d="M6.8 9.8 8 8.1l1.2 1.7"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.6" cy="6.6" r="4.8"/><path d="m10.2 10.2 4.3 4.3"/><path stroke-width=".75" d="M6.6 3.5v1.3m0 3.6v1.3M3.5 6.6h1.3m3.6 0h1.3"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<path d="M8 2.1 13.1 5v6L8 13.9 2.9 11V5L8 2.1Z"/><path fill="currentColor" stroke="none" d="M8 5.4 9.7 8 8 10.6 6.3 8 8 5.4Z"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.2V2.2h5l2.6 2.6v4.4M9.2 2.2V5h2.6M6.1 7.2 8 5.7l1.9 1.5M2.3 8.5l5.7 2.6 5.7-2.6v5.4H2.3Z"/>'),
};

family.originalArtworkNames = { zh: "国王大道闪现", en: "King's Row Blink" };
family.legacyFamilies = [
  { id: "overwatch-mercy", artwork: "hanamura-blossoms" },
];
family.artworks = [
  {
    id: "hanamura-blossoms",
    names: { zh: "花村樱下", en: "Hanamura Blossoms" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1))) - 64px)",
      composerState: {
        light: { line: "#C45B7A", shimmer: "#C89524" },
        dark: { line: "#F598B5", shimmer: "#FAD064" },
      },
      placeholders: {
        zh: "花村樱风正静，把需要细心梳理的事交给这里吧…",
        en: "Quiet blossoms at Hanamura — share what needs careful attention…",
      },
      hero: {
        headline: {
          zh: "落樱听风，守护相随",
          en: "Falling petals, steady watch",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            drift: "down",
            motes: ["#DF7FA0", "#D49B2A", "#3A9A6C", "#EFA7BE"],
            star: "#C89524",
            alpha: 0.42,
          },
          dark: {
            drift: "down",
            motes: ["#FF9EC0", "#FAD264", "#6CE0A4", "#FFE299"],
            star: "#FAD264",
            alpha: 0.48,
          },
        },
      },
      phrases: {
        zh: [
          ["猎空：花村的樱花真好看，可惜我跑得太快总撞花瓣！", "猎空：灯笼亮起来的时候最安静啦。"],
          ["天使：英雄不朽，但今晚还是早点休息吧。", "天使：护臂微调好了，别再硬撑了。"],
          ["温斯顿：古老庭院的静谧氛围很有助于思考。", "温斯顿：记录好观测笔记再返航。"],
          ["堡垒：嘟——！（一片樱花落在了妮妮头顶）", "堡垒：哔哔……（安静地听着风声与虫鸣）"],
        ],
        en: [
          ["Tracer: Hanamura's blossoms are lovely—even at full sprint!", "Tracer: Everything feels so calm once the lanterns glow."],
          ["Mercy: Heroes never die, yet even heroes need rest.", "Mercy: Forearm bracer calibrated—take it easy tonight."],
          ["Winston: A quiet courtyard does wonders for clear thinking.", "Winston: Let's log our notes before heading back."],
          ["Bastion: Dwee! (A pink cherry petal lands on Ganymede)", "Bastion: Beep... (Listening quietly to the evening breeze)"],
        ],
      },
    },
  },
  {
    id: "watchpoint-gibraltar",
    names: { zh: "直布罗陀整备", en: "Watchpoint Gibraltar" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(37vw, 470px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.32 * min(37vw, 470px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(37vw, 470px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1))) - 64px)",
      composerState: {
        light: { line: "#2A6196", shimmer: "#C47A18" },
        dark: { line: "#68C4F8", shimmer: "#F5B04C" },
      },
      placeholders: {
        zh: "直布罗陀全息图已点亮，先从哪组坐标或方案查起…",
        en: "Gibraltar holo-globe is online — which coordinates shall we check first…",
      },
      hero: {
        headline: {
          zh: "星图校定，整备启航",
          en: "Charts aligned, ready to launch",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#1E8CC8", "#D4821E", "#4AB6E8", "#78C4EA"],
            star: "#2A6196",
            alpha: 0.42,
          },
          dark: {
            motes: ["#52D8FF", "#F5B04C", "#82BEF5", "#AEEBFF"],
            star: "#6CE4FF",
            alpha: 0.5,
          },
        },
      },
      phrases: {
        zh: [
          ["猎空：温斯顿，护盾修好了吗？我来帮你测试！", "猎空：全息地球亮起来真帅！"],
          ["天使：实验做到一半也记得按时吃饭哦。", "天使：小美，热茶已经帮你们泡好啦。"],
          ["温斯顿：嗯……有人说花生酱吗？", "温斯顿：这个世界需要更多英雄，先从核对坐标开始。"],
          ["堡垒：哔嘟嘟！（好奇地盯着转动的全息地球）", "堡垒：嘟——哔！（雪球和妮妮在空中转了个圈）"],
        ],
        en: [
          ["Tracer: Barrier ready, Winston? I'll volunteer for a test run!", "Tracer: That holographic globe looks brilliant!"],
          ["Mercy: Remember to take a meal break between experiments.", "Mercy: Hot tea is ready whenever you finish those notes."],
          ["Winston: Hmm... did someone say peanut butter?", "Winston: The world could always use more heroes—let's check the coordinates."],
          ["Bastion: Beep-boop! (Watching the spinning hologram in awe)", "Bastion: Dwee-beep! (Snowball and Ganymede circle overhead)"],
        ],
      },
    },
  },
  {
    id: "honor-and-watch",
    names: { zh: "荣耀与守望", en: "Honor and Watch" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(39vw, 495px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.32 * min(39vw, 495px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(39vw, 495px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1))) - 64px)",
      composerState: {
        light: { line: "#B87E1A", shimmer: "#2D8A58" },
        dark: { line: "#F4C252", shimmer: "#64E096" },
      },
      placeholders: {
        zh: "护盾已展开、节拍也拉满，直接说出你的目标吧…",
        en: "Barrier up and rhythm set — call out today's objective…",
      },
      hero: {
        headline: {
          zh: "举盾同行，荣光常在",
          en: "Shield raised, honor unbroken",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#C98A1A", "#2B8FD4", "#2E9E60", "#E6AC34"],
            star: "#B87E1A",
            alpha: 0.42,
          },
          dark: {
            motes: ["#F6C85A", "#62C8FF", "#60E68E", "#FFE299"],
            star: "#F6C85A",
            alpha: 0.5,
          },
        },
      },
      phrases: {
        zh: [
          ["猎空：哈哈，莱因哈特的护盾后面永远最稳妥！", "猎空：卢西奥，把音量再调高一点！"],
          ["天使：大家今天配合得太默契了。", "天使：难得收工，今晚好好庆祝一下吧。"],
          ["温斯顿：团队协作的声学与力场效率都很完美！", "温斯顿：干杯，敬每一位并肩同行的伙伴。"],
          ["堡垒：哔——嘟！（跟着卢西奥的节拍轻轻点头）", "堡垒：嘟嘟！（妮妮停在指尖欢快地唱起歌）"],
        ],
        en: [
          ["Tracer: Always feels safe right behind Reinhardt's barrier!", "Tracer: Turn it up a notch, Lucio!"],
          ["Mercy: Splendid teamwork from everyone today.", "Mercy: Mission complete—time to unwind together."],
          ["Winston: Remarkable barrier and acoustic synergy!", "Winston: Cheers to every teammate standing watch."],
          ["Bastion: Beep-boop! (Bobbing gently to Lucio's beat)", "Bastion: Dwee-dwee! (Ganymede sings cheerfully on its finger)"],
        ],
      },
    },
  },
];

export default family;
