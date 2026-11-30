import { createVividFamily } from "./create-vivid-family.js";

// 同一戴夫造型连接浅深两幅独立的植物日常。
const family = createVividFamily({
  id: "doro-pvz-cattail-rainpool",
  signaturePrefix: "doro-pvz-cattail-rainpool",
  names: {
    zh: "咕嘎和 Doro · 植物大战僵尸 · 香蒲雨池",
    en: "Guga & Doro · Plants vs. Zombies · Cattail Rainpool",
  },
  phrases: {
    zh: [
      [
        "doro～叶舟放轻一点，雨池就不晃啦。",
        "doro！这一片小叶子，也想去兜兜风。",
      ],
      [
        "doro？小水珠，先在碟子里歇一会儿。",
        "doro～香蒲看着呢，慢慢把船放下。",
      ],
      [
        "doro～叶面擦干，夜风就不凉啦。",
        "doro！今天的小航行，平安靠岸。",
      ],
      [
        "doro～小毛巾卷好，明天再来放船。",
        "doro！锅帽上的雨声，也收工啦。",
      ],
    ],
    en: [
      [
        "Doro~ Gently. Keep our tiny pool still.",
        "Doro! Even a little leaf wants a boat ride.",
      ],
      [
        "Doro? Little raindrops, rest in this saucer.",
        "Doro~ Cattail is watching. Lower the boat slowly.",
      ],
      [
        "Doro~ Dry leaves stay cozy in the evening breeze.",
        "Doro! Our little voyage is safely ashore.",
      ],
      [
        "Doro~ Towel rolled. More little voyages tomorrow.",
        "Doro! Even the rain on my pot has clocked out.",
      ],
    ],
  },
  light: {
    paper: "#EDF5F2",
    vividPaper: "#D9E8E1",
    ink: "#29473F",
    brand: "#326455",
    brandText: "#FFFFFF",
    signature: "#59452A",
    deepAccent: "#326455",
    success: "#38674D",
    error: "#9D454D",
    warning: "#79501F",
  },
  dark: {
    ground: "#202B2C",
    vividPaper: "#314644",
    text: "#F5F0E9",
    brand: "#AED8C6",
    brandText: "#202B2C",
    signature: "#E7D0A4",
    deepAccent: "#AED8C6",
    success: "#B3D5BA",
    error: "#F1B1B8",
    warning: "#E9CB9B",
  },
});

family.sortKey = "guga-doro-03-pvz-12-cattail-rainpool";
family.light.textSecondary = "#456258";
family.dark.textSecondary = "#C3D8D0";
// 统一头部观感尺寸，并为正文与输入区保留空间。
family.decor.wallpaperSize = "min(32vw, 460px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)), max(250px, calc((100vw - 1160px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 16px bottom 12px";
family.decor.heroTranslate = "calc(-0.3 * min(32vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(32vw, 460px) - 64px)";
family.originalArtworkNames = { zh: "纸船荷露", en: "Paper Boat & Dew" };

// 四组香蒲雨池日常共用青绿水韵配色、文件夹与侧栏伙伴。
family.artworks = [
  {
    id: "rainleaf-canopy",
    names: { zh: "听雨叶篷", en: "Rain-Leaf Canopy" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～举起大荷叶撑起雨棚，早晨踩水坑最开心！", "doro！趴进青苔雨叶篷里，看萤火虫一闪一闪。"],
          ["doro？雨滴顺着叶尖滴答答落进小水洼里啦。", "doro～小铜灯挂在弯木枝上，叶篷里暖呼呼的。"],
          ["doro～猫尾草小猫踢起一朵朵透明小水花。", "doro！外头下着轻雨，格子小被和枕头正好一起躲雨。"],
          ["doro！石阶湿漉漉却好清凉，锅帽替我们接住夏风。", "doro～萤光陪着雨声慢慢唱，今天也很安稳。"],
        ],
        en: [
          ["Doro~ Big dewy lotus umbrella ready for morning puddles!", "Doro! Cozy under the mossy rain-leaf shelter with fireflies."],
          ["Doro? Cool raindrops drip gently off the leaf rim.", "Doro~ Brass lantern lit beneath our arched leaf roof."],
          ["Doro~ Little cattail kitty splashes bright clear ripples!", "Doro! Plaid blanket tucked snug while rain patters outside."],
          ["Doro! Cool stepping stones and bright after-rain air.", "Doro~ Soft firefly sparks glow beside quiet moss."],
        ],
      },
    },
  },
  {
    id: "lilypad-lanterns",
    names: { zh: "睡莲灯池", en: "Lilypad Lanterns" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～踩上大片睡莲叶，用小竹桨慢慢划向池心！", "doro！坐在木栈桥边，用小网兜把纸莲灯轻轻捞起。"],
          ["doro？戴好折叠小叶帽，小猫站在船头稳稳的呢。", "doro～暖黄荷花灯一盏一盏漂在银色月波上。"],
          ["doro～涟漪一圈圈荡开，水面亮晶晶像一面镜子。", "doro！晚风把花瓣吹向木桥，小猫也睁大眼睛看着。"],
          ["doro！睡莲叶舟载着早晨的阳光出发啦。", "doro～水灯接回来歇一歇，夜池静谧又温柔。"],
        ],
        en: [
          ["Doro~ Balancing steady on a giant lilypad with a bamboo oar!", "Doro! Sitting on the wooden dock guiding floating lotus lanterns."],
          ["Doro? Wearing a tiny folded leaf hat like a proud skipper!", "Doro~ Pale-amber paper petals glow across moonlit ripples."],
          ["Doro~ Gentle ripples carry our leafy ferry smoothly forward.", "Doro! Small wicker net keeps every paper lantern safe."],
          ["Doro! Sunny pond cruise with our little pink-hooded friend.", "Doro~ Tranquil water lanterns drifting home to pier."],
        ],
      },
    },
  },
  {
    id: "cattail-fireflies",
    names: { zh: "苇岸萤瓶", en: "Cattail Fireflies" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～香蒲芦苇在岸边摇晃，先咬一口冰甜小西瓜！", "doro！拔开软木塞，小玻璃瓶里的萤火虫亮起来啦。"],
          ["doro？小石茶杯和野餐布铺平了，一起来芦苇畔歇息。", "doro～小猫裹着毛巾卷在竹篮里打起呼噜来啦。"],
          ["doro～红瓤西瓜甜滋滋的，连池边野花都凑过来看。", "doro！琥珀溪光照亮苔石，借一瓶星光慢慢走。"],
          ["doro！有茶点也有西瓜，晴天芦苇岸太惬意了。", "doro～晚风轻轻拂过苇叶，守护这一篮好梦。"],
        ],
        en: [
          ["Doro~ Sweet crisp watermelon slices by the sunny cattail reeds!", "Doro! Uncorking a jar overflowing with warm golden fireflies."],
          ["Doro? Checkered cloth and stone teacups ready by the water.", "Doro~ Little kitty is fast asleep inside the reed basket."],
          ["Doro~ Crisp red watermelon tastes just like summer morning.", "Doro! Soft amber jar glow lighting our mossy creek stones."],
          ["Doro! Relaxed picnic among soft nodding reeds and clover.", "Doro~ Quiet stream music beneath a tiny hanging lantern."],
        ],
      },
    },
  },
];

export default family;
