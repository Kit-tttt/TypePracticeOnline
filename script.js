let originalText = '';
let startTime = null;
let clockInterval = null;
let history = JSON.parse(localStorage.getItem('typingHistory')) || [];
const maxHistory = 5;
let currentArticleTitle = '';
let isComposing = false;

const englishWords = ['the', 'be', 'and', 'of', 'a', 'in', 'to', 'have', 'too', 'it', 'I', 'that', 'for', 'you', 'he', 'with', 'on', 'do', 'say', 'this', 'they', 'at', 'but', 'we', 'his', 'from', 'that', 'not', 'can\'t', 'won\'t', 'by', 'she', 'or', 'as', 'what', 'go', 'their', 'can', 'who', 'get', 'if', 'would', 'her', 'all', 'my', 'make', 'about', 'know', 'will', 'as', 'up', 'one', 'time', 'there', 'year', 'so', 'think', 'when', 'which', 'them', 'some', 'me', 'people', 'take', 'out', 'into', 'just', 'see', 'him', 'your', 'come', 'could', 'now', 'than', 'like', 'other', 'how', 'then', 'its', 'our', 'two', 'more', 'these', 'want', 'way', 'dolphin', 'sugar', 'season', 'hammer', 'assemble', 'motor', 'engine', 'look', 'galaxy', 'planet', 'first', 'also', 'new', 'delighted', 'content', 'thrilled', 'grateful', 'peaceful', 'presentation', 'confused', 'brainstorm', 'because', 'day', 'more', 'architect', 'accountant', 'man', 'find', 'approve', 'here', 'thing', 'give', 'many', 'well', 'only', 'those', 'tell', 'one', 'very', 'her', 'light', 'modern', 'even', ' road', 'museum', 'dance','back', 'any', 'good', 'woman', 'through', 'us', 'life', 'child', 'there', 'work', 'down', 'may', 'after', 'should', 'call', 'world', 'over', 'school', 'still', 'try', 'in', 'as', 'last', 'ask', 'need', 'too', 'feel', 'three', 'when', 'state', 'never', 'become', 'between', 'high', 'really', 'something', 'most', 'another', 'much', 'family', 'own', 'out', 'leave', 'put', 'old', 'while', 'mean', 'on', 'keep', 'student', 'why', 'let', 'great', 'same', 'big', 'group', 'begin', 'seem', 'country', 'help', 'talk', 'where', 'turn', 'problem', 'every', 'start', 'hand', 'might', 'American', 'show', 'part', 'about', 'against', 'place', 'over', 'such', 'again', 'few', 'case', 'most', 'week', 'company', 'where', 'system', 'each', 'right', 'program', 'hear', 'designer', 'question', 'during', 'work', 'play', 'government', 'run', 'small', 'number', 'off', 'always', 'move', 'like', 'night', 'live', 'chef', 'point', 'basketball', 'crystal', 'soil', 'believe', 'hold', 'today', 'bring', 'happen', 'elephant', 'language', 'next', 'without', 'before', 'large', 'all', 'million', 'must', 'home', 'under', 'water', 'room', 'write', 'mother', 'area', 'soccer', 'national', 'money', 'story', 'young', 'fact', 'month', 'different', 'lot', 'right', 'study', 'book', 'eye', 'job', 'word', 'though', 'business', 'issue', 'side', 'kind', 'four', 'head', 'far', 'black', 'long', 'both', 'little', 'house', 'yes', 'after', 'since', 'long', 'provide', 'service', 'panda', 'around', 'supermarket', 'friend', 'important', 'father', 'sit', 'away', 'until', 'power', 'hour', 'game', 'often', 'yet', 'line', 'political', 'end', 'among', 'ever', 'stand', 'bad', 'lose', 'however', 'infection', 'depression', 'member', 'potato', 'pay', 'law', 'cotton','meet', 'car', 'city', 'almost', 'include', 'continue', 'set', 'later', 'community', 'much', 'name', 'five', 'once', 'white', 'least', 'president', 'learn', 'real', 'change', 'team', 'pool', 'minute', 'best', 'passport', 'itinerary', 'track', 'stadium', 'several', 'volleyball', 'badminton', 'idea', 'kid', 'body', 'information', 'nothing', 'ago', 'right', 'lead', 'social', 'understand', 'whether', 'back', 'watch', 'together', 'follow', 'around', 'parent', 'only', 'stop', 'face', 'anything', 'create', 'public', 'already', 'speak', 'others', 'inflation', 'economy', 'bond', 'market', 'election', 'read', 'democracy', 'level', 'government', 'allow', 'add', 'office', 'spend', 'door', 'health', 'person', 'art', 'sure', 'such', 'war', 'history', 'party', 'within', 'grow', 'result', 'open', 'change', 'morning', 'walk', 'reason', 'low', 'win', 'research', 'girl', 'guy', 'early', 'food', 'before', 'ferry', 'moment', 'actor', 'classical', 'traditional', 'himself', 'air', 'teacher', 'force', 'offer', 'enough', 'both', 'education', 'across', 'although', 'remember', 'foot', 'second', 'boy', 'maybe', 'toward', 'able', 'age', 'off', 'policy', 'hospital', 'cloudy', 'everything', 'love', 'process', 'music', 'including', 'consider', 'appear', 'actually', 'buy', 'probably', 'human', 'wait', 'serve', 'market', 'die', 'send', 'expect', 'home', 'sense', 'build', 'stay', 'fall', 'oh', 'nation', 'plan', 'cut', 'college', 'interest', 'death', 'course', 'someone', 'experience', 'behind', 'reach', 'local', 'backpack', 'kill', 'ecosystem', 'cyclone', 'difficult', 'website', 'collect', 'against', 'infection', 'forklift', 'six', 'remain', 'effect', 'use', 'yeah', 'suggest', 'class', 'control', 'raise', 'care', 'perhaps', 'little', 'late', 'hard', 'field', 'else', 'pass', 'former', 'sell', 'major', 'sometimes', 'require', 'along', 'development', 'themselves', 'report', 'role', 'better', 'astronomy', 'economic', 'effort', 'up', 'decide', 'rate', 'strong', 'possible', 'heart', 'drug', 'show', 'leader', 'light', 'voice', 'wife', 'whole', 'drone', 'cross', 'smoother', 'manage', 'mistake', 'perform', 'recent', 'function', 'regression', 'approach', 'model', 'complex', 'tomorrow', 'solution'];
const chineseWords = ['一塵不染', '風趣', '愛好', '平凡', '爸爸', '刻薄', '豐滿', '妖艷', '白天', '壓倒', '烈日炎炎', '候補', '半年', '半天', '課程', '複雜', '邪惡', '幫忙', '輕浮', '堅韌', '包子', '鈍感', '狹隘', '杯子', '狡猾', '孤僻', '怠惰', '北邊', '真誠', '北京', '風和日麗', '樂於助人', '忠誠', '極端', '麵條', '關鍵', '寬敞', '昂貴', '平和', '商場', '時機', '教授', '餃子', '驕傲', '別人', '截止', '病人', '不大', '不對', '不客氣', '不用', '不', '低沉', '悅耳', '濃郁', '差', '刺耳', '唱歌', '興趣', '車票', '車上', '車站', '鋼筆', '吃飯', '課本', '蠟筆', '出來', '出去', '提高', '氣勢磅礴', '分享', '萬紫千紅', '奇異', '雲霧繚繞', '打車', '打電話', '嚴謹', '隨和', '打開', '打球', '豪邁', '大學', '壯觀', '固執', '寧靜', '蒼茫', '寒冷', '得到', '應用', '投入', '優勢', '經驗', '負擔', '溫暖', '衝突', '相關', '吊燈', '技能', '沙發', '墨盒', '模型', '地點', '說明', '禮貌', '地方', '地上', '膽小', '地圖', '挑剔', '冷血', '進取', '忠厚', '電話', '電腦', '電視', '電視機', '電影', '電影院', '荒涼', '東邊', '東西', '深入', '動作', '諮詢', '專業', '讀書', '玲瓏', '狹隘', '對不起', '自負', '多少', '浮躁', '兒子', '冷漠', '社群', '趨勢', '飯店', '房間', '房子', '膚淺', '怯懦', '放假', '放學', '憂鬱', '愛情', '愛人', '安靜', '消極', '地毯', '書櫃', '毛巾', '安全', '吸塵器', '電磁爐', '白色', '班長', '涵蓋', '辦法', '辦公室', '半夜', '幫助', '反饋', '報名', '報紙', '暴躁', '北方', '耐心', '背', '比如', '比如說', '鮮亮', '秀氣', '競爭', '筆記本', '懶惰', '必須', '空曠', '擁擠', '變成', '擴展', '生涯', '表示', '不錯', '不但', '不夠', '不過', '不太', '樂觀', '不要', '開闊', '低調', '危險', '明顯', '極端', '虛偽', '卓越', '粗糙', '勤奮', '潛水鏡', '琵琶', '古箏', '二胡', '陡峭', '鼠標', '運動服', '校服', '崎嶇', '不好意思', '漫畫', '不久', '不滿', '電飯煲', '不如', '烤箱', '不少', '不同', '不行', '不一定', '不一會兒', '部分', '三角尺', '菜單', '參觀', '參加', '草', '草地', '實習', '研究', '差不多', '處理', '常見', '貪心', '常用', '場', '超過', '超市', '車輛', '即時', '幽默', '迅速', '建議', '俊朗', '成績', '成為', '重複', '重新', '出發', '出國', '冰箱', '飯盒', '保鮮盒', '出口', '出門', '出生', '出現', '出院', '出租', '出租車', '船', '吹', '春節', '春天', '游泳', '螞蟻', '詞', '詞典', '詞語', '從小', '答應', '打工', '打算', '打印', '大部分', '詞彙', '大多數', '大海', '領域', '架構', '大家', '大量', '大門', '大人', '形狀', '笨拙', '短促', '大聲', '強烈', '誠實', '散文', '清瘦', '小說', '元宵節', '大小', '操場', '大自然', '實驗室', '帶', '帶來', '單位', '職業', '但是', '平台', '政策', '愛心', '安排', '安裝', '膠水', '按照', '內衣', '把握', '白菜', '班級', '搬', '搬家', '質地', '辦理', '觸感', '保安', '標準','保持', '抑鬱', '幸福', '保存', '保護', '保留', '嫉妒', '保險', '保證', '報', '報到', '報道', '眼鏡', '緩慢', '腰帶', '報告', '裙子', '牛仔褲', '菜刀', '內褲', '北部', '叉子', '廚具', '被子', '本來', '本領', '壯麗', '荒涼', '本事', '比較', '持久', '比例', '瞬間', '比賽', '必然', '必要', '變化', '變為', '標題', '標準', '表達', '表格', '表面', '表明', '表現', '表演', '並', '並且', '播出', '播放', '不必', '圖書館', '昏暗', '晴朗', '不斷', '偶爾', '蘑菇', '筆記本', '嫉妒', '不論', '懷疑', '補充', '不安', '不得不', '不光', '不僅', '社會', '科學', '學士', '高壓鍋', '平底鍋', '砂鍋', '部門', '部長', '時間', '空間', '天氣', '聲音', '才能', '皮鞋', '採取', '氣味', '運動鞋', '尖細', '圓潤', '採用', '憤怒', '焦慮', '彩色', '曾經', '產生', '長城', '長處', '長期', '廠', '場合', '場所', '超級', '朝', '絕望', '吵架', '襯衫', '襯衣', '稱為', '鋒利', '成功', '成果', '煩躁', '成就', '成立', '阿姨', '矮', '沮喪', '愛護', '安', '安置', '按時', '自豪', '暗示', '巴士', '百貨', '擺', '擺動', '擺脫', '敗', '辦事', '包裹', '包含', '熱鬧', '包括', '資源', '無憂無慮', '激動', '寶貝', '欣慰', '寶貴', '寶石', '保密', '保守', '保持', '背景', '環境', '被迫', '本科', '平板電腦', '笨', '比分', '畢業', '畢業生', '避', '避免', '編', '辯論', '標誌', '欣慰', '表情', '辛辣', '表揚', '淡雅', '濃郁', '刺鼻', '冰箱', '冰雪', '兵', '並要緊', '不在乎', '步行', '耳機', '材料', '財產', '財富', '採訪', '參考', '參與', '操場', '悶熱', '操作', '適應', '測量', '潮濕', '測試', '茶葉', '產品', '長途', '常識', '唱片', '濃烈', '抄寫', '潮', '潮流', '佛珠', '潮濕', '令牌', '玉器', '徹底', '風箏', '沉默', '沉重', '緊張', '完整', '文憑', '稱讚', '預算', '擴充', '素材', '廣告', '成人', '測量', '連貫', '介面', '擔憂', '論證', '誠實', '離線', '誠信', '恐懼', '承擔', '承認', '承受', '程序', '吃驚', '遲到', '動盪', '混亂', '挨著', '穩定', '挨', '挨打', '安檢', '罷工', '罷了', '白領', '百分點', '辦公', '辦事處', '辦學', '半決賽', '傍晚', '保健', '報刊', '報考', '抱歉', '暴風雨', '暴力', '暴露', '暴雨', '承擔', '爆發', '粗壯', '爆炸', '悲慘', '背心', '背著', '被告', '奔跑', '本地', '本期', '本身', '本土', '本質', '逼', '筆試', '必將', '必修', '電視機', '邊緣', '刺耳', '編制', '扁', '沙啞', '細膩', '更改', '光滑', '變換', '厚重', '變形', '吹風機', '便是', '遍地', '表面上', '模糊', '久遠', '悅耳', '響亮', '吵鬧', '震耳欲聾', '病房', '瞬間', '炎熱', '病情', '膽怯', '撥打', '遊戲機', '波動', '溫度計', '摩托車', '睡袋', '波浪', '魚鉤', '推土機', '不便', '不見', '不料', '不再', '鋸子', '不至於', '剃鬚刀', '補考', '空調', '補課', '補習', '補助', '捕', '不成', '不禁', '不僅僅', '不通', '不怎麼', '不怎麼樣', '不值', '布滿', '部隊'];

        const englishArticles = [
            { title: 'Alice in Wonderland - Chapter 1 Excerpt 1', content: 'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, "and what is the use of a book," thought Alice "without pictures or conversations?"' },
            { title: 'Alice in Wonderland - Chapter 1 Excerpt 2', content: 'So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.' },
            { title: 'Nothing Gold Can Stay - Robert Frost', content: "Nature's first green is gold,\nHer hardest hue to hold.\nHer early leaf's a flower;\nBut only so an hour.\nThen leaf subsides to leaf.\nSo Eden sank to grief,\nSo dawn goes down to day.\nNothing gold can stay." },
            { title: 'Letter to Mrs.Bixby - Abraham Lincoln', content: 'Dear Madam: I have been shown in the files of the War Department a statement of the Adjutant-General of Massachusetts that you are the mother of five sons who have died gloriously on the field of battle. I feel how weak and fruitless must be any words of mine which should attempt to beguile you from the grief of a loss so overwhelming. But I cannot refrain from tendering to you the consolation that may be found in the thanks of the Republic they died to save. I pray that our heavenly Father may assuage the anguish of your bereavement, and leave you only the cherished memory of the loved and lost, and the solemn pride that must be yours to have laid so costly a sacrifice upon the altar of freedom.' },
            { title: 'From a Railway Carriage - Robert Louis Stevenson', content: 'FASTER than fairies, faster than witches,\nBridges and houses, hedges and ditches;\nAnd charging along like troops in a battle,\nAll through the meadows the horses and cattle:\nAll of the sights of the hill and the plain\nFly as thick as driving rain;\nAnd ever again, in the wink of an eye,\nPainted stations whistle by.\n\nHere is a child who clambers and scrambles,\nAll by himself and gathering brambles;\nHere is a tramp who stands and gazes;\nAnd there is the green for stringing the daisies!\nHere is a cart run away in the road\nLumping along with man and load;\nAnd here is a mill and there is a river:\nEach a glimpse and gone for ever!' },
            { title: 'Bed in Summer - Robert Louis Stevenson', content: "IN winter I get up at night\nAnd dress by yellow candle-light.\nIn summer, quite the other way,\nI have to go to bed by day.\n\nI have to go to bed and see\nThe birds still hopping on the tree,\nOr hear the grown-up people's feet\nStill going past me in the street.\n\nAnd does it not seem hard to you,\nWhen all the sky is clear and blue,\nAnd I should like so much to play,\nTo have to go to bed by day?" },
            { title: 'The Bundle of Sticks - Aesop', content: 'AN old man on the point of death summoned his sons around him to give them some parting advice. He ordered his servants to bring in a faggot of sticks, and said to his eldest son: "Break it." The son strained and strained, but with all his efforts was unable to break the Bundle. The other sons also tried, but none of them was successful. "Untie the faggots," said the father, "and each of you take a stick." When they had done so, he called out to them: "Now, break," and each stick was easily broken. "You see my meaning," said their father.\n\nUnion gives strength.' },
            { title: 'A Poison Tree - William Blake', content: "I was angry with my friend:\nI told my wrath, my wrath did end.\nI was angry with my foe:\nI told it not, my wrath did grow.\n\nAnd I watered it in fears,\nNight and morning with my tears;\nAnd I sunned it with smiles,\nAnd with soft deceitful wiles.\n\nAnd it grew both day and night,\nTill it bore an apple bright;\nAnd my foe beheld it shine,\nAnd he knew that it was mine,\n\nAnd into my garden stole\nWhen the night had veil'd the pole:\nIn the morning glad I see\nMy foe outstretch'd beneath the tree." },
            { title: 'The Wolf in Sheep’s Clothing - Aesop', content: 'Once upon a time a Wolf resolved to disguise his nature by his habit, that so he might get food without stint. Encased in the skin of a sheep, he pastured with the flock, beguiling the shepherd by his artifice. In the evening he was shut up by the shepherd in the fold; the gate was closed, and the entrance made thoroughly secure. The shepherd coming into the fold during the night to provide food for the morrow, caught up the Wolf, instead of a sheep, and killed him with his knife in the fold.\n\nHarm seek, harm find.' },
            { title: "Washington's Farewell to his Army - Mary Anne McMullen Ford", content: 'The Chieftain gazed with moistened eyes upon the veteran band\nWho with him braved the battle\'s storm for God and native land;\nAt last the parting hour had come—from prairie, mount, and sea,\nThe glad shout burst from countless hearts: "Our land—our land is free!"\n\nThen up from every altar rose a hymn of praise to God,\nWho nerved the patriot hearts and arms to free their native sod;\nThe stormy strife of grief and gloom of blood and death, was o\'er,—\nThe heroes who survived its wrath might seek their homes once more.\n\nWith bared heads bowed, and swelling hearts, they gathered round their Chief;\nThe parting day to them was one of mingled joy and grief;\nThey thought of all his love and care, his patience sorely tried,\nOf how he shared their wants and woes, and with them death defied.\n\nThey looked back to that fearful night when \'mid the storm he stood\nBeside the icy Delaware, to guide them o\'er its flood,—\nBack to red fields where, thick as leaves upon an Autumn day,\nThe tawny savage warriors and British foemen lay.\n\nThey thought of many a cheerless camp where lay the sick and dead,\nWhere oft that stately form was bent o\'er many a sufferer\'s bed;\nWell had he won the deathless love of all that patriot band—\nTheir friend and guide, their nation\'s hope, the saviour of their land.\n\nHe, too, saw all they had endured to break their country\'s chains—\nTheir naked footprints stamped in blood on Jersey\'s frozen plains,\nThe gloomy huts at Valley Forge, where winter\'s icy breath\nFroze many a brave heart\'s crimson flow, chained many an arm in death.\n\nAnd, looking on their war-thinned ranks, he sighed for those who fell;\nIt stirred the depths of his great heart to say the word "Farewell;"\nHe saw strong men, who, facing death, had never thought of fear,\nDash from their scarred and sun-browned cheeks the quickly gushing tear.\n\nHe stood in the receding boat, his noble brow laid bare,\nAnd the wild fingers of the breeze tossing his silv\'ry hair,\nWhile to his trusty followers, the sternly tried and true,\nWhose sad eyes watched him from the shore, he waved a last adieu.\n\nEarth shows no laureled conqueror so truly great as he\nWho laid the sword and power aside when once his land was free,—\nWho calmly sought his quiet home When Freedom\'s fight was won,\nWhile with one voice the Nation cried: "God bless our Washington!"' },
            { title: 'Acceptence of Command of the Continental Army - George Washington', content: 'Though I am truly sensible by the high honor done me in this appointment, yet I feel great distress from a consciousness that my abilities and my military experience may not be equal to the extensive and important trust: however, as the Congress desire it, I will enter into the momentous duty and exert every power I possess in their service, and for support of the glorious cause: and I beg that they will accept my cordial thanks for this distinguished testimony of their approbation. But lest should some unlucky event happen unfavorable to my reputation, I beg it be remembered by every gentleman in the room that I this day declare with the utmost sincerity, I do not think myself equal to the command I am honored with. As to pay, I beg leave to assure Congress, that as no pecuniary consideration could have tempted me to accept this arduous employment, at the expense of my domestic ease and happiness, I do not wish to make any profit from it. I will keep an exact account of my expenses. These, I doubt not, they will discharge, and that is all I desire.' },
            { title: 'Tilbury Speech - Queen Elizabeth I', content: 'My loving people,\n\nWe have been persuaded by some that are careful of our safety, to take heed how we commit ourselves to armed multitudes, for fear of treachery; but I assure you I do not desire to live to distrust my faithful and loving people. Let tyrants fear, I have always so behaved myself that, under God, I have placed my chiefest strength and safeguard in the loyal hearts and good-will of my subjects; and therefore I am come amongst you, as you see, at this time, not for my recreation and disport, but being resolved, in the midst and heat of the battle, to live and die amongst you all; to lay down for my God, and for my kingdom, and my people, my honour and my blood, even in the dust.\n\nI know I have the body but of a weak and feeble woman; but I have the heart and stomach of a king, and of a king of England too, and think foul scorn that Parma or Spain, or any prince of Europe, should dare to invade the borders of my realm; to which rather than any dishonour shall grow by me, I myself will take up arms, I myself will be your general, judge, and rewarder of every one of your virtues in the field.\n\nI know already, for your forwardness you have deserved rewards and crowns; and We do assure you in the word of a prince, they shall be duly paid you. In the mean time, my lieutenant general shall be in my stead, than whom never prince commanded a more noble or worthy subject; not doubting but by your obedience to my general, by your concord in the camp, and your valour in the field, we shall shortly have a famous victory over those enemies of my God, of my kingdom, and of my people.' },
            { title: 'The Gettysburg Address - Abraham Lincoln', content: 'Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in liberty, and dedicated to the proposition that all men are created equal.\n\nNow we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure. We are met on a great battle-field of that war. We have come to dedicate a portion of that field, as a final resting place for those who here gave their lives that that nation might live. It is altogether fitting and proper that we should do this.\n\nBut, in a larger sense, we can not dedicate—we can not consecrate—we can not hallow—this ground. The brave men, living and dead, who struggled here, have consecrated it, far above our poor power to add or detract. The world will little note, nor long remember what we say here, but it can never forget what they did here. It is for us the living, rather, to be dedicated here to the unfinished work which they who fought here have thus far so nobly advanced. It is rather for us to be here dedicated to the great task remaining before us—that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion—that we here highly resolve that these dead shall not have died in vain—that this nation, under God, shall have a new birth of freedom—and that government of the people, by the people, for the people, shall not perish from the earth.' },
            { title: 'Of Studies - Francis Bacon', content: "Studies serve for delight, for ornament, and for ability. Their chief use for delight, is in privateness and retiring; for ornament, is in discourse; and for ability, is in the judgment and disposition of business. For expert men can execute, and perhaps judge of particulars, one by one; but the general counsels, and the plots and marshalling of affairs, come best from those that are learned. To spend too much time in studies is sloth; to use them too much for ornament, is affectation; to make judgment wholly by their rules, is the humour of a scholar. They perfect nature, and are perfected by experience: for natural abilities are like natural plants, that need proyning by study; and studies themselves do give forth directions too much at large, except they be bounded in by experience. Crafty men contemn studies, simple men admire them, and wise men use them, for they teach not their own use; but that is a wisdom without them, and above them, won by observation. Read not to contradict and confute; nor to believe and take for granted; nor to find talk and discourse; but to weigh and consider. Some books are to be tasted, others to be swallowed, and some few to be chewed and digested; that is, some books are to be read only in parts; others to be read, but not curiously; and some few to be read wholly, and with diligence and attention. Some books also may be read by deputy, and extracts made of them by others; but that would be only in the less important arguments, and the meaner sort of books; else distilled books are like common distilled waters, flashy things. Reading maketh a full man; conference a ready man; and writing an exact man. And therefore, if a man write little, he had need have a great memory; if he confer little, he had need have a present wit: and if he read little, he had need have much cunning, to seem to know that he doth not. Histories make men wise; poets witty; the mathematics subtile; natural philosophy deep; moral grave; logic and rhetoric able to contend. Abeunt studia in mores. Nay there is no stond or impediment in the wit, but may be wrought out by fit studies: like as diseases of the body may have appropriate exercises. Bowling is good for the stone and reins; shooting for the lungs and breast; gentle walking for the stomach; riding for head; and the like. So if a man's wit be wandering, let him study the mathemathics; for in demonstrations, if his wit be called away never so little, he must begin again. If his wit be not apt to distinguish or find differences, let him study the schoolmen; for they are cymini sectores. If he be not apt to beat over matters, and to call up one thing to prove and illustrate another, let him study the lawyers' cases. So every defect of the mind may have a special receipt." },
            { title: 'Thanksgiving Proclamation - George Washington', content: "By The President of the United States of America.\na Proclamation.\n\nWhereas it is the duty of all Nations to acknowledge the providence of Almighty God, to obey his will, to be grateful for his benefits, and humbly to implore his protection and favor,—and whereas both Houses of Congress have by their joint committee requested me \"to recommend to the People of the United States a day of public thanksgiving and prayer to be offered by acknowledging with grateful hearts the many signal favors of Almighty God, especially by affording them an opportunity peaceably to establish a form of government for their safety and happiness.\"\n\nNow therefore I do recommend and assign Thursday the 26th day of November next to be devoted by the People of these States to the service of that great and glorious Being, who is the beneficent Author of all the good that was, that is, or that will be—that we may then all unite in rendering unto him our sincere and humble thanks—for his kind care and protection of the People of this country previous to their becoming a Nation—for the signal and manifold mercies, and the favorable interpositions of his providence, which we experienced in the course and conclusion of the late war—for the great degree of tranquility, union, and plenty, which we have since enjoyed—for the peaceable and rational manner in which we have been enabled to establish constitutions of government for our safety and happiness, and particularly the national One now lately instituted—for the civil and religious liberty with which we are blessed, and the means we have of acquiring and diffusing useful knowledge; and in general for all the great and various favors which he hath been pleased to confer upon us.\n\nand also that we may then unite in most humbly offering our prayers and supplications to the great Lord and Ruler of Nations and beseech him to pardon our national and other Transgressions—to enable us all, whether in in public or private stations, to perform our several and relative duties properly and punctually—to render our national government a blessing to all the People, by constantly being a government of wise, just, and constitutional laws, discreetly and faithfully executed and obeyed—to protect and guide all Sovereigns and Nations (especially such as have shown kindness unto us) and to bless them with good government, peace, and concord—to promote the knowledge and practice of true religion and virtue, and the encrease of science among them and us—and generally to grant unto all mankind such a degree of temporal prosperity as he alone knows to be best.\n\nGiven under my hand at the City of New York the third day of October in the year of our Lord 1789." },
            { title: 'Poor Richard’s Almanack - Benjamin Franklin', content: "Opposite historic Old South Church in Boston, on January 6, 1706, was born Benjamin Franklin.\n\nBenjamin was the fifteenth child of Josiah Franklin, whose occupation was that of tallow-chandler or candle-maker. Business was not prosperous, and the Franklin family was reared in very humble circumstances.\n\nAs a child, Benjamin hungered for books and knowledge. During the two years that his father was able to send him to school, he showed remarkable aptitude and industry, and rapidly outdistanced his fellow pupils.\n\nThe first book which Franklin read was Bunyan's \"Pilgrim's Progress\". By trading and borrowing, he managed to secure other volumes. His passion for reading was so intense that he attracted the attention of a kind-hearted Boston merchant, who gave the boy access to his well-stocked library. Franklin read only books which could add to his education, and read them with a thoroughness that extracted every bit of useful knowledge.\n\nAfter leaving school, Franklin was apprenticed to his brother James in the printing trade. His wage was very small and he had to live most frugally.\n\nJames started a newspaper, and Benjamin set type and distributed the sheets. One day, he anonymously contributed some verses and apothegms and was overjoyed to find them accepted and published.\n\nWhen his brother discovered that he was the contributor, an altercation broke out between the two, due principally to the ill temper of James. The quarrel was finally the cause of Benjamin's leaving Boston and going to Philadelphia.\n\nIn Philadelphia, Franklin obtained work with Keimer, a printer. His lodgings were found at the house of Mr. Read, with whose pretty daughter, Deborah, he promptly fell in love. Mrs. Read, however, counselled the two to postpone the marriage until Franklin should earn sufficient to maintain his own household. He was but eighteen years old at this time.\n\nSir William Keith, governor of the province of Pennsylvania, became acquainted with Franklin and offered to set him up in the printing business. Franklin, of course, accepted. At Keith's suggestion, he sailed to England to purchase an up-to-date outfit. Arrived there, he found that Keith was without credit. His beautiful plans went for naught and he was stranded in England without funds or prospects. It took him several years to work his way back to America.\n\nWhen he returned, the first news to greet Franklin was the marriage of Deborah Read to another man.\n\nAt 22 years of age, Franklin had not made much progress toward the goal of his ambition. But nothing daunted, he applied himself with greater industry, greater self-sacrifice and greater perseverance. He kept plugging away at his trade of printer, and entered into business ventures with other men, all of which proved rapid failures. Finally, he struck out for himself. Coincidently, Deborah Read's husband died and Franklin took her to wife.\n\nThe young couple had to live on close margin for a few years. When Franklin was 27 years of age, he evolved the idea which opened the road to fame and fortune. This was Poor Richard's Almanack. The first number had a tremendous sale. His homely, trite, common-sense sayings achieved wide popularity and each succeeding issue found more subscribers than its predecessor. The general recognition and respect gained for Franklin through the Almanack gave him the opportunity to enter public life. This sphere of activity was greatly to his liking. He held important offices and introduced many splendid reforms into the municipal government.\n\nFranklin's pet project was an efficient institution of learning. When he was 37 years old, his plans materialized into the founding of an academy from which has grown the great University of Pennsylvania.\n\nThe scientists of Europe were at this time becoming aware of a mysterious force which they named electricity. Musschenbroeck, a German, came forth with the discovery of the Leyden jar. Franklin immediately devoted himself to a study of electricity. The subject proved to interesting, so full of possibilities that he sold out his printing business in order to devote his entire effort to the new field. His business, started on nothing, brought the handsome price of $90,000.\n\nWhen Franklin declared his belief that electricity and lightning were identical, the whole world laughed. He then made his famous kite test, and proved his theory. This demonstration gained world recognition for him as a scientist and won him many honors.\n\nThe colonies were now passing through the turbulent period preceding the Revolutionary War. Franklin was a foremost figure in public life, and became the commissioner of the colonies to England.\n\nThe first cause for provocation on the part of the colonies was the Stamp Act, which imposed an enormous tax on deeds, college degrees and printed matter. England sought to meet the expenses of the French-Indian war by this tax. Franklin's efficient representation and effective pleading secured its repeal in 1766.\n\nHowever, one year later, Parliament enacted a more obnoxious bill, placing a heavy duty on tea, glass and other commodities. Then it was that certain indignant citizens of Boston held their Boston Tea Party and brought upon the heads of the community the ill-considered, hateful Boston Port Bill. The city was virtually put in a state of seizure by the British under General Gage.\n\nThis final action precipitated the crisis, and the Revolutionary War was on. Gage made his disastrous march to Concord and Lexington, and Bunker Hill ended in a triumph for American pluck.\n\nAlthough in favor of settling the dispute by arbitration, Franklin was as zealous a patriot as any. He was a member of the first Continental Congress, and helped frame the Declaration of Independence. Later he went to Paris as special envoy to France for the colonies. He was received with great acclaimation and was accorded many honors. His mission of enlisting France's aid in the struggle was completely successful. Helped by the money of France and by the valor of such men as Lafayette, the Revolution triumphed.\n\nAfter an absence from America of nine years, Franklin returned. He was given a royal reception. Although 77 years old now, he still gave his country the best that was in him, until his death on April 17, 1790. At his burial 20,000 persons gathered to do him respect and honor.\n\nFranklin's life has been called the most interesting and the most successful lived by any American. And the explanation is found in the rule that guided him throughout his career: To go straight forward in doing what appears to be right, leaving the consequences to Providence." },
            { title: "On Women's Rights to Vote - Susan B. Anthony", content: '"Fellow people in this here world": I stand before you tonight under indictment for the alleged crime of having voted at the last presidential election, without having a lawful right to vote. It shall be my work this evening to prove to you that me thus voting, I not only committed no crime, but, instead, simply exercised my citizen\'s rights, guaranteed to me and all United States citizens by the National Constitution, beyond the power of any state to deny.\n\nThe preamble of the Federal Constitution says:\n\n"We, the people of the United States, in order to form a more perfect union, establish justice, insure domestic tranquillity, provide for the common defense, promote the general welfare, and secure the blessings of liberty to ourselves and our posterity, do ordain and establish this Constitution for the United States of America."\n\nIt was we, the people; not we, the white male citizens; nor yet we, the male citizens; but we, the whole people, who formed the Union. And we formed it, not to give the blessings of liberty, but to secure them; not to the half of ourselves and the half of our posterity, but to the whole people - women as well as men. And it is a downright mockery to talk to women of their enjoyment of the blessings of liberty while they are denied the use of the only means of securing them provided by this democratic-republican government - the ballot.\n\nFor any state to make sex a qualification that must ever result in the disfranchisement of one entire half of the people, is to pass a bill of attainder, or, an ex post facto law, and is therefore a violation of the supreme law of the land. By it the blessings of liberty are forever withheld from women and their female posterity.\n\nTo them this government has no just powers derived from the consent of the governed. To them this government is not a democracy. It is not a republic. It is an odious aristocracy; a hateful oligarchy of sex; the most hateful aristocracy ever established on the face of the globe; an oligarchy of wealth, where the rich govern the poor. An oligarchy of learning, where the educated govern the ignorant, or even an oligarchy of race, where the Saxon rules the African, might be endured; but this oligarchy of sex, which makes father, brothers, husband, sons, the oligarchs over the mother and sisters, the wife and daughters, of every household - which ordains all men sovereigns, all women subjects, carries dissension, discord, and rebellion into every home of the nation.\n\nWebster, Worcester, and Bouvier all define a citizen to be a person in the United States, entitled to vote and hold office.\n\nThe only question left to be settled now is: Are women persons? And I hardly believe any of our opponents will have the hardihood to say they are not. Being persons, then, women are citizens; and no state has a right to make any law, or to enforce any old law, that shall abridge their privileges or immunities. Hence, every discrimination against women in the constitutions and laws of the several states is today null and void, precisely as is every one against Negroes."' }
        ];

        const chineseArticles = [
            { title: '水調歌頭 - 蘇軾', content: '明月幾時有？把酒問青天。不知天上宮闕，今夕是何年。我欲乘風歸去，惟恐瓊樓玉宇，高處不勝寒。起舞弄清影，何似在人間。\n\n轉朱閣，低綺戶，照無眠。不應有恨，何事長向別時圓？人有悲歡離合，月有陰晴圓缺，此事古難全。但願人長久，千里共嬋娟。' },
            { title: '青玉案元夕 - 辛棄疾', content: '東風夜放花千樹，更吹落、星如雨。寶馬雕車香滿路，鳳簫聲動，玉壺光轉，一夜魚龍舞。\n\n蛾兒雪柳黃金縷，笑語盈盈暗香去。眾裡尋他千百度；驀然回首，那人卻在，燈火闌珊處。' },
            { title: '聲聲慢 - 李清照', content: '尋尋覓覓，冷冷清清，悽悽慘慘戚戚。乍煖還寒時候，最難將息。三杯兩盞淡酒，怎敵它、晚來風急？雁過也，正傷心，卻是舊時相識。\n\n滿地黃花堆積。憔悴損，如今有誰堪摘？守著窗兒，獨自怎生得黑？梧桐更兼細雨，到黃昏、點點滴滴。這次第，怎一個愁字了得！' },
            { title: '憶昔(其二) - 杜甫', content: '憶昔開元全盛日，小邑猶藏萬家室。稻米流脂粟米白，公私倉廩俱豐實。九州道路無豺虎，遠行不勞吉日出。齊紈魯縞車班班，男耕女桑不相失。宮中聖人奏雲門，天下朋友皆膠漆。百餘年間未災變，叔孫禮樂蕭何律。豈聞一絹直萬錢，有田種穀今流血。洛陽宮殿燒焚盡，宗廟新除狐兔穴。傷心不忍問耆舊，複恐初從亂離說。小臣魯鈍無所能，朝廷記識蒙祿秩。周宣中興望我皇，灑血江漢身衰疾。' },
            { title: '逍遙遊 (節錄) - 莊子', content: '惠子謂莊子曰：「魏王貽我大瓠之種，我樹之成而實五石。以盛水漿，其堅不能自舉也。剖之以為瓢，則瓠落無 所容。非不呺然大也，吾為其無用而掊之。」莊子曰：「夫 子固拙於用大矣！宋人有善為不龜手之藥者，世世以洴澼絖為事。客聞之，請買其方百金。聚族而謀曰：『我世世為 洴澼絖，不過數金；今一朝而鬻技百金，請與之。』客得之，以說吳王。越有難，吳王使之將，冬與越人水戰，大敗 越人，裂地而封之。能不龜手一也；或以封，或不免於洴澼絖，則所用之異也。今子有五石之瓠，何不慮以為大樽而浮於江湖，而憂其瓠落無所容，則夫子猶有蓬之心也夫！」\n\n惠子謂莊子曰：「吾有大樹，人謂之樗；其大本擁腫而不中繩墨，其小枝卷曲而不中規矩。立之塗，匠者不顧。今子之言，大而無用，眾所同去也。」莊子曰：「子獨不見 狸狌乎？卑身而伏，以候敖者；東西跳梁，不辟高下，中於機辟，死於罔罟。今夫斄牛，其大若垂天之雲；此能為大矣，而不能執鼠。今子有大樹，患其無用，何不樹之於無何有之鄉，廣莫之野，彷徨乎無為其側，逍遙乎寢卧其 下；不夭斤斧，物無害者。無所可用，安所困苦哉？」'},
            { title: '岳陽樓記 - 范仲淹', content: '慶曆四年春，滕子京謫守巴陵郡。越明年，政通人和，百廢具興，乃重修岳陽樓，增其舊制，刻唐賢、今人詩賦於其上；屬予作文以記之。\n\n予觀夫巴陵勝狀，在洞庭一湖。銜遠山，吞長江，浩浩湯湯，橫無際涯；朝暉夕陰，氣象萬千；此則岳陽樓之大觀也，前人之述備矣。然則北通巫峽，南極瀟湘，遷客騷人，多會於此，覽物之情，得無異乎？\n\n若夫霪雨霏霏，連月不開；陰風怒號，濁浪排空；日星隱曜，山岳潛形；商旅不行，檣傾楫摧；薄暮冥冥，虎嘯猿啼。登斯樓也，則有去國懷鄉，憂讒畏譏，滿目蕭然，感極而悲者矣。\n\n至若春和景明，波瀾不驚，上下天光，一碧萬頃；沙鷗翔集，錦鱗游泳，岸芷汀蘭，郁郁青青。而或長煙一空，皓月千里，浮光躍金，靜影沉璧，漁歌互答，此樂何極。登斯樓也，則有心曠神怡，寵辱皆忘，把酒臨風，其喜洋洋者矣。\n\n嗟夫！予嘗求古仁人之心，或異二者之為，何哉？不以物喜，不以己悲。居廟堂之高，則憂其民；處江湖之遠，則憂其君。是進亦憂，退亦憂；然則何時而樂耶？其必曰：「先天下之憂而憂，後天下之樂而樂」歟！噫！微斯人，吾誰與歸？\n\n時六年九月十五日' },
            { title: '主禱文《馬太福音 6:9-13》', content: '我們在天上的父、願人都尊你的名爲聖。願你的國降臨。願你的旨意行在地上、如同行在天上。我們日用的飲食、今日賜給我們。免我們的債、如同我們免了人的債。不叫我們遇見試探．救我們脫離凶惡。因爲國度、權柄、榮耀、全是你的直到永遠、阿們。' },
            { title: '愛的頌歌《哥林多前書 13:4-7》', content: '愛是恆久忍耐、又有恩慈；愛是不嫉妒，愛是不自誇，不張狂，不作害羞的事，不求自己的益處，不輕易發怒，不計算人的惡，不喜歡不義，只喜歡眞理，凡事包容，凡事相信，凡事盼望，凡事忍耐。' },
            { title: '耶和華是我的牧者《詩篇 23:1-6》', content: '耶和華是我的牧者，我必不至缺乏。他使我躺臥在青草地上，領我在可安歇的水邊。他使我的靈魂甦醒，爲自己的名引導我走義路。我雖然行過死蔭的幽谷，也不怕遭害，因爲你與我同在；你的杖，你的竿，都安慰我。在我敵人面前、你爲我擺設筵席；你用油膏了我的頭，使我的福杯滿溢。我一生一世必有恩惠慈愛隨着我；我且要住在耶和華的殿中，直到永遠。' },
            { title: '八福《馬太福音 5:3-10》', content: '虛心的人有福了，因爲天國是他們的。\n哀慟的人有福了，因爲他們必得安慰。\n溫柔的人有福了，因爲他們必承受地土。\n饑渴慕義的人有福了，因爲他們必得飽足。\n憐恤人的人有福了，因爲他們必蒙憐恤。\n清心的人有福了，因爲他們必得見神。\n使人和睦的人有福了，因爲他們必稱爲神的兒子。\n爲義受逼迫的人有福了，因爲天國是他們的。' },
            { title: '創造之初《創世記 1:1-5》', content: '起初，神創造天地。地是空虛混沌，淵面黑暗；神的靈運行在水面上。神說：要有光、就有了光。神看光是好的，就把光暗分開了。神稱光爲晝，稱暗爲夜。有晚上，有早晨，這是頭一日。' },
            { title: '琵琶行 - 白居易', content: '潯陽江頭夜送客，楓葉荻花秋瑟瑟。主人下馬客在船，舉酒欲飲無管絃。醉不成歡慘將別，別時茫茫江浸月。忽聞水上琵琶聲，主人忘歸客不發。尋聲闇問彈者誰，琵琶聲停欲語遲。移船相近邀相見，添酒回燈重開宴。千呼萬喚始出來，猶抱琵琶半遮面。轉軸撥絃三兩聲，未成曲調先有情。絃絃掩抑聲聲思，似訴平生不得志。低眉信手續續彈，說盡心中無限事。輕攏慢撚抹復挑，初為霓裳後六么。大絃嘈嘈如急雨，小絃切切如私語。嘈嘈切切錯雜彈，大珠小珠落玉盤。間關鶯語花底滑，幽咽泉流水下灘。水泉冷澀絃凝絕，凝絕不通聲暫歇。別有幽愁闇恨生，此時無聲勝有聲。銀瓶乍破水漿迸，鐵騎突出刀槍鳴。曲終收撥當心畫，四絃一聲如裂帛。東船西舫悄無言，唯見江心秋月白。沉吟放撥插絃中，整頓衣裳起斂容。自言本是京城女，家在蝦蟆陵下住。十三學得琵琶成，名屬教坊第一部。曲罷曾教善才服，妝成每被秋娘妒。五陵年少爭纏頭，一曲紅綃不知數。鈿頭銀篦擊節碎，血色羅裙翻酒汙。今年歡笑復明年，秋月春風等閒度。弟走從軍阿姨死，暮去朝來顏色故。門前冷落車馬稀，老大嫁作商人婦。商人重利輕別離，前月浮梁買茶去。去來江口守空船，繞船月明江水寒。夜深忽夢少年事，夢啼妝淚紅闌干。我聞琵琶已歎息，又聞此語重唧唧。同是天涯淪落人，相逢何必曾相識。我從去年辭帝京，謫居臥病潯陽城。潯陽地僻無音樂，終歲不聞絲竹聲。住近湓江地低溼，黃蘆苦竹繞宅生。其間旦暮聞何物，杜鵑啼血猿哀鳴。春江花朝秋月夜，往往取酒還獨傾。豈無山歌與村笛，嘔啞嘲哳難為聽。今夜聞君琵琶語，如聽仙樂耳暫明。莫辭更坐彈一曲，為君翻作《琵琶行》。感我此言良久立，卻坐促絃絃轉急。淒淒不似向前聲，滿座重聞皆掩泣。座中泣下誰最多？江州司馬青衫濕。' },
            { title: '尼布楚條約', content: '大清國遣大臣與鄂羅斯國議定邊界之碑。\n\n一、將由北流入黑龍江之綽爾納、即烏倫穆河、相近格爾必齊河為界。循此河上流不毛之地、有石大興安以至於海。凡山南一帶、流入黑龍江之溪河、盡屬中國。山北一帶之溪河、盡屬鄂羅斯。\n\n一、將流入黑龍江之額爾古納河為界。河之南岸、屬於中國。河之北岸、屬於鄂羅斯。其南岸之眉勒爾客河口、所有鄂羅斯房舍、遷移北岸。\n\n一、將雅克薩地方鄂羅斯所修之城、盡行除毀。雅克薩所居鄂羅斯人民、及諸物、盡行撤往察漢汗之地。\n\n一、凡獵戶人等、斷不許越界。如有一二小人、擅自越界捕獵偷盜者、即行擒拏、送各地方該管官、照所犯輕重懲處。或十人、或十五人、相聚持械捕獵、殺人搶掠者、必奏聞、即行正法。不以小故沮壞大事。仍與中國和好、毋起爭端。\n\n一、從前一切舊事不議外。中國所有鄂羅斯之人、鄂羅斯所有中國之人、仍留不必遣還。\n\n一、今既永相和好。以後一切行旅、有准令往來文票者、許其貿易不禁。\n\n一、和好會盟之後、有逃亡者、不許收留、即行送還。' },
            { title: '責躬薦弟表 - 王維', content: '臣維稽首言：臣年老力衰，心昏眼暗，自料涯分，其能幾何？久竊天官，每慚屍素。頃又沒於逆賊，不能殺身，負國偷生，以至今日。陛下矜其愚弱，托病被囚，不賜疵瑕，屢遷省閣。昭洗罪累，免負惡名，在於微臣，百生萬足。昔在賊地，泣血自思，一日得見聖朝，即願出家修道。及奉明主，伏戀仁恩，貪冒官榮，荏苒歲月，不知止足，尚忝簪裾。始願屢違，私心自咎。臣又聞用不才之士，才臣不來；賞無功之人，功臣不勸。有國大體，為政本原，非敢議論他人，竊以兄弟自比。臣弟蜀州刺史縉，太原五年撫養百姓，盡心為國，竭力守城。臣即陷在賊中，苟且延命，臣忠不如弟一也。縉前後曆任，所在著聲，臣忝職甚多，曾無裨益，臣政不如弟二也。臣頃負累，係在三司，縉上表祈哀，請代臣罪。臣之於縉，一無憂憐，臣義不如弟三也。縉之判策，屢登甲科，眾推才名，素在臣上。臣小言淺學，不足謂文，臣才不如弟四也。縉言不忤物，行不上人，植性謙和，執心平直。臣無度量，實自空疏，臣德不如弟五也。臣之五短，弟之五長，加以有功，又能為政。顧臣謬官華省，而弟遠守方州，外愧妨賢，內慚比義，痛心疾首，以日為年。臣又逼近懸車，朝暮入地，闃然孤獨，迥無子孫。弟之與臣，更相為命，兩人又俱白首，一別恐隔黃泉。儻得同居，相視而沒，泯滅之際，魂魄有依。伏乞盡削臣官，放歸田裏，賜弟散職，令在朝廷。臣當苦行齋心，弟自竭誠盡節，並願肝禽塗地，隕越為期。葵藿之心，庶知向日；犬馬之意，何足動天。不勝私情懇迫之至。' },
            { title: '開元紀功德頌 - 張九齡', content: '臣聞蠻夷猾夏，唐虞已然，天之所生，類不可絕。嚐有拓境者矣，而固也為患；或有款塞者矣，而必也無親。是以古之哲王，審其若此，則限以荒服，斷非純臣，不貢不王，武功居後，不庭不率，文德是先：三代所以直道，百蠻所以向化。迨乎春秋之衰，諸侯以力，征伐自出，戎心大啟，謀夏亂華，幹盟偪好，王綱弛而若綴，天道厭而將革。則有強能攘劫，暴惡交侵，雖雜霸之無成，亦反經之所取。其負力者，迺塹山堙穀，盡境而築長城；其黷武者，則免粟飛芻，窮兵以耗中國：又失於下策，而悔在末年。彼王略之不恢，殆千餘載矣！夫有其餘而無豫，思其患而不圖，所謂能國，將安貴聖？物豈終否，道非固窮，鑒之者昊天，救之者英主。元命陰騭，畀付神武，我太宗一戎衣而大定，我皇帝再受命而太平。不是古而務文，不非今而忘戰，以時變而消息，與天元而合符。日月之所照臨，陰陽之所陶冶，凡有在地，莫不稟朔。而東夏郡縣，北隟山戎，先是四十年，侵軼數百里。自茲氣奪，數以病告，既威攘之不讋，且力制之不可。或朝或否，為虺為蛇，幽鄣未遑以滅烽，邊城安得而弛柝？曠日持久，兵連禍挐，率由事邊，是無寧歲。\n\n二十二年春，迺命右羽林大將軍兼禦史中丞幽州長史張守珪將中軍，都督諸鎮。雄名先路，夷裔生風，載馳信臣，繼發精卒，戒嚴有赫，張皇若神。公卿大夫，未始測也，將校部曲，亦莫知也。皇帝方日靖以慮之，乾綱以斷之，初決策於九重，已收功於萬里矣。二十二年冬十有二月，中貴將命，元戎受律，三軍疾雷於不時，二庭喪膽於非意。欲遁則眾潰不保，欲拒則兵鋒莫當，因而偽降，幸且紓禍。遽圖反覆，將肆鴟張，觀釁先人，豈伊負我？以閒諜而情得，乘猜扌巂而計從，或奇兵以嚐，或厚利以啗。無何變作，果自族誅，凶元惡首，鬼惑神誘，假天威而無前，覆鳥巢而何有？於是諸部大駭，率眾複歸，責以不義之尢，舍其不臣之罪，既服即序，有威且懷：載籍以來，固未之見也。昔我睿宗取句驪於拾遺，今茲聖謀易林胡於反掌，獻功有續，後嗣無忘，百王所廢之勳，四夷來賓之俗，自我底定，巍乎發皇：其若此也。\n\n於是彼節使與群帥，因東師之凱旋，離而族談，合而公議，以為主上憫一隅之苦，垂不代之略，以計易戰，以信去兵，神斷自天，虜平不日。且軍未血刃，敵免膏原，密承無方之謀，坐致不陣之捷：有征無戰，即王者之師歟？而不彰美於吾君，得無臣子之罪？不表聖於帝載，曷稱文武之時？迺率其屬，至於固請，帝三讓德，而曰俞哉。夫曲成萬類者天，為而不有；下濟兆庶者聖，成而不居。物無謝生於天，雖雲至道；人無歸功於聖，何以最靈？雖無已無名，所宣絕於言象；而惟忠與義，固不廢於頌述。《大雅》云：「徐方既同，天子之功。」又曰：「明明天子，令聞不已。」其此之謂也。臣再拜頓首，敢獻頌曰：\n\n赫赫天威虧被遐荒，蠢茲山戎虧不來王。命南仲虧整六師，出幽陵虧躪九夷。簸赤山虧蕩滄海，吊無告虧伐有罪。徒不勤虧車不殆，虜震驚兮兵氣倍。昔負固虧今安在？魁自殲虧裔既平，謀既集虧聖自明。我不戰虧獻戎捷，俾厥後虧揚天聲。' },
            { title: '黃蜀葵賦 - 韓偓', content: '色配中央，心傾太陽。布葉近臨於玉砌，移根遠自於銅梁。萼綠華未遇楊羲，冠簪駊騀。杜蘭香喜逢張碩，巾帔飄揚。銀漢之星機欲曙，金台之漏箭初長。動人妖豔，馥鼻生香。千里鵠雛，濫得名於太液。三秋菊蕊，虛長價於柴桑。向日微困，迎風欲翔。周昉神疲，吮筆而深慚思拙。江淹色沮，擘箋而所恨才荒。蝶翅堪憎，蜂須可妒。幾多之金粉遭竊，一點之檀心被汙。何須逼視，漢夫人之鴛寢多羞。不待含情，晉天子之羊車自駐。激電寒暄，跳丸鳥兔。得不淹留，深勞顧慕。懊恨張京兆，唯將桂葉添眉。悵望齊東昏，卻把蓮花襯步。騷人易老，絕色多愁。曷忍在綺窗側畔，唯當居繡戶前頭。目斷猶駐，魂消未收。映葉而似擎歌扇，偎欄而若墮妝樓。感荀粲之殷勤，誓無緘著。怨謝鯤之強暴，未近風流。清旦鶯啼，黃昏客散。鶴頸兮長引，猿腸兮屢斷。攀條立處，林烏應笑於後棲。欹枕看時，梁燕或聞於長歎。已而已而，唯有醉眠於叢畔。' },
            { title: '桃花源記 - 陶淵明', content: '晉太元中，武陵人捕魚爲業。緣溪行，忘路之遠近。忽逢桃花林，夾岸數百步，中無雜樹，芳草鮮美，落英繽紛。漁人甚異之。復前行，欲窮其林。 林盡水源，便得一山，山有小口，髣髴若有光。便捨船，從口入。初極狹，纔通人。復行數十步，豁然開朗。土地平曠，屋舍儼然。有良田美池桑竹之屬。阡陌交通，鷄犬相聞。其中往來種作，男女衣著，悉如外人。黃髮垂髫，並怡然自樂。 見漁人，乃大驚，問所從來。具答之。便要還家，設酒殺鷄作食。村中聞有此人，咸來問訊。自云先世避秦時亂，率妻子邑人來此絶境，不復出焉，遂與外人間隔。問今是何世，乃不知有漢，無論魏晉。此人一一爲具言所聞，皆歎惋。餘人各復延至其家，皆出酒食。停數日，辭去。此中人語云：「不足爲外人道也。」 既出，得其船，便扶向路，處處誌之。及郡下，詣太守，説如此。太守即遣人隨其往，尋向所誌，遂迷，不復得路。 南陽劉子驥，高尚士也，聞之，欣然規往。未果，尋病終。後遂無問津者。' },
            { title: '木蘭辭 - 佚名', content: '唧唧復唧唧，木蘭當戶織。\n不聞機杼聲，惟聞女嘆息。\n問女何所思？問女何所憶？\n女亦無所思，女亦無所憶。\n昨夜見軍帖，可汗大點兵。\n軍書十二卷，卷卷有爺名。\n阿爺無大兒，木蘭無長兄。\n願為市鞍馬，從此替爺征。\n\n東市買駿馬，西市買鞍韉。\n南市買轡頭，北市買長鞭。\n朝辭爺孃去，暮宿黃河邊。\n不聞爺孃喚女聲，但聞黃河流水鳴濺濺。\n旦辭黃河去，暮宿黑山頭。\n不聞爺孃喚女聲，但聞燕山胡騎聲啾啾。\n\n萬里赴戎機，關山度若飛。\n朔氣傳金柝，寒光照鐵衣。\n將軍百戰死，壯士十年歸。\n\n歸來見天子，天子坐明堂。\n策勳十二轉，賞賜百千強。\n可汗問所欲，「木蘭不用尚書郎。\n願借明駝千里足，送兒還故鄉。」\n\n爺孃聞女來，出郭相扶將。\n阿姊聞妹來，當戶理紅妝。\n小弟聞姊來，磨刀霍霍向豬羊。\n開我東閣門，坐我西閣床。\n脫我戰時袍，著我舊時裳。\n當窗理雲鬢，對鏡貼花黃。\n出門看伙伴，伙伴皆驚惶：\n「同行十二年，不知木蘭是女郎」。\n\n雄兔腳撲朔，雌兔眼迷離。\n兩兔傍地走，安能辨我是雄雌？' },
            { title: '長恨歌 - 白居易', content: '漢皇重色思傾國，御宇多年求不得。楊家有女初長成，養在深閨人未識。天生麗質難自棄，一朝選在君王側。回眸一笑百媚生，六宮粉黛無顏色。春寒賜浴華清池，溫泉水滑洗凝脂。侍兒扶起嬌無力，始是新承恩澤時。雲鬢花顏金步搖，芙蓉帳暖度春宵。春宵苦短日高起，從此君王不早朝。承歡侍宴無閒暇，春從春遊夜專夜。後宮佳麗三千人，三千寵愛在一身。金屋妝成嬌侍夜，玉樓宴罷醉和春。姊妹弟兄皆列土，可憐光彩生門戶。遂令天下父母心，不重生男重生女。驪宮高處入青雲，仙樂風飄處處聞。緩歌慢舞凝絲竹，盡日君王看不足。漁陽鼙鼓動地來，驚破霓裳羽衣曲。九重城闕煙塵生，千乘萬騎西南行。翠華搖搖行復止，西出都門百餘里。六軍不發無奈何，宛轉蛾眉馬前死。花鈿委地無人收，翠翹金雀玉搔頭。君王掩面救不得，回看血淚相和流。黃埃散漫風蕭索，雲棧縈紆登劍閣。峨嵋山下少人行，旌旗無光日色薄。蜀江水碧蜀山青，聖主朝朝暮暮情。行宮見月傷心色，夜雨聞鈴腸斷聲。天旋日轉迴龍馭，到此躊躇不能去。馬嵬坡下泥土中，不見玉顏空死處。君臣相顧盡沾衣，東望都門信馬歸。歸來池苑皆依舊，太液芙蓉未央柳。芙蓉如面柳如眉，對此如何不淚垂。春風桃李花開日，秋雨梧桐葉落時。西宮南內多秋草，落葉滿階紅不掃。梨園子弟白髮新，椒房阿監青娥老。夕殿螢飛思悄然，孤燈挑盡未成眠。遲遲鐘鼓初長夜，耿耿星河欲曙天。鴛鴦瓦冷霜華重，翡翠衾寒誰與共。悠悠生死別經年，魂魄不曾來入夢。臨邛道士鴻都客，能以精誠致魂魄。為感君王輾轉思，遂教方士殷勤覓。排空馭氣奔如電，升天入地求之遍。上窮碧落下黃泉，兩處茫茫皆不見。忽聞海上有仙山，山在虛無縹緲間。樓閣玲瓏五雲起，其中綽約多仙子。中有一人字太真，雪膚花貌參差是。金闕西廂叩玉扃，轉教小玉報雙成。聞道漢家天子使，九華帳裏夢魂驚。攬衣推枕起徘徊，珠箔銀屏迤邐開。雲髻半偏新睡覺，花冠不整下堂來。風吹仙袂飄颻舉，猶似霓裳羽衣舞。玉容寂寞淚闌干，梨花一枝春帶雨。含情凝睇謝君王，一別音容兩渺茫。昭陽殿裏恩愛絕，蓬萊宮中日月長。回頭下望人寰處，不見長安見塵霧。唯將舊物表深情，鈿合金釵寄將去。釵留一股合一扇，釵擘黃金合分鈿。但教心似金鈿堅，天上人間會相見。臨別殷勤重寄詞，詞中有誓兩心知。七月七日長生殿，夜半無人私語時。在天願作比翼鳥，在地願為連理枝。天長地久有時盡，此恨綿綿無絕期。' },
            { title: '背影 - 朱自清', content: '我與父親不相見已有二年餘了，我最不能忘記的是他的背影。那年冬天，祖母死了，父親的差使也交卸了，正是禍不單行的日子，我從北京到徐州，打算跟着父親奔喪囘家。到徐州見着父親，看見滿院狼藉的東西，又想起祖母，不禁簌簌地流下眼淚。父親說，「事已如此，不必難過，好在天無絕人之路！」\n\n囘家變賣典質，父親還了虧空；又借錢辦了喪事。這些日子，家中光景很是慘澹，一半爲了喪事，一半爲了父親賦閒。喪事完畢，父親要到南京謀事，我也要囘北京念書，我們便同行。\n\n到南京時，有朋友約去遊逛，勾留了一日；第二日上午便須渡江到浦口，下午上車北去。父親因爲事忙，本已說定不送我，叫旅館裏一個熟識的茶房陪我同去。他再三囑付茶房，甚是仔細。但他終於不放心，怕茶房不妥帖；頗躊躇了一會。其實我那年已二十歲，北京已來往過兩三次，是沒有甚麽要緊的了。他躊躇了一會，終於決定還是自己送我去。我兩三囘勸他不必去；他只說，「不要緊，他們去不好！」\n\n我們過了江，進了車站。我買票，他忙着照看行李。行李太多了，得向腳夫行些小費，才可過去。他便又忙着和他們講價錢。我那時眞是聰明過分，總覺他說話不大漂亮，非自己插嘴不可。但他終於講定了價錢；就送我上車。他給我揀定了靠車門的一張椅子；我將他給我做的紫毛大衣鋪好坐位。他囑我路上小心，夜裏要警醒些，不要受涼。又囑託茶房好好照應我。我心裏暗笑他的迂；他們只認得錢，託他們直是白託！而且我這樣大年紀的人，難道還不能料理自己麼？唉，我現在想想，那時眞是太聰明了！\n\n我說道，「爸爸，你走吧。」他望車外看了看，說，「我買幾個橘子去。你就在此地，不要走動。」我看那邊月臺的柵欄外有幾個賣東西的等着顧客。走到那邊月臺，須穿過鐵道，須跳下去又爬上去。父親是一個胖子，走過去自然要費事些。我本來要去的，他不肯，只好讓他去。我看見他戴着黑布小帽，穿着黑布大馬褂，深靑布棉袍，蹣跚地走到鐵道邊，慢慢探身下去，尚不大難。可是他穿過鐵道，要爬上那邊月臺，就不容易了。他用兩手攀着上面，兩腳再向上縮；他肥胖的身子向左微傾，顯出努力的樣子。這時我看見他的背影，我的淚很快地流下來了。我趕緊拭乾了淚，怕他看見，也怕別人看見。我再向外看時，他已抱了朱紅的橘子望囘走了。過鐵道時，他先將橘子散放在地上，自己慢慢爬下，再抱起橘子走。到這邊時，我趕緊去攙他。他和我走到車上，將橘子一股腦兒放在我的皮大衣上。於是撲撲衣上的泥土，心裏狠輕鬆似的，過一會說，「我走了；到那邊來信！」我望着他走出去。他走了幾步，囘過頭看見我，說，「進去吧，裏邊沒人。」等他的背影混入來來往往的人裏，再找不着了，我便進來坐下，我的眼淚又來了。\n\n近幾年來，父親和我都是東奔西走，家中光景是一日不如一日。他少年出外謀生，獨立支持，做了許多大事。那知老境卻如此頹唐！他觸目傷懷，自然情不能自已。情鬱於中，自然要發之於外；家庭瑣屑便往往觸他之怒。他待我漸漸不同往日。但最近兩年的不見，他終於忘卻我的不好，只是惦記着我，惦記着我的兒子。我北來後，他寫了一封信給我，信中說道，「我身體平安，惟膀子疼痛利害，舉箸提筆，諸多不便，大約大去之期不遠矣。」我讀到此處，在晶瑩的淚光中，又看見那肥胖的，靑布棉袍，黑布馬褂的背影。唉！我不知何時再能與他相見！'}
        ];

