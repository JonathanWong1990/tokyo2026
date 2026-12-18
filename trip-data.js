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
  version: 48,
  updated: "2026-12-18",
  status: { zh: "計劃中 · 東京酒店及富士住宿已訂", en: "Still planning · Tokyo hotel and Fuji stay booked" },
  base: "blossom",
  start: "2026-12-20",
  end: "2026-12-30",
  datesConfirmed: false,
  people: { zh: "Ben、Christine、John、Vanjai", en: "Ben, Christine, John, Vanjai" },

  places: {
    // A · Old Tokyo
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
    peterbar:  { zh: "Peter: The Bar", en: "Peter: The Bar", ja: "Peter: The Bar ザ・ペニンシュラ東京", q: "Peter The Bar Peninsula Tokyo", url: "https://www.peninsula.com/en/tokyo/hotel-fine-dining/peter-the-bar" },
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
    vironShibuya:{ zh: "VIRON 澀谷店", en: "VIRON Shibuya", ja: "VIRON 渋谷店", q: "VIRON 渋谷店" },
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
    yamanaka:  { zh: "山中湖", en: "Lake Yamanaka", ja: "山中湖", q: "Lake Yamanaka Hirano lakeside" },
    togawa:    { zh: "吉田うどん とがわ", en: "Yoshida Udon Togawa", ja: "吉田うどん とがわ（Q-STA B1）", q: "吉田うどん とがわ Q-STA", url: "https://q-sta.jp/shop/b101.html" },
    onda:      { zh: "Pizzeria Onda", en: "Pizzeria Onda", ja: "ピッツェリア オンダ", q: "Pizzeria Onda Kawaguchiko", url: "https://tabelog.com/yamanashi/A1903/A190303/19011964/" },
    sanrokuen: { zh: "山麓園", en: "Sanrokuen", ja: "山麓園", q: "山麓園 河口湖", url: "https://kawaguchiko-sanrokuen.com/" },
    hanaterasu:{ zh: "富士大石 Hana Terrace", en: "Fuji Oishi Hana Terrace", ja: "富士大石ハナテラス", q: "富士大石ハナテラス", url: "https://www.fujioishihanaterasu.com/about/" },
    lawsonkawaguchiko:{ zh: "Lawson 河口湖站前店", en: "Lawson Kawaguchiko Station", ja: "ローソン河口湖駅前店", q: "ローソン河口湖駅前店" },
    fujisanstation:{ zh: "富士山站", en: "Fujisan Station", ja: "富士山駅", q: "Fujisan Station Fujiyoshida" },
    oishi:     { zh: "河口湖大石公園", en: "Oishi Park, Lake Kawaguchi", ja: "河口湖 大石公園", q: "Oishi Park Fujikawaguchiko" },
    bia:       { zh: "美會（Bia）", en: "Bia", ja: "美会", q: "美会 Bia 西麻布", url: "https://tabelog.com/tokyo/A1307/A130701/13270211/" },
    honcho:    { zh: "富士吉田本町通", en: "Honcho Street, Fujiyoshida", ja: "本町通り 富士吉田", q: "Honcho Street Fujiyoshida" },
    chureito:  { zh: "新倉山淺間公園・忠靈塔", en: "Chureito Pagoda, Arakurayama Sengen Park", ja: "新倉山浅間公園 忠霊塔", q: "Chureito Pagoda" },
    kawaguchiko:{ zh: "河口湖", en: "Lake Kawaguchi", ja: "河口湖", q: "Lake Kawaguchi" },
    fujicharter:{ zh: "富士五湖包車的士", en: "Fuji Five Lakes charter taxi", ja: "富士急山梨ハイヤー", q: "Fuji Q Yamanashi Hire private taxi", url: "https://www.fujiq-taxi.jp/en/plan/info.php?no=29" },
    senkyaku:  { zh: "豐洲千客萬來", en: "Toyosu Senkyaku Banrai", ja: "豊洲 千客万来", q: "Toyosu Senkyaku Banrai", url: "https://www.toyosu-senkyakubanrai.jp/" },
    uogashi:   { zh: "築地魚河岸", en: "Tsukiji Uogashi", ja: "築地魚河岸", q: "Tsukiji Uogashi" },
    artaquarium:{ zh: "Art Aquarium 金魚美術館 GINZA", en: "Art Aquarium Museum GINZA", ja: "銀座三越 アートアクアリウム美術館", q: "Art Aquarium Museum GINZA", url: "https://artaquarium.jp/" },
    dawn:      { zh: "機械人咖啡店 DAWN（日本橋）", en: "Avatar Robot Café DAWN (Nihonbashi)", q: "Avatar Robot Cafe DAWN Nihonbashi", url: "https://dawn2021.orylab.com/en/" },

    // Hotels
    besshosasa:{ zh: "富士山溫泉 別墅然然", en: "Bessho Sasa Hotel", ja: "富士山温泉 別墅然然", addr: "山梨県富士吉田市上吉田東9-1-18", q: "Bessho Sasa Fujiyoshida", url: "https://bessho-sasa.com/" },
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
        { time: { zh: "晚餐後", en: "After dinner" }, place: "hibiya", sub: { zh: "目標趕上 21:30 的燈光表演（非預約）；停留約 20–30 分鐘", en: "Aiming for the 21:30 light show (not reserved); about 20–30 minutes" } },
        { time: { zh: "約 21:45–22:00 起", en: "From about 21:45–22:00" }, place: "imperialbar", sub: { zh: "四人同行；可選，即場候位，視乎座位。設無酒精飲品", en: "All four together; optional walk-in, subject to seats. Soft drinks available" }, optional: true }
      ] },
    { date: "2026-12-21", who: "all", title: { zh: "澀谷：SHIBUYA SKY 及購物", en: "Shibuya: SHIBUYA SKY and shopping" },
      items: [
        { time: { zh: "上午", en: "Morning" }, name: { zh: "早午餐", en: "An early lunch" }, sub: { zh: "酒店附近或澀谷，地點隨意", en: "Near the hotel or in Shibuya, wherever suits" }, thumb: "blossom", icon: "food" },
        { time: { zh: "13:05 前", en: "By 13:05" }, name: { zh: "到達澀谷 Scramble Square 14 樓", en: "Reach Shibuya Scramble Square 14F" }, sub: { zh: "SHIBUYA SKY 入口；四人均須帶登記的護照", en: "The SHIBUYA SKY entrance; all four bring the passport registered with the booking" }, thumb: "shibuyaSky" },
        { time: { zh: "13:20–13:39 入場", en: "Entry 13:20–13:39" }, place: "shibuyaSky", sub: { zh: "四人；職員會核對護照及憑證 QR 碼", en: "All four; staff check passports and the voucher QR code" }, status: "booked", show: { zh: "SHIBUYA SKY 憑證 PDF 上的 QR 碼，以及四人的護照", en: "The QR code on the SHIBUYA SKY voucher PDF, plus all four passports" } },
        { time: { zh: "SKY 之後", en: "After SKY" }, place: "vironShibuya", sub: { zh: "甜品二選一：宇田川町的法式酥餅外帶，Tabelog 3.85。即場購買，人龍長便略過", en: "Dessert, one of two: French pastries to take away near Udagawacho, Tabelog 3.85. Walk in; skip long lines" }, optional: true },
        { time: { zh: "SKY 之後", en: "After SKY" }, place: "nishimura", sub: { zh: "或：2 樓水果芭菲，Tabelog 3.69。即場入座，人龍長便略過", en: "Or: fruit parfaits on 2F, Tabelog 3.69. Walk in; skip long lines" }, optional: true },
        { time: { zh: "下午", en: "Afternoon" }, place: "shibuya", sub: { zh: "自由逛街：宮下公園北的 Kith、澀谷 Hikarie", en: "Free shopping: Kith at Miyashita Park North, Shibuya Hikarie" } },
        { time: { zh: "時間許可", en: "If time allows" }, name: { zh: "TOWER VINYL SHIBUYA", en: "TOWER VINYL SHIBUYA" }, sub: { zh: "Ben 看黑膠唱片", en: "Vinyl for Ben" }, thumb: "shibuya", optional: true },
        { type: "branches", mode: "split", head: { zh: "傍晚分頭活動", en: "Separate evenings" }, options: [
          { label: { zh: "Ben 與 Christine", en: "Ben and Christine" }, items: [
            { time: { zh: "約 16:15", en: "About 16:15" }, name: { zh: "由澀谷前往銀座", en: "Shibuya to Ginza" }, sub: { zh: "預留約 45–60 分鐘（估計）", en: "Allow about 45–60 minutes (estimate)" }, thumb: "ginza" },
            { time: { zh: "17:30–19:30", en: "17:30–19:30" }, place: "sushiyu", sub: { zh: "兩位", en: "Two people" }, status: "booked" },
            { time: { zh: "晚上", en: "Evening" }, name: { zh: "自由活動", en: "Free evening" }, thumb: "ginza" }
          ] },
          { label: { zh: "John 與 Vanjai", en: "John and Vanjai" }, items: [
            { time: { zh: "傍晚", en: "Late afternoon" }, name: { zh: "澀谷 Hikarie 及 Puppet Sunsun（ShinQs 2 樓）", en: "Shibuya Hikarie and Puppet Sunsun (ShinQs 2F)" }, sub: { zh: "Puppet Sunsun 當日入場安排待確認", en: "Puppet Sunsun entry arrangements for the day still to be checked" }, thumb: "shibuya" },
            { time: { zh: "晚上", en: "Evening" }, name: { zh: "自由安排", en: "A free evening" }, sub: { zh: "可在今晚看 Tim Burton 展覽（見 28 日）", en: "Tim Burton's Labyrinth could be tonight instead (see 28 Dec)" }, thumb: "shibuya", icon: "food" }
          ] }
        ] }
      ] },
    { date: "2026-12-22", who: "all", title: { zh: "淺草寺、本田拉麵、合羽橋、teamLab 濱離宮及北福", en: "Senso-ji, Honda ramen, Kappabashi, teamLab Hama-rikyu and Kitafuku" },
      items: [
        { time: { zh: "10:00", en: "10:00" }, name: { zh: "由酒店出發", en: "Leave the hotel" }, sub: { zh: "最早 10:00 出發", en: "10:00 at the earliest" }, thumb: "blossom", icon: "taxi" },
        { time: { zh: "10:40–11:40", en: "10:40–11:40" }, place: "sensoji", sub: { zh: "雷門、仲見世通及淺草寺", en: "Kaminarimon, Nakamise and the temple" } },
        { time: { zh: "11:00 起", en: "From 11:00" }, place: "suzukien", sub: { zh: "七種濃度的抹茶雪糕；只在人龍短時才去，必須準時到本田", en: "Matcha ice cream in seven strengths; only if the line is short, as Honda at 12:30 comes first" }, optional: true },
        { time: { zh: "11:45", en: "11:45" }, name: { zh: "乘的士往秋葉原", en: "Taxi to Akihabara" }, sub: { zh: "目標 12:15 到達", en: "Aim to arrive by 12:15" }, thumb: "honda", icon: "taxi" },
        { time: { zh: "12:30", en: "12:30" }, place: "honda", sub: { zh: "四人；已付優先入場費。到達後直接向職員報到，入座仍可能要等候", en: "All four; priority fee paid. Go straight to the staff on arrival; there may still be a short wait" }, status: "booked", ramen: "honda" },
        { time: { zh: "13:30–14:15", en: "13:30–14:15" }, name: { zh: "淺草橋手作店", en: "Asakusabashi craft shops" }, sub: { zh: "貴和製作所本店一帶；午餐延誤便略過", en: "Around Kiwa Seisakujo's main store; skip if lunch runs late" }, thumb: "kuroki", icon: "map", optional: true },
        { time: { zh: "14:15", en: "14:15" }, name: { zh: "乘的士往合羽橋", en: "Taxi to Kappabashi" }, thumb: "kappabashi", icon: "taxi" },
        { time: { zh: "14:40–16:30", en: "14:40–16:30" }, place: "kappabashi", sub: { zh: "廚具及食物模型；元祖食品サンプル屋在附近", en: "Kitchenware and replica food; Ganso Shokuhin Sample-ya is nearby" } },
        { time: { zh: "時間充裕才去", en: "Only if well ahead" }, place: "ginza", sub: { zh: "銀座購物", en: "Ginza shopping" }, optional: true },
        { time: { zh: "18:00–18:30 入場", en: "Entry 18:00–18:30" }, place: "hamarikyuTl", sub: { zh: "由合羽橋直接前往大手門入口；四人一同入場", en: "Straight from Kappabashi to Otemon Gate; all four enter together" }, status: "booked", show: { zh: "17:30 起，用 Vanjai 的手機開 teamLab 確認電郵，按門票連結，再按「チケット表示」。先給職員看畫面，再按圓圈兩次", en: "From 17:30, open the teamLab confirmation email on Vanjai's phone, tap the ticket link, then チケット表示 (show ticket). Show staff the screen first, then tap the circle twice" } },
        { time: { zh: "20:30", en: "20:30" }, place: "kitafuku", sub: { zh: "四人", en: "Four people" }, status: "booked" }
      ] },
    { date: "2026-12-23", who: "all", stay: "besshosasa", title: { zh: "前往富士吉田，入住溫泉旅館", en: "To Fujiyoshida for a night at the ryokan" },
      items: [
        { type: "alert", text: { zh: "10:30 開車前，在新宿把去程（23 日）及回程（24 日）兩套車票都取好。富士山站不能取票。", en: "Before the 10:30 train, collect BOTH sets at Shinjuku: the 23 Dec outbound and the 24 Dec return. Fujisan Station cannot issue tickets." } },
        { time: { zh: "08:45–09:30", en: "08:45–09:30" }, place: "sawamura", sub: { zh: "早餐；09:30 最後點餐，排隊便外帶", en: "Breakfast; last orders 09:30, take away if there's a queue" } },
        { time: { zh: "10:30 前", en: "Before 10:30" }, name: { zh: "在新宿取兩套車票", en: "Collect both sets of tickets at Shinjuku" }, sub: { zh: "每個方向掃描一個團體 QR 碼，每人印出兩張，即每個方向共八張；24 日那一套放在一起保管", en: "Scan one group QR code per direction; each prints two tickets per person, eight per direction. Keep the 24 Dec set together" }, thumb: "shinjuku", show: { zh: "兩份取票 PDF 第 2 頁的 QR 碼：去程富士回遊 15 號及回程富士回遊 44 號", en: "The QR codes on page 2 of both pickup PDFs: Fuji Excursion 15 out and Fuji Excursion 44 back" } },
        { time: { zh: "10:30–12:17", en: "10:30–12:17" }, name: { zh: "富士回遊 15 號：新宿 → 富士山站", en: "Fuji Excursion 15: Shinjuku → Fujisan Station" }, sub: { zh: "已訂位；10 號月台", en: "Booked; platform 10" }, status: "booked", thumb: "fujisanstation" },
        { time: { zh: "12:17", en: "12:17" }, place: "fujisanstation", sub: { zh: "抵達", en: "Arrive" } },
        { type: "branches", mode: "or", head: { zh: "午餐（二選一，不設預約）", en: "Lunch (one of two, no booking)" }, options: [
          { label: { zh: "首選：富士山站內", en: "Default: inside Fujisan Station" }, items: [
            { time: { zh: "約 12:30", en: "About 12:30" }, place: "togawa", sub: { zh: "Q-STA 地庫一樓的吉田烏冬", en: "Yoshida udon in Q-STA, basement 1" } }
          ] },
          { label: { zh: "另一選擇：河口湖一帶", en: "Alternative: near Kawaguchiko" }, items: [
            { time: { zh: "約 12:30", en: "About 12:30" }, place: "onda", sub: { zh: "薄餅；須額外乘的士來回", en: "Pizza; needs extra taxi rides" } }
          ] }
        ] },
        { time: { zh: "午餐後", en: "After lunch" }, name: { zh: "前往本町", en: "To Honcho" }, sub: { zh: "乘的士到本町二丁目，或 13:24 往大月方向的普通列車到下吉田（13:30）", en: "Taxi to Honcho 2-chome, or the 13:24 local towards Otsuki to Shimoyoshida (13:30)" }, thumb: "honcho", icon: "taxi" },
        { time: { zh: "約 13:40–14:10", en: "About 13:40–14:10" }, place: "honcho", sub: { zh: "短暫拍照，約 20–30 分鐘", en: "A short photo stop, 20–30 minutes" } },
        { time: { zh: "約 14:20–15:50", en: "About 14:20–15:50" }, place: "chureito", sub: { zh: "由本町步行前往；398 級樓梯", en: "Walk from Honcho; 398 steps" } },
        { time: { zh: "15:54–16:03", en: "15:54–16:03" }, name: { zh: "普通列車返回富士山站", en: "Local train back to Fujisan Station" }, sub: { zh: "取回寄存的行李", en: "Collect any stored bags" }, thumb: "fujisanstation", icon: "map" },
        { time: { zh: "約 16:00–16:30", en: "About 16:00–16:30" }, place: "besshosasa", sub: { zh: "入住、溫泉及旅館晚餐", en: "Check in, hot spring and ryokan dinner" }, status: "booked" },
        { type: "note", text: { zh: "23 日不包車。帶輕便行李。到富士山站後致電旅館（0555-22-3168，13:00–18:00）安排免費接送，在紅色鳥居旁等候；如沒有行李寄存在車站，可直接乘的士往旅館。", en: "No charter on 23 Dec; travel light. At Fujisan Station, phone the ryokan (0555-22-3168, 13:00–18:00) for the free shuttle and wait by the red torii. With no bags at the station, a taxi straight to the ryokan also works." } }
      ] },
    { date: "2026-12-24", who: "all", title: { zh: "包車遊山中湖、忍野八海及大石公園，之後返回東京", en: "Lake Yamanaka, Oshino and Oishi Park by car, then back to Tokyo" },
      items: [
        { type: "alert", text: { zh: "已訂包車：10:30–16:00，七人車一輛，¥44,000（含稅），上車後付現金或信用卡。已向富士急要求延長至 09:30–16:15 並按以下路線行駛，對方未確認前以 10:30 上車為準。以下時間為目標；午餐未訂。", en: "Booked charter: 10:30–16:00, one minivan, ¥44,000 incl. tax, paid to the driver after boarding (cash or card). We've asked to change to 09:30–16:15 on the route below; until Fujikyu agrees, pickup stays at 10:30. Timings below are targets; lunch is not booked." } },
        { time: { zh: "退房前", en: "Before check-out" }, place: "besshosasa", sub: { zh: "早餐及退房；帶備回程紙車票", en: "Breakfast and check-out; bring the return paper tickets" } },
        { time: { zh: "09:30（建議）", en: "09:30 (requested)" }, place: "fujicharter", sub: { zh: "在旅館上車；已訂時間為 10:30", en: "Pickup at the ryokan; the booked time is 10:30" }, status: "pending" },
        { time: { zh: "10:00–10:35", en: "10:00–10:35" }, place: "yamanaka", sub: { zh: "長池親水公園；風平浪靜時可拍富士倒影，陰天便縮短", en: "Nagaike Shinsui Park: Fuji reflection photos if calm; shorten if cloudy" } },
        { time: { zh: "10:50–12:00", en: "10:50–12:00" }, place: "oshino", sub: { zh: "主要水池、村內散步及小攤", en: "The main ponds, a village stroll and the stalls" } },
        { time: { zh: "12:35–12:50", en: "12:35–12:50" }, place: "lawsonkawaguchiko", sub: { zh: "買飲品小食；只在准許的地方拍照。遲了、人多或無處安全停車便第一個略過", en: "Drinks and snacks; photos only where allowed. First to skip if late, crowded or there's no safe parking" }, optional: true },
        { time: { zh: "13:00–14:30", en: "13:00–14:30" }, place: "sanrokuen", sub: { zh: "炭火串燒及餺飥；已請富士急協助預約四位，未確認。後備：ほうとう不動 河口湖本店或小作 河口湖店", en: "Charcoal skewers and hōtō; Fujikyu has been asked to book four seats, not yet confirmed. Fallback: Hōtō Fudō main branch or Kosaku Kawaguchiko" }, status: "pending" },
        { time: { zh: "14:50–15:10", en: "14:50–15:10" }, place: "oishi", sub: { zh: "河口湖畔拍照", en: "Lakeside photos" } },
        { time: { zh: "15:10–15:35", en: "15:10–15:35" }, place: "hanaterasu", sub: { zh: "就在隔鄰：本地甜點、手工藝品及手信；塞車便縮短", en: "Next door: local sweets, crafts and gifts. Shorten if traffic is heavy" } },
        { time: { zh: "16:15 前", en: "By 16:15" }, place: "fujisanstation", sub: { zh: "保留上車緩衝時間；不要去河口湖站", en: "Keep a buffer for the train; not Kawaguchiko Station" } },
        { time: { zh: "16:56–18:48", en: "16:56–18:48" }, name: { zh: "富士回遊 44 號：富士山站 → 新宿", en: "Fuji Excursion 44: Fujisan Station → Shinjuku" }, sub: { zh: "已訂位", en: "Booked" }, status: "booked", thumb: "fujisanstation", show: { zh: "23 日在新宿取的回程紙車票", en: "The return paper tickets collected at Shinjuku on 23 Dec" } },
        { type: "alert", text: { zh: "記得帶 23 日在新宿取的回程紙車票；富士山站不能取票。", en: "Bring the return paper tickets collected at Shinjuku on 23 Dec; Fujisan Station cannot issue them." } },
        { type: "note", text: { zh: "晚餐當日決定，視乎大家的喜好及輪候時間。以下各店均為選擇，不設預約；聖誕前夕輪候時間未知。", en: "Decide dinner on the day based on preferences and queues. The places below are alternatives with no booking; Christmas Eve waits are unknown." } },
        { time: { zh: "約 19:10 起", en: "From about 19:10" }, place: "suzuya", sub: { zh: "首選；炸豬排茶漬飯，Tabelog 3.46。經東口前往", en: "First choice: tonkatsu chazuke, Tabelog 3.46. Via the East Exit" } },
        { place: "mentsudan", sub: { zh: "最快捷；讚岐烏冬，西口一帶，Tabelog 3.55", en: "Quickest: casual Sanuki udon on the west side, Tabelog 3.55" } },
        { place: "funabashiya", sub: { zh: "天婦羅，20:30 截單，Tabelog 3.49", en: "Tempura, last order 20:30, Tabelog 3.49" } },
        { place: "banban", sub: { zh: "雞肉串燒，只限即場，35 座位，順路往東口及哥斯拉，Tabelog 3.48", en: "Chicken yakitori, walk-in only, 35 seats, on the East Exit → Godzilla route, Tabelog 3.48" } },
        { place: "ucchan", sub: { zh: "思出橫丁的豬內臟串燒，只限即場，25 座位，Tabelog 3.53", en: "Pork offal skewers in Omoide Yokocho, walk-in only, 25 seats, Tabelog 3.53" } },
        { place: "shogunburger", sub: { zh: "在東急歌舞伎町大廈，後備選擇", en: "In Tokyu Kabukicho Tower, a fallback" } },
        { time: { zh: "晚餐後", en: "After dinner" }, place: "kabukihall", sub: { zh: "東急歌舞伎町大廈 2 樓；看節日裝飾、拍照或喝一杯。附近有 Hotel Gracery 的哥斯拉頭像", en: "Tokyu Kabukicho Tower 2F: festive décor, photos or a drink. The Godzilla Head at Hotel Gracery is nearby" }, optional: true },
        { time: { zh: "晚上", en: "Evening" }, name: { zh: "返回日比谷酒店", en: "Back to the hotel in Hibiya" }, sub: { zh: "門到門約 25–35 分鐘", en: "About 25–35 minutes door to door" }, thumb: "blossom" }
      ] },
    { date: "2026-12-25", who: "all", title: { zh: "聖誕節：拉麵、明治神宮、原宿、表參道及六本木", en: "Christmas Day: ramen, Meiji Jingu, Harajuku, Omotesando and Roppongi" },
      maps: { label: { zh: "Google 地圖清單：表參道及青山（私人清單，須以 John 的 Google 帳戶開啟）", en: "Google Maps list: Omotesando & Aoyama (private list; opens only with John's Google account)" }, url: "https://www.google.com/maps/@35.6649173,139.7080342,17z/data=!4m7!1m3!11m2!2sHUX6ZI4ShGIlWLRBQP-N3w!3e3!11m2!2sHUX6ZI4ShGIlWLRBQP-N3w!3e3?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D" },
      items: [
        { time: { zh: "08:00 起", en: "From 08:00" }, place: "morethan", sub: { zh: "西新宿早餐", en: "Breakfast in Nishi-Shinjuku" }, optional: true },
        { time: { zh: "10:00 準時", en: "10:00 sharp" }, name: { zh: "由酒店出發往千歲船橋", en: "Leave the hotel for Chitose-Funabashi" }, sub: { zh: "最好直接乘的士", en: "Ideally by direct taxi" }, thumb: "maikagura", icon: "taxi" },
        { time: { zh: "11:00", en: "11:00" }, place: "maikagura", sub: { zh: "四人；目標 10:50 到，在店外等候。只收現金", en: "All four; aim to arrive at 10:50 and wait outside. Cash only" }, status: "booked", ramen: "maikagura" },
        { time: { zh: "中午後", en: "After midday" }, place: "meiji", sub: { zh: "約一小時，連往返參道", en: "About an hour, including the approach" } },
        { time: { zh: "下午", en: "Afternoon" }, name: { zh: "竹下通及原宿", en: "Takeshita Street and Harajuku" }, thumb: "omotesando" },
        { time: { zh: "下午", en: "Afternoon" }, place: "omotesando", sub: { zh: "逛街；可到 CHAVATY、Higuma Doughnuts 或 Flying Tiger", en: "Shopping; options include CHAVATY, Higuma Doughnuts and Flying Tiger" } },
        { time: { zh: "途經表參道站", en: "Near Omotesando Station" }, place: "pierreherme", sub: { zh: "馬卡龍；聖誕期間存貨視乎當日", en: "Macarons; Christmas stock varies" }, optional: true },
        { time: { zh: "時間許可", en: "If time allows" }, place: "seeen", sub: { zh: "建築外觀；內部開放視乎展覽", en: "The architecture; going inside depends on the exhibition" }, optional: true },
        { time: { zh: "約 15:45", en: "About 15:45" }, name: { zh: "由表參道前往六本木", en: "Omotesando to Roppongi" }, sub: { zh: "目標 16:45 到達櫸木坂", en: "Aim to reach Keyakizaka by 16:45" }, thumb: "roppongihills" },
        { time: { zh: "16:45 起", en: "From 16:45" }, place: "roppongihills", sub: { zh: "日落約 16:33；櫸木坂燈飾 17:00 亮起。之後逛六本木之丘", en: "Sunset around 16:33; the Keyakizaka lights come on at 17:00. Then browse Roppongi Hills" } },
        { time: { zh: "時間許可", en: "If time allows" }, place: "tower", sub: { zh: "在街上看鐵塔外觀", en: "See the tower from the street" }, optional: true },
        { time: { zh: "19:10–19:15", en: "19:10–19:15" }, name: { zh: "到達霞關", en: "Arrive in Kasumigaseki" }, thumb: "largent", icon: "taxi" },
        { time: { zh: "19:30", en: "19:30" }, place: "largent", sub: { zh: "四人聖誕晚餐", en: "Christmas dinner for four" }, status: "booked" }
      ] },
    { date: "2026-12-26", who: "all", title: { zh: "皇居東御苑、東京站、新宿及晚餐美會（Bia）", en: "Imperial Palace East Gardens, Tokyo Station, Shinjuku and dinner at Bia" },
      items: [
        { type: "branches", mode: "or", head: { zh: "主要行程為東京站及新宿；橫濱為後備", en: "Tokyo Station and Shinjuku are the plan; Yokohama is the backup" }, options: [
          { label: { zh: "主要：皇居、東京站及新宿", en: "Plan: the Imperial Palace, Tokyo Station and Shinjuku" }, items: [
            { time: { zh: "09:30–10:45", en: "09:30–10:45" }, place: "eastgardens", sub: { zh: "由酒店乘的士到大手門", en: "Taxi from the hotel to Ōte-mon" } },
            { time: { zh: "約 11:05", en: "About 11:05" }, place: "marunouchi", sub: { zh: "步行至東京站丸之內側，看紅磚站舍", en: "Walk to the Marunouchi side for the red-brick facade" } },
            { time: { zh: "東京站一帶", en: "Around Tokyo Station" }, place: "viron", sub: { zh: "TOKIA 1 樓麵包甜點外帶，Tabelog 3.86", en: "Pastries to take away, TOKIA 1F, Tabelog 3.86" }, optional: true },
            { time: { zh: "向南步行時", en: "If walking south" }, place: "lamaison", sub: { zh: "近有樂町的朱古力店，外帶，Tabelog 3.84", en: "Chocolates near Yurakucho to take away, Tabelog 3.84" }, optional: true },
            { time: { zh: "12:00", en: "12:00" }, place: "hachigo", sub: { zh: "四人拉麵午餐；如未訂到，可改訂池袋 Japanese Ramen 五感（之後往新宿），或在八重洲一帶午餐", en: "Ramen lunch for four. If not booked, try Japanese Ramen Gokan in Ikebukuro (then on to Shinjuku), or eat around Yaesu" }, status: "tobook", ramen: "hachigo" },
            { time: { zh: "約 13:30", en: "About 13:30" }, name: { zh: "丸之內線往新宿三丁目", en: "Marunouchi Line to Shinjuku-sanchome" }, sub: { zh: "目標約 14:00 抵達", en: "Aiming to arrive around 14:00" }, thumb: "shinjuku" },
            { time: { zh: "約 14:00–19:45", en: "About 14:00–19:45" }, place: "shinjuku", sub: { zh: "購物及夜間散步；店舖稍後另行整理。歌舞伎町霓虹或遊戲機可隨興", en: "Shopping and an evening walk; shops to be listed later. Kabukicho neon or an arcade, as the mood takes us" } },
            { time: { zh: "約 19:45", en: "About 19:45" }, name: { zh: "由新宿出發往 Bia", en: "Leave Shinjuku for Bia" }, sub: { zh: "乘的士或鐵路；19:45 為出發目標，已預留緩衝", en: "Taxi or train; 19:45 is a departure target with buffer built in" }, thumb: "bia", icon: "taxi" }
          ] },
          { label: { zh: "後備：橫濱", en: "Backup: Yokohama" }, backup: true, items: [
            { type: "leg", from: { zh: "日比谷", en: "Hibiya" }, to: { zh: "新橫濱", en: "Shin-Yokohama" }, via: { zh: "09:00 左右出發，乘鐵路", en: "Leave around 09:00 by train" }, dur: "~45–60m" },
            { time: { zh: "10:30–12:30", en: "10:30–12:30" }, place: "ramenmuseum", sub: { zh: "拉麵午餐", en: "Ramen lunch" } },
            { time: { zh: "下午", en: "Afternoon" }, place: "cupnoodles", sub: { zh: "可親手設計杯麵", en: "Design your own cup" }, optional: true },
            { time: { zh: "下午", en: "Afternoon" }, place: "chinatown", sub: { zh: "散步及小食", en: "A stroll and snacks" } },
            { time: { zh: "下午", en: "Afternoon" }, place: "berrick", sub: { zh: "元町公園一帶的西洋館", en: "Western-style houses around Motomachi Park" } },
            { time: { zh: "下午較後", en: "Late afternoon" }, place: "yamashita", sub: { zh: "海濱公園", en: "Waterfront park" }, optional: true },
            { type: "leg", from: { zh: "橫濱", en: "Yokohama" }, to: { zh: "銀座", en: "Ginza" }, via: { zh: "乘鐵路返回東京", en: "Train back to Tokyo" }, dur: "~45–60m" }
          ] }
        ] },
        { time: { zh: "20:30", en: "20:30" }, place: "bia", sub: { zh: "四人；乃木坂／西麻布一帶", en: "All four; Nogizaka / Nishi-Azabu area" }, status: "booked" }
      ] },
    { date: "2026-12-27", who: "split", title: { zh: "Ben 與 Christine 回程；John 與 Vanjai 晚餐 mærge", en: "Ben and Christine fly home; John and Vanjai dine at mærge" },
      items: [
        { type: "note", text: { zh: "Ben 與 Christine 返回香港；John 與 Vanjai 留在東京。", en: "Ben and Christine fly back to Hong Kong; John and Vanjai stay in Tokyo." } },
        { time: { zh: "晚餐", en: "Dinner" }, place: "maerge", sub: { zh: "John 與 Vanjai；時間待確認", en: "John and Vanjai; time to be confirmed" } }
      ] },
    { date: "2026-12-28", who: "jv", title: { zh: "John 與 Vanjai 自由行", en: "John and Vanjai's own day" },
      items: [
        { time: { zh: "11:15", en: "11:15" }, place: "asako", sub: { zh: "兩位甜品約會（可選）；18 日仍有名額，未預留。另一選擇：27 日 14:15。預付、75 分鐘、須預先點選；避免與拉麵時間相撞", en: "Dessert for two (optional); 11:15 was still free on 18 Dec, not held. Alternative: 27 Dec at 14:15. Prepaid, 75 minutes, order in advance; keep clear of ramen plans" }, status: "tobook", optional: true },
        { type: "note", text: { zh: "日間自由：可安排拉麵或秋葉原。らぁ麺や 嶋如營業，可於 27 日 08:00（日本）查看 28 日兩位。", en: "Free daytime: ramen or Akihabara. If Ramenya Shima is open, check 28 Dec for two at 08:00 Japan time on 27 Dec." } },
        { time: { zh: "傍晚", en: "Early evening" }, name: { zh: "前往豐洲", en: "To Toyosu" }, sub: { zh: "目標 18:45 到達", en: "Aim to arrive by 18:45" }, thumb: "timburton", optional: true },
        { time: { zh: "19:00", en: "19:00" }, place: "timburton", sub: { zh: "兩位；如未在 21 日晚上看", en: "Two people; if not seen on the evening of 21 Dec" }, status: "tobook", optional: true }
      ] },
    { date: "2026-12-29", who: "jv", title: { zh: "John 與 Vanjai：時空拉麵、吉祥寺及晚餐 MAZ", en: "John and Vanjai: Jikū ramen, Kichijoji and dinner at MAZ" },
      items: [
        { time: { zh: "11:30", en: "11:30" }, place: "jiku", sub: { zh: "兩位；優先入場名額 26 日查看。高井戶站步行約 12 分鐘", en: "Two people; check priority-entry passes on 26 Dec. About 12 minutes on foot from Takaido" }, status: "tobook", ramen: "jiku" },
        { time: { zh: "午餐後", en: "After lunch" }, place: "kichijoji", sub: { zh: "吉祥寺散步", en: "A stroll around Kichijoji" }, optional: true },
        { time: { zh: "晚餐", en: "Dinner" }, place: "maz", sub: { zh: "紀尾井町秘魯創意菜", en: "Creative Peruvian in Kioicho" }, status: "tobook" },
        { time: { zh: "17:00–24:00", en: "17:00–24:00" }, place: "domecity", sub: { zh: "東京巨蛋城冬季燈飾", en: "Tokyo Dome City winter lights" }, optional: true },
        { time: { zh: "16:30–24:00", en: "16:30–24:00" }, place: "minamilumi", sub: { zh: "新宿南口燈飾", en: "Shinjuku south exit lights" }, optional: true }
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
      intro: { zh: "21 日傍晚，John 與 Vanjai 在澀谷用餐。", en: "The evening of 21 Dec, while John and Vanjai eat in Shibuya." },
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
        { place: "peterbar", kind: { zh: "夜景、雞尾酒及葡萄酒 · 半島酒店", en: "Views, cocktails and wine · The Peninsula" }, note: { zh: "26 日或其他晚上；不設預約、不收服務費", en: "The 26th or another evening; no reservations or cover charge" } },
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
    { title: { zh: "購物地區", en: "Where to shop" }, text: { zh: "表參道・青山是主要的共同購物區，名店、百貨及設計店較集中，氣氛成熟。澀谷時間較短，感受熱鬧氣氛。新宿的購物及夜間散步安排在 26 日下午；24 日由富士返回後亦可順道逛新宿。喜歡古著及二手店的話，可去下北澤。", en: "Omotesando–Aoyama is the main shared shopping area, with flagships, department stores and design shops in a grown-up setting. Shibuya is a shorter, livelier stop. Shinjuku has an afternoon and evening of shopping and walking on the 26th, and also fits in after the Fuji return on the 24th. Shimokitazawa is the place for vintage and second-hand shops." } },
    { title: { zh: "每天兩個區", en: "Two areas a day" }, text: { zh: "每天約遊覽兩個區，中間用餐和乘車，不會太累。", en: "About two areas a day, with a meal and travel between, keeps the pace comfortable." } },
    { title: { zh: "時間為估計", en: "Times are estimates" }, text: { zh: "所列時間均為約數；註明「門到門」的已包括轉車及步行。", en: "All times are approximate; anything marked door to door includes transfers and walking." } }
  ]
};
