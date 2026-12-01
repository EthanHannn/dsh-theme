import { createVividFamily } from "./create-vivid-family.js";

// Original character-inspired lines, paired with each sidebar companion.
const family = createVividFamily({
  "id": "i-am-mt-huntress",
  "signaturePrefix": "i-am-mt-huntress",
  "names": {
    "zh": "我叫MT · 美屡的林间手札",
    "en": "I Am MT · Huntress Field Notes",
  },
  "phrases": {
    "zh": [
      [
        "美屡：这条小路，先记下来。",
      ],
      [
        "美屡：弓弦检查好了，走吧。",
      ],
      [
        "美屡：灯还亮着，不着急。",
      ]
    ],
    "en": [
      [
        "Meilv: Let me mark this little trail.",
      ],
      [
        "Meilv: Bow checked. Ready to go.",
      ],
      [
        "Meilv: The lantern is still bright.",
      ]
    ],
  },
  "light": {
    "paper": "#F7F8EE",
    "vividPaper": "#EEF0DE",
    "ink": "#33352F",
    "brand": "#657A45",
    "brandText": "#FFFFFF",
    "signature": "#8A623F",
    "deepAccent": "#8A623F",
    "success": "#356B58",
    "error": "#AE3B52",
    "warning": "#7D5F21",
  },
  "dark": {
    "ground": "#192920",
    "vividPaper": "#21352A",
    "text": "#FFF9EF",
    "brand": "#BED49C",
    "brandText": "#20261D",
    "signature": "#DEBD95",
    "deepAccent": "#DEBD95",
    "success": "#9FD4B6",
    "error": "#F4A6B6",
    "warning": "#E4C98B",
  }
});

// Keep secondary labels readable on tinted hover surfaces.
family.dark.textSecondary = "#BFBFB5";

// Keep the group compact and the central reading area clear.
family.decor.wallpaperSize = "min(27vw, 350px, 42vh)";
family.decor.wallpaperPosition = "right 24px bottom 20px";
family.decor.heroTranslate = "calc(-0.3 * min(27vw, 350px, 42vh)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(27vw, 350px, 42vh) - 64px)";

family.originalArtworkNames = { zh: "林间手札", en: "Field Notes" };
family.artworks = [
  {
    id: "wolf-cliff",
    names: { zh: "林狼与月崖", en: "Timber Wolf & Moonlit Cliff" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(30vw, 380px, calc(48vh * var(--dsw-pack-wallpaper-ratio, 0.78)))",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.3 * min(30vw, 380px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(30vw, 380px) - 64px)",
      phrases: {
        zh: [
          ["美屡：小灰狼跟紧点，前面松林小径刚晒透晨露。", "美屡：月崖风清，把附魔微光箭搭稳再瞄向山脊。"],
          ["美屡：长弓扛肩头巡林最省力，这条路线很熟悉了。", "美屡：小家伙坐稳别乱动，先听听夜风里的动静。"],
          ["美屡：晴天巡山顺便核对箭囊，一路脚步都轻快。", "美屡：弯弓待发不慌不忙，星光照着山岩刚刚好。"],
        ],
        en: [
          ["Meilv: Stay close beside my boots, little wolf—the pine trail is bright this morning.", "Meilv: Moonlit cliff breeze—steady nock on a soft enchanted arrow."],
          ["Meilv: Resting my bow across one shoulder makes patrol easy.", "Meilv: Sit quiet on the mossy boulder while I scan the ridge."],
          ["Meilv: Arrows fletched, forest map rolled, and sunny miles ahead.", "Meilv: Calm breath, level draw, clear night sky above the peaks."],
        ],
      },
    },
  },
  {
    id: "owl-campfire",
    names: { zh: "林鸮与营火", en: "Woodland Owl & Campfire" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(30vw, 380px, calc(48vh * var(--dsw-pack-wallpaper-ratio, 0.85)))",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.3 * min(30vw, 380px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(30vw, 380px) - 64px)",
      phrases: {
        zh: [
          ["美屡：轻点落脚呀小猫头鹰，护腕上的皮革可给你当歇脚树枝了。", "美屡：营火小铜壶正嘟嘟冒热气，正好用鹅毛笔写完今天的手札。"],
          ["美屡：腰间羊皮卷还记着东边橡树林的路标，歇会再走。", "美屡：小狼已经在睡袋上团成毛球了，火光映着树桩真暖和。"],
          ["美屡：林间阳光照在肩头，连林鸮也好奇凑过来打招呼。", "美屡：写下最后一行见闻收好墨水，今夜露营安心睡吧。"],
        ],
        en: [
          ["Meilv: Steady now, plump little owl—my leather bracer makes a fine perch.", "Meilv: Copper kettle humming over warm embers while I ink today's journal."],
          ["Meilv: Rolled oak-glade trail map tucked neatly at my belt.", "Meilv: Timber pup curled fast asleep beside the cozy mossy stump."],
          ["Meilv: Quiet morning glade where even woodland owls drop by to visit.", "Meilv: One last quill note before calling it a peaceful night in camp."],
        ],
      },
    },
  },
  {
    id: "brook-fireflies",
    names: { zh: "溪石与萤林", en: "Brook Stones & Firefly Glade" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(30vw, 380px, calc(48vh * var(--dsw-pack-wallpaper-ratio, 0.8)))",
      wallpaperPosition: "right 24px bottom 18px",
      heroTranslate: "calc(-0.3 * min(30vw, 380px)) calc(-1 * min(6vh, 60px))",
      heroMaxWidth: "calc(100vw - 280px - min(30vw, 380px) - 64px)",
      phrases: {
        zh: [
          ["美屡：踩稳长着青苔的踏脚石过溪，前面两只蓝豆娘都在领路呢。", "美屡：玻璃瓶里的小萤火虫亮晶晶的，照着古老石碑上的林间符文。"],
          ["美屡：背篓里新采了野花和浆果，过完溪水就能晒上几束。", "美屡：石碑微光很温柔，等萤火虫歇够了就拔掉木塞放它们飞。"],
          ["美屡：溪水清亮见底，轻轻抬手保持平衡稳稳跨过去。", "美屡：林深月静，有这罐萤光陪着石碑，黑夜也像童话一样安静。"],
        ],
        en: [
          ["Meilv: Stepping lightly across mossy brook stones while two blue damselflies skim ahead.", "Meilv: Warm golden fireflies inside my glass jar beside ancient glowing woodland runes."],
          ["Meilv: Wildflower and berry basket strapped snug on one shoulder.", "Meilv: Gentle runelight and drifting fireflies—just resting a quiet moment before freeing them."],
          ["Meilv: Sparkling shallow creek and smooth stepping stones make crossing easy.", "Meilv: Under quiet night pines, tiny lantern fireflies light the whole clearing."],
        ],
      },
    },
  },
];

export default family;
