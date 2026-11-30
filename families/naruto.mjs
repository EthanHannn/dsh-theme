import { createVividFamily } from "./create-vivid-family.js";

// Team Seven: Naruto's chakra orange on warm paper, Konoha blue signature.
const family = createVividFamily({
  id: "naruto",
  signaturePrefix: "nrt",
  names: { zh: "火影忍者 · 第七班", en: "Naruto · Team Seven" },
  phrases: {
    zh: [
      ["鸣人：说到做到，这就是我的忍道！", "鸣人：准备好了，一起上吧！", "鸣人：这次也一定能做到！"],
      ["佐助：忍具检查完毕。", "佐助：出发前，先做好准备。", "佐助：这边交给我。"],
      ["小樱：绷带备好了，别逞强。", "小樱：大家都要平安回来。", "小樱：需要帮忙就叫我。"],
      ["卡卡西：先确认这次的任务。", "卡卡西：忍者要沉着冷静。", "卡卡西：团队合作就是第七班。"],
    ],
    en: [
      ["Naruto: I never go back on my word!", "Naruto: Ready! Let's do this together!", "Naruto: We can do it this time too!"],
      ["Sasuke: Ninja tools checked.", "Sasuke: Prepare before setting out.", "Sasuke: Leave this side to me."],
      ["Sakura: Bandages ready. Don't push yourself.", "Sakura: Everyone comes home safely.", "Sakura: Call me if you need help."],
      ["Kakashi: Let's review the mission first.", "Kakashi: A ninja stays calm.", "Kakashi: Teamwork is Team Seven."],
    ],
  },
  light: { paper: "#FFF3DE", vividPaper: "#FCEBD2", ink: "#282D3A", brand: "#D95F18", brandText: "#FFFFFF", signature: "#2F588C", deepAccent: "#B7412B", success: "#4D7C45", error: "#B93732", warning: "#A96818" },
  dark: { ground: "#10141C", vividPaper: "#121820", text: "#F4EBDD", brand: "#FF9A4A", brandText: "#241207", signature: "#79A9DF", deepAccent: "#FFB35F", success: "#8FC47C", error: "#F4776D", warning: "#F2B95F" },
});

family.originalArtworkNames = { zh: "木叶启程", en: "Leaf Departure" };
family.artworks = [
  {
    id: "ramen-rasengan",
    names: { zh: "一乐与螺旋丸", en: "Ramen & Rasengan" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["鸣人：热腾腾的一乐拉面果然最提神，吃饱再出发！", "鸣人：风遁查克拉在掌心凝聚完毕——螺旋丸，走着！"],
          ["佐助：这家伙一到拉面馆就笑得合不拢嘴。", "佐助：月光下的动作倒是比以前更利落了。"],
          ["小樱：喂鸣人，别只顾着捞叉烧，慢点吃呀。", "小樱：木桥夜巡小心脚下，我就在后方接应！"],
          ["卡卡西：我今天喝杯热茶慢慢等你们就行。", "卡卡西：夜风微凉，亮出这招正好给任务收尾。"],
        ],
        en: [
          ["Naruto: Nothing beats steaming Ichiraku ramen before heading out!", "Naruto: Chakra spinning crisp in my palm—Rasengan ready to go!"],
          ["Sasuke: Only a bowl of ramen gets him grinning that wide.", "Sasuke: At least his midnight stride looks sharper now."],
          ["Sakura: Slow down on the noodles, Naruto—don't choke!", "Sakura: Watch your footing on the moonlit bridge!"],
          ["Kakashi: I'll just enjoy a quiet cup of green tea right here.", "Kakashi: Clean evening wind, clean finishing strike."],
        ],
      },
    },
  },
  {
    id: "training-chidori",
    names: { zh: "木桩与千鸟", en: "Posts & Chidori" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(54vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["鸣人：小樱包扎好护腕，上午场特训马上继续！", "鸣人：喂佐助，那道刺眼的雷光别把石板震裂了啊！"],
          ["佐助：草地上的伤药少让我用到最好。", "佐助：左手雷弧已经凝稳，这片夜境不会有破绽。"],
          ["小樱：先把绷带缠紧再摸苦无，医疗卷轴我都检查好了。", "小樱：深夜石庭里的千鸟光影，看着依然让人安心。"],
          ["卡卡西：木桩视野不错，你们慢慢练，我看完这章就下来。", "卡卡西：掌控得更收敛冷静了，不错。"],
        ],
        en: [
          ["Naruto: Wrist tape wrapped tight—morning drills are up next!", "Naruto: Hey Sasuke, easy with that bright Chidori spark on the stones!"],
          ["Sasuke: Best if we barely need that medical kit today.", "Sasuke: Lightning held steady in my left hand—quiet night watch."],
          ["Sakura: Bandages secured and medical scroll packed neat.", "Sakura: Even under midnight stillness, that lightning stands firm."],
          ["Kakashi: Nice breeze up on the post. Carry on while I finish this page.", "Kakashi: Sharper control than last month. Well done."],
        ],
      },
    },
  },
  {
    id: "rooftop-bridge",
    names: { zh: "屋檐与归桥", en: "Rooftop & Bridge" },
    decor: {
      headerArt: { bakedHorizontalFade: true },
      wallpaperSize: "min(38vw, 480px, calc(52vh * var(--dsw-pack-wallpaper-ratio, 1)))",
      wallpaperPosition: "right 24px bottom 16px",
      heroTranslate: "calc(-0.34 * min(38vw, 480px)) calc(-1 * min(7vh, 72px))",
      heroMaxWidth: "calc(100vw - 280px - min(38vw, 480px) - 64px)",
      phrases: {
        zh: [
          ["鸣人：难得躺红瓦屋脊吹会风，今天可不跟你拌嘴！", "鸣人：任务圆满收工啦，沿灯笼木桥走回去正合适！"],
          ["佐助：……屋顶的风确实比练武场安静。", "佐助：桥头灯火亮着，早点回去复命吧。"],
          ["小樱：晒完太阳趁晚风凉快一起走回村子真好！", "小樱：背包收好了，灯笼照着木桥感觉特别踏实。"],
          ["卡卡西：太阳快落山前再多歇十分钟也行。", "卡卡西：好了第七班，顺着灯光一起回家吧。"],
        ],
        en: [
          ["Naruto: Sunlit roof tiles and a cool breeze—no sparring for ten minutes!", "Naruto: Mission cleared! Let's stroll home across the lantern bridge!"],
          ["Sasuke: ...It really is quieter up on the eaves.", "Sasuke: Village lanterns are lit. Time to wrap up."],
          ["Sakura: Evening walk back with everyone beats rushing solo!", "Sakura: Packs strapped tight—warm lantern light feels reassuring."],
          ["Kakashi: Feel free to take another quiet minute in the afternoon sun.", "Kakashi: That's a wrap, Team Seven. Let's head back."],
        ],
      },
    },
  },
];

export default family;
