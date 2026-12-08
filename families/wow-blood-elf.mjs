import { createVividFamily } from "./create-vivid-family.js";

// 侧栏四族同游伙伴顺序：
// 1. 血精灵圣骑士（银月城），2. 铁炉堡矮人，3. 兽人战士（奥格瑞玛），4. 牛头人德鲁伊（雷霆崖）。
const family = createVividFamily({
  id: "wow-blood-elf",
  signaturePrefix: "wbe",
  names: { zh: "魔兽世界 · 经典旧世", en: "World of Warcraft · Classic Azeroth" },
  phrases: {
    zh: [
      ["血精灵圣骑士：银月露台晨风正暖，小火凤都精神起来了，我们也稳步开工吧。", "血精灵圣骑士：星夜静坐翻阅典籍最能理清头绪，别急，一页页慢慢看。"],
      ["矮人铁匠：嘿，这银月城的大理石露台真是气派，就是少了两杯冒沫的麦酒！", "矮人铁匠：小火凤蜷在石柱上打盹的样子真乖，我说话小声些免得吵醒它。"],
      ["兽人战士：战锤立稳、目光向前——不管在银月城还是峡谷里，规矩都一样。", "兽人战士：盾牌靠在手边、典籍铺在膝上，这才是进退有度的战士风范。"],
      ["牛头人德鲁伊：红叶映着金光，小火凤身上跳动着温暖的生命火花呢。", "牛头人德鲁伊：长灯温柔、夜色沉静，愿这份平和陪伴你把繁杂理顺。"],
    ],
    en: [
      ["Blood Elf Paladin: Warm morning breeze on the Silvermoon balcony—even the phoenix chick is eager to begin.", "Blood Elf Paladin: Quiet pages under starlight bring clarity; take it steadily, one line at a time."],
      ["Ironforge Dwarf: Fine marble stonework here in Silvermoon—though a foaming mug of ale wouldn't hurt!", "Ironforge Dwarf: Look at that little phoenix curled up fast asleep—I'll keep my voice low."],
      ["Orc Warrior: Hammer grounded, gaze forward—good discipline looks the same in every citadel.", "Orc Warrior: Shield within reach and tome open—true readiness stays calm and focused."],
      ["Tauren Druid: Crimson autumn leaves and golden sparks—that little phoenix carries bright, warm life.", "Tauren Druid: Gentle lantern glow and still night air—may calm clarity guide your work."],
    ],
  },
  light: { paper: "#FFF3DD", vividPaper: "#F8E8CF", ink: "#352A31", brand: "#9E2F3D", brandText: "#FFFFFF", signature: "#C6922E", deepAccent: "#7E284E", success: "#4F8C64", error: "#A92F3C", warning: "#9A6B1D" },
  dark: { ground: "#170D16", vividPaper: "#1B101A", text: "#F6E7D4", brand: "#F07B8E", brandText: "#300B13", signature: "#F0C65E", deepAccent: "#F0C65E", success: "#77D69A", error: "#F07B8E", warning: "#F0C65E" },
});

family.dark.textSecondary = "#C7B8B2";

family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(37vw, 470px, 50vh)";
family.decor.wallpaperPosition = "right 24px bottom 16px";
family.decor.heroTranslate = "calc(-0.32 * min(37vw, 470px, 50vh)) calc(-1 * min(7vh, 72px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(37vw, 470px, 50vh) - 64px)";
family.decor.composerState = {
  light: { line: "#9E2F3D", shimmer: "#C6922E" },
  dark: { line: "#F07B8E", shimmer: "#F0C65E" },
};
family.decor.placeholders = {
  zh: "银月露台晨光正好，翻开今天要处理的一页…",
  en: "Sunlit Silvermoon terrace awaits — open today's page…",
};
family.decor.deliverableSeal = {
  zh: "艾泽拉斯",
  en: "AZEROTH",
  light: "#8C2A37",
  dark: "#F0C65E",
};

