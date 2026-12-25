# N4 kanji data, written for this workbook.
# 165 kanji: the 166 kanji of common N4 study lists, minus 少, which is already in the N5 book.
# Line format:  kanji | meaning | ON readings | KUN readings | example words | tip (optional)
#   ON:    "キョウ; ケイ"                       (katakana; romaji is added by parse())
#   KUN:   "はや(い) = early; ..."              ("-" when none is taught here)
#   words: "早い はやい = early; ..."           (exactly three)
# Romaji: Hepburn, long vowels written ou / uu / ii, as on hiragana-chart.com.

PARTS = [
    ("Family and people", "兄弟姉妹親族私自者員主"),
    ("Body and health", "体手足口目心力病医院"),
    ("Time and seasons", "春夏秋冬朝昼夜夕週曜早代世度"),
    ("Places and buildings", "町京店屋室家堂館駅道場地社住"),
    ("Nature and animals", "田野海空風花犬牛魚鳥"),
    ("Food and things", "肉茶飯飲料味品物服紙図写画映銀"),
    ("Colours and describing words", "赤青黒色重安悪新古広多同特真明"),
    ("Going and moving", "走歩止起動運転通送帰去近急旅"),
    ("Everyday actions", "開集着待持使始終発借貸売買切"),
    ("Thinking and speaking", "言思考知答問計意"),
    ("School and study", "文字漢英教勉強習試験研究理題質"),
    ("Work and making", "工仕事業作建会界"),
    ("Useful words and ideas", "正立元公方台用不音有死以楽歌別注洋"),
]