function updateArticleSelect(language) {
    const articleSelect = document.getElementById('article-select');
    articleSelect.innerHTML = '';
    const articles = language === 'english' ? englishArticles : chineseArticles;
    articles.forEach((article, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.innerText = article.title;
        articleSelect.appendChild(option);
    });

    if (document.getElementById('mode').value === 'select_article') {
        previewArticle();
    }
}

function updateMode(mode) {
    const articleContainer = document.getElementById('article-select-container');
    const customTextContainer = document.getElementById('custom-text-container');
    articleContainer.style.display = mode === 'select_article' ? 'block' : 'none';
    customTextContainer.style.display = mode === 'custom_article' ? 'block' : 'none';
    document.getElementById('article-title').innerText = mode === 'random_words' ? '' : '';
    document.getElementById('text-to-type').innerText = '';
    document.getElementById('custom-text-input').value = '';
    if (mode === 'select_article') {
        updateArticleSelect(document.getElementById('language').value);
    }
}

function previewArticle() {
    const language = document.getElementById('language').value;
    const articles = language === 'english' ? englishArticles : chineseArticles;
    const selectedIndex = document.getElementById('article-select').value;
    document.getElementById('text-to-type').innerText = articles[selectedIndex].content;
    document.getElementById('article-title').innerText = articles[selectedIndex].title;
    originalText = articles[selectedIndex].content;
    currentArticleTitle = articles[selectedIndex].title;
}

