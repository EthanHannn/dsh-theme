import { createVividFamily } from "./create-vivid-family.js";

// 同一戴夫造型连接浅深两幅独立的植物日常。
const family = createVividFamily({
  id: "doro-pvz-pumpkin-shelter",
  signaturePrefix: "doro-pvz-pumpkin-shelter",
  names: {
    zh: "咕嘎和 Doro · 植物大战僵尸 · 南瓜守护屋",
    en: "Guga & Doro · Plants vs. Zombies · Pumpkin Shelter",
  },
  phrases: {
    zh: [
      [
        "doro～软垫铺好，小屋就暖和啦。",
        "doro？这条小被子，刚好盖住叶尖。",
      ],
      [
        "doro～南瓜壳里，也能睡个好觉。",
        "doro！小枕头放稳，今晚我来守着。",
      ],
      [
        "doro～茶慢慢喝，幼苗已经睡着啦。",
        "doro？月亮升高了，再陪你一小会儿。",
      ],
      [
        "doro！叶扣合上，秋天的小床收好了。",
        "doro～明天，也给你留一个暖位置。",
      ],
    ],
    en: [
      [
        "Doro~ Soft bedding makes a cozy little home.",
        "Doro? This blanket fits right over the leaf tips.",
      ],
      [
        "Doro~ A pumpkin shell makes a lovely bed.",
        "Doro! Pillow ready. I will keep watch tonight.",
      ],
      [
        "Doro~ Sip slowly. The little sprout is asleep.",
        "Doro? Moon is up. I will stay a little longer.",
      ],
      [
        "Doro! Leaf clasp closed. Bedding tucked away.",
        "Doro~ A warm little place for you tomorrow.",
      ],
    ],
  },
  light: {
    paper: "#FAF3E8",
    vividPaper: "#EEE0CC",
    ink: "#4D392C",
    brand: "#80502B",
    brandText: "#FFFFFF",
    signature: "#644020",
    deepAccent: "#80502B",
    success: "#38674D",
    error: "#9D454D",
    warning: "#79501F",
  },
  dark: {
    ground: "#2A2422",
    vividPaper: "#443831",
    text: "#F5F0E9",
    brand: "#E6BA84",
    brandText: "#2A2422",
    signature: "#EDD09A",
    deepAccent: "#E6BA84",
    success: "#B3D5BA",
    error: "#F1B1B8",
    warning: "#E9CB9B",
  },
});

family.sortKey = "guga-doro-03-pvz-11-pumpkin-shelter";
family.light.textSecondary = "#68503B";
family.dark.textSecondary = "#DAC9B6";
// 统一头部观感尺寸，并为正文与输入区保留空间。
family.decor.wallpaperSize = "min(32vw, 460px, calc(68vh * var(--dsw-pack-wallpaper-ratio, 1)), max(250px, calc((100vw - 1160px) / 2 - 24px)))";
family.decor.wallpaperPosition = "right 16px bottom 12px";
family.decor.heroTranslate = "calc(-0.3 * min(32vw, 460px)) calc(-1 * min(6vh, 60px))";
family.decor.heroMaxWidth = "calc(100vw - 280px - min(32vw, 460px) - 64px)";
family.originalArtworkNames = { zh: "格布守芽", en: "Plaid & Sprout" };

