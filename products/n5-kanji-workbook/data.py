# N5 kanji data, written for this workbook.
# Line format:  kanji | meaning | ON readings | KUN readings | example words | tip (optional)
#   ON:    "イチ ichi; イツ itsu"
#   KUN:   "ひと(つ) hito(tsu) = one (thing); ..."   ("-" when none is taught here)
#   words: "一つ ひとつ hitotsu = one (thing); ..."   (exactly three)
# Romaji: Hepburn, long vowels written ou / uu / ii, as on hiragana-chart.com.

PARTS = [
    ("Numbers and money", "一二三四五六七八九十百千万円"),
    ("Time and days", "日月火水木金土年時間今午前後半毎"),
    ("People and family", "人子女男父母友名先生"),
    ("Nature and weather", "山川天気雨"),
    ("Places and directions", "上下中外右左東西南北国校"),
    ("Actions", "行来見聞食読書話出入休"),
    ("Describing things", "大小高長白少"),
    ("School, language and everyday", "学語本電車何"),
]

RAW = """
一|one|イチ ichi; イツ itsu|ひと(つ) hito(tsu) = one (thing)|一つ ひとつ hitotsu = one (thing); 一月 いちがつ ichigatsu = January; 一人 ひとり hitori = one person, alone|One line, one.
二|two|ニ ni|ふた(つ) futa(tsu) = two (things)|二つ ふたつ futatsu = two (things); 二月 にがつ nigatsu = February; 二人 ふたり futari = two people|Two lines. The bottom line is the longer one.
三|three|サン san|みっ(つ) mit(tsu) = three (things)|三つ みっつ mittsu = three (things); 三月 さんがつ sangatsu = March; 三角 さんかく sankaku = triangle|Three lines. The middle line is the shortest.
四|four|シ shi|よん yon = four; よ(っつ) yo(ttsu) = four (things)|四つ よっつ yottsu = four (things); 四月 しがつ shigatsu = April; 四時 よじ yoji = four o'clock|Four is usually said よん, because し sounds like the word for death.
五|five|ゴ go|いつ(つ) itsu(tsu) = five (things)|五つ いつつ itsutsu = five (things); 五月 ごがつ gogatsu = May; 五分 ごふん gofun = five minutes|
六|six|ロク roku|むっ(つ) mut(tsu) = six (things)|六つ むっつ muttsu = six (things); 六月 ろくがつ rokugatsu = June; 六百 ろっぴゃく roppyaku = six hundred|
七|seven|シチ shichi|なな nana = seven; なな(つ) nana(tsu) = seven (things)|七つ ななつ nanatsu = seven (things); 七月 しちがつ shichigatsu = July; 七時 しちじ shichiji = seven o'clock|
八|eight|ハチ hachi|やっ(つ) yat(tsu) = eight (things)|八つ やっつ yattsu = eight (things); 八月 はちがつ hachigatsu = August; 八百 はっぴゃく happyaku = eight hundred|
九|nine|キュウ kyuu; ク ku|ここの(つ) kokono(tsu) = nine (things)|九つ ここのつ kokonotsu = nine (things); 九月 くがつ kugatsu = September; 九時 くじ kuji = nine o'clock|
十|ten|ジュウ juu|とお too = ten (things)|十 とお too = ten (things); 十月 じゅうがつ juugatsu = October; 十分 じゅうぶん juubun = enough|
百|hundred|ヒャク hyaku|-|百 ひゃく hyaku = a hundred; 三百 さんびゃく sanbyaku = three hundred; 百円 ひゃくえん hyakuen = 100 yen|
千|thousand|セン sen|ち chi = thousand (in names)|千 せん sen = a thousand; 三千 さんぜん sanzen = three thousand; 千葉 ちば chiba = Chiba (a city)|
万|ten thousand|マン man; バン ban|-|一万 いちまん ichiman = ten thousand; 万円 まんえん man'en = 10,000 yen; 万年筆 まんねんひつ mannenhitsu = fountain pen|Japanese counts large numbers in ten-thousands: 100,000 is 十万.
円|yen; circle|エン en|まる(い) maru(i) = round|円 えん en = yen; 千円 せんえん sen'en = 1,000 yen; 円い まるい marui = round|
日|sun; day|ニチ nichi; ジツ jitsu|ひ hi = sun, day; か ka = (counting) days|日本 にほん nihon = Japan; 毎日 まいにち mainichi = every day; 日曜日 にちようび nichiyoubi = Sunday|A box with a line inside: the sun.
月|moon; month|ゲツ getsu; ガツ gatsu|つき tsuki = moon|月 つき tsuki = moon; 一月 いちがつ ichigatsu = January; 月曜日 げつようび getsuyoubi = Monday|
火|fire|カ ka|ひ hi = fire|火 ひ hi = fire; 火曜日 かようび kayoubi = Tuesday; 花火 はなび hanabi = fireworks|Sparks fly up on both sides of the flame.
水|water|スイ sui|みず mizu = water|水 みず mizu = water; 水曜日 すいようび suiyoubi = Wednesday; 水泳 すいえい suiei = swimming|
木|tree; wood|モク moku; ボク boku|き ki = tree|木 き ki = tree; 木曜日 もくようび mokuyoubi = Thursday; 木村 きむら kimura = Kimura (a family name)|A trunk with branches above and roots below.
金|gold; money|キン kin; コン kon|かね kane = money|お金 おかね okane = money; 金曜日 きんようび kin'youbi = Friday; 金色 きんいろ kin'iro = gold (colour)|
土|earth; soil|ド do; ト to|つち tsuchi = soil|土 つち tsuchi = soil; 土曜日 どようび doyoubi = Saturday; 土地 とち tochi = land|
年|year|ネン nen|とし toshi = year, age|今年 ことし kotoshi = this year; 来年 らいねん rainen = next year; 年 とし toshi = year, age|
時|time; o'clock|ジ ji|とき toki = time|時間 じかん jikan = time, hours; 一時 いちじ ichiji = one o'clock; 時々 ときどき tokidoki = sometimes|The left side is 日, the sun, which tells the time.
間|between; interval|カン kan; ケン ken|あいだ aida = between; ま ma = space, room|時間 じかん jikan = time; 間 あいだ aida = between; 人間 にんげん ningen = human being|The sun 日 seen between the two doors of a gate 門.
今|now|コン kon; キン kin|いま ima = now|今 いま ima = now; 今日 きょう kyou = today; 今年 ことし kotoshi = this year|
午|noon|ゴ go|-|午前 ごぜん gozen = morning, a.m.; 午後 ごご gogo = afternoon, p.m.; 正午 しょうご shougo = noon|
前|before; front|ゼン zen|まえ mae = front, before|前 まえ mae = front, before; 午前 ごぜん gozen = morning, a.m.; 名前 なまえ namae = name|
後|after; behind|ゴ go; コウ kou|あと ato = after; うし(ろ) ushi(ro) = behind|後で あとで atode = later; 午後 ごご gogo = afternoon, p.m.; 後ろ うしろ ushiro = behind|
半|half|ハン han|なか(ば) naka(ba) = middle|半分 はんぶん hanbun = half; 三時半 さんじはん sanjihan = half past three; 半年 はんとし hantoshi = half a year|One line cuts straight down through the middle.
毎|every|マイ mai|-|毎日 まいにち mainichi = every day; 毎朝 まいあさ maiasa = every morning; 毎週 まいしゅう maishuu = every week|
人|person|ジン jin; ニン nin|ひと hito = person|人 ひと hito = person; 日本人 にほんじん nihonjin = Japanese person; 三人 さんにん sannin = three people|A person walking, seen from the side.
子|child|シ shi; ス su|こ ko = child|子ども こども kodomo = child; 女の子 おんなのこ onnanoko = girl; 椅子 いす isu = chair|
女|woman|ジョ jo; ニョ nyo|おんな onna = woman|女の人 おんなのひと onna no hito = woman; 女性 じょせい josei = woman (formal); 彼女 かのじょ kanojo = she, girlfriend|
男|man|ダン dan; ナン nan|おとこ otoko = man|男の人 おとこのひと otoko no hito = man; 男性 だんせい dansei = man (formal); 長男 ちょうなん chounan = eldest son|A rice field 田 on top of power 力.
父|father|フ fu|ちち chichi = (my) father|父 ちち chichi = my father; お父さん おとうさん otousan = father; 父母 ふぼ fubo = parents|
母|mother|ボ bo|はは haha = (my) mother|母 はは haha = my mother; お母さん おかあさん okaasan = mother; 母国 ぼこく bokoku = home country|
友|friend|ユウ yuu|とも tomo = friend|友だち ともだち tomodachi = friend; 友人 ゆうじん yuujin = friend (formal); 親友 しんゆう shin'yuu = best friend|
名|name|メイ mei; ミョウ myou|な na = name|名前 なまえ namae = name; 有名 ゆうめい yuumei = famous; 名字 みょうじ myouji = family name|
先|ahead; previous|セン sen|さき saki = ahead, tip|先生 せんせい sensei = teacher; 先週 せんしゅう senshuu = last week; 先 さき saki = ahead|
生|life; birth|セイ sei; ショウ shou|い(きる) i(kiru) = to live; う(まれる) u(mareru) = to be born|学生 がくせい gakusei = student; 先生 せんせい sensei = teacher; 生まれる うまれる umareru = to be born|
山|mountain|サン san|やま yama = mountain|山 やま yama = mountain; 富士山 ふじさん fujisan = Mount Fuji; 火山 かざん kazan = volcano|Three peaks, the middle one tallest.
川|river|セン sen|かわ kawa = river|川 かわ kawa = river; 天の川 あまのがわ amanogawa = the Milky Way; 川口 かわぐち kawaguchi = river mouth|Three lines of flowing water.
天|heaven; sky|テン ten|あま ama = heaven|天気 てんき tenki = weather; 天ぷら てんぷら tenpura = tempura; 天国 てんごく tengoku = heaven|
気|spirit; energy|キ ki; ケ ke|-|天気 てんき tenki = weather; 元気 げんき genki = healthy, well; 気持ち きもち kimochi = feeling|
雨|rain|ウ u|あめ ame = rain|雨 あめ ame = rain; 大雨 おおあめ ooame = heavy rain; 梅雨 つゆ tsuyu = rainy season|Raindrops falling from a cloud under the sky.
上|up; above|ジョウ jou|うえ ue = above; あ(がる) a(garu) = to go up|上 うえ ue = above, on top; 上手 じょうず jouzu = skilful; 上がる あがる agaru = to go up|A mark above the line.
下|down; below|カ ka; ゲ ge|した shita = below; くだ(さい) kuda(sai) = please (give)|下 した shita = below; 地下鉄 ちかてつ chikatetsu = subway; 下さい ください kudasai = please give me|A mark below the line.
中|middle; inside|チュウ chuu|なか naka = inside|中 なか naka = inside; 中国 ちゅうごく chuugoku = China; 一日中 いちにちじゅう ichinichijuu = all day|A line straight through the middle of a box.
外|outside|ガイ gai; ゲ ge|そと soto = outside|外 そと soto = outside; 外国 がいこく gaikoku = foreign country; 外国人 がいこくじん gaikokujin = foreigner|
右|right|ウ u; ユウ yuu|みぎ migi = right|右 みぎ migi = right; 右手 みぎて migite = right hand; 左右 さゆう sayuu = left and right|In 右 the slanted stroke comes first; in 左 the flat line comes first.
左|left|サ sa|ひだり hidari = left|左 ひだり hidari = left; 左手 ひだりて hidarite = left hand; 左右 さゆう sayuu = left and right|In 左 the flat line comes first; in 右 the slanted stroke comes first.
東|east|トウ tou|ひがし higashi = east|東 ひがし higashi = east; 東京 とうきょう toukyou = Tokyo; 東口 ひがしぐち higashiguchi = east exit|The sun 日 rising behind a tree 木.
西|west|セイ sei; サイ sai|にし nishi = west|西 にし nishi = west; 西口 にしぐち nishiguchi = west exit; 関西 かんさい kansai = Kansai region|
南|south|ナン nan|みなみ minami = south|南 みなみ minami = south; 南口 みなみぐち minamiguchi = south exit; 南米 なんべい nanbei = South America|
北|north|ホク hoku|きた kita = north|北 きた kita = north; 北海道 ほっかいどう hokkaidou = Hokkaido; 東北 とうほく touhoku = Tohoku region|
国|country|コク koku|くに kuni = country|国 くに kuni = country; 外国 がいこく gaikoku = foreign country; 中国 ちゅうごく chuugoku = China|A jewel 玉 inside a border 囗.
校|school|コウ kou|-|学校 がっこう gakkou = school; 高校 こうこう koukou = high school; 校長 こうちょう kouchou = principal|
行|go|コウ kou; ギョウ gyou|い(く) i(ku) = to go; おこな(う) okona(u) = to carry out|行く いく iku = to go; 銀行 ぎんこう ginkou = bank; 旅行 りょこう ryokou = trip, travel|
来|come|ライ rai|く(る) ku(ru) = to come|来る くる kuru = to come; 来年 らいねん rainen = next year; 来週 らいしゅう raishuu = next week|
見|see|ケン ken|み(る) mi(ru) = to see|見る みる miru = to see, to watch; 見せる みせる miseru = to show; 見物 けんぶつ kenbutsu = sightseeing|An eye 目 on legs: looking around.
聞|hear; ask|ブン bun; モン mon|き(く) ki(ku) = to hear, to ask|聞く きく kiku = to hear, to ask; 新聞 しんぶん shinbun = newspaper; 聞こえる きこえる kikoeru = to be heard|An ear 耳 at the gate 門, listening.
食|eat; food|ショク shoku|た(べる) ta(beru) = to eat|食べる たべる taberu = to eat; 食事 しょくじ shokuji = meal; 食べ物 たべもの tabemono = food|
読|read|ドク doku|よ(む) yo(mu) = to read|読む よむ yomu = to read; 読書 どくしょ dokusho = reading (books); 読み方 よみかた yomikata = way of reading|The left side, 言, means “say”: reading out loud.
書|write|ショ sho|か(く) ka(ku) = to write|書く かく kaku = to write; 辞書 じしょ jisho = dictionary; 図書館 としょかん toshokan = library|
話|talk; story|ワ wa|はな(す) hana(su) = to speak; はなし hanashi = story, talk|話す はなす hanasu = to speak; 電話 でんわ denwa = telephone; 話 はなし hanashi = story, talk|“Say” 言 next to a tongue 舌.
出|exit; go out|シュツ shutsu|で(る) de(ru) = to go out; だ(す) da(su) = to take out|出る でる deru = to go out; 出口 でぐち deguchi = exit; 出す だす dasu = to take out, to send|
入|enter|ニュウ nyuu|はい(る) hai(ru) = to enter; い(れる) i(reru) = to put in|入る はいる hairu = to enter; 入口 いりぐち iriguchi = entrance; 入れる いれる ireru = to put in|Do not mix it up with 人: in 入 the right stroke starts higher.
休|rest|キュウ kyuu|やす(む) yasu(mu) = to rest|休む やすむ yasumu = to rest, to take a day off; 休み やすみ yasumi = holiday, break; 休日 きゅうじつ kyuujitsu = day off|A person 亻 resting against a tree 木.
大|big|ダイ dai; タイ tai|おお(きい) oo(kii) = big|大きい おおきい ookii = big; 大学 だいがく daigaku = university; 大好き だいすき daisuki = to love, like a lot|A person standing with arms spread wide.
小|small|ショウ shou|ちい(さい) chii(sai) = small; こ ko = small|小さい ちいさい chiisai = small; 小学校 しょうがっこう shougakkou = elementary school; 小川 おがわ ogawa = stream|
高|high; expensive|コウ kou|たか(い) taka(i) = tall, expensive|高い たかい takai = tall, expensive; 高校 こうこう koukou = high school; 最高 さいこう saikou = the best|
長|long; leader|チョウ chou|なが(い) naga(i) = long|長い ながい nagai = long; 社長 しゃちょう shachou = company president; 長さ ながさ nagasa = length|
白|white|ハク haku|しろ shiro = white; しろ(い) shiro(i) = white|白い しろい shiroi = white; 白 しろ shiro = white (the colour); 白鳥 はくちょう hakuchou = swan|
少|few; a little|ショウ shou|すく(ない) suku(nai) = few; すこ(し) suko(shi) = a little|少し すこし sukoshi = a little; 少ない すくない sukunai = few; 少年 しょうねん shounen = boy|
学|study; learning|ガク gaku|まな(ぶ) mana(bu) = to learn|学校 がっこう gakkou = school; 学生 がくせい gakusei = student; 大学 だいがく daigaku = university|
語|word; language|ゴ go|かた(る) kata(ru) = to tell, to talk about|日本語 にほんご nihongo = Japanese (the language); 英語 えいご eigo = English (the language); 物語 ものがたり monogatari = story, tale|The left side, 言, means “say”. A word is something you say.
本|book; origin|ホン hon|もと moto = origin|本 ほん hon = book; 日本 にほん nihon = Japan; 本当 ほんとう hontou = true, really|A tree 木 with a mark at the root: the origin.
電|electricity|デン den|-|電話 でんわ denwa = telephone; 電車 でんしゃ densha = train; 電気 でんき denki = electricity, light|Lightning under the rain 雨.
車|car; vehicle|シャ sha|くるま kuruma = car|車 くるま kuruma = car; 電車 でんしゃ densha = train; 自転車 じてんしゃ jitensha = bicycle|A cart seen from above: two wheels joined by an axle.
何|what|カ ka|なに nani = what; なん nan = what|何 なに nani = what; 何時 なんじ nanji = what time; 何人 なんにん nannin = how many people|
"""


def parse():
    out = {}
    for line in RAW.strip().splitlines():
        k, meaning, on, kun, words, tip = (line.split("|") + [""])[:6]
        ons = [tuple(x.strip().split(" ", 1)) for x in on.split(";")]
        kuns = []
        if kun.strip() != "-":
            for x in kun.split(";"):
                left, gloss = x.split("=")
                kana, rom = left.strip().split(" ", 1)
                kuns.append((kana, rom.strip(), gloss.strip()))
        ws = []
        for x in words.split(";"):
            left, eng = x.split("=")
            w, kana, rom = left.strip().split(" ", 2)
            ws.append((w, kana, rom.strip(), eng.strip()))
        out[k] = dict(meaning=meaning.replace(";", ","), on=ons, kun=kuns, words=ws, tip=tip.strip())
    return out


DATA = parse()
ORDER = "".join(k for _, ks in PARTS for k in ks)
assert set(DATA) == set(ORDER) and len(ORDER) == 80, (len(DATA), len(ORDER))
assert all(len(v["words"]) == 3 for v in DATA.values())
