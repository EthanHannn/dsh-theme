import { createVividFamily } from "./create-vivid-family.js";

// 以专属日常场景组织浅深两种活动，简约配对复用同一色板。
const family = createVividFamily({
  "id": "solo-shadow-patrol",
  "phrases": {
    "zh": [
      [
        "程肖宇：先看清魔晶，再判断路线。",
        "程肖宇：这一点发现，也算收获。"
      ],
      [
        "车海印：地图在这里，别漏掉岔路。",
        "车海印：出发前，再核对一遍。"
      ],
      [
        "程肖宇：补给收好，下一段路还很长。",
        "程肖宇：准备充分，才走得更远。"
      ],
      [
        "车海印：我举着灯，你慢慢整理。",
        "车海印：周围由我留意。"
      ]
    ],
    "en": [
      [
        "Jinwoo: Check the crystal before choosing a route.",
        "Jinwoo: Even a small find is worth keeping."
      ],
      [
        "Hae-in: Here is the map. Watch the forks.",
        "Hae-in: One more check before we move."
      ],
      [
        "Jinwoo: Pack the supplies. There is more road ahead.",
        "Jinwoo: Good preparation takes us farther."
      ],
      [
        "Hae-in: I will hold the lamp while you sort.",
        "Hae-in: I will keep an eye on our surroundings."
      ]
    ]
  },
  "light": {
    "paper": "#F1F4FA",
    "vividPaper": "#E8EDF4",
    "ink": "#2B3548",
    "brand": "#385A94",
    "brandText": "#FFFFFF",
    "signature": "#5D4777",
    "deepAccent": "#385A94",
    "success": "#3F6A5D",
    "error": "#A63E58",
    "warning": "#795C27"
  },
  "dark": {
    "ground": "#141B2A",
    "vividPaper": "#1C2334",
    "text": "#EAF0FA",
    "brand": "#A8C5FF",
    "brandText": "#172135",
    "signature": "#C7B6F1",
    "deepAccent": "#A8C5FF",
    "success": "#9FD6C3",
    "error": "#F3A8BE",
    "warning": "#E2CA96"
  },
  "signaturePrefix": "solo-shadow-patrol",
  "names": {
    "zh": "我独自升级 · 影域巡行",
    "en": "Solo Leveling · Shadow Patrol"
  }
});

family.sortKey = "solo-01-shadow-patrol";
family.light.textSecondary = "#536176";
family.dark.textSecondary = "#C5D0E2";
family.decor.wallpaperSize = "min(29vw, 440px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 0.72)), max(230px, calc((100vw - 1200px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 24px bottom 18px";
family.decor.heroTranslate = "calc(-0.3 * min(29vw, 440px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(29vw, 440px) - 64px)";