// 四组南瓜守护屋日常共用暖秋橙棕配色、文件夹与侧栏伙伴。
family.artworks = [
  {
    id: "harvest-lanterns",
    names: { zh: "丰收推灯", en: "Harvest & Lanterns" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～小木独轮车装得满满当当，南瓜和玉米丰收啦！", "doro！拿小火柴把三盏笑脸南瓜灯一一点亮。"],
          ["doro？金黄枫叶落在石径上，推车轱辘咕噜咕噜转。", "doro～每只小南瓜都在苔根林间露出暖暖的微笑。"],
          ["doro～小心扶稳车把手，别把顶上那颗小玉米颠下来。", "doro！蜂蜡烛芯噼啪亮起，林子里一下子热闹起来。"],
          ["doro！秋日的阳光把橘色南瓜照得亮堂堂的。", "doro～三盏南瓜守夜灯，替秋夜留住温暖。"],
        ],
        en: [
          ["Doro~ Wheelbarrow brimming with orange pumpkins and golden corn!", "Doro! Lighting three smiling mini pumpkin lanterns tonight."],
          ["Doro? Maple leaves crackle beneath the mossy stone path.", "Doro~ Cozy candle flicker dancing across autumn moss."],
          ["Doro~ Steady hands on the wooden handles for harvest delivery.", "Doro! Every carved little pumpkin beams warmly in the roots."],
          ["Doro! Sunny harvest breeze along the garden flagstones.", "Doro~ Three friendly glowing lights for an autumn night."],
        ],
      },
    },
  },
  {
    id: "sunflower-nook",
    names: { zh: "向阳门廊", en: "Sunflower & Nook" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～举起小铜水壶，给笑眯眯的向日葵浇点晨露！", "doro！钻进掏空的小南瓜小屋门洞，靠着软垫读绘本。"],
          ["doro？小向日葵的花瓣喝完水，笑得更精神啦。", "doro～屋檐挂着暖铜提灯，书页上的故事好安静。"],
          ["doro～长椅搭着格子披肩，早晨微风和花香刚刚好。", "doro！圆圆南瓜壁里面摆着书架茶罐，像秘密基地一样。"],
          ["doro！藤蔓拱门下陪小太阳一起晒晒晨光吧。", "doro～读完这一章，就在软垫里暖暖睡去。"],
        ],
        en: [
          ["Doro~ Copper watering can sprinkling our smiling little sunflower!", "Doro! Curled cozy inside the carved pumpkin cottage doorway."],
          ["Doro? Fresh droplets make sunny petals perk right up!", "Doro~ Picture book open under warm brass porch candlelight."],
          ["Doro~ Garden bench draped with plaid wool beside blooming ivy.", "Doro! Tiny bookshelf and spice jars tucked inside the shell."],
          ["Doro! A cheerful sunflower friend greets the morning breeze.", "Doro~ Cozy cushion and quiet storybook magic for tonight."],
        ],
      },
    },
  },
  {
    id: "pumpkin-hearth",
    names: { zh: "烤派煨栗", en: "Pie & Chestnuts" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      phrases: {
        zh: [
          ["doro～格子编织酥皮南瓜派烤好啦，用小铲捧给你看！", "doro！裹紧格子毛毯，围着红泥炭炉听栗子哔剥响。"],
          ["doro？肉桂卷在盘边飘出甜香，切好的一块留到下午茶。", "doro～烤裂口的糖炒板栗冒出热气，旁边小南瓜也在取暖。"],
          ["doro～老树桩铺上红格布，变身秋日林间野餐桌。", "doro！手心捧一颗剥好的暖栗子，配一口热红茶最棒了。"],
          ["doro！刚出炉的金黄派皮松松脆脆，快趁热尝一口。", "doro～炭火微红，有暖茶、板栗和小南瓜灯相伴的秋夜。"],
        ],
        en: [
          ["Doro~ Golden lattice pumpkin pie lifted right off the stump table!", "Doro! Wrapped snug in plaid roasting sweet chestnuts by the brazier."],
          ["Doro? Warm cinnamon spice drifting straight off the pastry dish.", "Doro~ Steaming cracked chestnuts and a glowing mini pumpkin friend."],
          ["Doro~ Tree-stump picnic set with autumn flowers and red gingham.", "Doro! Warm clay embers keep our boulders cozy in brisk air."],
          ["Doro! Crisp golden crust ready to share with friends.", "Doro~ Cocoa mug steaming softly beside a gentle autumn hearth."],
        ],
      },
    },
  },
];

export default family;
