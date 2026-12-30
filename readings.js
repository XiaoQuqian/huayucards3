/* Reading passages (original, written for TOCFL A1-A2 learners).
   Format: paras = list of paragraphs; each paragraph = list of sentences [中文, pinyin, English].
   qs = comprehension questions [中文 question, English, [4 options], index of the right option].
   To add a lesson, copy one block and change the text. */
const READINGS = [
 {
  "id": "r1",
  "title": "我的一天",
  "en": "My day",
  "level": "Lesson 1",
  "paras": [
   [
    [
     "我早上七點起床。",
     "Wǒ zǎoshàng qī diǎn qǐchuáng.",
     "I get up at seven in the morning."
    ],
    [
     "我先刷牙，然後洗臉。",
     "Wǒ xiān shuāyá, ránhòu xǐliǎn.",
     "I brush my teeth first, then wash my face."
    ],
    [
     "我每天都吃早餐。",
     "Wǒ měitiān dōu chī zǎocān.",
     "I eat breakfast every day."
    ]
   ],
   [
    [
     "八點我坐公車去學校。",
     "Bā diǎn wǒ zuò gōngchē qù xuéxiào.",
     "At eight I take the bus to school."
    ],
    [
     "學校不太遠，坐二十分鐘就到了。",
     "Xuéxiào bú tài yuǎn, zuò èrshí fēnzhōng jiù dào le.",
     "School is not too far; it takes twenty minutes by bus."
    ],
    [
     "我的教室在三樓。",
     "Wǒ de jiàoshì zài sān lóu.",
     "My classroom is on the third floor."
    ]
   ],
   [
    [
     "中午我和同學一起在學校吃飯。",
     "Zhōngwǔ wǒ hé tóngxué yìqǐ zài xuéxiào chīfàn.",
     "At noon I eat at school with my classmates."
    ],
    [
     "下午我學華語，也學英文。",
     "Xiàwǔ wǒ xué huáyǔ, yě xué yīngwén.",
     "In the afternoon I study Chinese and also English."
    ],
    [
     "我最喜歡上華語課。",
     "Wǒ zuì xǐhuān shàng huáyǔ kè.",
     "I like Chinese class the most."
    ]
   ],
   [
    [
     "五點我回家，然後看書、做功課。",
     "Wǔ diǎn wǒ huíjiā, ránhòu kànshū, zuò gōngkè.",
     "At five I go home, then read and do homework."
    ],
    [
     "晚上我和家人一起吃飯。",
     "Wǎnshàng wǒ hé jiārén yìqǐ chīfàn.",
     "In the evening I eat with my family."
    ],
    [
     "我十一點睡覺。",
     "Wǒ shíyī diǎn shuìjiào.",
     "I go to sleep at eleven."
    ]
   ]
  ],
  "qs": [
   [
    "他幾點起床？",
    "What time does he get up?",
    [
     "六點",
     "七點",
     "八點",
     "九點"
    ],
    1
   ],
   [
    "他怎麼去學校？",
    "How does he get to school?",
    [
     "走路",
     "坐公車",
     "開車",
     "坐捷運"
    ],
    1
   ],
   [
    "他最喜歡什麼課？",
    "Which class does he like most?",
    [
     "英文課",
     "華語課",
     "書",
     "吃飯"
    ],
    1
   ],
   [
    "他幾點睡覺？",
    "What time does he go to sleep?",
    [
     "九點",
     "十點",
     "十一點",
     "十二點"
    ],
    2
   ]
  ]
 },
 {
  "id": "r2",
  "title": "我的家",
  "en": "My family",
  "level": "Lesson 2",
  "paras": [
   [
    [
     "我家有五個人：爸爸、媽媽、哥哥、妹妹和我。",
     "Wǒ jiā yǒu wǔ gè rén: bàbà, māmā, gēgē, mèimèi hé wǒ.",
     "There are five people in my family: Dad, Mom, older brother, younger sister and me."
    ],
    [
     "我們住在臺北，家不大，可是很舒服。",
     "Wǒmen zhù zài Táiběi, jiā bú dà, kěshì hěn shūfú.",
     "We live in Taipei. Our home is not big, but it is comfortable."
    ]
   ],
   [
    [
     "爸爸是老師，他每天都很忙。",
     "Bàbà shì lǎoshī, tā měitiān dōu hěn máng.",
     "My dad is a teacher and he is busy every day."
    ],
    [
     "媽媽在公司工作，她很會做菜。",
     "Māmā zài gōngsī gōngzuò, tā hěn huì zuòcài.",
     "My mom works at a company and she cooks very well."
    ]
   ],
   [
    [
     "哥哥今年二十歲，他是大學生。",
     "Gēgē jīnnián èrshí suì, tā shì dàxuéshēng.",
     "My brother is twenty this year and is a university student."
    ],
    [
     "他很高，也很喜歡打籃球。",
     "Tā hěn gāo, yě hěn xǐhuān dǎ lánqiú.",
     "He is very tall and likes playing basketball."
    ],
    [
     "妹妹十二歲，她很可愛。",
     "Mèimèi shíèr suì, tā hěn kěài.",
     "My sister is twelve and very cute."
    ]
   ],
   [
    [
     "我們家有一隻小狗，牠叫「毛毛」。",
     "Wǒmen jiā yǒu yì zhī xiǎogǒu, tā jiào “Máomáo”.",
     "We have a little dog called “Maomao”."
    ],
    [
     "每天晚上，我們一起吃飯、一起看電視。",
     "Měitiān wǎnshàng, wǒmen yìqǐ chīfàn, yìqǐ kàndiànshì.",
     "Every evening we eat together and watch TV together."
    ],
    [
     "我愛我的家。",
     "Wǒ ài wǒ de jiā.",
     "I love my family."
    ]
   ]
  ],
  "qs": [
   [
    "他家有幾個人？",
    "How many people are in his family?",
    [
     "三個人",
     "四個人",
     "五個人",
     "六個人"
    ],
    2
   ],
   [
    "誰很會做菜？",
    "Who cooks very well?",
    [
     "爸爸",
     "媽媽",
     "哥哥",
     "妹妹"
    ],
    1
   ],
   [
    "妹妹幾歲？",
    "How old is his sister?",
    [
     "十歲",
     "十一歲",
     "十二歲",
     "二十歲"
    ],
    2
   ],
   [
    "小狗叫什麼名字？",
    "What is the dog called?",
    [
     "毛毛",
     "小白",
     "球球",
     "咪咪"
    ],
    0
   ]
  ]
 },
 {
  "id": "r3",
  "title": "在餐廳",
  "en": "At the restaurant",
  "level": "Lesson 3",
  "paras": [
   [
    [
     "今天是星期六，我和朋友去餐廳吃午飯。",
     "Jīntiān shì xīngqīliù, wǒ hé péngyǒu qù cāntīng chī wǔfàn.",
     "Today is Saturday and my friend and I go to a restaurant for lunch."
    ],
    [
     "餐廳裡人很多，我們等了十分鐘。",
     "Cāntīng lǐ rén hěnduō, wǒmen děng le shífēnzhōng.",
     "The restaurant is crowded, so we wait ten minutes."
    ]
   ],
   [
    [
     "服務生給我們菜單，問：「你們要吃什麼？」",
     "Fúwùshēng gěi wǒmen càidān, wèn: “Nǐmen yào chī shénme?”",
     "The waiter gives us the menu and asks: “What would you like to eat?”"
    ],
    [
     "我說：「我要一碗牛肉麵。」",
     "Wǒ shuō: “Wǒ yào yì wǎn niúròumiàn.”",
     "I say: “I would like a bowl of beef noodles.”"
    ],
    [
     "朋友不吃肉，所以他要炒飯。",
     "Péngyǒu bù chī ròu, suǒyǐ tā yào chǎofàn.",
     "My friend does not eat meat, so he orders fried rice."
    ]
   ],
   [
    [
     "我們也要兩杯茶，一杯熱的，一杯冰的。",
     "Wǒmen yě yào liǎng bēi chá, yì bēi rè de, yì bēi bīng de.",
     "We also order two cups of tea, one hot and one iced."
    ],
    [
     "菜很快就來了，看起來很好吃。",
     "Cài hěnkuài jiù lái le, kànqǐlái hěn hǎochī.",
     "The food comes quickly and looks delicious."
    ]
   ],
   [
    [
     "牛肉麵一百二十元，炒飯一百元，茶一杯三十元。",
     "Niúròumiàn yìbǎi èrshí yuán, chǎofàn yìbǎi yuán, chá yì bēi sānshí yuán.",
     "The beef noodles are 120 dollars, fried rice is 100, and tea is 30 a cup."
    ],
    [
     "朋友說：「今天我請客！」",
     "Péngyǒu shuō: “Jīntiān wǒ qǐng kè!”",
     "My friend says: “It’s my treat today!”"
    ],
    [
     "我說：「謝謝你！」",
     "Wǒ shuō: “Xièxiè nǐ!”",
     "I say: “Thank you!”"
    ]
   ]
  ],
  "qs": [
   [
    "朋友點了什麼？",
    "What did the friend order?",
    [
     "牛肉麵",
     "炒飯",
     "茶",
     "水果"
    ],
    1
   ],
   [
    "他們等了多久？",
    "How long did they wait?",
    [
     "五分鐘",
     "十分鐘",
     "二十分鐘",
     "一個小時"
    ],
    1
   ],
   [
    "牛肉麵多少錢？",
    "How much are the beef noodles?",
    [
     "八十元",
     "一百元",
     "一百二十元",
     "一百五十元"
    ],
    2
   ],
   [
    "誰請客？",
    "Who pays?",
    [
     "我",
     "朋友",
     "服務生",
     "老師"
    ],
    1
   ]
  ]
 },
 {
  "id": "r4",
  "title": "週末去臺北",
  "en": "A weekend trip to Taipei",
  "level": "Lesson 4",
  "paras": [
   [
    [
     "這個週末我要去臺北玩。",
     "Zhè gè zhōumò wǒ yào qù Táiběi wán.",
     "This weekend I am going to Taipei for fun."
    ],
    [
     "我和朋友早上八點在車站見面。",
     "Wǒ hé péngyǒu zǎoshàng bā diǎn zài chēzhàn jiànmiàn.",
     "My friend and I meet at the station at eight in the morning."
    ],
    [
     "我們坐高鐵去，大概要一個半小時。",
     "Wǒmen zuò gāotiě qù, dà gài yào yí gè bàn xiǎoshí.",
     "We go by high-speed rail, which takes about an hour and a half."
    ]
   ],
   [
    [
     "到了臺北，我們先去臺北一〇一。",
     "Dào le Táiběi, wǒmen xiān qù Táiběi yī líng yī.",
     "When we arrive in Taipei, we first go to Taipei 101."
    ],
    [
     "那裡很高，也很漂亮。",
     "Nàlǐ hěn gāo, yě hěn piàoliàng.",
     "It is very tall and very beautiful."
    ],
    [
     "我們在那裡拍了很多照片。",
     "Wǒmen zài nàlǐ pāi le hěnduō zhàopiān.",
     "We take a lot of photos there."
    ]
   ],
   [
    [
     "中午我們在小店吃小籠包，很好吃。",
     "Zhōngwǔ wǒmen zài xiǎodiàn chī xiǎolóngbāo, hěn hǎochī.",
     "At noon we eat soup dumplings at a small shop, and they are delicious."
    ],
    [
     "下午我們去買東西。我想買一個禮物給媽媽。",
     "Xiàwǔ wǒmen qù mǎidōngxī. Wǒ xiǎng mǎi yí gè lǐwù gěi māmā.",
     "In the afternoon we go shopping. I want to buy a gift for my mom."
    ]
   ],
   [
    [
     "晚上我們去夜市吃東西，人真多！",
     "Wǎnshàng wǒmen qù yèshì chīdōngxī, rén zhēn duō!",
     "In the evening we go to the night market to eat. There are so many people!"
    ],
    [
     "晚上八點我們坐高鐵回家。",
     "Wǎnshàng bā diǎn wǒmen zuò gāotiě huíjiā.",
     "At eight in the evening we take the high-speed rail home."
    ],
    [
     "今天我很累，可是很開心。",
     "Jīntiān wǒ hěn lèi, kěshì hěn kāixīn.",
     "I am very tired today, but very happy."
    ]
   ]
  ],
  "qs": [
   [
    "他們怎麼去臺北？",
    "How do they get to Taipei?",
    [
     "坐公車",
     "坐高鐵",
     "走路",
     "開車"
    ],
    1
   ],
   [
    "他們中午吃什麼？",
    "What do they eat at noon?",
    [
     "牛肉麵",
     "炒飯",
     "小籠包",
     "水果"
    ],
    2
   ],
   [
    "他想買禮物給誰？",
    "Who does he want to buy a gift for?",
    [
     "朋友",
     "爸爸",
     "媽媽",
     "老師"
    ],
    2
   ],
   [
    "他今天覺得怎麼樣？",
    "How does he feel today?",
    [
     "很累，可是很開心",
     "很生氣",
     "很難過",
     "不累"
    ],
    0
   ]
  ]
 },
 {
  "id": "r5",
  "title": "今天天氣",
  "en": "The weather",
  "level": "Lesson 5",
  "paras": [
   [
    [
     "今天天氣很好，不冷也不熱。",
     "Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.",
     "The weather is nice today, neither cold nor hot."
    ],
    [
     "天空很藍，太陽很大。",
     "Tiānkōng hěn lán, tàiyáng hěn dà.",
     "The sky is blue and the sun is bright."
    ],
    [
     "我想出去走走。",
     "Wǒ xiǎng chūqù zǒuzǒu.",
     "I want to go out for a walk."
    ]
   ],
   [
    [
     "昨天下雨，所以我沒有出門。",
     "Zuótiān xiàyǔ, suǒyǐ wǒ méiyǒu chūmén.",
     "Yesterday it rained, so I did not go out."
    ],
    [
     "我在家看電視，也喝了很多熱茶。",
     "Wǒ zài jiā kàndiànshì, yě hē le hěnduō rè chá.",
     "I stayed home, watched TV and drank a lot of hot tea."
    ]
   ],
   [
    [
     "聽說明天又會下雨，天氣會變冷。",
     "Tīngshuō míngtiān yòu huì xiàyǔ, tiānqì huì biàn lěng.",
     "I heard it will rain again tomorrow and get cold."
    ],
    [
     "出門的時候，你要帶雨傘，還要穿外套。",
     "Chūmén de shíhòu, nǐ yào dài yǔ sǎn, hái yào chuān wàitào.",
     "When you go out, bring an umbrella and wear a jacket."
    ]
   ],
   [
    [
     "我最喜歡晴天，因為可以去公園。",
     "Wǒ zuì xǐhuān qíng tiān, yīnwèi kěyǐ qù gōngyuán.",
     "I like sunny days the most, because I can go to the park."
    ],
    [
     "你呢？你喜歡什麼天氣？",
     "Nǐ ne? Nǐ xǐhuān shénme tiānqì?",
     "What about you? What kind of weather do you like?"
    ]
   ]
  ],
  "qs": [
   [
    "昨天天氣怎麼樣？",
    "What was the weather like yesterday?",
    [
     "很熱",
     "很冷",
     "下雨",
     "晴天"
    ],
    2
   ],
   [
    "明天他要帶什麼？",
    "What should he bring tomorrow?",
    [
     "雨傘和外套",
     "書",
     "茶",
     "禮物"
    ],
    0
   ],
   [
    "他為什麼喜歡晴天？",
    "Why does he like sunny days?",
    [
     "可以看電視",
     "可以去公園",
     "可以睡覺",
     "可以喝茶"
    ],
    1
   ]
  ]
 },
 {
  "id": "r6",
  "title": "學華語",
  "en": "Learning Chinese",
  "level": "Lesson 6",
  "paras": [
   [
    [
     "我在學華語，已經學了三個月。",
     "Wǒ zài xué huáyǔ, yǐjīng xué le sān gè yuè.",
     "I am learning Chinese and have studied for three months."
    ],
    [
     "華語不太難，可是漢字很難寫。",
     "Huáyǔ bú tài nán, kěshì hànzì hěn nán xiě.",
     "Chinese is not too hard, but characters are hard to write."
    ]
   ],
   [
    [
     "我每天都聽音樂、看書、說華語。",
     "Wǒ měitiān dōu tīng yīnlè, kànshū, shuō huáyǔ.",
     "Every day I listen to music, read, and speak Chinese."
    ],
    [
     "我也有很多華語朋友，他們常常幫我。",
     "Wǒ yě yǒu hěnduō huáyǔ péngyǒu, tāmen chángcháng bāng wǒ.",
     "I also have many Chinese-speaking friends who often help me."
    ]
   ],
   [
    [
     "我最怕聲調，因為一個字有四個聲調。",
     "Wǒ zuì pà shēngdiào, yīnwèi yí gè zì yǒu sì gè shēngdiào.",
     "I am most afraid of tones, because each character has four tones."
    ],
    [
     "「媽」、「麻」、「馬」、「罵」聽起來很像，意思卻不一樣。",
     "“mā”, “má”, “mǎ”, “mà” tīngqǐlái hěn xiàng, yìsi què bù yíyàng.",
     "“mā, má, mǎ, mà” sound alike but mean different things."
    ]
   ],
   [
    [
     "老師說：「多說，多聽，你會越來越好。」",
     "Lǎoshī shuō: “Duō shuō, duō tīng, nǐ huì yuè lái yuè hǎo.”",
     "The teacher says: “Speak more, listen more, and you will get better and better.”"
    ],
    [
     "我很喜歡學華語，我想去臺灣住一年。",
     "Wǒ hěn xǐhuān xué huáyǔ, wǒ xiǎng qù Táiwān zhù yìnián.",
     "I really like learning Chinese and want to live in Taiwan for a year."
    ]
   ]
  ],
  "qs": [
   [
    "他學了多久？",
    "How long has he studied?",
    [
     "一個月",
     "三個月",
     "一年",
     "兩年"
    ],
    1
   ],
   [
    "什麼很難寫？",
    "What is hard to write?",
    [
     "華語",
     "漢字",
     "音樂",
     "書"
    ],
    1
   ],
   [
    "他最怕什麼？",
    "What is he most afraid of?",
    [
     "聲調",
     "老師",
     "朋友",
     "音樂"
    ],
    0
   ],
   [
    "他以後想做什麼？",
    "What does he want to do in the future?",
    [
     "去臺灣住一年",
     "當老師",
     "學英文",
     "去日本"
    ],
    0
   ]
  ]
 },
 {
  "id": "r7",
  "title": "自我介紹",
  "en": "Introducing myself",
  "level": "Lesson 7",
  "paras": [
   [
    [
     "大家好，我叫小美，今年二十二歲。",
     "Dàjiā hǎo, wǒ jiào Xiǎoměi, jīnnián èrshí èr suì.",
     "Hello everyone, my name is Xiaomei and I am twenty-two."
    ],
    [
     "我是學生，我在臺北的大學念書。",
     "Wǒ shì xuéshēng, wǒ zài Táiběi de dàxué niànshū.",
     "I am a student and study at a university in Taipei."
    ]
   ],
   [
    [
     "我是臺灣人，可是我的爸爸是日本人。",
     "Wǒ shì Táiwān rén, kěshì wǒ de bàbà shì Rìběn rén.",
     "I am Taiwanese, but my father is Japanese."
    ],
    [
     "所以我會說華語，也會說一點日文。",
     "Suǒyǐ wǒ huì shuō huáyǔ, yě huì shuō yìdiǎn rìwén.",
     "So I can speak Chinese and a little Japanese."
    ]
   ],
   [
    [
     "我的興趣是看電影和聽音樂。",
     "Wǒ de xìng qù shì kàn diànyǐng hé tīng yīnlè.",
     "My hobbies are watching movies and listening to music."
    ],
    [
     "週末我常常和朋友去看電影。",
     "Zhōumò wǒ chángcháng hé péngyǒu qù kàn diànyǐng.",
     "On weekends I often go to the movies with friends."
    ]
   ],
   [
    [
     "我很高興認識你們。",
     "Wǒ hěn gāoxìng rènshí nǐmen.",
     "I am very happy to meet you all."
    ],
    [
     "請多多指教！",
     "Qǐng duōduō zhǐjiào!",
     "Please take care of me!"
    ]
   ]
  ],
  "qs": [
   [
    "小美今年幾歲？",
    "How old is Xiaomei this year?",
    [
     "十八歲",
     "二十歲",
     "二十二歲",
     "二十五歲"
    ],
    2
   ],
   [
    "她的爸爸是哪國人？",
    "What nationality is her father?",
    [
     "臺灣人",
     "日本人",
     "美國人",
     "韓國人"
    ],
    1
   ],
   [
    "她的興趣是什麼？",
    "What are her hobbies?",
    [
     "看電影和聽音樂",
     "打球",
     "做菜",
     "游泳"
    ],
    0
   ]
  ]
 },
 {
  "id": "r8",
  "title": "在便利商店",
  "en": "At the convenience store",
  "level": "Lesson 8",
  "paras": [
   [
    [
     "我家附近有一家便利商店，二十四小時都開。",
     "Wǒ jiā fùjìn yǒu yì jiā biànlìshāngdiàn, èrshí sì xiǎoshí dōu kāi.",
     "Near my home there is a convenience store that is open twenty-four hours."
    ],
    [
     "我早上常常去那裡買早餐。",
     "Wǒ zǎoshàng chángcháng qù nàlǐ mǎi zǎocān.",
     "I often go there in the morning to buy breakfast."
    ]
   ],
   [
    [
     "今天我買了一個麵包和一杯牛奶。",
     "Jīntiān wǒ mǎi le yí gè miànbāo hé yì bēi niúnǎi.",
     "Today I bought a piece of bread and a cup of milk."
    ],
    [
     "麵包三十五元，牛奶四十五元，一共八十元。",
     "Miànbāo sānshí wǔ yuán, niúnǎi sìshí wǔ yuán, yígòng bā shí yuán.",
     "The bread is 35, the milk is 45, so 80 dollars in total."
    ]
   ],
   [
    [
     "店員問：「你要袋子嗎？」",
     "Diànyuán wèn: “Nǐ yào dàizi ma?”",
     "The clerk asks: “Do you want a bag?”"
    ],
    [
     "我說：「不用，謝謝。我有自己的袋子。」",
     "Wǒ shuō: “Búyòng, xièxiè. Wǒ yǒu zìjǐ de dàizi.”",
     "I say: “No need, thank you. I have my own bag.”"
    ]
   ],
   [
    [
     "我用手機付錢，很方便。",
     "Wǒ yòng shǒujī fùqián, hěn fāngbiàn.",
     "I pay with my phone, which is very convenient."
    ],
    [
     "店員說：「謝謝光臨，再見！」",
     "Diànyuán shuō: “Xièxiè guāng lín, zàijiàn!”",
     "The clerk says: “Thank you for coming, goodbye!”"
    ]
   ]
  ],
  "qs": [
   [
    "他買了什麼？",
    "What did he buy?",
    [
     "麵包和牛奶",
     "飯和茶",
     "水果",
     "書"
    ],
    0
   ],
   [
    "一共多少錢？",
    "How much in total?",
    [
     "三十五元",
     "四十五元",
     "八十元",
     "一百元"
    ],
    2
   ],
   [
    "他怎麼付錢？",
    "How does he pay?",
    [
     "用手機",
     "用信用卡",
     "不付錢",
     "朋友付"
    ],
    0
   ]
  ]
 },
 {
  "id": "r9",
  "title": "我的朋友",
  "en": "My friend",
  "level": "Lesson 9",
  "paras": [
   [
    [
     "我有一個好朋友，他叫大明。",
     "Wǒ yǒu yí gè hǎopéngyǒu, tā jiào Dàmíng.",
     "I have a good friend called Daming."
    ],
    [
     "我們是在大學認識的，已經認識三年了。",
     "Wǒmen shì zài dàxué rènshí de, yǐjīng rènshí sān nián le.",
     "We met at university and have known each other for three years."
    ]
   ],
   [
    [
     "大明很高，頭髮很短，戴眼鏡。",
     "Dàmíng hěn gāo, tóufà hěn duǎn, dài yǎnjìng.",
     "Daming is tall, has short hair and wears glasses."
    ],
    [
     "他很聰明，也很愛笑。",
     "Tā hěn cōngmíng, yě hěn ài xiào.",
     "He is smart and loves to laugh."
    ]
   ],
   [
    [
     "他喜歡運動，每個星期打兩次籃球。",
     "Tā xǐhuān yùndòng, měigè xīngqī dǎ liǎng cì lánqiú.",
     "He likes sports and plays basketball twice a week."
    ],
    [
     "有時候我也跟他一起去。",
     "Yǒushíhòu wǒ yě gēn tā yìqǐ qù.",
     "Sometimes I go with him."
    ]
   ],
   [
    [
     "大明對我很好。我不開心的時候，他會陪我聊天。",
     "Dàmíng duì wǒ hěn hǎo. Wǒ bù kāixīn de shíhòu, tā huì péi wǒ liáotiān.",
     "Daming is good to me. When I am unhappy he chats with me."
    ],
    [
     "我覺得有這樣的朋友真好。",
     "Wǒ juéde yǒu zhè yàng de péngyǒu zhēn hǎo.",
     "I think it is wonderful to have a friend like this."
    ]
   ]
  ],
  "qs": [
   [
    "他們認識多久了？",
    "How long have they known each other?",
    [
     "一年",
     "兩年",
     "三年",
     "四年"
    ],
    2
   ],
   [
    "大明喜歡做什麼？",
    "What does Daming like to do?",
    [
     "看書",
     "運動",
     "睡覺",
     "做菜"
    ],
    1
   ],
   [
    "大明怎麼樣？",
    "What is Daming like?",
    [
     "很矮",
     "很高",
     "很胖",
     "不愛笑"
    ],
    1
   ]
  ]
 },
 {
  "id": "r10",
  "title": "生日派對",
  "en": "Birthday party",
  "level": "Lesson 10",
  "paras": [
   [
    [
     "下個星期六是我的生日。",
     "Xià gè xīngqīliù shì wǒ de shēngrì.",
     "Next Saturday is my birthday."
    ],
    [
     "我想在家開一個小派對。",
     "Wǒ xiǎng zài jiā kāi yí gè xiǎo pàiduì.",
     "I want to have a small party at home."
    ]
   ],
   [
    [
     "我請了八個朋友來，他們都說會來。",
     "Wǒ qǐng le bā gè péngyǒu lái, tāmen dōu shuō huì lái.",
     "I invited eight friends and they all said they will come."
    ],
    [
     "媽媽幫我做了一個很大的蛋糕。",
     "Māmā bāng wǒ zuò le yí gè hěn dà de dàngāo.",
     "Mom is making me a very big cake."
    ]
   ],
   [
    [
     "下午三點朋友們到了，大家一起唱生日快樂歌。",
     "Xiàwǔ sān diǎn péngyǒumen dào le, dàjiā yìqǐ chàng shēngrìkuàilè gē.",
     "At three in the afternoon the friends arrive and everyone sings the happy birthday song."
    ],
    [
     "我許了一個願，然後吹蠟燭。",
     "Wǒ xǔ le yí gè yuàn, ránhòu chuī làzhú.",
     "I make a wish and then blow out the candles."
    ]
   ],
   [
    [
     "朋友們送我很多禮物，有書、有花，還有一個杯子。",
     "Péngyǒumen sòng wǒ hěnduō lǐwù, yǒu shū, yǒu huā, hái yǒu yí gè bēizi.",
     "My friends give me many gifts: a book, flowers and a cup."
    ],
    [
     "我們吃蛋糕、玩遊戲，玩得很開心。",
     "Wǒmen chī dàngāo, wán yóuxì, wándé hěn kāixīn.",
     "We eat cake and play games and have a great time."
    ]
   ]
  ],
  "qs": [
   [
    "派對在哪裡？",
    "Where is the party?",
    [
     "在餐廳",
     "在家",
     "在學校",
     "在公園"
    ],
    1
   ],
   [
    "誰做蛋糕？",
    "Who makes the cake?",
    [
     "媽媽",
     "朋友",
     "爸爸",
     "他自己"
    ],
    0
   ],
   [
    "他沒有收到什麼禮物？",
    "Which gift did he NOT get?",
    [
     "書",
     "花",
     "杯子",
     "手機"
    ],
    3
   ]
  ]
 },
 {
  "id": "r11",
  "title": "在夜市",
  "en": "At the night market",
  "level": "Lesson 11",
  "paras": [
   [
    [
     "臺灣的夜市很有名，晚上人特別多。",
     "Táiwān de yèshì hěn yǒu míng, wǎnshàng rén tè bié duō.",
     "Night markets in Taiwan are famous and very crowded in the evening."
    ],
    [
     "昨天我和朋友去了士林夜市。",
     "Zuótiān wǒ hé péngyǒu qù le Shìlín yèshì.",
     "Yesterday my friend and I went to Shilin Night Market."
    ]
   ],
   [
    [
     "那裡有很多好吃的東西：臭豆腐、雞排、珍珠奶茶。",
     "Nàlǐ yǒu hěnduō hǎochī de dōngxī: chòudòufǔ, jīpái, zhēnzhūnǎichá.",
     "There is a lot of tasty food: stinky tofu, fried chicken cutlet, bubble tea."
    ],
    [
     "我第一次吃臭豆腐，聞起來很臭，可是吃起來很好吃。",
     "Wǒ dìyī cì chī chòudòufǔ, wénqǐlái hěn chòu, kěshì chīqǐlái hěn hǎochī.",
     "It was my first time eating stinky tofu: it smells bad but tastes great."
    ]
   ],
   [
    [
     "我也買了一件T恤，老闆說三百元，我說太貴了。",
     "Wǒ yě mǎi le yí jiàn T xù, lǎobǎn shuō sānbǎi yuán, wǒ shuō tàiguì le.",
     "I also bought a T-shirt. The owner said 300, and I said it was too expensive."
    ],
    [
     "最後兩百五十元賣給我。",
     "Zuì hòu liǎngbǎi wǔshí yuán mài gěi wǒ.",
     "In the end he sold it to me for 250."
    ]
   ],
   [
    [
     "我們玩了套圈圈，可是什麼也沒有套到。",
     "Wǒmen wán le tào quān quān, kěshì shénme yě méiyǒu tào dào.",
     "We played the ring toss but did not win anything."
    ],
    [
     "十點我們才回家，雖然很累，卻很開心。",
     "Shí diǎn wǒmen cái huíjiā, suīrán hěn lèi, què hěn kāixīn.",
     "We only went home at ten; although tired, we were happy."
    ]
   ]
  ],
  "qs": [
   [
    "他們去哪個夜市？",
    "Which night market did they go to?",
    [
     "士林夜市",
     "六合夜市",
     "饒河夜市",
     "花園夜市"
    ],
    0
   ],
   [
    "臭豆腐怎麼樣？",
    "How was the stinky tofu?",
    [
     "聞起來臭，吃起來好吃",
     "很難吃",
     "很甜",
     "很冷"
    ],
    0
   ],
   [
    "他的T恤多少錢？",
    "How much was his T-shirt?",
    [
     "兩百元",
     "兩百五十元",
     "三百元",
     "三百五十元"
    ],
    1
   ]
  ]
 },
 {
  "id": "r12",
  "title": "搭捷運",
  "en": "Taking the MRT",
  "level": "Lesson 12",
  "paras": [
   [
    [
     "臺北的捷運很方便，我每天都坐捷運上班。",
     "Táiběi de jiéyùn hěn fāngbiàn, wǒ měitiān dōu zuò jiéyùn shàngbān.",
     "Taipei’s MRT is very convenient; I take it to work every day."
    ],
    [
     "我家在淡水，公司在市政府。",
     "Wǒ jiā zài Dànshuǐ, gōngsī zài shì zhèng fǔ.",
     "My home is in Tamsui and my company is in City Hall."
    ]
   ],
   [
    [
     "我先走路五分鐘到捷運站。",
     "Wǒ xiān zǒulù wǔ fēnzhōng dào jiéyùn zhàn.",
     "I first walk five minutes to the MRT station."
    ],
    [
     "我用悠遊卡進站，不用買票。",
     "Wǒ yòng yōuyóukǎ jìnzhàn, búyòng mǎi piào.",
     "I use my EasyCard to enter, so no need to buy a ticket."
    ]
   ],
   [
    [
     "早上人很多，常常沒有位子坐。",
     "Zǎoshàng rén hěnduō, chángcháng méiyǒu wèizi zuò.",
     "In the morning there are many people and often no seat."
    ],
    [
     "捷運上不可以吃東西，也不可以大聲說話。",
     "Jiéyùn shàng bùkěyǐ chīdōngxī, yě bùkěyǐ dà shēng shuō huà.",
     "You may not eat on the MRT, and you may not talk loudly."
    ]
   ],
   [
    [
     "坐四十分鐘以後，我在市政府站下車。",
     "Zuò sìshí fēnzhōng yǐhòu, wǒ zài shì zhèng fǔ zhàn xiàchē.",
     "After forty minutes I get off at City Hall station."
    ],
    [
     "再走十分鐘就到公司了。",
     "Zài zǒu shífēnzhōng jiù dào gōngsī le.",
     "Another ten minutes on foot and I am at the company."
    ]
   ]
  ],
  "qs": [
   [
    "他住在哪裡？",
    "Where does he live?",
    [
     "淡水",
     "市政府",
     "臺中",
     "高雄"
    ],
    0
   ],
   [
    "他用什麼進站？",
    "What does he use to enter the station?",
    [
     "悠遊卡",
     "手機",
     "紙票",
     "錢"
    ],
    0
   ],
   [
    "在捷運上不可以做什麼？",
    "What is not allowed on the MRT?",
    [
     "看書",
     "吃東西",
     "聽音樂",
     "站著"
    ],
    1
   ],
   [
    "他坐捷運坐多久？",
    "How long is his ride?",
    [
     "十分鐘",
     "二十分鐘",
     "四十分鐘",
     "一個小時"
    ],
    2
   ]
  ]
 },
 {
  "id": "r13",
  "title": "我生病了",
  "en": "I am sick",
  "level": "Lesson 13",
  "paras": [
   [
    [
     "昨天晚上我開始頭痛，還一直咳嗽。",
     "Zuótiān wǎnshàng wǒ kāishǐ tóutòng, hái yìzhí késòu.",
     "Last night I started to have a headache and kept coughing."
    ],
    [
     "今天早上我發燒了，覺得很不舒服。",
     "Jīntiān zǎoshàng wǒ fāshāo le, juéde hěn bùshūfú.",
     "This morning I had a fever and felt very unwell."
    ]
   ],
   [
    [
     "媽媽說：「你要去看醫生。」",
     "Māmā shuō: “Nǐ yào qù kànyīshēng.”",
     "Mom says: “You need to see a doctor.”"
    ],
    [
     "我們去了附近的診所，等了半個小時。",
     "Wǒmen qù le fùjìn de zhěnsuǒ, děng le bàngè xiǎoshí.",
     "We went to a nearby clinic and waited half an hour."
    ]
   ],
   [
    [
     "醫生說我感冒了，不太嚴重。",
     "Yīshēng shuō wǒ gǎnmào le, bú tài yán zhòng.",
     "The doctor says I have a cold, nothing too serious."
    ],
    [
     "他給我三天的藥，還說要多喝水、多休息。",
     "Tā gěi wǒ sān tiān de yào, hái shuō yào duō hēshuǐ, duō xiūxī.",
     "He gives me three days of medicine and says to drink more water and rest more."
    ]
   ],
   [
    [
     "回家以後我吃了藥，睡了一個下午。",
     "Huíjiā yǐhòu wǒ chī le yào, shuì le yí gè xiàwǔ.",
     "After getting home I took the medicine and slept all afternoon."
    ],
    [
     "我希望明天可以去上學。",
     "Wǒ xīwàng míngtiān kěyǐ qù shàng xué.",
     "I hope I can go to school tomorrow."
    ]
   ]
  ],
  "qs": [
   [
    "他哪裡不舒服？",
    "What was wrong with him?",
    [
     "頭痛、咳嗽、發燒",
     "肚子痛",
     "腳痛",
     "沒有不舒服"
    ],
    0
   ],
   [
    "他們等了多久？",
    "How long did they wait?",
    [
     "十分鐘",
     "半個小時",
     "一個小時",
     "兩個小時"
    ],
    1
   ],
   [
    "醫生說什麼？",
    "What did the doctor say?",
    [
     "多喝水、多休息",
     "不用吃藥",
     "要開刀",
     "要去學校"
    ],
    0
   ]
  ]
 },
 {
  "id": "r14",
  "title": "我的房間",
  "en": "My room",
  "level": "Lesson 14",
  "paras": [
   [
    [
     "我的房間不大，可是我很喜歡。",
     "Wǒ de fángjiān bú dà, kěshì wǒ hěn xǐhuān.",
     "My room is not big, but I like it a lot."
    ],
    [
     "房間裡有一張床、一張桌子和一個書櫃。",
     "Fángjiān lǐ yǒu yì zhāng chuáng, yì zhāng zhuōzi hé yí gè shūguì.",
     "In the room there is a bed, a desk and a bookshelf."
    ]
   ],
   [
    [
     "床在窗戶旁邊，早上陽光會照進來。",
     "Chuáng zài chuānghù pángbiān, zǎoshàng yángguāng huì zhào jìnlái.",
     "The bed is next to the window, and sunlight comes in in the morning."
    ],
    [
     "桌子上有一台電腦，還有一盞燈。",
     "Zhuōzi shàng yǒu yì tái diànnǎo, hái yǒu yì zhǎn dēng.",
     "On the desk there is a computer and a lamp."
    ]
   ],
   [
    [
     "書櫃裡有很多書，有中文書，也有英文書。",
     "Shūguì lǐ yǒu hěnduō shū, yǒu zhōngwén shū, yě yǒu yīngwén shū.",
     "The bookshelf has many books, both Chinese and English."
    ],
    [
     "牆上掛著一張臺灣的地圖。",
     "Qiáng shàng guà zhù yì zhāng Táiwān de dìtú.",
     "On the wall hangs a map of Taiwan."
    ]
   ],
   [
    [
     "我每天晚上都在房間看書、聽音樂。",
     "Wǒ měitiān wǎnshàng dōu zài fángjiān kànshū, tīng yīnlè.",
     "Every evening I read and listen to music in my room."
    ],
    [
     "這是我最放鬆的地方。",
     "Zhè shì wǒ zuì fàng sōng de dìfāng.",
     "It is the place where I relax the most."
    ]
   ]
  ],
  "qs": [
   [
    "床在哪裡？",
    "Where is the bed?",
    [
     "在門旁邊",
     "在窗戶旁邊",
     "在桌子下面",
     "在外面"
    ],
    1
   ],
   [
    "桌子上有什麼？",
    "What is on the desk?",
    [
     "電腦和燈",
     "書和茶",
     "貓",
     "花"
    ],
    0
   ],
   [
    "牆上掛著什麼？",
    "What hangs on the wall?",
    [
     "照片",
     "時鐘",
     "臺灣的地圖",
     "畫"
    ],
    2
   ]
  ]
 },
 {
  "id": "r15",
  "title": "週末的興趣",
  "en": "Weekend hobbies",
  "level": "Lesson 15",
  "paras": [
   [
    [
     "週末我不用上班，可以做自己喜歡的事。",
     "Zhōumò wǒ búyòng shàngbān, kěyǐ zuò zìjǐ xǐhuān de shì.",
     "On weekends I do not have to work, so I can do what I like."
    ],
    [
     "星期六早上我常常去公園跑步。",
     "Xīngqīliù zǎoshàng wǒ chángcháng qù gōngyuán pǎobù.",
     "On Saturday mornings I often go jogging in the park."
    ]
   ],
   [
    [
     "跑完步以後，我會去市場買菜。",
     "Pǎo wán bù yǐhòu, wǒ huì qù shìchǎng mǎicài.",
     "After jogging I go to the market to buy vegetables."
    ],
    [
     "下午我在家做飯，有時候也做蛋糕。",
     "Xiàwǔ wǒ zài jiā zuòfàn, yǒushíhòu yě zuò dàngāo.",
     "In the afternoon I cook at home, and sometimes bake a cake."
    ]
   ],
   [
    [
     "星期天我喜歡睡晚一點。",
     "Xīngqītiān wǒ xǐhuān shuì wǎn yìdiǎn.",
     "On Sundays I like to sleep in."
    ],
    [
     "起床以後，我跟朋友視訊聊天。",
     "Qǐchuáng yǐhòu, wǒ gēn péngyǒu shìxùn liáotiān.",
     "After getting up I video chat with friends."
    ]
   ],
   [
    [
     "晚上我會看一部電影，然後準備下個星期的工作。",
     "Wǎnshàng wǒ huì kàn yí bù diànyǐng, ránhòu zhǔnbèi xià gè xīngqī de gōngzuò.",
     "In the evening I watch a movie and prepare for next week’s work."
    ],
    [
     "我覺得週末過得很充實。",
     "Wǒ juéde zhōumò guò dé hěn chōng shí.",
     "I feel my weekends are very fulfilling."
    ]
   ]
  ],
  "qs": [
   [
    "星期六早上他做什麼？",
    "What does he do on Saturday morning?",
    [
     "睡覺",
     "跑步",
     "看電影",
     "做蛋糕"
    ],
    1
   ],
   [
    "他在哪裡買菜？",
    "Where does he buy vegetables?",
    [
     "市場",
     "公園",
     "學校",
     "公司"
    ],
    0
   ],
   [
    "星期天他喜歡怎麼樣？",
    "How does he like Sundays?",
    [
     "早起",
     "睡晚一點",
     "去上班",
     "去跑步"
    ],
    1
   ]
  ]
 },
 {
  "id": "r16",
  "title": "打電話",
  "en": "Making a phone call",
  "level": "Lesson 16",
  "paras": [
   [
    [
     "今天我想約朋友明天去看電影，所以打電話給他。",
     "Jīntiān wǒ xiǎng yuē péngyǒu míngtiān qù kàn diànyǐng, suǒyǐ dǎdiànhuà gěi tā.",
     "Today I want to invite my friend to a movie tomorrow, so I call him."
    ],
    [
     "電話響了三聲，他才接。",
     "Diànhuà xiǎng le sān shēng, tā cái jiē.",
     "The phone rings three times before he picks up."
    ]
   ],
   [
    [
     "我說：「喂，是小王嗎？」",
     "Wǒ shuō: “Wèi, shì Xiǎowáng ma?”",
     "I say: “Hello, is that Xiao Wang?”"
    ],
    [
     "他說：「對，我是。你是哪位？」",
     "Tā shuō: “Duì, wǒ shì. Nǐ shì nǎ wèi?”",
     "He says: “Yes, speaking. Who is this?”"
    ],
    [
     "我說：「我是小李，你明天有空嗎？」",
     "Wǒ shuō: “Wǒ shì Xiǎolǐ, nǐ míngtiān yǒukòng ma?”",
     "I say: “It’s Xiao Li. Are you free tomorrow?”"
    ]
   ],
   [
    [
     "他說：「明天下午我要上課，晚上有空。」",
     "Tā shuō: “Míngtiān xiàwǔ wǒ yào shàngkè, wǎnshàng yǒukòng.”",
     "He says: “Tomorrow afternoon I have class, but I am free in the evening.”"
    ],
    [
     "我們就約晚上七點在電影院門口見面。",
     "Wǒmen jiù yuē wǎnshàng qī diǎn zài diànyǐngyuàn mén kǒu jiànmiàn.",
     "So we agree to meet at seven in the evening in front of the cinema."
    ]
   ],
   [
    [
     "掛電話以前，他說：「別忘了帶票！」",
     "Guàdiànhuà yǐqián, tā shuō: “Bié wàng le dài piào!”",
     "Before hanging up he says: “Don’t forget to bring the tickets!”"
    ],
    [
     "我說：「好，明天見！」",
     "Wǒ shuō: “Hǎo, míngtiān jiàn!”",
     "I say: “OK, see you tomorrow!”"
    ]
   ]
  ],
  "qs": [
   [
    "他為什麼打電話？",
    "Why does he call?",
    [
     "約朋友看電影",
     "問功課",
     "買東西",
     "請假"
    ],
    0
   ],
   [
    "朋友什麼時候有空？",
    "When is the friend free?",
    [
     "明天早上",
     "明天下午",
     "明天晚上",
     "今天晚上"
    ],
    2
   ],
   [
    "他們在哪裡見面？",
    "Where do they meet?",
    [
     "學校",
     "電影院門口",
     "餐廳",
     "捷運站"
    ],
    1
   ]
  ]
 },
 {
  "id": "r17",
  "title": "買衣服",
  "en": "Buying clothes",
  "level": "Lesson 17",
  "paras": [
   [
    [
     "天氣變冷了，我需要一件新外套。",
     "Tiānqì biàn lěng le, wǒ xūyào yí jiàn xīn wàitào.",
     "It is getting cold and I need a new jacket."
    ],
    [
     "週末我和姊姊去百貨公司買衣服。",
     "Zhōumò wǒ hé zǐzǐ qù bǎihuògōngsī mǎi yīfú.",
     "On the weekend my older sister and I go to the department store to buy clothes."
    ]
   ],
   [
    [
     "我看到一件黑色的外套，很好看。",
     "Wǒ kàn dào yí jiàn hēisè de wàitào, hěn hǎokàn.",
     "I see a black jacket that looks great."
    ],
    [
     "店員說：「你可以試穿一下。」",
     "Diànyuán shuō: “Nǐ kěyǐ shìchuān yíxià.”",
     "The clerk says: “You can try it on.”"
    ]
   ],
   [
    [
     "可是這件太大了，我穿M號比較合適。",
     "Kěshì zhè jiàn tài dà le, wǒ chuān M hào bǐjiào héshì.",
     "But this one is too big; size M would fit me better."
    ],
    [
     "店員拿了一件小一點的給我，剛剛好。",
     "Diànyuán ná le yí jiàn xiǎo yìdiǎn de gěi wǒ, gānggānghǎo.",
     "The clerk brings a smaller one for me, and it fits just right."
    ]
   ],
   [
    [
     "外套一千二百元，我覺得有一點貴。",
     "Wàitào yìqiān èrbǎi yuán, wǒ juéde yǒu yìdiǎn guì.",
     "The jacket is 1,200 dollars, which I find a bit expensive."
    ],
    [
     "店員說現在打八折，所以我就買了。",
     "Diànyuán shuō xiànzài dǎ bā zhé, suǒyǐ wǒ jiù mǎi le.",
     "The clerk says there is a 20% discount now, so I bought it."
    ]
   ]
  ],
  "qs": [
   [
    "他為什麼要買外套？",
    "Why does he want a jacket?",
    [
     "天氣變冷了",
     "生日",
     "去旅行",
     "很便宜"
    ],
    0
   ],
   [
    "外套是什麼顏色？",
    "What color is the jacket?",
    [
     "白色",
     "黑色",
     "紅色",
     "藍色"
    ],
    1
   ],
   [
    "他為什麼買了？",
    "Why did he buy it?",
    [
     "打八折",
     "朋友送他",
     "不貴",
     "他不知道"
    ],
    0
   ]
  ]
 },
 {
  "id": "r18",
  "title": "在學校",
  "en": "At school",
  "level": "Lesson 18",
  "paras": [
   [
    [
     "我們學校有一千個學生，很熱鬧。",
     "Wǒmen xuéxiào yǒu yìqiān gè xuéshēng, hěn rènào.",
     "Our school has a thousand students and is very lively."
    ],
    [
     "每天早上八點上課，下午四點下課。",
     "Měitiān zǎoshàng bā diǎn shàngkè, xiàwǔ sì diǎn xiàkè.",
     "Class begins at eight every morning and ends at four in the afternoon."
    ]
   ],
   [
    [
     "一天有六節課，我最喜歡第三節的音樂課。",
     "Yìtiān yǒu liù jié kè, wǒ zuì xǐhuān dì sān jié de yīnlè kè.",
     "There are six classes a day; my favorite is the third, music."
    ],
    [
     "數學對我來說比較難，所以我常常問老師。",
     "Shùxué duì wǒ lái shuō bǐjiào nán, suǒyǐ wǒ chángcháng wèn lǎoshī.",
     "Math is harder for me, so I often ask the teacher."
    ]
   ],
   [
    [
     "中午十二點是午休時間，同學們去餐廳吃飯。",
     "Zhōngwǔ shíèr diǎn shì wǔxiū shíjiān, tóngxuémen qù cāntīng chīfàn.",
     "Noon is lunch break, and the students go to the cafeteria."
    ],
    [
     "有些人在操場上打球，有些人在教室睡覺。",
     "Yǒu xiē rén zài cāochǎng shàng dǎqiú, yǒu xiē rén zài jiàoshì shuìjiào.",
     "Some play ball on the field and some sleep in the classroom."
    ]
   ],
   [
    [
     "下課以後，我常常留在圖書館寫功課。",
     "Xiàkè yǐhòu, wǒ chángcháng liú zài túshūguǎn xiě gōngkè.",
     "After class I often stay in the library to do homework."
    ],
    [
     "圖書館很安靜，很適合念書。",
     "Túshūguǎn hěn ānjìng, hěn shì hé niànshū.",
     "The library is quiet and good for studying."
    ]
   ]
  ],
  "qs": [
   [
    "學校有多少學生？",
    "How many students are there?",
    [
     "一百個",
     "五百個",
     "一千個",
     "兩千個"
    ],
    2
   ],
   [
    "他最喜歡什麼課？",
    "What class does he like most?",
    [
     "數學",
     "音樂",
     "英文",
     "體育"
    ],
    1
   ],
   [
    "下課以後他常去哪裡？",
    "Where does he often go after class?",
    [
     "操場",
     "餐廳",
     "圖書館",
     "教室"
    ],
    2
   ],
   [
    "哪一科對他比較難？",
    "Which subject is harder for him?",
    [
     "數學",
     "音樂",
     "華語",
     "歷史"
    ],
    0
   ]
  ]
 },
 {
  "id": "r19",
  "title": "自己做飯",
  "en": "Cooking for myself",
  "level": "Lesson 19",
  "paras": [
   [
    [
     "以前我常常在外面吃飯，可是外面的東西很貴。",
     "Yǐqián wǒ chángcháng zài wàimiàn chīfàn, kěshì wàimiàn de dōngxī hěn guì.",
     "I used to eat out a lot, but food outside is expensive."
    ],
    [
     "所以現在我想自己做飯。",
     "Suǒyǐ xiànzài wǒ xiǎng zìjǐ zuòfàn.",
     "So now I want to cook for myself."
    ]
   ],
   [
    [
     "昨天我去市場買了雞蛋、番茄和青菜。",
     "Zuótiān wǒ qù shìchǎng mǎi le jīdàn, fānqié hé qīngcài.",
     "Yesterday I went to the market and bought eggs, tomatoes and greens."
    ],
    [
     "老闆說這些菜今天剛送來，很新鮮。",
     "Lǎobǎn shuō zhèxiē cài jīntiān gāng sòng lái, hěn xīnxiān.",
     "The seller said these vegetables had just arrived today and were fresh."
    ]
   ],
   [
    [
     "我做了一道番茄炒蛋，這是臺灣人常吃的菜。",
     "Wǒ zuò le yí dào fānqié chǎo dàn, zhè shì Táiwān rén cháng chī de cài.",
     "I made tomato scrambled eggs, a dish Taiwanese people often eat."
    ],
    [
     "先把蛋打好，再放進鍋裡炒，最後加番茄。",
     "Xiān bǎ dàn dǎ hǎo, zài fàng jìn guō lǐ chǎo, zuì hòu jiā fānqié.",
     "First beat the eggs, then fry them in the pan, finally add the tomatoes."
    ]
   ],
   [
    [
     "一開始有一點鹹，不過還可以吃。",
     "Yì kāishǐ yǒu yìdiǎn xián, bú guò hái kěyǐ chī.",
     "At first it was a bit salty, but it was edible."
    ],
    [
     "自己做的飯特別好吃，我以後要常常做。",
     "Zìjǐ zuò de fàn tè bié hǎochī, wǒ yǐhòu yào chángcháng zuò.",
     "Food you make yourself tastes especially good; I will cook often from now on."
    ]
   ]
  ],
  "qs": [
   [
    "他為什麼想自己做飯？",
    "Why does he want to cook himself?",
    [
     "外面的東西很貴",
     "他不喜歡吃飯",
     "沒有餐廳",
     "老師說的"
    ],
    0
   ],
   [
    "他做了什麼菜？",
    "What dish did he make?",
    [
     "牛肉麵",
     "炒飯",
     "番茄炒蛋",
     "小籠包"
    ],
    2
   ],
   [
    "他覺得菜怎麼樣？",
    "How did the dish taste?",
    [
     "有一點鹹，不過可以吃",
     "很甜",
     "很辣",
     "很難吃"
    ],
    0
   ]
  ]
 },
 {
  "id": "r20",
  "title": "去旅行",
  "en": "Going on a trip",
  "level": "Lesson 20",
  "paras": [
   [
    [
     "下個月我要和家人去花蓮旅行三天。",
     "Xià gè yuè wǒ yào hé jiārén qù Huālián lǚxíng sān tiān.",
     "Next month my family and I will take a three-day trip to Hualien."
    ],
    [
     "我們打算坐火車去，因為風景很美。",
     "Wǒmen dǎ suàn zuò huǒchē qù, yīnwèi fēngjǐng hěn měi.",
     "We plan to go by train because the scenery is beautiful."
    ]
   ],
   [
    [
     "我已經訂好了飯店，離海邊不遠。",
     "Wǒ yǐjīng dìng hǎo le fàndiàn, lí hǎibiān bù yuǎn.",
     "I have already booked the hotel, not far from the beach."
    ],
    [
     "我還查了一些好吃的餐廳。",
     "Wǒ hái chá le yìxiē hǎochī de cāntīng.",
     "I also looked up some good restaurants."
    ]
   ],
   [
    [
     "第一天我們要去太魯閣，那裡有很高的山和漂亮的河。",
     "Dìyī tiān wǒmen yào qù tài lǔ gé, nàlǐ yǒu hěn gāo de shān hé piàoliàng de hé.",
     "On the first day we go to Taroko, where there are tall mountains and a beautiful river."
    ],
    [
     "第二天我們要去海邊看日出。",
     "Dì èr tiān wǒmen yào qù hǎibiān kàn rìchū.",
     "On the second day we go to the sea to see the sunrise."
    ]
   ],
   [
    [
     "我得帶相機、帽子和防曬油。",
     "Wǒ dé dài xiàngjī, màozi hé fáng shài yóu.",
     "I need to bring a camera, a hat and sunscreen."
    ],
    [
     "我已經等不及了！",
     "Wǒ yǐjīng děng bù jí le!",
     "I can’t wait!"
    ]
   ]
  ],
  "qs": [
   [
    "他們要去哪裡旅行？",
    "Where are they going?",
    [
     "臺北",
     "花蓮",
     "高雄",
     "臺中"
    ],
    1
   ],
   [
    "他們怎麼去？",
    "How do they travel?",
    [
     "坐火車",
     "坐飛機",
     "開車",
     "走路"
    ],
    0
   ],
   [
    "第二天他們做什麼？",
    "What do they do on day two?",
    [
     "去太魯閣",
     "去海邊看日出",
     "回家",
     "去夜市"
    ],
    1
   ]
  ]
 },
 {
  "id": "r21",
  "title": "過新年",
  "en": "Chinese New Year",
  "level": "Lesson 21",
  "paras": [
   [
    [
     "農曆新年是臺灣最重要的節日。",
     "Nónglì xīnnián shì Táiwān zuì zhòngyào de jiérì.",
     "Lunar New Year is the most important holiday in Taiwan."
    ],
    [
     "過年的時候，大家都會回家和家人團聚。",
     "Guò nián de shíhòu, dàjiā dōu huì huíjiā hé jiārén tuánjù.",
     "At New Year everyone goes home to be with their family."
    ]
   ],
   [
    [
     "除夕晚上，我們一家人一起吃年夜飯。",
     "Chúxī wǎnshàng, wǒmen yì jiārén yìqǐ chī niányèfàn.",
     "On New Year’s Eve our whole family eats the reunion dinner together."
    ],
    [
     "桌上有魚、雞、餃子，大家說魚代表「年年有餘」。",
     "Zhuō shàng yǒu yú, jī, jiǎo zi, dàjiā shuō yú dài biǎo “niánnián yǒu yú”.",
     "On the table there are fish, chicken and dumplings; fish means “a surplus every year”."
    ]
   ],
   [
    [
     "吃完飯，爸爸媽媽會給小孩子紅包。",
     "Chī wán fàn, bàbà māmā huì gěi xiǎohái zi hóngbāo.",
     "After dinner, parents give the children red envelopes."
    ],
    [
     "紅包裡有錢，代表祝福。",
     "Hóngbāo lǐ yǒu qián, dài biǎo zhùfú.",
     "There is money in the envelope, which stands for good wishes."
    ]
   ],
   [
    [
     "大年初一，我們去親戚家拜年，說「新年快樂」和「恭喜發財」。",
     "Dà nián chū yī, wǒmen qù qīnqī jiā bàinián, shuō “xīnniánkuàilè” hé “gōngxǐfācái”.",
     "On the first day we visit relatives and say “Happy New Year” and “May you be prosperous.”"
    ],
    [
     "我最喜歡過年，因為可以休息，也可以吃很多好吃的。",
     "Wǒ zuì xǐhuān guò nián, yīnwèi kěyǐ xiūxī, yě kěyǐ chī hěnduō hǎochī de.",
     "I like New Year best because I can rest and eat lots of good food."
    ]
   ]
  ],
  "qs": [
   [
    "除夕晚上吃什麼？",
    "What do they eat on New Year’s Eve?",
    [
     "年夜飯",
     "早餐",
     "蛋糕",
     "麵包"
    ],
    0
   ],
   [
    "誰給小孩紅包？",
    "Who gives the children red envelopes?",
    [
     "老師",
     "爸爸媽媽",
     "朋友",
     "店員"
    ],
    1
   ],
   [
    "他為什麼喜歡過年？",
    "Why does he like New Year?",
    [
     "可以休息和吃好吃的",
     "可以上學",
     "不用見家人",
     "不用吃飯"
    ],
    0
   ]
  ]
 }
];