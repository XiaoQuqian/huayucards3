// Extra starter decks by level: Novice 2 and Level 1.
// Common words with pinyin and an example sentence. These are NOT the official TOCFL word lists. Edit freely.
// Word format: [Chinese, pinyin, meaning, "example | example pinyin | example English"]
const LEVEL_DECKS = [
 {
  "level": "Novice 2",
  "decks": [
   {
    "id": "n2-time",
    "name": "Time and dates",
    "desc": "Days, months, and telling the time",
    "words": [
     [
      "星期一",
      "xīngqīyī",
      "Monday",
      "星期一我要上班。 | Xīngqīyì wǒ yào shàngbān. | I have to work on Monday."
     ],
     [
      "上午",
      "shàngwǔ",
      "morning (before noon)",
      "我上午有課。 | Wǒ shàngwǔ yǒu kè. | I have class in the morning."
     ],
     [
      "分鐘",
      "fēnzhōng",
      "minute",
      "走路要十分鐘。 | Zǒulù yào shífēnzhōng. | It takes ten minutes to walk."
     ],
     [
      "小時",
      "xiǎoshí",
      "hour",
      "我睡了八個小時。 | Wǒ shuì le bā gè xiǎoshí. | I slept for eight hours."
     ],
     [
      "以前",
      "yǐqián",
      "before, in the past",
      "以前我住在高雄。 | Yǐqián wǒ zhù zài gāoxióng. | I used to live in Kaohsiung."
     ],
     [
      "以後",
      "yǐhòu",
      "after, later",
      "以後我想當老師。 | Yǐhòu wǒ xiǎng dāng lǎoshī. | In the future I want to be a teacher."
     ],
     [
      "早",
      "zǎo",
      "early",
      "你今天好早！ | Nǐ jīntiān hǎo zǎo! | You are so early today!"
     ],
     [
      "晚",
      "wǎn",
      "late",
      "對不起，我來晚了。 | Duìbùqǐ, wǒ lái wǎn le. | Sorry, I came late."
     ],
     [
      "每",
      "měi",
      "every",
      "我每天都喝咖啡。 | Wǒ měitiān dōu hē kāfēi. | I drink coffee every day."
     ],
     [
      "常常",
      "chángcháng",
      "often",
      "我常常去圖書館。 | Wǒ chángcháng qù túshūguǎn. | I often go to the library."
     ]
    ]
   },
   {
    "id": "n2-places",
    "name": "Places and directions",
    "desc": "Where things are and how to get there",
    "words": [
     [
      "對面",
      "duìmiàn",
      "opposite",
      "車站在對面。 | Chēzhàn zài duìmiàn. | The station is across the street."
     ],
     [
      "中間",
      "zhōngjiān",
      "middle",
      "他坐在中間。 | Tā zuò zài zhōngjiān. | He sits in the middle."
     ],
     [
      "郵局",
      "yóujú",
      "post office",
      "郵局在哪裡？ | Yóujú zài nǎlǐ? | Where is the post office?"
     ],
     [
      "超市",
      "chāoshì",
      "supermarket",
      "我在超市買菜。 | Wǒ zài chāoshì mǎicài. | I buy groceries at the supermarket."
     ],
     [
      "書店",
      "shūdiàn",
      "bookstore",
      "我常去書店看書。 | Wǒ cháng qù shūdiàn kànshū. | I often go to the bookstore to read."
     ],
     [
      "附近",
      "fùjìn",
      "nearby",
      "這附近有廁所嗎？ | Zhè fùjìn yǒu cèsuǒ ma? | Is there a restroom nearby?"
     ],
     [
      "遠",
      "yuǎn",
      "far",
      "我家離學校很遠。 | Wǒ jiā lí xuéxiào hěn yuǎn. | My home is far from school."
     ]
    ]
   },
   {
    "id": "n2-shop",
    "name": "Shopping and money",
    "desc": "Prices, paying, and bargaining",
    "words": [
     [
      "元",
      "yuán",
      "dollar (NT)",
      "一杯茶三十元。 | Yì bēi chá sānshí yuán. | A cup of tea is thirty dollars."
     ],
     [
      "多少錢",
      "duōshǎoqián",
      "how much",
      "這個多少錢？ | Zhègè duōshǎoqián? | How much is this?"
     ],
     [
      "一共",
      "yígòng",
      "altogether",
      "一共兩百元。 | Yígòng liǎngbǎi yuán. | It is two hundred dollars altogether."
     ],
     [
      "找錢",
      "zhǎoqián",
      "give change",
      "這是找你的錢。 | Zhè shì zhǎo nǐ de qián. | Here is your change."
     ],
     [
      "刷卡",
      "shuākǎ",
      "pay by card",
      "可以刷卡嗎？ | Kěyǐ shuākǎ ma? | Can I pay by card?"
     ],
     [
      "現金",
      "xiànjīn",
      "cash",
      "我只有現金。 | Wǒ zhǐ yǒu xiànjīn. | I only have cash."
     ],
     [
      "打折",
      "dǎzhé",
      "discount",
      "今天全部打八折。 | Jīntiān quánbù dǎ bā zhé. | Everything is 20% off today."
     ],
     [
      "袋子",
      "dàizi",
      "bag",
      "請給我一個袋子。 | Qǐng gěi wǒ yí gè dàizi. | Please give me a bag."
     ],
     [
      "發票",
      "fāpiào",
      "receipt",
      "你要發票嗎？ | Nǐ yào fāpiào ma? | Do you want a receipt?"
     ],
     [
      "顏色",
      "yánsè",
      "color",
      "你喜歡什麼顏色？ | Nǐ xǐhuān shénme yánsè? | What color do you like?"
     ],
     [
      "種",
      "zhǒng",
      "kind, type",
      "這裡有三種茶。 | Zhèlǐ yǒu sān zhǒng chá. | There are three kinds of tea here."
     ],
     [
      "別的",
      "biéde",
      "other",
      "有別的嗎？ | Yǒu biéde ma? | Do you have another one?"
     ],
     [
      "試",
      "shì",
      "try",
      "我可以試一下嗎？ | Wǒ kěyǐ shì yíxià ma? | Can I try it?"
     ]
    ]
   },
   {
    "id": "n2-transport",
    "name": "Transportation",
    "desc": "Getting around Taiwan",
    "words": [
     [
      "高鐵",
      "gāotiě",
      "high-speed rail",
      "高鐵很快。 | Gāotiě hěnkuài. | The high-speed rail is fast."
     ],
     [
      "車站",
      "chēzhàn",
      "station",
      "車站有很多人。 | Chēzhàn yǒu hěnduō rén. | There are many people at the station."
     ],
     [
      "騎",
      "qí",
      "ride",
      "我騎腳踏車去學校。 | Wǒ qíjiǎotàchē qù xuéxiào. | I ride a bike to school."
     ],
     [
      "腳踏車",
      "jiǎotàchē",
      "bicycle",
      "他的腳踏車是藍色的。 | Tā de jiǎotàchē shì lánsè de. | His bicycle is blue."
     ],
     [
      "機車",
      "jīchē",
      "scooter",
      "臺灣有很多機車。 | Táiwān yǒu hěnduō jīchē. | There are many scooters in Taiwan."
     ],
     [
      "開車",
      "kāichē",
      "drive",
      "爸爸開車上班。 | Bàba kāichē shàngbān. | Dad drives to work."
     ],
     [
      "走路",
      "zǒulù",
      "walk",
      "走路五分鐘就到了。 | Zǒulù wǔ fēnzhōng jiù dào le. | It is a five-minute walk."
     ],
     [
      "下車",
      "xiàchē",
      "get off",
      "我在下一站下車。 | Wǒ zài xià yí zhàn xiàchē. | I get off at the next stop."
     ],
     [
      "上車",
      "shàngchē",
      "get on",
      "請排隊上車。 | Qǐng páiduì shàngchē. | Please line up to get on."
     ],
     [
      "轉車",
      "zhuǎnchē",
      "transfer",
      "你要在這裡轉車。 | Nǐ yào zài zhèlǐ zhuǎnchē. | You need to transfer here."
     ],
     [
      "紅燈",
      "hóngdēng",
      "red light",
      "紅燈要停。 | Hóngdēng yào tíng. | Stop at a red light."
     ]
    ]
   },
   {
    "id": "n2-body",
    "name": "Body and health",
    "desc": "Parts of the body and feeling unwell",
    "words": [
     [
      "鼻子",
      "bízi",
      "nose",
      "我的鼻子不舒服。 | Wǒ de bízi bùshūfú. | My nose feels bad."
     ],
     [
      "嘴巴",
      "zuǐbā",
      "mouth",
      "請張開嘴巴。 | Qǐng zhāng kāi zuǐbā. | Please open your mouth."
     ],
     [
      "肚子",
      "dǔzi",
      "stomach",
      "我肚子餓了。 | Wǒ dǔzi è le. | I am hungry."
     ],
     [
      "感冒",
      "gǎnmào",
      "cold",
      "我感冒了。 | Wǒ gǎnmào le. | I have a cold."
     ],
     [
      "發燒",
      "fāshāo",
      "fever",
      "你有發燒嗎？ | Nǐ yǒu fāshāo ma? | Do you have a fever?"
     ],
     [
      "咳嗽",
      "késòu",
      "cough",
      "我一直咳嗽。 | Wǒ yìzhí késòu. | I keep coughing."
     ],
     [
      "健康",
      "jiànkāng",
      "healthy",
      "吃得好才健康。 | Chī dé hǎo cái jiànkāng. | Eating well keeps you healthy."
     ]
    ]
   },
   {
    "id": "n2-hobby",
    "name": "Hobbies and activities",
    "desc": "Things to do in your free time",
    "words": [
     [
      "興趣",
      "xìngqù",
      "hobby",
      "你的興趣是什麼？ | Nǐ de xìngqù shì shénme? | What is your hobby?"
     ],
     [
      "爬山",
      "páshān",
      "hike",
      "週末我們去爬山。 | Zhōumò wǒmen qù páshān. | We go hiking on the weekend."
     ],
     [
      "照相",
      "zhàoxiàng",
      "take photos",
      "這裡可以照相嗎？ | Zhèlǐ kěyǐ zhàoxiàng ma? | Can we take photos here?"
     ],
     [
      "畫畫",
      "huàhuà",
      "draw",
      "妹妹喜歡畫畫。 | Mèimei xǐhuān huàhuà. | My sister likes drawing."
     ],
     [
      "看書",
      "kànshū",
      "read",
      "我每天晚上看書。 | Wǒ měitiān wǎnshàng kànshū. | I read every evening."
     ],
     [
      "遊戲",
      "yóuxì",
      "game",
      "他喜歡玩電腦遊戲。 | Tā xǐhuān wán diànnǎo yóuxì. | He likes playing computer games."
     ],
     [
      "逛街",
      "guàngjiē",
      "go shopping, stroll",
      "我們去逛街吧。 | Wǒmen qù guàngjiē ba. | Let's go shopping."
     ],
     [
      "煮飯",
      "zhǔfàn",
      "cook rice",
      "媽媽在廚房煮飯。 | Māma zài chúfáng zhǔfàn. | Mom is cooking in the kitchen."
     ],
     [
      "休閒",
      "xiūxián",
      "leisure",
      "你週末有什麼休閒活動？ | Nǐ zhōumò yǒu shénme xiūxián huódòng? | What leisure activities do you have on weekends?"
     ]
    ]
   },
   {
    "id": "n2-feel",
    "name": "Feelings and personality",
    "desc": "How people feel and what they are like",
    "words": [
     [
      "快樂",
      "kuàilè",
      "joyful",
      "祝你生日快樂！ | Zhù nǐ shēngrìkuàilè! | Happy birthday!"
     ],
     [
      "難過",
      "nánguò",
      "sad",
      "他今天很難過。 | Tā jīntiān hěn nánguò. | He is sad today."
     ],
     [
      "生氣",
      "shēngqì",
      "angry",
      "媽媽有一點生氣。 | Māma yǒu yìdiǎn shēngqì. | Mom is a little angry."
     ],
     [
      "害怕",
      "hàipà",
      "afraid",
      "我害怕黑暗。 | Wǒ hàipà hēi àn. | I am afraid of the dark."
     ],
     [
      "緊張",
      "jǐnzhāng",
      "nervous",
      "考試前我很緊張。 | Kǎoshì qián wǒ hěn jǐnzhāng. | I am nervous before an exam."
     ],
     [
      "擔心",
      "dānxīn",
      "worry",
      "你不用擔心。 | Nǐ búyòng dānxīn. | You do not need to worry."
     ],
     [
      "無聊",
      "wúliáo",
      "bored",
      "在家真無聊。 | Zài jiā zhēn wúliáo. | It is so boring at home."
     ],
     [
      "聰明",
      "cōngmíng",
      "smart",
      "她是一個聰明的學生。 | Tā shì yí gè cōngmíng de xuéshēng. | She is a smart student."
     ],
     [
      "認真",
      "rènzhēn",
      "serious, diligent",
      "他學習很認真。 | Tā xué xí hěn rènzhēn. | He studies very hard."
     ],
     [
      "懶",
      "lǎn",
      "lazy",
      "我今天有點懶。 | Wǒ jīntiān yǒudiǎn lǎn. | I feel a bit lazy today."
     ],
     [
      "友善",
      "yǒushàn",
      "friendly",
      "臺灣人很友善。 | Táiwān rén hěn yǒushàn. | Taiwanese people are friendly."
     ],
     [
      "安靜",
      "ānjìng",
      "quiet",
      "圖書館很安靜。 | Túshūguǎn hěn ānjìng. | The library is quiet."
     ],
     [
      "活潑",
      "huópō",
      "lively",
      "小孩子都很活潑。 | Xiǎohái zi dōu hěn huópō. | Children are all lively."
     ],
     [
      "有趣",
      "yǒuqù",
      "interesting",
      "這個故事很有趣。 | Zhègè gùshì hěn yǒuqù. | This story is interesting."
     ],
     [
      "特別",
      "tèbié",
      "special",
      "今天是特別的日子。 | Jīntiān shì tèbié de rì zi. | Today is a special day."
     ]
    ]
   },
   {
    "id": "n2-home",
    "name": "Home and daily objects",
    "desc": "Things around the house",
    "words": [
     [
      "房子",
      "fángzi",
      "house",
      "這間房子很大。 | Zhè jiān fángzi hěn dà. | This house is big."
     ],
     [
      "客廳",
      "kètīng",
      "living room",
      "我們在客廳看電視。 | Wǒmen zài kètīng kàndiànshì. | We watch TV in the living room."
     ],
     [
      "廚房",
      "chúfáng",
      "kitchen",
      "媽媽在廚房。 | Māma zài chúfáng. | Mom is in the kitchen."
     ],
     [
      "臥室",
      "wòshì",
      "bedroom",
      "我的臥室很小。 | Wǒ de wòshì hěn xiǎo. | My bedroom is small."
     ],
     [
      "門",
      "mén",
      "door",
      "請把門關上。 | Qǐng bǎ mén guān shàng. | Please close the door."
     ],
     [
      "窗戶",
      "chuānghù",
      "window",
      "我想打開窗戶。 | Wǒ xiǎng dǎ kāi chuānghù. | I want to open the window."
     ],
     [
      "床",
      "chuáng",
      "bed",
      "床上有一隻貓。 | Chuáng shàng yǒu yì zhī māo. | There is a cat on the bed."
     ],
     [
      "冰箱",
      "bīngxiāng",
      "refrigerator",
      "牛奶在冰箱裡。 | Niúnǎi zài bīngxiāng lǐ. | The milk is in the refrigerator."
     ],
     [
      "電燈",
      "diàndēng",
      "light",
      "請關電燈。 | Qǐng guān diàndēng. | Please turn off the light."
     ],
     [
      "冷氣",
      "lěngqì",
      "air conditioner",
      "房間裡有冷氣。 | Fángjiān lǐ yǒu lěngqì. | The room has air conditioning."
     ],
     [
      "洗衣機",
      "xǐyījī",
      "washing machine",
      "洗衣機壞了。 | Xǐyījī huài le. | The washing machine is broken."
     ],
     [
      "鑰匙",
      "yàoshi",
      "key",
      "我找不到鑰匙。 | Wǒ zhǎo bú dào yàoshi. | I cannot find my key."
     ],
     [
      "杯子",
      "bēizi",
      "cup",
      "這個杯子是我的。 | Zhègè bēizi shì wǒ de. | This cup is mine."
     ],
     [
      "筷子",
      "kuàizi",
      "chopsticks",
      "你會用筷子嗎？ | Nǐ huì yòng kuàizi ma? | Can you use chopsticks?"
     ],
     [
      "雨傘",
      "yǔsǎn",
      "umbrella",
      "出門要帶雨傘。 | Chūmén yào dài yǔsǎn. | Bring an umbrella when you go out."
     ]
    ]
   },
   {
    "id": "n2-people",
    "name": "People and family",
    "desc": "Family members and kinds of people",
    "words": [
     [
      "祖父",
      "zǔfù",
      "grandfather (paternal)",
      "我的祖父很健康。 | Wǒ de zǔfù hěn jiànkāng. | My grandfather is healthy."
     ],
     [
      "祖母",
      "zǔmǔ",
      "grandmother (paternal)",
      "祖母做的菜很好吃。 | Zǔmǔ zuò de cài hěn hǎochī. | Grandmother's cooking is delicious."
     ],
     [
      "叔叔",
      "shūshū",
      "uncle",
      "叔叔住在臺中。 | Shūshū zhù zài táizhōng. | My uncle lives in Taichung."
     ],
     [
      "阿姨",
      "āyí",
      "aunt",
      "阿姨給我一個蛋糕。 | Āyí gěi wǒ yí gè dàngāo. | My aunt gave me a cake."
     ],
     [
      "表哥",
      "biǎogē",
      "older male cousin",
      "表哥在美國念書。 | Biǎogē zài měiguó niànshū. | My cousin studies in America."
     ],
     [
      "男生",
      "nánshēng",
      "boy",
      "班上有十個男生。 | Bān shàng yǒu shí gè nánshēng. | There are ten boys in the class."
     ],
     [
      "女生",
      "nǚshēng",
      "girl",
      "她是一個很可愛的女生。 | Tā shì yí gè hěn kěài de nǚshēng. | She is a very cute girl."
     ],
     [
      "大人",
      "dàrén",
      "adult",
      "大人和小孩都可以來。 | Dàrén hé xiǎohái dōu kěyǐ lái. | Both adults and children can come."
     ],
     [
      "老人",
      "lǎorén",
      "elderly person",
      "請讓座給老人。 | Qǐng ràng zuò gěi lǎorén. | Please give your seat to the elderly."
     ],
     [
      "客人",
      "kèrén",
      "guest",
      "今天有客人來我家。 | Jīntiān yǒu kèrén lái wǒ jiā. | We have guests at home today."
     ],
     [
      "陌生人",
      "mòshēngrén",
      "stranger",
      "不要跟陌生人說話。 | Búyào gēn mòshēngrén shuōhuà. | Do not talk to strangers."
     ],
     [
      "大家",
      "dàjiā",
      "everyone",
      "大家好，我是新同學。 | Dàjiā hǎo, wǒ shì xīn tóngxué. | Hello everyone, I am the new classmate."
     ],
     [
      "人們",
      "rénmen",
      "people",
      "人們都喜歡好天氣。 | Rénmen dōu xǐhuān hǎo tiānqì. | People all like good weather."
     ],
     [
      "小姐",
      "xiǎojiě",
      "Miss",
      "李小姐請進。 | Lǐ xiǎojiě qǐngjìn. | Miss Li, please come in."
     ],
     [
      "丈夫",
      "zhàngfū",
      "husband",
      "她的丈夫很高。 | Tā de zhàngfū hěn gāo. | Her husband is tall."
     ]
    ]
   },
   {
    "id": "n2-food",
    "name": "Food and drinks",
    "desc": "Everyday things to eat and drink",
    "words": [
     [
      "米飯",
      "mǐfàn",
      "rice",
      "請給我一碗米飯。 | Qǐng gěi wǒ yì wǎn mǐfàn. | Please give me a bowl of rice."
     ],
     [
      "牛肉",
      "niúròu",
      "beef",
      "牛肉麵是臺灣有名的小吃。 | Niúròumiàn shì Táiwān yǒumíng de xiǎochī. | Beef noodles are a famous Taiwanese snack."
     ],
     [
      "豬肉",
      "zhūròu",
      "pork",
      "豬肉比雞肉便宜。 | Zhūròu bǐ jīròu piányi. | Pork is cheaper than chicken."
     ],
     [
      "雞肉",
      "jīròu",
      "chicken",
      "我喜歡吃雞肉。 | Wǒ xǐhuān chī jīròu. | I like eating chicken."
     ],
     [
      "魚肉",
      "yúròu",
      "fish meat",
      "魚肉對身體很好。 | Yúròu duì shēntǐ hěn hǎo. | Fish is good for your body."
     ],
     [
      "西瓜",
      "xīguā",
      "watermelon",
      "夏天吃西瓜最舒服。 | Xiàtiān chī xīguā zuì shūfú. | Eating watermelon in summer is the best."
     ],
     [
      "果汁",
      "guǒzhī",
      "juice",
      "我要一杯果汁。 | Wǒ yào yì bēi guǒzhī. | I would like a glass of juice."
     ],
     [
      "啤酒",
      "píjiǔ",
      "beer",
      "他不喝啤酒。 | Tā bù hē píjiǔ. | He does not drink beer."
     ],
     [
      "冰",
      "bīng",
      "ice, iced",
      "請給我冰的。 | Qǐng gěi wǒ bīng de. | Iced, please."
     ],
     [
      "糖",
      "táng",
      "sugar",
      "請不要放糖。 | Qǐng búyào fàng táng. | Please do not add sugar."
     ],
     [
      "鹽",
      "yán",
      "salt",
      "湯裡再放一點鹽。 | Tāng lǐ zài fàng yìdiǎn yán. | Add a bit more salt to the soup."
     ]
    ]
   },
   {
    "id": "n2-routine",
    "name": "Daily routine",
    "desc": "Verbs for a normal day",
    "words": [
     [
      "刷牙",
      "shuāyá",
      "brush teeth",
      "飯後要刷牙。 | Fàn hòu yào shuāyá. | Brush your teeth after meals."
     ],
     [
      "洗澡",
      "xǐzǎo",
      "take a bath",
      "我晚上洗澡。 | Wǒ wǎnshàng xǐzǎo. | I take a shower at night."
     ],
     [
      "換衣服",
      "huànyīfú",
      "change clothes",
      "我回家先換衣服。 | Wǒ huíjiā xiān huànyīfú. | I change clothes first when I get home."
     ],
     [
      "出門",
      "chūmén",
      "go out",
      "我八點出門。 | Wǒ bā diǎn chūmén. | I leave home at eight."
     ],
     [
      "回家",
      "huíjiā",
      "go home",
      "你幾點回家？ | Nǐ jǐ diǎn huíjiā? | What time do you go home?"
     ],
     [
      "吃飽",
      "chībǎo",
      "be full",
      "我已經吃飽了。 | Wǒ yǐjīng chībǎo le. | I am already full."
     ],
     [
      "睡",
      "shuì",
      "sleep",
      "我昨天睡得很好。 | Wǒ zuótiān shuì dé hěn hǎo. | I slept very well yesterday."
     ],
     [
      "關",
      "guān",
      "close, turn off",
      "請把門關好。 | Qǐng bǎ mén guān hǎo. | Please close the door properly."
     ]
    ]
   },
   {
    "id": "n2-class",
    "name": "Classroom",
    "desc": "Objects and words used in class",
    "words": [
     [
      "書包",
      "shūbāo",
      "school bag",
      "我的書包很重。 | Wǒ de shūbāo hěn zhòng. | My school bag is heavy."
     ],
     [
      "鉛筆",
      "qiānbǐ",
      "pencil",
      "請用鉛筆寫。 | Qǐng yòng qiānbǐ xiě. | Please write with a pencil."
     ],
     [
      "紙",
      "zhǐ",
      "paper",
      "請給我一張紙。 | Qǐng gěi wǒ yì zhāng zhǐ. | Please give me a piece of paper."
     ],
     [
      "本子",
      "běnzi",
      "notebook",
      "我的本子在桌上。 | Wǒ de běnzi zài zhuō shàng. | My notebook is on the desk."
     ],
     [
      "黑板",
      "hēibǎn",
      "blackboard",
      "老師在黑板上寫字。 | Lǎoshī zài hēibǎn shàng xiě zì. | The teacher writes on the blackboard."
     ],
     [
      "課",
      "kè",
      "class, lesson",
      "今天有三節課。 | Jīntiān yǒu sān jié kè. | There are three classes today."
     ],
     [
      "學期",
      "xuéqī",
      "semester",
      "這個學期我很忙。 | Zhègè xuéqī wǒ hěn máng. | I am busy this semester."
     ],
     [
      "詞",
      "cí",
      "word",
      "這個詞是什麼意思？ | Zhègè cí shì shénme yìsi? | What does this word mean?"
     ],
     [
      "意思",
      "yìsi",
      "meaning",
      "你知道這個字的意思嗎？ | Nǐ zhīdào zhègè zì de yìsi ma? | Do you know the meaning of this character?"
     ],
     [
      "念",
      "niàn",
      "read aloud",
      "請跟我念一遍。 | Qǐng gēn wǒ niàn yí biàn. | Please read it after me."
     ],
     [
      "說話",
      "shuōhuà",
      "speak",
      "上課請不要說話。 | Shàngkè qǐng búyào shuōhuà. | Please do not talk in class."
     ],
     [
      "錯",
      "cuò",
      "wrong",
      "這個答案是錯的。 | Zhègè dá àn shì cuò de. | This answer is wrong."
     ],
     [
      "題目",
      "tímù",
      "question (test)",
      "這個題目很難。 | Zhègè tímù hěn nán. | This question is hard."
     ]
    ]
   },
   {
    "id": "n2-animals",
    "name": "Animals and colors",
    "desc": "Pets, animals, and colors",
    "words": [
     [
      "兔子",
      "tùzi",
      "rabbit",
      "兔子喜歡吃紅蘿蔔。 | Tùzi xǐhuān chī hóngluóbó. | Rabbits like to eat carrots."
     ],
     [
      "老虎",
      "lǎohǔ",
      "tiger",
      "老虎很大。 | Lǎohǔ hěn dà. | Tigers are big."
     ],
     [
      "大象",
      "dàxiàng",
      "elephant",
      "大象的鼻子很長。 | Dàxiàng de bízi hěn zhǎng. | An elephant's nose is long."
     ],
     [
      "猴子",
      "hóuzi",
      "monkey",
      "猴子在樹上。 | Hóuzi zài shù shàng. | The monkey is in the tree."
     ],
     [
      "馬",
      "mǎ",
      "horse",
      "他會騎馬。 | Tā huì qí mǎ. | He can ride a horse."
     ],
     [
      "牛",
      "niú",
      "cow",
      "牛在吃草。 | Niú zài chī cǎo. | The cow is eating grass."
     ],
     [
      "豬",
      "zhū",
      "pig",
      "豬很可愛。 | Zhū hěn kěài. | Pigs are cute."
     ],
     [
      "雞",
      "jī",
      "chicken (animal)",
      "農場裡有很多雞。 | Nóng chǎng lǐ yǒu hěnduō jī. | There are many chickens on the farm."
     ],
     [
      "鴨",
      "yā",
      "duck",
      "鴨子在河裡游泳。 | Yā zi zài hé lǐ yóuyǒng. | The ducks swim in the river."
     ],
     [
      "熊貓",
      "xióngmāo",
      "panda",
      "熊貓喜歡吃竹子。 | Xióngmāo xǐhuān chī zhú zi. | Pandas like bamboo."
     ],
     [
      "黃色",
      "huángsè",
      "yellow",
      "香蕉是黃色的。 | Xiāngjiāo shì huángsè de. | Bananas are yellow."
     ],
     [
      "綠色",
      "lǜsè",
      "green",
      "樹葉是綠色的。 | Shù yè shì lǜsè de. | Leaves are green."
     ],
     [
      "粉紅色",
      "fěnhóngsè",
      "pink",
      "她喜歡粉紅色。 | Tā xǐhuān fěnhóngsè. | She likes pink."
     ],
     [
      "灰色",
      "huīsè",
      "gray",
      "我有一件灰色外套。 | Wǒ yǒu yí jiàn huīsè wàitào. | I have a gray jacket."
     ],
     [
      "咖啡色",
      "kāfēisè",
      "brown",
      "這雙鞋是咖啡色的。 | Zhè shuāng xié shì kāfēisè de. | These shoes are brown."
     ],
     [
      "紫色",
      "zǐsè",
      "purple",
      "她買了一個紫色的包包。 | Tā mǎi le yí gè zǐsè de bāobāo. | She bought a purple bag."
     ],
     [
      "橘色",
      "júsè",
      "orange",
      "橘色很亮。 | Júsè hěn liàng. | Orange is bright."
     ]
    ]
   },
   {
    "id": "n2-numbers",
    "name": "Numbers and measures",
    "desc": "Counting, amounts and sizes",
    "words": [
     [
      "萬",
      "wàn",
      "ten thousand",
      "這台電腦兩萬元。 | Zhè tái diànnǎo liǎng wàn yuán. | This computer is twenty thousand dollars."
     ],
     [
      "第二",
      "dìèr",
      "second",
      "他是第二個到的。 | Tā shì dìèr gè dào de. | He was the second to arrive."
     ],
     [
      "一些",
      "yìxiē",
      "some",
      "我買了一些水果。 | Wǒ mǎi le yìxiē shuǐguǒ. | I bought some fruit."
     ],
     [
      "全部",
      "quánbù",
      "all",
      "全部都是我的。 | Quánbù dōu shì wǒ de. | All of it is mine."
     ],
     [
      "每個",
      "měigè",
      "each",
      "每個人都有一本。 | Měigè rén dōu yǒu yì běn. | Everyone has one."
     ],
     [
      "半個",
      "bàngè",
      "half a",
      "我吃了半個蘋果。 | Wǒ chī le bàngè píngguǒ. | I ate half an apple."
     ],
     [
      "雙",
      "shuāng",
      "pair",
      "我買了一雙鞋。 | Wǒ mǎi le yì shuāng xié. | I bought a pair of shoes."
     ],
     [
      "公斤",
      "gōngjīn",
      "kilogram",
      "這個西瓜五公斤。 | Zhègè xīguā wǔ gōngjīn. | This watermelon is five kilograms."
     ],
     [
      "公尺",
      "gōngchǐ",
      "meter",
      "這條路一百公尺。 | Zhè tiáo lù yìbǎi gōngchǐ. | This road is a hundred meters."
     ],
     [
      "公里",
      "gōnglǐ",
      "kilometer",
      "學校離家三公里。 | Xuéxiào lí jiā sān gōnglǐ. | School is three kilometers from home."
     ],
     [
      "大約",
      "dàyuē",
      "about",
      "大約要一個小時。 | Dàyuē yào yí gè xiǎoshí. | It takes about an hour."
     ],
     [
      "多久",
      "duōjiǔ",
      "how long",
      "你學了多久？ | Nǐ xué le duōjiǔ? | How long have you studied?"
     ]
    ]
   },
   {
    "id": "n2-phrases",
    "name": "Useful phrases",
    "desc": "Polite expressions for every day",
    "words": [
     [
      "請進",
      "qǐngjìn",
      "please come in",
      "請進，請坐。 | Qǐngjìn, qǐngzuò. | Please come in and sit down."
     ],
     [
      "請坐",
      "qǐngzuò",
      "please sit",
      "請坐這裡。 | Qǐngzuò zhèlǐ. | Please sit here."
     ],
     [
      "恭喜",
      "gōngxǐ",
      "congratulations",
      "恭喜你考上大學！ | Gōngxǐ nǐ kǎo shàng dàxué! | Congratulations on getting into university!"
     ],
     [
      "加油",
      "jiāyóu",
      "keep it up",
      "考試加油！ | Kǎoshì jiāyóu! | Good luck on the exam!"
     ],
     [
      "小心",
      "xiǎoxīn",
      "be careful",
      "路滑，請小心。 | Lù huá, qǐng xiǎoxīn. | The road is slippery, be careful."
     ],
     [
      "慢走",
      "mànzǒu",
      "take care (leaving)",
      "慢走，下次再來。 | Mànzǒu, xià cì zài lái. | Take care, come again next time."
     ],
     [
      "真的",
      "zhēnde",
      "really",
      "真的嗎？太好了！ | Zhēnde ma? Tàihǎole! | Really? That's great!"
     ],
     [
      "當然",
      "dāngrán",
      "of course",
      "當然可以。 | Dāngrán kěyǐ. | Of course you can."
     ],
     [
      "不好意思",
      "bùhǎoyìsī",
      "excuse me, sorry",
      "不好意思，借過一下。 | Bùhǎoyìsī, jiè guò yíxià. | Excuse me, let me through."
     ],
     [
      "拜託",
      "bàituō",
      "please",
      "拜託你幫我一下。 | Bàituō nǐ bāng wǒ yíxià. | Please help me a bit."
     ],
     [
      "太好了",
      "tàihǎole",
      "great",
      "你來了，太好了！ | Nǐ lái le, tàihǎole! | Great that you came!"
     ]
    ]
   },
   {
    "id": "n2-ques",
    "name": "Questions and pointing",
    "desc": "Question words and this/that",
    "words": [
     [
      "這樣",
      "zhèyàng",
      "like this",
      "可以這樣寫嗎？ | Kěyǐ zhèyàng xiě ma? | Can I write it like this?"
     ],
     [
      "那樣",
      "nàyàng",
      "like that",
      "不要那樣說。 | Búyào nàyàng shuō. | Don't say it like that."
     ],
     [
      "哪些",
      "nǎxiē",
      "which (plural)",
      "你想買哪些？ | Nǐ xiǎng mǎi nǎxiē? | Which ones do you want to buy?"
     ],
     [
      "那麼",
      "nàme",
      "so, that",
      "沒有那麼貴。 | Méiyǒu nàme guì. | It is not that expensive."
     ],
     [
      "這麼",
      "zhème",
      "so, this",
      "今天這麼熱！ | Jīntiān zhème rè! | It is so hot today!"
     ],
     [
      "多大",
      "duōdà",
      "how old, how big",
      "你今年多大？ | Nǐ jīnnián duōdà? | How old are you this year?"
     ],
     [
      "多遠",
      "duōyuǎn",
      "how far",
      "學校離這裡多遠？ | Xuéxiào lí zhèlǐ duōyuǎn? | How far is the school from here?"
     ],
     [
      "多重",
      "duōzhòng",
      "how heavy",
      "這個箱子多重？ | Zhègè xiāngzi duōzhòng? | How heavy is this box?"
     ],
     [
      "對嗎",
      "duìma",
      "right?",
      "你是學生，對嗎？ | Nǐ shì xuéshēng, duìma? | You are a student, right?"
     ],
     [
      "好嗎",
      "hǎoma",
      "okay?",
      "我們走吧，好嗎？ | Wǒmen zǒu ba, hǎoma? | Let's go, okay?"
     ]
    ]
   },
   {
    "id": "n2-verb2",
    "name": "More basic verbs",
    "desc": "Simple actions you use all the time",
    "words": [
     [
      "跑",
      "pǎo",
      "run",
      "他跑得很快。 | Tā pǎo dé hěnkuài. | He runs fast."
     ],
     [
      "跳",
      "tiào",
      "jump",
      "小狗跳上沙發。 | Xiǎogǒu tiào shàng shāfā. | The puppy jumped onto the sofa."
     ],
     [
      "站",
      "zhàn",
      "stand",
      "請站在這裡。 | Qǐng zhàn zài zhèlǐ. | Please stand here."
     ],
     [
      "躺",
      "tǎng",
      "lie down",
      "我想躺一下。 | Wǒ xiǎng tǎng yíxià. | I want to lie down for a bit."
     ],
     [
      "哭",
      "kū",
      "cry",
      "寶寶在哭。 | Bǎo bǎo zài kū. | The baby is crying."
     ],
     [
      "笑",
      "xiào",
      "laugh",
      "他笑得很開心。 | Tā xiào dé hěn kāixīn. | He laughed happily."
     ],
     [
      "飛",
      "fēi",
      "fly",
      "鳥在天上飛。 | Niǎo zài tiān shàng fēi. | Birds fly in the sky."
     ],
     [
      "游",
      "yóu",
      "swim",
      "魚在水裡游。 | Yú zài shuǐ lǐ yóu. | Fish swim in the water."
     ],
     [
      "推",
      "tuī",
      "push",
      "請推門進來。 | Qǐng tuī mén jìnlái. | Please push the door to come in."
     ],
     [
      "拉",
      "lā",
      "pull",
      "門要用拉的。 | Mén yào yòng lā de. | The door needs to be pulled."
     ],
     [
      "丟",
      "diū",
      "throw away",
      "請不要亂丟垃圾。 | Qǐng búyào luàn diū lājī. | Please do not litter."
     ],
     [
      "撿",
      "jiǎn",
      "pick up",
      "我撿到一支筆。 | Wǒ jiǎn dào yì zhī bǐ. | I picked up a pen."
     ],
     [
      "修",
      "xiū",
      "fix",
      "我請人修電腦。 | Wǒ qǐng rén xiū diànnǎo. | I asked someone to fix the computer."
     ],
     [
      "擦",
      "cā",
      "wipe",
      "請把桌子擦乾淨。 | Qǐng bǎ zhuōzi cā gānjìng. | Please wipe the table clean."
     ],
     [
      "掃",
      "sǎo",
      "sweep",
      "我每天掃地。 | Wǒ měitiān sǎo dì. | I sweep the floor every day."
     ],
     [
      "養",
      "yǎng",
      "raise",
      "我家養了一隻貓。 | Wǒ jiā yǎng le yì zhī māo. | My family keeps a cat."
     ],
     [
      "抱",
      "bào",
      "hug",
      "媽媽抱著小寶寶。 | Māma bào zhù xiǎo bǎo bǎo. | Mom is holding the baby."
     ],
     [
      "舉",
      "jǔ",
      "raise, lift",
      "有問題請舉手。 | Yǒu wèntí qǐng jǔ shǒu. | Please raise your hand if you have a question."
     ]
    ]
   },
   {
    "id": "n2-adj2",
    "name": "Basic describing words",
    "desc": "Simple adjectives",
    "words": [
     [
      "老",
      "lǎo",
      "old (people)",
      "我爺爺很老了。 | Wǒ yéye hěn lǎo le. | My grandfather is very old."
     ],
     [
      "年輕",
      "niánqīng",
      "young",
      "她看起來很年輕。 | Tā kànqǐlái hěn niánqīng. | She looks young."
     ],
     [
      "香",
      "xiāng",
      "fragrant",
      "花很香。 | Huā hěn xiāng. | The flowers smell good."
     ],
     [
      "臭",
      "chòu",
      "smelly",
      "這個東西好臭。 | Zhègè dōngxī hǎo chòu. | This thing stinks."
     ],
     [
      "黑",
      "hēi",
      "black, dark",
      "天已經黑了。 | Tiān yǐjīng hēi le. | It has already gotten dark."
     ],
     [
      "白",
      "bái",
      "white",
      "牆是白色的。 | Qiáng shì báisè de. | The wall is white."
     ],
     [
      "紅",
      "hóng",
      "red",
      "蘋果是紅的。 | Píngguǒ shì hóng de. | The apple is red."
     ],
     [
      "近",
      "jìn",
      "near",
      "車站離這裡很近。 | Chēzhàn lí zhèlǐ hěn jìn. | The station is near here."
     ],
     [
      "久",
      "jiǔ",
      "long (time)",
      "我等了很久。 | Wǒ děng le hěn jiǔ. | I waited a long time."
     ]
    ]
   }
  ]
 },
 {
  "level": "Level 1",
  "decks": [
   {
    "id": "l1-work",
    "name": "Work and jobs",
    "desc": "Jobs, offices, and working life",
    "words": [
     [
      "會議",
      "huìyì",
      "meeting",
      "下午兩點有會議。 | Xiàwǔ liǎng diǎn yǒu huìyì. | There is a meeting at two."
     ],
     [
      "經理",
      "jīnglǐ",
      "manager",
      "經理正在開會。 | Jīnglǐ zhèng zài kāihuì. | The manager is in a meeting."
     ],
     [
      "醫師",
      "yīshī",
      "doctor, physician",
      "我的姊姊是醫師。 | Wǒ de jiějie shì yīshī. | My sister is a doctor."
     ],
     [
      "護士",
      "hùshì",
      "nurse",
      "護士很有耐心。 | Hùshì hěn yǒu nàixīn. | The nurse is very patient."
     ],
     [
      "工程師",
      "gōngchéngshī",
      "engineer",
      "他是一位工程師。 | Tā shì yí wèi gōngchéngshī. | He is an engineer."
     ],
     [
      "司機",
      "sījī",
      "driver",
      "計程車司機很親切。 | Jìchéngchē sījī hěn qīn qiè. | The taxi driver is kind."
     ],
     [
      "廚師",
      "chúshī",
      "chef",
      "這位廚師做菜很好吃。 | Zhè wèi chúshī zuòcài hěn hǎochī. | This chef cooks deliciously."
     ],
     [
      "律師",
      "lǜshī",
      "lawyer",
      "她想當律師。 | Tā xiǎng dāng lǜshī. | She wants to be a lawyer."
     ],
     [
      "薪水",
      "xīnshuǐ",
      "salary",
      "他的薪水不高。 | Tā de xīnshuǐ bù gāo. | His salary is not high."
     ],
     [
      "請假",
      "qǐngjiǎ",
      "ask for leave",
      "我明天要請假。 | Wǒ míngtiān yào qǐngjiǎ. | I need to take leave tomorrow."
     ],
     [
      "加班",
      "jiābān",
      "work overtime",
      "我今天要加班。 | Wǒ jīntiān yào jiābān. | I have to work overtime today."
     ],
     [
      "面試",
      "miànshì",
      "interview",
      "下週我有一個面試。 | Xià zhōu wǒ yǒu yí gè miànshì. | I have an interview next week."
     ],
     [
      "經驗",
      "jīngyàn",
      "experience",
      "你有工作經驗嗎？ | Nǐ yǒu gōngzuò jīngyàn ma? | Do you have work experience?"
     ],
     [
      "退休",
      "tuìxiū",
      "retire",
      "爺爺去年退休了。 | Yéye qùnián tuìxiū le. | Grandpa retired last year."
     ]
    ]
   },
   {
    "id": "l1-school",
    "name": "School and study",
    "desc": "Classes, exams, and learning",
    "words": [
     [
      "功課",
      "gōngkè",
      "homework",
      "我還沒寫完功課。 | Wǒ hái méi xiě wán gōngkè. | I have not finished my homework."
     ],
     [
      "成績",
      "chéngjī",
      "grades",
      "他的成績很好。 | Tā de chéngjī hěn hǎo. | His grades are good."
     ],
     [
      "複習",
      "fùxí",
      "review",
      "考試前要好好複習。 | Kǎoshì qián yào hǎo hǎo fùxí. | Review well before an exam."
     ],
     [
      "預習",
      "yùxí",
      "preview",
      "上課前我會預習。 | Shàngkè qián wǒ huì yùxí. | I preview before class."
     ],
     [
      "回答",
      "huídá",
      "answer",
      "請回答我的問題。 | Qǐng huídá wǒ de wèntí. | Please answer my question."
     ],
     [
      "教室",
      "jiàoshì",
      "classroom",
      "教室裡有三十張桌子。 | Jiàoshì lǐ yǒu sānshí zhāng zhuōzi. | There are thirty desks in the classroom."
     ],
     [
      "畢業",
      "bìyè",
      "graduate",
      "他明年大學畢業。 | Tā míngnián dàxué bìyè. | He graduates from university next year."
     ],
     [
      "課本",
      "kèběn",
      "textbook",
      "請打開課本第十頁。 | Qǐng dǎ kāi kèběn dì shí yè. | Please open the textbook to page ten."
     ],
     [
      "筆記",
      "bǐjì",
      "notes",
      "我上課都會做筆記。 | Wǒ shàngkè dōu huì zuò bǐjì. | I take notes in every class."
     ],
     [
      "字典",
      "zìdiǎn",
      "dictionary",
      "我用字典查生字。 | Wǒ yòng zìdiǎn chá shēngzì. | I look up new words in a dictionary."
     ],
     [
      "生字",
      "shēngzì",
      "new word",
      "今天有十個生字。 | Jīntiān yǒu shí gè shēngzì. | There are ten new words today."
     ],
     [
      "發音",
      "fāyīn",
      "pronunciation",
      "你的發音很標準。 | Nǐ de fāyīn hěn biāo zhǔn. | Your pronunciation is very standard."
     ],
     [
      "句子",
      "jùzi",
      "sentence",
      "請用這個詞造句。 | Qǐng yòng zhègè cí zào jù. | Please make a sentence with this word."
     ],
     [
      "懂",
      "dǒng",
      "understand",
      "我聽不懂，請再說一次。 | Wǒ tīng bù dǒng, qǐng zài shuō yícì. | I do not understand; please say it again."
     ]
    ]
   },
   {
    "id": "l1-travel",
    "name": "Travel and hotels",
    "desc": "Booking, sightseeing, and trips",
    "words": [
     [
      "旅遊",
      "lǚyóu",
      "tour, travel",
      "我喜歡到處旅遊。 | Wǒ xǐhuān dào chù lǚyóu. | I like traveling around."
     ],
     [
      "護照",
      "hùzhào",
      "passport",
      "出國要帶護照。 | Chū guó yào dài hùzhào. | Bring your passport when going abroad."
     ],
     [
      "行李",
      "xínglǐ",
      "luggage",
      "我的行李很重。 | Wǒ de xínglǐ hěn zhòng. | My luggage is heavy."
     ],
     [
      "飯店",
      "fàndiàn",
      "hotel",
      "這家飯店很乾淨。 | Zhè jiā fàndiàn hěn gānjìng. | This hotel is clean."
     ],
     [
      "訂",
      "dìng",
      "book, reserve",
      "我已經訂好房間了。 | Wǒ yǐjīng dìng hǎo fángjiān le. | I have already booked a room."
     ],
     [
      "景點",
      "jǐngdiǎn",
      "attraction",
      "這裡有很多景點。 | Zhèlǐ yǒu hěnduō jǐngdiǎn. | There are many attractions here."
     ],
     [
      "風景",
      "fēngjǐng",
      "scenery",
      "山上的風景很美。 | Shān shàng de fēngjǐng hěn měi. | The scenery on the mountain is beautiful."
     ],
     [
      "地圖",
      "dìtú",
      "map",
      "我用手機看地圖。 | Wǒ yòng shǒujī kàn dìtú. | I look at the map on my phone."
     ],
     [
      "導遊",
      "dǎoyóu",
      "tour guide",
      "導遊說得很清楚。 | Dǎoyóu shuō dé hěn qīng chǔ. | The tour guide explained clearly."
     ],
     [
      "海邊",
      "hǎibiān",
      "seaside",
      "我們去海邊玩。 | Wǒmen qù hǎibiān wán. | We went to the seaside to play."
     ],
     [
      "出發",
      "chūfā",
      "set off",
      "我們早上七點出發。 | Wǒmen zǎoshàng qī diǎn chūfā. | We set off at seven in the morning."
     ],
     [
      "回來",
      "huílái",
      "come back",
      "你什麼時候回來？ | Nǐ shénmeshíhòu huílái? | When will you come back?"
     ],
     [
      "紀念品",
      "jìniànpǐn",
      "souvenir",
      "我買了一些紀念品。 | Wǒ mǎi le yìxiē jìniànpǐn. | I bought some souvenirs."
     ],
     [
      "拍照",
      "pāizhào",
      "take a photo",
      "請幫我們拍照。 | Qǐng bāng wǒmen pāizhào. | Please take a photo of us."
     ],
     [
      "迷路",
      "mílù",
      "get lost",
      "我在城市裡迷路了。 | Wǒ zài chéng shì lǐ mílù le. | I got lost in the city."
     ],
     [
      "簽證",
      "qiānzhèng",
      "visa",
      "你需要簽證嗎？ | Nǐ xūyào qiānzhèng ma? | Do you need a visa?"
     ]
    ]
   },
   {
    "id": "l1-food",
    "name": "Food and cooking",
    "desc": "Dishes, flavors, and the kitchen",
    "words": [
     [
      "菜單",
      "càidān",
      "menu",
      "請給我菜單。 | Qǐng gěi wǒ càidān. | Please give me the menu."
     ],
     [
      "點菜",
      "diǎncài",
      "order food",
      "我們可以點菜了嗎？ | Wǒmen kěyǐ diǎncài le ma? | Can we order now?"
     ],
     [
      "辣",
      "là",
      "spicy",
      "這個太辣了。 | Zhègè tài là le. | This is too spicy."
     ],
     [
      "甜",
      "tián",
      "sweet",
      "蛋糕很甜。 | Dàngāo hěn tián. | The cake is sweet."
     ],
     [
      "鹹",
      "xián",
      "salty",
      "湯有一點鹹。 | Tāng yǒu yìdiǎn xián. | The soup is a bit salty."
     ],
     [
      "酸",
      "suān",
      "sour",
      "檸檬很酸。 | Níng méng hěn suān. | Lemons are sour."
     ],
     [
      "苦",
      "kǔ",
      "bitter",
      "這杯咖啡很苦。 | Zhè bēi kāfēi hěn kǔ. | This coffee is bitter."
     ],
     [
      "湯",
      "tāng",
      "soup",
      "我想喝熱湯。 | Wǒ xiǎng hē rè tāng. | I want to drink hot soup."
     ],
     [
      "餃子",
      "jiǎozi",
      "dumplings",
      "我們包餃子吧。 | Wǒmen bāo jiǎozi ba. | Let's make dumplings."
     ],
     [
      "青菜",
      "qīngcài",
      "green vegetables",
      "你要多吃青菜。 | Nǐ yào duō chī qīngcài. | You should eat more greens."
     ],
     [
      "飲料",
      "yǐnliào",
      "drink",
      "請問要什麼飲料？ | Qǐngwèn yào shénme yǐnliào? | What drink would you like?"
     ],
     [
      "切",
      "qiè",
      "cut",
      "請把菜切好。 | Qǐng bǎ cài qiè hǎo. | Please cut up the vegetables."
     ],
     [
      "炒",
      "chǎo",
      "stir-fry",
      "我來炒青菜。 | Wǒ lái chǎo qīngcài. | I will stir-fry the greens."
     ],
     [
      "煮",
      "zhǔ",
      "boil, cook",
      "水煮開了。 | Shuǐ zhǔ kāi le. | The water is boiling."
     ]
    ]
   },
   {
    "id": "l1-weather",
    "name": "Weather and nature",
    "desc": "Seasons, weather, and animals",
    "words": [
     [
      "春天",
      "chūntiān",
      "spring",
      "春天花都開了。 | Chūntiān huā dōu kāi le. | The flowers bloom in spring."
     ],
     [
      "秋天",
      "qiūtiān",
      "autumn",
      "秋天很舒服。 | Qiūtiān hěn shūfú. | Autumn is comfortable."
     ],
     [
      "下雪",
      "xiàxuě",
      "snow",
      "山上下雪了。 | Shān shàng xiàxuě le. | It snowed on the mountain."
     ],
     [
      "颱風",
      "táifēng",
      "typhoon",
      "明天有颱風。 | Míngtiān yǒu táifēng. | There is a typhoon tomorrow."
     ],
     [
      "雲",
      "yún",
      "cloud",
      "天上有很多雲。 | Tiān shàng yǒu hěnduō yún. | There are many clouds in the sky."
     ],
     [
      "涼",
      "liáng",
      "cool",
      "晚上有一點涼。 | Wǎnshàng yǒu yìdiǎn liáng. | It is a little cool in the evening."
     ],
     [
      "暖",
      "nuǎn",
      "warm",
      "今天很暖和。 | Jīntiān hěn nuǎn hé. | It is warm today."
     ],
     [
      "濕",
      "shī",
      "humid, wet",
      "臺灣夏天很濕。 | Táiwān xiàtiān hěn shī. | Taiwan is humid in summer."
     ],
     [
      "樹",
      "shù",
      "tree",
      "這棵樹很老。 | Zhè kē shù hěn lǎo. | This tree is old."
     ],
     [
      "河",
      "hé",
      "river",
      "河裡有魚。 | Hé lǐ yǒu yú. | There are fish in the river."
     ],
     [
      "動物",
      "dòngwù",
      "animal",
      "你喜歡什麼動物？ | Nǐ xǐhuān shénme dòngwù? | What animals do you like?"
     ]
    ]
   },
   {
    "id": "l1-tech",
    "name": "Technology and internet",
    "desc": "Phones, computers, and online life",
    "words": [
     [
      "網路",
      "wǎnglù",
      "internet",
      "這裡的網路很快。 | Zhèlǐ de wǎnglù hěnkuài. | The internet here is fast."
     ],
     [
      "網站",
      "wǎngzhàn",
      "website",
      "你看過這個網站嗎？ | Nǐ kàn guò zhègè wǎngzhàn ma? | Have you seen this website?"
     ],
     [
      "密碼",
      "mìmǎ",
      "password",
      "我忘記密碼了。 | Wǒ wàngjì mìmǎ le. | I forgot my password."
     ],
     [
      "帳號",
      "zhànghào",
      "account",
      "請輸入你的帳號。 | Qǐng shū rù nǐ de zhànghào. | Please enter your account name."
     ],
     [
      "下載",
      "xiàzài",
      "download",
      "我下載了一個新軟體。 | Wǒ xiàzài le yí gè xīn ruǎntǐ. | I downloaded new software."
     ],
     [
      "影片",
      "yǐngpiàn",
      "video",
      "我在看一部影片。 | Wǒ zài kàn yí bù yǐngpiàn. | I am watching a video."
     ],
     [
      "訊息",
      "xùnxī",
      "message",
      "我收到你的訊息了。 | Wǒ shōu dào nǐ de xùnxī le. | I received your message."
     ],
     [
      "傳",
      "chuán",
      "send",
      "請把照片傳給我。 | Qǐng bǎ zhàopiān chuán gěi wǒ. | Please send the photo to me."
     ],
     [
      "電子郵件",
      "diànziyóujiàn",
      "email",
      "我寄了一封電子郵件。 | Wǒ jì le yì fēng diànziyóujiàn. | I sent an email."
     ],
     [
      "充電",
      "chōngdiàn",
      "charge",
      "我的手機在充電。 | Wǒ de shǒujī zài chōngdiàn. | My phone is charging."
     ],
     [
      "開機",
      "kāijī",
      "turn on",
      "電腦開機要一分鐘。 | Diànnǎo kāijī yào yì fēnzhōng. | It takes a minute to turn the computer on."
     ],
     [
      "關機",
      "guānjī",
      "turn off",
      "請把手機關機。 | Qǐng bǎ shǒujī guānjī. | Please turn off your phone."
     ],
     [
      "螢幕",
      "yíngmù",
      "screen",
      "螢幕太亮了。 | Yíngmù tài liàng le. | The screen is too bright."
     ],
     [
      "鍵盤",
      "jiànpán",
      "keyboard",
      "這個鍵盤很好用。 | Zhègè jiànpán hěn hǎo yòng. | This keyboard is easy to use."
     ],
     [
      "軟體",
      "ruǎntǐ",
      "software",
      "這個軟體免費。 | Zhègè ruǎntǐ miǎn fèi. | This software is free."
     ],
     [
      "上網",
      "shàngwǎng",
      "go online",
      "我晚上常常上網。 | Wǒ wǎnshàng chángcháng shàngwǎng. | I often go online in the evening."
     ]
    ]
   },
   {
    "id": "l1-social",
    "name": "People and relationships",
    "desc": "Friends, family, and getting along",
    "words": [
     [
      "關係",
      "guānxì",
      "relationship",
      "我們的關係很好。 | Wǒmen de guānxì hěn hǎo. | We have a good relationship."
     ],
     [
      "鄰居",
      "línjū",
      "neighbor",
      "我的鄰居很友善。 | Wǒ de línjū hěn yǒushàn. | My neighbor is friendly."
     ],
     [
      "親戚",
      "qīnqī",
      "relative",
      "過年我們去看親戚。 | Guò nián wǒmen qù kàn qīnqī. | We visit relatives at New Year."
     ],
     [
      "男朋友",
      "nánpéngyǒu",
      "boyfriend",
      "她有一個男朋友。 | Tā yǒu yí gè nánpéngyǒu. | She has a boyfriend."
     ],
     [
      "女朋友",
      "nǚpéngyǒu",
      "girlfriend",
      "他和女朋友去看電影。 | Tā hé nǚpéngyǒu qù kàn diànyǐng. | He went to a movie with his girlfriend."
     ],
     [
      "結婚",
      "jiéhūn",
      "get married",
      "我哥哥明年結婚。 | Wǒ gēge míngnián jiéhūn. | My brother gets married next year."
     ],
     [
      "小孩",
      "xiǎohái",
      "child",
      "他們有兩個小孩。 | Tāmen yǒu liǎng gè xiǎohái. | They have two children."
     ],
     [
      "邀請",
      "yāoqǐng",
      "invite",
      "謝謝你邀請我。 | Xièxienǐ yāoqǐng wǒ. | Thank you for inviting me."
     ],
     [
      "約",
      "yuē",
      "make a date",
      "我們約在車站見面。 | Wǒmen yuē zài chēzhàn jiànmiàn. | Let's meet at the station."
     ],
     [
      "見面",
      "jiànmiàn",
      "meet",
      "明天我們見面吧。 | Míngtiān wǒmen jiànmiàn ba. | Let's meet tomorrow."
     ],
     [
      "幫忙",
      "bāngmáng",
      "help",
      "你可以幫我一個忙嗎？ | Nǐ kěyǐ bāng wǒ yí gè máng ma? | Can you do me a favor?"
     ],
     [
      "介紹",
      "jièshào",
      "introduce",
      "我來介紹我的朋友。 | Wǒ lái jièshào wǒ de péngyǒu. | Let me introduce my friend."
     ],
     [
      "麻煩",
      "máfán",
      "trouble",
      "不好意思，麻煩你了。 | Bùhǎoyìsī, máfán nǐ le. | Sorry to trouble you."
     ],
     [
      "謝謝你",
      "xièxienǐ",
      "thank you",
      "謝謝你的幫忙。 | Xièxienǐ de bāngmáng. | Thank you for your help."
     ],
     [
      "道歉",
      "dàoqiàn",
      "apologize",
      "他向我道歉了。 | Tā xiàng wǒ dàoqiàn le. | He apologized to me."
     ],
     [
      "原諒",
      "yuánliàng",
      "forgive",
      "請原諒我。 | Qǐng yuánliàng wǒ. | Please forgive me."
     ],
     [
      "聚會",
      "jùhuì",
      "gathering",
      "週末有一個聚會。 | Zhōumò yǒu yí gè jùhuì. | There is a gathering this weekend."
     ]
    ]
   },
   {
    "id": "l1-culture",
    "name": "Festivals and culture",
    "desc": "Holidays and Taiwanese traditions",
    "words": [
     [
      "節日",
      "jiérì",
      "holiday",
      "你最喜歡什麼節日？ | Nǐ zuì xǐhuān shénme jiérì? | Which holiday do you like best?"
     ],
     [
      "春節",
      "chūnjié",
      "Spring Festival",
      "春節我們回老家。 | Chūnjié wǒmen huí lǎo jiā. | We go back to our hometown for Spring Festival."
     ],
     [
      "中秋節",
      "zhōngqiūjié",
      "Mid-Autumn Festival",
      "中秋節大家一起烤肉。 | Zhōngqiūjié dàjiā yìqǐ kǎo ròu. | At Mid-Autumn Festival everyone has a barbecue."
     ],
     [
      "月餅",
      "yuèbǐng",
      "mooncake",
      "我送朋友一盒月餅。 | Wǒ sòng péngyǒu yì hé yuèbǐng. | I gave my friend a box of mooncakes."
     ],
     [
      "端午節",
      "duānwǔjié",
      "Dragon Boat Festival",
      "端午節要吃粽子。 | Duānwǔjié yào chī zòngzi. | We eat zongzi on Dragon Boat Festival."
     ],
     [
      "粽子",
      "zòngzi",
      "zongzi",
      "這個粽子很好吃。 | Zhègè zòngzi hěn hǎochī. | This zongzi is delicious."
     ],
     [
      "元宵節",
      "yuánxiāojié",
      "Lantern Festival",
      "元宵節可以看燈籠。 | Yuánxiāojié kěyǐ kàn dēnglóng. | You can see lanterns at the Lantern Festival."
     ],
     [
      "燈籠",
      "dēnglóng",
      "lantern",
      "孩子們提著燈籠。 | Háizi men tí zhù dēnglóng. | The children carry lanterns."
     ],
     [
      "紅包",
      "hóngbāo",
      "red envelope",
      "奶奶給我一個紅包。 | Nǎinai gěi wǒ yí gè hóngbāo. | Grandma gave me a red envelope."
     ],
     [
      "廟",
      "miào",
      "temple",
      "我們去廟裡拜拜。 | Wǒmen qù miào lǐ bàibài. | We went to the temple to pray."
     ],
     [
      "拜拜",
      "bàibài",
      "worship",
      "過年要拜拜。 | Guò nián yào bàibài. | We worship at New Year."
     ],
     [
      "夜市",
      "yèshì",
      "night market",
      "夜市有很多小吃。 | Yèshì yǒu hěnduō xiǎochī. | The night market has many snacks."
     ],
     [
      "小吃",
      "xiǎochī",
      "snack",
      "臺灣的小吃很有名。 | Táiwān de xiǎochī hěn yǒumíng. | Taiwanese snacks are famous."
     ],
     [
      "傳統",
      "chuántǒng",
      "tradition",
      "這是一個老傳統。 | Zhè shì yí gè lǎo chuántǒng. | This is an old tradition."
     ],
     [
      "文化",
      "wénhuà",
      "culture",
      "我喜歡臺灣的文化。 | Wǒ xǐhuān Táiwān de wénhuà. | I like Taiwanese culture."
     ],
     [
      "歷史",
      "lìshǐ",
      "history",
      "這座城市有很長的歷史。 | Zhè zuò chéng shì yǒu hěn zhǎng de lìshǐ. | This city has a long history."
     ],
     [
      "博物館",
      "bówùguǎn",
      "museum",
      "我們去博物館參觀。 | Wǒmen qù bówùguǎn cānguān. | We visited the museum."
     ],
     [
      "表演",
      "biǎoyǎn",
      "performance",
      "晚上有一場表演。 | Wǎnshàng yǒu yì chǎng biǎoyǎn. | There is a performance tonight."
     ],
     [
      "慶祝",
      "qìngzhù",
      "celebrate",
      "我們一起慶祝生日。 | Wǒmen yìqǐ qìngzhù shēngrì. | We celebrate the birthday together."
     ]
    ]
   },
   {
    "id": "l1-opinion",
    "name": "Opinions and connecting words",
    "desc": "Giving reasons and ideas",
    "words": [
     [
      "認為",
      "rènwèi",
      "believe",
      "我認為你說得對。 | Wǒ rènwèi nǐ shuō dé duì. | I think you are right."
     ],
     [
      "希望",
      "xīwàng",
      "hope",
      "我希望明天不下雨。 | Wǒ xīwàng míngtiān bú xiàyǔ. | I hope it does not rain tomorrow."
     ],
     [
      "決定",
      "juédìng",
      "decide",
      "我決定學華語。 | Wǒ juédìng xué huáyǔ. | I decided to learn Chinese."
     ],
     [
      "同意",
      "tóngyì",
      "agree",
      "我同意你的看法。 | Wǒ tóngyì nǐ de kàn fǎ. | I agree with your view."
     ],
     [
      "意見",
      "yìjiàn",
      "opinion",
      "你有什麼意見？ | Nǐ yǒu shénme yìjiàn? | What is your opinion?"
     ],
     [
      "但是",
      "dànshì",
      "but",
      "我想去，但是沒有時間。 | Wǒ xiǎng qù, dànshì méiyǒu shíjiān. | I want to go but have no time."
     ],
     [
      "如果",
      "rúguǒ",
      "if",
      "如果你有空，就來吧。 | Rúguǒ nǐ yǒukòng, jiù lái ba. | If you are free, come over."
     ],
     [
      "雖然",
      "suīrán",
      "although",
      "雖然很貴，但是很好用。 | Suīrán hěn guì, dànshì hěn hǎo yòng. | Although it is expensive, it is useful."
     ],
     [
      "還是",
      "háishì",
      "or, still",
      "你要茶還是咖啡？ | Nǐ yào chá háishì kāfēi? | Do you want tea or coffee?"
     ],
     [
      "或者",
      "huòzhě",
      "or",
      "星期六或者星期天都可以。 | Xīngqīliù huòzhě xīngqītiān dōu kěyǐ. | Saturday or Sunday are both fine."
     ],
     [
      "而且",
      "érqiě",
      "moreover",
      "他很高，而且很帥。 | Tā hěn gāo, érqiě hěn shuài. | He is tall, and handsome too."
     ],
     [
      "然後",
      "ránhòu",
      "then",
      "先吃飯，然後看電影。 | Xiān chīfàn, ránhòu kàn diànyǐng. | Eat first, then watch a movie."
     ],
     [
      "例如",
      "lìrú",
      "for example",
      "我喜歡水果，例如蘋果。 | Wǒ xǐhuān shuǐguǒ, lìrú píngguǒ. | I like fruit, for example apples."
     ],
     [
      "比如",
      "bǐrú",
      "such as",
      "比如說，你可以吃麵。 | Bǐrú shuō, nǐ kěyǐ chī miàn. | For instance, you can eat noodles."
     ],
     [
      "其實",
      "qíshí",
      "actually",
      "其實我不太餓。 | Qíshí wǒ bú tài è. | Actually I am not very hungry."
     ],
     [
      "可能",
      "kěnéng",
      "maybe",
      "明天可能會下雨。 | Míngtiān kěnéng huì xiàyǔ. | It might rain tomorrow."
     ]
    ]
   },
   {
    "id": "l1-verbs",
    "name": "Everyday verbs",
    "desc": "Useful action words",
    "words": [
     [
      "借",
      "jiè",
      "borrow",
      "我可以借你的筆嗎？ | Wǒ kěyǐ jiè nǐ de bǐ ma? | May I borrow your pen?"
     ],
     [
      "送",
      "sòng",
      "give, send",
      "他送我一個禮物。 | Tā sòng wǒ yí gè lǐwù. | He gave me a gift."
     ],
     [
      "帶",
      "dài",
      "bring",
      "別忘了帶雨傘。 | Bié wàng le dài yǔsǎn. | Don't forget to bring an umbrella."
     ],
     [
      "拿",
      "ná",
      "take, hold",
      "請拿這個給他。 | Qǐng ná zhègè gěi tā. | Please take this to him."
     ],
     [
      "放",
      "fàng",
      "put",
      "你把書放在桌上。 | Nǐ bǎ shū fàng zài zhuō shàng. | Put the book on the table."
     ],
     [
      "換",
      "huàn",
      "change",
      "我想換一個房間。 | Wǒ xiǎng huàn yí gè fángjiān. | I would like to change rooms."
     ],
     [
      "穿",
      "chuān",
      "wear",
      "今天很冷，多穿一點。 | Jīntiān hěn lěng, duō chuān yìdiǎn. | It is cold today, wear more."
     ],
     [
      "戴",
      "dài",
      "wear (accessories)",
      "他戴著帽子。 | Tā dài zhù màozi. | He is wearing a hat."
     ],
     [
      "準備",
      "zhǔnbèi",
      "prepare",
      "我正在準備考試。 | Wǒ zhèng zài zhǔnbèi kǎoshì. | I am preparing for the exam."
     ],
     [
      "開始",
      "kāishǐ",
      "begin",
      "電影要開始了。 | Diànyǐng yào kāishǐ le. | The movie is about to begin."
     ],
     [
      "結束",
      "jiéshù",
      "end",
      "會議幾點結束？ | Huìyì jǐ diǎn jiéshù? | When does the meeting end?"
     ],
     [
      "告訴",
      "gàosù",
      "tell",
      "請告訴我你的名字。 | Qǐng gàosù wǒ nǐ de míngzì. | Please tell me your name."
     ],
     [
      "忘記",
      "wàngjì",
      "forget",
      "我忘記帶手機了。 | Wǒ wàngjì dài shǒujī le. | I forgot to bring my phone."
     ]
    ]
   },
   {
    "id": "l1-adj",
    "name": "Describing words",
    "desc": "Adjectives and opposites",
    "words": [
     [
      "乾淨",
      "gānjìng",
      "clean",
      "房間很乾淨。 | Fángjiān hěn gānjìng. | The room is clean."
     ],
     [
      "髒",
      "zāng",
      "dirty",
      "這件衣服很髒。 | Zhè jiàn yīfú hěn zāng. | This piece of clothing is dirty."
     ],
     [
      "簡單",
      "jiǎndān",
      "simple",
      "這個問題很簡單。 | Zhègè wèntí hěn jiǎndān. | This question is simple."
     ],
     [
      "重要",
      "zhòngyào",
      "important",
      "健康很重要。 | Jiànkāng hěn zhòngyào. | Health is important."
     ],
     [
      "方便",
      "fāngbiàn",
      "convenient",
      "住在這裡很方便。 | Zhù zài zhèlǐ hěn fāngbiàn. | Living here is convenient."
     ],
     [
      "危險",
      "wēixiǎn",
      "dangerous",
      "這條路很危險。 | Zhè tiáo lù hěn wēixiǎn. | This road is dangerous."
     ],
     [
      "熱鬧",
      "rènào",
      "lively",
      "夜市很熱鬧。 | Yèshì hěn rènào. | The night market is lively."
     ],
     [
      "帥",
      "shuài",
      "handsome",
      "他長得很帥。 | Tā zhǎng dé hěn shuài. | He is handsome."
     ],
     [
      "胖",
      "pàng",
      "fat",
      "我不想變胖。 | Wǒ bù xiǎng biàn pàng. | I do not want to get fat."
     ],
     [
      "瘦",
      "shòu",
      "thin",
      "她很瘦。 | Tā hěn shòu. | She is thin."
     ],
     [
      "矮",
      "ǎi",
      "short",
      "弟弟比我矮。 | Dìdi bǐ wǒ ǎi. | My younger brother is shorter than me."
     ],
     [
      "重",
      "zhòng",
      "heavy",
      "這個箱子很重。 | Zhègè xiāngzi hěn zhòng. | This box is heavy."
     ],
     [
      "輕",
      "qīng",
      "light",
      "這個包包很輕。 | Zhègè bāobāo hěn qīng. | This bag is light."
     ]
    ]
   },
   {
    "id": "l1-grammar",
    "name": "Measure words and adverbs",
    "desc": "Counting things and describing how",
    "words": [
     [
      "本",
      "běn",
      "measure word for books",
      "我買了一本書。 | Wǒ mǎi le yì běn shū. | I bought a book."
     ],
     [
      "張",
      "zhāng",
      "measure word for flat things",
      "請給我兩張票。 | Qǐng gěi wǒ liǎng zhāng piào. | Please give me two tickets."
     ],
     [
      "件",
      "jiàn",
      "measure word for clothes",
      "這件衣服很漂亮。 | Zhè jiàn yīfú hěn piàoliàng. | This piece of clothing is pretty."
     ],
     [
      "隻",
      "zhī",
      "measure word for animals",
      "我有一隻小狗。 | Wǒ yǒu yì zhī xiǎogǒu. | I have a little dog."
     ],
     [
      "台",
      "tái",
      "measure word for machines",
      "他買了一台電腦。 | Tā mǎi le yì tái diànnǎo. | He bought a computer."
     ],
     [
      "輛",
      "liàng",
      "measure word for vehicles",
      "路上有很多輛車。 | Lù shàng yǒu hěnduō liàng chē. | There are many cars on the road."
     ],
     [
      "次",
      "cì",
      "time (occurrence)",
      "我去過兩次臺灣。 | Wǒ qù guò liǎng cì Táiwān. | I have been to Taiwan twice."
     ],
     [
      "最",
      "zuì",
      "most",
      "我最喜歡夏天。 | Wǒ zuì xǐhuān xiàtiān. | I like summer most."
     ],
     [
      "更",
      "gèng",
      "even more",
      "今天比昨天更冷。 | Jīntiān bǐ zuótiān gèng lěng. | Today is even colder than yesterday."
     ],
     [
      "比較",
      "bǐjiào",
      "comparatively",
      "這家比較便宜。 | Zhè jiā bǐjiào piányi. | This one is relatively cheap."
     ],
     [
      "再",
      "zài",
      "again",
      "請再說一次。 | Qǐng zài shuō yícì. | Please say it once more."
     ],
     [
      "已經",
      "yǐjīng",
      "already",
      "我已經吃飽了。 | Wǒ yǐjīng chībǎo le. | I am already full."
     ],
     [
      "剛",
      "gāng",
      "just",
      "我剛到家。 | Wǒ gāng dào jiā. | I just got home."
     ]
    ]
   },
   {
    "id": "l1-city",
    "name": "City and services",
    "desc": "Public places and daily errands",
    "words": [
     [
      "警察",
      "jǐngchá",
      "police",
      "警察在路口。 | Jǐngchá zài lùkǒu. | The police officer is at the intersection."
     ],
     [
      "派出所",
      "pàichūsuǒ",
      "police station",
      "派出所在前面。 | Pàichūsuǒ zài qiánmiàn. | The police station is ahead."
     ],
     [
      "郵票",
      "yóupiào",
      "stamp",
      "我要買兩張郵票。 | Wǒ yào mǎi liǎng zhāng yóupiào. | I want to buy two stamps."
     ],
     [
      "寄",
      "jì",
      "send (mail)",
      "我要寄一個包裹。 | Wǒ yào jì yí gè bāoguǒ. | I want to send a parcel."
     ],
     [
      "包裹",
      "bāoguǒ",
      "parcel",
      "我的包裹到了。 | Wǒ de bāoguǒ dào le. | My parcel has arrived."
     ],
     [
      "便利商店",
      "biànlìshāngdiàn",
      "convenience store",
      "便利商店二十四小時開。 | Biànlìshāngdiàn èrshí sì xiǎoshí kāi. | The convenience store is open 24 hours."
     ],
     [
      "市場",
      "shìchǎng",
      "market",
      "我在市場買菜。 | Wǒ zài shìchǎng mǎicài. | I buy vegetables at the market."
     ],
     [
      "百貨公司",
      "bǎihuògōngsī",
      "department store",
      "百貨公司在週末很多人。 | Bǎihuògōngsī zài zhōumò hěnduō rén. | The department store is crowded on weekends."
     ],
     [
      "電影院",
      "diànyǐngyuàn",
      "cinema",
      "電影院在三樓。 | Diànyǐngyuàn zài sān lóu. | The cinema is on the third floor."
     ],
     [
      "咖啡店",
      "kāfēidiàn",
      "cafe",
      "我們在咖啡店見面。 | Wǒmen zài kāfēidiàn jiànmiàn. | We meet at the cafe."
     ],
     [
      "理髮店",
      "lǐfàdiàn",
      "barber shop",
      "我要去理髮店剪頭髮。 | Wǒ yào qù lǐfàdiàn jiǎntóufà. | I am going to the barber shop for a haircut."
     ],
     [
      "剪頭髮",
      "jiǎntóufà",
      "get a haircut",
      "我今天剪頭髮。 | Wǒ jīntiān jiǎntóufà. | I got a haircut today."
     ],
     [
      "洗衣店",
      "xǐyīdiàn",
      "laundry",
      "衣服送去洗衣店了。 | Yīfú sòng qù xǐyīdiàn le. | The clothes were sent to the laundry."
     ],
     [
      "加油站",
      "jiāyóuzhàn",
      "gas station",
      "前面有一個加油站。 | Qiánmiàn yǒu yí gè jiāyóuzhàn. | There is a gas station ahead."
     ],
     [
      "停車",
      "tíngchē",
      "park",
      "這裡可以停車嗎？ | Zhèlǐ kěyǐ tíngchē ma? | Can I park here?"
     ],
     [
      "排隊",
      "páiduì",
      "line up",
      "請大家排隊。 | Qǐng dàjiā páiduì. | Everyone please line up."
     ],
     [
      "預約",
      "yùyuē",
      "appointment",
      "我預約了星期五。 | Wǒ yùyuē le xīngqī wǔ. | I made an appointment for Friday."
     ],
     [
      "地址",
      "dìzhǐ",
      "address",
      "請寫下你的地址。 | Qǐng xiě xià nǐ de dìzhǐ. | Please write down your address."
     ],
     [
      "電話號碼",
      "diànhuàhàomǎ",
      "phone number",
      "你的電話號碼是多少？ | Nǐ de diànhuàhàomǎ shì duōshǎo? | What is your phone number?"
     ],
     [
      "路口",
      "lùkǒu",
      "intersection",
      "在前面的路口右轉。 | Zài qiánmiàn de lùkǒu yòuzhuǎn. | Turn right at the next intersection."
     ]
    ]
   },
   {
    "id": "l1-clothes",
    "name": "Clothes and appearance",
    "desc": "What people wear",
    "words": [
     [
      "裙子",
      "qúnzi",
      "skirt",
      "她穿了一條紅裙子。 | Tā chuān le yì tiáo hóng qúnzi. | She wore a red skirt."
     ],
     [
      "外套",
      "wàitào",
      "jacket",
      "外面冷，穿外套吧。 | Wàimiàn lěng, chuān wàitào ba. | It is cold outside, wear a jacket."
     ],
     [
      "襯衫",
      "chènshān",
      "shirt",
      "他穿白襯衫。 | Tā chuān bái chènshān. | He wears a white shirt."
     ],
     [
      "襪子",
      "wàzi",
      "socks",
      "這雙襪子很暖。 | Zhè shuāng wàzi hěn nuǎn. | These socks are warm."
     ],
     [
      "眼鏡",
      "yǎnjìng",
      "glasses",
      "我忘了戴眼鏡。 | Wǒ wàng le dài yǎnjìng. | I forgot to wear my glasses."
     ],
     [
      "手錶",
      "shǒubiǎo",
      "watch",
      "他的手錶很貴。 | Tā de shǒubiǎo hěn guì. | His watch is expensive."
     ],
     [
      "圍巾",
      "wéijīn",
      "scarf",
      "冬天要戴圍巾。 | Dōngtiān yào dài wéijīn. | Wear a scarf in winter."
     ],
     [
      "合適",
      "héshì",
      "fit, suitable",
      "這件衣服很合適。 | Zhè jiàn yīfú hěn héshì. | This piece of clothing fits well."
     ],
     [
      "尺寸",
      "chǐcùn",
      "size",
      "你穿什麼尺寸？ | Nǐ chuān shénme chǐcùn? | What size do you wear?"
     ],
     [
      "試穿",
      "shìchuān",
      "try on",
      "我可以試穿嗎？ | Wǒ kěyǐ shìchuān ma? | May I try it on?"
     ]
    ]
   },
   {
    "id": "l1-money",
    "name": "Banking and money",
    "desc": "Saving, spending, and paying",
    "words": [
     [
      "存款",
      "cúnkuǎn",
      "savings",
      "他有很多存款。 | Tā yǒu hěnduō cúnkuǎn. | He has a lot of savings."
     ],
     [
      "提款機",
      "tíkuǎnjī",
      "ATM",
      "提款機在門口。 | Tíkuǎnjī zài mén kǒu. | The ATM is at the entrance."
     ],
     [
      "信用卡",
      "xìnyòngkǎ",
      "credit card",
      "我常用信用卡付錢。 | Wǒ cháng yòng xìnyòngkǎ fùqián. | I often pay by credit card."
     ],
     [
      "帳單",
      "zhàngdān",
      "bill",
      "這個月的帳單很多。 | Zhègè yuè de zhàngdān hěnduō. | There are many bills this month."
     ],
     [
      "付款",
      "fùkuǎn",
      "pay",
      "請在櫃檯付款。 | Qǐng zài guì tái fùkuǎn. | Please pay at the counter."
     ],
     [
      "匯款",
      "huìkuǎn",
      "transfer money",
      "我要匯款給朋友。 | Wǒ yào huìkuǎn gěi péngyǒu. | I want to transfer money to a friend."
     ],
     [
      "利息",
      "lìxī",
      "interest",
      "銀行的利息很低。 | Yínxíng de lìxī hěn dī. | The bank's interest is low."
     ],
     [
      "預算",
      "yùsuàn",
      "budget",
      "我的預算不多。 | Wǒ de yùsuàn bù duō. | My budget is small."
     ],
     [
      "省錢",
      "shěngqián",
      "save money",
      "我想省一點錢。 | Wǒ xiǎng shěng yìdiǎn qián. | I want to save a bit of money."
     ],
     [
      "花錢",
      "huāqián",
      "spend money",
      "他很會花錢。 | Tā hěn huì huāqián. | He is good at spending money."
     ],
     [
      "零錢",
      "língqián",
      "small change",
      "你有零錢嗎？ | Nǐ yǒu língqián ma? | Do you have small change?"
     ],
     [
      "價格",
      "jiàgé",
      "price",
      "這裡的價格很合理。 | Zhèlǐ de jiàgé hěn hé lǐ. | The prices here are reasonable."
     ],
     [
      "折扣",
      "zhékòu",
      "discount",
      "現在有折扣。 | Xiànzài yǒu zhékòu. | There is a discount now."
     ],
     [
      "退錢",
      "tuìqián",
      "refund",
      "我可以退錢嗎？ | Wǒ kěyǐ tuìqián ma? | Can I get a refund?"
     ],
     [
      "收據",
      "shōujù",
      "receipt",
      "請給我收據。 | Qǐng gěi wǒ shōujù. | Please give me a receipt."
     ],
     [
      "租金",
      "zūjīn",
      "rent",
      "租金每個月一萬元。 | Zūjīn měigè yuè yí wàn yuán. | The rent is ten thousand a month."
     ],
     [
      "稅",
      "shuì",
      "tax",
      "價格已經含稅。 | Jiàgé yǐjīng hán shuì. | The price includes tax."
     ],
     [
      "貸款",
      "dàikuǎn",
      "loan",
      "他向銀行貸款。 | Tā xiàng yínxíng dàikuǎn. | He took a loan from the bank."
     ],
     [
      "賺錢",
      "zhuànqián",
      "earn money",
      "他努力賺錢。 | Tā nǔ lì zhuànqián. | He works hard to earn money."
     ]
    ]
   },
   {
    "id": "l1-housing",
    "name": "Housing and neighborhood",
    "desc": "Renting and living",
    "words": [
     [
      "租",
      "zū",
      "rent",
      "我想租一間房子。 | Wǒ xiǎng zū yì jiān fángzi. | I want to rent a house."
     ],
     [
      "搬家",
      "bānjiā",
      "move house",
      "我們下個月搬家。 | Wǒmen xià gè yuè bānjiā. | We move next month."
     ],
     [
      "房東",
      "fángdōng",
      "landlord",
      "房東人很好。 | Fángdōng rén hěn hǎo. | The landlord is nice."
     ],
     [
      "房租",
      "fángzū",
      "house rent",
      "房租要先付。 | Fángzū yào xiān fù. | The rent must be paid first."
     ],
     [
      "公寓",
      "gōngyù",
      "apartment",
      "我住在一棟公寓。 | Wǒ zhù zài yí dòng gōngyù. | I live in an apartment building."
     ],
     [
      "樓梯",
      "lóutī",
      "stairs",
      "這棟樓沒有電梯，只有樓梯。 | Zhè dòng lóu méiyǒu diàntī, zhǐ yǒu lóutī. | This building has no elevator, only stairs."
     ],
     [
      "電梯",
      "diàntī",
      "elevator",
      "電梯壞了。 | Diàntī huài le. | The elevator is broken."
     ],
     [
      "陽臺",
      "yángtái",
      "balcony",
      "我在陽臺種花。 | Wǒ zài yángtái zhǒng huā. | I grow flowers on the balcony."
     ],
     [
      "社區",
      "shèqū",
      "community",
      "我們社區很安全。 | Wǒmen shèqū hěn ānquán. | Our neighborhood is safe."
     ],
     [
      "警衛",
      "jǐngwèi",
      "security guard",
      "警衛先生很親切。 | Jǐngwèi xiānshēng hěn qīn qiè. | The security guard is friendly."
     ],
     [
      "垃圾",
      "lājī",
      "trash",
      "請把垃圾拿出去。 | Qǐng bǎ lājī ná chūqù. | Please take out the trash."
     ],
     [
      "倒垃圾",
      "dàolājī",
      "take out trash",
      "晚上要倒垃圾。 | Wǎnshàng yào dàolājī. | We take out the trash in the evening."
     ],
     [
      "打掃",
      "dǎsǎo",
      "clean",
      "週末我在家打掃。 | Zhōumò wǒ zài jiā dǎsǎo. | I clean at home on weekends."
     ],
     [
      "家具",
      "jiājù",
      "furniture",
      "新家具已經送來了。 | Xīn jiājù yǐjīng sòng lái le. | The new furniture has arrived."
     ],
     [
      "沙發",
      "shāfā",
      "sofa",
      "沙發很舒服。 | Shāfā hěn shūfú. | The sofa is comfortable."
     ],
     [
      "窗簾",
      "chuānglián",
      "curtain",
      "請拉上窗簾。 | Qǐng lā shàng chuānglián. | Please close the curtains."
     ],
     [
      "地板",
      "dìbǎn",
      "floor",
      "地板很乾淨。 | Dìbǎn hěn gānjìng. | The floor is clean."
     ],
     [
      "牆",
      "qiáng",
      "wall",
      "牆上有一幅畫。 | Qiáng shàng yǒu yì fú huà. | There is a painting on the wall."
     ],
     [
      "水電",
      "shuǐdiàn",
      "water and electricity",
      "水電費很貴嗎？ | Shuǐdiàn fèi hěn guì ma? | Are water and electricity bills expensive?"
     ],
     [
      "鄰近",
      "línjìn",
      "nearby",
      "鄰近有一個市場。 | Línjìn yǒu yí gè shìchǎng. | There is a market nearby."
     ]
    ]
   },
   {
    "id": "l1-health",
    "name": "Hospital and health",
    "desc": "Symptoms and medical visits",
    "words": [
     [
      "症狀",
      "zhèngzhuàng",
      "symptom",
      "你有什麼症狀？ | Nǐ yǒu shénme zhèngzhuàng? | What symptoms do you have?"
     ],
     [
      "掛號",
      "guàhào",
      "register (hospital)",
      "我要先掛號。 | Wǒ yào xiān guàhào. | I need to register first."
     ],
     [
      "看病",
      "kànbìng",
      "see a doctor",
      "他去醫院看病。 | Tā qù yīyuàn kànbìng. | He went to the hospital to see a doctor."
     ],
     [
      "檢查",
      "jiǎnchá",
      "examine",
      "醫生幫我檢查身體。 | Yīshēng bāng wǒ jiǎnchá shēntǐ. | The doctor examined me."
     ],
     [
      "打針",
      "dǎzhēn",
      "get an injection",
      "我很怕打針。 | Wǒ hěn pà dǎzhēn. | I am afraid of injections."
     ],
     [
      "開刀",
      "kāidāo",
      "have surgery",
      "爺爺下週要開刀。 | Yéye xià zhōu yào kāidāo. | Grandpa will have surgery next week."
     ],
     [
      "住院",
      "zhùyuàn",
      "be hospitalized",
      "他住院三天了。 | Tā zhùyuàn sān tiān le. | He has been in hospital for three days."
     ],
     [
      "急診",
      "jízhěn",
      "emergency",
      "他被送去急診。 | Tā bèi sòng qù jízhěn. | He was sent to the emergency room."
     ],
     [
      "牙齒",
      "yáchǐ",
      "teeth",
      "我的牙齒不舒服。 | Wǒ de yáchǐ bùshūfú. | My teeth feel bad."
     ],
     [
      "牙醫",
      "yáyī",
      "dentist",
      "我下午要看牙醫。 | Wǒ xiàwǔ yào kàn yáyī. | I will see the dentist this afternoon."
     ],
     [
      "流鼻水",
      "liúbíshuǐ",
      "runny nose",
      "我感冒了，一直流鼻水。 | Wǒ gǎnmào le, yìzhí liúbíshuǐ. | I have a cold and my nose keeps running."
     ],
     [
      "拉肚子",
      "lādùzi",
      "diarrhea",
      "他昨天拉肚子。 | Tā zuótiān lādùzi. | He had diarrhea yesterday."
     ],
     [
      "受傷",
      "shòushāng",
      "get hurt",
      "他打球的時候受傷了。 | Tā dǎqiú de shíhòu shòushāng le. | He got hurt while playing ball."
     ],
     [
      "過敏",
      "guòmǐn",
      "allergy",
      "我對花生過敏。 | Wǒ duì huā shēng guòmǐn. | I am allergic to peanuts."
     ],
     [
      "疫苗",
      "yìmiáo",
      "vaccine",
      "我已經打了疫苗。 | Wǒ yǐjīng dǎ le yìmiáo. | I have been vaccinated."
     ],
     [
      "口罩",
      "kǒuzhào",
      "mask",
      "請戴口罩。 | Qǐng dài kǒuzhào. | Please wear a mask."
     ],
     [
      "體溫",
      "tǐwēn",
      "body temperature",
      "你的體溫正常。 | Nǐ de tǐwēn zhèng cháng. | Your temperature is normal."
     ],
     [
      "血壓",
      "xuèyā",
      "blood pressure",
      "爸爸的血壓有點高。 | Bàba de xuèyā yǒudiǎn gāo. | Dad's blood pressure is a bit high."
     ],
     [
      "睡眠",
      "shuìmián",
      "sleep",
      "睡眠對健康很重要。 | Shuìmián duì jiànkāng hěn zhòngyào. | Sleep is important for health."
     ],
     [
      "恢復",
      "huīfù",
      "recover",
      "他恢復得很快。 | Tā huīfù dé hěnkuài. | He is recovering quickly."
     ]
    ]
   },
   {
    "id": "l1-sport",
    "name": "Sports and fitness",
    "desc": "Exercise and games",
    "words": [
     [
      "籃球",
      "lánqiú",
      "basketball",
      "他每週打籃球。 | Tā měi zhōu dǎ lánqiú. | He plays basketball every week."
     ],
     [
      "足球",
      "zúqiú",
      "soccer",
      "足球比賽很精彩。 | Zúqiú bǐsài hěn jīng cǎi. | The soccer match is exciting."
     ],
     [
      "棒球",
      "bàngqiú",
      "baseball",
      "臺灣人很愛棒球。 | Táiwān rén hěn ài bàngqiú. | Taiwanese people love baseball."
     ],
     [
      "羽毛球",
      "yǔmáoqiú",
      "badminton",
      "我們去打羽毛球。 | Wǒmen qù dǎ yǔmáoqiú. | We are going to play badminton."
     ],
     [
      "桌球",
      "zhuōqiú",
      "table tennis",
      "他的桌球打得很好。 | Tā de zhuōqiú dǎ dé hěn hǎo. | He plays table tennis very well."
     ],
     [
      "網球",
      "wǎngqiú",
      "tennis",
      "姊姊喜歡打網球。 | Jiějie xǐhuān dǎ wǎngqiú. | My sister likes playing tennis."
     ],
     [
      "瑜伽",
      "yújiā",
      "yoga",
      "我早上做瑜伽。 | Wǒ zǎoshàng zuò yújiā. | I do yoga in the morning."
     ],
     [
      "健身房",
      "jiànshēnfáng",
      "gym",
      "我下班後去健身房。 | Wǒ xiàbān hòu qù jiànshēnfáng. | I go to the gym after work."
     ],
     [
      "比賽",
      "bǐsài",
      "match, competition",
      "明天有一場比賽。 | Míngtiān yǒu yì chǎng bǐsài. | There is a match tomorrow."
     ],
     [
      "隊",
      "duì",
      "team",
      "我們隊贏了。 | Wǒmen duì yíng le. | Our team won."
     ],
     [
      "贏",
      "yíng",
      "win",
      "我們贏了比賽。 | Wǒmen yíng le bǐsài. | We won the match."
     ],
     [
      "輸",
      "shū",
      "lose",
      "這次我們輸了。 | Zhè cì wǒmen shū le. | We lost this time."
     ],
     [
      "冠軍",
      "guānjūn",
      "champion",
      "他是游泳冠軍。 | Tā shì yóuyǒng guānjūn. | He is the swimming champion."
     ],
     [
      "教練",
      "jiàoliàn",
      "coach",
      "教練教我們跑步。 | Jiàoliàn jiào wǒmen pǎobù. | The coach teaches us to run."
     ],
     [
      "練習",
      "liànxí",
      "practice",
      "我每天練習一小時。 | Wǒ měitiān liànxí yì xiǎoshí. | I practice an hour every day."
     ],
     [
      "熱身",
      "rèshēn",
      "warm up",
      "運動前要先熱身。 | Yùndòng qián yào xiān rèshēn. | Warm up before exercising."
     ],
     [
      "體力",
      "tǐlì",
      "stamina",
      "爬山需要很多體力。 | Páshān xūyào hěnduō tǐlì. | Hiking needs a lot of stamina."
     ],
     [
      "減肥",
      "jiǎnféi",
      "lose weight",
      "她想要減肥。 | Tā xiǎng yào jiǎnféi. | She wants to lose weight."
     ],
     [
      "騎腳踏車",
      "qíjiǎotàchē",
      "bike riding",
      "週末我們去騎腳踏車。 | Zhōumò wǒmen qù qíjiǎotàchē. | We go biking on the weekend."
     ],
     [
      "散步",
      "sànbù",
      "take a walk",
      "飯後我喜歡散步。 | Fàn hòu wǒ xǐhuān sànbù. | I like walking after meals."
     ]
    ]
   },
   {
    "id": "l1-media",
    "name": "News, books and media",
    "desc": "Reading and entertainment",
    "words": [
     [
      "新聞",
      "xīnwén",
      "news",
      "我每天看新聞。 | Wǒ měitiān kàn xīnwén. | I watch the news every day."
     ],
     [
      "報紙",
      "bàozhǐ",
      "newspaper",
      "爺爺每天看報紙。 | Yéye měitiān kàn bàozhǐ. | Grandpa reads the newspaper every day."
     ],
     [
      "雜誌",
      "zázhì",
      "magazine",
      "這本雜誌很有趣。 | Zhè běn zázhì hěn yǒuqù. | This magazine is interesting."
     ],
     [
      "小說",
      "xiǎoshuō",
      "novel",
      "我喜歡看小說。 | Wǒ xǐhuān kàn xiǎoshuō. | I like reading novels."
     ],
     [
      "故事",
      "gùshì",
      "story",
      "媽媽給我講故事。 | Māma gěi wǒ jiǎng gùshì. | Mom tells me stories."
     ],
     [
      "作者",
      "zuòzhě",
      "author",
      "這本書的作者很有名。 | Zhè běn shū de zuòzhě hěn yǒumíng. | The author of this book is famous."
     ],
     [
      "電視劇",
      "diànshìjù",
      "TV drama",
      "她喜歡看韓國電視劇。 | Tā xǐhuān kàn hán guó diànshìjù. | She likes watching Korean TV dramas."
     ],
     [
      "節目",
      "jiémù",
      "program",
      "這個節目很好看。 | Zhègè jiémù hěn hǎokàn. | This program is good."
     ],
     [
      "演員",
      "yǎnyuán",
      "actor",
      "他是一位好演員。 | Tā shì yí wèi hǎo yǎnyuán. | He is a good actor."
     ],
     [
      "歌手",
      "gēshǒu",
      "singer",
      "她是我最喜歡的歌手。 | Tā shì wǒ zuì xǐhuān de gēshǒu. | She is my favorite singer."
     ],
     [
      "演唱會",
      "yǎnchànghuì",
      "concert",
      "我買了演唱會的票。 | Wǒ mǎi le yǎnchànghuì de piào. | I bought tickets for the concert."
     ],
     [
      "廣告",
      "guǎnggào",
      "advertisement",
      "這個廣告很好笑。 | Zhègè guǎnggào hěn hǎo xiào. | This advertisement is funny."
     ],
     [
      "漫畫",
      "mànhuà",
      "comic",
      "弟弟愛看漫畫。 | Dìdi ài kàn mànhuà. | My brother loves reading comics."
     ],
     [
      "劇情",
      "jùqíng",
      "plot",
      "這部電影的劇情很感人。 | Zhè bù diànyǐng de jùqíng hěn gǎn rén. | The plot of this movie is touching."
     ],
     [
      "票房",
      "piàofáng",
      "box office",
      "這部電影票房很好。 | Zhè bù diànyǐng piàofáng hěn hǎo. | This movie did well at the box office."
     ],
     [
      "拍",
      "pāi",
      "shoot, film",
      "他們在這裡拍電影。 | Tāmen zài zhèlǐ pāi diànyǐng. | They are filming a movie here."
     ],
     [
      "主角",
      "zhǔjué",
      "main character",
      "主角是一位老師。 | Zhǔjué shì yí wèi lǎoshī. | The main character is a teacher."
     ],
     [
      "結局",
      "jiéjú",
      "ending",
      "我不喜歡這個結局。 | Wǒ bù xǐhuān zhègè jiéjú. | I do not like this ending."
     ],
     [
      "感動",
      "gǎndòng",
      "touched",
      "我看了很感動。 | Wǒ kàn le hěn gǎndòng. | I was moved when I watched it."
     ],
     [
      "推薦",
      "tuījiàn",
      "recommend",
      "你可以推薦一本書嗎？ | Nǐ kěyǐ tuījiàn yì běn shū ma? | Can you recommend a book?"
     ]
    ]
   },
   {
    "id": "l1-nature",
    "name": "Environment",
    "desc": "Nature and the environment",
    "words": [
     [
      "環境",
      "huánjìng",
      "environment",
      "我們要保護環境。 | Wǒmen yào bǎo hù huánjìng. | We should protect the environment."
     ],
     [
      "空氣",
      "kōngqì",
      "air",
      "山上的空氣很好。 | Shān shàng de kōngqì hěn hǎo. | The air on the mountain is good."
     ],
     [
      "污染",
      "wūrǎn",
      "pollution",
      "河水受到污染。 | Hé shuǐ shòu dào wūrǎn. | The river is polluted."
     ],
     [
      "垃圾桶",
      "lājītǒng",
      "trash can",
      "請丟進垃圾桶。 | Qǐng diū jìn lājītǒng. | Please throw it in the trash can."
     ],
     [
      "回收",
      "huíshōu",
      "recycle",
      "紙可以回收。 | Zhǐ kěyǐ huíshōu. | Paper can be recycled."
     ],
     [
      "節約",
      "jiéyuē",
      "save",
      "我們要節約用水。 | Wǒmen yào jiéyuē yòng shuǐ. | We should save water."
     ],
     [
      "海洋",
      "hǎiyáng",
      "ocean",
      "海洋裡有很多魚。 | Hǎiyáng lǐ yǒu hěnduō yú. | There are many fish in the ocean."
     ],
     [
      "森林",
      "sēnlín",
      "forest",
      "森林裡很涼快。 | Sēnlín lǐ hěn liáng kuài. | It is cool in the forest."
     ],
     [
      "草",
      "cǎo",
      "grass",
      "草地很綠。 | Cǎo dì hěn lǜ. | The grass is green."
     ],
     [
      "石頭",
      "shítóu",
      "stone",
      "河邊有很多石頭。 | Hé biān yǒu hěnduō shítóu. | There are many stones by the river."
     ],
     [
      "沙灘",
      "shātān",
      "beach",
      "我們在沙灘上玩。 | Wǒmen zài shātān shàng wán. | We play on the beach."
     ],
     [
      "湖",
      "hú",
      "lake",
      "日月潭是一個很美的湖。 | Rì yuè tán shì yí gè hěn měi de hú. | Sun Moon Lake is a beautiful lake."
     ],
     [
      "島",
      "dǎo",
      "island",
      "臺灣是一個島。 | Táiwān shì yí gè dǎo. | Taiwan is an island."
     ],
     [
      "地震",
      "dìzhèn",
      "earthquake",
      "昨天有一次地震。 | Zuótiān yǒu yícì dìzhèn. | There was an earthquake yesterday."
     ],
     [
      "洪水",
      "hóngshuǐ",
      "flood",
      "大雨造成洪水。 | Dà yǔ zào chéng hóngshuǐ. | Heavy rain caused a flood."
     ],
     [
      "乾",
      "gān",
      "dry",
      "最近天氣很乾。 | Zuìjìn tiānqì hěn gān. | The weather has been dry lately."
     ],
     [
      "月亮",
      "yuèliàng",
      "moon",
      "今天的月亮很圓。 | Jīntiān de yuèliàng hěn yuán. | The moon is round today."
     ],
     [
      "星星",
      "xīngxīng",
      "star",
      "晚上可以看到很多星星。 | Wǎnshàng kěyǐ kàn dào hěnduō xīngxīng. | You can see many stars at night."
     ],
     [
      "氣溫",
      "qìwēn",
      "temperature",
      "今天氣溫很低。 | Jīntiān qìwēn hěn dī. | The temperature is low today."
     ],
     [
      "氣候",
      "qìhòu",
      "climate",
      "臺灣的氣候很溫暖。 | Táiwān de qìhòu hěn wēn nuǎn. | Taiwan's climate is warm."
     ]
    ]
   },
   {
    "id": "l1-drive",
    "name": "Driving and traffic",
    "desc": "Roads and cars",
    "words": [
     [
      "汽車",
      "qìchē",
      "car",
      "他買了一輛新汽車。 | Tā mǎi le yí liàng xīn qìchē. | He bought a new car."
     ],
     [
      "駕照",
      "jiàzhào",
      "driver's license",
      "你有駕照嗎？ | Nǐ yǒu jiàzhào ma? | Do you have a driver's license?"
     ],
     [
      "停車場",
      "tíngchēchǎng",
      "parking lot",
      "停車場在地下室。 | Tíngchēchǎng zài dì xià shì. | The parking lot is in the basement."
     ],
     [
      "塞車",
      "sāichē",
      "traffic jam",
      "早上常常塞車。 | Zǎoshàng chángcháng sāichē. | There are often traffic jams in the morning."
     ],
     [
      "高速公路",
      "gāosùgōnglù",
      "highway",
      "我們走高速公路。 | Wǒmen zǒu gāosùgōnglù. | We take the highway."
     ],
     [
      "紅綠燈",
      "hónglǜdēng",
      "traffic light",
      "前面有紅綠燈。 | Qiánmiàn yǒu hónglǜdēng. | There is a traffic light ahead."
     ],
     [
      "斑馬線",
      "bānmǎxiàn",
      "crosswalk",
      "請走斑馬線。 | Qǐng zǒu bānmǎxiàn. | Please use the crosswalk."
     ],
     [
      "左轉",
      "zuǒzhuǎn",
      "turn left",
      "前面左轉。 | Qiánmiàn zuǒzhuǎn. | Turn left ahead."
     ],
     [
      "右轉",
      "yòuzhuǎn",
      "turn right",
      "在路口右轉。 | Zài lùkǒu yòuzhuǎn. | Turn right at the intersection."
     ],
     [
      "直走",
      "zhízǒu",
      "go straight",
      "直走五百公尺。 | Zhízǒu wǔ bǎi gōngchǐ. | Go straight for five hundred meters."
     ],
     [
      "油價",
      "yóujià",
      "gas price",
      "油價又漲了。 | Yóujià yòu zhǎng le. | The gas price has gone up again."
     ],
     [
      "撞車",
      "zhuàngchē",
      "car crash",
      "路口發生撞車。 | Lùkǒu fā shēng zhuàngchē. | A crash happened at the intersection."
     ],
     [
      "安全帶",
      "ānquándài",
      "seat belt",
      "請繫好安全帶。 | Qǐng xì hǎo ānquándài. | Please fasten your seat belt."
     ],
     [
      "速度",
      "sùdù",
      "speed",
      "請不要開太快的速度。 | Qǐng búyào kāi tài kuài de sùdù. | Please do not drive too fast."
     ],
     [
      "違規",
      "wéiguī",
      "break the rules",
      "他開車違規了。 | Tā kāichē wéiguī le. | He broke a traffic rule."
     ],
     [
      "罰單",
      "fádān",
      "ticket (fine)",
      "他收到一張罰單。 | Tā shōu dào yì zhāng fádān. | He received a ticket."
     ],
     [
      "繞路",
      "ràolù",
      "detour",
      "前面封路，要繞路。 | Qiánmiàn fēng lù, yào ràolù. | The road ahead is closed; we must detour."
     ],
     [
      "導航",
      "dǎoháng",
      "navigation",
      "我用手機導航。 | Wǒ yòng shǒujī dǎoháng. | I use my phone for navigation."
     ],
     [
      "租車",
      "zūchē",
      "rent a car",
      "我們在花蓮租車。 | Wǒmen zài Huālián zūchē. | We rent a car in Hualien."
     ]
    ]
   },
   {
    "id": "l1-online",
    "name": "Online shopping",
    "desc": "Orders and delivery",
    "words": [
     [
      "網購",
      "wǎnggòu",
      "online shopping",
      "我常常在網路上購物。 | Wǒ chángcháng zài wǎnglù shàng gòu wù. | I often shop online."
     ],
     [
      "訂單",
      "dìngdān",
      "order",
      "你的訂單已經送出。 | Nǐ de dìngdān yǐjīng sòng chū. | Your order has been sent."
     ],
     [
      "下單",
      "xiàdān",
      "place an order",
      "我昨天晚上下單。 | Wǒ zuótiān wǎnshàng xiàdān. | I placed the order last night."
     ],
     [
      "宅配",
      "zháipèi",
      "home delivery",
      "宅配明天會到。 | Zháipèi míngtiān huì dào. | The delivery will arrive tomorrow."
     ],
     [
      "快遞",
      "kuàidì",
      "courier",
      "快遞員按門鈴。 | Kuàidì yuán àn mén líng. | The courier rang the doorbell."
     ],
     [
      "運費",
      "yùnfèi",
      "shipping fee",
      "這個商品免運費。 | Zhègè shāngpǐn miǎn yùnfèi. | This item has free shipping."
     ],
     [
      "商品",
      "shāngpǐn",
      "goods",
      "商品很快就送到了。 | Shāngpǐn hěnkuài jiù sòng dào le. | The goods arrived quickly."
     ],
     [
      "評價",
      "píngjià",
      "review",
      "這家店的評價很好。 | Zhè jiā diàn de píngjià hěn hǎo. | This shop has good reviews."
     ],
     [
      "退貨",
      "tuìhuò",
      "return goods",
      "我想要退貨。 | Wǒ xiǎng yào tuìhuò. | I want to return the item."
     ],
     [
      "換貨",
      "huànhuò",
      "exchange goods",
      "可以換貨嗎？ | Kěyǐ huànhuò ma? | Can I exchange it?"
     ],
     [
      "庫存",
      "kùcún",
      "stock",
      "這個商品沒有庫存了。 | Zhègè shāngpǐn méiyǒu kùcún le. | This item is out of stock."
     ],
     [
      "包裝",
      "bāozhuāng",
      "packaging",
      "包裝很漂亮。 | Bāozhuāng hěn piàoliàng. | The packaging is beautiful."
     ],
     [
      "優惠",
      "yōuhuì",
      "special offer",
      "今天有特別優惠。 | Jīntiān yǒu tèbié yōuhuì. | There is a special offer today."
     ],
     [
      "優惠券",
      "yōuhuìquàn",
      "coupon",
      "我有一張優惠券。 | Wǒ yǒu yì zhāng yōuhuìquàn. | I have a coupon."
     ],
     [
      "特價",
      "tèjià",
      "sale price",
      "這件衣服特價五百元。 | Zhè jiàn yīfú tèjià wǔ bǎi yuán. | This piece is on sale for 500."
     ],
     [
      "客服",
      "kèfú",
      "customer service",
      "請聯絡客服。 | Qǐng liánluò kèfú. | Please contact customer service."
     ],
     [
      "會員",
      "huìyuán",
      "member",
      "你是我們的會員嗎？ | Nǐ shì wǒmen de huìyuán ma? | Are you our member?"
     ],
     [
      "登入",
      "dēngrù",
      "log in",
      "請先登入帳號。 | Qǐng xiān dēngrù zhànghào. | Please log in first."
     ],
     [
      "購物車",
      "gòuwùchē",
      "shopping cart",
      "我把它放進購物車。 | Wǒ bǎ tā fàng jìn gòuwùchē. | I put it in the shopping cart."
     ],
     [
      "付款方式",
      "fùkuǎnfāngshì",
      "payment method",
      "請選擇付款方式。 | Qǐng xuǎnzé fùkuǎnfāngshì. | Please choose a payment method."
     ]
    ]
   },
   {
    "id": "l1-ingredient",
    "name": "Ingredients and kitchen",
    "desc": "Vegetables, meat, and cooking tools",
    "words": [
     [
      "蔬菜",
      "shūcài",
      "vegetables",
      "多吃蔬菜對身體好。 | Duō chī shūcài duì shēntǐ hǎo. | Eating more vegetables is good for you."
     ],
     [
      "高麗菜",
      "gāolìcài",
      "cabbage",
      "高麗菜很便宜。 | Gāolìcài hěn piányi. | Cabbage is cheap."
     ],
     [
      "紅蘿蔔",
      "hóngluóbó",
      "carrot",
      "兔子愛吃紅蘿蔔。 | Tùzi ài chī hóngluóbó. | Rabbits love carrots."
     ],
     [
      "馬鈴薯",
      "mǎlíngshǔ",
      "potato",
      "我喜歡炸馬鈴薯。 | Wǒ xǐhuān zhà mǎlíngshǔ. | I like fried potatoes."
     ],
     [
      "洋蔥",
      "yángcōng",
      "onion",
      "切洋蔥會流眼淚。 | Qiè yángcōng huì liú yǎn lèi. | Cutting onions makes you cry."
     ],
     [
      "大蒜",
      "dàsuàn",
      "garlic",
      "炒菜時放一點大蒜。 | Chǎo cài shí fàng yìdiǎn dàsuàn. | Add some garlic when stir-frying."
     ],
     [
      "辣椒",
      "làjiāo",
      "chili pepper",
      "我不敢吃辣椒。 | Wǒ bù gǎn chī làjiāo. | I dare not eat chili."
     ],
     [
      "豆腐",
      "dòufǔ",
      "tofu",
      "麻婆豆腐很好吃。 | Má pó dòufǔ hěn hǎochī. | Mapo tofu is delicious."
     ],
     [
      "蝦子",
      "xiāzi",
      "shrimp",
      "我對蝦子過敏。 | Wǒ duì xiāzi guòmǐn. | I am allergic to shrimp."
     ],
     [
      "排骨",
      "páigǔ",
      "pork ribs",
      "排骨飯是臺灣名菜。 | Páigǔ fàn shì Táiwān míng cài. | Pork rib rice is a Taiwanese dish."
     ],
     [
      "香腸",
      "xiāngcháng",
      "sausage",
      "夜市的香腸很香。 | Yèshì de xiāngcháng hěn xiāng. | The sausages at the night market smell good."
     ],
     [
      "油",
      "yóu",
      "oil",
      "鍋裡放一點油。 | Guō lǐ fàng yìdiǎn yóu. | Put a little oil in the pan."
     ],
     [
      "醬油",
      "jiàngyóu",
      "soy sauce",
      "請給我一點醬油。 | Qǐng gěi wǒ yìdiǎn jiàngyóu. | Please give me some soy sauce."
     ],
     [
      "鍋子",
      "guōzi",
      "pot",
      "這個鍋子很大。 | Zhègè guōzi hěn dà. | This pot is big."
     ],
     [
      "刀子",
      "dāozi",
      "knife",
      "刀子很利，小心。 | Dāozi hěn lì, xiǎoxīn. | The knife is sharp, be careful."
     ],
     [
      "叉子",
      "chāzi",
      "fork",
      "請給我一支叉子。 | Qǐng gěi wǒ yì zhī chāzi. | Please give me a fork."
     ],
     [
      "湯匙",
      "tāngshi",
      "spoon",
      "喝湯要用湯匙。 | Hē tāng yào yòng tāngshi. | Use a spoon to drink soup."
     ],
     [
      "盤子",
      "pánzi",
      "plate",
      "盤子裡有三個餃子。 | Pánzi lǐ yǒu sān gè jiǎozi. | There are three dumplings on the plate."
     ],
     [
      "烤",
      "kǎo",
      "bake, roast",
      "我想烤一個蛋糕。 | Wǒ xiǎng kǎo yí gè dàngāo. | I want to bake a cake."
     ],
     [
      "煎",
      "jiān",
      "pan-fry",
      "早餐我煎了一個蛋。 | Zǎocān wǒ jiān le yí gè dàn. | I fried an egg for breakfast."
     ]
    ]
   },
   {
    "id": "l1-time2",
    "name": "Time and frequency",
    "desc": "Time words and how often",
    "words": [
     [
      "經常",
      "jīngcháng",
      "often",
      "他經常運動。 | Tā jīngcháng yùndòng. | He exercises often."
     ],
     [
      "有時候",
      "yǒushíhòu",
      "sometimes",
      "我有時候走路上班。 | Wǒ yǒushíhòu zǒulù shàngbān. | Sometimes I walk to work."
     ],
     [
      "偶爾",
      "ǒuěr",
      "occasionally",
      "我偶爾看電影。 | Wǒ ǒuěr kàn diànyǐng. | I occasionally watch movies."
     ],
     [
      "從來不",
      "cóngláibù",
      "never",
      "他從來不遲到。 | Tā cóngláibù chí dào. | He is never late."
     ],
     [
      "總是",
      "zǒngshì",
      "always",
      "她總是很早到。 | Tā zǒngshì hěn zǎo dào. | She is always early."
     ],
     [
      "馬上",
      "mǎshàng",
      "right away",
      "我馬上就到。 | Wǒ mǎshàng jiù dào. | I will be there right away."
     ],
     [
      "立刻",
      "lìkè",
      "immediately",
      "請立刻回家。 | Qǐng lìkè huíjiā. | Please go home immediately."
     ],
     [
      "最近",
      "zuìjìn",
      "recently",
      "我最近很忙。 | Wǒ zuìjìn hěn máng. | I have been busy recently."
     ],
     [
      "剛才",
      "gāngcái",
      "just now",
      "他剛才還在這裡。 | Tā gāngcái hái zài zhèlǐ. | He was still here just now."
     ],
     [
      "一直",
      "yìzhí",
      "continuously",
      "雨一直下。 | Yǔ yìzhí xià. | It keeps raining."
     ],
     [
      "突然",
      "tūrán",
      "suddenly",
      "天氣突然變冷。 | Tiānqì tūrán biàn lěng. | The weather suddenly turned cold."
     ],
     [
      "終於",
      "zhōngyú",
      "finally",
      "我終於考完了。 | Wǒ zhōngyú kǎo wán le. | I finally finished my exams."
     ],
     [
      "先",
      "xiān",
      "first",
      "你先吃，我等一下。 | Nǐ xiān chī, wǒ děng yíxià. | You eat first, I will wait a bit."
     ],
     [
      "後來",
      "hòulái",
      "later",
      "後來我們變成好朋友。 | Hòulái wǒmen biàn chéng hǎopéngyǒu. | Later we became good friends."
     ],
     [
      "當時",
      "dāngshí",
      "at that time",
      "當時我還是學生。 | Dāngshí wǒ háishì xuéshēng. | At that time I was still a student."
     ],
     [
      "從小",
      "cóngxiǎo",
      "since childhood",
      "我從小就喜歡畫畫。 | Wǒ cóngxiǎo jiù xǐhuān huàhuà. | I have loved drawing since I was little."
     ],
     [
      "將來",
      "jiānglái",
      "future",
      "將來我想去國外工作。 | Jiānglái wǒ xiǎng qù guówài gōngzuò. | In the future I want to work abroad."
     ],
     [
      "平常",
      "píngcháng",
      "usually",
      "我平常七點起床。 | Wǒ píngcháng qī diǎn qǐchuáng. | I usually get up at seven."
     ],
     [
      "整天",
      "zhěngtiān",
      "all day",
      "他整天都在家。 | Tā zhěngtiān dōu zài jiā. | He is at home all day."
     ],
     [
      "暑假",
      "shǔjià",
      "summer vacation",
      "暑假我要去旅行。 | Shǔjià wǒ yào qù lǚxíng. | I will travel during summer vacation."
     ]
    ]
   },
   {
    "id": "l1-noun",
    "name": "Abstract nouns",
    "desc": "Ideas and daily-life concepts",
    "words": [
     [
      "機會",
      "jīhuì",
      "chance",
      "這是一個好機會。 | Zhè shì yí gè hǎo jīhuì. | This is a good opportunity."
     ],
     [
      "辦法",
      "bànfǎ",
      "method",
      "我們想一個辦法。 | Wǒmen xiǎng yí gè bànfǎ. | Let's think of a way."
     ],
     [
      "原因",
      "yuányīn",
      "reason",
      "你知道原因嗎？ | Nǐ zhīdào yuányīn ma? | Do you know the reason?"
     ],
     [
      "結果",
      "jiéguǒ",
      "result",
      "考試結果出來了。 | Kǎoshì jiéguǒ chū lái le. | The exam results are out."
     ],
     [
      "習慣",
      "xíguàn",
      "habit",
      "早起是一個好習慣。 | Zǎo qǐ shì yí gè hǎo xíguàn. | Getting up early is a good habit."
     ],
     [
      "經歷",
      "jīnglì",
      "experience",
      "這是一個難忘的經歷。 | Zhè shì yí gè nán wàng de jīnglì. | This is an unforgettable experience."
     ],
     [
      "夢想",
      "mèngxiǎng",
      "dream",
      "他的夢想是當醫生。 | Tā de mèngxiǎng shì dāng yīshēng. | His dream is to become a doctor."
     ],
     [
      "目標",
      "mùbiāo",
      "goal",
      "我的目標是考上大學。 | Wǒ de mùbiāo shì kǎo shàng dàxué. | My goal is to get into university."
     ],
     [
      "計畫",
      "jìhuà",
      "plan",
      "我們有一個旅行計畫。 | Wǒmen yǒu yí gè lǚxíng jìhuà. | We have a travel plan."
     ],
     [
      "自由",
      "zìyóu",
      "freedom",
      "我喜歡自由的生活。 | Wǒ xǐhuān zìyóu de shēnghuó. | I like a free life."
     ],
     [
      "和平",
      "hépíng",
      "peace",
      "大家都希望和平。 | Dàjiā dōu xīwàng hépíng. | Everyone hopes for peace."
     ],
     [
      "生活",
      "shēnghuó",
      "life",
      "臺灣的生活很方便。 | Táiwān de shēnghuó hěn fāngbiàn. | Life in Taiwan is convenient."
     ],
     [
      "性格",
      "xìnggé",
      "personality",
      "他的性格很開朗。 | Tā de xìnggé hěn kāilǎng. | His personality is cheerful."
     ],
     [
      "禮貌",
      "lǐmào",
      "manners",
      "他很有禮貌。 | Tā hěn yǒu lǐmào. | He is very polite."
     ],
     [
      "規定",
      "guīdìng",
      "rule",
      "學校有很多規定。 | Xuéxiào yǒu hěnduō guīdìng. | The school has many rules."
     ],
     [
      "安全",
      "ānquán",
      "safety",
      "開車要注意安全。 | Kāichē yào zhùyì ānquán. | Pay attention to safety when driving."
     ],
     [
      "秘密",
      "mìmì",
      "secret",
      "這是我們的秘密。 | Zhè shì wǒmen de mìmì. | This is our secret."
     ],
     [
      "幸福",
      "xìngfú",
      "happiness",
      "我覺得很幸福。 | Wǒ juéde hěn xìngfú. | I feel very happy."
     ],
     [
      "壓力",
      "yālì",
      "pressure",
      "工作的壓力很大。 | Gōngzuò de yālì hěn dà. | The pressure of work is high."
     ]
    ]
   },
   {
    "id": "l1-verbs2",
    "name": "More verbs",
    "desc": "Actions in daily life",
    "words": [
     [
      "參加",
      "cānjiā",
      "join",
      "我想參加比賽。 | Wǒ xiǎng cānjiā bǐsài. | I want to join the competition."
     ],
     [
      "完成",
      "wánchéng",
      "complete",
      "我已經完成報告。 | Wǒ yǐjīng wánchéng bàogào. | I have completed the report."
     ],
     [
      "發現",
      "fāxiàn",
      "discover",
      "我發現他不在家。 | Wǒ fāxiàn tā bú zài jiā. | I found that he is not home."
     ],
     [
      "注意",
      "zhùyì",
      "pay attention",
      "請注意安全。 | Qǐng zhùyì ānquán. | Please pay attention to safety."
     ],
     [
      "選擇",
      "xuǎnzé",
      "choose",
      "你要選擇哪一個？ | Nǐ yào xuǎnzé nǎ yí gè? | Which one will you choose?"
     ],
     [
      "改變",
      "gǎibiàn",
      "change",
      "他的想法改變了。 | Tā de xiǎng fǎ gǎibiàn le. | His thinking has changed."
     ],
     [
      "討論",
      "tǎolùn",
      "discuss",
      "我們一起討論這個問題。 | Wǒmen yìqǐ tǎolùn zhègè wèntí. | Let's discuss this problem together."
     ],
     [
      "解決",
      "jiějué",
      "solve",
      "問題已經解決了。 | Wèntí yǐjīng jiějué le. | The problem has been solved."
     ],
     [
      "需要",
      "xūyào",
      "need",
      "我需要你的幫忙。 | Wǒ xūyào nǐ de bāngmáng. | I need your help."
     ],
     [
      "讓",
      "ràng",
      "let",
      "請讓我看看。 | Qǐng ràng wǒ kàn kàn. | Please let me have a look."
     ],
     [
      "累積",
      "lèijī",
      "accumulate",
      "我累積了很多經驗。 | Wǒ lèijī le hěnduō jīngyàn. | I accumulated much experience."
     ],
     [
      "陪",
      "péi",
      "accompany",
      "我陪你去醫院。 | Wǒ péi nǐ qù yīyuàn. | I will accompany you to the hospital."
     ],
     [
      "照顧",
      "zhàogù",
      "take care of",
      "我要照顧弟弟。 | Wǒ yào zhàogù dìdi. | I have to take care of my brother."
     ],
     [
      "提醒",
      "tíxǐng",
      "remind",
      "請提醒我明天開會。 | Qǐng tíxǐng wǒ míngtiān kāihuì. | Please remind me about tomorrow's meeting."
     ],
     [
      "接",
      "jiē",
      "pick up, answer",
      "我去機場接你。 | Wǒ qù jīchǎng jiē nǐ. | I will pick you up at the airport."
     ],
     [
      "打算",
      "dǎsuàn",
      "plan to",
      "我打算明年去日本。 | Wǒ dǎsuàn míngnián qù Rìběn. | I plan to go to Japan next year."
     ],
     [
      "適合",
      "shìhé",
      "suit",
      "這份工作很適合你。 | Zhè fèn gōngzuò hěn shìhé nǐ. | This job suits you."
     ]
    ]
   },
   {
    "id": "l1-verbs3",
    "name": "Study and communication",
    "desc": "Verbs for talking and learning",
    "words": [
     [
      "解釋",
      "jiěshì",
      "explain",
      "老師解釋了這個字。 | Lǎoshī jiěshì le zhègè zì. | The teacher explained this word."
     ],
     [
      "翻譯",
      "fānyì",
      "translate",
      "請幫我翻譯這句話。 | Qǐng bāng wǒ fānyì zhè jù huà. | Please translate this sentence for me."
     ],
     [
      "討厭",
      "tǎoyàn",
      "dislike",
      "我討厭下雨天。 | Wǒ tǎoyàn xiàyǔ tiān. | I hate rainy days."
     ],
     [
      "想念",
      "xiǎngniàn",
      "miss",
      "我很想念媽媽。 | Wǒ hěn xiǎngniàn māma. | I miss mom a lot."
     ],
     [
      "記得",
      "jìdé",
      "remember",
      "你記得他的名字嗎？ | Nǐ jìdé tā de míngzì ma? | Do you remember his name?"
     ],
     [
      "了解",
      "liǎojiě",
      "understand",
      "我了解你的意思。 | Wǒ liǎojiě nǐ de yìsi. | I understand what you mean."
     ],
     [
      "反對",
      "fǎnduì",
      "oppose",
      "他反對這個想法。 | Tā fǎnduì zhègè xiǎng fǎ. | He opposes this idea."
     ],
     [
      "相信",
      "xiāngxìn",
      "believe",
      "我相信你說的話。 | Wǒ xiāngxìn nǐ shuō de huà. | I believe what you say."
     ],
     [
      "理解",
      "lǐjiě",
      "comprehend",
      "我不太理解這個問題。 | Wǒ bú tài lǐjiě zhègè wèntí. | I do not quite understand this problem."
     ],
     [
      "聯絡",
      "liánluò",
      "contact",
      "有事請聯絡我。 | Yǒu shì qǐng liánluò wǒ. | Contact me if anything comes up."
     ],
     [
      "通知",
      "tōngzhī",
      "notify",
      "老師通知我們明天放假。 | Lǎoshī tōngzhī wǒmen míngtiān fàng jiǎ. | The teacher notified us of tomorrow's holiday."
     ],
     [
      "回信",
      "huíxìn",
      "reply (letter)",
      "我已經回信了。 | Wǒ yǐjīng huíxìn le. | I have already replied."
     ],
     [
      "寄信",
      "jìxìn",
      "send a letter",
      "我要去寄信。 | Wǒ yào qù jìxìn. | I am going to send a letter."
     ],
     [
      "報名",
      "bàomíng",
      "sign up",
      "我想報名華語班。 | Wǒ xiǎng bàomíng huáyǔ bān. | I want to sign up for a Chinese class."
     ],
     [
      "註冊",
      "zhùcè",
      "register",
      "請先註冊帳號。 | Qǐng xiān zhùcè zhànghào. | Please register an account first."
     ],
     [
      "申請",
      "shēnqǐng",
      "apply",
      "我申請了新的信用卡。 | Wǒ shēnqǐng le xīn de xìnyòngkǎ. | I applied for a new credit card."
     ],
     [
      "參觀",
      "cānguān",
      "visit (a place)",
      "我們去參觀博物館。 | Wǒmen qù cānguān bówùguǎn. | We visited the museum."
     ]
    ]
   },
   {
    "id": "l1-adj2",
    "name": "More adjectives",
    "desc": "Describing people, places and things",
    "words": [
     [
      "舒服",
      "shūfú",
      "comfortable",
      "這張床很舒服。 | Zhè zhāng chuáng hěn shūfú. | This bed is comfortable."
     ],
     [
      "暗",
      "àn",
      "dark",
      "房間裡很暗。 | Fángjiān lǐ hěn àn. | The room is dark."
     ],
     [
      "亮",
      "liàng",
      "bright",
      "這盞燈很亮。 | Zhè zhǎn dēng hěn liàng. | This lamp is bright."
     ],
     [
      "吵",
      "chǎo",
      "noisy",
      "隔壁很吵。 | Gé bì hěn chǎo. | Next door is noisy."
     ],
     [
      "擠",
      "jǐ",
      "crowded",
      "捷運上好擠。 | Jiéyùn shàng hǎo jǐ. | The MRT is so crowded."
     ],
     [
      "空",
      "kōng",
      "empty",
      "今天車子很空。 | Jīntiān chēzi hěn kōng. | The car is empty today."
     ],
     [
      "滿",
      "mǎn",
      "full",
      "杯子已經滿了。 | Bēizi yǐjīng mǎn le. | The cup is already full."
     ],
     [
      "深",
      "shēn",
      "deep",
      "這條河很深。 | Zhè tiáo hé hěn shēn. | This river is deep."
     ],
     [
      "淺",
      "qiǎn",
      "shallow",
      "這裡的水很淺。 | Zhèlǐ de shuǐ hěn qiǎn. | The water here is shallow."
     ],
     [
      "厚",
      "hòu",
      "thick",
      "冬天要穿厚外套。 | Dōngtiān yào chuān hòu wàitào. | Wear a thick coat in winter."
     ],
     [
      "薄",
      "báo",
      "thin",
      "這本書很薄。 | Zhè běn shū hěn báo. | This book is thin."
     ],
     [
      "硬",
      "yìng",
      "hard",
      "這個麵包太硬了。 | Zhègè miànbāo tài yìng le. | This bread is too hard."
     ],
     [
      "軟",
      "ruǎn",
      "soft",
      "這張沙發很軟。 | Zhè zhāng shāfā hěn ruǎn. | This sofa is soft."
     ],
     [
      "尖",
      "jiān",
      "sharp",
      "刀子很尖。 | Dāozi hěn jiān. | The knife is sharp."
     ],
     [
      "圓",
      "yuán",
      "round",
      "月亮是圓的。 | Yuèliàng shì yuán de. | The moon is round."
     ],
     [
      "奇怪",
      "qíguài",
      "strange",
      "他今天有點奇怪。 | Tā jīntiān yǒudiǎn qíguài. | He is a bit strange today."
     ],
     [
      "可憐",
      "kělián",
      "pitiful",
      "那隻小狗好可憐。 | Nà zhī xiǎogǒu hǎo kělián. | That puppy is so pitiful."
     ],
     [
      "勇敢",
      "yǒnggǎn",
      "brave",
      "他是一個勇敢的人。 | Tā shì yí gè yǒnggǎn de rén. | He is a brave person."
     ],
     [
      "溫柔",
      "wēnróu",
      "gentle",
      "她的聲音很溫柔。 | Tā de shēng yīn hěn wēnróu. | Her voice is gentle."
     ]
    ]
   },
   {
    "id": "l1-pattern",
    "name": "Sentence patterns",
    "desc": "Useful patterns and particles",
    "words": [
     [
      "把",
      "bǎ",
      "take (ba-construction)",
      "請把書放在桌上。 | Qǐng bǎ shū fàng zài zhuō shàng. | Please put the book on the table."
     ],
     [
      "被",
      "bèi",
      "by (passive)",
      "我的手機被偷了。 | Wǒ de shǒujī bèi tōu le. | My phone was stolen."
     ],
     [
      "比",
      "bǐ",
      "than",
      "我比他高。 | Wǒ bǐ tā gāo. | I am taller than him."
     ],
     [
      "向",
      "xiàng",
      "toward",
      "請向左轉。 | Qǐng xiàng zuǒzhuǎn. | Please turn left."
     ],
     [
      "從",
      "cóng",
      "from",
      "我從臺北來。 | Wǒ cóng Táiběi lái. | I come from Taipei."
     ],
     [
      "離",
      "lí",
      "away from",
      "我家離學校很近。 | Wǒ jiā lí xuéxiào hěn jìn. | My home is close to school."
     ],
     [
      "連",
      "lián",
      "even",
      "他連飯都忘了吃。 | Tā lián fàn dōu wàng le chī. | He even forgot to eat."
     ],
     [
      "只",
      "zhǐ",
      "only",
      "我只有一個哥哥。 | Wǒ zhǐ yǒu yí gè gēge. | I only have one brother."
     ],
     [
      "才",
      "cái",
      "only then",
      "他十點才起床。 | Tā shí diǎn cái qǐchuáng. | He only got up at ten."
     ],
     [
      "就",
      "jiù",
      "then, right away",
      "我一到家就吃飯。 | Wǒ yí dào jiā jiù chīfàn. | As soon as I get home I eat."
     ],
     [
      "還有",
      "háiyǒu",
      "and also",
      "還有別的問題嗎？ | Háiyǒu biéde wèntí ma? | Are there any other questions?"
     ],
     [
      "一邊",
      "yìbiān",
      "while",
      "他一邊走路一邊聽音樂。 | Tā yìbiān zǒulù yìbiān tīng yīnyuè. | He listens to music while walking."
     ],
     [
      "越來越",
      "yuèláiyuè",
      "more and more",
      "天氣越來越冷。 | Tiānqì yuèláiyuè lěng. | The weather is getting colder and colder."
     ]
    ]
   },
   {
    "id": "l1-party",
    "name": "Celebrations and gifts",
    "desc": "Parties, gifts, and wishes",
    "words": [
     [
      "派對",
      "pàiduì",
      "party",
      "我們開了一個派對。 | Wǒmen kāi le yí gè pàiduì. | We had a party."
     ],
     [
      "祝福",
      "zhùfú",
      "blessing",
      "謝謝你的祝福。 | Xièxienǐ de zhùfú. | Thank you for your blessing."
     ],
     [
      "祝賀",
      "zhùhè",
      "congratulate",
      "我向你祝賀。 | Wǒ xiàng nǐ zhùhè. | I congratulate you."
     ],
     [
      "慶生",
      "qìngshēng",
      "celebrate a birthday",
      "我們一起慶生。 | Wǒmen yìqǐ qìngshēng. | We celebrate the birthday together."
     ],
     [
      "蛋糕",
      "dàngāo",
      "cake",
      "蛋糕上有蠟燭。 | Dàngāo shàng yǒu làzhú. | There are candles on the cake."
     ],
     [
      "卡片",
      "kǎpiàn",
      "card",
      "我寫了一張卡片。 | Wǒ xiě le yì zhāng kǎpiàn. | I wrote a card."
     ],
     [
      "鮮花",
      "xiānhuā",
      "fresh flowers",
      "他送她一束鮮花。 | Tā sòng tā yí shù xiānhuā. | He gave her a bunch of fresh flowers."
     ],
     [
      "氣球",
      "qìqiú",
      "balloon",
      "孩子們喜歡氣球。 | Háizi men xǐhuān qìqiú. | Children like balloons."
     ],
     [
      "乾杯",
      "gānbēi",
      "cheers",
      "大家一起乾杯！ | Dàjiā yìqǐ gānbēi! | Cheers, everyone!"
     ],
     [
      "婚禮",
      "hūnlǐ",
      "wedding",
      "下週我要參加婚禮。 | Xià zhōu wǒ yào cānjiā hūnlǐ. | I will attend a wedding next week."
     ],
     [
      "新娘",
      "xīnniáng",
      "bride",
      "新娘今天很漂亮。 | Xīnniáng jīntiān hěn piàoliàng. | The bride is beautiful today."
     ],
     [
      "新郎",
      "xīnláng",
      "groom",
      "新郎很緊張。 | Xīnláng hěn jǐnzhāng. | The groom is nervous."
     ],
     [
      "禮服",
      "lǐfú",
      "formal dress",
      "她穿著白色禮服。 | Tā chuān zhù báisè lǐfú. | She wore a white gown."
     ],
     [
      "畢業典禮",
      "bìyèdiǎnlǐ",
      "graduation ceremony",
      "畢業典禮在禮堂。 | Bìyèdiǎnlǐ zài lǐ táng. | The graduation ceremony is in the auditorium."
     ],
     [
      "紀念",
      "jìniàn",
      "commemorate",
      "這是紀念日。 | Zhè shì jìniàn rì. | It is an anniversary."
     ],
     [
      "驚喜",
      "jīngxǐ",
      "surprise",
      "這是一個大驚喜。 | Zhè shì yí gè dà jīngxǐ. | This is a big surprise."
     ],
     [
      "邀請函",
      "yāoqǐnghán",
      "invitation",
      "我收到一張邀請函。 | Wǒ shōu dào yì zhāng yāoqǐnghán. | I received an invitation."
     ],
     [
      "拍手",
      "pāishǒu",
      "clap",
      "大家一起拍手。 | Dàjiā yìqǐ pāishǒu. | Everyone claps together."
     ],
     [
      "抽獎",
      "chōujiǎng",
      "prize draw",
      "我抽中了一個獎。 | Wǒ chōu zhōng le yí gè jiǎng. | I won a prize in the draw."
     ]
    ]
   },
   {
    "id": "l1-office",
    "name": "Office and workplace",
    "desc": "Tasks at work",
    "words": [
     [
      "報告",
      "bàogào",
      "report",
      "我在寫報告。 | Wǒ zài xiě bàogào. | I am writing a report."
     ],
     [
      "文件",
      "wénjiàn",
      "document",
      "請把文件傳給我。 | Qǐng bǎ wénjiàn chuán gěi wǒ. | Please send me the document."
     ],
     [
      "影印",
      "yǐngyìn",
      "photocopy",
      "請幫我影印這份資料。 | Qǐng bāng wǒ yǐngyìn zhè fèn zī liào. | Please photocopy this material for me."
     ],
     [
      "列印",
      "lièyìn",
      "print",
      "我要列印三份。 | Wǒ yào lièyìn sān fèn. | I need to print three copies."
     ],
     [
      "簡報",
      "jiǎnbào",
      "presentation",
      "明天我要做簡報。 | Míngtiān wǒ yào zuò jiǎnbào. | I will give a presentation tomorrow."
     ],
     [
      "客戶",
      "kèhù",
      "client",
      "客戶下午會來。 | Kèhù xiàwǔ huì lái. | The client is coming this afternoon."
     ],
     [
      "合約",
      "héyuē",
      "contract",
      "我們簽了一份合約。 | Wǒmen qiān le yí fèn héyuē. | We signed a contract."
     ],
     [
      "簽名",
      "qiānmíng",
      "sign",
      "請在這裡簽名。 | Qǐng zài zhèlǐ qiānmíng. | Please sign here."
     ],
     [
      "安排",
      "ānpái",
      "arrange",
      "我來安排會議。 | Wǒ lái ānpái huìyì. | I will arrange the meeting."
     ],
     [
      "負責",
      "fùzé",
      "be responsible",
      "這件事由我負責。 | Zhè jiàn shì yóu wǒ fùzé. | I am responsible for this matter."
     ],
     [
      "團隊",
      "tuánduì",
      "team",
      "我們的團隊很棒。 | Wǒmen de tuánduì hěn bàng. | Our team is great."
     ],
     [
      "部門",
      "bùmén",
      "department",
      "我在業務部門工作。 | Wǒ zài yè wù bùmén gōngzuò. | I work in the sales department."
     ],
     [
      "主管",
      "zhǔguǎn",
      "supervisor",
      "主管同意了。 | Zhǔguǎn tóngyì le. | The supervisor agreed."
     ],
     [
      "出差",
      "chūchāi",
      "business trip",
      "下週我要出差。 | Xià zhōu wǒ yào chūchāi. | I have a business trip next week."
     ],
     [
      "開會",
      "kāihuì",
      "hold a meeting",
      "我們三點開會。 | Wǒmen sān diǎn kāihuì. | We have a meeting at three."
     ],
     [
      "進度",
      "jìndù",
      "progress",
      "工作進度怎麼樣？ | Gōngzuò jìndù zěnmeyàng? | How is the work progress?"
     ],
     [
      "截止日期",
      "jiézhǐrìqī",
      "deadline",
      "截止日期是星期五。 | Jiézhǐrìqī shì xīngqī wǔ. | The deadline is Friday."
     ],
     [
      "加薪",
      "jiāxīn",
      "raise salary",
      "老闆答應幫我加薪。 | Lǎobǎn dá yīng bāng wǒ jiāxīn. | The boss promised to raise my salary."
     ],
     [
      "升遷",
      "shēngqiān",
      "promotion",
      "他今年升遷了。 | Tā jīnnián shēngqiān le. | He got promoted this year."
     ]
    ]
   },
   {
    "id": "l1-airport",
    "name": "Airport and flights",
    "desc": "Flying abroad",
    "words": [
     [
      "航班",
      "hángbān",
      "flight",
      "你的航班幾點起飛？ | Nǐ de hángbān jǐ diǎn qǐfēi? | What time does your flight take off?"
     ],
     [
      "登機",
      "dēngjī",
      "board",
      "請準備登機。 | Qǐng zhǔnbèi dēngjī. | Please get ready to board."
     ],
     [
      "登機證",
      "dēngjīzhèng",
      "boarding pass",
      "請出示登機證。 | Qǐng chū shì dēngjīzhèng. | Please show your boarding pass."
     ],
     [
      "海關",
      "hǎiguān",
      "customs",
      "我們要過海關。 | Wǒmen yào guò hǎiguān. | We have to go through customs."
     ],
     [
      "入境",
      "rùjìng",
      "enter a country",
      "入境要填表。 | Rùjìng yào tián biǎo. | You need to fill in a form to enter the country."
     ],
     [
      "出境",
      "chūjìng",
      "exit a country",
      "出境前要檢查護照。 | Chūjìng qián yào jiǎnchá hùzhào. | Passports are checked before leaving the country."
     ],
     [
      "託運",
      "tuōyùn",
      "check in luggage",
      "我要託運這個行李。 | Wǒ yào tuōyùn zhègè xínglǐ. | I want to check this luggage."
     ],
     [
      "起飛",
      "qǐfēi",
      "take off",
      "飛機準時起飛。 | Fēijī zhǔn shí qǐfēi. | The plane took off on time."
     ],
     [
      "降落",
      "jiàngluò",
      "land",
      "飛機降落了。 | Fēijī jiàngluò le. | The plane has landed."
     ],
     [
      "延誤",
      "yánwù",
      "delay",
      "航班延誤了兩個小時。 | Hángbān yánwù le liǎng gè xiǎoshí. | The flight was delayed two hours."
     ],
     [
      "轉機",
      "zhuǎnjī",
      "transfer flight",
      "我要在東京轉機。 | Wǒ yào zài dōngjīng zhuǎnjī. | I will transfer in Tokyo."
     ],
     [
      "機票",
      "jīpiào",
      "plane ticket",
      "我已經訂好機票。 | Wǒ yǐjīng dìng hǎo jīpiào. | I have booked the plane ticket."
     ],
     [
      "靠窗",
      "kàochuāng",
      "window seat",
      "我想坐靠窗的位子。 | Wǒ xiǎng zuò kàochuāng de wèizi. | I want a window seat."
     ],
     [
      "走道",
      "zǒudào",
      "aisle",
      "他坐在走道旁邊。 | Tā zuò zài zǒudào pángbiān. | He sits next to the aisle."
     ],
     [
      "時差",
      "shíchà",
      "time difference",
      "臺灣和英國有時差。 | Táiwān hé yīng guó yǒu shíchà. | Taiwan and the UK have a time difference."
     ],
     [
      "換錢",
      "huànqián",
      "exchange money",
      "我要去機場換錢。 | Wǒ yào qù jīchǎng huànqián. | I will exchange money at the airport."
     ],
     [
      "匯率",
      "huìlǜ",
      "exchange rate",
      "今天的匯率很好。 | Jīntiān de huìlǜ hěn hǎo. | Today's exchange rate is good."
     ],
     [
      "免稅店",
      "miǎnshuìdiàn",
      "duty-free shop",
      "我們在免稅店買禮物。 | Wǒmen zài miǎnshuìdiàn mǎi lǐwù. | We buy gifts at the duty-free shop."
     ],
     [
      "出口",
      "chūkǒu",
      "exit",
      "請走這個出口。 | Qǐng zǒu zhègè chūkǒu. | Please take this exit."
     ],
     [
      "入口",
      "rùkǒu",
      "entrance",
      "入口在那邊。 | Rùkǒu zài nà biān. | The entrance is over there."
     ]
    ]
   },
   {
    "id": "l1-feel2",
    "name": "Moods and states",
    "desc": "More feelings",
    "words": [
     [
      "開朗",
      "kāilǎng",
      "cheerful",
      "她的個性很開朗。 | Tā de gè xìng hěn kāilǎng. | Her personality is cheerful."
     ],
     [
      "害羞",
      "hàixiū",
      "shy",
      "他有一點害羞。 | Tā yǒu yìdiǎn hàixiū. | He is a bit shy."
     ],
     [
      "驕傲",
      "jiāoào",
      "proud",
      "我為你感到驕傲。 | Wǒ wèi nǐ gǎn dào jiāoào. | I am proud of you."
     ],
     [
      "失望",
      "shīwàng",
      "disappointed",
      "我對結果很失望。 | Wǒ duì jiéguǒ hěn shīwàng. | I am disappointed with the result."
     ],
     [
      "後悔",
      "hòuhuǐ",
      "regret",
      "我很後悔沒有去。 | Wǒ hěn hòuhuǐ méiyǒu qù. | I regret not going."
     ],
     [
      "感謝",
      "gǎnxiè",
      "thank",
      "非常感謝你的幫忙。 | Fēicháng gǎnxiè nǐ de bāngmáng. | Thank you very much for your help."
     ],
     [
      "羨慕",
      "xiànmù",
      "envy",
      "我很羨慕你。 | Wǒ hěn xiànmù nǐ. | I envy you."
     ],
     [
      "期待",
      "qīdài",
      "look forward to",
      "我很期待週末。 | Wǒ hěn qīdài zhōumò. | I look forward to the weekend."
     ],
     [
      "放鬆",
      "fàngsōng",
      "relax",
      "我想放鬆一下。 | Wǒ xiǎng fàngsōng yíxià. | I want to relax a bit."
     ],
     [
      "輕鬆",
      "qīngsōng",
      "easy, relaxed",
      "這份工作很輕鬆。 | Zhè fèn gōngzuò hěn qīngsōng. | This job is easy."
     ],
     [
      "疲倦",
      "píjuàn",
      "exhausted",
      "他看起來很疲倦。 | Tā kànqǐlái hěn píjuàn. | He looks exhausted."
     ],
     [
      "興奮",
      "xìngfèn",
      "excited",
      "明天要旅行，我好興奮。 | Míngtiān yào lǚxíng, wǒ hǎo xìngfèn. | I am so excited about tomorrow's trip."
     ],
     [
      "孤單",
      "gūdān",
      "lonely",
      "一個人住有點孤單。 | Yí gè rén zhù yǒudiǎn gūdān. | Living alone is a bit lonely."
     ],
     [
      "滿意",
      "mǎnyì",
      "satisfied",
      "我對這裡很滿意。 | Wǒ duì zhèlǐ hěn mǎnyì. | I am satisfied with this place."
     ],
     [
      "自信",
      "zìxìn",
      "confident",
      "她很有自信。 | Tā hěn yǒu zìxìn. | She is very confident."
     ],
     [
      "耐心",
      "nàixīn",
      "patient",
      "老師很有耐心。 | Lǎoshī hěn yǒu nàixīn. | The teacher is very patient."
     ],
     [
      "誠實",
      "chéngshí",
      "honest",
      "誠實是最重要的。 | Chéngshí shì zuì zhòngyào de. | Honesty is the most important."
     ],
     [
      "熱情",
      "rèqíng",
      "warm, enthusiastic",
      "臺灣人很熱情。 | Táiwān rén hěn rèqíng. | Taiwanese people are warm."
     ]
    ]
   },
   {
    "id": "l1-art",
    "name": "Arts and music",
    "desc": "Creative hobbies",
    "words": [
     [
      "樂器",
      "yuèqì",
      "instrument",
      "你會彈什麼樂器？ | Nǐ huì dàn shénme yuèqì? | What instruments can you play?"
     ],
     [
      "鋼琴",
      "gāngqín",
      "piano",
      "她從小學鋼琴。 | Tā cóngxiǎo xué gāngqín. | She has learned piano since childhood."
     ],
     [
      "吉他",
      "jítā",
      "guitar",
      "他彈吉他彈得很好。 | Tā dàn jítā dàn dé hěn hǎo. | He plays the guitar very well."
     ],
     [
      "小提琴",
      "xiǎotíqín",
      "violin",
      "姐姐在拉小提琴。 | Jiě jiě zài lā xiǎotíqín. | My sister is playing the violin."
     ],
     [
      "唱片",
      "chàngpiàn",
      "record",
      "爸爸收集唱片。 | Bàba shōu jí chàngpiàn. | Dad collects records."
     ],
     [
      "旋律",
      "xuánlǜ",
      "melody",
      "這首歌的旋律很好聽。 | Zhè shǒu gē de xuánlǜ hěn hǎo tīng. | The melody of this song is lovely."
     ],
     [
      "歌詞",
      "gēcí",
      "lyrics",
      "我在學這首歌的歌詞。 | Wǒ zài xué zhè shǒu gē de gēcí. | I am learning this song's lyrics."
     ],
     [
      "畫",
      "huà",
      "painting",
      "牆上掛著一幅畫。 | Qiáng shàng guà zhù yì fú huà. | A painting hangs on the wall."
     ],
     [
      "顏料",
      "yánliào",
      "paint",
      "我買了一些顏料。 | Wǒ mǎi le yìxiē yánliào. | I bought some paint."
     ],
     [
      "攝影",
      "shèyǐng",
      "photography",
      "他的興趣是攝影。 | Tā de xìngqù shì shèyǐng. | His hobby is photography."
     ],
     [
      "雕刻",
      "diāokè",
      "carving",
      "這個雕刻很特別。 | Zhègè diāokè hěn tèbié. | This carving is special."
     ],
     [
      "手工",
      "shǒugōng",
      "handmade",
      "這是手工做的。 | Zhè shì shǒugōng zuò de. | This is handmade."
     ],
     [
      "陶藝",
      "táoyì",
      "pottery",
      "週末我去學陶藝。 | Zhōumò wǒ qù xué táoyì. | I take pottery lessons on weekends."
     ],
     [
      "書法",
      "shūfǎ",
      "calligraphy",
      "爺爺會寫書法。 | Yéye huì xiě shūfǎ. | Grandpa can do calligraphy."
     ],
     [
      "詩",
      "shī",
      "poem",
      "我們在學一首詩。 | Wǒmen zài xué yì shǒu shī. | We are learning a poem."
     ],
     [
      "戲劇",
      "xìjù",
      "drama",
      "她喜歡看戲劇。 | Tā xǐhuān kàn xìjù. | She likes watching drama."
     ],
     [
      "展覽",
      "zhǎnlǎn",
      "exhibition",
      "這裡有一個畫展。 | Zhèlǐ yǒu yí gè huà zhǎn. | There is an art exhibition here."
     ],
     [
      "作品",
      "zuòpǐn",
      "work (of art)",
      "這是他的作品。 | Zhè shì tā de zuòpǐn. | This is his work."
     ],
     [
      "創作",
      "chuàngzuò",
      "create",
      "他喜歡創作音樂。 | Tā xǐhuān chuàngzuò yīnyuè. | He likes creating music."
     ],
     [
      "欣賞",
      "xīnshǎng",
      "appreciate",
      "我們去欣賞音樂會。 | Wǒmen qù xīnshǎng yīnyuè huì. | We are going to enjoy a concert."
     ]
    ]
   },
   {
    "id": "l1-community",
    "name": "Community and services",
    "desc": "Society and public life",
    "words": [
     [
      "政府",
      "zhèngfǔ",
      "government",
      "政府有新的規定。 | Zhèngfǔ yǒu xīn de guīdìng. | The government has a new rule."
     ],
     [
      "社會",
      "shèhuì",
      "society",
      "社會一直在改變。 | Shèhuì yìzhí zài gǎibiàn. | Society keeps changing."
     ],
     [
      "公共",
      "gōnggòng",
      "public",
      "請愛護公共場所。 | Qǐng ài hù gōnggòng chǎng suǒ. | Please take care of public places."
     ],
     [
      "志工",
      "zhìgōng",
      "volunteer",
      "週末我去當志工。 | Zhōumò wǒ qù dāng zhìgōng. | I volunteer on weekends."
     ],
     [
      "捐款",
      "juānkuǎn",
      "donate",
      "他捐款給學校。 | Tā juānkuǎn gěi xuéxiào. | He donated money to the school."
     ],
     [
      "投票",
      "tóupiào",
      "vote",
      "明天我們去投票。 | Míngtiān wǒmen qù tóupiào. | We vote tomorrow."
     ],
     [
      "選舉",
      "xuǎnjǔ",
      "election",
      "選舉結果出來了。 | Xuǎnjǔ jiéguǒ chū lái le. | The election results are out."
     ],
     [
      "新鮮事",
      "xīnxiānshì",
      "news, novelty",
      "今天有什麼新鮮事？ | Jīntiān yǒu shénme xīnxiānshì? | Anything new today?"
     ],
     [
      "消防隊",
      "xiāofángduì",
      "fire department",
      "消防隊很快就來了。 | Xiāofángduì hěnkuài jiù lái le. | The fire department came quickly."
     ],
     [
      "救護車",
      "jiùhùchē",
      "ambulance",
      "救護車來了。 | Jiùhùchē lái le. | The ambulance has come."
     ],
     [
      "社福",
      "shèfú",
      "social welfare",
      "政府很重視社福。 | Zhèngfǔ hěn zhòng shì shèfú. | The government values social welfare."
     ],
     [
      "活動",
      "huódòng",
      "activity, event",
      "學校有一個活動。 | Xuéxiào yǒu yí gè huódòng. | The school has an event."
     ],
     [
      "公告",
      "gōnggào",
      "announcement",
      "請看公告欄。 | Qǐng kàn gōnggào lán. | Please look at the notice board."
     ],
     [
      "圖書證",
      "túshūzhèng",
      "library card",
      "我辦了一張圖書證。 | Wǒ bàn le yì zhāng túshūzhèng. | I got a library card."
     ],
     [
      "會場",
      "huìchǎng",
      "venue",
      "會場在三樓。 | Huìchǎng zài sān lóu. | The venue is on the third floor."
     ],
     [
      "座位",
      "zuòwèi",
      "seat",
      "請找你的座位。 | Qǐng zhǎo nǐ de zuòwèi. | Please find your seat."
     ],
     [
      "禁止",
      "jìnzhǐ",
      "forbidden",
      "這裡禁止吸菸。 | Zhèlǐ jìnzhǐ xī yān. | Smoking is forbidden here."
     ],
     [
      "允許",
      "yǔnxǔ",
      "allow",
      "這裡不允許拍照。 | Zhèlǐ bù yǔnxǔ pāizhào. | Photos are not allowed here."
     ],
     [
      "遵守",
      "zūnshǒu",
      "obey",
      "請遵守規定。 | Qǐng zūnshǒu guīdìng. | Please obey the rules."
     ],
     [
      "服務",
      "fúwù",
      "service",
      "這裡的服務很好。 | Zhèlǐ de fúwù hěn hǎo. | The service here is good."
     ]
    ]
   }
  ]
 }
];
