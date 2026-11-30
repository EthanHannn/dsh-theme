import { createVividFamily } from "./create-vivid-family.js";

const family = createVividFamily({
  id: "saint-seiya-bronze",
  signaturePrefix: "ssb",
  names: {
    zh: "圣斗士 · 天马流星",
    en: "Saint Seiya · Pegasus Meteor"
  },
  phrases: {
    zh: [
      [
        "星矢：燃烧吧，小宇宙！",
        "星矢：还有下一拳！"
      ],
      [
        "紫龙：稳住心，也稳住拳。",
        "紫龙：这一关，一起闯过去。"
      ],
      [
        "冰河：冰雪会指引方向。",
        "冰河：冷静，看清对手。"
      ],
      [
        "瞬：锁链会守护大家。",
        "瞬：我不愿伤害任何人。"
      ],
      [
        "一辉：凤凰会再次归来。",
        "一辉：这里交给我。"
      ]
    ],
    en: [
      [
        "Seiya: Burn, my Cosmos!",
        "Seiya: One more punch!"
      ],
      [
        "Shiryu: A steady heart, a steady fist.",
        "Shiryu: We will pass this trial together."
      ],
      [
        "Hyoga: Let the ice guide us.",
        "Hyoga: Stay calm. Watch closely."
      ],
      [
        "Shun: These chains will protect us.",
        "Shun: I do not wish to hurt anyone."
      ],
      [
        "Ikki: The phoenix rises again.",
        "Ikki: Leave this to me."
      ]
    ]
  },
  light: {
    paper: "#F5F7FA",
    vividPaper: "#EDF2F7",
    ink: "#25334A",
    brand: "#315A91",
    brandText: "#FFFFFF",
    signature: "#B4444C",
    deepAccent: "#587C91",
    success: "#3D7862",
    error: "#AD414B",
    warning: "#91691F"
  },
  dark: {
    ground: "#101827",
    vividPaper: "#101B2C",
    text: "#ECF1FA",
    brand: "#91BDF1",
    brandText: "#13233A",
    signature: "#F18B91",
    deepAccent: "#DFC586",
    success: "#88C8AF",
    error: "#F18B91",
    warning: "#D7BA75"
  }
});

family.decor.headerArt = { bakedHorizontalFade: true };
family.decor.wallpaperSize = "min(44vw, 560px, 56vh)";
family.decor.wallpaperPosition = "right 32px bottom 20px";
family.decor.heroTranslate = "calc(-0.4 * min(44vw, 560px, 56vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(44vw, 560px, 56vh) - 64px)";

family.originalArtworkNames = { zh: "圣域晨誓", en: "Sanctuary Dawn" };
family.artworks = [
  {
    id: "marble-meteor",
    names: { zh: "石阶与流星", en: "Marble & Meteor" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["星矢：紫龙站在身旁，白石阶再高也只是一步之遥！", "星矢：迎向星夜吧——天马流星拳！"],
          ["紫龙：这一程我护你同行，放手向前冲。", "紫龙：他的星光越来越沉稳有力了。"],
          ["冰河：石阶的风很清澈，两人并肩气势真稳。", "冰河：夜空下的苍蓝流星连成了一片光带。"],
          ["瞬：大家互相信任着迈出每一步。", "瞬：星矢挥拳时的光明，总能照亮黑夜。"],
          ["一辉：继续向上走，后面不必回头。", "一辉：够亮了，天马的拳。"],
        ],
        en: [
          ["Seiya: With Shiryu beside me, no Sanctuary stairway feels too steep!", "Seiya: Across the midnight stones—Pegasus Meteor Fist!"],
          ["Shiryu: Walk steadily, Seiya. I have your back.", "Shiryu: Each starlight burst lands cleaner than before."],
          ["Hyoga: Crisp wind over white marble—solid resolve between those two.", "Hyoga: Sapphire meteors streaking clear across the night sky."],
          ["Shun: Trusting one another makes every step lighter.", "Shun: Seiya's fist always carries light into the dark."],
          ["Ikki: Keep climbing ahead without looking back.", "Ikki: Sharp strikes, Pegasus."],
        ],
      },
    },
  },
  {
    id: "coast-diamond",
    names: { zh: "海台与星尘", en: "Terrace & Diamond Dust" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["星矢：海风吹着圣衣亮闪闪的，难得这么轻松！", "星矢：哇，冰河这一招让整个广场都像降了银雪！"],
          ["紫龙：静水般的沉着，也蕴含着不可动摇的意志。", "紫龙：天鹅在夜风里展开了最纯澈的霜翼。"],
          ["冰河：碧海白石露台上整备完毕，随时可以动身。", "冰河：在星夜静气中凝聚——钻石星尘拳！"],
          ["瞬：海浪拍在悬崖边上，连银色锁链都跟着轻轻响着。", "瞬：晶莹的冰花旋风既温柔又凛冽。"],
          ["一辉：偶尔吹吹海风整顿心情也不坏。", "一辉：极北的寒光越来越沉静了。"],
        ],
        en: [
          ["Seiya: Sunlight off the Aegean sea makes silver and rose Cloths gleam!", "Seiya: Watch out—Hyoga just turned the courtyard into silver frost!"],
          ["Shiryu: Still coastal breeze, resolute hearts beneath.", "Shiryu: The northern swan spreads crystal wings across midnight."],
          ["Hyoga: Rested along the sunlit terrace—chains and frost both ready.", "Hyoga: Breathe in the night chill—Diamond Dust!"],
          ["Shun: Ocean wind hums softly across the Nebula chains.", "Shun: Gentle drifting ice feathers yet sharp as starlight."],
          ["Ikki: A quiet coastal pause isn't bad once in a while.", "Ikki: Cold, steady focus from Cygnus."],
        ],
      },
    },
  },
  {
    id: "colonnade-phoenix",
    names: { zh: "石廊与凤翼", en: "Colonnade & Phoenix Wings" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["星矢：有那两兄弟站在长廊光里，气场立刻不一样了！", "星矢：看啊，凤凰之翼划破夜空亮起来了！"],
          ["紫龙：历经灰烬重燃的光芒，是最可靠的防线。", "紫龙：赤金凤羽照亮整片星夜废墟。"],
          ["冰河：夕阳透过石灰岩柱照在他们身上，很安稳的画面。", "冰河：好炽热而不乱的火焰小宇宙。"],
          ["瞬：哥哥站在旁边时，我总算能把锁链松下来一会儿。", "瞬：不管多黑的夜里，只要火鸟展开双翼就能认出哥哥。"],
          ["一辉：瞬，跟紧我走过这道晴廊就够了。", "一辉：从灰烬中展翼——凤凰幻焰将守护眼前之路！"],
        ],
        en: [
          ["Seiya: Those two brothers standing in golden afternoon stone light look rock solid!", "Seiya: Look up—the Phoenix flame wings just lit the whole night sky!"],
          ["Shiryu: Light reborn from ashes makes the staunchest shield.", "Shiryu: Golden-orange plumage blazing proudly over dark ruins."],
          ["Hyoga: Warm sunbeams across limestone columns bring calm peace.", "Hyoga: Fierce yet utterly disciplined fiery Cosmos."],
          ["Shun: With my brother beside me, even heavy chains feel light.", "Shun: Those blazing wings always shine through any darkness."],
          ["Ikki: Stay close down this sunlit colonnade, Shun.", "Ikki: Wings of the Phoenix rising—nothing stands in our way!"],
        ],
      },
    },
  },
];

export default family;
