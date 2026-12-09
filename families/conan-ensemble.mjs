import { createVividFamily } from "./create-vivid-family.js";

// A non-canonical ensemble: a cafe clue-board discussion becomes a moonlit
// calling-card deduction. Conan and Shinichi deliberately share the vignette.
const family = createVividFamily({
  id: "conan-ensemble",
  signaturePrefix: "beika",
  names: { zh: "名侦探柯南 · 米花协奏", en: "Detective Conan · Beika Ensemble" },
  phrases: {
    // Original lines, in asset order: Conan, Ran, Shinichi, Ai, Kogoro, Heiji, Kid.
    zh: [
      ["柯南：线索，就藏在细节里。", "柯南：等一下，还有个地方没想通。", "柯南：把这些线索连起来看看。", "柯南：这次，也一起找出答案吧。"],
      ["小兰：忙完了，记得好好吃饭。", "小兰：别逞强，我也能帮上忙。", "小兰：再晚，也要平安回来。", "小兰：答应的事，可不能忘。"],
      ["新一：先把不可能的情况排除。", "新一：答案应该就在我们眼前。", "新一：再确认一遍时间顺序。", "新一：等我把这件事弄清楚。"],
      ["小哀：大侦探，也该休息一下了。", "小哀：别急着下结论。", "小哀：偶尔听听不同的解释吧。", "小哀：咖啡凉了，可就不好喝了。"],
      ["小五郎：交给名侦探就行了。", "小五郎：咳，这一点我当然想到了。", "小五郎：重要的事，先记下来。", "小五郎：今天也算办成一件大事。"],
      ["平次：喂，这次可别抢跑啊。", "平次：换个角度，再推理一次。", "平次：有意思，我也来试试。", "平次：等忙完了，带你去吃大阪烧。"],
      ["基德：今晚的惊喜，准备好了吗？", "基德：谜底，留到最后一刻。", "基德：请看仔细，别错过细节。", "基德：那么，下次月下再见。"],
    ],
    en: [
      ["Conan: The clue is in the details.", "Conan: Wait. One thing still doesn't fit.", "Conan: Let's connect these clues.", "Conan: Let's find the answer together."],
      ["Ran: Remember to eat when you're done.", "Ran: I can help too, you know.", "Ran: Just make it home safely.", "Ran: Don't forget your promise."],
      ["Shinichi: First, rule out the impossible.", "Shinichi: The answer may be right here.", "Shinichi: Check the timeline once more.", "Shinichi: Let me get to the bottom of this."],
      ["Ai: Even a detective needs a break.", "Ai: Don't jump to conclusions.", "Ai: Try hearing another explanation.", "Ai: Your coffee is getting cold."],
      ["Kogoro: Leave it to the great detective.", "Kogoro: Ahem. I knew that already.", "Kogoro: Write down what matters.", "Kogoro: A good day's work, I'd say."],
      ["Heiji: Hey, no head starts this time.", "Heiji: Look at it from another angle.", "Heiji: Interesting. Let me try.", "Heiji: Okonomiyaki after we're done?"],
      ["Kid: Ready for tonight's surprise?", "Kid: The reveal comes at the very end.", "Kid: Watch closely. Every detail counts.", "Kid: Until our next moonlit meeting."],
    ],
  },
  light: {
    paper: "#F7F9FC", vividPaper: "#EDF2F8", ink: "#28354A",
    brand: "#365B8D", brandText: "#FFFFFF", signature: "#A33F50",
    deepAccent: "#785E43", success: "#426F64", error: "#B53B4F", warning: "#84601C",
    parameter: "#775C90", function: "#95526C",
  },
  dark: {
    ground: "#101B2F", vividPaper: "#142139", text: "#EAF1FB",
    brand: "#A3C5F3", brandText: "#172D4B", signature: "#F0A4B1",
    deepAccent: "#E9C799", success: "#A1CDBD", error: "#F2A2B0", warning: "#E5C690",
    parameter: "#C9BAE7", function: "#E7ACC6",
  },
});

