/* Reading passages (original, written for TOCFL A1 learners).
   Format: paras = list of paragraphs; each paragraph = list of sentences [中文, pinyin, English].
   qs = comprehension questions [中文 question, English, [4 options], index of the right option]. */
const READINGS = [
{ id:'r1', title:'我的一天', en:'My day', level:'Lesson 1',
  paras:[
   [['我早上七點起床。','Wǒ zǎoshang qī diǎn qǐchuáng.','I get up at seven in the morning.'],['我吃早餐，然後去學校。','Wǒ chī zǎocān, ránhòu qù xuéxiào.','I eat breakfast, then go to school.']],
   [['中午我在學校吃飯。','Zhōngwǔ wǒ zài xuéxiào chīfàn.','At noon I eat at school.'],['下午我學華語。','Xiàwǔ wǒ xué Huáyǔ.','In the afternoon I study Chinese.']],
   [['晚上我回家看書。','Wǎnshang wǒ huí jiā kàn shū.','In the evening I go home and read.'],['我十一點睡覺。','Wǒ shíyī diǎn shuìjiào.','I go to sleep at eleven.']]],
  qs:[['他幾點起床？','What time does he get up?',['六點','七點','八點','九點'],1],['他下午做什麼？','What does he do in the afternoon?',['看書','睡覺','學華語','吃早餐'],2]] },
{ id:'r2', title:'我的家', en:'My family', level:'Lesson 2',
  paras:[
   [['我家有五個人：爸爸、媽媽、哥哥、妹妹和我。','Wǒ jiā yǒu wǔ ge rén: bàba, māma, gēge, mèimei hé wǒ.','There are five people in my family: Dad, Mom, older brother, younger sister and me.']],
   [['爸爸是老師。','Bàba shì lǎoshī.','My dad is a teacher.'],['媽媽在公司工作。','Māma zài gōngsī gōngzuò.','My mom works at a company.']],
   [['哥哥很高，妹妹很可愛。','Gēge hěn gāo, mèimei hěn kě’ài.','My brother is very tall and my sister is very cute.'],['我們每天晚上一起吃飯。','Wǒmen měitiān wǎnshang yìqǐ chīfàn.','Every evening we eat together.']]],
  qs:[['他家有幾個人？','How many people are in his family?',['三個人','四個人','五個人','六個人'],2],['爸爸做什麼工作？','What is his dad’s job?',['老師','學生','在公司工作','不工作'],0]] },
{ id:'r3', title:'在餐廳', en:'At the restaurant', level:'Lesson 3',
  paras:[
   [['今天我和朋友去餐廳。','Jīntiān wǒ hé péngyǒu qù cāntīng.','Today my friend and I go to a restaurant.'],['服務生問：「你們要吃什麼？」','Fúwùshēng wèn: “Nǐmen yào chī shénme?”','The waiter asks: “What would you like to eat?”']],
   [['我要一碗牛肉麵，朋友要炒飯。','Wǒ yào yì wǎn niúròu miàn, péngyǒu yào chǎofàn.','I want a bowl of beef noodles, and my friend wants fried rice.'],['我們也要兩杯茶。','Wǒmen yě yào liǎng bēi chá.','We also want two cups of tea.']],
   [['牛肉麵一百二十元，很好吃！','Niúròu miàn yìbǎi èrshí yuán, hěn hǎochī!','The beef noodles cost 120 dollars and are delicious!']]],
  qs:[['他要吃什麼？','What does he order?',['炒飯','牛肉麵','茶','水果'],1],['牛肉麵多少錢？','How much are the beef noodles?',['八十元','一百元','一百二十元','一百五十元'],2]] },
{ id:'r4', title:'週末去臺北', en:'A weekend trip to Taipei', level:'Lesson 4',
  paras:[
   [['這個週末我要去臺北。','Zhège zhōumò wǒ yào qù Táiběi.','This weekend I am going to Taipei.'],['我和朋友坐高鐵去。','Wǒ hé péngyǒu zuò gāotiě qù.','My friend and I go by high-speed rail.']],
   [['我們想去夜市吃東西。','Wǒmen xiǎng qù yèshì chī dōngxi.','We want to go to the night market to eat.'],['我也想買一個禮物給媽媽。','Wǒ yě xiǎng mǎi yí ge lǐwù gěi māma.','I also want to buy a gift for my mom.']],
   [['晚上八點我們回家。','Wǎnshang bā diǎn wǒmen huí jiā.','At eight in the evening we go home.']]],
  qs:[['他們怎麼去臺北？','How do they get to Taipei?',['坐公車','坐高鐵','走路','開車'],1],['他想買禮物給誰？','Who does he want to buy a gift for?',['朋友','爸爸','媽媽','老師'],2]] },
{ id:'r5', title:'今天天氣', en:'The weather', level:'Lesson 5',
  paras:[
   [['今天天氣很好，不冷也不熱。','Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.','The weather is nice today, not cold and not hot.']],
   [['昨天下雨，我沒有出門。','Zuótiān xiàyǔ, wǒ méiyǒu chūmén.','Yesterday it rained and I did not go out.'],['明天可能會下雨。','Míngtiān kěnéng huì xiàyǔ.','Tomorrow it might rain.']],
   [['你要帶雨傘。','Nǐ yào dài yǔsǎn.','You should bring an umbrella.'],['我喜歡晴天。','Wǒ xǐhuān qíngtiān.','I like sunny days.']]],
  qs:[['昨天天氣怎麼樣？','What was the weather like yesterday?',['很熱','很冷','下雨','晴天'],2],['明天他要帶什麼？','What should he bring tomorrow?',['雨傘','書','茶','禮物'],0]] },
{ id:'r6', title:'學華語', en:'Learning Chinese', level:'Lesson 6',
  paras:[
   [['我在學華語。','Wǒ zài xué Huáyǔ.','I am learning Chinese.'],['華語不太難，可是漢字很難寫。','Huáyǔ bú tài nán, kěshì Hànzì hěn nán xiě.','Chinese is not too hard, but characters are hard to write.']],
   [['我每天聽音樂、看書、說華語。','Wǒ měitiān tīng yīnyuè, kàn shū, shuō Huáyǔ.','Every day I listen to music, read, and speak Chinese.']],
   [['老師說：「多說，多聽，你會越來越好。」','Lǎoshī shuō: “Duō shuō, duō tīng, nǐ huì yuè lái yuè hǎo.”','The teacher says: “Speak more, listen more, and you will get better and better.”'],['我很喜歡學華語。','Wǒ hěn xǐhuān xué Huáyǔ.','I really like learning Chinese.']]],
  qs:[['什麼很難寫？','What is hard to write?',['華語','漢字','音樂','書'],1],['老師說什麼？','What does the teacher say?',['多說，多聽','不要說','多睡覺','多吃飯'],0]] }
];