family.originalArtworkNames = { zh: "影域巡行", en: "Shadow Patrol" };
family.artworks = [
  {
    id: "riverfront-blades",
    names: { zh: "汉江与影刃", en: "Riverfront Walk & Shadow Blades" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.75)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["程肖宇：早安，顺路买了两杯冰美式——汉江风不大，先看看今天日程。", "程肖宇：深夜巡域由我与伊格利特清场，双短刃足够了。"],
          ["车海印：平板上的今日传送门分布我整理完了，下午两点前都很稳。", "车海印：有伊格利特与你的双影刃压阵，黑夜里几乎察觉不到隐患。"],
          ["程肖宇：少见的平静早晨，不用穿战甲也能沿江慢慢走会儿。", "程肖宇：蓝光沿着刃锋收拢，雨夜黑石路已经清净。"],
          ["车海印：风衣配冰美式——难得见你也有这么像普通上班族的早晨呢。", "车海印：处理完这一区便早点收队，别让影兵久等。"],
        ],
        en: [
          ["Jinwoo: Morning. Grabbed two iced coffees—let's check today's raid roster along the Han River.", "Jinwoo: Midnight patrol under sapphire blades—Igris and I already cleared the perimeter."],
          ["Hae-in: Schedule tablet synced cleanly; no urgent gates before late afternoon.", "Hae-in: With twin mana daggers and Igris guarding behind you, midnight feels completely safe."],
          ["Jinwoo: Rare quiet morning in wool coats without dungeon alarms ringing.", "Jinwoo: Clean cobalt glow sealed tight along both curved shadow daggers."],
          ["Hae-in: Almost looks like an ordinary morning commute before S-rank duty starts.", "Hae-in: Wrap up this midnight sweep cleanly and head back."],
        ],
      },
    },
  },
  {
    id: "plaza-cavern",
    names: { zh: "协会与晶窟", en: "Association Plaza & Crystal Cavern" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["程肖宇：振浩正兴致勃勃跟车猎人核对协会攻略手提箱，活力倒是很足。", "程肖宇：晶窟深处蓝紫魔晶浓度偏高，背靠背守稳前后两面。"],
          ["车海印：振浩先生的手提箱整理得非常严谨，我这边长剑也确认无误了。", "车海印：金剑出鞘配你的影之力，这一层魔晶窟很快就能清通。"],
          ["程肖宇：白昼有柳振浩打理后勤，攻关才能专心盯着关键细节。", "程肖宇：掌心蓝焰凝聚完成，后面的晶体矿脉交给我。"],
          ["车海印：石阶阳光正好，按协会简报稳步进发即可。", "车海印：背靠背守望彼此死角，配合越来越默契了。"],
        ],
        en: [
          ["Jinwoo: Jinho seems fired up briefing Cha Hae-in on Association plaza logistics today.", "Jinwoo: Rich sapphire-violet mana crystals in this cavern—watch our flanks back-to-back."],
          ["Hae-in: Everything inside Yoo Jinho's armored briefcase checks out; hilt secured cleanly.", "Hae-in: Slender golden longsword drawn steady alongside your shadow mana."],
          ["Jinwoo: With reliable logistics out front, clearing deeper floors runs twice as smooth.", "Jinwoo: Cobalt aura locked tight—leave the rear passage to me."],
          ["Hae-in: Clear morning steps outside Association headquarters before entering.", "Hae-in: Back-to-back coverage inside glittering crystal caverns feels effortless."],
        ],
      },
    },
  },
  {
    id: "cafe-skyline",
    names: { zh: "银杏与夜城", en: "Autumn Cafe & Seoul Skyline" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(36vw, 460px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(36vw, 460px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(36vw, 460px) - 64px)",
      phrases: {
        zh: [
          ["程肖宇：银杏叶落进咖啡露台，听振浩在桌对面神采飞扬比划公会计画也不错。", "程肖宇：首尔天台夜灯亮得安静，手里热咖啡刚暖到掌心。"],
          ["车海印：看见你坐在秋日咖啡桌前这么放松笑起来，连攻略笔记都温和了。", "车海印：靠在玻璃栏杆旁并肩吹吹晚风，比任何庆功宴都更让人开心。"],
          ["程肖宇：两杯冰焦糖拿铁，一份手写笔记本——下午的节奏慢得刚刚好。", "程肖宇：零星蓝色魔力余烬散进星夜，今晚不用赶赴任何战场。"],
          ["车海印：金黄银杏落满首尔街头，适合把烦恼先留在咖啡桌外。", "车海印：这座灯火通明的城市在脚下安睡，我们也是。"],
        ],
        en: [
          ["Jinwoo: Ginkgo leaves drifting past our outdoor cafe table while Jinho sketches guild plans over iced lattes.", "Jinwoo: Quiet Seoul skyline from the midnight glass balcony—two warm cups, zero alarms."],
          ["Hae-in: Seeing you smile so easily across an autumn café table makes all the raids worthwhile.", "Hae-in: Leaning shoulder-to-shoulder at the rooftop rail beats any noisy banquet."],
          ["Jinwoo: Two iced caramel lattes and a quiet afternoon notebook—no dungeon rush today.", "Jinwoo: Faint cobalt embers fading softly against starry skyscraper lights."],
          ["Hae-in: Crisp golden autumn air and calm schedules deserve a long break.", "Hae-in: Whole city sleeping peacefully below—good night to rest beside you."],
        ],
      },
    },
  },
];

export default family;