family.dark.textSecondary = "#C1CEDF";
// Seven readable faces need a broad stage and a separate composer column.
family.decor.wallpaperSize = "min(44vw, 560px, 56vh)";
family.decor.heroTranslate = "calc(-0.4 * min(44vw, 560px, 56vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(44vw, 560px, 56vh) - 64px)";
family.decor.composerState = {
  light: { line: "#365B8D", shimmer: "#C4475A" },
  dark: { line: "#8FB9F0", shimmer: "#F29CAC" },
};
family.decor.placeholders = {
  zh: "摊开案卷与线索，写下今天要破解的难题…",
  en: "Spread out the clues — what mystery are we solving today?",
};
family.decor.deliverableSeal = {
  zh: "米花案卷",
  en: "BEIKA",
  light: "#9A3749",
  dark: "#F0A4B1",
};

// 米花侦探徽标：钟表刻度银环、午夜蓝眼镜镜面反光与标志性鲜红蝴蝶结，浅深两套微调明度。
// 经典侦探锁孔剪影徽标（漫画单行本标志性钥匙孔外廓 + 午夜深蓝暗腔 + 真相红星芒），浅深两版保证铭牌与纸面高对比。
const beikaBadgeMark = ({ rimHi, rimMid, rimDeep, border, holeTop, holeBot, shine, spark }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<linearGradient id="kr" x1="15%" y1="5%" x2="85%" y2="95%">` +
  `<stop offset="0%" stop-color="${rimHi}"/>` +
  `<stop offset="52%" stop-color="${rimMid}"/>` +
  `<stop offset="100%" stop-color="${rimDeep}"/>` +
  `</linearGradient>` +
  `<linearGradient id="kh" x1="50%" y1="0%" x2="50%" y2="100%">` +
  `<stop offset="0%" stop-color="${holeTop}"/>` +
  `<stop offset="100%" stop-color="${holeBot}"/>` +
  `</linearGradient>` +
  `</defs>` +
  `<path d="M12 1.7C8.2 1.7 5.2 4.7 5.2 8.4C5.2 10.6 6.2 12.5 7.9 13.7L5.6 22.1H18.4L16.1 13.7C17.8 12.5 18.8 10.6 18.8 8.4C18.8 4.7 15.8 1.7 12 1.7Z" fill="url(#kr)" stroke="${border}" stroke-width="1.05" stroke-linejoin="round"/>` +
  `<path d="M12 3.7C9.4 3.7 7.3 5.8 7.3 8.4C7.3 10.1 8.2 11.6 9.6 12.4L7.9 20.1H16.1L14.4 12.4C15.8 11.6 16.7 10.1 16.7 8.4C16.7 5.8 14.6 3.7 12 3.7Z" fill="url(#kh)"/>` +
  `<path d="M9.0 7.4A3.2 3.2 0 0 1 12.4 5.1" fill="none" stroke="${shine}" stroke-opacity=".55" stroke-width="1.05" stroke-linecap="round"/>` +
  `<path d="M12 6.0L12.75 7.95L14.7 8.7L12.75 9.45L12 11.4L11.25 9.45L9.3 8.7L11.25 7.95Z" fill="${spark}"/>` +
  `<path d="M12 13.5V18.4" stroke="${shine}" stroke-opacity=".35" stroke-width="1.0" stroke-linecap="round"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "名侦探柯南", en: "Detective Conan" },
  subtitle: { zh: "米花协奏", en: "Beika Ensemble" },
  mark: {
    light: beikaBadgeMark({
      rimHi: "#F6FAFF", rimMid: "#C3D4EC", rimDeep: "#6C83A6", border: "#263B59",
      holeTop: "#244370", holeBot: "#102038", shine: "#E6F2FF", spark: "#F24B61",
    }),
    dark: beikaBadgeMark({
      rimHi: "#FFFFFF", rimMid: "#D5E4F7", rimDeep: "#7E97BC", border: "#2E476B",
      holeTop: "#2A4D80", holeBot: "#122440", shine: "#F2F8FF", spark: "#FF667B",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "抽丝剥茧，真相自现",
    en: "Connect every clue, reveal the truth",
  },
  ambient: {
    kind: "beika-clues",
    light: {
      motes: ["#365B8D", "#A33F50", "#8A6D4E", "#5A82B8"],
      star: "#365B8D",
      cards: true,
      card: "#FFFFFF",
      cardSeal: "#365B8D",
      alpha: 0.4,
      wind: 0.45,
    },
    dark: {
      motes: ["#A3C5F3", "#F0A4B1", "#E9C799", "#D7E8FF"],
      star: "#C2DCFF",
      cards: true,
      card: "#EAF2FF",
      cardSeal: "#6EA4EB",
      alpha: 0.48,
      wind: 0.48,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #3E6CA6, #254776)",
    shadow: "0 2px 8px rgba(37, 71, 118, 0.3)",
  },
  dark: {
    background: "linear-gradient(135deg, #568AD0, #345F9E)",
    shadow: "0 2px 10px rgba(86, 138, 208, 0.28)",
  },
  // 向上发送箭锋 + 底部微缩红领结，深侦探蓝底高对比且一眼认出米花侦探意象。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.45L14.2 8.05L12.75 9.45L10 6.6V11.55H8V6.6L5.25 9.45L3.8 8.05L9 2.45Z" fill="#FFFFFF"/>` +
    `<path d="M8.45 14.3L5.65 12.75V16.15L8.45 14.6Z" fill="#FF7E92"/>` +
    `<path d="M9.55 14.3L12.35 12.75V16.15L9.55 14.6Z" fill="#FF7E92"/>` +
    `<circle cx="9" cy="14.45" r="1.1" fill="#FFE6EB"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡侦探领结、高光放大镜、推理钥匙孔圆环与菱形封印案卷袋。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path fill="currentColor" stroke="none" d="M7.45 7.2 5.2 5.95v2.9L7.45 7.6ZM8.55 7.2l2.25-1.25v2.9L8.55 7.6Z"/><circle cx="8" cy="7.4" r=".95" fill="currentColor" stroke="none"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.7" cy="6.7" r="4.8"/><path d="m10.2 10.2 4.3 4.3"/><path stroke-width=".75" d="M4.5 5.6A2.6 2.6 0 0 1 6.8 4.1"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<circle cx="8" cy="8" r="5.9" stroke-dasharray="10.2 2.4"/><circle cx="8" cy="6.5" r="1.65"/><path d="M7.15 7.95 6.45 11.2h3.1l-.7-3.25"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.2V2.2h5.1l2.5 2.5v4.5M9.3 2.2V4.9h2.5M2.3 8.4l5.7 2.7 5.7-2.7v5.5H2.3Z"/><path fill="currentColor" stroke="none" d="M8 5.2 9.25 6.8 8 8.4 6.75 6.8 8 5.2Z"/>'),
};

family.originalArtworkNames = { zh: "钟楼线索", en: "Clocktower Clues" };
family.artworks = [
  {
    id: "window-deduction",
    names: { zh: "窗边暗号", en: "Clues by the Window" },
    decor: {
      composerState: {
        light: { line: "#8B5E34", shimmer: "#B84355" },
        dark: { line: "#E5BE82", shimmer: "#F09CA9" },
      },
      hero: {
        headline: {
          zh: "灯下细推，密语成章",
          en: "Quiet study, every cipher clear",
        },
        ambient: {
          light: {
            motes: ["#966B42", "#4C7564", "#B84355", "#5A7DAA"],
            star: "#966B42",
            cards: false,
            drift: "still",
            wind: 0.22,
          },
          dark: {
            motes: ["#ECC98A", "#F0A4B1", "#98B9E8", "#FFF0CC"],
            star: "#F5D798",
            cards: false,
            drift: "still",
            wind: 0.2,
          },
        },
      },
      placeholders: {
        zh: "窗边灯亮了，把疑点交给柯南和小哀一起推敲…",
        en: "The desk lamp is on — let Conan and Ai inspect the details…",
      },
      // 双人场景收窄占位，浅深色分别保留长凳与地毯构图。
      wallpaperSize: "min(34vw, 420px, calc(62vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 16px bottom 12px",
      heroTranslate: "calc(-0.3 * min(34vw, 420px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 420px) - 64px)",
      phrases: {
        zh: [
          ["柯南：等一下，录音里刚才那句有蹊跷。", "柯南：灰原，把平面图再往这边挪一点。"],
          ["小兰：窗边风凉，记得多披一件外套。", "小兰：咖啡端来了，别看得太入神呀。"],
          ["新一：把房间布局和时间线叠在一起看。", "新一：红圈标出来的那间，就是关键。"],
          ["小哀：这里画个记号，线索总算对上了。", "小哀：大侦探，可别把咖啡洒在图纸上。"],
          ["小五郎：哼，那点暗号我一眼就能看穿！", "小五郎：两个小鬼又在偷偷研究什么呢？"],
          ["平次：喂工藤，有新发现记得同步给我！", "平次：听录音找破绽，这招挺管用嘛。"],
          ["基德：窗边灯火很暖，不知谜底解开了几分？", "基德：小心哦，真正的暗号往往藏在空白处。"],
        ],
        en: [
          ["Conan: Wait—rewind that line on the tape.", "Conan: Haibara, slide the floor plan closer."],
          ["Ran: It's breezy by the window—don't catch a cold.", "Ran: Coffee's ready, take a quick breather."],
          ["Shinichi: Overlay the floor plan with the timeline.", "Shinichi: That circled room holds the key."],
          ["Ai: Marked it in red—the pieces finally line up.", "Ai: Try not to spill coffee on the blueprint."],
          ["Kogoro: Hmph, I could crack that cipher in seconds!", "Kogoro: What are those two kids plotting now?"],
          ["Heiji: Hey, keep me posted if you crack it!", "Heiji: Checking the tape for slips—clever move."],
          ["Kid: Cozy lamp light—how close are you to the answer?", "Kid: Careful, the real clue hides in plain sight."],
        ],
      },
    },
  },
  {
    id: "rain-alley",
    names: { zh: "雨巷取证", en: "Evidence in the Rain" },
    decor: {
      composerState: {
        light: { line: "#356699", shimmer: "#5E9ED6" },
        dark: { line: "#7CB2E8", shimmer: "#F2CF7E" },
      },
      hero: {
        headline: {
          zh: "微雨寻踪，不遗毫厘",
          en: "Through the rain, no detail missed",
        },
        ambient: {
          light: {
            rain: true,
            motes: ["#4F80B5", "#6E9ED1", "#85AECB", "#396294"],
            star: "#3A6FA8",
            alpha: 0.42,
          },
          dark: {
            rain: true,
            motes: ["#8EC0F0", "#B8DAFA", "#F2CF7E", "#6F9FD1"],
            star: "#F7DB94",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "撑伞踏入雨巷，把现场细节逐条记下来…",
        en: "Step into the rain — note every detail from the scene…",
      },
      // 撑伞行进与围拢取证共用场景入口，各自保留完整伞沿和落脚处。
      wallpaperSize: "min(38vw, 500px, calc(66vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 16px bottom 12px",
      heroTranslate: "calc(-0.3 * min(38vw, 500px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 500px) - 64px)",
      phrases: {
        zh: [
          ["柯南：等等，雨把脚印冲掉前快看这里！", "柯南：卡片上的礼帽印记，果然是他留下的。"],
          ["小兰：伞往这边靠一点，别淋湿啦！", "小兰：爸爸，柯南，路滑慢点走！"],
          ["新一：雨夜反倒会把不该留下的痕迹照出来。", "新一：趁证据还在，先把现场拍下来。"],
          ["小哀：淋雨感冒了，我可不负责配药哦。", "小哀：这种雨天还真像会出事的节奏。"],
          ["小五郎：手电照稳了，现场交给我毛利小五郎！", "小五郎：喂柯南，别抢在大人前头乱跑！"],
          ["平次：雨越大，犯人越容易露出马脚！", "平次：看来米花町今晚也不太平啊。"],
          ["基德：雨声是最好的幕布，感谢各位如约而至。", "基德：手电光下的预告函，是不是格外清晰？"],
        ],
        en: [
          ["Conan: Quick, check here before the rain washes it away!", "Conan: That top-hat emblem—he was definitely here."],
          ["Ran: Stay under the umbrella so you don't get soaked!", "Ran: Dad, Conan, watch your step on the wet stone!"],
          ["Shinichi: Rain hides some tracks, yet reveals others.", "Shinichi: Record the evidence before it fades."],
          ["Ai: Catch a cold in this rain and don't come asking for medicine.", "Ai: Rainy alleys always mean trouble."],
          ["Kogoro: Hold the flashlight steady—leave this to me!", "Kogoro: Hey Conan, don't run ahead of the detective!"],
          ["Heiji: The heavier the rain, the quicker a culprit slips!", "Heiji: Sounds like another lively night in Beika."],
          ["Kid: Rain makes the finest curtain—thank you for coming.", "Kid: Doesn't my calling card shine in the flashlight?"],
        ],
      },
    },
  },
  {
    id: "rooftop-faceoff",
    names: { zh: "天台追踪", en: "Rooftop Pursuit" },
    decor: {
      composerState: {
        light: { line: "#3D588A", shimmer: "#799CE0" },
        dark: { line: "#A6C8F7", shimmer: "#EEF5FF" },
      },
      hero: {
        headline: {
          zh: "月下交锋，步步先机",
          en: "Moonlit pursuit, one step ahead",
        },
        ambient: {
          light: {
            motes: ["#4A72AD", "#7FA3DB", "#A33F50", "#FFFFFF"],
            star: "#3D5E96",
            cards: true,
            card: "#FFFFFF",
            cardSeal: "#3D5E96",
            wind: 0.95,
            alpha: 0.42,
          },
          dark: {
            motes: ["#B5D3FA", "#EEF5FF", "#F0A4B1", "#82B0EC"],
            star: "#E6F2FF",
            cards: true,
            card: "#F2F7FF",
            cardSeal: "#73A9F0",
            wind: 1.05,
            alpha: 0.52,
          },
        },
      },
      placeholders: {
        zh: "预告函已至，说说下一步推理或反击方案…",
        en: "The calling card is here — share your next deduction or move…",
      },
      // 天台追逐需要较宽空间，避免披风与足球挤入人物轮廓。
      wallpaperSize: "min(40vw, 520px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 16px bottom 12px",
      heroTranslate: "calc(-0.3 * min(40vw, 520px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(40vw, 520px) - 64px)",
      phrases: {
        zh: [
          ["柯南：别想逃！这一脚可不会偏！", "柯南：天台风向我早就算好了。"],
          ["小兰：天台边上太危险了，一定要小心啊！", "小兰：不管追到哪儿，都请平安回来。"],
          ["新一：把戏已经看穿了，基德，该揭晓谜底了。", "新一：这张预告函，我替你收下了。"],
          ["小哀：在天台上追怪盗，真是一点都不省心。", "小哀：至少这次记得看好落脚点。"],
          ["小五郎：哼，怪盗基德休想从我的视线溜走！", "小五郎：风太大，差点把我的领带吹歪了。"],
          ["平次：压住帽子，这一次绝对不放他飞走！", "平次：东西名侦探联手，看你往哪儿逃！"],
          ["基德：Ladies and Gentlemen，月下谢幕的时间到了！", "基德：能在天台接住这张牌，各位果然名不虚传。"],
        ],
        en: [
          ["Conan: Don't even think of escaping—this shot won't miss!", "Conan: I've already factored in the rooftop wind."],
          ["Ran: Be careful near the rooftop ledge!", "Ran: Wherever the chase goes, come back safe."],
          ["Shinichi: The trick is solved, Kid—time for the reveal.", "Shinichi: I'll be keeping this calling card."],
          ["Ai: Chasing a phantom thief on a rooftop—never a dull moment.", "Ai: At least watch your footing up there."],
          ["Kogoro: Kid won't slip past my eyes tonight!", "Kogoro: Careful, this wind's fierce up here."],
          ["Heiji: Hold onto your cap—we're not letting him fly off!", "Heiji: East and West detectives together—nowhere to run!"],
          ["Kid: Ladies and Gentlemen, time for a moonlit curtain call!", "Kid: Catching that card up here—you've earned my applause."],
        ],
      },
    },
  },
];

export default family;