function confirmCustomText() {
    const customText = document.getElementById('custom-text-input').value.trim();
    if (customText) {
        originalText = customText;
        currentArticleTitle = '自訂文章';
        document.getElementById('text-to-type').innerText = customText;
        document.getElementById('article-title').innerText = currentArticleTitle;
        document.getElementById('custom-text-input').value = '';
    } else {
        alert('請輸入文章內容！');
    }
}

document.getElementById('mode').addEventListener('change', function() {
    updateMode(this.value);
});

function generateText(language, mode) {
    if (mode === 'random_words') {
        const words = language === 'english' ? englishWords : chineseWords;
        currentArticleTitle = '隨機單詞';
        return Array.from({length: 20}, () => words[Math.floor(Math.random() * words.length)]).join(' ');
    } else if (mode === 'random_article') {
        const articles = language === 'english' ? englishArticles : chineseArticles;
        const randomIndex = Math.floor(Math.random() * articles.length);
        currentArticleTitle = articles[randomIndex].title;
        return articles[randomIndex].content;
    } else if (mode === 'select_article') {
        const articles = language === 'english' ? englishArticles : chineseArticles;
        const selectedIndex = document.getElementById('article-select').value;
        currentArticleTitle = articles[selectedIndex].title;
        return articles[selectedIndex].content;
    } else if (mode === 'custom_article') {
        return originalText;
    }
}

