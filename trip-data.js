// Trip content. Edit this file to update the page; index.html only handles layout.
// Source of truth for planning is the markdown in the parent folder; this file is the family-facing version.
// Every text field has zh (Traditional Chinese, shown by default) and en.
//
// Shapes
//   base:       place id of the usual hotel (the home page's "back to hotel" taxi card)
//   places[id]: { zh, en, ja (taxi card), addr? (Japanese address, public venues only), q (Google Maps search), url (official site, optional) }
//   calendar[]: { date, who: "all" | "split" | "jv", title, stay?: hotel place id if not base, items: [...], notes?: [text] }
//               times like "09:30" or "11:45–12:45" drive the home page's Now / Next during the trip; "上午" etc. have no clock time
//               Seasonal lights and markets live in place-info.js (`season`) on the relevant area page; there is no day-level Christmas section
//   ideas[]:    empty since v32 (the old Options tab was removed)
//   items[]:    place row { time?, place | name, sub?, status?, optional? } | { type: "leg", from, to, via, dur } | { type: "tbd" | "note", text }
//               | { type: "branches", mode: "or" (pick one) | "split" (people go separate ways), options: [{ label, backup?: true (shown collapsed), items }] }
//   hotels[]:   { place, status, area, facts: [text], note }
//   food[]:     { title, intro?, empty?, items?: [row], sub?: [{ title, plan?, items: [row] }] (sub groups render collapsed) }
//               row = { place, kind, price?, status?, note?, plan? }
//   status:     "booked" (✓ 已訂) | "tobook" or "first" (未訂); "idea"/"review" show no tag. optional: true shows "· 可選"
//   leg dur:    "80 min", "~40m", "~45–60m" (~ = approx, shown as 約), "2.5h"

