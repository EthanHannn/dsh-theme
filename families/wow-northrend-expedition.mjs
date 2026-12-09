import { createVividFamily } from "./create-vivid-family.js";

// Character-inspired lines in sidebar companion order:
// 1. Expedition Ranger (Grizzly Hills), 2. Red Dragon Guardian (Wyrmrest),
// 3. Draenei Astral Artificer (Ulduar), 4. Frost Runeknight (Icecrown).
const family = createVividFamily({
  id: "wow-northrend-expedition",
  signaturePrefix: "wne",
  names: { zh: "魔兽世界 · 诺森德纪行", en: "World of Warcraft · Northrend Expedition" },
  phrases: {
    zh: [
      ["游侠斥候：峡湾晨雾刚散，摊开地图先把路线定稳吧。", "游侠斥候：篝火正暖，听一段木提琴曲再继续忙也不迟。"],
      ["红龙守望者：金秋白桦配一罐山野蜂蜜，北境也有这样温柔的清晨。", "红龙守望者：极光落在雪林上，愿这簇暖火替你驱散疲惫。"],
      ["德莱尼秘法师：指北针与手绘地形图，比任何法阵都踏实可靠。", "德莱尼秘法师：夜风清冽，伴着琴声整理思绪格外顺畅。"],
      ["黑锋骑士：林驿安稳、棕熊温顺，这样的清晨值得多停片刻。", "黑锋骑士：铁灯常亮、营火未熄，今夜的守望交给我就好。"],
    ],
    en: [
      ["Expedition Ranger: Fjord mist is clearing—let's chart a steady route first.", "Expedition Ranger: Fire's warm; take a moment for a fiddle tune before pushing on."],
      ["Dragon Guardian: Golden birch leaves and wild honey—even the north has gentle mornings.", "Dragon Guardian: Aurora over pine snow—may this campfire warm your evening."],
      ["Astral Artificer: A brass compass and hand-drawn map are as trustworthy as any leyline.", "Astral Artificer: Crisp night air and strings make complex thoughts settle neatly."],
      ["Frost Runeknight: Quiet outpost, calm bear—a rare peaceful morning worth savoring.", "Frost Runeknight: Lantern lit and embers bright—I'll keep tonight's watch steady."],
    ],
  },
  light: {
    paper: "#F4F6F9",
    vividPaper: "#EAEFF4",
    ink: "#222B37",
    brand: "#234E73",
    brandText: "#FFFFFF",
    signature: "#9E7022",
    deepAccent: "#2F665E",
    success: "#2F6C55",
    error: "#A83A47",
    warning: "#8C6119",
  },
  dark: {
    ground: "#0F1620",
    vividPaper: "#131C29",
    text: "#EFF4FA",
    brand: "#76BAF0",
    brandText: "#0E1A28",
    signature: "#E6BE6C",
    deepAccent: "#6FDCC0",
    success: "#7CD6B4",
    error: "#F299A4",
    warning: "#ECC574",
  },
});

family.dark.textSecondary = "#B2BECE";

family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(38vw, 480px, 50vh)";
family.decor.wallpaperPosition = "right 24px bottom 16px";
family.decor.heroTranslate = "calc(-0.32 * min(38vw, 480px, 50vh)) calc(-1 * min(7vh, 72px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(38vw, 480px, 50vh) - 64px)";
family.decor.composerState = {
  light: { line: "#2F665E", shimmer: "#C6862C" },
  dark: { line: "#6FDCC0", shimmer: "#F2C066" },
};
family.decor.placeholders = {
  zh: "摊开诺森德地图，今天打算从哪一站启程…",
  en: "Unroll the Northrend chart — where shall we head first…",
};
family.decor.deliverableSeal = {
  zh: "诺森德印",
  en: "NORTHREND",
  light: "#234E73",
  dark: "#86C6F4",
};