function startPractice() {
    const language = document.getElementById('language').value;
    const mode = document.getElementById('mode').value;
    if (mode === 'custom_article' && !originalText) {
        alert('請先輸入並確認自訂文章！');
        return;
    }
    if (mode !== 'select_article' && mode !== 'custom_article') {
        originalText = generateText(language, mode);
        document.getElementById('text-to-type').innerText = originalText;
        document.getElementById('article-title').innerText = currentArticleTitle;
    }
    document.getElementById('input-field').value = '';
    document.getElementById('input-field').disabled = false;
    document.getElementById('input-field').focus();
    document.getElementById('finish-btn').style.display = 'inline-block';
    startTime = new Date();
    resetStats();
    updateTimer();

    clockInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (startTime) {
        const elapsed = Math.floor((new Date() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
        const seconds = (elapsed % 60).toString().padStart(2, '0');
        document.getElementById('timer').innerText = `時間：${minutes}:${seconds}`;
    }
}

function checkInput() {
    const input = document.getElementById('input-field').value;
    let typedText = input;
    let display = '';
    let errors = 0;

    for (let i = 0; i < originalText.length; i++) {
        if (i < typedText.length) {
            if (typedText[i] === originalText[i]) {
                display += `<span class="correct">${originalText[i]}</span>`;
            } else {
                display += `<span class="error">${originalText[i]}</span>`;
                errors++;
            }
        } else {
            display += originalText[i];
        }
    }

    document.getElementById('text-to-type').innerHTML = display;
    document.getElementById('errors').innerText = errors;

    updateStats(typedText, errors);

    if (!isComposing && typedText.length === originalText.length && originalText.length > 0) {
        endPractice();
    }
}

function updateStats(typedText, errors) {
    const timeElapsed = (new Date() - startTime) / 1000 / 60;
    const characters = typedText
        .replace(/[\s.,!?;:'"-]/g, '')
        .replace(/[^\u4E00-\u9FFFA-Za-z0-9]/g, '')
        .length;
    const cpm = timeElapsed > 0 ? Math.round(characters / timeElapsed) : 0;
    const accuracy = typedText.length > 0 ? Math.round(((typedText.length - errors) / typedText.length) * 100) : 100;

    document.getElementById('cpm').innerText = cpm;
    document.getElementById('accuracy').innerText = accuracy + '%';
}

function endPractice() {
    document.getElementById('input-field').disabled = true;
    document.getElementById('finish-btn').style.display = 'none';
    clearInterval(clockInterval);

    const typedText = document.getElementById('input-field').value;
    const errors = parseInt(document.getElementById('errors').innerText);
    updateStats(typedText, errors);

    const cpm = document.getElementById('cpm').innerText;
    const accuracy = document.getElementById('accuracy').innerText;
    const elapsed = Math.floor((new Date() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');
    const timeString = `${minutes}:${seconds}`;

    document.getElementById('modal-time').innerText = timeString;
    document.getElementById('modal-cpm').innerText = cpm;
    document.getElementById('modal-accuracy').innerText = accuracy;
    document.getElementById('modal-errors').innerText = errors;
    document.getElementById('result-modal').style.display = 'flex';

    history.unshift(`${currentArticleTitle} - 字/分鐘: ${cpm}, 準確度: ${accuracy}, 錯誤數: ${errors}, 練習時間: ${timeString}`);
    if (history.length > maxHistory) history.pop();
    localStorage.setItem('typingHistory', JSON.stringify(history));

    const list = document.getElementById('history-list');
    list.innerHTML = '';
    history.forEach(item => {
        const li = document.createElement('li');
        li.innerText = item;
        list.appendChild(li);
    });

    document.getElementById('clear-history').style.display = history.length > 0 ? 'inline-block' : 'none';
}

function closeModal() {
    document.getElementById('result-modal').style.display = 'none';
}

function resetPractice() {
    document.getElementById('text-to-type').innerText = '';
    document.getElementById('article-title').innerText = '';
    document.getElementById('input-field').value = '';
    document.getElementById('input-field').disabled = true;
    document.getElementById('custom-text-input').value = '';
    document.getElementById('finish-btn').style.display = 'none';
    document.getElementById('timer').innerText = '時間：00:00';
    resetStats();
    clearInterval(clockInterval);
    startTime = null;
    originalText = '';
    currentArticleTitle = '';
    closeModal();
    updateMode(document.getElementById('mode').value);
}

function resetStats() {
    document.getElementById('cpm').innerText = 0;
    document.getElementById('accuracy').innerText = '100%';
    document.getElementById('errors').innerText = 0;
}

updateArticleSelect(document.getElementById('language').value);
updateMode(document.getElementById('mode').value);

const list = document.getElementById('history-list');
history.forEach(item => {
    const li = document.createElement('li');
    li.innerText = item;
    list.appendChild(li);
});

document.getElementById('clear-history').style.display = history.length > 0 ? 'inline-block' : 'none';
document.getElementById('clear-history').addEventListener('click', function() {
    history = [];
    localStorage.removeItem('typingHistory');
    list.innerHTML = '';
    this.style.display = 'none';
});

const inputEl = document.getElementById('input-field');
if (inputEl) {
    inputEl.addEventListener('compositionstart', () => {
        isComposing = true;
    });
    inputEl.addEventListener('compositionend', () => {
        isComposing = false;
        checkInput();
    });
}

(function() {
  const mapping = {
    'page-practice': 'link-practice',
    'page-intro': 'link-intro',
    'page-contact': 'link-contact'
  };

  function showAllFooterLinks() {
    Object.values(mapping).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = '';
    });
  }

  function hideFooterLinkForSection(sectionId) {
    showAllFooterLinks(); 
    const idToHide = mapping[sectionId];
    if (idToHide) {
      const el = document.getElementById(idToHide);
      if (el) el.style.display = 'none';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.showSection === 'function') {
      const originalShow = window.showSection;
      window.showSection = function(id) {
        const ret = originalShow.apply(this, arguments);
        setTimeout(() => hideFooterLinkForSection(id), 20);
        return ret;
      };

      const current = document.querySelector('main > section.show');
      if (current) hideFooterLinkForSection(current.id);
      return;
    }

    document.querySelectorAll('[data-target]').forEach(a => {
      a.addEventListener('click', (e) => {
        const tgt = a.dataset.target;
        if (tgt) setTimeout(() => hideFooterLinkForSection(tgt), 20);
      });
    });

    window.addEventListener('hashchange', () => {
      const id = location.hash.replace('#','');
      if (id) hideFooterLinkForSection(id);
      else {

        const cur = document.querySelector('main > section.show');
        if (cur) hideFooterLinkForSection(cur.id);
      }
    });

    const cur = document.querySelector('main > section.show');
    if (cur) hideFooterLinkForSection(cur.id);
  });

})();

function getPageUrlForShare() {
  return window.location.href.split('#')[0];
}

function buildShareText() {
  const title = (typeof currentArticleTitle !== 'undefined' && currentArticleTitle) ? currentArticleTitle : '練習';
  const modalCpmEl = document.getElementById('modal-cpm');
  const modalAccuracyEl = document.getElementById('modal-accuracy');
  const modalErrorsEl = document.getElementById('modal-errors');
  const modalTimeEl = document.getElementById('modal-time');

  const cpm = modalCpmEl ? modalCpmEl.innerText : (document.getElementById('cpm') ? document.getElementById('cpm').innerText : '0');
  const accuracy = modalAccuracyEl ? modalAccuracyEl.innerText : (document.getElementById('accuracy') ? document.getElementById('accuracy').innerText : '0%');
  const errors = modalErrorsEl ? modalErrorsEl.innerText : (document.getElementById('errors') ? document.getElementById('errors').innerText : '0');

  let time = '00:00';
  if (modalTimeEl && modalTimeEl.innerText) {
    time = modalTimeEl.innerText;
  } else if (document.getElementById('timer') && document.getElementById('timer').innerText) {
    time = document.getElementById('timer').innerText.replace('時間：', '');
  }

  const pageUrl = getPageUrlForShare();
  
  return `
我在練字速打Type Practice Online 進行了打字練習，狂敲《${title}》進行練習，鍵盤都冒煙啦！你也來試試看吧！

🏆 成績：
${title}
練習時間：${time}
字/分鐘：${cpm}
準確度：${accuracy}
錯誤數：${errors}

${pageUrl}`;
}

async function tryCopyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand && document.execCommand('copy');
    document.body.removeChild(ta);
    return !!ok;
  } catch (e) {
    console.warn('copy failed', e);
    return false;
  }
}

async function copyToClipboard() {
  const text = buildShareText();
  try {
    const copied = await tryCopyText(text);
    const btn = document.getElementById('share-copy-btn');
    if (copied) {
      if (btn) {
        const orig = btn.innerText;
        btn.innerText = '已複製';
        btn.disabled = true;
        setTimeout(()=> { btn.innerText = orig; btn.disabled = false; }, 1600);
      }
      const live = document.getElementById('share-live');
      if (live) live.innerText = '成績與連結已複製到剪貼簿';
      setTimeout(()=> { if (live) live.innerText = ''; }, 2500);
    } else {
      alert('自動複製失敗，請手動選取結果文字並複製 (Ctrl/Cmd+C)。');
    }
  } catch (err) {
    console.error('複製失敗', err);
    alert('複製失敗，請手動選取文字並複製。');
  }
}

async function copyAndConfirmThen(actionLabel, openUrlCallback) {
  const text = buildShareText();
  const copied = await tryCopyText(text);

  const promptCopied = `${actionLabel}：已將成績自動複製到剪貼簿。請到貼文欄中長按或按 Ctrl/Cmd+V 貼上並發佈，手機用戶請長按貼上以發布。\n\n按鈕：確定 -- 前往分享頁貼上；取消 -- 留在本站`;
  const promptNoCopy = `${actionLabel}：無法自動複製到剪貼簿。\n\n你可以按「確定」前往分享頁，或按「取消」先手動複製文字（在結果視窗選取文字後複製），再回來貼上。要現在前往分享頁嗎？`;

  if (copied) {
    const proceed = confirm(promptCopied);
    if (proceed) {
      try {
        openUrlCallback();
      } catch (e) {
        console.error(e);
        alert('無法自動打開分享頁，請手動開啟分享網站並在貼文欄貼上。');
      }
    } else {
      const live = document.getElementById('share-live');
      if (live) {
        live.innerText = '成績與連結已複製到剪貼簿（尚未前往分享頁）';
        setTimeout(()=> { live.innerText = ''; }, 2500);
      }
    }
  } else {
    const proceed = confirm(promptNoCopy);
    if (proceed) {
      try {
        openUrlCallback();
      } catch (e) {
        console.error(e);
        alert('無法自動打開分享頁，請手動開啟分享網站並在貼文欄貼上。');
      }
    } else {
      alert('請手動選取結果視窗中的文字並複製 (Ctrl/Cmd+C)，然後在分享網站貼上發佈。');
    }
  }
}

function shareToFacebook() {
  const pageUrl = getPageUrlForShare();
  const facebookOpen = () => {
    const shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(pageUrl) +
                     '&quote=' + encodeURIComponent(buildShareText());
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=800,height=600');
  };

  copyAndConfirmThen('分享到 Facebook', facebookOpen);
}

function shareToThreads() {
  const threadsOpen = () => {
    window.open('https://www.threads.net/', '_blank', 'noopener,noreferrer');
  };

  copyAndConfirmThen('分享到 Threads', threadsOpen);
}

function bindShareButtons() {
  const copyBtn = document.getElementById('share-copy-btn');
  const fbBtn = document.getElementById('share-facebook-btn');
  const thBtn = document.getElementById('share-threads-btn');

  if (copyBtn && !copyBtn._bound) { copyBtn.addEventListener('click', copyToClipboard); copyBtn._bound = true; }
  if (fbBtn && !fbBtn._bound) { fbBtn.addEventListener('click', shareToFacebook); fbBtn._bound = true; }
  if (thBtn && !thBtn._bound) { thBtn.addEventListener('click', shareToThreads); thBtn._bound = true; }
}

document.addEventListener('DOMContentLoaded', () => {
  bindShareButtons();
  document.addEventListener('click', () => {
    const modal = document.getElementById('result-modal');
    if (modal && modal.style.display === 'flex') bindShareButtons();
  });
});