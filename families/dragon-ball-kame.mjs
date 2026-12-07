import { createVividFamily } from "./create-vivid-family.js";

// 海沫青、小岛粉屋与橙色道服串联龟仙流的夏日日常。
const family = createVividFamily({
  id: "dragon-ball-kame",
  signaturePrefix: "kame",
  names: { zh: "七龙珠 · 龟仙流夏日", en: "Dragon Ball · Turtle School Days" },
  phrases: {
    // 短句顺序对应悟空、克林、龟仙人与海龟。
    zh: [
      ["悟空：修行完了，能吃饭了吗？", "悟空：今天还能再跑一圈！", "悟空：嘿嘿，这次我可不会输。"],
      ["克林：等等我，别跑那么快！", "克林：一步一步，总会变强的。", "克林：这次换我先来试试。"],
      ["龟仙人：该练的时候练，该休息时休息。", "龟仙人：先把基础练扎实。", "龟仙人：今天的进步，我看到了。"],
      ["海龟：海风正好，慢慢来吧。", "海龟：歇一会儿，也不耽误出发。", "海龟：太阳落山前，记得回来。"],
    ],
    en: [
      ["Goku: Can we eat after training?", "Goku: I've got another lap in me!", "Goku: Hehe, I won't lose this time."],
      ["Krillin: Wait up! Not so fast!", "Krillin: We get stronger one step at a time.", "Krillin: Let me try first this time."],
      ["Roshi: Train well, and rest well too.", "Roshi: Get the basics right first.", "Roshi: I saw your progress today."],
      ["Turtle: A fine sea breeze. Take your time.", "Turtle: A short rest won't hurt.", "Turtle: Be back before sunset."],
    ],
  },
  light: {
    paper: "#F7FAF5", vividPaper: "#EDF5ED", ink: "#263C39",
    brand: "#27685E", brandText: "#FFFFFF", signature: "#A65332",
    deepAccent: "#976443", success: "#426E4D", error: "#AF4050", warning: "#825F1D",
    parameter: "#7D6286", function: "#A65332",
  },
  dark: {
    ground: "#102324", vividPaper: "#132A2B", text: "#E9F5F0",
    brand: "#A3D3C7", brandText: "#163C35", signature: "#F5B17C",
    deepAccent: "#EDCD98", success: "#AFD4AE", error: "#F3A7AE", warning: "#E5CA91",
    parameter: "#D0BCDE", function: "#F5B17C",
  },
});

family.dark.textSecondary = "#C2D6D0";
family.decor.wallpaperSize = "min(40vw, 500px, 50vh)";
family.decor.heroTranslate = "calc(-0.38 * min(40vw, 500px, 50vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(40vw, 500px, 50vh) - 64px)";
family.decor.composerState = {
  light: { line: "#438D80", shimmer: "#DE793D" },
  dark: { line: "#479A8C", shimmer: "#F4BA68" },
};
family.decor.placeholders = {
  zh: "写下今天的修行课题，悟空和克林随时待命…",
  en: "Write today's training task — Goku and Krillin are ready…",
};
family.decor.deliverableSeal = {
  zh: "龟仙流印",
  en: "KAME",
  light: "#9D3F26",
  dark: "#FFAC80",
};

