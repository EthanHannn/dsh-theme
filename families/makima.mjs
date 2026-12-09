import { createVividFamily } from "./create-vivid-family.js";

// 纸白与炭黑承接公安制服，朱红和暗金呼应红辫与圈纹眼。
// 侧栏四款肖像伙伴顺序：
// 1. 神社密令（白衬衫黑领带），2. 公安日程（马甲衬衫），3. 与犬相伴（燕麦针织开衫），4. 电影之约（卡其风衣）。
const family = createVividFamily({
  id: "makima",
  signaturePrefix: "mkm",
  names: { zh: "电锯人 · 玛奇玛", en: "Chainsaw Man · Makima" },
  phrases: {
    zh: [
      ["玛奇玛：安静，集中注意力，接下来交给我吧。", "玛奇玛：有些力量不必喧哗，一切都在掌握之中。"],
      ["玛奇玛：先理清顺序，再从最关键的一步开始。", "玛奇玛：这页安排我看过了，按节奏稳步推进就好。"],
      ["玛奇玛：偶尔停下来吹吹风，思绪反而会更清晰。", "玛奇玛：别太紧绷，慢慢来，我在旁边听着。"],
      ["玛奇玛：有些片段会在散场之后留得很久。", "玛奇玛：不必急着收尾，能陪我再看一会儿吗？"],
    ],
    en: [
      ["Makima: Quiet. Focus, and leave the rest to me.", "Makima: True power need not be loud — everything is in hand."],
      ["Makima: Set the order first, then begin with what matters most.", "Makima: I reviewed the plan — keep a steady, composed pace."],
      ["Makima: Pause for a breath of fresh air; clarity follows naturally.", "Makima: No need to rush. Take your time — I'm listening."],
      ["Makima: Some scenes linger long after the credits roll.", "Makima: No need to hurry away. Stay with me a little longer."],
    ],
  },
  light: {
    paper: "#F5F3EF", vividPaper: "#F0EEEA", ink: "#292A2F",
    brand: "#973F3D", brandText: "#FFFFFF", signature: "#806022",
    deepAccent: "#833C38", success: "#4C6859", error: "#AE3541", warning: "#82601F",
  },
  dark: {
    ground: "#14151A", vividPaper: "#191A20", text: "#F0EDE8",
    brand: "#E7A09A", brandText: "#2A1719", signature: "#D9B876",
    deepAccent: "#D9B876", success: "#9DBFA9", error: "#FF929C", warning: "#DEBB7C",
  },
});

family.dark.textSecondary = "#C2BCC4";