RAW = """
兄|older brother|キョウ; ケイ|あに = (my) older brother|兄 あに = (my) older brother; お兄さん おにいさん = (someone's) older brother; 兄弟 きょうだい = brothers and sisters|Say あに for your own brother and お兄さん for someone else's.
弟|younger brother|ダイ; テイ; デ|おとうと = younger brother|弟 おとうと = younger brother; 兄弟 きょうだい = brothers and sisters; 弟子 でし = pupil, apprentice|
姉|older sister|シ|あね = (my) older sister|姉 あね = (my) older sister; お姉さん おねえさん = (someone's) older sister; 姉妹 しまい = sisters|The left side, 女, means woman. 妹 has it too.
妹|younger sister|マイ|いもうと = younger sister|妹 いもうと = younger sister; 妹さん いもうとさん = (someone's) younger sister; 姉妹 しまい = sisters|
親|parent; close|シン|おや = parent; した(しい) = close, friendly|親 おや = parent; 両親 りょうしん = parents; 親切 しんせつ = kind|
族|family; tribe|ゾク|-|家族 かぞく = family; 水族館 すいぞくかん = aquarium; 民族 みんぞく = ethnic group|
私|I; private|シ|わたし = I, me; わたくし = I (formal)|私 わたし = I, me; 私たち わたしたち = we, us; 私立 しりつ = private (school)|
自|self|ジ; シ|みずか(ら) = oneself|自分 じぶん = oneself; 自転車 じてんしゃ = bicycle; 自然 しぜん = nature|
者|person|シャ|もの = person|医者 いしゃ = doctor; 学者 がくしゃ = scholar; 若者 わかもの = young people|
員|member|イン|-|会社員 かいしゃいん = office worker; 店員 てんいん = shop assistant; 駅員 えきいん = station staff|
主|master; main|シュ; ス|ぬし = owner; おも = main|主人 しゅじん = husband; master; 主に おもに = mainly; 主語 しゅご = subject (grammar)|
体|body|タイ; テイ|からだ = body|体 からだ = body; 体育 たいいく = PE (sport at school); 大体 だいたい = mostly, about|
手|hand|シュ|て = hand|手 て = hand; 上手 じょうず = good at; 手紙 てがみ = letter|
足|foot; leg; enough|ソク|あし = foot, leg; た(りる) = be enough; た(す) = add|足 あし = foot, leg; 足りる たりる = to be enough; 一足 いっそく = one pair (of shoes)|
口|mouth|コウ; ク|くち = mouth|口 くち = mouth; 入口 いりぐち = entrance; 人口 じんこう = population|A square, open mouth.
目|eye|モク|め = eye|目 め = eye; 一つ目 ひとつめ = the first one; 目的 もくてき = purpose|
心|heart; mind|シン|こころ = heart, mind|心 こころ = heart, mind; 安心 あんしん = relief; 心配 しんぱい = worry|
力|power; strength|リョク; リキ|ちから = power, strength|力 ちから = power, strength; 電力 でんりょく = electric power; 力持ち ちからもち = strong person|
病|illness|ビョウ|やまい = illness; や(む) = fall ill|病気 びょうき = illness; 病院 びょういん = hospital; 病人 びょうにん = sick person|
医|medicine; doctor|イ|-|医者 いしゃ = doctor; 医学 いがく = medical science; 歯医者 はいしゃ = dentist|
院|institution; hospital|イン|-|病院 びょういん = hospital; 入院 にゅういん = going into hospital; 大学院 だいがくいん = graduate school|
春|spring|シュン|はる = spring|春 はる = spring; 春休み はるやすみ = spring break; 青春 せいしゅん = youth|
夏|summer|カ; ゲ|なつ = summer|夏 なつ = summer; 夏休み なつやすみ = summer holidays; 初夏 しょか = early summer|
秋|autumn|シュウ|あき = autumn|秋 あき = autumn; 秋風 あきかぜ = autumn wind; 春夏秋冬 しゅんかしゅうとう = the four seasons|
冬|winter|トウ|ふゆ = winter|冬 ふゆ = winter; 冬休み ふゆやすみ = winter holidays; 冬眠 とうみん = hibernation|
朝|morning|チョウ|あさ = morning|朝 あさ = morning; 毎朝 まいあさ = every morning; 朝ご飯 あさごはん = breakfast|
昼|noon; daytime|チュウ|ひる = noon, daytime|昼 ひる = noon, daytime; 昼ご飯 ひるごはん = lunch; 昼食 ちゅうしょく = lunch (formal)|
夜|night|ヤ|よる = night; よ = night|夜 よる = night; 今夜 こんや = tonight; 夜中 よなか = middle of the night|
夕|evening|セキ|ゆう = evening|夕方 ゆうがた = evening; 夕飯 ゆうはん = dinner; 七夕 たなばた = Tanabata (star festival)|七夕 has a special reading: learn it as one word.
週|week|シュウ|-|今週 こんしゅう = this week; 毎週 まいしゅう = every week; 週末 しゅうまつ = weekend|
曜|day of the week|ヨウ|-|日曜日 にちようび = Sunday; 月曜日 げつようび = Monday; 何曜日 なんようび = what day of the week|
早|early; fast|ソウ|はや(い) = early; はや(める) = bring forward|早い はやい = early; 早口 はやくち = talking fast; 早朝 そうちょう = early morning|For fast speed, Japanese usually writes 速い (also はやい).
代|generation; fee; replace|ダイ; タイ|か(わる) = take the place of; よ = era|時代 じだい = era; 電気代 でんきだい = electricity bill; 代わり かわり = substitute|
世|world; generation|セイ; セ|よ = world, society|世界 せかい = the world; 世話 せわ = care, looking after; 世の中 よのなか = society, the world|
度|degree; times|ド; タク|たび = time, occasion|今度 こんど = next time; 一度 いちど = once; 温度 おんど = temperature|
町|town|チョウ|まち = town|町 まち = town; 下町 したまち = old downtown; 町長 ちょうちょう = town mayor|
京|capital|キョウ; ケイ|-|東京 とうきょう = Tokyo; 京都 きょうと = Kyoto; 上京 じょうきょう = moving to Tokyo|
店|shop|テン|みせ = shop|店 みせ = shop; 店員 てんいん = shop assistant; 喫茶店 きっさてん = café|
屋|roof; shop|オク|や = shop, house|部屋 へや = room; 本屋 ほんや = bookshop; 屋上 おくじょう = rooftop|Added to a word, 屋 makes a shop: 本屋, 花屋, 魚屋.
室|room|シツ|むろ = cellar|教室 きょうしつ = classroom; 会議室 かいぎしつ = meeting room; 室内 しつない = indoors|
家|house; family|カ; ケ|いえ = house; うち = home; や = house|家 いえ = house; 家族 かぞく = family; 作家 さっか = writer|
堂|hall|ドウ|-|食堂 しょくどう = dining hall, canteen; 講堂 こうどう = auditorium; 本堂 ほんどう = main hall (of a temple)|
館|large building|カン|やかた = mansion|図書館 としょかん = library; 映画館 えいがかん = cinema; 旅館 りょかん = Japanese inn|
駅|station|エキ|-|駅 えき = station; 駅前 えきまえ = in front of the station; 駅員 えきいん = station staff|The left side, 馬, means horse: stations were once where horses were changed.
道|road; way|ドウ; トウ|みち = road, way|道 みち = road, way; 水道 すいどう = water supply; 柔道 じゅうどう = judo|
場|place|ジョウ|ば = place|場所 ばしょ = place; 会場 かいじょう = venue; 工場 こうじょう = factory|
地|ground; land|チ; ジ|-|地図 ちず = map; 地下鉄 ちかてつ = subway; 地震 じしん = earthquake|
社|company; shrine|シャ|やしろ = shrine|会社 かいしゃ = company; 社長 しゃちょう = company president; 神社 じんじゃ = Shinto shrine|
住|live; dwell|ジュウ|す(む) = live|住む すむ = to live; 住所 じゅうしょ = address; 住民 じゅうみん = residents|
田|rice field|デン|た = rice field|田んぼ たんぼ = rice paddy; 田中 たなか = Tanaka (a family name); 水田 すいでん = paddy field|A field divided into four plots.
野|field; wild|ヤ|の = field|野菜 やさい = vegetables; 野球 やきゅう = baseball; 野原 のはら = field, meadow|
海|sea|カイ|うみ = sea|海 うみ = sea; 海外 かいがい = overseas; 海岸 かいがん = seashore|
空|sky; empty|クウ|そら = sky; あ(く) = become empty; から = empty|空 そら = sky; 空港 くうこう = airport; 空く あく = to become free (a seat, a room)|
風|wind; style|フウ; フ|かぜ = wind|風 かぜ = wind; 台風 たいふう = typhoon; 和風 わふう = Japanese style|
花|flower|カ|はな = flower|花 はな = flower; 花見 はなみ = cherry-blossom viewing; 花火 はなび = fireworks|
犬|dog|ケン|いぬ = dog|犬 いぬ = dog; 子犬 こいぬ = puppy; 番犬 ばんけん = guard dog|Like 大 with an extra dot: the dog's ear.
牛|cow|ギュウ|うし = cow|牛 うし = cow; 牛肉 ぎゅうにく = beef; 牛乳 ぎゅうにゅう = milk|
魚|fish|ギョ|さかな = fish; うお = fish|魚 さかな = fish; 金魚 きんぎょ = goldfish; 魚屋 さかなや = fishmonger|
鳥|bird|チョウ|とり = bird|鳥 とり = bird; 小鳥 ことり = small bird; 焼き鳥 やきとり = grilled chicken skewers|
肉|meat|ニク|-|肉 にく = meat; 牛肉 ぎゅうにく = beef; 鶏肉 とりにく = chicken (meat)|
茶|tea|チャ; サ|-|お茶 おちゃ = (green) tea; 茶色 ちゃいろ = brown; 喫茶店 きっさてん = café|
飯|cooked rice; meal|ハン|めし = meal, rice|ご飯 ごはん = rice; meal; 晩ご飯 ばんごはん = dinner; 朝飯 あさめし = breakfast (casual)|
飲|drink|イン|の(む) = drink|飲む のむ = to drink; 飲み物 のみもの = a drink; 飲食店 いんしょくてん = restaurant|The left side, 食, means eat. 飯 and 館 have it too.
料|fee; materials|リョウ|-|料理 りょうり = cooking, dish; 料金 りょうきん = fee, charge; 材料 ざいりょう = ingredients|
味|taste|ミ|あじ = taste; あじ(わう) = savour|味 あじ = taste; 意味 いみ = meaning; 趣味 しゅみ = hobby|
品|goods; article|ヒン|しな = goods|品物 しなもの = goods; 食品 しょくひん = food products; 作品 さくひん = work (of art)|Three mouths, 口, stacked up.
物|thing|ブツ; モツ|もの = thing|物 もの = thing; 買い物 かいもの = shopping; 動物 どうぶつ = animal|
服|clothes|フク|-|服 ふく = clothes; 洋服 ようふく = (Western) clothes; 和服 わふく = kimono, Japanese clothes|
紙|paper|シ|かみ = paper|紙 かみ = paper; 手紙 てがみ = letter; 和紙 わし = Japanese paper|
図|drawing; plan|ズ; ト|はか(る) = plan|地図 ちず = map; 図書館 としょかん = library; 図 ず = figure, diagram|
写|copy; photograph|シャ|うつ(す) = copy; photograph; うつ(る) = appear (in a photo)|写真 しゃしん = photograph; 写す うつす = to copy; to take (a photo); 写る うつる = to appear (in a photo)|
画|picture; stroke|ガ; カク|-|映画 えいが = film, movie; 画家 がか = painter; 計画 けいかく = plan|
映|reflect; project|エイ|うつ(る) = be reflected; うつ(す) = reflect, project|映画 えいが = film, movie; 映る うつる = to be reflected; 上映 じょうえい = screening|
銀|silver|ギン|-|銀行 ぎんこう = bank; 銀色 ぎんいろ = silver (colour); 銀 ぎん = silver|
赤|red|セキ|あか = red; あか(い) = red|赤い あかい = red; 赤ちゃん あかちゃん = baby; 赤字 あかじ = deficit, in the red|
青|blue; green|セイ; ショウ|あお = blue; あお(い) = blue|青い あおい = blue; 青空 あおぞら = blue sky; 青年 せいねん = young man|青 also covers green: a green traffic light is 青信号.
黒|black|コク|くろ = black; くろ(い) = black|黒い くろい = black; 白黒 しろくろ = black and white; 黒板 こくばん = blackboard|
色|colour|ショク; シキ|いろ = colour|色 いろ = colour; 茶色 ちゃいろ = brown; 景色 けしき = scenery|
重|heavy|ジュウ; チョウ|おも(い) = heavy; かさ(なる) = pile up|重い おもい = heavy; 体重 たいじゅう = body weight; 重要 じゅうよう = important|
安|cheap; peaceful|アン|やす(い) = cheap|安い やすい = cheap; 安心 あんしん = relief; 不安 ふあん = anxiety|A woman, 女, safe under a roof.
悪|bad|アク; オ|わる(い) = bad|悪い わるい = bad; 悪口 わるぐち = saying bad things about someone; 最悪 さいあく = the worst|
新|new|シン|あたら(しい) = new|新しい あたらしい = new; 新聞 しんぶん = newspaper; 新幹線 しんかんせん = bullet train|
古|old|コ|ふる(い) = old|古い ふるい = old; 中古 ちゅうこ = second-hand; 古本 ふるほん = second-hand book|古い is for things. For old people, use 年を取った.
広|wide|コウ|ひろ(い) = wide; ひろ(げる) = spread|広い ひろい = wide, spacious; 広場 ひろば = square, plaza; 広告 こうこく = advertisement|
多|many|タ|おお(い) = many|多い おおい = many; 多分 たぶん = probably; 多少 たしょう = more or less|
同|same|ドウ|おな(じ) = same|同じ おなじ = same; 同時 どうじ = at the same time; 同級生 どうきゅうせい = classmate|
特|special|トク|-|特に とくに = especially; 特別 とくべつ = special; 特急 とっきゅう = limited express (train)|
真|true; real|シン|ま = pure, exactly|真ん中 まんなか = the middle; 写真 しゃしん = photograph; 真っ白 まっしろ = pure white|
明|bright|メイ; ミョウ|あか(るい) = bright; あ(ける) = dawn; あ(かり) = light|明るい あかるい = bright; 説明 せつめい = explanation; 明日 あした = tomorrow|Sun 日 and moon 月 together: bright. 明日 has a special reading.
走|run|ソウ|はし(る) = run|走る はしる = to run; 競走 きょうそう = race; 走者 そうしゃ = runner|
歩|walk|ホ; ブ|ある(く) = walk|歩く あるく = to walk; 散歩 さんぽ = a walk, a stroll; 歩道 ほどう = pavement, sidewalk|
止|stop|シ|と(まる) = stop; と(める) = stop (something)|止まる とまる = to stop; 中止 ちゅうし = cancellation; 禁止 きんし = prohibition|
起|get up; happen|キ|お(きる) = get up; お(こす) = wake someone up; お(こる) = happen|起きる おきる = to get up; 起こす おこす = to wake someone up; 起立 きりつ = stand up (in class)|
動|move|ドウ|うご(く) = move; うご(かす) = move (something)|動く うごく = to move; 動物 どうぶつ = animal; 運動 うんどう = exercise|
運|carry; luck|ウン|はこ(ぶ) = carry|運ぶ はこぶ = to carry; 運転 うんてん = driving; 運動 うんどう = exercise|
転|roll; turn|テン|ころ(ぶ) = fall over; ころ(がる) = roll|転ぶ ころぶ = to fall over; 自転車 じてんしゃ = bicycle; 運転手 うんてんしゅ = driver|
通|pass through; commute|ツウ; ツ|とお(る) = pass; とお(す) = let through; かよ(う) = commute|通る とおる = to pass; 通う かよう = to commute, attend; 交通 こうつう = traffic|
送|send|ソウ|おく(る) = send|送る おくる = to send; 放送 ほうそう = broadcast; 送料 そうりょう = shipping fee|
帰|return home|キ|かえ(る) = return home; かえ(す) = send back|帰る かえる = to go home; 帰国 きこく = going back to one's country; 日帰り ひがえり = day trip|
去|leave; past|キョ; コ|さ(る) = leave|去年 きょねん = last year; 過去 かこ = the past; 去る さる = to leave|
近|near|キン|ちか(い) = near|近い ちかい = near; 近所 きんじょ = neighbourhood; 最近 さいきん = recently|
急|hurry; sudden|キュウ|いそ(ぐ) = hurry|急ぐ いそぐ = to hurry; 急行 きゅうこう = express (train); 急に きゅうに = suddenly|
旅|travel|リョ|たび = journey|旅行 りょこう = travel, trip; 旅 たび = journey; 旅館 りょかん = Japanese inn|
開|open|カイ|あ(ける) = open (something); あ(く) = open; ひら(く) = open|開ける あける = to open; 開く ひらく = to open; 開始 かいし = start|
集|gather|シュウ|あつ(まる) = gather; あつ(める) = collect|集まる あつまる = to gather; 集める あつめる = to collect; 集合 しゅうごう = meeting up|
着|wear; arrive|チャク|き(る) = wear; つ(く) = arrive|着る きる = to wear; 着く つく = to arrive; 着物 きもの = kimono|
待|wait|タイ|ま(つ) = wait|待つ まつ = to wait; 招待 しょうたい = invitation; 期待 きたい = expectation|
持|hold|ジ|も(つ) = hold, have|持つ もつ = to hold, have; 気持ち きもち = feeling; 金持ち かねもち = rich person|
使|use|シ|つか(う) = use|使う つかう = to use; 使用 しよう = use; 大使館 たいしかん = embassy|
始|begin|シ|はじ(まる) = begin; はじ(める) = start (something)|始まる はじまる = to begin; 始める はじめる = to start; 開始 かいし = start|
終|end|シュウ|お(わる) = end; お(える) = finish|終わる おわる = to end; 終電 しゅうでん = last train; 最終 さいしゅう = last, final|
発|depart; send out|ハツ; ホツ|-|出発 しゅっぱつ = departure; 発音 はつおん = pronunciation; 発見 はっけん = discovery|
借|borrow|シャク|か(りる) = borrow|借りる かりる = to borrow; 借金 しゃっきん = debt; 貸し借り かしかり = lending and borrowing|借りる means borrow and 貸す means lend: do not mix them up.
貸|lend|タイ|か(す) = lend|貸す かす = to lend; 貸し出し かしだし = lending; 賃貸 ちんたい = renting|
売|sell|バイ|う(る) = sell; う(れる) = sell well|売る うる = to sell; 売り場 うりば = sales floor; 売店 ばいてん = kiosk|
買|buy|バイ|か(う) = buy|買う かう = to buy; 買い物 かいもの = shopping; 売買 ばいばい = buying and selling|売 and 買 sound the same. 買 has 罒, a net, on top.
切|cut|セツ; サイ|き(る) = cut; き(れる) = be cut|切る きる = to cut; 切手 きって = postage stamp; 大切 たいせつ = important|
言|say|ゲン; ゴン|い(う) = say; こと = word|言う いう = to say; 言葉 ことば = word, language; 伝言 でんごん = message|
思|think|シ|おも(う) = think|思う おもう = to think; 思い出 おもいで = memory; 不思議 ふしぎ = mysterious|A field, 田, above the heart, 心.
考|think; consider|コウ|かんが(える) = think, consider|考える かんがえる = to think about; 考え かんがえ = idea; 参考 さんこう = reference|
知|know|チ|し(る) = know; し(らせる) = inform|知る しる = to know; 知らせる しらせる = to inform; 知人 ちじん = acquaintance|
答|answer|トウ|こた(える) = answer; こた(え) = an answer|答える こたえる = to answer; 答え こたえ = answer; 回答 かいとう = reply|
問|question|モン|と(う) = ask; と(い) = question|問題 もんだい = problem, question; 質問 しつもん = question; 問い とい = question|A mouth, 口, at the gate, 門: asking.
計|measure; total|ケイ|はか(る) = measure|時計 とけい = clock, watch; 計画 けいかく = plan; 合計 ごうけい = total|
意|mind; meaning|イ|-|意味 いみ = meaning; 意見 いけん = opinion; 注意 ちゅうい = caution|
文|writing; sentence|ブン; モン|ふみ = letter (old)|文 ぶん = sentence; 作文 さくぶん = essay; 文化 ぶんか = culture|
字|character; letter|ジ|-|字 じ = character, handwriting; 漢字 かんじ = kanji; 文字 もじ = letter, script|
漢|China; kanji|カン|-|漢字 かんじ = kanji; 漢文 かんぶん = classical Chinese; 漢和辞典 かんわじてん = kanji dictionary|
英|England; brilliant|エイ|-|英語 えいご = English; 英国 えいこく = Britain; 英会話 えいかいわ = English conversation|
教|teach|キョウ|おし(える) = teach; おそ(わる) = be taught|教える おしえる = to teach; 教室 きょうしつ = classroom; 教会 きょうかい = church|
勉|effort|ベン|-|勉強 べんきょう = study; 勉学 べんがく = study (formal); 勤勉 きんべん = hard-working|
強|strong|キョウ; ゴウ|つよ(い) = strong|強い つよい = strong; 勉強 べんきょう = study; 強力 きょうりょく = powerful|
習|learn|シュウ|なら(う) = learn|習う ならう = to learn; 練習 れんしゅう = practice; 予習 よしゅう = preparing for a lesson|
試|try; test|シ|ため(す) = try; こころ(みる) = attempt|試験 しけん = exam; 試合 しあい = match, game; 試す ためす = to try|
験|test; effect|ケン; ゲン|-|試験 しけん = exam; 経験 けいけん = experience; 実験 じっけん = experiment|
研|polish; study|ケン|と(ぐ) = sharpen|研究 けんきゅう = research; 研修 けんしゅう = training; 研究所 けんきゅうじょ = research institute|
究|research|キュウ|きわ(める) = master|研究 けんきゅう = research; 研究者 けんきゅうしゃ = researcher; 究明 きゅうめい = finding out the cause|
理|reason; logic|リ|-|料理 りょうり = cooking, dish; 理由 りゆう = reason; 無理 むり = impossible, too hard|
題|topic; title|ダイ|-|問題 もんだい = problem, question; 宿題 しゅくだい = homework; 話題 わだい = topic|
質|quality; question|シツ; シチ|-|質問 しつもん = question; 品質 ひんしつ = quality; 性質 せいしつ = nature, character|
工|craft; construction|コウ; ク|-|工場 こうじょう = factory; 工事 こうじ = construction work; 大工 だいく = carpenter|
仕|serve; do|シ; ジ|つか(える) = serve|仕事 しごと = work, job; 仕方 しかた = way of doing; 仕上げ しあげ = finishing touch|
事|thing; matter|ジ; ズ|こと = thing, matter|仕事 しごと = work, job; 食事 しょくじ = meal; 火事 かじ = fire (a blaze)|
業|business; industry|ギョウ; ゴウ|わざ = deed|授業 じゅぎょう = class, lesson; 工業 こうぎょう = industry; 卒業 そつぎょう = graduation|
作|make|サク; サ|つく(る) = make|作る つくる = to make; 作文 さくぶん = essay; 作家 さっか = writer|
建|build|ケン; コン|た(てる) = build; た(つ) = be built|建物 たてもの = building; 建てる たてる = to build; 建築 けんちく = architecture|
会|meet|カイ; エ|あ(う) = meet|会う あう = to meet; 会社 かいしゃ = company; 会話 かいわ = conversation|
界|world; boundary|カイ|-|世界 せかい = the world; 業界 ぎょうかい = industry, business world; 限界 げんかい = limit|
正|correct|セイ; ショウ|ただ(しい) = correct; まさ = exactly|正しい ただしい = correct; お正月 おしょうがつ = New Year; 正午 しょうご = noon|
立|stand|リツ; リュウ|た(つ) = stand; た(てる) = stand (something) up|立つ たつ = to stand; 国立 こくりつ = national (school, park); 役に立つ やくにたつ = to be useful|A person standing on the ground.
元|origin; former|ゲン; ガン|もと = origin|元気 げんき = healthy, cheerful; 元日 がんじつ = New Year's Day; 地元 じもと = hometown, local area|
公|public|コウ|おおやけ = public|公園 こうえん = park; 公共 こうきょう = public; 公務員 こうむいん = civil servant|
方|direction; person; way|ホウ|かた = person (polite); way of|方 かた = person (polite); 夕方 ゆうがた = evening; 読み方 よみかた = way of reading|After a verb stem, 方 means how to: 読み方, 書き方.
台|stand; platform|ダイ; タイ|-|台所 だいどころ = kitchen; 台風 たいふう = typhoon; 一台 いちだい = one (car, machine)|台 counts cars and machines.
用|use; business|ヨウ|もち(いる) = use|用事 ようじ = errand; 使用 しよう = use; 利用 りよう = use, make use of|
不|not; un-|フ; ブ|-|不便 ふべん = inconvenient; 不安 ふあん = anxiety; 不足 ふそく = shortage|Put in front of a word, 不 makes it negative, like un- in English.
音|sound|オン; イン|おと = sound; ね = tone|音 おと = sound; 音楽 おんがく = music; 発音 はつおん = pronunciation|
有|have; exist|ユウ; ウ|あ(る) = have, exist|有名 ゆうめい = famous; 有料 ゆうりょう = paid, with a fee; 所有 しょゆう = ownership|
死|death|シ|し(ぬ) = die|死ぬ しぬ = to die; 死者 ししゃ = the dead; 必死 ひっし = desperate|
以|by means of; from|イ|-|以上 いじょう = more than, over; 以下 いか = less than, under; 以外 いがい = except|
楽|fun; music|ガク; ラク|たの(しい) = fun; たの(しむ) = enjoy|楽しい たのしい = fun; 音楽 おんがく = music; 楽 らく = easy, comfortable|
歌|song|カ|うた = song; うた(う) = sing|歌 うた = song; 歌う うたう = to sing; 歌手 かしゅ = singer|
別|separate; different|ベツ|わか(れる) = part from|別 べつ = different, separate; 特別 とくべつ = special; 別れる わかれる = to part, break up|
注|pour; note|チュウ|そそ(ぐ) = pour|注意 ちゅうい = caution; 注文 ちゅうもん = order (in a shop); 注ぐ そそぐ = to pour|
洋|ocean; Western|ヨウ|-|洋服 ようふく = (Western) clothes; 西洋 せいよう = the West; 太平洋 たいへいよう = Pacific Ocean|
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
        ons = [(x.strip(), romaji(x.strip())) for x in on.split(";")]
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
assert len(set(ORDER)) == len(ORDER) == 165, len(ORDER)
assert set(DATA) == set(ORDER), (sorted(set(DATA) ^ set(ORDER)))
assert all(len(v["words"]) == 3 for v in DATA.values()), [k for k, v in DATA.items() if len(v["words"]) != 3]
assert all(k in w[0] for k, v in DATA.items() for w in v["words"]), [(k, w[0]) for k, v in DATA.items() for w in v["words"] if k not in w[0]]
