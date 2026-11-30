import { createVividFamily } from "./create-vivid-family.js";

// The floating sword connects gentle balance practice with evening snack delivery.
const family = createVividFamily({
  id: "doro-sword-cloud-retreat",
  signaturePrefix: "doro-sword-cloud-retreat",
  names: {
    zh: "咕嘎和 Doro · 剑仙 · 云岫剑庐",
    en: "Guga & Doro · Sword Immortal · Cloudpeak Retreat",
  },
  phrases: {
    zh: [
      [
        "doro～轻一点，花瓣还在剑上呢。",
        "doro？今天先练稳稳地飞。",
      ],
      [
        "doro！小飞剑，绕个小圈圈回来。",
        "doro～不用飞很远，陪着我就好。",
      ],
      [
        "doro！御剑送点心，也算修行呀。",
        "doro～慢慢飞，别把小糕点晃掉啦。",
      ],
      [
        "doro～剑擦亮了，今天也修行圆满。",
        "doro！明天再一起追云朵吧。",
      ],
    ],
    en: [
      [
        "Doro~ Gently. The petal is still on the blade.",
        "Doro? A steady hover comes first.",
      ],
      [
        "Doro! Little sword, one tiny circle and back.",
        "Doro~ Stay close. That is far enough.",
      ],
      [
        "Doro! Flying snacks count as training too.",
        "Doro~ Easy now. Keep the little cakes steady.",
      ],
      [
        "Doro~ Sword polished. A good day of practice.",
        "Doro! We can chase the clouds tomorrow.",
      ],
    ],
  },
  light: {
    paper: "#F3F8F1",
    vividPaper: "#E1EDE2",
    ink: "#314842",
    brand: "#3D6C68",
    brandText: "#FFFFFF",
    signature: "#78445E",
    deepAccent: "#3D6C68",
    success: "#356E53",
    error: "#A34C59",
    warning: "#795222",
  },
  dark: {
    ground: "#202D33",
    vividPaper: "#32464C",
    text: "#F4F4ED",
    brand: "#B8D9CE",
    brandText: "#202D33",
    signature: "#F6DBE9",
    deepAccent: "#B8D9CE",
    success: "#B0D9BE",
    error: "#F0ADB8",
    warning: "#EBD09F",
  },
});

family.sortKey = "guga-doro-08-sword-01-cloud-retreat";
family.light.textSecondary = "#4C6560";
family.dark.textSecondary = "#CBDED7";
// Match apparent head scale while keeping each mode's own pose and story.
family.decor.wallpaperSize = "min(32vw, 460px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)), max(250px, calc((100vw - 1160px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 16px bottom 12px";
family.decor.heroTranslate = "calc(-0.3 * min(32vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(32vw, 460px) - 64px)";
family.originalArtworkNames = { zh: "御剑茶点", en: "Blade & Treats" };

// 四组云岫剑庐日常共用青岚剑修配色、文件夹与侧栏伙伴。
family.artworks = [
  {
    id: "cloud-flute",
    names: { zh: "御剑月憩", en: "Cloud & Moon Flute" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～张开双爪踩稳青玉飞剑，穿过软绵绵的云海和松梢！", "doro！侧躺在悬空青光飞剑上，对着月洞石拱轻吹玉笛。"],
          ["doro？今天的云朵像不像棉花糖？连飞剑都飞得更轻快啦。", "doro～月弧花架亮起灯笼，清冽的水声伴着笛韵荡开。"],
          ["doro～剑诀先记一半，今天重点练习稳稳追风！", "doro！夜风吹起发带和广袖，月下枕剑而卧太逍遥。"],
          ["doro！松枝上的小花瓣也在替我们的平衡鼓掌呢。", "doro～清笛声渐渐落下，星月在潭水中静静安眠。"],
        ],
        en: [
          ["Doro~ Paws stretched wide—gliding smoothly over clouds and bonsai pine!", "Doro! Reclining lazily on the glowing jade sword playing a flute."],
          ["Doro? The soft ivory clouds look just like fluffy marshmallows!", "Doro~ Stone crescent arch and tiny falls chime beneath moonlight."],
          ["Doro~ Steady balance first, cloud surfing fun second!", "Doro! Gentle breeze trailing ribbons beside glowing silver water."],
          ["Doro! Even mountain blossoms cheered for that landing.", "Doro~ Quiet jade flute echoes softly into a serene night."],
        ],
      },
    },
  },
  {
    id: "bamboo-halo",
    names: { zh: "竹庐剑阵", en: "Scroll & Sword Halo" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～青石圆桌研好墨，拿起大毛笔临摹一枚小飞剑符纹。", "doro！坐在发光白玉莲座上静气凝神，三柄飞剑围成光弧。"],
          ["doro？这笔剑气是不是画得圆滚滚的？看着特别有福气呢！", "doro～闭目澄心的一刻，连竹林晚风和萤光都安静下来。"],
          ["doro～瓶中桃花配砚台墨香，早晨的书案修习最养心。", "doro！三道青白剑芒悬在身后，像护着小小莲台的光环。"],
          ["doro！卷轴收笔啦，今天的小篆剑谱满分过关。", "doro～玉莲散出柔和清光，夜间灵修圆满收功。"],
        ],
        en: [
          ["Doro~ Grinding fresh black ink to brush a cute little sword talisman!", "Doro! Meditating serenely on a glowing white-jade lotus pedestal."],
          ["Doro? Look how round and cheerful this brushed emblem turned out!", "Doro~ Three miniature jade blades orbiting in a calm cyan halo."],
          ["Doro~ Rice-paper scroll laid neatly on mossy carved stone.", "Doro! Soft lotus light and gentle mist ring the quiet sanctuary."],
          ["Doro! Brush down, ink dry—morning scripture calligraphy complete.", "Doro~ Deep breath centered in peaceful midnight clarity."],
        ],
      },
    },
  },
  {
    id: "peach-bridge",
    names: { zh: "桃涧云桥", en: "Peach Tea & Bridge" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～桃花树下提壶斟茶，清甜的山泉飘着花瓣香！", "doro！提着八角青玉小灯笼踏过云桥，飞剑在袖边乖乖跟着。"],
          ["doro？粉色花瓣悄悄落进茶杯里，喝一口像春天在舌尖散开。", "doro～雾气漫过石桥栏杆，灯笼光帮我们把前路照得亮亮的。"],
          ["doro～青瓷壶暖手又好看，小茶桌边听见潺潺溪水声。", "doro！夜巡归来不用急着赶路，云海桥畔慢慢散步也很棒。"],
          ["doro！留一杯桃花春茶，给练剑回来的好朋友。", "doro～收剑归鞘熄灯火，山涧云雾伴着好梦夜深。"],
        ],
        en: [
          ["Doro~ Pouring fragrant spring tea beneath pink peach blossoms!", "Doro! Stepping calmly over the cloud bridge with a jade lantern."],
          ["Doro? A soft pink petal drifted right beside our celadon teacup!", "Doro~ Silver-jade sword glides dutifully beside our flowing sleeve."],
          ["Doro~ Clear spring stream trickling softly past mossy rocks.", "Doro! Warm amber lantern glow piercing quiet mountain mist."],
          ["Doro! Fresh spring tea brewed for after-practice rest.", "Doro~ Homebound across stone arches wrapped in starry clouds."],
        ],
      },
    },
  },
];

export default family;
