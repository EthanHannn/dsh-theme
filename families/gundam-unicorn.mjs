import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, paired with each sidebar companion.
const family = createVividFamily({
  "id": "gundam-unicorn",
  "signaturePrefix": "gundam-unicorn",
  "names": {
    "zh": "高达 · 独角兽觉醒",
    "en": "Gundam · Unicorn Awakening",
  },
  "phrases": {
    "zh": [
      [
        "独角兽：静候下一次启程。",
      ],
      [
        "觉醒：微光也能照见可能。",
      ],
      [
        "哈罗：哈罗，状态良好！",
      ]
    ],
    "en": [
      [
        "Unicorn: Waiting for the next departure.",
      ],
      [
        "Awakening: A small light reveals possibility.",
      ],
      [
        "Haro: Haro! All systems ready!",
      ]
    ],
  },
  "light": {
    "paper": "#F6F7F9",
    "vividPaper": "#EEF0F4",
    "ink": "#273345",
    "brand": "#506581",
    "brandText": "#FFFFFF",
    "signature": "#A83E5D",
    "deepAccent": "#A83E5D",
    "success": "#356B58",
    "error": "#AE3B52",
    "warning": "#7D5F21",
  },
  "dark": {
    "ground": "#111823",
    "vividPaper": "#161F2D",
    "text": "#F0F4FF",
    "brand": "#B8CCEC",
    "brandText": "#162337",
    "signature": "#F2A3BD",
    "deepAccent": "#F2A3BD",
    "success": "#9FD4B6",
    "error": "#F4A6B6",
    "warning": "#E4C98B",
  }
});

// Keep secondary labels readable on tinted hover surfaces.
family.dark.textSecondary = "#B2B6C1";

// Keep the group compact and the central reading area clear.
family.decor.wallpaperSize = "min(34vw, 440px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(34vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "港湾觉醒", en: "Harbor & Tonfa" };
family.artworks = [
  {
    id: "cage-magnum",
    names: { zh: "线性笼与马格南", en: "Linear Cage & Magnum" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["独角兽：纯白单角静候于工业七号线性整备笼，一尘不染。", "独角兽：毁灭模式展开，光束马格南步枪锁定夜空目标！"],
          ["觉醒：白昼里的沉静纯白，只等待真正需要回应的时刻。", "觉醒：赤红精神框架沿装甲接缝灼灼流转。"],
          ["哈罗：哈罗！线性笼检测正常！", "哈罗：哈罗！NT-D 形态开启！"],
        ],
        en: [
          ["Unicorn: Pure white single-horn poise waiting calmly inside the cage.", "Unicorn: Destroy Mode engaged—Beam Magnum leveled into night orbit!"],
          ["Awakening: Quiet matte-white stillness before possibilities unfold.", "Awakening: Ruby-crimson Psycho-Frame seams blazing clear across every joint."],
          ["Haro: Haro! Cage alignment green!", "Haro: Haro! Destroy Mode active!"],
        ],
      },
    },
  },
  {
    id: "desert-banshee",
    names: { zh: "沙海与报丧女妖", en: "Desert & Banshee" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["独角兽：踏过烈日沙丘巡航，白盾与步枪稳稳守住侧翼。", "独角兽：黑金狮鬃的二号机女妖现身于星海之中！"],
          ["觉醒：金色沙海之上，纯白机影走得从容笃定。", "觉醒：黑曜石装甲内涌动着炽烈金焰般的共鸣光泽。"],
          ["哈罗：哈罗！沙地巡逻一切正常！", "哈罗：哈罗！黑金二号机信号高能！"],
        ],
        en: [
          ["Unicorn: Steady stride across sunlit desert sands in pure Unicorn Mode.", "Unicorn: Obsidian-and-gold Banshee rising silent in midnight space!"],
          ["Awakening: Calm determination beneath bright morning desert skies.", "Awakening: Amber-gold Psycho-Frame glowing fierce along dark armor."],
          ["Haro: Haro! Desert route all clear!", "Haro: Haro! Unit-02 gold output rising!"],
        ],
      },
    },
  },
  {
    id: "catapult-crystal",
    names: { zh: "甲板与翠晶盾", en: "Catapult & Emerald Shield" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["独角兽：殖民卫星弹射轨道清晨开闸，双加特林装盾完成。", "独角兽：光束已成守护的绿芒——三面护盾伴我同守星夜。"],
          ["觉醒：清朗晨风里的双联装准备，稳妥迈出下一步。", "觉醒：超越红光后的翡翠结晶微光，温柔却坚不可摧。"],
          ["哈罗：哈罗！双加特林就绪！", "哈罗：哈罗！翡翠护盾共鸣稳定！"],
        ],
        en: [
          ["Unicorn: Dual beam gatlings latched under shield on the sunny colony catapult.", "Unicorn: Awakened emerald crystal radiance—three floating shields stand guard."],
          ["Awakening: Crisp morning readiness overlooking the spinning colony ring.", "Awakening: Peaceful jade Psycho-Frame transcending conflict into pure defense."],
          ["Haro: Haro! Twin gatlings mounted!", "Haro: Haro! Triple crystal shields flying!"],
        ],
      },
    },
  },
];

export default family;