// 诺森德冰冠霜冠徽标：五尖哥特铁冠（统御之盔剪影）+ 眉心冰蓝符文晶 + 双瞳冰芒，浅深两版兼顾实底铭牌与浅深纸色对比。
const northrendMark = ({ steelHi, steelMid, steelDeep, border, recess, gemHi, gemMid, eyeGlow }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">` +
  `<defs>` +
  `<linearGradient id="st" x1="15%" y1="5%" x2="85%" y2="95%">` +
  `<stop offset="0%" stop-color="${steelHi}"/>` +
  `<stop offset="54%" stop-color="${steelMid}"/>` +
  `<stop offset="100%" stop-color="${steelDeep}"/>` +
  `</linearGradient>` +
  `<linearGradient id="gm" x1="50%" y1="0%" x2="50%" y2="100%">` +
  `<stop offset="0%" stop-color="${gemHi}"/>` +
  `<stop offset="100%" stop-color="${gemMid}"/>` +
  `</linearGradient>` +
  `</defs>` +
  `<path d="M12 1.6L14.1 8.8L17.9 4.5L17.5 11.0L21.5 8.1L19.4 16.7L16.3 18.8L14.5 21.8L12 19.6L9.5 21.8L7.7 18.8L4.6 16.7L2.5 8.1L6.5 11.0L6.1 4.5L9.9 8.8Z" fill="url(#st)" stroke="${border}" stroke-width="1.0" stroke-linejoin="round"/>` +
  `<path d="M12 11.0L16.8 13.1L15.4 17.1L12 18.4L8.6 17.1L7.2 13.1Z" fill="${recess}" opacity=".9"/>` +
  `<path d="M12 6.8L13.7 10.1L12 13.3L10.3 10.1Z" fill="url(#gm)" stroke="${border}" stroke-width=".55" stroke-linejoin="round"/>` +
  `<path d="M8.5 14.3L10.9 15.1L9.2 16.0Z M15.5 14.3L13.1 15.1L14.8 16.0Z" fill="${eyeGlow}"/>` +
  `<path d="M12 2.5V6.4" stroke="#FFFFFF" stroke-opacity=".7" stroke-width=".9" stroke-linecap="round"/>` +
  `</svg>`;

family.decor.brand = {
  title: { zh: "魔兽世界", en: "World of Warcraft" },
  subtitle: { zh: "诺森德纪行", en: "Northrend Expedition" },
  mark: {
    light: northrendMark({
      steelHi: "#E5F2FA", steelMid: "#7E9BB5", steelDeep: "#3C536B", border: "#15283D",
      recess: "#162638", gemHi: "#D6FAFF", gemMid: "#36A8F0", eyeGlow: "#8CEBFF",
    }),
    dark: northrendMark({
      steelHi: "#F4FAFF", steelMid: "#94B2CC", steelDeep: "#4A6580", border: "#1A324C",
      recess: "#101E2E", gemHi: "#FFFFFF", gemMid: "#5CC6FF", eyeGlow: "#A8F4FF",
    }),
  },
};

family.decor.hero = {
  headline: {
    zh: "雪林映火，远途可期",
    en: "Pine fire guides the north",
  },
  ambient: {
    kind: "hearth-embers",
    light: {
      motes: ["#C98A2B", "#3C7A6E", "#6B9AC4", "#D8A84E"],
      star: "#B87820",
      alpha: 0.4,
      drift: "down",
    },
    dark: {
      motes: ["#F2B85B", "#5ED8B4", "#7CC4F8", "#FFE099"],
      star: "#7AE8C8",
      alpha: 0.48,
    },
  },
};

family.decor.sendButton = {
  light: {
    background: "linear-gradient(135deg, #2E6A9E, #1C4266)",
    shadow: "0 2px 8px rgba(28, 66, 102, 0.3)",
  },
  dark: {
    background: "linear-gradient(135deg, #4B95D6, #286196)",
    shadow: "0 2px 10px rgba(75, 149, 214, 0.28)",
  },
  // 向上发送箭锋 + 底部冰霜星芒罗盘核，高对比纯白+冰金配色贴合诺森德北境气质。
  icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">` +
    `<path d="M9 2.5L14.2 8.1L12.75 9.5L10 6.65V11.6H8V6.65L5.25 9.5L3.8 8.1L9 2.5Z" fill="#FFFFFF"/>` +
    `<path d="M9 12.2L9.75 13.75L11.3 14.5L9.75 15.25L9 16.8L8.25 15.25L6.7 14.5L8.25 13.75L9 12.2Z" fill="#C8EEFF"/>` +
    `<circle cx="9" cy="14.5" r=".75" fill="#FFF8DC"/>` +
    `</svg>`,
};

const icon = (strokeWidth, artwork) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
family.icons = {
  // 对话泡四芒冰星、探险罗盘放大镜、泰坦双环星盘与北境卷轴封套。
  "new-chat-outline": (stroke) => icon(stroke,
    '<path d="M2.5 11.1A6.35 6.35 0 1 1 5.7 13.9c-.5-.2-.95-.52-1.45-.58-.55-.07-1.15.18-2.05.92"/><path fill="currentColor" stroke="none" d="M8 4.8 8.65 6.55 10.4 7.2 8.65 7.85 8 9.6 7.35 7.85 5.6 7.2 7.35 6.55 8 4.8Z"/>'),
  "search-outline": (stroke) => icon(stroke,
    '<circle cx="6.6" cy="6.6" r="4.8"/><path d="m10.2 10.2 4.3 4.3"/><path stroke-width=".7" d="M6.6 3.5v1.2m0 3.8v1.2M3.5 6.6h1.2m3.8 0h1.2"/>'),
  "think-outline": (stroke) => icon(stroke,
    '<circle cx="8" cy="8" r="5.6"/><ellipse cx="8" cy="8" rx="6.4" ry="2.4" transform="rotate(-32 8 8)"/><path fill="currentColor" stroke="none" d="M8 6.1 8.55 7.45 9.9 8 8.55 8.55 8 9.9 7.45 8.55 6.1 8 7.45 7.45 8 6.1Z"/>'),
  "deliver-doc": (stroke) => icon(stroke,
    '<path d="M4.2 9.2V2.2h5l2.6 2.6v4.4M9.2 2.2V5h2.6M6.2 6.8h3.6M2.3 8.5l5.7 2.6 5.7-2.6v5.4H2.3Z"/>'),
};

family.originalArtworkNames = { zh: "灰熊林驿", en: "Grizzly Hills Outpost" };
family.artworks = [
  {
    id: "wyrmrest-sanctum",
    names: { zh: "龙眠圣殿", en: "Wyrmrest Sanctum" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px, 50vh) - 64px)",
      composerState: {
        light: { line: "#B33E36", shimmer: "#D8962C" },
        dark: { line: "#F07660", shimmer: "#F6C868" },
      },
      hero: {
        headline: {
          zh: "龙焰长明，守护生机",
          en: "Dragonfire guards all life",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#C84B3B", "#D9922E", "#E6B85C", "#B23E34"],
            star: "#C97D1E",
            alpha: 0.42,
          },
          dark: {
            motes: ["#F47458", "#F7C45F", "#FFE29A", "#E85545"],
            star: "#FFD670",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "龙眠圣殿的炉火正暖，说说你需要守护的思路…",
        en: "The sanctuary hearth glows — share what you're crafting…",
      },
      phrases: {
        zh: [
          ["游侠斥候：站在白石高阶上俯瞰雪原，整个人都豁然开朗。", "游侠斥候：红金莲火在夜里飘起来，连寒风都变温柔了。"],
          ["红龙守望者：哪怕冰雪覆盖山巅，生命的微光也从未熄灭。", "红龙守望者：小家伙们在暖火边绕圈呢，你也放轻松些吧。"],
          ["德莱尼秘法师：龙眠圣殿的古老誓言，与星界秩序同样庄严。", "德莱尼秘法师：温暖的红金符纹在石阶上流转，令人安心。"],
          ["黑锋骑士：能看见这份炽热生机，北境的严寒便不再难熬。", "黑锋骑士：愿龙焰与星光同在，护你安然完成今夜的工作。"],
        ],
        en: [
          ["Expedition Ranger: Looking over snowy peaks from marble steps clears every doubt.", "Expedition Ranger: Crimson-gold lotus embers soften even the sharpest northern wind."],
          ["Dragon Guardian: Even under mountain snow, the gentle spark of life never fades.", "Dragon Guardian: The whelplings dance around the flame—let yourself breathe easy too."],
          ["Astral Artificer: The sanctuary's ancient oath echoes the harmony of the stars.", "Astral Artificer: Warm golden runes across dark stone bring quiet reassurance."],
          ["Frost Runeknight: Seeing living flame endure here makes the frost far easier to bear.", "Frost Runeknight: May dragonfire and starlight see your work safely through tonight."],
        ],
      },
    },
  },
  {
    id: "ulduar-observatory",
    names: { zh: "奥杜尔星厅", en: "Ulduar Star Hall" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px, 50vh) - 64px)",
      composerState: {
        light: { line: "#3C62A8", shimmer: "#C4912C" },
        dark: { line: "#82B8FF", shimmer: "#F0C86B" },
      },
      hero: {
        headline: {
          zh: "星轨流转，洞察万物",
          en: "Starlight reveals the path",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#3A6BB5", "#C4912C", "#7A5BB8", "#4D88B8"],
            star: "#B58322",
            alpha: 0.4,
          },
          dark: {
            motes: ["#7AB8FF", "#F0C869", "#B49BFF", "#A6E2FF"],
            star: "#FFE082",
            alpha: 0.5,
          },
        },
      },
      placeholders: {
        zh: "奥杜尔的星盘已校准，交出待推演的难题吧…",
        en: "Ulduar's astrolabe is aligned — bring forth your next puzzle…",
      },
      phrases: {
        zh: [
          ["游侠斥候：这只发条小猫头鹰还会眨眼！泰坦遗迹真是奇妙。", "游侠斥候：整片银河托在掌心里，感觉再难的迷宫都能走通。"],
          ["红龙守望者：泰坦留下的黄铜星盘，历经千年依旧精密运转。", "红龙守望者：金色星环缓缓旋转，正适合静下心来深度思考。"],
          ["德莱尼秘法师：校准晶棱与经纬，繁复线索很快就会水落石出。", "德莱尼秘法师：星海在圆台上升起，每一道光轨都在回应你的构想。"],
          ["黑锋骑士：在星厅里推演全局，确实比单打独斗从容得多。", "黑锋骑士：光轨清晰、步调沉稳，这一步交给你尽可放心。"],
        ],
        en: [
          ["Expedition Ranger: That little brass clockwork owl blinks! Titan halls are wild.", "Expedition Ranger: Holding a whole galaxy in one palm—no maze stands a chance."],
          ["Dragon Guardian: Titan brass astrolabes still turn with timeless precision.", "Dragon Guardian: Golden star-rings spinning gently—ideal for deep, clear thought."],
          ["Astral Artificer: Align prism and meridian, and tangled threads fall right into place.", "Astral Artificer: The nebula rises above the dais—every orbit answers your design."],
          ["Frost Runeknight: Mapping the whole board from the star hall beats charging in blind.", "Frost Runeknight: Clear trajectories and steady cadence—you've got this well in hand."],
        ],
      },
    },
  },
  {
    id: "icecrown-watch",
    names: { zh: "冰冠霜望", en: "Icecrown Citadel Watch" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 470px, 50vh)",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(38vw, 470px, 50vh)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 470px, 50vh) - 64px)",
      composerState: {
        light: { line: "#265A8C", shimmer: "#569CD6" },
        dark: { line: "#6EC4F8", shimmer: "#C4EEFF" },
      },
      hero: {
        headline: {
          zh: "凛霜在侧，步履从容",
          en: "Calm steps through the frost",
        },
        ambient: {
          kind: "hearth-embers",
          light: {
            motes: ["#3877B5", "#6BA5D9", "#8FBCE0", "#2C5E92"],
            star: "#2F6CA8",
            alpha: 0.42,
            drift: "down",
          },
          dark: {
            motes: ["#86D4FF", "#B8EAFF", "#5DA8E8", "#E0F7FF"],
            star: "#9CE3FF",
            alpha: 0.5,
            drift: "down",
          },
        },
      },
      placeholders: {
        zh: "霜雪静谧，把棘手任务交过来，一步步稳扎稳打…",
        en: "Quiet snow on the ramparts — hand over the tough task step by step…",
      },
      phrases: {
        zh: [
          ["游侠斥候：晴雪下的堡垒城垛视野真开阔，那只冰霜小雏龙也挺精神！", "游侠斥候：霜纹亮起的时候气势十足，北境防线固若金汤。"],
          ["红龙守望者：再凛冽的冰霜，只要心怀守护之意，也能化作温和的力量。", "红龙守望者：寒星映月，愿冷静与定力陪伴你直面每一场硬仗。"],
          ["德莱尼秘法师：冰晶符文结构井然有序，越是复杂的问题越要保持冷静。", "德莱尼秘法师：长阶之上霜光流转，前路早已清晰可见。"],
          ["黑锋骑士：晨雪正好，小家伙在城垛上精神得很——咱们先理清头绪再出发。", "黑锋骑士：霜刃在手、步履不乱，再棘手的难题也能一步步拿下。"],
        ],
        en: [
          ["Expedition Ranger: Crisp snow and clear battlements—that frost dragonet looks lively!", "Expedition Ranger: When those frost runes ignite, the whole citadel feels unshakable."],
          ["Dragon Guardian: Even biting frost turns steady and kind in a guardian's hands.", "Dragon Guardian: Cold stars and bright moon—may calm clarity guide your toughest work."],
          ["Astral Artificer: Crystalline runes follow crisp geometry; stay cool and solve it cleanly.", "Astral Artificer: Frostlight traces every step ahead—the path is clear."],
          ["Frost Runeknight: Bright morning snow and a spirited dragonet—let's plan before marching.", "Frost Runeknight: Runeblade steady, pace unbroken—we'll crack any challenge step by step."],
        ],
      },
    },
  },
];

export default family;
