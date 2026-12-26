# N3 kanji data, written for this workbook.
# 367 kanji: the kanji of common N3 study lists. None of them is in the N5 or N4 book.
# Line format:  kanji | meaning | ON readings | KUN readings | example words | tip (optional)
#   ON:    "キョウ; ケイ" or "-"                (katakana; romaji is added by parse())
#   KUN:   "はや(い) = early; ..."              ("-" when none is taught here)
#   words: "早い はやい = early; ..."           (exactly three)
# Romaji: Hepburn, long vowels written ou / uu / ii, as on hiragana-chart.com.
# Readings checked against KANJIDIC, example words against JMdict (both EDRDG).

PARTS = [
    ("People and family", "夫妻婦娘彼君祖老若皆達客師徒民婚"),
    ("The body", "耳首頭顔歯指腹背髪息面"),
    ("Health and rest", "痛疲寝眠薬吸冷熱"),
    ("Feelings", "感情想念愛喜笑悲怒怖恐恥苦幸福"),
    ("Wishes and choices", "好望欲願求夢選決定迷"),
    ("Thinking and knowing", "覚忘識疑察解論説認判信否誤"),
    ("Talking and asking", "申告談呼声頼招約束頂礼御"),
    ("Home and daily life", "宅庭窓箱靴杯米酒洗居留宿除閉慣"),
    ("Nature and weather", "石草葉雪晴陽光煙候景原果吹球"),
    ("Animals, sound and beauty", "馬猫鳴美舞演曲絵"),
    ("Time", "昔昨晩暮初末期歳刻次予更"),
    ("Places and travel", "都市港園路途船越渡到訪迎遠側横向席段局"),
    ("Moving", "乗進退降登飛泳逃追落浮散寄"),
    ("Hands at work", "打投押抜捕掛折払抱取引放守探突配付"),
    ("Coming and going", "返戻込遊遅速過連続"),
    ("Work and jobs", "働職務勤労努任責係役給収費財資辞"),
    ("Society and law", "政治法制権議官警犯罪盗規件状許処"),
    ("Money and trade", "商経済値産貧富与賛"),
    ("Winning and losing", "勝負戦争敗殺倒破危険害"),
    ("Numbers and amounts", "数両全単満余等程積割増幾平太加"),
    ("Describing things", "易難静忙雑精絶深暗寒良偉優適似"),
    ("Change and existence", "化変成存在実現亡消残失"),
    ("Showing and making", "示表術式形記組構備容"),
    ("Connections", "関交互共相対際因由合緒反"),
    ("Kinds and order", "才王号番類例列位格性能部種科"),
    ("Everyday verbs", "受助支伝調得困置違供断参育流"),
    ("Ideas and situations", "命神便利和機観報座差限活"),
    ("Small but common", "内他回当直点欠必未所具要最"),
    ("Saying how", "完様然非常確偶"),
]

