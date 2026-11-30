import { createVividFamily } from "./create-vivid-family.js";

// Ivory tailoring and cobalt hatband; moonlit silver replaces warm brass at night.
const family = createVividFamily({
  id: "conan-kid",
  signaturePrefix: "kaito",
  names: { zh: "名侦探柯南 · 怪盗基德 · 月白预告", en: "Detective Conan · Kaito Kid · Moonlit Calling Card" },
  phrases: {
    // Original lines matched to the hat-tip, dove and card-flourish companions.
    zh: [
      ["基德：容我先整理一下礼帽。", "基德：登场之前，细节要准备好。", "基德：今晚的月色，正合适。", "基德：这次会是个漂亮的开场。"],
      ["基德：它可比我守时多了。", "基德：风停了，稍等片刻。", "基德：别担心，它认得回家的路。", "基德：留一点安静给这位小客人。"],
      ["基德：这张牌，请仔细看。", "基德：换个角度，再猜一次。", "基德：谜底可不能这么早揭晓。", "基德：预告已送达，稍后见。"],
    ],
    en: [
      ["Kid: A moment to straighten my hat.", "Kid: Every detail before the entrance.", "Kid: Just the right moon tonight.", "Kid: This calls for an elegant opening."],
      ["Kid: Far more punctual than I am.", "Kid: Let the wind settle first.", "Kid: Don't worry. It knows the way home.", "Kid: A quiet moment for our little guest."],
      ["Kid: Keep your eye on this card.", "Kid: Another angle. Another guess.", "Kid: Too soon to reveal the trick.", "Kid: Calling card delivered. See you soon."],
    ],
  },
  light: {
    paper: "#F7F8FC", vividPaper: "#EEF2FA", ink: "#263650",
    brand: "#365CA0", brandText: "#FFFFFF", signature: "#84662E",
    deepAccent: "#4C6192", success: "#3C746E", error: "#AD4057", warning: "#88661F",
    parameter: "#776399", function: "#725595",
  },
  dark: {
    ground: "#10172C", vividPaper: "#141D35", text: "#E9EFFC",
    brand: "#A5C6FA", brandText: "#15284A", signature: "#C4CFF1",
    deepAccent: "#D7E5FF", success: "#9ACFC4", error: "#F2A1B5", warning: "#DEC58E",
    parameter: "#C5B4E8", function: "#B9CBFA",
  },
});

family.sortKey = "conan-kid";
// The cape widens the cutout; allow enough width for the figure to read clearly.
family.decor.wallpaperSize = "min(38vw, 470px, 48vh)";
family.decor.heroTranslate = "calc(-0.35 * min(38vw, 470px, 48vh)) calc(-1 * min(8vh, 80px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(38vw, 470px, 48vh) - 64px)";

family.originalArtworkNames = { zh: "钟楼预告", en: "Clocktower Card" };
family.artworks = [
  {
    id: "rose-glider",
    names: { zh: "玫瑰与滑翔翼", en: "Rose & Glider" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["基德：晴日钟楼广场的开场礼——请先收下这枝红玫瑰。", "基德：滑翔翼展开在天台石沿，今晚的风向堪称完美！"],
          ["基德：纯白双翼比鸽子飞得更远一点点哦。", "基德：银色夜风掠过披风，是时候优雅退场了。"],
          ["基德：看清楚，玫瑰就藏在梅花三和黑桃A之间。", "基德：天台边沿风声正好，Ladies and Gentlemen，下回见！"],
        ],
        en: [
          ["Kid: A sunny afternoon flourish—please accept this crimson rose first.", "Kid: Delta wings locked wide atop the moonlit parapet—wind feels just right!"],
          ["Kid: Pure white wings soar just as smoothly as my loyal doves.", "Kid: Silver moonlight across the cape—perfect cue for departure."],
          ["Kid: Keep your eyes sharp on the fanned cards behind the rose!", "Kid: Clear night breeze at the ledge—see you next moonrise!"],
        ],
      },
    },
  },
  {
    id: "observatory-sapphire",
    names: { zh: "天文台与蓝宝石", en: "Observatory & Sapphire" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["基德：站在白昼天文台石栏旁压压礼帽，连风都配合气氛。", "基德：借着月色细看这颗蓝宝石的切面……果然不是我要找的那一颗。"],
          ["基德：两只白鸽一左一右停在肩边，今天状态好得很。", "基德：一片天窗蓝月光下，真正的宝石总会自己发光。"],
          ["基德：既然确认完毕，就留一抹微笑告别天文台吧。", "基德：这颗蓝宝石还是乖乖还给原来的主人最妥当。"],
        ],
        en: [
          ["Kid: Sunlit limestone balustrade, crisp tip of the hat, smooth entrance.", "Kid: Checking this sapphire's facets by moonlight... nope, not my target."],
          ["Kid: Two snowy doves keeping beat on my shoulder by morning sky.", "Kid: Cool blue skylight confirms whether a jewel holds its starlight."],
          ["Kid: One smooth flourish along the balcony rail before noon.", "Kid: A gentleman thief always returns the wrong jewel untouched."],
        ],
      },
    },
  },
  {
    id: "kaito-curtain",
    names: { zh: "快斗与谢幕礼", en: "Kaito & Curtain Bow" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(34vw, 440px, calc(56vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.32 * min(34vw, 440px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(34vw, 440px) - 64px)",
      phrases: {
        zh: [
          ["基德：白天穿江古田校服练个手指悬牌戏法——怎么样，帅气吧？", "基德：聚光灯落下之际，脱帽深躬致谢所有耐心等候的观众。"],
          ["基德：连路边飘过的小羽毛都能帮我把扑克稳住哦。", "基德：羽毛与扑克散入夜雾，今晚的魔术圆满谢幕。"],
          ["基德：放学顺道露一手小把戏，可别拆穿我的手法！", "基德：礼帽贴胸一礼——我们下一张月下预告再会！"],
        ],
        en: [
          ["Kid: After-school sleight of hand in navy blazer—neat card balance, right?", "Kid: Hat over heart in a sweeping spotlight bow—thank you for watching!"],
          ["Kid: Even a drifting feather lends a hand to hold that Ace upright.", "Kid: Cards and white feathers swirling across midnight mist—curtain call!"],
          ["Kid: Just a casual high-school illusion on the sakura walk—don't blink!", "Kid: An unforgettable moonlit finale—until our next calling card!"],
        ],
      },
    },
  },
];

export default family;