// 保留家族和皮肤标识，沿用已有收藏与外观偏好。
family.sortKey = "chainsaw-makima";
family.originalArtworkNames = { zh: "神社密令", en: "Shrine Orders" };
family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(37vw, 460px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.wallpaperPosition = "right 28px bottom 16px";
family.decor.heroTranslate = "calc(-0.36 * min(37vw, 460px)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(37vw, 460px) - 64px)";
family.decor.composerState = {
  light: { line: "#973F3D", shimmer: "#C6983A" },
  dark: { line: "#E7A09A", shimmer: "#E5C47B" },
};
family.decor.placeholders = {
  zh: "京都晨雾渐起，把此刻要交代的事说清楚吧…",
  en: "Kyoto mist gathers — tell me clearly what needs doing…",
};
family.decor.deliverableSeal = {
  zh: "特异四课",
  en: "DIV. 4",
  light: "#833C38",
  dark: "#D9B876",
};

// 玛奇玛杏仁形支配圈纹眼徽标：无圆币外框，锐利微挑墨黑睫线 + 象牙眼白 + 金色三重赤金同心瞳环，浅深双版保证铭牌与纸面高对比。
const makimaEyeMark = ({ lash, rimHalo, scleraTop, scleraBot, irisHi, irisMid, irisDeep, ring, pupil }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<clipPath id="ec"><path d="M2.2 12.4C4.9 7.8 8.5 6.0 12 6.0C15.5 6.0 19.1 7.8 21.8 12.4C19.1 16.4 15.5 18.1 12 18.1C8.5 18.1 4.9 16.4 2.2 12.4Z"/></clipPath>` +
  `<linearGradient id="sc" x1="50%" y1="0%" x2="50%" y2="100%">` +
  `<stop offset="0%" stop-color="${scleraTop}"/>` +
  `<stop offset="42%" stop-color="${scleraBot}"/>` +
  `<stop offset="100%" stop-color="${scleraBot}"/>` +
  `</linearGradient>` +
  `<radialGradient id="ir" cx="44%" cy="38%" r="60%">` +
  `<stop offset="0%" stop-color="${irisHi}"/>` +
  `<stop offset="56%" stop-color="${irisMid}"/>` +
  `<stop offset="100%" stop-color="${irisDeep}"/>` +
  `</radialGradient>` +
  `</defs>` +
  `<path d="M1.3 12.5C4.2 7.1 8.1 5.0 12 5.0C15.9 5.0 19.8 7.1 22.7 12.5C19.8 17.1 15.9 19.0 12 19.0C8.1 19.0 4.2 17.1 1.3 12.5Z" fill="${rimHalo}" opacity=".9"/>` +
  `<path d="M2.2 12.4C4.9 7.8 8.5 6.0 12 6.0C15.5 6.0 19.1 7.8 21.8 12.4C19.1 16.4 15.5 18.1 12 18.1C8.5 18.1 4.9 16.4 2.2 12.4Z" fill="url(#sc)"/>` +
  `<g clip-path="url(#ec)">` +
  `<circle cx="12" cy="12.1" r="5.35" fill="url(#ir)" stroke="${ring}" stroke-width=".85"/>` +
  `<circle cx="12" cy="12.1" r="3.75" fill="none" stroke="${ring}" stroke-width=".85"/>` +
  `<circle cx="12" cy="12.1" r="2.2" fill="none" stroke="${ring}" stroke-width=".8"/>` +
  `<circle cx="12" cy="12.1" r=".95" fill="${pupil}"/>` +
  `<circle cx="10.2" cy="10.3" r=".9" fill="#FFFFFF" opacity=".95"/>` +
  `<circle cx="13.5" cy="13.7" r=".42" fill="#FFF7D6" opacity=".82"/>` +
  `</g>` +
  `<path d="M1.5 12.2C4.5 7.2 8.2 5.4 12 5.4C15.8 5.4 19.5 7.2 22.5 12.2C20.2 9.2 16.4 6.9 12 6.9C7.6 6.9 3.8 9.2 1.5 12.2Z" fill="${lash}"/>` +
  `<path d="M2.2 12.4C4.9 16.4 8.5 18.1 12 18.1C15.5 18.1 19.1 16.4 21.8 12.4" fill="none" stroke="${lash}" stroke-width="1.05" stroke-linecap="round"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "电锯人", en: "Chainsaw Man" },
  subtitle: { zh: "玛奇玛", en: "Makima" },
  mark: {
    light: makimaEyeMark({
      lash: "#231215", rimHalo: "#F5ECE2", scleraTop: "#E3DCD3", scleraBot: "#FFFDF9",
      irisHi: "#FFF4BE", irisMid: "#E8B63E", irisDeep: "#A66918", ring: "#822328", pupil: "#220C10",
    }),
    dark: makimaEyeMark({
      lash: "#1D0E11", rimHalo: "#E6C792", scleraTop: "#DDD5CB", scleraBot: "#FFFDF9",
      irisHi: "#FFF8CE", irisMid: "#F5C64E", irisDeep: "#B87720", ring: "#962B31", pupil: "#1C080B",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "静默落子，万物入掌",
    en: "Quiet order, all in hand",
  },
  ambient: {
    kind: "hearth-embers",
    light: {
      drift: "down",
      motes: ["#A33B39", "#B88930", "#7D3E43", "#C9755C"],
      star: "#973F3D",
      alpha: 0.4,
    },
    dark: {
      drift: "down",
      motes: ["#E7A09A", "#E5C47B", "#C86B68", "#F5DFB0"],
      star: "#E5C47B",
      alpha: 0.48,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #A37B2B, #725115)",
    shadow: "0 2px 8px rgba(114, 81, 21, 0.28)",
  },
  dark: {
    background: "linear-gradient(135deg, #E2BE74, #A67E32)",
    shadow: "0 2px 10px rgba(226, 190, 116, 0.28)",
  },
  // 白色上扬箭锋 + 底部微金同心瞳环，采用暗金渐变底色避免与警告红混淆。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.4L14.1 7.9L12.7 9.3L10 6.5V11.1H8V6.5L5.3 9.3L3.9 7.9L9 2.4Z" fill="#FFFFFF"/>` +
    `<circle cx="9" cy="14.2" r="2.2" stroke="#FFF2C6" stroke-width="1.05"/>` +
    `<circle cx="9" cy="14.2" r=".85" fill="#FFF2C6"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡圈纹眼、同心镜片检索、双重支配瞳环思考、特异课公文卷宗。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><circle cx="8" cy="7.4" r="2.4"/><circle cx="8" cy="7.4" r=".95" fill="currentColor" stroke="none"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.7" cy="6.7" r="4.8"/><circle cx="6.7" cy="6.7" r="2.3"/><circle cx="6.7" cy="6.7" r=".75" fill="currentColor" stroke="none"/><path d="m10.3 10.3 4.2 4.2"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<circle cx="8" cy="8" r="5.6"/><circle cx="8" cy="8" r="3.2"/><circle cx="8" cy="8" r="1.15" fill="currentColor" stroke="none"/><path stroke-width=".85" d="M8 1.2v1.2M8 13.6v1.2M1.2 8h1.2M13.6 8h1.2"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M2.2 5.4h11.6v8.2H2.2zM5.6 5.4V3.6A1.1 1.1 0 0 1 6.7 2.5h2.6a1.1 1.1 0 0 1 1.1 1.1v1.8M2.2 8.7h11.6M6.3 8.7v1.4M9.7 8.7v1.4"/>'),
};

family.artworks = [
  {
    id: "office",
    names: { zh: "公安日程", en: "Public Safety Hours" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(40vw, 500px, calc(51vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 28px bottom 16px",
      heroTranslate: "calc(-0.36 * min(40vw, 500px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(40vw, 500px) - 64px)",
      composerState: {
        light: { line: "#806022", shimmer: "#973F3D" },
        dark: { line: "#D9B876", shimmer: "#8EC2A6" },
      },
      hero: {
        headline: {
          zh: "晨光阅卷，井然有度",
          en: "Morning files, crisp order",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#9E7830", "#8B5A3C", "#A84A47", "#C29B48"],
            star: "#806022",
            alpha: 0.38,
          },
          dark: {
            motes: ["#E2C17A", "#8AC4A3", "#D9A48F", "#F2DCA6"],
            star: "#E2C17A",
            alpha: 0.46,
          },
        },
      },
      placeholders: {
        zh: "咖啡刚泡好，把今天的报告和日程放桌上吧…",
        en: "Fresh coffee on the desk — lay out today's briefing…",
      },
      phrases: {
        zh: [
          ["玛奇玛：先把这页看完，细节决定后面的走向。", "玛奇玛：不必着急，所有安排都按顺序来。"],
          ["玛奇玛：咖啡还热着，这份报告我已经批阅好了。", "玛奇玛：接下来的工作清单，都整理在桌角了。"],
          ["玛奇玛：忙完这一段，记得给自己留半小时散步。", "玛奇玛：保持呼吸平缓，工作效率会高得多。"],
          ["玛奇玛：深夜电话接完就早点收工，明天还有好片上映。", "玛奇玛：辛苦了，今天这一页画得很漂亮。"],
        ],
        en: [
          ["Makima: Finish this page first — details shape what follows.", "Makima: No rush. Everything moves cleanly in order."],
          ["Makima: The coffee is still warm, and I have signed off on your report.", "Makima: Your next assignments are stacked neatly on the desk."],
          ["Makima: Take a quiet walk once this section wraps up.", "Makima: Keep your pace calm and steady."],
          ["Makima: One last call, then call it a night — good work today.", "Makima: Clean work on today's dossier."],
        ],
      },
    },
  },
  {
    id: "dogs",
    names: { zh: "与犬相伴", en: "Life with Dogs" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(39vw, 490px, calc(51vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 28px bottom 16px",
      heroTranslate: "calc(-0.36 * min(39vw, 490px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(39vw, 490px) - 64px)",
      composerState: {
        light: { line: "#9E6435", shimmer: "#C49532" },
        dark: { line: "#DFB574", shimmer: "#94B3CE" },
      },
      hero: {
        headline: {
          zh: "秋风暖阳，步履从容",
          en: "Autumn sun, unhurried pace",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            drift: "down",
            motes: ["#C4922E", "#B56A3F", "#9E7D4E", "#D6AE4F"],
            star: "#B88424",
            alpha: 0.4,
          },
          dark: {
            drift: "down",
            motes: ["#F0CA7A", "#9BB8D4", "#DFB384", "#F7E2B2"],
            star: "#F0CA7A",
            alpha: 0.46,
          },
        },
      },
      placeholders: {
        zh: "散步回来正好歇一会儿，今天有什么新想法？",
        en: "Back from a quiet walk — what is on your mind today?",
      },
      phrases: {
        zh: [
          ["玛奇玛：今天不必太严肃，把节奏放慢一点吧。", "玛奇玛：安静的午后，它们也会乖乖陪着你。"],
          ["玛奇玛：把手头的小事理顺，剩下的交给我。", "玛奇玛：像照顾它们一样耐心，难题也会变温顺。"],
          ["玛奇玛：银杏落了一地，它们今天散步特别开心。", "玛奇玛：夜灯暖融融的，靠在毯子边再歇一会儿吧。"],
          ["玛奇玛：陪它们玩累了，晚上要不要一起看部电影？", "玛奇玛：难得的闲暇时光，就用来做喜欢的事吧。"],
        ],
        en: [
          ["Makima: No need to be stiff today — slow the pace down.", "Makima: On a quiet afternoon, they will happily keep you company."],
          ["Makima: Clear the small tasks first; patience tames the rest.", "Makima: Treat tough problems with the same gentle steadiness."],
          ["Makima: Golden ginkgo leaves everywhere — they loved today's walk.", "Makima: Warm floor lamp and soft rug — rest beside them awhile."],
          ["Makima: Once they drift off to sleep, how about a quiet film?", "Makima: Spend a peaceful evening on something you enjoy."],
        ],
      },
    },
  },
  {
    id: "cinema",
    names: { zh: "电影之约", en: "A Date at the Movies" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(39vw, 490px, calc(51vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 28px bottom 16px",
      heroTranslate: "calc(-0.36 * min(39vw, 490px)) calc(-1 * min(8vh, 80px))",
      heroMaxWidth: "calc(100vw - 280px - min(39vw, 490px) - 64px)",
      composerState: {
        light: { line: "#8C3B47", shimmer: "#B88A44" },
        dark: { line: "#D9929E", shimmer: "#9CC2E8" },
      },
      hero: {
        headline: {
          zh: "银幕微光，片刻余温",
          en: "Silver screen, lingering warmth",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#9C4450", "#B58A44", "#8A6D5D", "#C89F62"],
            star: "#8C3B47",
            alpha: 0.38,
          },
          dark: {
            motes: ["#9DC4EB", "#E8A2AE", "#E5C687", "#C8DCF2"],
            star: "#C8DCF2",
            alpha: 0.48,
          },
        },
      },
      placeholders: {
        zh: "灯光暗下来了，慢慢讲讲你想展开的故事…",
        en: "The theater lights dim — tell me the story you have in mind…",
      },
      phrases: {
        zh: [
          ["玛奇玛：好故事需要安静的开场，准备好入座了吗？", "玛奇玛：有些伏笔，要看到最后才会恍然大悟。"],
          ["玛奇玛：难得推掉所有公事，今天只看电影。", "玛奇玛：票已经买好了，不用再操心日程表。"],
          ["玛奇玛：散场后的晚风很舒服，走回去正好消化一下。", "玛奇玛：难得有一部能让人静下心来的片子。"],
          ["玛奇玛：十部电影里难得遇上一部真正触动心底的。", "玛奇玛：下次有想看的片子，也记得约我一起。"],
        ],
        en: [
          ["Makima: Every good story begins in quiet — ready for your seat?", "Makima: Some details only reveal their meaning in the final reel."],
          ["Makima: All bureau work set aside — today is purely for the cinema.", "Makima: Tickets are already in hand; forget the schedule awhile."],
          ["Makima: The cool night breeze after a film clears the mind nicely.", "Makima: Rare to find a picture that stills the whole room."],
          ["Makima: Out of ten films, one truly stays with you.", "Makima: Next time something catches your eye, invite me again."],
        ],
      },
    },
  },
];

export default family;