RAW = """
夫|husband; man|フ; フウ|おっと = husband|夫 おっと = (my) husband; 夫婦 ふうふ = married couple; 大丈夫 だいじょうぶ = all right, OK|Say 夫 (おっと) for your own husband and ご主人 for someone else's.
妻|wife|サイ|つま = wife|妻 つま = (my) wife; 夫妻 ふさい = husband and wife, Mr and Mrs; 妻子 さいし = wife and children|
婦|woman; wife|フ|-|夫婦 ふうふ = married couple; 主婦 しゅふ = housewife; 婦人 ふじん = lady, woman|The left side, 女, means woman.
娘|daughter; girl|-|むすめ = daughter, girl|娘 むすめ = (my) daughter; 娘さん むすめさん = (someone's) daughter; 一人娘 ひとりむすめ = only daughter|女 (woman) next to 良 (good). This kanji has no ON reading in common use.
彼|he; that|ヒ|かれ = he; かの = that|彼 かれ = he, boyfriend; 彼女 かのじょ = she, girlfriend; 彼ら かれら = they|
君|you; Mr (for boys)|クン|きみ = you|君 きみ = you (casual); 君が代 きみがよ = Japan's national anthem; 諸君 しょくん = gentlemen, everyone|Add 君 (くん) after a boy's or a junior's name.
祖|ancestor|ソ|-|祖父 そふ = grandfather; 祖母 そぼ = grandmother; 先祖 せんぞ = ancestor|
老|old; old age|ロウ|お(いる) = grow old; ふ(ける) = look old|老人 ろうじん = old person; 老いる おいる = to grow old; 老後 ろうご = old age, later life|
若|young|ジャク; ニャク|わか(い) = young|若い わかい = young; 若者 わかもの = young people; 若手 わかて = young (worker), up-and-coming|
皆|all; everyone|カイ|みな = all, everyone; みんな = everyone|皆 みな = all, everyone; 皆さん みなさん = everyone (polite); 皆様 みなさま = ladies and gentlemen|皆 is read みんな in speech.
達|reach; plural (people)|タツ|-|友達 ともだち = friend; 私達 わたしたち = we, us; 上達 じょうたつ = improvement|After a person word, 達 makes it plural: 子供達 (こどもたち), children.
客|guest; customer|キャク; カク|-|お客さん おきゃくさん = guest, customer; 客 きゃく = visitor; 乗客 じょうきゃく = passenger|
師|teacher; expert|シ|-|教師 きょうし = teacher; 医師 いし = doctor; 美容師 びようし = hairdresser|
徒|on foot; pupil|ト|-|生徒 せいと = pupil, school student; 徒歩 とほ = on foot; 信徒 しんと = believer|
民|people; nation|ミン|たみ = the people|国民 こくみん = the people of a nation; 市民 しみん = citizen; 民族 みんぞく = ethnic group|
婚|marriage|コン|-|結婚 けっこん = marriage; 離婚 りこん = divorce; 婚約 こんやく = engagement|
耳|ear|ジ|みみ = ear|耳 みみ = ear; 耳鼻科 じびか = ear, nose and throat doctor; 早耳 はやみみ = quick to hear news|
首|neck; head; leader|シュ|くび = neck|首 くび = neck; 首都 しゅと = capital city; 首相 しゅしょう = prime minister|
頭|head|トウ; ズ; ト|あたま = head; かしら = head, chief|頭 あたま = head; 頭痛 ずつう = headache; 先頭 せんとう = the front, the lead|
顔|face|ガン|かお = face|顔 かお = face; 笑顔 えがお = smiling face; 洗顔 せんがん = washing your face|
歯|tooth|シ|は = tooth|歯 は = tooth; 歯医者 はいしゃ = dentist; 歯ブラシ はブラシ = toothbrush|
指|finger; point to|シ|ゆび = finger; さ(す) = point to|指 ゆび = finger; 指す さす = to point at; 指定席 していせき = reserved seat|
腹|belly; stomach|フク|はら = belly|お腹 おなか = stomach, tummy; 腹が立つ はらがたつ = to get angry; 満腹 まんぷく = full (after eating)|
背|back; height|ハイ|せ = back, height; せい = height; そむ(く) = go against|背 せ = height (of a person); 背中 せなか = (person's) back; 背景 はいけい = background|
髪|hair (on the head)|ハツ|かみ = hair|髪 かみ = hair; 髪型 かみがた = hairstyle; 金髪 きんぱつ = blond hair|
息|breath; son|ソク|いき = breath|息 いき = breath; 息子 むすこ = son; ため息 ためいき = sigh|自 (nose) over 心 (heart): the air from your chest.
面|face; mask; surface|メン|おもて = face, surface; つら = face (rough)|面白い おもしろい = interesting, funny; 場面 ばめん = scene; 画面 がめん = screen|
痛|pain; hurt|ツウ|いた(い) = painful; いた(む) = to hurt|痛い いたい = painful, sore; 頭痛 ずつう = headache; 痛み いたみ = pain|
疲|tired|ヒ|つか(れる) = get tired|疲れる つかれる = to get tired; お疲れ様 おつかれさま = thanks for your hard work; 疲労 ひろう = fatigue|
寝|sleep; lie down|シン|ね(る) = sleep, go to bed; ね(かす) = put to bed|寝る ねる = to sleep, go to bed; 寝坊 ねぼう = oversleeping; 寝室 しんしつ = bedroom|
眠|sleep|ミン|ねむ(い) = sleepy; ねむ(る) = to sleep|眠い ねむい = sleepy; 眠る ねむる = to sleep; 睡眠 すいみん = sleep|目 (eye) on the left: eyes closing.
薬|medicine|ヤク|くすり = medicine|薬 くすり = medicine; 薬局 やっきょく = pharmacy; 目薬 めぐすり = eye drops|
吸|breathe in; suck|キュウ|す(う) = breathe in, smoke, suck|吸う すう = to breathe in, smoke; 呼吸 こきゅう = breathing; 吸収 きゅうしゅう = absorption|
冷|cold; cool|レイ|つめ(たい) = cold (to touch); ひ(える) = get cold; さ(める) = cool down; ひ(やす) = chill|冷たい つめたい = cold (to touch); 冷蔵庫 れいぞうこ = refrigerator; 冷房 れいぼう = air conditioning|冷たい is cold to touch; for cold weather, use 寒い.
熱|heat; fever|ネツ|あつ(い) = hot|熱 ねつ = fever, heat; 熱い あつい = hot (to touch); 熱心 ねっしん = keen, eager|For hot weather, use 暑い. 熱い is for things you touch.
感|feeling; sense|カン|-|感じる かんじる = to feel; 感謝 かんしゃ = thanks, gratitude; 感動 かんどう = being deeply moved|
情|feeling; emotion|ジョウ; セイ|なさ(け) = sympathy|感情 かんじょう = emotion; 表情 ひょうじょう = facial expression; 情報 じょうほう = information|
想|idea; think|ソウ; ソ|おも(う) = think of|感想 かんそう = impressions, thoughts; 予想 よそう = forecast, expectation; 愛想 あいそ = friendliness|
念|thought; wish|ネン|-|残念 ざんねん = what a pity; 記念 きねん = commemoration, memory; 念のため ねんのため = just in case|今 (now) over 心 (heart): what is in your heart now.
愛|love|アイ|-|愛 あい = love; 愛する あいする = to love; 恋愛 れんあい = romance|心 (heart) sits in the middle.
喜|joy|キ|よろこ(ぶ) = be glad|喜ぶ よろこぶ = to be glad; 喜び よろこび = joy; 大喜び おおよろこび = great joy|
笑|laugh; smile|ショウ|わら(う) = laugh; え(む) = smile|笑う わらう = to laugh; 笑顔 えがお = smiling face; 苦笑い にがわらい = wry smile|
悲|sad|ヒ|かな(しい) = sad; かな(しむ) = grieve|悲しい かなしい = sad; 悲しむ かなしむ = to grieve; 悲劇 ひげき = tragedy|
怒|anger|ド|おこ(る) = get angry; いか(る) = be angry|怒る おこる = to get angry, tell off; 怒り いかり = anger; 激怒 げきど = rage|
怖|fear; scary|フ|こわ(い) = scary, afraid|怖い こわい = scary, afraid; 恐怖 きょうふ = terror; 怖がる こわがる = to be afraid|
恐|fear|キョウ|おそ(れる) = fear; おそ(ろしい) = terrible|恐ろしい おそろしい = terrible, frightening; 恐れる おそれる = to fear; 恐らく おそらく = probably|
恥|shame|チ|は(ずかしい) = embarrassed; はじ = shame|恥ずかしい はずかしい = embarrassed, shy; 恥 はじ = shame; 無恥 むち = shameless|耳 (ear) and 心 (heart): your ears go red.
苦|bitter; suffering|ク|くる(しい) = painful, hard; にが(い) = bitter|苦しい くるしい = painful, hard; 苦い にがい = bitter; 苦手 にがて = bad at, not fond of|
幸|happiness; luck|コウ|しあわ(せ) = happiness; さいわ(い) = luckily|幸せ しあわせ = happiness, happy; 幸い さいわい = luckily; 不幸 ふこう = misfortune|
福|good fortune|フク|-|幸福 こうふく = happiness; 福 ふく = good luck; 福袋 ふくぶくろ = lucky bag|At Setsubun: 福は内 (ふくはうち), luck come in!
好|like; good|コウ|す(く) = like; この(む) = prefer|好き すき = liked, favourite; 大好き だいすき = love, really like; 好物 こうぶつ = favourite food|女 (woman) and 子 (child) together.
望|hope; wish|ボウ; モウ|のぞ(む) = hope for|希望 きぼう = hope, wish; 望む のぞむ = to hope for; 失望 しつぼう = disappointment|
欲|want; desire|ヨク|ほ(しい) = want; ほっ(する) = desire|欲しい ほしい = to want; 食欲 しょくよく = appetite; 意欲 いよく = motivation|
願|wish; request|ガン|ねが(う) = wish, ask|お願いします おねがいします = please; 願い ねがい = wish; 願書 がんしょ = application form|
求|seek; ask for|キュウ|もと(める) = look for, ask for|求める もとめる = to look for, ask for; 要求 ようきゅう = demand; 求人 きゅうじん = job opening|
夢|dream|ム|ゆめ = dream|夢 ゆめ = dream; 夢中 むちゅう = absorbed in, crazy about; 悪夢 あくむ = nightmare|
選|choose|セン|えら(ぶ) = choose|選ぶ えらぶ = to choose; 選手 せんしゅ = athlete, player; 選挙 せんきょ = election|
決|decide|ケツ|き(める) = decide; き(まる) = be decided|決める きめる = to decide; 決まる きまる = to be decided; 決して けっして = never (with a negative)|
定|fix; decide|テイ; ジョウ|さだ(める) = establish; さだ(まる) = be settled|予定 よてい = plan, schedule; 定食 ていしょく = set meal; 安定 あんてい = stability|
迷|lost; unsure|メイ|まよ(う) = get lost, hesitate|迷う まよう = to get lost, be unsure; 迷子 まいご = lost child; 迷惑 めいわく = trouble, nuisance|
覚|remember; wake|カク|おぼ(える) = remember, learn; さ(める) = wake up; さ(ます) = wake (someone)|覚える おぼえる = to remember, learn; 目覚まし めざまし = alarm clock; 感覚 かんかく = sense, feeling|
忘|forget|ボウ|わす(れる) = forget|忘れる わすれる = to forget, leave behind; 忘れ物 わすれもの = something left behind; 忘年会 ぼうねんかい = year-end party|亡 (gone) over 心 (heart): gone from your mind.
識|know; discern|シキ|-|知識 ちしき = knowledge; 常識 じょうしき = common sense; 意識 いしき = consciousness, awareness|
疑|doubt|ギ|うたが(う) = doubt, suspect|疑う うたがう = to doubt, suspect; 疑問 ぎもん = question, doubt; 容疑者 ようぎしゃ = suspect (crime)|
察|guess; inspect|サツ|-|警察 けいさつ = police; 観察 かんさつ = observation; 察する さっする = to sense, guess|
解|solve; untie|カイ; ゲ|と(く) = solve, untie; と(ける) = come loose|理解 りかい = understanding; 解く とく = to solve; 解決 かいけつ = solution|
論|argument; theory|ロン|-|議論 ぎろん = discussion, debate; 論文 ろんぶん = thesis, paper; 結論 けつろん = conclusion|
説|explain; theory|セツ; ゼイ|と(く) = explain, preach|説明 せつめい = explanation; 小説 しょうせつ = novel; 説く とく = to explain, preach|
認|recognize; admit|ニン|みと(める) = admit, approve|認める みとめる = to admit, approve; 確認 かくにん = check, confirmation; 認識 にんしき = recognition|
判|judge; stamp|ハン; バン|-|判断 はんだん = judgement; 評判 ひょうばん = reputation; 裁判 さいばん = trial (court)|
信|trust; believe|シン|-|信じる しんじる = to believe; 信号 しんごう = traffic light; 自信 じしん = confidence|人 (person) and 言 (word): a person true to their word.
否|no; deny|ヒ|いな = no|否定 ひてい = denial; 拒否 きょひ = refusal; 賛否 さんぴ = for and against|不 (not) over 口 (mouth): saying no.
誤|mistake|ゴ|あやま(る) = make a mistake|誤解 ごかい = misunderstanding; 誤り あやまり = error; 誤る あやまる = to make a mistake|言 (word) on the left: a wrong word.
申|say (humbly)|シン|もう(す) = say, be called (humble)|申す もうす = to say, be called (humble); 申し込む もうしこむ = to apply; 申し訳ない もうしわけない = I am very sorry|
告|tell; announce|コク|つ(げる) = tell, announce|報告 ほうこく = report; 広告 こうこく = advertisement; 告白 こくはく = confession (of love)|
談|talk|ダン|-|相談 そうだん = advice, consultation; 冗談 じょうだん = joke; 会談 かいだん = talks, meeting|
呼|call|コ|よ(ぶ) = call, invite|呼ぶ よぶ = to call, invite; 呼吸 こきゅう = breathing; 呼び出す よびだす = to call out, page|
声|voice|セイ; ショウ|こえ = voice; こわ = voice|声 こえ = voice; 大声 おおごえ = loud voice; 音声 おんせい = sound, audio|
頼|rely on; request|ライ|たの(む) = ask for; たよ(る) = rely on; たの(もしい) = reliable|頼む たのむ = to ask for, order; 信頼 しんらい = trust; 頼る たよる = to rely on|
招|invite|ショウ|まね(く) = invite, beckon|招待 しょうたい = invitation; 招く まねく = to invite; 招待状 しょうたいじょう = invitation card|
約|promise; about|ヤク|-|約束 やくそく = promise, appointment; 予約 よやく = reservation; 約 やく = about, approximately|
束|bundle; bunch|ソク|たば = bundle|約束 やくそく = promise, appointment; 花束 はなたば = bouquet; 束 たば = bundle|木 (tree) tied around the middle.
頂|top; receive (humbly)|チョウ|いただ(く) = receive, eat (humble); いただき = summit|頂く いただく = to receive, eat (humble); 頂上 ちょうじょう = summit; 頂点 ちょうてん = peak, top|いただきます before a meal comes from 頂く.
礼|bow; thanks; manners|レイ; ライ|-|お礼 おれい = thanks, a thank-you gift; 失礼 しつれい = rude, excuse me; 礼儀 れいぎ = manners|
御|honourable (polite)|ギョ; ゴ|おん = honourable; お = honourable|御飯 ごはん = rice, meal; 御中 おんちゅう = Messrs (on letters to a company); 制御 せいぎょ = control|In everyday writing, ご and お are usually written in kana.
宅|home|タク|-|お宅 おたく = your home; 自宅 じたく = one's own home; 住宅 じゅうたく = housing|
庭|garden; yard|テイ|にわ = garden|庭 にわ = garden, yard; 家庭 かてい = home, family; 校庭 こうてい = school yard|
窓|window|ソウ|まど = window|窓 まど = window; 窓口 まどぐち = counter, service window; 同窓会 どうそうかい = class reunion|
箱|box|-|はこ = box|箱 はこ = box; ゴミ箱 ゴミばこ = rubbish bin; 本箱 ほんばこ = bookcase|竹 (bamboo) on top: boxes were woven from bamboo. No ON reading in common use.
靴|shoe|カ|くつ = shoe|靴 くつ = shoe; 靴下 くつした = socks; 革靴 かわぐつ = leather shoes|
杯|cup; counter for cups|ハイ|さかずき = sake cup|一杯 いっぱい = one cup, full; 乾杯 かんぱい = cheers!; 優勝杯 ゆうしょうはい = winner's cup|The counter changes: いっぱい, にはい, さんばい.
米|rice; America|ベイ; マイ|こめ = rice|米 こめ = (uncooked) rice; 南米 なんべい = South America; 新米 しんまい = new rice, newcomer|米 also stands for America: 日米 (にちべい), Japan and the US.
酒|alcohol; sake|シュ|さけ = sake, alcohol|お酒 おさけ = alcohol, sake; 日本酒 にほんしゅ = sake; 居酒屋 いざかや = Japanese pub|
洗|wash|セン|あら(う) = wash|洗う あらう = to wash; 洗濯 せんたく = laundry; 洗面所 せんめんじょ = washroom|
居|be; live|キョ|い(る) = be, stay|居間 いま = living room; 住居 じゅうきょ = dwelling; 居眠り いねむり = dozing off|
留|stay; keep|リュウ; ル|と(める) = fasten; と(まる) = stay fixed|留学 りゅうがく = studying abroad; 留守 るす = being away from home; 書留 かきとめ = registered mail|
宿|lodging; stay|シュク|やど = inn; やど(る) = lodge|宿題 しゅくだい = homework; 宿 やど = inn; 下宿 げしゅく = lodging, boarding house|
除|remove|ジョ; ジ|のぞ(く) = remove, except|掃除 そうじ = cleaning; 除く のぞく = to remove, except; 削除 さくじょ = deletion|
閉|close; shut|ヘイ|し(める) = shut; と(じる) = close|閉める しめる = to shut; 閉まる しまる = to be shut; 閉店 へいてん = closing (a shop)|才 inside 門 (gate): the gate is shut.
慣|get used to|カン|な(れる) = get used to; な(らす) = accustom|慣れる なれる = to get used to; 習慣 しゅうかん = habit, custom; 慣用句 かんようく = idiom|
石|stone|セキ; シャク; コク|いし = stone|石 いし = stone; 石油 せきゆ = oil, petroleum; 磁石 じしゃく = magnet|
草|grass|ソウ|くさ = grass, plant|草 くさ = grass; 草原 そうげん = grassland; 草木 くさき = plants|
葉|leaf|ヨウ|は = leaf|葉 は = leaf; 言葉 ことば = word, language; 紅葉 こうよう = autumn leaves|紅葉 is also read もみじ, maple.
雪|snow|セツ|ゆき = snow|雪 ゆき = snow; 大雪 おおゆき = heavy snow; 雪だるま ゆきだるま = snowman|雨 (rain) on top: weather kanji.
晴|clear (weather)|セイ|は(れる) = clear up; は(れ) = fine weather|晴れ はれ = fine weather; 晴れる はれる = to clear up; 快晴 かいせい = perfectly clear weather|日 (sun) and 青 (blue).
陽|sun; positive|ヨウ|ひ = sun|太陽 たいよう = the sun; 陽気 ようき = cheerful; 陽 ひ = sunlight|
光|light|コウ|ひか(る) = shine; ひかり = light|光 ひかり = light; 光る ひかる = to shine; 観光 かんこう = sightseeing|
煙|smoke|エン|けむり = smoke; けむ(い) = smoky|煙 けむり = smoke; 禁煙 きんえん = no smoking; 煙い けむい = smoky|火 (fire) on the left.
候|weather; season|コウ|そうろう = (old letter style)|天候 てんこう = weather; 気候 きこう = climate; 候補 こうほ = candidate|
景|view; scenery|ケイ|-|景色 けしき = scenery, view; 風景 ふうけい = landscape; 景気 けいき = the economy, business|景色 is a special reading: けしき.
原|field; origin|ゲン|はら = field, plain|原因 げんいん = cause; 原料 げんりょう = raw material; 野原 のはら = field|
果|fruit; result|カ|は(たす) = carry out; は(てる) = end|果物 くだもの = fruit; 結果 けっか = result; 効果 こうか = effect|果物 is a special reading: くだもの.
吹|blow|スイ|ふ(く) = blow|吹く ふく = to blow; 吹雪 ふぶき = snowstorm; 吹奏楽 すいそうがく = brass band music|口 (mouth) on the left: blowing air.
球|ball; sphere|キュウ|たま = ball|野球 やきゅう = baseball; 地球 ちきゅう = the earth; 電球 でんきゅう = light bulb|
馬|horse|バ|うま = horse; ま = horse|馬 うま = horse; 競馬 けいば = horse racing; 乗馬 じょうば = horse riding|
猫|cat|ビョウ|ねこ = cat|猫 ねこ = cat; 子猫 こねこ = kitten; 猫舌 ねこじた = can't take hot food|犭 on the left is the animal side.
鳴|cry (of animals); ring|メイ|な(く) = sing, cry; な(る) = ring, sound|鳴く なく = (animal or bird) to cry; 鳴る なる = to ring; 悲鳴 ひめい = scream|口 (mouth) and 鳥 (bird): a bird singing.
美|beautiful|ビ; ミ|うつく(しい) = beautiful|美しい うつくしい = beautiful; 美術館 びじゅつかん = art museum; 美人 びじん = beautiful woman|
舞|dance|ブ|ま(う) = dance; まい = dance|舞台 ぶたい = stage; お見舞い おみまい = visiting someone who is ill; 舞う まう = to dance, flutter|
演|perform|エン|-|演奏 えんそう = musical performance; 演劇 えんげき = drama, play; 講演 こうえん = lecture, talk|
曲|bend; tune|キョク|ま(がる) = turn, bend; ま(げる) = bend (something)|曲 きょく = tune, song; 曲がる まがる = to turn (a corner); 作曲 さっきょく = composing music|
絵|picture|カイ; エ|-|絵 え = picture; 絵本 えほん = picture book; 絵画 かいが = painting|
昔|long ago|セキ; シャク|むかし = long ago|昔 むかし = long ago, the old days; 昔話 むかしばなし = folk tale; 大昔 おおむかし = ancient times|昔々 (むかしむかし) is "once upon a time".
昨|yesterday; last|サク|-|昨日 きのう = yesterday; 昨年 さくねん = last year; 昨夜 さくや = last night|昨日 is a special reading: きのう.
晩|evening; night|バン|-|今晩 こんばん = this evening; 晩ご飯 ばんごはん = dinner; 毎晩 まいばん = every night|
暮|live; get dark|ボ|く(らす) = live; く(れる) = get dark, end|暮らす くらす = to live; 暮らし くらし = life, living; 夕暮れ ゆうぐれ = dusk|日 (sun) at the bottom, sinking.
初|first; beginning|ショ|はじ(め) = beginning; はじ(めて) = for the first time; はつ = first|初めて はじめて = for the first time; 最初 さいしょ = the first; 初雪 はつゆき = first snow|
末|end|マツ; バツ|すえ = end, tip|週末 しゅうまつ = weekend; 年末 ねんまつ = end of the year; 末っ子 すえっこ = youngest child|The top line is longer than in 未 (not yet).
期|period; time|キ; ゴ|-|期間 きかん = period, term; 期待 きたい = expectation; 学期 がっき = school term|
歳|age; year|サイ; セイ|とし = age, year|二十歳 はたち = twenty years old; 歳 さい = (counter for) years old; 歳末 さいまつ = year end|
刻|carve; moment|コク|きざ(む) = chop, carve|時刻 じこく = time (on a clock); 遅刻 ちこく = being late; 深刻 しんこく = serious|
次|next|ジ; シ|つぎ = next; つ(ぐ) = come next|次 つぎ = next; 次々 つぎつぎ = one after another; 目次 もくじ = table of contents|
予|in advance|ヨ|-|予定 よてい = plan, schedule; 予約 よやく = reservation; 天気予報 てんきよほう = weather forecast|
更|again; renew|コウ|さら = new; さら(に) = further; ふ(ける) = grow late|更に さらに = furthermore, even more; 変更 へんこう = change; 更新 こうしん = renewal, update|
都|capital; city|ト; ツ|みやこ = capital|東京都 とうきょうと = Tokyo (Metropolis); 都合 つごう = convenience; 京都 きょうと = Kyoto|
市|city; market|シ|いち = market|市 し = city; 市場 いちば = market; 市役所 しやくしょ = city hall|
港|harbour; port|コウ|みなと = harbour|港 みなと = harbour, port; 空港 くうこう = airport; 港町 みなとまち = port town|
園|garden; park|エン|その = garden|公園 こうえん = park; 動物園 どうぶつえん = zoo; 幼稚園 ようちえん = kindergarten|
路|road; path|ロ|じ = road|道路 どうろ = road; 線路 せんろ = railway track; 通路 つうろ = aisle, passage|
途|way; route|ト|-|途中 とちゅう = on the way; 用途 ようと = use, purpose; 前途 ぜんと = the future, prospects|
船|ship; boat|セン|ふね = ship; ふな = ship|船 ふね = ship, boat; 風船 ふうせん = balloon; 船便 ふなびん = sea mail|
越|cross; move house|エツ|こ(す) = go over, move; こ(える) = cross|引っ越し ひっこし = moving house; 越える こえる = to cross, go over; 追い越す おいこす = to overtake|
渡|cross; hand over|ト|わた(る) = cross; わた(す) = hand over|渡る わたる = to cross; 渡す わたす = to hand over; 渡り鳥 わたりどり = migratory bird|
到|arrive|トウ|-|到着 とうちゃく = arrival; 到底 とうてい = (not) at all; 殺到 さっとう = rush, flood|
訪|visit|ホウ|たず(ねる) = visit; おとず(れる) = visit, come|訪ねる たずねる = to visit; 訪問 ほうもん = visit, call; 訪れる おとずれる = to visit, arrive|
迎|welcome; meet|ゲイ|むか(える) = welcome, meet|迎える むかえる = to meet, welcome; お迎え おむかえ = picking someone up; 歓迎 かんげい = welcome|
遠|far|エン; オン|とお(い) = far|遠い とおい = far; 遠足 えんそく = school outing; 遠慮 えんりょ = holding back, reserve|
側|side|ソク|がわ = side; かわ = side|右側 みぎがわ = right side; 両側 りょうがわ = both sides; 側面 そくめん = side, aspect|
横|side; across|オウ|よこ = side, width|横 よこ = side, next to; 横断歩道 おうだんほどう = pedestrian crossing; 横顔 よこがお = profile (face)|
向|face; toward|コウ|む(く) = face; む(ける) = turn toward; む(こう) = over there; む(かう) = head for|向こう むこう = over there, the other side; 向かう むかう = to head for; 方向 ほうこう = direction|
席|seat|セキ|-|席 せき = seat; 出席 しゅっせき = attendance; 指定席 していせき = reserved seat|
段|step; grade|ダン|-|階段 かいだん = stairs; 値段 ねだん = price; 普段 ふだん = usually, everyday|
局|bureau; office|キョク|-|郵便局 ゆうびんきょく = post office; 薬局 やっきょく = pharmacy; 結局 けっきょく = after all, in the end|
乗|ride; get on|ジョウ|の(る) = ride, get on; の(せる) = give a ride|乗る のる = to ride, get on; 乗り換え のりかえ = transfer, change; 乗客 じょうきゃく = passenger|
進|advance|シン|すす(む) = go forward; すす(める) = move forward|進む すすむ = to go forward; 進学 しんがく = going on to higher school; 進歩 しんぽ = progress|
退|retreat; withdraw|タイ|しりぞ(く) = retreat|退院 たいいん = leaving hospital; 引退 いんたい = retirement; 退屈 たいくつ = boring|
降|get off; fall|コウ|お(りる) = get off; ふ(る) = fall (rain, snow); お(ろす) = let off|降りる おりる = to get off; 降る ふる = (rain, snow) to fall; 以降 いこう = from then on|
登|climb|トウ; ト|のぼ(る) = climb|登る のぼる = to climb; 登山 とざん = mountain climbing; 登場 とうじょう = appearance, entrance|
飛|fly|ヒ|と(ぶ) = fly; と(ばす) = let fly|飛ぶ とぶ = to fly, jump; 飛行機 ひこうき = aeroplane; 飛び出す とびだす = to rush out|
泳|swim|エイ|およ(ぐ) = swim|泳ぐ およぐ = to swim; 水泳 すいえい = swimming; 平泳ぎ ひらおよぎ = breaststroke|氵 is water: 永 (long) in the water.
逃|escape|トウ|に(げる) = run away; に(がす) = let go; のが(す) = miss|逃げる にげる = to run away; 逃がす にがす = to let go, set free; 見逃す みのがす = to miss, overlook|
追|chase|ツイ|お(う) = chase|追う おう = to chase; 追いかける おいかける = to run after; 追加 ついか = addition|
落|fall; drop|ラク|お(ちる) = fall; お(とす) = drop|落ちる おちる = to fall; 落とす おとす = to drop, lose; 落ち着く おちつく = to calm down|
浮|float|フ|う(く) = float; う(かぶ) = float up; う(かべる) = float (something)|浮く うく = to float; 浮かぶ うかぶ = to float, come to mind; 浮気 うわき = cheating (in love)|
散|scatter|サン|ち(る) = fall, scatter; ち(らかる) = be messy|散歩 さんぽ = a walk; 散る ちる = to fall, scatter; 散らかる ちらかる = to be messy|
寄|drop in; approach|キ|よ(る) = drop in, approach; よ(せる) = bring near|寄る よる = to drop in; 年寄り としより = elderly person; 寄付 きふ = donation|
打|hit|ダ|う(つ) = hit, type|打つ うつ = to hit, type; 打ち合わせ うちあわせ = meeting; 打者 だしゃ = batter|扌 on the left is the hand side.
投|throw|トウ|な(げる) = throw|投げる なげる = to throw; 投票 とうひょう = vote; 投手 とうしゅ = pitcher|
押|push|オウ|お(す) = push, press; お(さえる) = hold down|押す おす = to push, press; 押し入れ おしいれ = closet; 押さえる おさえる = to hold down|
抜|pull out|バツ|ぬ(く) = pull out; ぬ(ける) = come out; ぬ(かす) = leave out|抜く ぬく = to pull out; 抜ける ぬける = to come out, fall out; 追い抜く おいぬく = to overtake|
捕|catch|ホ|と(る) = catch; つか(まえる) = catch; つか(まる) = be caught; と(らえる) = capture|捕まえる つかまえる = to catch; 捕まる つかまる = to be caught; 逮捕 たいほ = arrest|
掛|hang|-|か(ける) = hang, put on; か(かる) = hang, take (time)|掛ける かける = to hang, sit, call; 出掛ける でかける = to go out; 掛け算 かけざん = multiplication|Often written in kana: かける, でかける.
折|fold; break|セツ|お(る) = fold, break; お(れる) = be broken; おり = occasion|折る おる = to fold, break; 骨折 こっせつ = broken bone; 折り紙 おりがみ = origami|
払|pay; sweep away|フツ|はら(う) = pay|払う はらう = to pay; 支払い しはらい = payment; 前払い まえばらい = payment in advance|
抱|hug; hold|ホウ|だ(く) = hug; いだ(く) = hold (a feeling); かか(える) = hold, have|抱く だく = to hold in your arms; 抱える かかえる = to carry, have (a problem); 介抱 かいほう = nursing|
取|take|シュ|と(る) = take|取る とる = to take; 取り消す とりけす = to cancel; 受け取る うけとる = to receive|耳 (ear) and 又 (hand).
引|pull|イン|ひ(く) = pull; ひ(ける) = be closed (business)|引く ひく = to pull, catch (a cold); 引き出し ひきだし = drawer; 割引 わりびき = discount|
放|release|ホウ|はな(す) = let go; はな(つ) = set free; はな(れる) = be released|放す はなす = to let go; 放送 ほうそう = broadcast; 放課後 ほうかご = after school|
守|protect; keep|シュ; ス|まも(る) = protect, keep|守る まもる = to protect, keep (a promise); 留守 るす = being away from home; お守り おまもり = lucky charm|
探|search|タン|さが(す) = look for; さぐ(る) = feel for|探す さがす = to look for; 探る さぐる = to feel for, explore; 探検 たんけん = exploration|
突|stab; sudden|トツ|つ(く) = thrust, poke|突然 とつぜん = suddenly; 突く つく = to poke, thrust; 衝突 しょうとつ = collision|
配|hand out; worry|ハイ|くば(る) = hand out|心配 しんぱい = worry; 配る くばる = to hand out; 宅配便 たくはいびん = home delivery|
付|attach|フ|つ(く) = stick to; つ(ける) = attach, turn on|付ける つける = to attach, turn on; 気が付く きがつく = to notice; 受付 うけつけ = reception desk|
返|return|ヘン|かえ(す) = give back; かえ(る) = come back|返す かえす = to give back; 返事 へんじ = reply; 返品 へんぴん = returned goods|
戻|return; go back|レイ|もど(る) = go back; もど(す) = put back|戻る もどる = to go back; 戻す もどす = to put back; 払い戻し はらいもどし = refund|
込|crowded; go into|-|こ(む) = be crowded; こ(める) = put in|込む こむ = to be crowded; 申し込む もうしこむ = to apply; 振り込む ふりこむ = to pay into an account|A kanji made in Japan, so it has no ON reading.
遊|play|ユウ; ユ|あそ(ぶ) = play|遊ぶ あそぶ = to play, have fun; 遊園地 ゆうえんち = amusement park; 遊び あそび = play, game|
遅|late; slow|チ|おそ(い) = late, slow; おく(れる) = be late|遅い おそい = late, slow; 遅れる おくれる = to be late; 遅刻 ちこく = being late|
速|fast|ソク|はや(い) = fast; すみ(やか) = quick|速い はやい = fast; 速度 そくど = speed; 高速道路 こうそくどうろ = motorway|速い is fast in speed; 早い is early.
過|pass; too much|カ|す(ぎる) = pass, be too much; す(ごす) = spend (time); あやま(ち) = error|過ぎる すぎる = to pass, be too much; 過ごす すごす = to spend (time); 過去 かこ = the past|
連|link; take along|レン|つ(れる) = take along; つら(なる) = stand in a row|連れる つれる = to take (someone) along; 連絡 れんらく = contact; 連休 れんきゅう = run of days off|
続|continue|ゾク|つづ(く) = go on; つづ(ける) = keep on|続く つづく = to continue; 続ける つづける = to keep doing; 手続き てつづき = procedure, paperwork|
働|work|ドウ|はたら(く) = work|働く はたらく = to work; 労働 ろうどう = labour; 共働き ともばたらき = both partners working|A kanji made in Japan: 人 (person) + 動 (move).
職|job; post|ショク|-|職業 しょくぎょう = occupation; 就職 しゅうしょく = getting a job; 職場 しょくば = workplace|
務|duty; task|ム|つと(める) = serve as|事務所 じむしょ = office; 義務 ぎむ = duty; 勤務 きんむ = (doing one's) work|
勤|work; serve|キン; ゴン|つと(める) = work for; つと(まる) = be fit for|通勤 つうきん = commuting; 勤める つとめる = to work for (a company); 出勤 しゅっきん = going to work|
労|labour; effort|ロウ|-|苦労 くろう = hardship, trouble; 労働 ろうどう = labour; 疲労 ひろう = fatigue|
努|effort|ド|つと(める) = make an effort|努力 どりょく = effort; 努める つとめる = to try hard; 努力家 どりょくか = hard worker|
任|duty; entrust|ニン|まか(せる) = leave to; まか(す) = entrust|任せる まかせる = to leave (something) to; 責任 せきにん = responsibility; 担任 たんにん = homeroom teacher|
責|blame; duty|セキ|せ(める) = blame|責任 せきにん = responsibility; 責める せめる = to blame; 自責 じせき = self-reproach|
係|person in charge|ケイ|かか(る) = relate to; かかり = person in charge|関係 かんけい = relationship; 係 かかり = person in charge; 係員 かかりいん = attendant|
役|role; use|ヤク; エキ|-|役に立つ やくにたつ = to be useful; 役所 やくしょ = government office; 主役 しゅやく = leading role|
給|pay; supply|キュウ|たま(う) = give (old)|給料 きゅうりょう = salary; 時給 じきゅう = hourly wage; 給食 きゅうしょく = school lunch|
収|income; obtain|シュウ|おさ(める) = obtain; おさ(まる) = be settled|収入 しゅうにゅう = income; 領収書 りょうしゅうしょ = receipt; 回収 かいしゅう = collection|
費|cost; spend|ヒ|つい(やす) = spend|費用 ひよう = cost; 交通費 こうつうひ = transport costs; 消費税 しょうひぜい = consumption tax|貝 (shell) at the bottom: shells were once money.
財|wealth; property|ザイ; サイ|-|財布 さいふ = wallet, purse; 財産 ざいさん = property, fortune; 文化財 ぶんかざい = cultural asset|
資|resources; capital|シ|-|資料 しりょう = materials, data; 資格 しかく = qualification; 資源 しげん = resources|
辞|quit; word|ジ|や(める) = quit|辞書 じしょ = dictionary; 辞める やめる = to quit (a job); お世辞 おせじ = flattery|
政|politics|セイ; ショウ|まつりごと = government|政治 せいじ = politics; 政府 せいふ = government; 行政 ぎょうせい = administration|
治|govern; cure|ジ; チ|なお(る) = get better; なお(す) = cure; おさ(める) = govern|政治 せいじ = politics; 治る なおる = to get better; 明治 めいじ = Meiji era|
法|law; method|ホウ; ハッ; ホッ|-|方法 ほうほう = method, way; 法律 ほうりつ = law; 文法 ぶんぽう = grammar|
制|system; control|セイ|-|制服 せいふく = uniform; 制度 せいど = system; 制限 せいげん = limit|
権|right; power|ケン; ゴン|-|権利 けんり = right; 人権 じんけん = human rights; 政権 せいけん = political power|
議|discuss|ギ|-|会議 かいぎ = meeting; 議論 ぎろん = discussion; 不思議 ふしぎ = strange, mysterious|
官|official|カン|-|警官 けいかん = police officer; 官庁 かんちょう = government office; 長官 ちょうかん = chief, director|
警|warn; guard|ケイ|-|警察 けいさつ = police; 警官 けいかん = police officer; 警告 けいこく = warning|
犯|crime|ハン|おか(す) = commit|犯人 はんにん = criminal; 犯罪 はんざい = crime; 防犯 ぼうはん = crime prevention|
罪|crime; sin|ザイ|つみ = crime, sin|犯罪 はんざい = crime; 罪 つみ = crime, sin; 無罪 むざい = not guilty|
盗|steal|トウ|ぬす(む) = steal|盗む ぬすむ = to steal; 強盗 ごうとう = robbery, robber; 盗難 とうなん = theft|
規|rule; standard|キ|-|規則 きそく = rule; 正規 せいき = regular, official; 規模 きぼ = scale, size|
件|matter; case|ケン|くだん = the said|事件 じけん = incident, case; 条件 じょうけん = condition; 用件 ようけん = business, matter|
状|condition; letter|ジョウ|-|状態 じょうたい = state, condition; 年賀状 ねんがじょう = New Year's card; 招待状 しょうたいじょう = invitation card|
許|permit; forgive|キョ|ゆる(す) = permit, forgive|許す ゆるす = to forgive, allow; 免許 めんきょ = licence; 許可 きょか = permission|
処|deal with; place|ショ|-|処理 しょり = processing, dealing with; 処分 しょぶん = disposal; 対処 たいしょ = dealing with|
商|trade|ショウ|あきな(う) = trade|商品 しょうひん = product, goods; 商店街 しょうてんがい = shopping street; 商売 しょうばい = business, trade|
経|pass through; manage|ケイ; キョウ|へ(る) = pass through; た(つ) = (time) pass|経済 けいざい = the economy; 経験 けいけん = experience; 経つ たつ = (time) to pass|
済|finish; settle|サイ; セイ|す(む) = be finished; す(ます) = finish|済む すむ = to be finished; 経済 けいざい = the economy; 返済 へんさい = repayment|
値|price; value|チ|ね = price; あたい = value|値段 ねだん = price; 値上げ ねあげ = price rise; 価値 かち = value|
産|give birth; produce|サン|う(む) = give birth; う(まれる) = be born; うぶ = birth|お土産 おみやげ = souvenir, gift; 生産 せいさん = production; 出産 しゅっさん = childbirth|お土産 is a special reading: おみやげ.
貧|poor|ヒン; ビン|まず(しい) = poor|貧しい まずしい = poor; 貧乏 びんぼう = poor, broke; 貧血 ひんけつ = anaemia|分 (divide) over 貝 (money): money split up and gone.
富|rich; wealth|フ; フウ|と(む) = be rich; とみ = wealth|富士山 ふじさん = Mount Fuji; 豊富 ほうふ = plentiful; 富 とみ = wealth|
与|give|ヨ|あた(える) = give|与える あたえる = to give; 給与 きゅうよ = pay, salary; 関与 かんよ = involvement|
賛|agree; praise|サン|-|賛成 さんせい = agreement, approval; 賞賛 しょうさん = praise; 賛否 さんぴ = for and against|
勝|win|ショウ|か(つ) = win; まさ(る) = be better|勝つ かつ = to win; 勝手 かって = selfish, as one pleases; 優勝 ゆうしょう = championship win|
負|lose; carry|フ|ま(ける) = lose; お(う) = carry, bear|負ける まける = to lose; 勝負 しょうぶ = match, contest; 負担 ふたん = burden|
戦|war; fight|セン|たたか(う) = fight; いくさ = war|戦争 せんそう = war; 戦う たたかう = to fight; 挑戦 ちょうせん = challenge|
争|compete; fight|ソウ|あらそ(う) = compete, argue|競争 きょうそう = competition; 戦争 せんそう = war; 争う あらそう = to compete, argue|
敗|defeat|ハイ|やぶ(れる) = be defeated|失敗 しっぱい = failure, mistake; 敗れる やぶれる = to be defeated; 勝敗 しょうはい = victory or defeat|
殺|kill|サツ; セツ|ころ(す) = kill|殺す ころす = to kill; 殺人 さつじん = murder; 自殺 じさつ = suicide|
倒|fall over|トウ|たお(れる) = fall over; たお(す) = knock down|倒れる たおれる = to fall over, collapse; 倒す たおす = to knock down; 面倒 めんどう = bother, trouble|
破|tear; break|ハ|やぶ(る) = tear, break; やぶ(れる) = be torn|破る やぶる = to tear, break (a promise); 破れる やぶれる = to be torn; 突破 とっぱ = breakthrough|
危|danger|キ|あぶ(ない) = dangerous; あや(うい) = risky|危ない あぶない = dangerous; 危険 きけん = danger; 危機 きき = crisis|
険|steep; risky|ケン|けわ(しい) = steep|危険 きけん = danger; 保険 ほけん = insurance; 冒険 ぼうけん = adventure|
害|harm|ガイ|-|被害 ひがい = damage, harm; 公害 こうがい = pollution; 害虫 がいちゅう = harmful insect|
数|number; count|スウ; ス|かず = number; かぞ(える) = count|数 かず = number; 数える かぞえる = to count; 数学 すうがく = mathematics|
両|both|リョウ|-|両親 りょうしん = parents; 両方 りょうほう = both; 両替 りょうがえ = money exchange|
全|whole; all|ゼン|まった(く) = completely; すべ(て) = all|全部 ぜんぶ = all; 全然 ぜんぜん = (not) at all; 全く まったく = completely, really|
単|single; simple|タン|-|簡単 かんたん = easy, simple; 単語 たんご = word, vocabulary; 単位 たんい = unit, credit|
満|full|マン|み(ちる) = become full; み(たす) = fill|満足 まんぞく = satisfaction; 満員 まんいん = full (of people); 不満 ふまん = dissatisfaction|
余|extra; too much|ヨ|あま(る) = be left over; あま(す) = leave over; あま(り) = remainder, not very|余る あまる = to be left over; 余裕 よゆう = room, time to spare; 余計 よけい = extra, unnecessary|あまり (not very) is usually written in kana.
等|equal; and so on|トウ|ひと(しい) = equal; など = and so on|平等 びょうどう = equality; 等しい ひとしい = equal; 一等 いっとう = first class, first prize|竹 (bamboo) on top.
程|extent; degree|テイ|ほど = extent, about|程度 ていど = degree, level; 程 ほど = extent, about; 日程 にってい = schedule|
積|pile up|セキ|つ(む) = pile up; つ(もる) = accumulate|積極的 せっきょくてき = active, positive; 積もる つもる = to pile up (snow); 面積 めんせき = area|
割|divide; split|カツ|わ(る) = divide, break; わ(れる) = break; わり = rate|割る わる = to divide, break; 割引 わりびき = discount; 一割 いちわり = 10 per cent|
増|increase|ゾウ|ふ(える) = increase; ふ(やす) = add to; ま(す) = grow|増える ふえる = to increase; 増やす ふやす = to increase (something); 増加 ぞうか = increase|
幾|how many|キ|いく = how many|幾つ いくつ = how many, how old; 幾ら いくら = how much; 幾何学 きかがく = geometry|いくつ and いくら are usually written in kana.
平|flat; peaceful|ヘイ; ビョウ|たい(ら) = flat; ひら = flat|平和 へいわ = peace; 平日 へいじつ = weekday; 平仮名 ひらがな = hiragana|
太|fat; thick|タイ; タ|ふと(い) = thick; ふと(る) = get fat|太い ふとい = thick, fat; 太る ふとる = to put on weight; 太陽 たいよう = the sun|大 with one extra dot.
加|add|カ|くわ(える) = add; くわ(わる) = join|参加 さんか = participation; 加える くわえる = to add; 増加 ぞうか = increase|
易|easy; trade|エキ; イ|やさ(しい) = easy|易しい やさしい = easy; 貿易 ぼうえき = trade; 容易 ようい = easy, simple|易しい is easy; 優しい (also やさしい) is kind.
難|difficult|ナン|むずか(しい) = difficult; かた(い) = hard to|難しい むずかしい = difficult; 難民 なんみん = refugee; 非難 ひなん = criticism|
静|quiet|セイ; ジョウ|しず(か) = quiet; しず(まる) = calm down|静か しずか = quiet; 冷静 れいせい = calm, cool-headed; 静まる しずまる = to quiet down|
忙|busy|ボウ|いそが(しい) = busy|忙しい いそがしい = busy; 多忙 たぼう = very busy; 忙殺 ぼうさつ = being swamped with work|忄 (heart) and 亡 (lost): no time to think.
雑|mixed; rough|ザツ; ゾウ|-|雑誌 ざっし = magazine; 複雑 ふくざつ = complicated; 雑音 ざつおん = noise|
精|spirit; refined|セイ; ショウ|-|精神 せいしん = spirit, mind; 精一杯 せいいっぱい = as hard as one can; 精密 せいみつ = precise|
絶|cut off; absolute|ゼツ|た(える) = die out; た(やす) = end; た(つ) = cut off|絶対 ぜったい = absolutely; 絶えず たえず = constantly; 絶望 ぜつぼう = despair|
深|deep|シン|ふか(い) = deep; ふか(める) = deepen|深い ふかい = deep; 深夜 しんや = late at night; 深刻 しんこく = serious|
暗|dark|アン|くら(い) = dark|暗い くらい = dark; 暗記 あんき = learning by heart; 暗証番号 あんしょうばんごう = PIN number|
寒|cold|カン|さむ(い) = cold|寒い さむい = cold (weather); 寒さ さむさ = the cold; 寒気 さむけ = chill, shivers|寒い is for cold weather; for things you touch, use 冷たい.
良|good|リョウ|よ(い) = good; い(い) = good|良い よい = good; 仲良し なかよし = close friend; 不良 ふりょう = bad, delinquent|
偉|great; admirable|イ|えら(い) = great, admirable|偉い えらい = great, admirable; 偉大 いだい = great; 偉人 いじん = great person|
優|kind; excellent|ユウ|やさ(しい) = kind; すぐ(れる) = excel|優しい やさしい = kind, gentle; 優勝 ゆうしょう = championship win; 女優 じょゆう = actress|
適|suitable|テキ|-|適当 てきとう = suitable; careless; 快適 かいてき = comfortable; 適切 てきせつ = appropriate|
似|resemble|ジ|に(る) = resemble|似る にる = to look like; 似合う にあう = to suit; 真似 まね = imitation|
化|change; -ize|カ; ケ|ば(ける) = turn into; ば(かす) = bewitch|文化 ぶんか = culture; 変化 へんか = change; お化け おばけ = ghost|
変|change; strange|ヘン|か(わる) = change; か(える) = change (something)|変 へん = strange; 大変 たいへん = very, terrible; 変わる かわる = to change|
成|become; succeed|セイ; ジョウ|な(る) = become; な(す) = achieve|成功 せいこう = success; 成人 せいじん = adult; 成績 せいせき = results, grades|
存|exist; know|ソン; ゾン|-|存在 そんざい = existence; 保存 ほぞん = saving, preservation; ご存じ ごぞんじ = (you) know (polite)|
在|exist; be in|ザイ|あ(る) = be, exist|現在 げんざい = now, present; 存在 そんざい = existence; 滞在 たいざい = stay|
実|truth; fruit|ジツ|み = fruit, nut; みの(る) = bear fruit|実は じつは = actually, to tell the truth; 事実 じじつ = fact; 実験 じっけん = experiment|
現|appear; present|ゲン|あらわ(れる) = appear; あらわ(す) = show|現金 げんきん = cash; 表現 ひょうげん = expression; 現れる あらわれる = to appear|
亡|die; lost|ボウ; モウ|な(い) = dead; な(き) = the late|亡くなる なくなる = to pass away; 死亡 しぼう = death; 亡命 ぼうめい = exile|
消|put out; disappear|ショウ|き(える) = go out, disappear; け(す) = put out, turn off|消す けす = to turn off, erase; 消える きえる = to disappear; 消しゴム けしゴム = eraser|
残|remain; leave|ザン|のこ(る) = remain; のこ(す) = leave behind|残る のこる = to remain; 残念 ざんねん = what a pity; 残業 ざんぎょう = overtime work|
失|lose|シツ|うしな(う) = lose|失敗 しっぱい = failure, mistake; 失礼 しつれい = rude, excuse me; 失う うしなう = to lose|
示|show|ジ; シ|しめ(す) = show, point out|示す しめす = to show; 表示 ひょうじ = display, indication; 指示 しじ = instructions|
表|surface; show; table|ヒョウ|おもて = surface, front; あらわ(す) = express; あらわ(れる) = appear|発表 はっぴょう = announcement, presentation; 表 おもて = front, outside; 表す あらわす = to express|
術|art; technique|ジュツ|-|美術 びじゅつ = fine art; 技術 ぎじゅつ = technology, skill; 手術 しゅじゅつ = operation (surgery)|
式|ceremony; style|シキ|-|結婚式 けっこんしき = wedding; 正式 せいしき = official, formal; 方式 ほうしき = method, system|
形|shape|ケイ; ギョウ|かたち = shape; かた = form|形 かたち = shape; 人形 にんぎょう = doll; 形式 けいしき = form, format|
記|write down|キ|しる(す) = write down|日記 にっき = diary; 記者 きしゃ = reporter; 記念 きねん = commemoration|
組|group; put together|ソ|く(む) = put together; くみ = group, class|番組 ばんぐみ = (TV) programme; 組む くむ = to put together; 組織 そしき = organization|
構|build; mind|コウ|かま(える) = set up; かま(う) = mind, care|結構 けっこう = fine, quite; 構わない かまわない = it doesn't matter; 構造 こうぞう = structure|
備|prepare|ビ|そな(える) = prepare; そな(わる) = be equipped|準備 じゅんび = preparation; 備える そなえる = to prepare for; 設備 せつび = equipment, facilities|
容|contain; appearance|ヨウ|-|内容 ないよう = content; 美容院 びよういん = hair salon; 容器 ようき = container|
関|barrier; relation|カン|せき = barrier; かか(わる) = be involved|関係 かんけい = relationship; 玄関 げんかん = entrance hall; 関心 かんしん = interest|
交|mix; exchange|コウ|まじ(わる) = cross; ま(ぜる) = mix; か(わす) = exchange|交通 こうつう = traffic, transport; 交番 こうばん = police box; 交換 こうかん = exchange|
互|mutual|ゴ|たが(い) = each other|お互い おたがい = each other; 相互 そうご = mutual; 互角 ごかく = even, equal|
共|together|キョウ|とも = together|共に ともに = together; 公共 こうきょう = public; 共通 きょうつう = common, shared|
相|mutual; minister|ソウ; ショウ|あい = together|相手 あいて = partner, opponent; 相談 そうだん = advice, consultation; 首相 しゅしょう = prime minister|
対|opposite; versus|タイ; ツイ|-|反対 はんたい = opposite, against; 対する たいする = toward, against; 絶対 ぜったい = absolutely|2対1 (にたいいち): two to one.
際|occasion; edge|サイ|きわ = edge|国際 こくさい = international; 実際 じっさい = actually, in reality; 際 さい = when, on the occasion of|
因|cause|イン|よ(る) = depend on|原因 げんいん = cause; 要因 よういん = main factor; 死因 しいん = cause of death|
由|reason|ユ; ユウ; ユイ|よし = reason|理由 りゆう = reason; 自由 じゆう = freedom; 経由 けいゆ = via|
合|fit; match|ゴウ; ガッ; カッ|あ(う) = fit, match; あ(わせる) = put together|間に合う まにあう = to be in time; 試合 しあい = match, game; 合格 ごうかく = passing (an exam)|
緒|cord; beginning|ショ; チョ|お = cord, string|一緒 いっしょ = together; 情緒 じょうちょ = emotion, atmosphere; 鼻緒 はなお = sandal strap|
反|against; opposite|ハン; ホン; タン|そ(る) = bend back; そ(らす) = bend|反対 はんたい = opposite, against; 反省 はんせい = reflection, regret; 反応 はんのう = reaction|
才|talent; years old|サイ|-|天才 てんさい = genius; 才能 さいのう = talent; 秀才 しゅうさい = brilliant student|才 is a simpler way to write 歳 in ages.
王|king|オウ|-|王様 おうさま = king; 女王 じょおう = queen; 王子 おうじ = prince|
号|number; sign|ゴウ|-|番号 ばんごう = number; 信号 しんごう = traffic light; 記号 きごう = symbol|
番|number; turn|バン|-|番号 ばんごう = number; 一番 いちばん = number one, most; 順番 じゅんばん = order, turn|
類|kind; sort|ルイ|たぐ(い) = kind, sort|種類 しゅるい = kind, type; 書類 しょるい = documents; 人類 じんるい = humankind|
例|example|レイ|たと(える) = compare|例えば たとえば = for example; 例 れい = example; 例外 れいがい = exception|
列|row; line|レツ|-|列 れつ = line, queue; 行列 ぎょうれつ = queue; 列車 れっしゃ = train|
位|rank; place|イ|くらい = rank, about|位 くらい = about, rank; 一位 いちい = first place; 単位 たんい = unit, credit|
格|status; rule|カク; コウ|-|合格 ごうかく = passing (an exam); 性格 せいかく = personality; 価格 かかく = price|
性|nature; sex|セイ; ショウ|さが = nature|女性 じょせい = woman; 性格 せいかく = personality; 可能性 かのうせい = possibility|
能|ability|ノウ|-|可能 かのう = possible; 才能 さいのう = talent; 能力 のうりょく = ability|
部|part; section|ブ|-|部屋 へや = room; 全部 ぜんぶ = all; 部長 ぶちょう = head of department|部屋 is a special reading: へや.
種|kind; seed|シュ|たね = seed|種類 しゅるい = kind, type; 種 たね = seed; 人種 じんしゅ = race|
科|subject; department|カ|-|科学 かがく = science; 教科書 きょうかしょ = textbook; 内科 ないか = internal medicine|
受|receive; take|ジュ|う(ける) = receive, take; う(かる) = pass (an exam)|受ける うける = to receive, take (a test); 受付 うけつけ = reception desk; 受験 じゅけん = taking an exam|
助|help|ジョ|たす(ける) = help, save; たす(かる) = be saved; すけ = help|助ける たすける = to help, save; 助かる たすかる = to be a help; 手助け てだすけ = help|
支|support; branch|シ|ささ(える) = support|支える ささえる = to support; 支店 してん = branch office; 支度 したく = preparation|
伝|pass on; tell|デン|つた(える) = pass on; つた(わる) = be passed on; つた(う) = go along|伝える つたえる = to tell, pass on; 手伝う てつだう = to help; 伝統 でんとう = tradition|
調|check; tune|チョウ|しら(べる) = look up, check; ととの(える) = prepare|調べる しらべる = to look up, check; 調子 ちょうし = condition, how things are going; 強調 きょうちょう = emphasis|
得|gain|トク|え(る) = gain; う(る) = can|得意 とくい = good at; 得る える = to gain; 説得 せっとく = persuasion|
困|in trouble|コン|こま(る) = be in trouble|困る こまる = to be in trouble; 困難 こんなん = difficulty; 貧困 ひんこん = poverty|木 (tree) boxed in by 囗: no room to grow.
置|put; place|チ|お(く) = put|置く おく = to put, place; 位置 いち = position; 物置 ものおき = storeroom|
違|differ|イ|ちが(う) = differ, be wrong; ちが(える) = mistake|違う ちがう = to be different, be wrong; 間違い まちがい = mistake; 違反 いはん = violation|
供|offer; child|キョウ; ク|そな(える) = offer; とも = companion|子供 こども = child; 提供 ていきょう = offer, sponsorship; お供え おそなえ = offering|
断|cut off; refuse|ダン|ことわ(る) = refuse; た(つ) = cut off|断る ことわる = to refuse; 判断 はんだん = judgement; 横断 おうだん = crossing|
参|go; visit (humbly)|サン|まい(る) = go, come (humble)|参加 さんか = participation; 参る まいる = to go, come (humble); 墓参り はかまいり = visiting a grave|
育|raise; grow up|イク|そだ(つ) = grow up; そだ(てる) = raise|育てる そだてる = to raise, bring up; 教育 きょういく = education; 体育 たいいく = PE (sport at school)|
流|flow|リュウ; ル|なが(れる) = flow; なが(す) = let flow|流れる ながれる = to flow; 流行 りゅうこう = fashion, trend; 交流 こうりゅう = exchange, interaction|
命|life; order|メイ; ミョウ|いのち = life|命 いのち = life; 一生懸命 いっしょうけんめい = as hard as one can; 生命 せいめい = life|
神|god; spirit|シン; ジン|かみ = god; かん = god|神社 じんじゃ = shrine; 神様 かみさま = god; 神経 しんけい = nerve|
便|convenient; mail|ベン; ビン|たよ(り) = news, letter|便利 べんり = convenient; 郵便 ゆうびん = mail, post; 不便 ふべん = inconvenient|
利|profit; use|リ|き(く) = work, be effective|便利 べんり = convenient; 利用 りよう = use; 有利 ゆうり = advantage|
和|peace; Japanese style|ワ; オ|やわ(らぐ) = soften; なご(やか) = friendly|平和 へいわ = peace; 和食 わしょく = Japanese food; 和室 わしつ = Japanese-style room|和 also means Japanese: 和英 (わえい), Japanese-English.
機|machine; chance|キ|はた = loom|飛行機 ひこうき = aeroplane; 機会 きかい = chance, opportunity; 機械 きかい = machine|
観|view; look at|カン|み(る) = see|観光 かんこう = sightseeing; 観客 かんきゃく = audience; 観察 かんさつ = observation|
報|report; news|ホウ|むく(いる) = repay|天気予報 てんきよほう = weather forecast; 情報 じょうほう = information; 報告 ほうこく = report|
座|seat; sit|ザ|すわ(る) = sit|座る すわる = to sit; 座席 ざせき = seat; 口座 こうざ = bank account|
差|difference|サ|さ(す) = hold up (an umbrella)|差 さ = difference; 時差 じさ = time difference; 交差点 こうさてん = crossroads|
限|limit|ゲン|かぎ(る) = limit|限る かぎる = to limit; 限界 げんかい = limit; 期限 きげん = deadline, time limit|
活|lively; activity|カツ|い(きる) = live; い(かす) = make use of|生活 せいかつ = life, daily life; 活動 かつどう = activity; 部活 ぶかつ = school club|
内|inside|ナイ; ダイ|うち = inside, home|案内 あんない = guide, information; 内側 うちがわ = inside; 以内 いない = within|
他|other|タ|ほか = other|他 ほか = other; 他人 たにん = other people, stranger; その他 そのた = and others|
回|times; turn round|カイ; エ|まわ(る) = go round; まわ(す) = turn|一回 いっかい = once; 回る まわる = to go round; 今回 こんかい = this time|
当|hit; right|トウ|あ(たる) = hit, win; あ(てる) = hit, guess|本当 ほんとう = true, really; 当たる あたる = to hit, win; お弁当 おべんとう = boxed lunch|
直|straight; fix|チョク; ジキ|なお(す) = fix, correct; なお(る) = be fixed; ただ(ちに) = at once|直す なおす = to fix, correct; 正直 しょうじき = honest; 素直 すなお = honest, obedient|
点|point; dot|テン|-|点 てん = point, mark; 点数 てんすう = score; 交差点 こうさてん = crossroads|
欠|lack; absent|ケツ|か(ける) = be missing; か(く) = lack|欠席 けっせき = absence; 欠点 けってん = fault, weakness; 欠ける かける = to be missing, chip|
必|certain; must|ヒツ|かなら(ず) = without fail|必ず かならず = always, without fail; 必要 ひつよう = necessary; 必死 ひっし = desperate|
未|not yet|ミ; ビ|いま(だ) = still not|未来 みらい = future; 未満 みまん = under, less than; 未成年 みせいねん = minor, under-age|The top line is shorter than in 末 (end).
所|place|ショ|ところ = place|所 ところ = place; 住所 じゅうしょ = address; 台所 だいどころ = kitchen|
具|tool; ingredient|グ|-|道具 どうぐ = tool; 家具 かぐ = furniture; 具合 ぐあい = condition|
要|need; main point|ヨウ|い(る) = need; かなめ = pivot|必要 ひつよう = necessary; 要る いる = to need; 重要 じゅうよう = important|
最|most|サイ|もっと(も) = most|最近 さいきん = recently; 最後 さいご = the last; 最高 さいこう = the best|
完|complete|カン|-|完成 かんせい = completion; 完全 かんぜん = perfect, complete; 完了 かんりょう = finish|
様|Mr, Ms; way|ヨウ|さま = Mr, Ms (polite)|お客様 おきゃくさま = customer, guest (polite); 様子 ようす = state, appearance; 同様 どうよう = the same|様 after a name is more polite than さん.
然|so; like that|ゼン; ネン|しか(し) = however|自然 しぜん = nature; 全然 ぜんぜん = (not) at all; 当然 とうぜん = naturally, of course|
非|not; wrong|ヒ|あら(ず) = not|非常口 ひじょうぐち = emergency exit; 非常に ひじょうに = extremely; 是非 ぜひ = by all means|
常|usual; always|ジョウ|つね = always; とこ = ever|日常 にちじょう = everyday; 非常に ひじょうに = extremely; 正常 せいじょう = normal|
確|certain; check|カク|たし(か) = sure; たし(かめる) = make sure|確か たしか = certain, if I remember right; 確認 かくにん = check, confirmation; 正確 せいかく = accurate|
偶|by chance; even (number)|グウ|たま = rare|偶然 ぐうぜん = by chance; 偶数 ぐうすう = even number; 配偶者 はいぐうしゃ = spouse|
"""