const dragonBallMark = ({ highlight, mid, deep, stroke, strokeOpacity, star, gloss }) => {
  const starAt = (cx, cy) => `<polygon fill="${star}" points="${[
    [0, -2.05], [0.5, -0.69], [1.95, -0.63], [0.81, 0.26], [1.2, 1.66],
    [0, 0.85], [-1.2, 1.66], [-0.81, 0.26], [-1.95, -0.63], [-0.5, -0.69],
  ].map(([dx, dy]) => `${+(cx + dx).toFixed(2)},${+(cy + dy).toFixed(2)}`).join(" ")}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
    `<defs><radialGradient id="g" cx="35%" cy="30%" r="68%">` +
    `<stop offset="0%" stop-color="${highlight}"/>` +
    `<stop offset="54%" stop-color="${mid}"/>` +
    `<stop offset="100%" stop-color="${deep}"/>` +
    `</radialGradient></defs>` +
    `<circle cx="12" cy="12" r="10.2" fill="url(#g)"/>` +
    `<ellipse cx="8.5" cy="6.6" rx="3.1" ry="1.45" transform="rotate(-30 8.5 6.6)" fill="${gloss}" fill-opacity=".78"/>` +
    `<circle cx="6.2" cy="9.5" r=".8" fill="${gloss}" fill-opacity=".55"/>` +
    starAt(9.3, 9.7) + starAt(15.1, 9.7) + starAt(9.3, 15.1) + starAt(15.1, 15.1) +
    `<circle cx="12" cy="12" r="10.2" fill="none" stroke="${stroke}" stroke-opacity="${strokeOpacity}" stroke-width="1.1"/>` +
    `</svg>`;
};
family.decor.brand = {
  title: { zh: "七龙珠", en: "Dragon Ball" },
  subtitle: { zh: "龟仙流夏日", en: "Turtle School Days" },
  mark: {
    light: dragonBallMark({ highlight: "#FFE28A", mid: "#F5A631", deep: "#D86E18", stroke: "#8F400D", strokeOpacity: 0.65, star: "#C63622", gloss: "#FFFBE6" }),
    dark: dragonBallMark({ highlight: "#FFE89A", mid: "#F6B43E", deep: "#D9741B", stroke: "#9A4812", strokeOpacity: 0.62, star: "#BC2E1C", gloss: "#FFFDF0" }),
  },
};
family.decor.hero = {
  headline: {
    zh: "认真修行，尽情生活",
    en: "Train earnestly, live fully",
  },
  ambient: {
    kind: "kame-breeze",
    light: {
      motes: ["#F2A336", "#3E8C7F", "#E67A34", "#FFFFFF"],
      star: "#DE7928",
      cloud: "#F3BD52",
      cloudHighlight: "#FFFDF5",
      alpha: 0.42,
      cloudAlpha: 0.2,
    },
    dark: {
      motes: ["#F7CA6C", "#8AD6C5", "#F4A460", "#FFF6DC"],
      star: "#FFD77A",
      cloud: "#F6C868",
      cloudHighlight: "#FFF3D1",
      alpha: 0.48,
      cloudAlpha: 0.14,
    },
  },
};
family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #F4A535, #DA6624)",
    shadow: "0 2px 8px rgba(218, 102, 36, 0.28)",
  },
  dark: {
    background: "linear-gradient(135deg, #F6BC54, #E0762B)",
    shadow: "0 2px 10px rgba(246, 188, 84, 0.24)",
  },
  // 向上飞升箭锋 + 底部四芒龙珠星火，纯白高对比且一眼可辨发送语义。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.6L14.2 8.2L12.75 9.6L10 6.75V11.9H8V6.75L5.25 9.6L3.8 8.2L9 2.6Z" fill="#FFFFFF"/>` +
    `<path d="M9 12.6L9.55 14.05L11 14.6L9.55 15.15L9 16.6L8.45 15.15L7 14.6L8.45 14.05L9 12.6Z" fill="#FFF7D6"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡四芒星辉、竹节短纹、轨道星芒和信封里的折角纸页。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path fill="currentColor" stroke="none" d="M8 4.65c.26 1.75.6 2.09 2.35 2.35-1.75.26-2.09.6-2.35 2.35-.26-1.75-.6-2.09-2.35-2.35 1.75-.26 2.09-.6 2.35-2.35Z"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.5" cy="6.5" r="4.9"/><path d="m10 10 4.6 4.6"/><path stroke-width=".65" d="m10.8 12.1 1.3-1.3m.2 2.8 1.3-1.3"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<ellipse cx="8" cy="8" rx="6.7" ry="2.8" transform="rotate(45 8 8)"/><ellipse cx="8" cy="8" rx="6.7" ry="2.8" transform="rotate(-45 8 8)"/><path fill="currentColor" stroke="none" d="m8 5.9.62 1.48L10.1 8l-1.48.62L8 10.1l-.62-1.48L5.9 8l1.48-.62Z"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.3V2.2h5l2.6 2.6v4.5M9.2 2.2V5h2.6M6.1 7.05c.65-.5 1.25-.5 1.9 0s1.25.5 1.9 0M2.3 8.5l5.7 2.6 5.7-2.6v5.4H2.3Z"/>'),
};

family.originalArtworkNames = { zh: "海岛修行", en: "Island Training" };
family.artworks = [
  {
    id: "shell-training",
    names: { zh: "龟壳晨练", en: "Turtle Shell Workout" },
    decor: {
      hero: {
        headline: {
          zh: "步履虽沉，终至高远",
          en: "Steady steps reach far",
        },
      },
      placeholders: {
        zh: "背好龟壳，今天先攻克哪一段代码？",
        en: "Shells strapped on — which piece of code are we tackling first?",
      },
      // 横向追跑保留跨步与角色间距，避免套用原群像的竖向比例。
      wallpaperSize: "min(44vw, 620px, calc(55vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      heroTranslate: "calc(-0.38 * min(44vw, 620px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(44vw, 620px) - 64px)",
      phrases: {
        zh: [
          ["悟空：背上龟壳，也能再跑一圈！", "悟空：嘿嘿，这点重量难不倒我。"],
          ["克林：别急，先让我站稳！", "克林：今天一定要追上悟空。"],
          ["龟仙人：重心放低，脚下要稳。", "龟仙人：基本功，可不能偷懒。"],
          ["海龟：这副壳，你们还习惯吗？", "海龟：慢一点，脚步就稳了。"],
        ],
        en: [
          ["Goku: One more lap, shell and all!", "Goku: Hehe, I can handle this weight."],
          ["Krillin: Wait, let me find my balance!", "Krillin: Today I am catching up to Goku."],
          ["Roshi: Lower your center. Keep your footing.", "Roshi: No shortcuts with the basics."],
          ["Turtle: Getting used to those shells?", "Turtle: Slow steps are steady steps."],
        ],
      },
    },
  },
  {
    id: "seaside-fishing",
    names: { zh: "海边垂钓", en: "Seaside Fishing" },
    decor: {
      hero: {
        headline: {
          zh: "海风徐来，静候潮音",
          en: "Sea breeze and quiet patience",
        },
      },
      placeholders: {
        zh: "海风正好，慢慢说说你想解决的问题…",
        en: "Nice sea breeze — take your time and share what you're working on…",
      },
      // 竖向独钓按高度限制，保留鱼竿弧线和水面浮漂。
      wallpaperSize: "min(36vw, 440px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      heroTranslate: "calc(-0.38 * min(36vw, 440px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["悟空：这条鱼，够不够大家吃？", "悟空：鱼漂动啦，快看！"],
          ["克林：这次比谁钓得多！", "克林：嘘，别把鱼吓跑。"],
          ["龟仙人：钓鱼也要有耐心。", "龟仙人：海风不错，再坐一会儿。"],
          ["海龟：这一带，我最熟悉。", "海龟：鱼篓放稳，别让海浪带走。"],
        ],
        en: [
          ["Goku: Is this fish enough for everyone?", "Goku: Look! The float is moving!"],
          ["Krillin: Let us see who catches more!", "Krillin: Shh, do not scare the fish."],
          ["Roshi: Fishing takes patience too.", "Roshi: A fine sea breeze. Stay a little longer."],
          ["Turtle: I know these waters well.", "Turtle: Keep the basket clear of the waves."],
        ],
      },
    },
  },
  {
    id: "watermelon-break",
    names: { zh: "西瓜小憩", en: "Watermelon Break" },
    decor: {
      hero: {
        headline: {
          zh: "忙里偷闲，不负盛夏",
          en: "Rest well, savor the summer",
        },
      },
      placeholders: {
        zh: "切好西瓜了，顺手记下下一步想法吧…",
        en: "Watermelon's sliced — jot down your next idea…",
      },
      // 俯视围坐按草席整体展开，保留人物与中心瓜盘的关系。
      wallpaperSize: "min(40vw, 540px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      heroTranslate: "calc(-0.38 * min(40vw, 540px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(40vw, 540px) - 64px)",
      phrases: {
        zh: [
          ["悟空：练完吃西瓜，最好啦！", "悟空：还能再来一块吗？"],
          ["克林：这块给老师，别都吃光了。", "克林：慢点吃，西瓜籽还没吐呢！"],
          ["龟仙人：休息够了，下午接着练。", "龟仙人：这才像个夏天嘛。"],
          ["海龟：树荫这边，还留着位置。", "海龟：瓜皮记得收好，再去玩。"],
        ],
        en: [
          ["Goku: Watermelon after training is the best!", "Goku: Can I have another slice?"],
          ["Krillin: Save this slice for our teacher.", "Krillin: Slow down. Mind the seeds!"],
          ["Roshi: A good rest, then more practice.", "Roshi: Now this feels like summer."],
          ["Turtle: There is room here in the shade.", "Turtle: Pick up the rinds before you go."],
        ],
      },
    },
  },
];

export default family;
