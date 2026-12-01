import { createVividFamily } from "./create-vivid-family.js";

// 以专属日常场景组织浅深两种活动，简约配对复用同一色板。
const family = createVividFamily({
  "id": "oshi-backstage-starlight",
  "phrases": {
    "zh": [
      [
        "露比：麦克风准备好，下一秒就登场！",
        "露比：这个开场，我练习过很多次啦。"
      ],
      [
        "阿库亚：场记板核对过了。",
        "阿库亚：先把眼前这一幕拍好。"
      ],
      [
        "露比：星星别针，要别得端端正正。",
        "露比：收好这颗星，明天还要闪亮登场。"
      ],
      [
        "阿库亚：热饮在这里，先歇一会儿。",
        "阿库亚：散场了，不用赶下一拍。"
      ]
    ],
    "en": [
      [
        "Ruby: Mic ready. My cue is coming!",
        "Ruby: I have practiced this entrance so many times."
      ],
      [
        "Aqua: The slate is checked.",
        "Aqua: Let us get this scene right first."
      ],
      [
        "Ruby: The star pin needs to sit just right.",
        "Ruby: Keep this star safe for tomorrow."
      ],
      [
        "Aqua: Here is your warm drink. Take a break.",
        "Aqua: The show is over. No need to rush."
      ]
    ]
  },
  "light": {
    "paper": "#FAF3F7",
    "vividPaper": "#F4EBF2",
    "ink": "#382D3E",
    "brand": "#8B365F",
    "brandText": "#FFFFFF",
    "signature": "#5C4888",
    "deepAccent": "#8B365F",
    "success": "#44694D",
    "error": "#AA3C54",
    "warning": "#7D5B24"
  },
  "dark": {
    "ground": "#1A1822",
    "vividPaper": "#272332",
    "text": "#F6EDF4",
    "brand": "#EDB0CE",
    "brandText": "#211922",
    "signature": "#CBBBED",
    "deepAccent": "#EDB0CE",
    "success": "#B7D5BD",
    "error": "#F3ABB9",
    "warning": "#E8CA94"
  },
  "signaturePrefix": "oshi-backstage-starlight",
  "names": {
    "zh": "我推的孩子 · 星幕候场",
    "en": "Oshi no Ko · Backstage Starlight"
  }
});

family.sortKey = "oshi-01-backstage-starlight";
family.light.textSecondary = "#655567";
family.dark.textSecondary = "#D4C8D7";
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "星幕候场", en: "Backstage Starlight" };
family.artworks = [
  {
    id: "studio-encore",
    names: { zh: "排练与安可", en: "Dance Studio & Stage Encore" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.75)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["露比：练舞室晨光正好，加奈前辈再来过一遍走位图！", "露比：霓虹安可舞台亮起来啦，把星光唱进每一排座位！"],
          ["阿库亚：舞蹈走位比昨天整齐多了，呼吸节奏继续保持。", "阿库亚：舞台灯光与动线全都在计划之中，放手去跳吧。"],
          ["露比：蝴蝶结和粉色运动服已经出汗，不过斗志满满！", "露比：握紧绸带麦克风的那一秒，全世界都在看着B小町！"],
          ["阿库亚：台下应援灯海比想象中更稳，稳稳唱完安可吧。", "阿库亚：完美谢幕的笑脸，比任何后台灯光都耀眼。"],
        ],
        en: [
          ["Ruby: Sunny oak studio floor—one more run of the choreography sheets, Kana!", "Ruby: Encore spotlights blazing violet and gold—B-Komachi owns this stage tonight!"],
          ["Aqua: Formation spacing looks sharper than yesterday; keep that breathing steady.", "Aqua: Stage cues and lighting marks hit right on beat."],
          ["Ruby: Pastel track jacket, victory pose, zero stage fright!", "Ruby: Ribbon mic raised high—make every eye in the dome shine back!"],
          ["Aqua: Pace the encore notes carefully and save energy for the bow.", "Aqua: Radiant twin-star stage presence from curtain up to encore."],
        ],
      },
    },
  },
  {
    id: "rooftop-vanity",
    names: { zh: "天台与妆镜", en: "Rooftop Script & Vanity Prep" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.8)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["露比：哇！加奈和MEM啾在化妆镜灯泡前合影也太闪耀了吧！", "露比：银色星形发夹别在红发上刚刚好，今晚一定大受欢迎！"],
          ["阿库亚：趁上午学校天台木椅安静，和茜再对一遍红笔标出的台词。", "阿库亚：化妆镜那边的热闹声，隔着后台门都听得一清二楚。"],
          ["露比：后台化妆包和环形自拍灯就位——3、2、1，开拍！", "露比：台前光芒的背后，是镜前一点点调整出来的自信。"],
          ["阿库亚：剧本细节和人物情绪都记在笔记本里了，准备充分。", "阿库亚：收拾好提词卡与发型，接下来就看她们的现场发挥了。"],
        ],
        en: [
          ["Ruby: Cute Hollywood vanity selfie alert—Kana and MEM-cho look totally idol-ready!", "Ruby: That silver star clip looks perfect under warm dressing-room bulbs!"],
          ["Aqua: Quiet morning breeze on the rooftop bench with Akane marking red-pen script cues.", "Aqua: Can hear those two laughing by the vanity mirror clear down the hall."],
          ["Ruby: Ring light glowing beside velvet makeup cases—snap another backstage Reel!", "Ruby: Every tiny star hair ornament adds one percent more sparkle onstage."],
          ["Aqua: Rehearsal notes aligned line-by-line before filming begins.", "Aqua: Mirrors warm, script ready—almost showtime."],
        ],
      },
    },
  },
  {
    id: "parfait-overpass",
    names: { zh: "芭菲与夜桥", en: "Shibuya Parfait & Overpass" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["露比：涩谷甜品店的草莓奶油芭菲三杯齐聚，快用自拍记住这个下午！", "露比：走过午夜人行天桥时挥着粉色星光棒，城市灯火像星海一样。"],
          ["阿库亚：听说这三杯限量芭菲差点把B小町的零花钱全都交代出去。", "阿库亚：披上厚大衣递来两罐热玉米汤，散场回家路上慢走即可。"],
          ["露比：加奈跟MEM啾都笑得好甜呀，明天还要一起去买新周边！", "露比：粉白围巾挡着夜风，手里的小星光棒还在温柔亮着呢。"],
          ["阿库亚：白天在咖啡窗边笑闹，夜里顺着天桥灯影平静收尾。", "阿库亚：星光棒还留着余温，明天也会是顺顺利利的一天。"],
        ],
        en: [
          ["Ruby: Triple layered strawberry parfaits in sunny Shibuya—selfie before the cream melts!", "Ruby: Swinging a pocket pink star lightstick on our quiet midnight overpass walk!"],
          ["Aqua: Pretty sure those giant parfait glasses drained half their weekly allowance.", "Aqua: Bundled in wool coats with warm corn-potage cans—calm stroll home."],
          ["Ruby: Kana and MEM-cho look happier than after a sold-out live show!", "Ruby: Soft city bokeh below the bridge turns the whole walk into an encore."],
          ["Aqua: Loud afternoon café celebrations followed by peaceful midnight footsteps.", "Aqua: Warm drinks, quiet overpass breeze, and safe company all the way home."],
        ],
      },
    },
  },
];

export default family;