_DIGRAPH = {}
_MONO = dict(zip(
    "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽぁぃぅぇぉ",
    "a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n "
    "ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po a i u e o".split()))
for _k, _r in (("き", "ky"), ("し", "sh"), ("ち", "ch"), ("に", "ny"), ("ひ", "hy"), ("み", "my"), ("り", "ry"),
               ("ぎ", "gy"), ("じ", "j"), ("び", "by"), ("ぴ", "py")):
    for _s, _v in (("ゃ", "a"), ("ゅ", "u"), ("ょ", "o")):
        _DIGRAPH[_k + _s] = _r + _v


def _hira(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)


def romaji(kana):
    """Hepburn romaji, long vowels as written (kou, juu), n' before a vowel or y, brackets kept."""
    s = _hira(kana)
    out, i = [], 0
    while i < len(s):
        two, c = s[i:i + 2], s[i]
        if two in _DIGRAPH:
            out.append(_DIGRAPH[two]); i += 2; continue
        if c == "っ":
            nxt = s[i + 1:i + 3] if s[i + 1:i + 3] in _DIGRAPH else s[i + 1:i + 2]
            if nxt == "(":
                nxt = s[i + 2:i + 4] if s[i + 2:i + 4] in _DIGRAPH else s[i + 2:i + 3]
            r = _DIGRAPH.get(nxt) or _MONO.get(nxt, "")
            out.append("t" if r.startswith("ch") else r[:1]); i += 1; continue
        if c == "ん":
            nxt = s[i + 1:i + 2]
            r = _MONO.get(nxt, "")
            out.append("n'" if r[:1] in ("a", "i", "u", "e", "o", "y") else "n"); i += 1; continue
        if c in "()":
            out.append(c); i += 1; continue
        if c not in _MONO:
            raise ValueError("no romaji for %r in %r" % (c, kana))
        out.append(_MONO[c]); i += 1
    return "".join(out)