window.TRIP = {
  version: 58,
  updated: "2026-12-27",
  status: { zh: "計劃中 · 東京酒店及富士住宿已訂", en: "Still planning · Tokyo hotel and Fuji stay booked" },
  base: "blossom",
  start: "2026-12-20",
  end: "2026-12-30",
  datesConfirmed: false,
  people: { zh: "Ben、Christine、John、Vanjai", en: "Ben, Christine, John, Vanjai" },

  places: {
    // A · Old Tokyo
    ginzaMitsu: {"zh": "銀座三越", "en": "Ginza Mitsukoshi", "ja": "銀座三越", "q": "銀座三越 銀座4丁目", "url": "https://www.mistore.jp/store/ginza.html"},
    ginzaSix: {"zh": "GINZA SIX", "en": "GINZA SIX", "ja": "ギンザ シックス", "q": "GINZA SIX 銀座6丁目", "url": "https://ginza6.tokyo/shops/"},
    kaminarimon: {"zh": "雷門", "en": "Kaminarimon Gate", "ja": "浅草寺 雷門", "q": "浅草寺 雷門"},
    sampleya: {"zh": "元祖食品模型店（合羽橋）", "en": "Ganso Shokuhin Sample-ya", "ja": "元祖食品サンプル屋 合羽橋店", "q": "元祖食品サンプル屋 合羽橋店", "url": "https://www.ganso-sample.com/shop/kappabashi/"},
    kikumaru: {"zh": "甘味茶房 菊丸", "en": "Kikumaru", "ja": "甘味茶房 菊丸", "q": "甘味茶房 菊丸 西浅草2-4-1", "url": "https://kanmidokoro-kikumaru.com/menu/"},
    shinobazu: { zh: "上野不忍池・弁天堂", en: "Shinobazu Pond and Bentendō, Ueno", ja: "不忍池弁天堂", q: "Shinobazunoike Bentendo", addr: "東京都台東区上野公園2-1" },
    tamashii:  { zh: "TAMASHII NATIONS STORE TOKYO", en: "TAMASHII NATIONS STORE TOKYO", ja: "TAMASHII NATIONS STORE TOKYO（秋葉原）", q: "TAMASHII NATIONS STORE TOKYO Akihabara", url: "https://tamashii.jp/tamashii_nations_store_tokyo/" },
    sensoji:   { zh: "淺草寺", en: "Senso-ji, Asakusa", ja: "浅草寺", q: "Senso-ji Temple" },
    sumida:    { zh: "隅田川河畔", en: "Sumida riverside", ja: "隅田公園", q: "Sumida Park" },
    skytree:   { zh: "東京晴空塔", en: "Tokyo Skytree", ja: "東京スカイツリー", q: "Tokyo Skytree" },
    ueno:      { zh: "上野・阿美橫丁", en: "Ueno · Ameyoko", ja: "アメ横商店街", q: "Ameyoko Shopping Street" },
    // New areas from the revised plans
    shinjuku:  { zh: "新宿", en: "Shinjuku", ja: "新宿駅", q: "Shinjuku Station" },
    shogunburger: { zh: "SHOGUN BURGER 新宿", en: "SHOGUN BURGER Shinjuku", ja: "ショーグンバーガー 新宿", q: "SHOGUN BURGER Shinjuku", url: "https://shogun-burger.com/store" },
    omotesandolights:{ zh: "表參道燈飾", en: "Omotesando Illumination", ja: "表参道イルミネーション", q: "Omotesando Illumination" },
    bluecave:  { zh: "青之洞窟 SHIBUYA", en: "Blue Cave SHIBUYA", ja: "青の洞窟 SHIBUYA", q: "青の洞窟 SHIBUYA 代々木公園" },
    minamilumi:{ zh: "新宿南口燈飾 Minamilumi", en: "Shinjuku Minamilumi lights", ja: "新宿サザンテラス ミナミルミ", q: "Shinjuku Southern Terrace" },
    azabudaixmas:{ zh: "麻布台之丘聖誕市集", en: "Azabudai Hills Christmas Market", ja: "麻布台ヒルズ クリスマスマーケット", q: "Azabudai Hills Central Plaza" },
    meguro:    { zh: "目黑川燈飾（五反田）", en: "Meguro River lights (Gotanda)", ja: "目黒川みんなのイルミネーション", q: "Gotanda Fureai Mizube Hiroba", url: "https://www.minna-no-illumi.com/" },
    domecity:  { zh: "東京巨蛋城燈飾", en: "Tokyo Dome City lights", ja: "東京ドームシティ", q: "Tokyo Dome City" },
    meijiseimeikan: { zh: "明治生命館", en: "Meiji Seimei Kan", ja: "明治生命館", q: "明治生命館 丸の内2-1-1" },
    itoya_midtown: { zh: "伊東屋 東京中城店", en: "Itoya, Tokyo Midtown", ja: "伊東屋 東京ミッドタウン店", q: "伊東屋 東京ミッドタウン店" },
    nationalartcenter: { zh: "國立新美術館", en: "The National Art Center, Tokyo", ja: "国立新美術館", q: "国立新美術館" },
    coquille: { zh: "Café COQUILLE", en: "Café COQUILLE", ja: "カフェ コキーユ 国立新美術館", q: "Café COQUILLE 国立新美術館" },
    irucatoyko: { zh: "入鹿 TOKYO 六本木", en: "Iruca TOKYO Roppongi", ja: "入鹿TOKYO 六本木", q: "入鹿TOKYO 六本木" },
    tokyomidtown: { zh: "東京中城", en: "Tokyo Midtown", ja: "東京ミッドタウン", q: "Tokyo Midtown Roppongi" },
    morimuseum: { zh: "森美術館", en: "Mori Art Museum", ja: "森美術館", q: "Mori Art Museum Roppongi Hills" },
    roppongitsutaya: { zh: "六本木 蔦屋書店", en: "Roppongi Tsutaya Books", ja: "六本木 蔦屋書店", q: "六本木 蔦屋書店" },
    roppongihills:{ zh: "六本木之丘・櫸木坂", en: "Roppongi Hills · Keyakizaka", ja: "六本木ヒルズ けやき坂", q: "Roppongi Hills Keyakizaka" },
    roppongi:  { zh: "六本木・東京中城", en: "Roppongi · Tokyo Midtown", ja: "東京ミッドタウン", q: "Tokyo Midtown Roppongi" },
    daikanyama:{ zh: "代官山", en: "Daikanyama", ja: "代官山駅", q: "Daikanyama T-Site" },
    ebisu:     { zh: "惠比壽", en: "Ebisu", ja: "恵比寿ガーデンプレイス", q: "Yebisu Garden Place" },
    odaiba:    { zh: "台場", en: "Odaiba", ja: "お台場海浜公園", q: "Odaiba Seaside Park" },
    // B · Harajuku to Shibuya
    meiji:     { zh: "明治神宮", en: "Meiji Jingu", ja: "明治神宮", q: "Meiji Jingu" },
    omotesando:{ zh: "表參道", en: "Omotesando", ja: "表参道駅", q: "Omotesando" },
    shibuya:   { zh: "澀谷", en: "Shibuya", ja: "渋谷駅", q: "Shibuya Scramble Crossing" },
    morethan:  { zh: "MORETHAN BAKERY", en: "MORETHAN BAKERY", ja: "MORETHAN BAKERY（ホテル ザ ノット 東京新宿）", q: "MORETHAN BAKERY Hotel The Knot Shinjuku", url: "https://mothers-place.com/shop/morethan_bakery/" },
    seeen:     { zh: "seeen 原宿", en: "seeen Harajuku", ja: "seeen 原宿", addr: "東京都渋谷区神宮前6-1-7", q: "seeen Harajuku 神宮前6-1-7", url: "https://seeen.jp/harajuku/about" },
    timburton: { zh: "Tim Burton's Labyrinth（CREVIA BASE Tokyo）", en: "Tim Burton's Labyrinth (CREVIA BASE Tokyo)", ja: "CREVIA BASE Tokyo（豊洲）", q: "CREVIA BASE Tokyo Toyosu", url: "https://feverup.com/m/739562/en" },
    shibuyaSky:{ zh: "SHIBUYA SKY", en: "SHIBUYA SKY observation deck", ja: "渋谷スクランブルスクエア SHIBUYA SKY（14階入口）", addr: "東京都渋谷区渋谷2-24-12", q: "SHIBUYA SKY", url: "https://www.shibuya-scramble-square.com/sky/" },
    // C · Central
    tsukiji:   { zh: "築地場外市場", en: "Tsukiji Outer Market", ja: "築地場外市場", q: "Tsukiji Outer Market" },
    kappabashi:{ zh: "合羽橋道具街", en: "Kappabashi Kitchenware Town", ja: "かっぱ橋道具街", q: "Kappabashi Kitchenware Town", url: "https://www.kappabashi.or.jp/" },
    asakusaUnderground:{ zh: "淺草地下街", en: "Asakusa Underground Street", ja: "浅草地下街", q: "Asakusa Underground Shopping Street" },
    asakusaObservation:{ zh: "淺草文化觀光中心展望台", en: "Asakusa Culture Tourist Information Center observation deck", ja: "浅草文化観光センター 展望テラス", q: "Asakusa Culture Tourist Information Center observation deck", url: "https://www.city.taito.lg.jp/bunka_kanko/kankoinfo/info/oyakudachi/kankocenter/a-tic-gaiyo.html" },
    hamarikyuTl:{ zh: "teamLab 濱離宮恩賜庭園", en: "teamLab Hama-rikyu Gardens", ja: "浜離宮恩賜庭園 大手門口", q: "Hamarikyu Gardens Otemon Gate", url: "https://www.teamlab.art/e/hamarikyu/" },
    sawamura:  { zh: "Bakery & Restaurant Sawamura（NEWoMan 新宿 2 樓）", en: "Bakery & Restaurant Sawamura (NEWoMan Shinjuku 2F)", ja: "ベーカリー＆レストラン 沢村 NEWoMan新宿 2F", q: "Bakery & Restaurant Sawamura NEWoMan Shinjuku", url: "https://b-sawamura.com/shop/shinjuku/" },
    berrick:   { zh: "元町公園・山手西洋館（貝里克廳）", en: "Motomachi Park · Yamate Western houses (Berrick Hall)", ja: "ベーリック・ホール（元町公園）", q: "Berrick Hall Yokohama" },
    ginza:     { zh: "銀座", en: "Ginza", ja: "銀座四丁目交差点", q: "Ginza 4-chome" },
    nihombashi:{ zh: "日本橋三越本店", en: "Nihombashi Mitsukoshi main store", ja: "日本橋三越本店", q: "Nihombashi Mitsukoshi Main Store", url: "https://www.mistore.jp/store/nihombashi.html" },
    takashimaya:{ zh: "日本橋高島屋", en: "Nihombashi Takashimaya", ja: "日本橋高島屋", q: "Nihombashi Takashimaya S.C.", url: "https://www.takashimaya.co.jp/nihombashi/" },
    nihonbashibridge:{ zh: "日本橋", en: "Nihonbashi Bridge", ja: "日本橋", q: "Nihonbashi Bridge Tokyo" },
    fukutoku:{ zh: "福德神社・COREDO 室町", en: "Fukutoku Shrine · COREDO Muromachi", ja: "福徳神社", q: "Fukutoku Shrine Nihonbashi", url: "https://mitsui-shopping-park.com/urban/muromachi/" },
    eastgardens:{ zh: "皇居東御苑", en: "Imperial Palace East Gardens", ja: "皇居東御苑", q: "Imperial Palace East Gardens", url: "https://www.kunaicho.go.jp/e-event/higashigyoen02.html" },
    marunouchi:{ zh: "東京站・丸之內", en: "Tokyo Station, Marunouchi", ja: "東京駅 丸の内駅舎", q: "Tokyo Station Marunouchi" },
    // D · Toyosu
    toyosu:    { zh: "豐洲市場", en: "Toyosu Market", ja: "豊洲市場", q: "Toyosu Market" },
    planets:   { zh: "teamLab Planets", en: "teamLab Planets", ja: "チームラボプラネッツ TOKYO", q: "teamLab Planets TOKYO" },
    shintoyosu:{ zh: "新豐洲聖誕市集", en: "Shin-Toyosu Christmas Market", ja: "新豊洲駅", q: "Tokyo Christmas Market Shin-Toyosu" },
    // E · Azabudai / Tokyo Tower
    borderless:{ zh: "teamLab Borderless（麻布台之丘）", en: "teamLab Borderless (Azabudai Hills)", ja: "麻布台ヒルズ チームラボボーダレス", q: "teamLab Borderless Azabudai Hills" },
    tower:     { zh: "東京鐵塔", en: "Tokyo Tower", ja: "東京タワー", q: "Tokyo Tower" },
    shiba:     { zh: "芝公園聖誕市集", en: "Shiba Park Christmas Market", ja: "芝公園", q: "Tokyo Christmas Market Shiba Park" },
    // F · Disney
    disney:    { zh: "東京迪士尼度假區", en: "Tokyo Disney Resort", ja: "東京ディズニーリゾート", q: "Tokyo Disney Resort" },
    // G · Hakone
    tenyu:     { zh: "箱根小涌園 天悠", en: "Hakone Kowakien Ten-yu", ja: "箱根小涌園 天悠", q: "Hakone Kowakien Ten-yu", url: "https://www.ten-yu.com/en/" },
    hakoneShrine: { zh: "箱根神社・蘆之湖", en: "Hakone Shrine, Lake Ashi", ja: "箱根神社", q: "Hakone Shrine" },
    // H · Kamakura
    hachimangu:{ zh: "鶴岡八幡宮・小町通", en: "Tsurugaoka Hachimangu, Komachi-dori", ja: "鶴岡八幡宮", q: "Tsurugaoka Hachimangu" },
    daibutsu:  { zh: "鎌倉大佛", en: "Great Buddha of Kamakura", ja: "鎌倉大仏 高徳院", q: "Kotoku-in Great Buddha" },
    // I · Yokohama
    minatomirai:{ zh: "港未來", en: "Minato Mirai", ja: "みなとみらい", q: "Minato Mirai Yokohama" },
    ramenmuseum:{ zh: "新橫濱拉麵博物館", en: "Shin-Yokohama Ramen Museum", ja: "新横浜ラーメン博物館", q: "Shin-Yokohama Ramen Museum", url: "https://www.raumen.co.jp/english/" },
    cupnoodles:{ zh: "杯麵博物館橫濱", en: "CUPNOODLES MUSEUM YOKOHAMA", ja: "カップヌードルミュージアム 横浜", q: "CUPNOODLES MUSEUM YOKOHAMA", url: "https://www.cupnoodles-museum.jp/en/yokohama/" },
    chinatown: { zh: "橫濱中華街", en: "Yokohama Chinatown", ja: "横浜中華街", q: "Yokohama Chinatown" },
    yamashita: { zh: "山下公園", en: "Yamashita Park", ja: "山下公園", q: "Yamashita Park Yokohama" },
    // J · Slow day
    kichijoji: { zh: "吉祥寺・井之頭公園", en: "Kichijoji, Inokashira Park", ja: "井の頭恩賜公園", q: "Inokashira Park" },
    yanaka:    { zh: "谷中・根津", en: "Yanaka and Nezu", ja: "谷中銀座商店街", q: "Yanaka Ginza" },
    // K · Hobby day
    akiba:     { zh: "秋葉原", en: "Akihabara", ja: "秋葉原駅", q: "Akihabara Station" },
    nakano:    { zh: "中野百老匯", en: "Nakano Broadway", ja: "中野ブロードウェイ", q: "Nakano Broadway" },

    // Optional two-person evenings
    namcotokyo:{ zh: "namco TOKYO 夾公仔機", en: "namco TOKYO crane games", ja: "namco TOKYO", q: "namco TOKYO Kabukicho", url: "https://bandainamco-am.co.jp/namco_tokyo/amusement/" },
    mementomori:{ zh: "memento mori", en: "memento mori", ja: "memento mori 虎ノ門ヒルズ", q: "memento mori Toranomon Hills", url: "https://www.memento-mixology.com/" },
    sotoroku:  { zh: "十十六（酒店酒吧）", en: "Sotoroku (hotel bar)", ja: "十十六 THE BLOSSOM HIBIYA", q: "Sotoroku The Blossom Hibiya", url: "https://www.jrk-hotels.co.jp/en/Hibiya/restaurant/" },
    imperialbar:{ zh: "帝國酒店 Old Imperial Bar", en: "Old Imperial Bar, Imperial Hotel", ja: "オールドインペリアルバー 帝国ホテル", q: "Old Imperial Bar Tokyo", url: "https://www.imperialhotel.co.jp/en/tokyo/restaurant/old-imperialbar" },
    peterbar:  { zh: "Peter: The Bar", en: "Peter: The Bar", ja: "Peter: The Bar ザ・ペニンシュラ東京", q: "Peter The Bar Peninsula Tokyo", url: "https://www.peninsula.com/en/tokyo/hotel-fine-dining/peter-hotel-bar" },
    mixologysalon:{ zh: "MIXOLOGY SALON", en: "MIXOLOGY SALON", ja: "ミクソロジーサロン GINZA SIX", q: "MIXOLOGY SALON Ginza Six", url: "https://ginza6.tokyo/shops/detail/1304305/?tenant_cd=1304305" },

    // Restaurants
    honda:     { zh: "麵處 本田（秋葉原本店）", en: "Mendokoro Honda, Akihabara", ja: "麺処 ほん田 秋葉原本店", q: "Mendokoro Honda Akihabara", url: "https://www.tablecheck.com/en/shops/mendokoro-honda-akihabara/reserve" },
    kuroki:    { zh: "饗 くろ㐂", en: "Motenashi Kuroki", ja: "饗 くろ㐂", q: "饗 くろ㐂 浅草橋", url: "https://tokyoramenoftheyear.com/ja/shop/shop-00042" },
    maikagura: { zh: "らーめん MAIKAGURA", en: "Ramen MAIKAGURA", ja: "らーめん MAIKAGURA（千歳船橋）", q: "らーめん MAIKAGURA 千歳船橋", url: "https://www.tablecheck.com/en/shops/maikagura/reserve" },
    shima:     { zh: "らぁ麺や 嶋", en: "Ramenya Shima", ja: "らぁ麺や 嶋（西新宿五丁目）", q: "らぁ麺や 嶋 西新宿", url: "https://www.tablecheck.com/en/shops/ramenya-shima/reserve" },
    gokan:     { zh: "Japanese Ramen 五感", en: "Japanese Ramen Gokan", ja: "Japanese Ramen 五感（池袋）", q: "Japanese Ramen 五感 池袋", url: "https://www.tablecheck.com/en/shops/ramen-gokan/reserve" },
    jiku:      { zh: "塩そば 時空", en: "Shio Soba Jikū", ja: "塩そば 時空（高井戸）", q: "塩そば 時空 高井戸", url: "https://www.tablecheck.com/ja/shops/sio-soba-jiku/reserve" },
    kabukihall:{ zh: "新宿歌舞伎 Hall～歌舞伎橫丁", en: "Shinjuku Kabuki Hall – Kabuki Yokocho", ja: "新宿カブキhall〜歌舞伎横丁（東急歌舞伎町タワー2F）", q: "Shinjuku Kabuki Hall Kabuki Yokocho Tokyu Kabukicho Tower", url: "https://www.gotokyo.org/en/spot/1855/index.html" },
    suzuya:    { zh: "すずや 新宿本店", en: "Suzuya Shinjuku Honten", ja: "すずや 新宿本店", q: "すずや 新宿本店", url: "https://tabelog.com/tokyo/A1304/A130401/13193593/" },
    mentsudan: { zh: "東京麺通団", en: "Tokyo Mentsudan", ja: "東京麺通団", q: "東京麺通団 新宿", url: "https://tabelog.com/tokyo/A1304/A130401/13004352/" },
    funabashiya:{ zh: "船橋屋 本店", en: "Funabashiya Honten", ja: "新宿 船橋屋 本店", q: "新宿 船橋屋 本店", url: "https://tabelog.com/tokyo/A1304/A130401/13012090/" },
    banban:    { zh: "番番", en: "Banban", ja: "番番", addr: "東京都新宿区歌舞伎町1-16-12 B1F", q: "番番 歌舞伎町 焼き鳥", url: "https://tabelog.com/tokyo/A1304/A130401/13045128/" },
    ucchan:    { zh: "ウッチャン新宿思い出横丁", en: "Ucchan, Omoide Yokocho", ja: "ウッチャン 新宿思い出横丁", q: "ウッチャン 思い出横丁", url: "https://tabelog.com/tokyo/A1304/A130401/13059673/" },
    hachigo:   { zh: "銀座 八五", en: "Ginza Hachigo", ja: "銀座 八五", q: "Ginza Hachigo ramen", url: "https://www.tablecheck.com/en/shops/ginza-hachigou/reserve" },
    denkushi:  { zh: "DEN KUSHI FLORI", en: "DEN KUSHI FLORI", ja: "デンクシフロリ", q: "DEN KUSHI FLORI", url: "https://www.denkushiflori.com/" },
    florilege: { zh: "Florilège", en: "Florilège", ja: "フロリレージュ 麻布台ヒルズ", q: "Florilege Azabudai Hills", url: "https://www.aoyama-florilege.jp/en/reservations" },
    bistro0711:{ zh: "0711 GiNZA BiSTRO", en: "0711 GiNZA BiSTRO", ja: "銀座8丁目 0711 GiNZA BiSTRO", q: "0711 GiNZA BiSTRO", url: "https://www.0711ginzabistro.com/" },
    ukaittei: { zh: "銀座うかい亭", en: "Ginza Ukai-tei", ja: "銀座うかい亭", q: "Ginza Ukai-tei", url: "https://www.ukai.co.jp/ginza/reservation/" },
    icho: { zh: "鐵板燒 銀杏", en: "Teppanyaki ICHO", ja: "鉄板焼 銀杏", q: "Teppanyaki ICHO Grand Nikko Tokyo Daiba", url: "https://www.tokyo.grandnikko.com/tw/restaurant/icho/" },
    nikushabuya: { zh: "東京肉しゃぶ家", en: "Tokyo Nikushabuya", ja: "東京肉しゃぶ家", q: "Tokyo Nikushabuya Higashi-Shinjuku", url: "https://tokyonikushabuya.favy.jp/" },
    largent:   { zh: "L'ARGENT", en: "L'ARGENT", ja: "ラルジャン 霞が関", addr: "東京都千代田区霞が関3-2-6 東京倶楽部ビルディング 2F", q: "L'ARGENT Kasumigaseki", url: "https://www.tablecheck.com/en/shops/largelt/reserve" },
    maz:       { zh: "MAZ", en: "MAZ", ja: "東京ガーデンテラス紀尾井町 MAZ", q: "MAZ Tokyo Garden Terrace Kioicho", url: "https://maztokyo.jp/882/?lang=en" },
    ushigoroshinjuku: { zh: "USHIGORO S. 新宿", en: "USHIGORO S. Shinjuku", q: "USHIGORO S. Shinjuku", url: "https://ushigoro-s.com/" },
    sushiyu:   { zh: "壽司 Yū（鮨 由う）", en: "Sushi Yū", ja: "鮨 由う", addr: "東京都中央区銀座1-14-6 VORT銀座briller 8F", q: "鮨 由う 銀座1-14-6 VORT銀座briller", url: "https://tabelog.com/tw/tokyo/A1301/A130101/13291436/" },
    ushigoro:  { zh: "USHIGORO S. 銀座", en: "USHIGORO S. Ginza", ja: "銀座 USHIGORO S.", q: "USHIGORO S. GINZA", url: "https://www.tablecheck.com/en/shops/ushigoro-s-ginza/reserve" },
    seishin:   { zh: "Menya Seishin", en: "Menya Seishin", q: "Menya Seishin Ochiai" },
    sincere:   { zh: "Sincère", en: "Sincère", q: "Sincere restaurant Sendagaya", url: "https://www.tablecheck.com/ja/shops/sincere/reserve" },
    lature:    { zh: "LATURE", en: "LATURE", q: "LATURE Shibuya", url: "https://www.lature.jp/" },
    monolith:  { zh: "MONOLITH", en: "MONOLITH", q: "MONOLITH Shibuya French", url: "https://neo-monolith.com/information/" },
    maerge:    { zh: "mærge", en: "mærge", q: "maerge Minami-Aoyama", url: "https://www.tablecheck.com/en/maerge/reserve/landing" },
    narisawa:  { zh: "NARISAWA", en: "NARISAWA", q: "NARISAWA Minami-Aoyama", url: "https://www.narisawa-yoshihiro.com/reservation" },
    esquisse:  { zh: "ESqUISSE", en: "ESqUISSE", q: "ESqUISSE Ginza", url: "https://www.esquissetokyo.com/en/reserve/" },
    sezanne:   { zh: "SÉZANNE", en: "SÉZANNE", q: "SEZANNE Four Seasons Marunouchi", url: "https://omakase.in/r/rz444182" },
    unis:      { zh: "unis", en: "unis", ja: "unis 虎ノ門ヒルズ", q: "unis Toranomon Hills", url: "https://tabelog.com/tokyo/A1308/A130802/13253159/" },
    gomei:     { zh: "秋田牛鐵板燒 銀座 Gomei", en: "Akita Beef Teppanyaki Ginza Gomei", q: "Akita Beef Teppanyaki Ginza Gomei", url: "https://tabelog.com/tokyo/A1301/A130101/13187289/" },
    yamashina: { zh: "本店 山科", en: "Honten Yamashina", q: "Honten Yamashina Ginza Place", url: "https://res-reserve.com/en/restaurants/honten-yamashina" },
    kitafuku:  { zh: "銀座 北福", en: "Ginza Kitafuku", ja: "銀座 きた福", q: "Ginza Kitafuku crab", url: "https://kanikitafuku.com/" },
    nakamura:  { zh: "麻布台 Nakamura", en: "Azabudai Nakamura", q: "Azabudai Nakamura teppanyaki", url: "https://naka-mura.net/" },
    sugalabo:  { zh: "SUGALABO", en: "SUGALABO", q: "SUGALABO Kamiyacho", url: "https://sugalabo.com/" },
    hommage:   { zh: "Hommage", en: "Hommage", q: "Hommage Asakusa", url: "https://www.hommage-arai.com/en/" },
    metis:     { zh: "Métis", en: "Métis", q: "Metis Roppongi", url: "https://www.tablecheck.com/en/shops/metis-roppongi/reserve" },
    bia:       { zh: "Bia", en: "Bia", q: "Bia Roppongi Nogizaka", url: "https://www.tablecheck.com/zh-TW/bia-roppongi" },
    heritage:  { zh: "Héritage by Kei Kobayashi", en: "Héritage by Kei Kobayashi", q: "Heritage by Kei Kobayashi Tokyo Midtown", url: "https://www.heritagebykei.com/restaurants-in-tokyo" },
    leffervescence: { zh: "L'Effervescence", en: "L'Effervescence", ja: "レフェルヴェソンス", q: "L'Effervescence Nishiazabu", url: "https://www.leffervescence.jp/en/" },
    asahina:   { zh: "ASAHINA Gastronome", en: "ASAHINA Gastronome", q: "ASAHINA Gastronome Kayabacho", url: "https://asahinagastronome.com/en/" },
    jambo:     { zh: "燒肉 Jambo Hanare", en: "Yakiniku Jambo Hanare", q: "Yakiniku Jambo Hanare Hongo", url: "https://yakiniku-jambo.com/hanare.html" },
    satobriand:{ zh: "SATO Briand 本店", en: "SATO Briand Honten", q: "SATO Briand Asagaya", url: "https://satobriand.yoyaku.at/" },
    fransuya:  { zh: "銀座 Fransuya", en: "Ginza Fransuya", q: "Ginza Fransuya cafe" },
    petitmec:  { zh: "Le Petit Mec 日比谷", en: "Le Petit Mec Hibiya", q: "Le Petit Mec Hibiya", url: "https://www.lepetitmec.com/" },
    coffeerin: { zh: "Coffee Rin 並木通本店", en: "Coffee Rin, Namiki-dori", q: "Coffee Rin Ginza Namiki-dori", url: "https://coffee-rin.com/mainshop/" },
    hanayama:  { zh: "花山烏冬 銀座", en: "Hanayama Udon Ginza", q: "Hanayama Udon Ginza", url: "https://www.kappo-shimizuya.pro/ginza/" },
    nanakura:  { zh: "Nanakura", en: "Nanakura", q: "Nanakura Shimbashi lunch", url: "https://nanakura.co.jp/company/" },
    vironShibuya:{ zh: "Brasserie VIRON 澀谷店", en: "Brasserie VIRON Shibuya", ja: "ブラッスリー・ヴィロン 渋谷店（2F）", addr: "東京都渋谷区宇田川町33-8 2F", q: "Brasserie VIRON Shibuya", url: "https://tabelog.com/tokyo/A1303/A130301/13004627/" },
    hachiko:   { zh: "忠犬八公像及澀谷十字路口", en: "Hachikō statue and Scramble Crossing", ja: "ハチ公像", q: "Hachiko Statue Shibuya" },
    towerrecords:{ zh: "Tower Records 澀谷店", en: "Tower Records Shibuya", ja: "タワーレコード渋谷店", q: "Tower Records Shibuya", url: "https://towershibuya.jp/" },
    miyashita: { zh: "宮下公園", en: "MIYASHITA PARK", ja: "MIYASHITA PARK", q: "MIYASHITA PARK Shibuya" },
    loft:      { zh: "澀谷 Loft", en: "Shibuya Loft", ja: "渋谷ロフト", q: "Shibuya Loft" },
    megadonki: { zh: "MEGA 唐吉訶德 澀谷本店", en: "MEGA Don Quijote Shibuya", ja: "MEGAドン・キホーテ渋谷本店", q: "MEGA Don Quijote Shibuya" },
    parco:     { zh: "澀谷 PARCO", en: "Shibuya PARCO", ja: "渋谷PARCO", q: "Shibuya PARCO" },
    nishimura: { zh: "西村水果店 道玄坂店", en: "Nishimura Fruit Parlor, Dogenzaka", ja: "西村フルーツパーラー 道玄坂店", q: "西村フルーツパーラー 道玄坂店" },
    suzukien:  { zh: "壽壽喜園 淺草本店", en: "Suzukien Asakusa", ja: "壽々喜園 浅草本店", q: "壽々喜園 浅草本店" },
    pierreherme:{ zh: "Pierre Hermé 青山", en: "Pierre Hermé Aoyama", ja: "ピエール・エルメ・パリ 青山", q: "Pierre Herme Paris Aoyama" },
    lamaison:  { zh: "La Maison du Chocolat 丸之內", en: "La Maison du Chocolat Marunouchi", ja: "ラ・メゾン・デュ・ショコラ 丸の内店", q: "La Maison du Chocolat Marunouchi" },
    asako:     { zh: "Pâtisserie Asako Iwayanagi（等等力）", en: "Pâtisserie Asako Iwayanagi, Todoroki", ja: "パティスリィ アサコ イワヤナギ", q: "Patisserie Asako Iwayanagi Todoroki", url: "https://www.tablecheck.com/en/shops/patisserie-asakoiwayanagi/reserve" },
    viron:     { zh: "VIRON 丸之內", en: "VIRON Marunouchi", q: "VIRON Marunouchi" },
    burdigala: { zh: "BURDIGALA TOKYO", en: "BURDIGALA TOKYO", q: "BURDIGALA TOKYO Gransta", url: "https://burdigala.co.jp/shop/burdigala-tokyo" },
    landemaine:{ zh: "Maison Landemaine 麻布台", en: "Maison Landemaine Azabudai", q: "Maison Landemaine Azabudai", url: "https://www.maisonlandemainejapon.com/access" },
    anpuku:    { zh: "Anpuku 池袋", en: "Anpuku Ikebukuro", q: "Anpuku Ikebukuro", url: "https://anpuku.net/reservation/" },

    // Scheduled stops (Oct 12 plan)
    shinbashi: { zh: "新橋", en: "Shinbashi", ja: "新橋駅 SL広場", q: "Shimbashi Station SL Square" },
    hibiya:    { zh: "日比谷幻彩燈飾（東京中城日比谷）", en: "HIBIYA Magic Time Illumination (Tokyo Midtown Hibiya)", ja: "東京ミッドタウン日比谷", q: "Tokyo Midtown Hibiya", url: "https://www.hibiya.tokyo-midtown.com/" },
    yoyogi:    { zh: "代代木公園", en: "Yoyogi Park", ja: "代々木公園", q: "Yoyogi Park" },
    sumoclub:  { zh: "淺草相撲表演", en: "Asakusa Sumo Club show", q: "Asakusa Sumo Club", url: "https://asakusa-sumo.com/reserve/" },
    sakecenter:{ zh: "日本酒資訊中心", en: "Japan Sake and Shochu Information Center", ja: "日本の酒情報館", q: "Japan Sake and Shochu Information Center", url: "https://japansake.or.jp/sake/en/jss/information-center/" },
    oshino:    { zh: "忍野八海", en: "Oshino Hakkai", ja: "忍野八海", q: "Oshino Hakkai" },
    yamanaka:  { zh: "山中湖", en: "Lake Yamanaka", ja: "山中湖・長池親水公園", q: "山中湖 長池親水公園", kana: "ながいけしんすいこうえん" },
    fujiTerrace: { zh: "富士山站天台觀景台", en: "Fujisan Rooftop Terrace", ja: "富士山駅 Q-STA 6階 展望デッキ", addr: "山梨県富士吉田市上吉田2-5-1", q: "富士山駅 Q-STA 富士山展望デッキ", url: "https://www.q-sta.jp/shop/6f03.html" },
    sakurai: { zh: "櫻井烏冬", en: "Sakurai Udon", ja: "桜井うどん", kana: "さくらいうどん", addr: "山梨県富士吉田市下吉田5-1-33", drop: "小池時計店の近くの桜井うどんまでお願いします。", q: "桜井うどん 山梨県富士吉田市下吉田5-1-33", url: "https://tabelog.com/yamanashi/A1903/A190301/19000357/" },
    togawa:    { addr: "山梨県富士吉田市上吉田2-5-1", zh: "吉田うどん とがわ", en: "Yoshida Udon Togawa", ja: "吉田うどん とがわ（Q-STA B1）", q: "吉田うどん とがわ Q-STA", url: "https://q-sta.jp/shop/b101.html" },
    onda:      { zh: "Pizzeria Onda", en: "Pizzeria Onda", ja: "ピッツェリア オンダ", q: "Pizzeria Onda Kawaguchiko", url: "https://tabelog.com/yamanashi/A1903/A190303/19011964/" },
    sanrokuen: { zh: "山麓園", en: "Sanrokuen", ja: "山麓園", kana: "さんろくえん", addr: "山梨県南都留郡富士河口湖町船津3370-1", q: "山麓園 河口湖", url: "https://kawaguchiko-sanrokuen.com/" },
    hanaterasu:{ zh: "富士大石 Hana Terrace", en: "Fuji Oishi Hana Terrace", ja: "富士大石ハナテラス", q: "富士大石ハナテラス", url: "https://www.fujioishihanaterasu.com/about/" },
    lawsonkawaguchiko:{ zh: "Lawson 河口湖站前店", en: "Lawson Kawaguchiko Station", ja: "ローソン河口湖駅前店", q: "ローソン河口湖駅前店" },
    fujisanstation:{ zh: "富士山站", en: "Fujisan Station", ja: "富士急行線 富士山駅", kana: "ふじきゅうこうせん ふじさんえき", addr: "山梨県富士吉田市上吉田2-5-1", drop: "駅前の赤い鳥居の近くで降ろしてください。", q: "富士山駅 山梨県富士吉田市上吉田2-5-1" },
    oishi:     { zh: "河口湖大石公園", en: "Oishi Park, Lake Kawaguchi", ja: "河口湖 大石公園", addr: "山梨県南都留郡富士河口湖町大石2525番地の11先", q: "Oishi Park Fujikawaguchiko" },
    bia:       { zh: "美會（Bia）", en: "Bia", ja: "美会", q: "美会 Bia 西麻布", url: "https://tabelog.com/tokyo/A1307/A130701/13270211/" },
    honcho:    { zh: "富士吉田本町通", en: "Honcho Street, Fujiyoshida", ja: "下吉田観光案内所", kana: "しもよしだ かんこうあんないじょ", addr: "山梨県富士吉田市下吉田1-4-21", drop: "本町二丁目の信号の近くで、安全に降りられる所でお願いします。", q: "下吉田観光案内所 山梨県富士吉田市下吉田1-4-21", url: "https://www.fujiyoshida.net/spot/index.php?p=674" },
    chureito:  { zh: "新倉山淺間公園・忠靈塔", en: "Chureito Pagoda, Arakurayama Sengen Park", ja: "新倉山浅間公園 忠霊塔", q: "Chureito Pagoda" },
    kawaguchiko:{ zh: "河口湖", en: "Lake Kawaguchi", ja: "河口湖", q: "Lake Kawaguchi" },
    fujicharter:{ zh: "富士五湖包車的士", en: "Fuji Five Lakes charter taxi", ja: "富士急山梨ハイヤー", q: "Fuji Q Yamanashi Hire private taxi", url: "https://www.fujiq-taxi.jp/en/plan/info.php?no=29" },
    senkyaku:  { zh: "豐洲千客萬來", en: "Toyosu Senkyaku Banrai", ja: "豊洲 千客万来", q: "Toyosu Senkyaku Banrai", url: "https://www.toyosu-senkyakubanrai.jp/" },
    uogashi:   { zh: "築地魚河岸", en: "Tsukiji Uogashi", ja: "築地魚河岸", q: "Tsukiji Uogashi" },
    artaquarium:{ zh: "Art Aquarium 金魚美術館 GINZA", en: "Art Aquarium Museum GINZA", ja: "銀座三越 アートアクアリウム美術館", q: "Art Aquarium Museum GINZA", url: "https://artaquarium.jp/" },
    dawn:      { zh: "機械人咖啡店 DAWN（日本橋）", en: "Avatar Robot Café DAWN (Nihonbashi)", q: "Avatar Robot Cafe DAWN Nihonbashi", url: "https://dawn2021.orylab.com/en/" },

    // Hotels
    besshosasa:{ zh: "富士山溫泉 別墅然然", en: "Bessho Sasa Hotel", ja: "ホテル鐘山苑", kana: "ホテル かねやまえん", drop: "別墅然然（べっしょ ささ）に宿泊します。ホテルの正面玄関でお願いします。", addr: "山梨県富士吉田市上吉田東9-1-18", q: "ホテル鐘山苑 山梨県富士吉田市上吉田東9-1-18", url: "https://bessho-sasa.com/" },
    blossom:   { zh: "THE BLOSSOM HIBIYA", en: "THE BLOSSOM HIBIYA", ja: "THE BLOSSOM HIBIYA（ザ ブラッサム 日比谷）", addr: "東京都港区新橋1-1-13", q: "THE BLOSSOM HIBIYA Tokyo", url: "https://www.jrk-hotels.co.jp/en/Hibiya/" },
    sequence:  { zh: "sequence MIYASHITA PARK", en: "sequence MIYASHITA PARK", ja: "sequence MIYASHITA PARK（渋谷 ミヤシタパーク）", q: "sequence MIYASHITA PARK", url: "https://www.sequencehotels.com/miyashita-park/eng/" },
    tokyustay: { zh: "東急 Stay 新宿 Eastside", en: "Tokyu Stay Shinjuku Eastside", ja: "東急ステイ新宿イーストサイド", q: "Tokyu Stay Shinjuku Eastside", url: "https://www.tokyustay.co.jp/chn_tc/hotel/SE/" },
    stream:    { zh: "澀谷 Stream Excel 東急酒店", en: "Shibuya Stream Excel Hotel Tokyu", ja: "渋谷ストリームエクセルホテル東急", q: "Shibuya Stream Excel Hotel Tokyu", url: "https://www.tokyuhotels.co.jp/en/shibuyastream/index.html" },

    azur:      { zh: "AZUR et MASA UEKI", en: "AZUR et MASA UEKI", ja: "アズール エ マサ ウエキ 西麻布", q: "AZUR et MASA UEKI", url: "https://www.tablecheck.com/en/shops/restaurant-azur/reserve" }
  },

  calendar: [
    { date: "2026-12-20", who: "all", title: { zh: "抵達東京", en: "Arrive in Tokyo" },
      items: [
        { type: "leg", from: { zh: "香港", en: "Hong Kong" }, to: { zh: "東京", en: "Tokyo" }, via: { zh: "航班待定", en: "Flight TBC" }, dur: "~4h" },
        { time: { zh: "入住", en: "Check in" }, place: "blossom", sub: { zh: "放下行李，稍作休息", en: "Drop the bags and rest" } },
        { time: { zh: "18:30–約 21:00", en: "18:30 – about 21:00" }, place: "ushigoro", sub: { zh: "四人，Q 套餐已預付", en: "Four people; Q course prepaid" }, status: "booked" },
        { time: { zh: "晚餐後", en: "After dinner" }, place: "hibiya", sub: { zh: "目標趕上 21:30 的燈光表演（非預約）；停留約 20–30 分鐘", en: "Aiming for the 21:30 light show (not reserved); about 20–30 minutes" } }
      ],
      extras: [
        { place: "imperialbar", sub: { zh: "四人同行；可選，即場候位，視乎座位。設無酒精飲品", en: "All four together; optional walk-in, subject to seats. Soft drinks available" } }
      ] },
    { date: "2026-12-21", who: "all", title: { zh: "澀谷：VIRON 早餐、八公、SHIBUYA SKY 及購物", en: "Shibuya: breakfast at VIRON, Hachikō, SHIBUYA SKY and shopping" },
      items: [
        { time: { zh: "約 09:20", en: "About 09:20" }, name: { zh: "由酒店出發往澀谷", en: "Leave the hotel for Shibuya" }, sub: { zh: "銀座線約 16 分鐘，目標 10:00 左右到 VIRON。如 10:00 才出發，便直接前往，可能只能外賣", en: "About 16 minutes on the Ginza Line; aim to reach VIRON around 10:00. If leaving at 10:00, go straight there and expect it may be takeaway" }, thumb: "blossom", icon: "map" },
        { time: { zh: "10:00–11:00", en: "10:00–11:00" }, place: "vironShibuya", sub: { zh: "四人早餐，不設預約。餐廳在 2 樓，宇田川町 33-8；人龍太長便在樓下麵包店買", en: "Breakfast for four, walk-in. The restaurant is on 2F, Udagawacho 33-8; if the queue is too long, buy from the bakery downstairs" } },
        { time: { zh: "11:00–12:45", en: "11:00–12:45" }, place: "hachiko", sub: { zh: "沿途逛澀谷，再到八公像拍照及走十字路口", en: "Browse Shibuya on the way, then photos at Hachikō and the crossing" } },
        { time: { zh: "12:45", en: "12:45" }, name: { zh: "前往澀谷 Scramble Square 14 樓", en: "Head to Shibuya Scramble Square 14F" }, sub: { zh: "SHIBUYA SKY 入口；四人均須帶登記的護照", en: "The SHIBUYA SKY entrance; all four bring the passport registered with the booking" }, thumb: "shibuyaSky" },
        { time: { zh: "13:20–13:39 入場", en: "Entry 13:20–13:39" }, place: "shibuyaSky", sub: { zh: "四人；職員會核對護照及憑證 QR 碼", en: "All four; staff check passports and the voucher QR code" }, status: "booked", show: { zh: "SHIBUYA SKY 憑證 PDF 上的 QR 碼，以及四人的護照", en: "The QR code on the SHIBUYA SKY voucher PDF, plus all four passports" } },
        { time: { zh: "約 14:30–16:00", en: "About 14:30–16:00" }, name: { zh: "澀谷購物", en: "Shopping in Shibuya" }, sub: { zh: "依次序：Tower Records 6 樓 TOWER VINYL 給 Ben 看黑膠；有時間才去 PARCO", en: "In this order: TOWER VINYL on 6F of Tower Records for Ben; PARCO only if there's time" }, thumb: "shibuya", icon: "map", stops: ["towerrecords", "miyashita", "loft", "megadonki", "parco"] },
        { type: "branches", mode: "split", head: { zh: "傍晚分頭活動", en: "Separate evenings" }, options: [
          { label: { zh: "Ben 與 Christine", en: "Ben and Christine" }, items: [
            { time: { zh: "約 16:00", en: "About 16:00" }, name: { zh: "由澀谷前往銀座", en: "Shibuya to Ginza" }, sub: { zh: "預留約 45–60 分鐘（估計）", en: "Allow about 45–60 minutes (estimate)" }, thumb: "ginza" },
            { time: { zh: "17:30–19:30", en: "17:30–19:30" }, place: "sushiyu", sub: { zh: "兩位", en: "Two people" }, status: "booked" },
            { time: { zh: "晚上", en: "Evening" }, name: { zh: "自由活動", en: "Free evening" }, sub: { zh: "回酒店途中可到 Peter: The Bar（見下方）", en: "Peter: The Bar is on the way back to the hotel (see below)" }, thumb: "ginza" }
          ] },
          { label: { zh: "John 與 Vanjai", en: "John and Vanjai" }, items: [
            { time: { zh: "16:00 後", en: "After 16:00" }, name: { zh: "澀谷 Hikarie 及 Puppet Sunsun（ShinQs 2 樓）", en: "Shibuya Hikarie and Puppet Sunsun (ShinQs 2F)" }, sub: { zh: "繼續逛澀谷及 PARCO；Puppet Sunsun 入場安排待確認", en: "More Shibuya and PARCO; Puppet Sunsun entry still to be checked" }, thumb: "shibuya" },
            { time: { zh: "晚上", en: "Evening" }, place: "marunouchi", sub: { zh: "丸之內仲通燈飾，以及丸之內 Marucube 的哈利波特聖誕樹（展至 25 日）", en: "The Marunouchi Naka-dori lights and the Harry Potter tree at Marucube (until 25 Dec)" } }
          ] }
        ] }
      ],
      extras: [
        { place: "peterbar", sub: { zh: "Ben 與 Christine 壽司後；半島酒店 24 樓，城市夜景、葡萄酒及雞尾酒。只限即場，不收服務費。開放時間請先致電 +81 3-6270-2888 確認", en: "Ben and Christine after sushi: Peninsula 24F, city views, wine and cocktails. Walk-in only, no cover charge. Phone +81 3-6270-2888 to confirm hours" } },
        { name: { zh: "Kith", en: "Kith" }, sub: { zh: "宮下公園北，Tower Records 隔鄰", en: "Miyashita Park North, next to Tower Records" }, thumb: "shibuya", icon: "map" },
        { place: "timburton", sub: { zh: "John 與 Vanjai 晚上的另一選擇（見 28 日）", en: "An evening alternative for John and Vanjai (see 28 Dec)" }, status: "tobook" }
      ] },
    { date: "2026-12-22", who: "all", title: { zh: "銀座、本田拉麵、淺草寺、合羽橋、teamLab 濱離宮及北福", en: "Ginza, Honda ramen, Senso-ji, Kappabashi, teamLab Hama-rikyu and Kitafuku" },
      items: [
        {"time": {"zh": "09:50", "en": "09:50"}, "sub": {"zh": "由酒店出發，目標 10:00 到達。", "en": "Leave the hotel and aim to arrive by 10:00."}, "name": {"zh": "乘的士往銀座三越", "en": "Taxi to Ginza Mitsukoshi"}, "thumb": "blossom", "icon": "taxi"},
        {"time": {"zh": "10:00–10:45", "en": "10:00–10:45"}, "place": "ginzaMitsu", "sub": {"zh": "逛地庫美食部及化妝品專櫃，然後沿中央通向南步行約五分鐘。", "en": "Browse the food halls and cosmetics, then walk south along Chuo-dori for about five minutes."}},
        {"time": {"zh": "10:50–11:40", "en": "10:50–11:40"}, "place": "ginzaSix", "sub": {"zh": "逛名店及六樓蔦屋書店，11:40 到樓下會合。", "en": "Browse the boutiques and Tsutaya Books on 6F. Meet downstairs at 11:40."}},
        {"time": {"zh": "11:45", "en": "11:45"}, "sub": {"zh": "目標 12:15 到達麵處本田，近 JR 秋葉原站中央閘口。", "en": "Aim to reach Honda by 12:15, near the JR Akihabara Central Gate."}, "name": {"zh": "乘的士往秋葉原", "en": "Taxi to Akihabara"}, "thumb": "honda", "icon": "taxi"},
        { time: { zh: "12:30", en: "12:30" }, place: "honda", sub: { zh: "四人；已付優先入場費。到達後直接向職員報到，入座仍可能要等候", en: "All four; priority fee paid. Go straight to the staff on arrival; there may still be a short wait" }, status: "booked", ramen: "honda" },
        {"time": {"zh": "13:20–13:45", "en": "13:20–13:45"}, "place": "tamashii", "sub": {"zh": "由本田步行約五分鐘至電氣街口附近。午餐如有延誤，請縮短逗留時間。", "en": "Walk about five minutes from Honda towards the Electric Town exit. Keep the visit short if lunch runs late."}},
        {"time": {"zh": "13:45", "en": "13:45"}, "sub": {"zh": "約 14:05 到達，從大紅燈籠下出發。", "en": "Aim to arrive around 14:05 and start at the red lantern."}, "name": {"zh": "乘的士往淺草雷門", "en": "Taxi to Kaminarimon"}, "thumb": "sensoji", "icon": "taxi", "stops": ["kaminarimon"]},
        {"time": {"zh": "14:05–14:45", "en": "14:05–14:45"}, "place": "sensoji", "sub": {"zh": "由雷門沿仲見世通步行至寶藏門及本堂。", "en": "Walk from Kaminarimon along Nakamise to Hozomon and the main hall."}},
        {"time": {"zh": "14:50–15:10", "en": "14:50–15:10"}, "place": "suzukien", "sub": {"zh": "本堂後方步行約五分鐘。等候超過十分鐘便略過，直接往合羽橋。", "en": "About five minutes behind the main hall. Skip the gelato if the wait exceeds ten minutes and head straight to Kitchen Street."}, "optional": true},
        {"time": {"zh": "15:10", "en": "15:10"}, "sub": {"zh": "向西步行約二十分鐘，先到合羽橋十字路口附近的食品模型店。", "en": "Walk west for about 20 minutes to the replica food shop near Kappabashi crossing."}, "name": {"zh": "步行往合羽橋", "en": "Walk to Kappabashi"}, "thumb": "kappabashi", "icon": "map"},
        {"time": {"zh": "15:30–16:10", "en": "15:30–16:10"}, "place": "kappabashi", "sub": {"zh": "先看食品模型，再沿道具街向南逛廚具及餐具店，預留數分鐘步行至菊丸。", "en": "Start with replica food, then browse cookware and ceramics heading south. Allow a few minutes to walk to Kikumaru."}, "stops": ["sampleya"]},
        {"time": {"zh": "16:10–16:45", "en": "16:10–16:45"}, "place": "kikumaru", "sub": {"zh": "坐下休息，品嚐抹茶芭菲。只收現金。若 16:20 仍未入座便略過。", "en": "Rest over a matcha parfait. Cash only. Skip if the four of us cannot sit down by 16:20."}, "optional": true},
        {"time": {"zh": "16:45", "en": "16:45"}, "sub": {"zh": "最遲 16:45 出發，步行至田原町站，乘銀座線到新橋，再步行至濱離宮恩賜庭園大手門。", "en": "Leave by 16:45. Walk to Tawaramachi Station, take the Ginza Line to Shimbashi and walk to Otemon Gate."}, "name": {"zh": "前往濱離宮恩賜庭園", "en": "Head to Hama-rikyu Gardens"}, "thumb": "hamarikyuTl", "icon": "map"},
        { time: { zh: "18:00–18:30 入場", en: "Entry 18:00–18:30" }, place: "hamarikyuTl", sub: { zh: "四人一同入場；不可再次進場", en: "All four enter together; no re-entry" }, status: "booked", show: { zh: "17:30 起，用 Vanjai 的手機開 teamLab 確認電郵，按門票連結，再按「チケット表示」。先給職員看畫面，再按圓圈兩次", en: "From 17:30, open the teamLab confirmation email on Vanjai's phone, tap the ticket link, then チケット表示 (show ticket). Show staff the screen first, then tap the circle twice" } },
        { time: { zh: "約 19:30", en: "About 19:30" }, name: { zh: "離開前往晚餐", en: "Leave for dinner" }, thumb: "kitafuku", icon: "taxi" },
        { time: { zh: "20:30", en: "20:30" }, place: "kitafuku", sub: { zh: "四人", en: "Four people" }, status: "booked" }
      ] },
    { date: "2026-12-23", who: "all", stay: "besshosasa", title: { zh: "前往富士吉田，入住溫泉旅館", en: "To Fujiyoshida for a night at the ryokan" },
      items: [
        { type: "alert", text: { zh: "10:30 開車前，在新宿把去程（23 日）及回程（24 日）兩套車票都取好。富士山站不能取票。", en: "Before the 10:30 train, collect BOTH sets at Shinjuku: the 23 Dec outbound and the 24 Dec return. Fujisan Station cannot issue tickets." } },
        { time: { zh: "08:45–09:30", en: "08:45–09:30" }, place: "sawamura", sub: { zh: "早餐；09:30 最後點餐，排隊便外帶", en: "Breakfast; last orders 09:30, take away if there's a queue" } },
        { time: { zh: "10:30 前", en: "Before 10:30" }, name: { zh: "在新宿取兩套車票", en: "Collect both sets of tickets at Shinjuku" }, sub: { zh: "每個方向掃描一個團體 QR 碼，每人印出兩張，即每個方向共八張；24 日那一套放在一起保管", en: "Scan one group QR code per direction; each prints two tickets per person, eight per direction. Keep the 24 Dec set together" }, thumb: "shinjuku", show: { zh: "兩份取票 PDF 第 2 頁的 QR 碼：去程富士回遊 15 號及回程富士回遊 44 號", en: "The QR codes on page 2 of both pickup PDFs: Fuji Excursion 15 out and Fuji Excursion 44 back" } },
        { time: { zh: "10:30–12:17", en: "10:30–12:17" }, name: { zh: "富士回遊 15 號：新宿 → 富士山站", en: "Fuji Excursion 15: Shinjuku → Fujisan Station" }, sub: { zh: "已訂位；10 號月台", en: "Booked; platform 10" }, status: "booked", thumb: "fujisanstation" },
        { time: { zh: "12:17", en: "12:17" }, place: "fujisanstation", sub: { zh: "先找儲物櫃寄存行李，拍下櫃號。回程車票及貴重物品隨身攜帶。", en: "Store bags in station lockers if available. Photograph the locker number. Keep return tickets and valuables with you." } },
        { time: { zh: "12:30–12:45", en: "12:30–12:45" }, place: "fujiTerrace", sub: { zh: "車站大樓 Q-STA 六樓，免費入場。先看看能否看見富士山。", en: "Free entry on 6F of Q-STA in the station building. Check whether Mt Fuji is visible." } },
        { type: "branches", mode: "or", head: { zh: "午餐二選一", en: "Choose one lunch" }, options: [
          { label: { zh: "櫻井烏冬，再步行至本町拍照", en: "Sakurai Udon and a walk to the Fuji photo spot" }, items: [
            { time: { zh: "12:45", en: "12:45" }, name: { zh: "乘的士往櫻井烏冬", en: "Taxi to Sakurai Udon" }, taxiTo: "sakurai", sub: { zh: "可先與司機商量 14:10 在下吉田觀光案內所附近接載大家回站。", en: "Ask whether the driver can pick you up near Shimoyoshida Tourist Information Center at 14:10." } },
            { time: { zh: "12:55–13:25", en: "12:55–13:25" }, place: "sakurai", sub: { zh: "食べログ 3.62。只收現金。可選熱湯烏冬或冷烏冬配蘸汁。14:30 關門，售完即止。", en: "Tabelog 3.62. Cash only. Hot soup or cold dipping udon. Closes at 14:30 or when sold out." } },
            { time: { zh: "13:25–13:40", en: "13:25–13:40" }, name: { zh: "步行至本町二丁目", en: "Walk to Honchō 2-chōme" }, sub: { zh: "經小池時計店返回本町通，沿下坡走向下吉田觀光案內所。預留約 10 至 15 分鐘。回頭便是富士山方向。", en: "Return to Honcho Street at Koike Clock Shop. Allow 10–15 minutes downhill toward Shimoyoshida Tourist Information Center. Look back for Fuji." }, stops: ["honcho"] }
          ] },
          { label: { zh: "後備方案：在車站吃烏冬", en: "Backup lunch at the station" }, backup: true, items: [
            { time: { zh: "12:45–13:25", en: "12:45–13:25" }, place: "togawa", sub: { zh: "到 Q-STA 地庫一樓吃吉田烏冬，現場入座。", en: "Yoshida udon on B1 of Q-STA. Walk in for lunch." } },
            { type: "note", text: { zh: "如富士山被雲遮蓋、沒有空櫃或大家想休息，午餐後可略過本町。取齊行李後，13:00 起可致電旅館安排接送。", en: "If Fuji is hidden, lockers are full or everyone wants a rest, skip Honchō. Collect all bags after lunch and call for the hotel shuttle from 13:00." } },
            { time: { zh: "13:30", en: "13:30" }, name: { zh: "乘的士往下吉田觀光案內所", en: "Taxi to Shimoyoshida Tourist Information Center" }, sub: { zh: "在本町二丁目交通燈附近下車。下車前與司機商量 14:10 回程的上車地點。", en: "Get out near the Honchō 2-chōme lights. Ask the driver about a 14:10 pickup and agree on a meeting point." }, taxiTo: "honcho", thumb: "honcho", optional: true },
          ] }
        ] },
        { time: { zh: "13:40–14:10", en: "13:40–14:10" }, place: "honcho", optional: true, sub: { zh: "在人行道上拍攝富士山與老店招牌。有時間可到西裏小巷走走，再回到約定地點。", en: "Photograph Fuji above the old shop signs from the pavement. Peek into Nishiura if time allows, then return to the pickup point." } },
        { time: { zh: "14:10–14:25", en: "14:10–14:25" }, name: { zh: "乘的士返回富士山站", en: "Taxi back to Fujisan Station" }, sub: { zh: "先取回儲物櫃內所有行李，再致電旅館。", en: "Empty the lockers before calling the hotel." }, taxiTo: "fujisanstation", thumb: "fujisanstation", optional: true },
        { time: { zh: "約 14:25", en: "About 14:25" }, name: { zh: "致電旅館安排免費接送", en: "Call for the free hotel shuttle" }, sub: { zh: "13:00–18:00 可致電 0555-22-3168，告知訂房姓名及四位乘客，在站前紅色鳥居旁等候。", en: "Call 0555-22-3168 between 13:00 and 18:00. Give the reservation name and party of four. Wait by the red torii outside the station." }, call: "0555223168", thumb: "fujisanstation" },
        { time: { zh: "約 14:45", en: "About 14:45" }, place: "besshosasa", sub: { zh: "預計抵達酒店鐘山苑。如房間尚未準備好，可先把行李寄存於前台。入住後到庭園喝抹茶、泡溫泉及享用晚餐。", en: "Estimated arrival at Hotel Kaneyamaen. Leave bags at reception if the rooms are being prepared. After check-in, enjoy garden matcha, the hot springs and dinner." }, status: "booked" },
        { name: { zh: "備選交通：的士直達旅館", en: "Backup ride to the ryokan" }, sub: { zh: "如未能乘搭接駁車，可乘的士到鐘山苑正門。", en: "If the shuttle is unavailable, take a taxi to the main hotel entrance." }, thumb: "besshosasa", taxiTo: "besshosasa", backup: true, optional: true }
      ] },
    { date: "2026-12-24", who: "all", title: { zh: "包車遊山中湖、忍野八海及大石公園，之後返回東京", en: "Lake Yamanaka, Oshino and Oishi Park by car, then back to Tokyo" },
      items: [
        { type: "alert", text: { zh: "已訂 10:30–16:00，車費 ¥44,000（含稅）。上車時先請司機確認能否延至 16:30 及附加費。按每 15 分鐘 ¥2,000 估算，半小時共加 ¥4,000。如不能延長，略過花園廣場，最遲 15:15 離開大石公園，16:00 抵站。", en: "Booked 10:30–16:00 for ¥44,000 including tax. Ask the driver first about extending to 16:30 and confirm the fee. At ¥2,000 per 15 minutes, budget ¥4,000 extra. If unavailable, skip Hana Terrace, leave Oishi by 15:15 and reach the station by 16:00." } },
        { time: { zh: "10:30 前", en: "Before 10:30" }, place: "besshosasa", sub: { zh: "早餐、泡溫泉及退房。帶齊行李及回程紙車票。", en: "Breakfast, onsen and check-out. Bring all luggage and return paper tickets." } },
        { time: { zh: "10:30", en: "10:30" }, place: "fujicharter", sub: { zh: "在酒店鐘山苑正門會合，向司機展示行程。車費可付現金或信用卡。以下為延長包車後的預計時間。", en: "Meet at Hotel Kaneyamaen’s entrance. Show the driver the route. Pay by cash or card. Times below assume the driver agrees to extend." }, status: "booked" },
        { time: { zh: "11:00–11:25", en: "11:00–11:25" }, place: "yamanaka", sub: { zh: "長池親水公園拍攝富士山倒影。若雲多，可縮短停留時間。", en: "Nagaike Shinsui Park for Fuji reflections. Shorten if cloudy." } },
        { time: { zh: "11:45–12:25", en: "11:45–12:25" }, place: "oshino", sub: { zh: "遊覽主要水池及小攤。12:25 上車，預留 35 分鐘往餐廳。", en: "Visit the main ponds and stalls. Back in the car by 12:25 for the 35-minute lunch transfer." } },
        { type: "note", text: { zh: "原則上略過河口湖站前的 Lawson。只有提早到達、可安全停車且不影響午餐時才停留五分鐘。", en: "Skip Lawson by Kawaguchiko Station unless early, with safe parking and five minutes to spare before lunch." } },
        { time: { zh: "13:00–14:30", en: "13:00–14:30" }, place: "sanrokuen", sub: { zh: "炭火串燒及餺飥。四位訂座尚待確認，請司機協助查詢。如滿座，選ほうとう不動 河口湖本店或小作 河口湖店。", en: "Charcoal barbecue and hōtō. Ask the driver to check availability for four. If full, try Hōtō Fudō Kawaguchiko main branch or Kosaku Kawaguchiko." }, status: "pending" },
        { time: { zh: "14:55–15:20", en: "14:55–15:20" }, place: "oishi", sub: { zh: "河口湖畔拍照。如不能延長包車，按司機建議提早離開。", en: "Lakeside photos. Leave earlier on the driver’s advice if the charter ends at 16:00." } },
        { time: { zh: "15:20–15:40", en: "15:20–15:40" }, place: "hanaterasu", optional: true, sub: { zh: "就在公園旁。若有延誤便略過。最遲 15:40 開車，遇上塞車則提早離開。", en: "Next door. Skip if delayed. Leave by 15:40 or earlier in traffic." } },
        { time: { zh: "約 16:20", en: "Around 16:20" }, place: "fujisanstation", sub: { zh: "最遲 16:30 抵達富士山站，距開車尚有 26 分鐘。取齊行李及車票。請勿在河口湖站下車。", en: "Aim for Fujisan Station by 16:20, latest 16:30, leaving at least 26 minutes. Check all bags and tickets. Avoid Kawaguchiko Station." } },
        { time: { zh: "16:56–18:48", en: "16:56–18:48" }, name: { zh: "富士回遊 44 號：富士山站 → 新宿", en: "Fuji Excursion 44: Fujisan Station → Shinjuku" }, sub: { zh: "已訂位", en: "Booked" }, status: "booked", thumb: "fujisanstation", show: { zh: "23 日在新宿取的回程紙車票", en: "The return paper tickets collected at Shinjuku on 23 Dec" } },
        { type: "alert", text: { zh: "記得帶 23 日在新宿取的回程紙車票；富士山站不能取票。", en: "Bring the return paper tickets collected at Shinjuku on 23 Dec; Fujisan Station cannot issue them." } },
        { time: { zh: "約 19:00", en: "About 19:00" }, name: { zh: "新宿晚餐", en: "Dinner in Shinjuku" }, sub: { zh: "當日決定，視乎大家的喜好及輪候時間；不設預約。選擇見下方", en: "Decide on the day based on preferences and queues; no booking. Options below" }, thumb: "shinjuku", icon: "food" },
        { time: { zh: "晚上", en: "Evening" }, name: { zh: "返回日比谷酒店", en: "Back to the hotel in Hibiya" }, sub: { zh: "門到門約 25–35 分鐘", en: "About 25–35 minutes door to door" }, thumb: "blossom" }
      ],
      extras: [
        { place: "suzuya", sub: { zh: "首選；炸豬排茶漬飯，Tabelog 3.46。經東口前往", en: "First choice: tonkatsu chazuke, Tabelog 3.46. Via the East Exit" } },
        { place: "mentsudan", sub: { zh: "最快捷；讚岐烏冬，西口一帶，Tabelog 3.55", en: "Quickest: casual Sanuki udon on the west side, Tabelog 3.55" } },
        { place: "funabashiya", sub: { zh: "天婦羅，20:30 截單，Tabelog 3.49", en: "Tempura, last order 20:30, Tabelog 3.49" } },
        { place: "banban", sub: { zh: "雞肉串燒，只限即場，35 座位，順路往東口及哥斯拉，Tabelog 3.48", en: "Chicken yakitori, walk-in only, 35 seats, on the East Exit → Godzilla route, Tabelog 3.48" } },
        { place: "ucchan", sub: { zh: "思出橫丁的豬內臟串燒，只限即場，25 座位，Tabelog 3.53", en: "Pork offal skewers in Omoide Yokocho, walk-in only, 25 seats, Tabelog 3.53" } },
        { place: "shogunburger", sub: { zh: "在東急歌舞伎町大廈，後備選擇", en: "In Tokyu Kabukicho Tower, a fallback" } },
        { place: "kabukihall", sub: { zh: "東急歌舞伎町大廈 2 樓；看節日裝飾、拍照或喝一杯。附近有 Hotel Gracery 的哥斯拉頭像", en: "Tokyu Kabukicho Tower 2F: festive décor, photos or a drink. The Godzilla Head at Hotel Gracery is nearby" } }
      ] },
    { date: "2026-12-25", who: "all", title: { zh: "聖誕節：拉麵、明治神宮、原宿、表參道及六本木", en: "Christmas Day: ramen, Meiji Jingu, Harajuku, Omotesando and Roppongi" },
      maps: { label: { zh: "Google 地圖清單：表參道及青山（私人清單，須以 John 的 Google 帳戶開啟）", en: "Google Maps list: Omotesando & Aoyama (private list; opens only with John's Google account)" }, url: "https://www.google.com/maps/@35.6649173,139.7080342,17z/data=!4m7!1m3!11m2!2sHUX6ZI4ShGIlWLRBQP-N3w!3e3!11m2!2sHUX6ZI4ShGIlWLRBQP-N3w!3e3?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D" },
      items: [
        { time: { zh: "10:00 準時", en: "10:00 sharp" }, name: { zh: "由酒店出發往千歲船橋", en: "Leave the hotel for Chitose-Funabashi" }, sub: { zh: "最好直接乘的士", en: "Ideally by direct taxi" }, thumb: "maikagura", icon: "taxi" },
        { time: { zh: "11:00", en: "11:00" }, place: "maikagura", sub: { zh: "四人；目標 10:50 到，在店外等候。只收現金", en: "All four; aim to arrive at 10:50 and wait outside. Cash only" }, status: "booked", ramen: "maikagura" },
        { time: { zh: "中午後", en: "After midday" }, place: "meiji", sub: { zh: "約一小時，連往返參道", en: "About an hour, including the approach" } },
        { time: { zh: "下午", en: "Afternoon" }, name: { zh: "竹下通及原宿", en: "Takeshita Street and Harajuku" }, thumb: "omotesando" },
        { time: { zh: "下午", en: "Afternoon" }, place: "omotesando", sub: { zh: "購物：表參道之丘及表參道大道", en: "Shopping: Omotesando Hills and the main avenue" } },
        { time: { zh: "約 15:45", en: "About 15:45" }, name: { zh: "由表參道前往六本木", en: "Omotesando to Roppongi" }, sub: { zh: "目標 16:45 到達櫸木坂", en: "Aim to reach Keyakizaka by 16:45" }, thumb: "roppongihills" },
        { time: { zh: "16:45 起", en: "From 16:45" }, place: "roppongihills", sub: { zh: "日落約 16:33；櫸木坂燈飾 17:00 亮起。之後逛六本木之丘", en: "Sunset around 16:33; the Keyakizaka lights come on at 17:00. Then browse Roppongi Hills" } },
        { time: { zh: "19:10–19:15", en: "19:10–19:15" }, name: { zh: "到達霞關", en: "Arrive in Kasumigaseki" }, thumb: "largent", icon: "taxi" },
        { time: { zh: "19:30", en: "19:30" }, place: "largent", sub: { zh: "四人聖誕晚餐", en: "Christmas dinner for four" }, status: "booked" }
      ],
      extras: [
        { place: "morethan", sub: { zh: "西新宿早餐", en: "Breakfast in Nishi-Shinjuku" } },
        { place: "seeen", sub: { zh: "建築外觀；內部開放視乎展覽", en: "The architecture; going inside depends on the exhibition" } },
        { name: { zh: "CHAVATY", en: "CHAVATY" }, sub: { zh: "奶茶咖啡店", en: "Milk-tea café" }, thumb: "omotesando", icon: "food" },
        { name: { zh: "Higuma Doughnuts", en: "Higuma Doughnuts" }, sub: { zh: "冬甩", en: "Doughnuts" }, thumb: "omotesando", icon: "food" },
        { name: { zh: "Flying Tiger", en: "Flying Tiger" }, sub: { zh: "北歐雜貨", en: "Danish homeware and gifts" }, thumb: "omotesando", icon: "map" },
        { place: "tower", sub: { zh: "在街上看鐵塔外觀", en: "See the tower from the street" } }
      ] },
    { date: "2026-12-26", who: "all", title: { zh: "皇居東御苑、五感拉麵、新宿及晚餐美會（Bia）", en: "Imperial Palace East Gardens, Gokan ramen, Shinjuku and dinner at Bia" },
      items: [
        { time: { zh: "09:30–10:45", en: "09:30–10:45" }, place: "eastgardens", sub: { zh: "由酒店乘的士到大手門", en: "Taxi from the hotel to Ōte-mon" } },
        { time: { zh: "約 11:05", en: "About 11:05" }, place: "marunouchi", sub: { zh: "步行至東京站丸之內側，看紅磚站舍", en: "Walk to the Marunouchi side for the red-brick facade" } },
        { time: { zh: "12:30", en: "12:30" }, name: { zh: "由東京站乘丸之內線往池袋", en: "Marunouchi Line from Tokyo Station to Ikebukuro" }, sub: { zh: "預留由東口步行到店的時間（約 15 分鐘）", en: "Allow time for the walk from the East Exit (about 15 minutes)" }, thumb: "gokan", icon: "map" },
        { time: { zh: "13:50", en: "13:50" }, name: { zh: "四人到達五感門外", en: "All four at Gokan" }, sub: { zh: "東池袋 2-57-2 コスモ東池袋 101", en: "Higashi-Ikebukuro 2-57-2, Cosmo Higashi-Ikebukuro 101" }, thumb: "gokan", icon: "food" },
        { time: { zh: "14:00", en: "14:00" }, place: "gokan", sub: { zh: "四人。只收現金，備千圓紙幣，在售票機買票；每人一碗；避免濃烈香水", en: "All four. Cash only: bring ¥1,000 notes and buy tickets at the machine. One bowl each; avoid strong perfume" }, status: "booked", ramen: "gokan" },
        { time: { zh: "約 15:30–19:45", en: "About 15:30–19:45" }, place: "shinjuku", sub: { zh: "午餐後乘 JR 往新宿；購物及夜間散步，歌舞伎町霓虹或遊戲機可隨興", en: "JR to Shinjuku after lunch; shopping and an evening walk, with Kabukicho neon or an arcade as the mood takes us" } },
        { time: { zh: "約 19:45", en: "About 19:45" }, name: { zh: "由新宿出發往 Bia", en: "Leave Shinjuku for Bia" }, sub: { zh: "乘的士或鐵路；19:45 為出發目標，已預留緩衝", en: "Taxi or train; 19:45 is a departure target with buffer built in" }, thumb: "bia", icon: "taxi" },
        { time: { zh: "20:30", en: "20:30" }, place: "bia", sub: { zh: "四人；乃木坂／西麻布一帶", en: "All four; Nogizaka / Nishi-Azabu area" }, status: "booked" }
      ] },
    { date: "2026-12-27", who: "split", title: { zh: "六本木藝術、購物及晚餐", en: "Roppongi art, shopping and dinner" },
      items: [
        { type: "note", text: { zh: "以下為 John 與 Vanjai 的彈性即日行程；Ben 與 Christine 的回程安排照舊。現在出發，按現場情況取捨。", en: "Flexible same-day plan for John and Vanjai. Ben and Christine's departure plans remain as arranged. Starting now, choose stops based on time." } },
        { time: { zh: "今天 09:30–19:00", en: "Today 09:30–19:00" }, place: "meijiseimeikan", sub: { zh: "免費參觀，最遲 18:30 入場。12 月 28 日星期一全館休館；12 月 29、30 日開館；12 月 31 日至 1 月 3 日休館。丸之內，離六本木較遠，今天時間不足可留待 29 或 30 日。", en: "Free admission, last entry 18:30. Closed all day Mon 28 Dec. Open Dec 29–30, closed Dec 31–Jan 3. In Marunouchi, away from Roppongi. Save it for Dec 29 or 30 if short on time today." } },
        { time: { zh: "今天 10:00–18:00", en: "Today 10:00–18:00" }, place: "nationalartcenter", sub: { zh: "《少女漫畫∞インフィニティ》；最遲 17:30 入場。明日起至 1 月 5 日休館。從乃木坂站 6 號出口直達。", en: "Shojo Manga Infinity. Last entry 17:30. Closed Dec 28–Jan 5. Direct access from Nogizaka Station Exit 6." } },
        { time: { zh: "咖啡約 13:30", en: "Coffee around 13:30" }, place: "coquille", sub: { zh: "國立新美術館一樓。先確認店舖當日營業。", en: "Ground floor of the National Art Center. Check the café's same-day status." } },
        { time: { zh: "約 14:00", en: "Around 14:00" }, place: "irucatoyko", sub: { zh: "入鹿 TOKYO 六本木。星期日 11:00–19:40；14:00 後仍可能排隊。", en: "Iruca TOKYO Roppongi. Sunday hours 11:00–19:40. A queue may remain after 14:00." } },
        { time: { zh: "午餐後 · 商場 11:00–20:00", en: "After lunch · shops 11:00–20:00" }, place: "tokyomidtown", sub: { zh: "東京中城 Galleria 3 樓的伊東屋文具店，另有設計及生活用品店。三得利美術館今天 10:00–18:00、最遲 17:30 入場；按時間即場決定是否加看。", en: "Itoya stationery on Galleria 3F, plus design and lifestyle shops. Suntory Museum is open 10:00–18:00 today, last entry 17:30. Decide on the spot if time allows." }, optional: true },
        { time: { zh: "之後 · 今天 10:00–22:00", en: "Afterwards · today 10:00–22:00" }, place: "morimuseum", sub: { zh: "森美術館《森万里子：燦燦》，最遲 21:30 入場。", en: "Mori Art Museum: Mariko Mori: All That Shines. Last entry 21:30." } },
        { time: { zh: "順路可選 · 書店 09:00–23:00", en: "Optional nearby · bookstore 09:00–23:00" }, place: "roppongitsutaya", sub: { zh: "六本木蔦屋書店，書籍、漫畫、文具及咖啡；2 樓文具區 08:00 起。", en: "Roppongi Tsutaya Books for books, manga, stationery and coffee. 2F stationery opens from 08:00." }, optional: true },
        { time: { zh: "晚餐", en: "Dinner" }, place: "maerge", sub: { zh: "John 與 Vanjai；時間待確認。", en: "John and Vanjai; time to be confirmed." } }
      ] },
    { date: "2026-12-28", who: "jv", title: { zh: "John 與 Vanjai 自由行", en: "John and Vanjai's own day" },
      items: [
        { time: { zh: "全日", en: "All day" }, name: { zh: "自由行", en: "Free day" }, sub: { zh: "拉麵或秋葉原", en: "Ramen or Akihabara" }, thumb: "akiba", icon: "map" }
      ],
      extras: [
        { place: "asako", sub: { zh: "兩位甜品約會（可選）；18 日仍有名額，未預留。另一選擇：27 日 14:15。預付、75 分鐘、須預先點選；避免與拉麵時間相撞", en: "Dessert for two (optional); 11:15 was still free on 18 Dec, not held. Alternative: 27 Dec at 14:15. Prepaid, 75 minutes, order in advance; keep clear of ramen plans" }, status: "tobook" },
        { place: "timburton", sub: { zh: "19:00，兩位；如未在 21 日晚上看。目標 18:45 到豐洲", en: "19:00, two people; if not seen on 21 Dec. Reach Toyosu by 18:45" }, status: "tobook" },
        { place: "shima", sub: { zh: "如營業，27 日 08:00（日本）查看 28 日兩位", en: "If open, check 28 Dec for two at 08:00 Japan time on 27 Dec" } }
      ] },
    { date: "2026-12-29", who: "jv", title: { zh: "John 與 Vanjai：時空拉麵、吉祥寺及晚餐 MAZ", en: "John and Vanjai: Jikū ramen, Kichijoji and dinner at MAZ" },
      items: [
        { time: { zh: "11:30", en: "11:30" }, place: "jiku", sub: { zh: "兩位；優先入場名額 26 日查看。高井戶站步行約 12 分鐘", en: "Two people; check priority-entry passes on 26 Dec. About 12 minutes on foot from Takaido" }, status: "tobook", ramen: "jiku" },
        { time: { zh: "午餐後", en: "After lunch" }, place: "kichijoji", sub: { zh: "吉祥寺及井之頭公園", en: "Kichijoji and Inokashira Park" } },
        { time: { zh: "晚餐", en: "Dinner" }, place: "maz", sub: { zh: "紀尾井町秘魯創意菜；日期待確認", en: "Creative Peruvian in Kioicho; date to be confirmed" }, status: "tobook" }
      ],
      extras: [
        { place: "domecity", sub: { zh: "東京巨蛋城冬季燈飾", en: "Tokyo Dome City winter lights" } },
        { place: "minamilumi", sub: { zh: "新宿南口燈飾", en: "Shinjuku south exit lights" } }
      ] },
    { date: "2026-12-30", who: "jv", title: { zh: "John 與 Vanjai 回程", en: "John and Vanjai fly home" },
      items: [ { type: "note", text: { zh: "回程日，不安排遠行。", en: "Travel day; nothing far." } } ] }
  ],

  periods: [
    { from: "2026-12-20", to: "2026-12-26", title: { zh: "四人同行", en: "All four of us" }, hint: { zh: "Ben、Christine、John、Vanjai", en: "Ben, Christine, John, Vanjai" } },
    { from: "2026-12-27", to: "2026-12-30", title: { zh: "John 與 Vanjai", en: "John and Vanjai" }, hint: { zh: "Ben 與 Christine 27 日返回香港", en: "Ben and Christine fly home on the 27th" } }
  ],

  ideas: [],

  hotels: [
    {
      place: "besshosasa", status: "booked",
      area: { zh: "富士吉田 · 富士山附近", en: "Fujiyoshida · near Mt Fuji" },
      facts: [
    { zh: "12 月 23 日入住一晚，24 日早上退房", en: "One night: check in 23 Dec, check out the morning of the 24th" }
      ],
      note: { zh: "下午、晚上及翌日早上都留在旅館泡溫泉、欣賞富士山。", en: "The afternoon, evening and next morning are for the ryokan, the baths and the Fuji view." }
    },
    {
      place: "blossom", status: "booked",
      area: { zh: "東京・新橋／日比谷", en: "Tokyo · Shinbashi / Hibiya" },
      facts: [
        { zh: "JR 新橋站日比谷口步行約 5 分鐘；內幸町站約 2 分鐘", en: "About 5 min from JR Shinbashi Hibiya Exit; 2 min from Uchisaiwaicho" },
        { zh: "入住 15:00；退房 11:00", en: "Check-in 15:00; check-out 11:00" },
        { zh: "20–22 日晚及 24–26 日晚兩間房；23 日晚入住富士山旅館；27–29 日晚 John 與 Vanjai 一間房", en: "Two rooms for the nights of 20–22 and 24–26 Dec; the ryokan near Fuji on 23 Dec; one room for John and Vanjai on 27–29 Dec" }
      ],
      note: { zh: "雙床房，兩張床固定，不能併合。前往富士山期間的行李寄存安排有待酒店確認。", en: "Twin rooms; the beds are fixed and cannot be pushed together. Luggage storage during the Fuji trip is still to be confirmed with the hotel." }
    }
  ],

  food: [
    {
      title: { zh: "四人晚餐", en: "Dinners for all four" },
      intro: { zh: "四人同行期間的晚餐。", en: "Dinners while all four of us are together." },
      items: [
        { place: "ushigoro", kind: { zh: "燒肉 · 銀座 · 20 日", en: "Yakiniku · Ginza · 20 Dec" }, price: { zh: "Q 套餐 ¥22,500／位，已預付", en: "Q course ¥22,500 pp, prepaid" }, status: "booked", note: { zh: "20 日 18:30，四人。已訂位。", en: "18:30 on 20 Dec, four people. Booked." } },
        { place: "kitafuku", kind: { zh: "螃蟹料理 · 銀座 · 22 日", en: "Crab · Ginza · 22 Dec" }, price: { zh: "活松葉蟹套餐 ¥55,000／位，另加 10% 服務費；在店內付款，或按當日蟹價調整", en: "Live Matsuba crab course ¥55,000 pp plus 10% service; paid at the restaurant, may rise with the day's crab price" }, status: "booked", note: { zh: "22 日 20:30，四人。已訂位。", en: "20:30 on 22 Dec, four people. Booked." } },
        { place: "largent", kind: { zh: "法國菜 · 霞關 · 25 日", en: "French · Kasumigaseki · 25 Dec" }, price: { zh: "聖誕套餐每位 ¥28,600", en: "Christmas course ¥28,600 pp" }, status: "booked", note: { zh: "25 日 19:30，四人，已訂位；聖誕套餐。", en: "19:30 on 25 Dec, four people; booked. Christmas menu." } },
        { place: "bia", kind: { zh: "泰日創意料理 · 西麻布 · 26 日", en: "Creative Thai-Japanese · Nishi-Azabu · 26 Dec" }, status: "booked", note: { zh: "26 日 20:30，四人，已訂位；主廚品嚐套餐，包廂座位。價錢及付款方式尚待確認。", en: "20:30 on 26 Dec, four people; reserved. Chef's tasting course in a private room. Price and payment are still to be confirmed." } }
      ]
    },
    {
      title: { zh: "John 與 Vanjai 兩人晚餐", en: "John and Vanjai's dinners" },
      intro: { zh: "12 月 27 日 mærge，29 日 MAZ。", en: "mærge on 27 Dec, MAZ on 29 Dec." },
      items: [
        { place: "maz", kind: { zh: "秘魯創意菜 · 紀尾井町", en: "Creative Peruvian · Kioicho" }, price: { zh: "每位 ¥33,000（含稅）+ 10% 服務費", en: "¥33,000 pp incl. tax + 10% service" }, status: "first", note: { zh: "29 日兩位。", en: "Two people, on 29 Dec." } },
        { place: "maerge", kind: { zh: "現代法國菜 · 南青山", en: "Modern French · Minami-Aoyama" }, note: { zh: "27 日兩位，時間待確認；衣著須半正式。", en: "Two people on 27 Dec; time to be confirmed. Smart dress." } }
      ]
    },
    {
      title: { zh: "Ben 與 Christine 兩人晚餐", en: "Ben and Christine's dinner" },
      intro: { zh: "21 日傍晚，John 與 Vanjai 在澀谷及丸之內。", en: "The evening of 21 Dec, while John and Vanjai are in Shibuya and Marunouchi." },
      items: [
        { place: "sushiyu", kind: { zh: "壽司 · 銀座 · 21 日", en: "Sushi · Ginza · 21 Dec" }, status: "booked", note: { zh: "21 日 17:30，兩位。每節約兩小時，預計 17:30–19:30；套餐及價錢尚未有資料。", en: "17:30 on 21 Dec, two people. Sittings run about two hours, so roughly 17:30–19:30; course and price are not yet known." } }
      ]
    },
    {
      title: { zh: "Christine 想吃的", en: "Christine's picks" },
      empty: { zh: "Christine 有想品嚐的餐廳嗎？請告訴我們，我們會安排在行程中。", en: "Anywhere Christine would like to eat? Let us know and we'll fit it in." }
    },
    {
      title: { zh: "晚飯後喝一杯（Ben 與 Christine）", en: "A drink after dinner (Ben and Christine)" },
      intro: { zh: "可選的兩人晚間活動。", en: "Optional evenings for two." },
      items: [
        { place: "mementomori", kind: { zh: "可可及植物雞尾酒 · 虎之門之丘", en: "Cacao and botanical cocktails · Toranomon Hills" }, note: { zh: "平日營業至 23:00", en: "Weekdays to 23:00" } },
        { place: "sotoroku", kind: { zh: "葡萄酒、清酒、威士忌 · 酒店內", en: "Wine, sake, whisky · in the hotel" }, note: { zh: "最方便，就在酒店內；23:00 關門（22:30 最後入場）", en: "The easiest, right in the hotel; closes 23:00 (last entry 22:30)" } },
        { place: "imperialbar", kind: { zh: "經典雞尾酒 · 帝國酒店", en: "Classic cocktails · Imperial Hotel" }, note: { zh: "營業至午夜；晚上不設預約，即場候位", en: "Open to midnight; evening is walk-in only" } },
        { place: "peterbar", kind: { zh: "夜景、雞尾酒及葡萄酒 · 半島酒店", en: "Views, cocktails and wine · The Peninsula" }, note: { zh: "21 日壽司後或其他晚上；不設預約、不收服務費", en: "After sushi on the 21st or another evening; no reservations or cover charge" } },
        { place: "mixologysalon", kind: { zh: "日本茶雞尾酒 · GINZA SIX", en: "Japanese tea cocktails · GINZA SIX" }, note: { zh: "在銀座的晚上；只有 8 席，宜預早查兩人空位", en: "An evening in Ginza; only 8 seats, check a two-person slot early" } }
      ]
    },
    {
      title: { zh: "早餐・咖啡・午餐", en: "Breakfast · coffee · lunch" },
      intro: { zh: "毋須訂位，路過即可光顧。", en: "Walk-in places, no booking needed." },
      sub: [
        {
          title: { zh: "銀座・日比谷", en: "Ginza · Hibiya" },
          items: [
            { place: "fransuya", kind: { zh: "早餐 · 早上 8 時開門", en: "Breakfast · opens 8:00" } },
            { place: "petitmec", kind: { zh: "麵包早餐 · 早上 8 時開門", en: "Bakery breakfast · opens 8:00" } },
            { place: "coffeerin", kind: { zh: "咖啡 · 10 時開門", en: "Coffee · opens 10:00" } },
            { place: "hanayama", kind: { zh: "烏冬午餐 · 11 時開門", en: "Udon lunch · opens 11:00" }, note: { zh: "不接受訂位，購票後排隊。", en: "No bookings; ticket machine queue." } },
            { place: "nanakura", kind: { zh: "平日午餐 · 新橋", en: "Weekday lunch · Shimbashi" } }
          ]
        },
        {
          title: { zh: "東京站", en: "Tokyo Station" },
          items: [
            { place: "viron", kind: { zh: "麵包店 · 9 時開門", en: "Bakery · opens 9:00" } },
            { place: "burdigala", kind: { zh: "麵包咖啡 · 站內 · 7 時開門", en: "Bakery café · inside the station · opens 7:00" } }
          ]
        },
        {
          title: { zh: "麻布台", en: "Azabudai" },
          items: [
            { place: "landemaine", kind: { zh: "麵包早餐 · 8 時開門", en: "Bakery breakfast · opens 8:00" } }
          ]
        },
        {
          title: { zh: "池袋", en: "Ikebukuro" },
          items: [
            { place: "anpuku", kind: { zh: "暫無前往池袋的行程", en: "No Ikebukuro day planned yet" } }
          ]
        }
      ]
    }
  ],

  facts: [
    { title: { zh: "聖誕活動日期", en: "Christmas event dates" }, text: { zh: "大部分聖誕市集及聖誕樹於 12 月 25 日結束；丸之內、日比谷、新宿、惠比壽等冬季燈飾則延續至 2 月。每日頁面另有「聖誕燈飾及市集」一欄。", en: "Most Christmas markets and trees finish on 25 Dec; winter lights in Marunouchi, Hibiya, Shinjuku, Ebisu and elsewhere stay on until February. Each day page has its own Christmas lights and markets section." } },
    { title: { zh: "購物地區", en: "Where to shop" }, text: { zh: "表參道・青山是主要的共同購物區，名店、百貨及設計店較集中，氣氛成熟。澀谷安排在 21 日，有 Tower Records、Loft、MEGA 唐吉訶德及 PARCO。新宿的購物及夜間散步安排在 26 日下午；24 日由富士返回後亦可順道逛新宿。喜歡古著及二手店的話，可去下北澤。", en: "Omotesando–Aoyama is the main shared shopping area, with flagships, department stores and design shops in a grown-up setting. Shibuya has the 21st, with Tower Records, Loft, MEGA Don Quijote and PARCO. Shinjuku has an afternoon and evening of shopping and walking on the 26th, and also fits in after the Fuji return on the 24th. Shimokitazawa is the place for vintage and second-hand shops." } },
    { title: { zh: "每天兩個區", en: "Two areas a day" }, text: { zh: "每天約遊覽兩個區，中間用餐和乘車，不會太累。", en: "About two areas a day, with a meal and travel between, keeps the pace comfortable." } },
    { title: { zh: "時間為估計", en: "Times are estimates" }, text: { zh: "所列時間均為約數；註明「門到門」的已包括轉車及步行。", en: "All times are approximate; anything marked door to door includes transfers and walking." } }
  ]
};