// 艾泽拉斯古金日盾纹章：鎏金铆钉外环 + 绯红暗釉盾盘 + 圣光星辉盾徽，浅深双版保证铭牌与纸面高对比。
const azerothMark = ({ rimHi, rimMid, rimDeep, rimStroke, bgHi, bgMid, bgDeep, crestHi, crestMid, gem }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<linearGradient id="rim" x1="12%" y1="10%" x2="88%" y2="90%">` +
  `<stop offset="0%" stop-color="${rimHi}"/>` +
  `<stop offset="52%" stop-color="${rimMid}"/>` +
  `<stop offset="100%" stop-color="${rimDeep}"/>` +
  `</linearGradient>` +
  `<radialGradient id="disc" cx="42%" cy="34%" r="68%">` +
  `<stop offset="0%" stop-color="${bgHi}"/>` +
  `<stop offset="60%" stop-color="${bgMid}"/>` +
  `<stop offset="100%" stop-color="${bgDeep}"/>` +
  `</radialGradient>` +
  `<linearGradient id="crest" x1="20%" y1="10%" x2="80%" y2="90%">` +
  `<stop offset="0%" stop-color="${crestHi}"/>` +
  `<stop offset="100%" stop-color="${crestMid}"/>` +
  `</linearGradient>` +
  `</defs>` +
  `<circle cx="12" cy="12" r="10.2" fill="url(#rim)" stroke="${rimStroke}" stroke-width="1"/>` +
  `<circle cx="12" cy="12" r="8.1" fill="url(#disc)" stroke="${rimDeep}" stroke-opacity=".75" stroke-width=".65"/>` +
  `<circle cx="12" cy="2.9" r=".6" fill="${rimHi}"/>` +
  `<circle cx="21.1" cy="12" r=".6" fill="${rimHi}"/>` +
  `<circle cx="12" cy="21.1" r=".6" fill="${rimHi}"/>` +
  `<circle cx="2.9" cy="12" r=".6" fill="${rimHi}"/>` +
  `<path d="M12 5.4L17.2 7.5V11.8C17.2 15.1 14.9 17.6 12 18.8C9.1 17.6 6.8 15.1 6.8 11.8V7.5L12 5.4Z" fill="none" stroke="url(#crest)" stroke-width="1.35" stroke-linejoin="round"/>` +
  `<path d="M12 7.5L13.1 10.6L16.1 11.7L13.1 12.8L12 15.9L10.9 12.8L7.9 11.7L10.9 10.6Z" fill="url(#crest)"/>` +
  `<circle cx="12" cy="11.7" r="1.25" fill="${gem}" stroke="${bgDeep}" stroke-width=".4"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "魔兽世界", en: "World of Warcraft" },
  subtitle: { zh: "经典旧世", en: "Classic Azeroth" },
  mark: {
    light: azerothMark({
      rimHi: "#F8DF98", rimMid: "#CC9432", rimDeep: "#7E5313", rimStroke: "#4D2C0A",
      bgHi: "#8E293A", bgMid: "#5D1828", bgDeep: "#360D18",
      crestHi: "#FFF6D8", crestMid: "#F2C45A", gem: "#6CE09C",
    }),
    dark: azerothMark({
      rimHi: "#FDE7AB", rimMid: "#DBA33E", rimDeep: "#8E5E18", rimStroke: "#5E380E",
      bgHi: "#A63246", bgMid: "#6D1D30", bgDeep: "#3D101C",
      crestHi: "#FFFFFF", crestMid: "#FAD06C", gem: "#7EF0AD",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "晨光映金，从容启卷",
    en: "Sunlit gold, steady page",
  },
  ambient: {
    kind: "hearth-embers",
    light: {
      motes: ["#C6922E", "#A83645", "#3F8862", "#D9A74A"],
      star: "#B57E20",
      alpha: 0.42,
    },
    dark: {
      motes: ["#F0C65E", "#F07B8E", "#6ED89E", "#FFE399"],
      star: "#F8D878",
      alpha: 0.5,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #B88326, #875A14)",
    shadow: "0 2px 8px rgba(135, 90, 20, 0.3)",
  },
  dark: {
    background: "linear-gradient(135deg, #D9A443, #9E6E1E)",
    shadow: "0 2px 10px rgba(217, 164, 67, 0.28)",
  },
  // 向上箭锋 + 底部圣光菱星，使用古金渐变底色避免与警告红混淆。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.5L14.2 8.1L12.75 9.5L10 6.65V11.6H8V6.65L5.25 9.5L3.8 8.1L9 2.5Z" fill="#FFFFFF"/>` +
    `<path d="M9 12.1L10.35 14.35L9 16.6L7.65 14.35L9 12.1Z" fill="#FFF2BF"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡圣光菱星、冒险罗盘放大镜、符文盾星盘与卷轴封缄。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path fill="currentColor" stroke="none" d="M8 4.7 8.85 6.5 10.65 7.35 8.85 8.2 8 10 7.15 8.2 5.35 7.35 7.15 6.5 8 4.7Z"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.6" cy="6.6" r="4.8"/><path d="m10.2 10.2 4.3 4.3"/><path stroke-width=".75" d="M6.6 3.7v1.1m0 3.6v1.1M3.7 6.6h1.1m3.6 0h1.1"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<path d="M8 2.2L13 4.2v3.9c0 3.1-2.1 5.3-5 6.3-2.9-1-5-3.2-5-6.3V4.2L8 2.2Z"/><path fill="currentColor" stroke="none" d="M8 5.2 8.75 7.1 10.65 7.85 8.75 8.6 8 10.5 7.25 8.6 5.35 7.85 7.25 7.1 8 5.2Z"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.2V2.2h5l2.6 2.6v4.4M9.2 2.2V5h2.6M6.2 6.8h3.6M2.3 8.5l5.7 2.6 5.7-2.6v5.4H2.3Z"/>'),
};

// 合并艾泽拉斯四族为单一入口，保留全部历史旧入口映射。
family.originalArtworkNames = { zh: "血精灵", en: "Blood Elf" };
family.legacyFamilies = [
  { id: "wow-dwarf", artwork: "dwarf" },
  { id: "wow-orc", artwork: "orc" },
  { id: "wow-tauren", artwork: "tauren" },
];
family.artworks = [
  {
    id: "dwarf",
    names: { zh: "矮人", en: "Dwarf" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(37vw, 470px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(37vw, 470px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(37vw, 470px, 50vh) - 64px)",
      composerState: {
        light: { line: "#A66B22", shimmer: "#2F6C55" },
        dark: { line: "#EDA84E", shimmer: "#77D69A" },
      },
      hero: {
        headline: {
          zh: "炉火千锤，稳步成器",
          en: "Forge fire shapes steady craft",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#C27624", "#D99B38", "#4C7A9E", "#9A581B"],
            star: "#B86E1D",
            alpha: 0.42,
          },
          dark: {
            motes: ["#F5A442", "#FFD47A", "#8CC4EB", "#E87538"],
            star: "#FFD06B",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "铁炉堡的锻炉正旺，把硬骨头搬上铁砧吧…",
        en: "Ironforge's hearth glows hot — lay the tough job on the anvil…",
      },
      phrases: {
        zh: [
          ["血精灵圣骑士：丹莫罗的清晨虽冷，这股暖呼呼的热闹劲儿倒是挺感染人。", "血精灵圣骑士：千锤百炼的符文盾流光溢彩，铁炉堡的匠艺名不虚传。"],
          ["矮人铁匠：哈哈哈，先干了这杯麦酒！老伙计雪羊背着地图都等不及出发啦！", "矮人铁匠：火候正好、敲完这最后一锤——小家伙在毛毯上睡得真香！"],
          ["兽人战士：矮人的麦酒和毛茸茸的大角羊都挺扎实，走雪路靠得住。", "兽人战士：好铁得经烈火细打，这面符文盾的分量一看就很趁手。"],
          ["牛头人德鲁伊：这只雪羊被照料得温顺极了，连雪岭的风都柔和了几分。", "牛头人德鲁伊：暖炉烘着铁砧与毛毯，辛苦了一天也记得歇口气。"],
        ],
        en: [
          ["Blood Elf Paladin: Crisp mountain air, yet that warm jovial spirit chases the chill right away.", "Blood Elf Paladin: Golden runes shining on forged steel—Ironforge craft never disappoints."],
          ["Ironforge Dwarf: Ha! One warm mug before the trail—my snow-ram's saddlebags are packed and ready!", "Ironforge Dwarf: Just the right heat for the final rune strike—and look at the ram snoozing by the hearth!"],
          ["Orc Warrior: Stout ale and a sure-footed mountain ram—solid gear for any snowy pass.", "Orc Warrior: Good steel takes patience and fire; that runic shield has real heft."],
          ["Tauren Druid: That snow-ram trusts its friend completely—a joyful bond in the winter hills.", "Tauren Druid: Warm forge glow and a soft rug—even busy hands deserve a restful evening."],
        ],
      },
    },
  },
  {
    id: "orc",
    names: { zh: "兽人战士", en: "Orc Warrior" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(37vw, 470px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(37vw, 470px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(37vw, 470px, 50vh) - 64px)",
      composerState: {
        light: { line: "#A83B2E", shimmer: "#C28628" },
        dark: { line: "#EE7662", shimmer: "#F2C066" },
      },
      hero: {
        headline: {
          zh: "长风烈火，笃行不辍",
          en: "Canyon wind, steadfast march",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#B84430", "#C98426", "#D9A64C", "#8F3224"],
            star: "#B35622",
            alpha: 0.42,
          },
          dark: {
            motes: ["#F27B58", "#F5BE5E", "#FFE09A", "#D95842"],
            star: "#FFC966",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "杜隆塔尔的篝火已燃起，说说下一场要拿下的目标…",
        en: "Durotar's campfire is lit — name the next goal to tackle…",
      },
      phrases: {
        zh: [
          ["血精灵圣骑士：红岩峡谷视野开阔，凭斧远眺的架势确实令人心安。", "血精灵圣骑士：卸下重甲在火堆旁细细磨刃，这份定力比冲锋更难得。"],
          ["矮人铁匠：哟，那头灰毛座狼坐得笔直，倒跟我家雪羊一样通人性！", "矮人铁匠：篝火上炖着热汤、手里磨着好刃——这营地扎得真讲究！"],
          ["兽人战士：力量与荣耀！定好方向、稳住脚步，再陡的峡谷也能踏平！", "兽人战士：把刃口打理顺手，听着火堆噼啪响，明天的硬仗自然稳妥。"],
          ["牛头人德鲁伊：风吹过杜隆塔尔的红石崖，狼伴在侧，前路便不孤单。", "牛头人德鲁伊：座狼在余烬旁睡得安稳，今夜就让暖火替你驱散疲惫吧。"],
        ],
        en: [
          ["Blood Elf Paladin: Wide sunlit red-rock horizons—a steady lookout puts everyone at ease.", "Blood Elf Paladin: Setting aside heavy armor to sharpen a blade calmly takes real poise."],
          ["Ironforge Dwarf: Look at that direwolf sitting tall—just as loyal as my mountain ram!", "Ironforge Dwarf: Simmering stew pot and a whetstone by the fire—now that's a proper camp!"],
          ["Orc Warrior: Strength and honor! Fix your bearings and march steady—no canyon stops us!", "Orc Warrior: Keep the edge keen while the embers crackle, and tomorrow's work goes smoothly."],
          ["Tauren Druid: Warm wind across red sandstone with a faithful wolf at your side—a strong bond.", "Tauren Druid: The wolf dreams peacefully beside the coals—let the fire ease tonight's fatigue."],
        ],
      },
    },
  },
  {
    id: "tauren",
    names: { zh: "牛头人德鲁伊", en: "Tauren Druid" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(37vw, 470px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(37vw, 470px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(37vw, 470px, 50vh) - 64px)",
      composerState: {
        light: { line: "#2F7A62", shimmer: "#C4912C" },
        dark: { line: "#6ED8B4", shimmer: "#8AD6FF" },
      },
      hero: {
        headline: {
          zh: "草木生息，星月同守",
          en: "Living earth under gentle moon",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#328562", "#C9932E", "#4896A8", "#6CA64A"],
            star: "#2E7D5E",
            alpha: 0.4,
          },
          dark: {
            motes: ["#74E2C4", "#9AD8FF", "#F5D47A", "#58C4D8"],
            star: "#9BE8FF",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "雷霆崖清风拂过，静心种下今天的想法…",
        en: "A calm breeze crosses Thunder Bluff — plant today's idea…",
      },
      phrases: {
        zh: [
          ["血精灵圣骑士：莫高雷的图腾与野花清新极了，那株小金叶树苗真讨人喜欢。", "血精灵圣骑士：清冷月华绕着碧晶法杖流转，连夜风都透着宁静诗意。"],
          ["矮人铁匠：哈哈，那么大一双厚手给小树苗点露水，小心翼翼的样子真暖心！", "矮人铁匠：图腾墩上那只圆滚滚的小枭兽看得我直乐，咕咕叫得挺精神！"],
          ["兽人战士：悉心培育一株新芽，和守护营地一样需要长久的耐心。", "兽人战士：崖上星月高悬、灵火长明，今夜的思路也会格外清明。"],
          ["牛头人德鲁伊：愿大地母亲护佑你——给新想法一点露水，它会慢慢生根发芽。", "牛头人德鲁伊：咕咕，月光与萤火正好，放缓呼吸，把心交给清风吧。"],
        ],
        en: [
          ["Blood Elf Paladin: Fresh Mulgore blossoms and carved totems—that tiny golden sapling is delightful.", "Blood Elf Paladin: Silver moonbeams weaving around emerald crystal—such tranquil night poetry."],
          ["Ironforge Dwarf: Ha! Such gentle giant hands sprinkling dew on a tiny sprout—warms the heart!", "Ironforge Dwarf: That plump little moonkin owlet on the totem stump is a proper charmer!"],
          ["Orc Warrior: Nurturing a young sprout takes the same steady patience as holding the line.", "Orc Warrior: Clear moonlight over the mesa and steady spirit fire—an ideal hour to think clearly."],
          ["Tauren Druid: May the Earth Mother watch over you—give a fresh idea gentle care and watch it grow.", "Tauren Druid: Hoot—moonlight and fireflies are just right; breathe slow and let the breeze guide you."],
        ],
      },
    },
  },
];

export default family;