def parse():
    out = {}
    for line in RAW.strip().splitlines():
        k, meaning, on, kun, words, tip = (line.split("|") + [""])[:6]
        ons = [] if on.strip() == "-" else [(x.strip(), romaji(x.strip())) for x in on.split(";")]
        kuns = []
        if kun.strip() != "-":
            for x in kun.split(";"):
                if "=" not in x:  # a gloss with its own semicolon continues the previous one
                    kana, rom, gloss = kuns.pop()
                    kuns.append((kana, rom, gloss + "; " + x.strip()))
                    continue
                left, gloss = x.split("=")
                kana = left.strip()
                kuns.append((kana, romaji(kana), gloss.strip()))
        ws = []
        for x in words.split(";"):
            if "=" not in x:
                w, kana, rom, eng = ws.pop()
                ws.append((w, kana, rom, eng + "; " + x.strip()))
                continue
            left, eng = x.split("=")
            w, kana = left.strip().split(" ")
            ws.append((w, kana, romaji(kana), eng.strip()))
        out[k] = dict(meaning=meaning.replace(";", ","), on=ons, kun=kuns, words=ws, tip=tip.strip())
    return out


DATA = parse()
ORDER = "".join(k for _, ks in PARTS for k in ks)
assert len(set(ORDER)) == len(ORDER) == 367, len(ORDER)
assert set(DATA) == set(ORDER), (sorted(set(DATA) ^ set(ORDER)))
assert all(len(v["words"]) == 3 for v in DATA.values()), [k for k, v in DATA.items() if len(v["words"]) != 3]
assert all(k in w[0] for k, v in DATA.items() for w in v["words"]), [(k, w[0]) for k, v in DATA.items() for w in v["words"] if k not in w[0]]
