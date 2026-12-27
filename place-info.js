// What each place is and what to do there. Keyed by the place id in trip-data.js.
// { about: text, todo: [text], tips: [text] } — every text is { zh, en }.
// Keep facts general and stable; date-specific hours belong in trip-data.js notes.

window.PLACE_INFO = {
  ginzaMitsu: {"about": {"zh": "地庫美食部有日式糕點、茶葉及清酒。", "en": "Browse Japanese sweets, tea and sake in the basement food halls."}, "tips": [{"zh": "化妝品在地庫一樓。沿中央通向南步行約五分鐘到 GINZA SIX。", "en": "Cosmetics are on B1. Walk south along Chuo-dori for about five minutes to GINZA SIX."}]},
  ginzaSix: {"about": {"zh": "中央通的購物中心，設有名店及銀座蔦屋書店。", "en": "A shopping centre on Chuo-dori with designer boutiques and Ginza Tsutaya Books."}, "tips": [{"zh": "六樓蔦屋書店有藝術書籍和文具。", "en": "Visit Tsutaya Books on 6F for art books and stationery."}]},
  kaminarimon: {"about": {"zh": "淺草寺南面的入口，門前掛有大紅燈籠。", "en": "The southern gate of Senso-ji, with its giant red lantern."}, "tips": [{"zh": "穿過雷門，沿仲見世通前往本堂。", "en": "Walk through the gate and follow Nakamise to the main hall."}]},
  sampleya: {"about": {"zh": "店內有仿真食物模型及小巧手信。", "en": "Look for realistic replica food and miniature souvenirs."}, "tips": [{"zh": "由合羽橋十字路口向南逛廚具店。", "en": "Browse kitchenware shops south of the Kappabashi crossing."}]},
  kikumaru: {"about": {"zh": "合羽橋附近的小店，供應日式甜品。", "en": "A small Japanese dessert café near Kitchen Street."}, "tips": [{"zh": "可選濃抹茶或焙茶芭菲。只收現金，步行至田原町站約五至七分鐘。", "en": "Try a matcha or hojicha parfait. Cash only. Allow five to seven minutes to walk to Tawaramachi Station."}]},
  sensoji: {
    about: { zh: "東京最古老的寺廟，入口是掛著大紅燈籠的「雷門」。從雷門走到本堂，沿途兩旁是老街小吃店。", en: "Tokyo's oldest temple. You enter through Kaminarimon, the gate with the giant red lantern, then walk a street of old snack shops to the main hall." },
    todo: [
      { zh: "在雷門大燈籠下拍照", en: "Photo under the big lantern at Kaminarimon" },
      { zh: "逛仲見世通，品嚐人形燒、炸饅頭、仙貝", en: "Walk Nakamise street for ningyo-yaki cakes, fried manju and rice crackers" },
      { zh: "在本堂前求籤（100 円），抽到凶籤可綁在架上", en: "Draw an omikuji fortune (¥100) by the main hall; tie a bad one to the rack" },
      { zh: "順道逛附近的傳法院通，有不少老店", en: "Browse the old shops on Denboin-dori nearby" }
    ],
    tips: [
      { zh: "22 日下午的參觀：經雷門及仲見世通", en: "The afternoon visit on 22 Dec: via Kaminarimon and Nakamise" },
      { zh: "免費入場。早上 9 時前人流少得多", en: "Free. Far quieter before 9am" },
      { zh: "本堂冬季約早上 6 時半開放、下午 5 時關閉；外圍範圍全日開放", en: "Main hall roughly 6:30–17:00 in winter; grounds always open" }
    ]
  },
  sumida: {
    about: { zh: "淺草與晴空塔之間的河畔公園。從淺草過河，一路可遠眺晴空塔。", en: "Riverside park between Asakusa and Skytree, with Skytree in view the whole way." },
    todo: [
      { zh: "沿隅田川散步", en: "Stroll along the Sumida River" },
      { zh: "走「隅田河步道」：鐵路橋旁的行人橋", en: "Cross the Sumida River Walk, a footbridge beside the railway bridge" },
      { zh: "對岸的東京水岸街 (Tokyo Mizumachi) 有咖啡店和小店", en: "Cafés and small shops at Tokyo Mizumachi on the far bank" }
    ],
    tips: [
      { zh: "由淺草步行至晴空塔約 20 分鐘，全是平路", en: "About 20 minutes on foot from Asakusa to Skytree, all flat" }
    ]
  },
  skytree: {
    about: { zh: "高 634 米，是全球最高的電視塔。塔上有兩層觀景台，塔下是大型商場「東京晴空街道 (Solamachi)」。", en: "At 634m, the world's tallest broadcasting tower, with two observation decks above and the big Solamachi mall below." },
    todo: [
      { zh: "登上 350 米的天望甲板俯瞰東京", en: "Ride up to the 350m Tembo Deck for the whole city" },
      { zh: "天晴時或可看見富士山", en: "On a clear day you may see Mt Fuji" },
      { zh: "黃昏登塔，同時欣賞日落與夜景", en: "Go at dusk to catch both sunset and night view" },
      { zh: "下塔後在 Solamachi 購物、用餐，另設水族館", en: "Shop and eat in Solamachi below; there's also an aquarium" }
    ],
    tips: [
      { zh: "視野良好才前往（約 16:00）；之後乘都營淺草線，由押上到東銀座", en: "Go only if visibility is good (around 16:00); then take the Toei Asakusa Line from Oshiage to Higashi-ginza" },
      { zh: "網上購票可選擇時段，黃昏時分最多人", en: "Buy timed tickets online; sunset slots are busiest" },
      { zh: "冬季空氣清新，看見富士山的機會最高", en: "Winter air is clearest, the best chance of seeing Fuji" }
    ]
  },
  meiji: {
    about: { zh: "供奉明治天皇及皇后的神社，隱身於原宿站旁的大片森林之中。一走進去便十分寧靜，難以想像旁邊就是澀谷。", en: "Shrine to Emperor Meiji and Empress Shoken, hidden in a forest right beside Harajuku Station. Quiet the moment you step in." },
    todo: [
      { zh: "穿過大鳥居及森林參道", en: "Walk through the great torii gate and forest path" },
      { zh: "欣賞參道旁一排排清酒桶", en: "See the wall of sake barrels along the path" },
      { zh: "在本殿參拜，寫繪馬許願", en: "Pray at the main hall and write a wish on an ema plaque" }
    ],
    tips: [
      { zh: "免費。日出開放，日落關閉", en: "Free. Open sunrise to sunset" },
      { zh: "由鳥居步行至本殿約 10 分鐘，沿途為碎石路", en: "About 10 minutes on gravel from the gate to the main hall" }
    ]
  },
  omotesando: {
    about: { zh: "兩旁種滿櫸樹的大道，有「東京香榭麗舍」之稱，名店、設計建築與咖啡店雲集。", en: "A tree-lined avenue often called Tokyo's Champs-Élysées: flagship stores, striking architecture and cafés." },
    todo: [
      { zh: "沿大道漫步，欣賞名店建築", en: "Walk the avenue and admire the flagship architecture" },
      { zh: "逛 Omotesando Hills 商場", en: "Browse Omotesando Hills" },
      { zh: "轉入「裏原宿」橫街，有不少小咖啡店和小店", en: "Duck into the Ura-Harajuku backstreets for small cafés and shops" },
      { zh: "貓街：連接原宿與澀谷的小街，兩旁是個性小店及咖啡店", en: "Cat Street: a small street linking Harajuku and Shibuya, lined with independent shops and cafés" }
    ],
    tips: [
      { zh: "由原宿站步行約 10 分鐘", en: "About 10 minutes on foot from Harajuku Station" }
    ],
    season: [
      { zh: "表參道的櫸樹燈飾（12 月 1–25 日，黃昏至 22:00）在黃昏後才亮起，日間行程未必看到；可另選一晚前往。", en: "The zelkova-avenue lights (1–25 Dec, dusk to 22:00) come on after dusk, so a daytime walk may not catch them; they suit another evening.", link: "omotesandolights" }
    ]
  },
  shibuya: {
    about: { zh: "全球最繁忙的十字路口，一次綠燈便有成千上萬人同時過馬路，四周盡是巨型電視牆和商場。", en: "The world's busiest pedestrian crossing, with thousands crossing on a single green light, surrounded by giant screens and malls." },
    todo: [
      { zh: "親身走一次十字路口", en: "Walk the scramble crossing yourself" },
            { zh: "與忠犬八公銅像合照", en: "Photo with the Hachiko statue" },
      { zh: "逛中央街；PARCO 時間許可才逛（可選）", en: "Stroll Center Gai; PARCO only if time allows (optional)" }
    ],
    tips: [
      { zh: "晚上燈光最漂亮", en: "Best at night with the lights" },
    ],
    season: [
      { zh: "藍洞 SHIBUYA（12 月 11–27 日，17:00–22:00）是由澀谷步行約 10 分鐘的藍色燈飾大道，屬可選的傍晚散步，並非在十字路口便能看到。", en: "Blue Cave SHIBUYA (11–27 Dec, 17:00–22:00) is a blue-lit avenue about 10 minutes' walk from the station: an optional evening walk, not something seen at the crossing.", link: "bluecave" }
    ]
  },
  tsukiji: {
    about: { zh: "舊魚市場遷往豐洲後，外圍的「場外市場」仍有數百間店舖，售賣海鮮、刺身、玉子燒及廚具。", en: "The wholesale market moved to Toyosu, but the outer market still has hundreds of stalls for seafood, sashimi, tamagoyaki and kitchenware." },
    todo: [
      { zh: "以海鮮丼或壽司作早餐", en: "Seafood rice bowl or sushi for breakfast" },
      { zh: "品嚐玉子燒串及燒海鮮小吃", en: "Snack on tamagoyaki skewers and grilled seafood" },
      { zh: "購買日本刀具、乾貨作手信", en: "Pick up Japanese knives and dried goods as gifts" }
    ],
    tips: [
      { zh: "早上 9 時至下午 2 時最佳，不少店舖下午便收市", en: "Best 9:00–14:00; many stalls close early afternoon" },
      { zh: "星期日、假日及部分星期三不少店舖休息", en: "Many stalls close Sundays, holidays and some Wednesdays" },
      { zh: "巷子狹窄，請勿攜帶大型行李", en: "Narrow lanes; no big luggage" }
    ]
  },
  ginza: {
    about: { zh: "東京最高級的購物區。和光大樓的鐘樓是銀座地標，四周盡是百貨公司與名店。", en: "Tokyo's most upscale shopping district. The Wako clock tower is its landmark, surrounded by department stores and flagships." },
    todo: [
      { zh: "在和光鐘樓前拍照", en: "Photo at the Wako clock tower" },
      { zh: "逛三越、松屋、GINZA SIX 等百貨公司", en: "Browse Mitsukoshi, Matsuya, GINZA SIX" },
      { zh: "在百貨公司地庫美食街試吃、購買手信", en: "Taste and buy gifts in the basement food halls" },
      { zh: "伊東屋：大型文具店", en: "Itoya, a huge stationery store" }
    ],
    tips: [
      { zh: "銀座三越位於銀座四丁目十字路口，近東銀座站，距北福步行數分鐘；時間緊便略過", en: "Ginza Mitsukoshi sits at the main Ginza 4-chome crossing, near Higashi-ginza and a short walk from Kitafuku; skip it if time is tight" },
      { zh: "星期六、日中午至黃昏，中央通封路成為行人專用區", en: "Chuo-dori becomes pedestrian-only on weekend afternoons" }
    ],
    season: [
      { zh: "12 月的百貨公司設有聖誕櫥窗及裝飾，逛街時順道欣賞即可。", en: "The department stores have Christmas windows and decorations in December; enjoy them while shopping." }
    ]
  },
  marunouchi: {
    about: { zh: "紅磚東京站建於 1914 年，現已修復原貌。站前丸之內一帶冬季有金色燈飾。", en: "The red-brick Tokyo Station dates from 1914 and has been restored. The Marunouchi streets around it glow with golden lights in winter." },
    todo: [
      { zh: "在站前廣場拍攝紅磚車站", en: "Photograph the red-brick station from the plaza" },
      { zh: "漫步丸之內仲通欣賞燈飾", en: "Walk Naka-dori under the winter lights" },
      { zh: "登上 KITTE 商場天台花園俯瞰車站", en: "View the station from the KITTE rooftop garden" },
      { zh: "在車站內的 Gransta 購買手信、便當", en: "Gifts and bento at Gransta inside the station" }
    ],
    tips: [
      { zh: "晚上燈飾最漂亮；KITTE 天台免費開放", en: "Best after dark; the KITTE rooftop is free" }
    ],
    season: [
      { zh: "丸之內仲通約 1.2 公里的香檳金色樹燈（11 月 12 日至 2 月 14 日），亮燈至深夜，由 THE BLOSSOM HIBIYA 步行約 10 分鐘。", en: "About 1.2 km of champagne-gold tree lights along Naka-dori (12 Nov–14 Feb), lit late into the night, roughly 10 minutes' walk from THE BLOSSOM HIBIYA." }
    ]
  },
  toyosu: {
    about: { zh: "2018 年由築地遷入的新魚市場。遊客可在參觀通道隔著玻璃觀看吞拿魚拍賣，市場內設有壽司店。", en: "The new fish market that replaced Tsukiji in 2018. Watch the tuna auction through glass from visitor walkways, then eat sushi inside." },
    todo: [
      { zh: "清晨觀看吞拿魚拍賣", en: "Watch the early-morning tuna auction" },
      { zh: "在市場內吃壽司或海鮮丼", en: "Sushi or a seafood bowl inside the market" },
      { zh: "到屋頂綠化廣場眺望海景", en: "Rooftop garden with bay views" }
    ],
    tips: [
      { zh: "拍賣很早，約清晨 5 時半至 6 時半", en: "The auction is very early, roughly 5:30–6:30" },
      { zh: "休市日全部不開放，須查看日曆（23 日休市）", en: "Closed on market holidays; check the calendar (closed 23 Dec)" }
    ]
  },
  planets: {
    about: { zh: "沉浸式數碼藝術館。須脫鞋赤腳，部分房間要涉水而行，水深可達膝蓋。", en: "Immersive digital art museum. You go barefoot, and some rooms have you wading through knee-deep water." },
    todo: [
      { zh: "走進光影錦鯉水池", en: "Wade through the pool of projected koi" },
      { zh: "在花海房間躺下觀賞", en: "Lie back in the room of floating flowers" },
      { zh: "在鏡面球房間拍照", en: "Photos in the mirrored-sphere room" }
    ],
    tips: [
      { zh: "須預約時段，約 1.5 至 2 小時", en: "Timed booking; allow 1.5–2 hours" },
      { zh: "請穿可捲起的褲子", en: "Wear trousers you can roll up" }
    ]
  },
  shintoyosu: {
    about: { zh: "德國式聖誕市集：大聖誕樹、小木屋攤位、熱紅酒及德國香腸。", en: "German-style Christmas market: a big tree, wooden stalls, mulled wine and sausages." },
    todo: [
      { zh: "喝熱紅酒，紀念杯可帶走", en: "Mulled wine in a souvenir mug you can keep" },
      { zh: "品嚐德國香腸及聖誕小吃", en: "German sausages and Christmas treats" },
      { zh: "買聖誕手作小禮物", en: "Handmade Christmas gifts" }
    ],
    tips: [
      { zh: "舉行至 12 月 25 日；入場或須收費", en: "Runs until 25 Dec; there may be an entry fee" }
    ]
  },
  borderless: {
    about: { zh: "位於麻布台之丘的數碼藝術館。沒有固定路線，作品會在各房間之間流動，需要自己慢慢發掘。（相片為麻布台之丘外觀。）", en: "Digital art museum in Azabudai Hills with no set route; artworks drift between rooms for you to discover. (Photo shows Azabudai Hills outside.)" },
    todo: [
      { zh: "隨意漫遊，發掘不同的房間", en: "Wander and discover the rooms" },
      { zh: "燈海房間：上千盞燈", en: "The room of thousands of lamps" },
      { zh: "EN TEA HOUSE：茶杯中會綻放花朵", en: "EN TEA HOUSE, where flowers bloom in your tea" }
    ],
    tips: [
      { zh: "須預約時段，約 2 至 3 小時", en: "Timed booking; allow 2–3 hours" },
      { zh: "26 至 30 日開放至晚上，是聖誕節後的好選擇", en: "Open late 26–30 Dec, a good post-Christmas pick" }
    ]
  },
  tower: {
    about: { zh: "1958 年建成、高 333 米的紅白色鐵塔，是東京最經典的地標，夜間亮燈十分漂亮。", en: "The red-and-white 333m tower from 1958, Tokyo's classic landmark, beautifully lit at night." },
    todo: [
      { zh: "登上 150 米的 Main Deck 觀景台", en: "Go up to the 150m Main Deck" },
      { zh: "250 米的 Top Deck 須預約導覽", en: "The 250m Top Deck needs a booked tour" },
      { zh: "在芝公園或增上寺拍攝鐵塔全景", en: "Full-tower photos from Shiba Park or Zojo-ji temple" }
    ],
    tips: [
      { zh: "晚上亮燈時最漂亮", en: "Best after dark when lit" }
    ]
  },
  shiba: {
    about: { zh: "東京鐵塔腳下的公園。12 月設有聖誕市集，可一邊喝熱紅酒一邊欣賞鐵塔。", en: "The park at the foot of Tokyo Tower. In December it hosts a Christmas market with the tower as backdrop." },
    todo: [
      { zh: "聖誕市集：熱紅酒、德國小吃", en: "Christmas market: mulled wine and German snacks" },
      { zh: "拍攝東京鐵塔", en: "Photograph Tokyo Tower" },
      { zh: "順道參觀鐵塔前的增上寺", en: "Visit Zojo-ji temple in front of the tower" }
    ],
    tips: [
      { zh: "市集舉行至 12 月 25 日；入場或須收費", en: "Market runs until 25 Dec; there may be an entry fee" },
      { zh: "入夜後最有氣氛", en: "Most atmospheric after dark" }
    ]
  },
  disney: {
    about: { zh: "共有兩個園區：迪士尼海洋 (DisneySea) 為全球獨有，有火山和威尼斯運河，深受成年人喜愛；迪士尼樂園 (Disneyland) 有城堡和巡遊，較為經典。", en: "Two parks. DisneySea is unique to Tokyo, with a volcano and Venetian canals, and a favourite with adults. Disneyland is the classic castle-and-parades park." },
    todo: [
      { zh: "迪士尼海洋：2024 年開幕的新區 Fantasy Springs（冰雪奇緣、魔髮奇緣、小飛俠）", en: "DisneySea: Fantasy Springs, opened 2024 (Frozen, Tangled, Peter Pan)" },
      { zh: "聖誕裝飾及聖誕表演（至 25 日）", en: "Christmas decorations and shows (until 25 Dec)" },
      { zh: "夜間表演", en: "The nighttime show" }
    ],
    tips: [
      { zh: "門票須網上預先購買，不同日子票價不同", en: "Buy tickets online in advance; prices vary by date" },
      { zh: "可另付費購買快速通行 (Premier Access)", en: "Premier Access fast passes cost extra" },
      { zh: "全日步行，請穿舒適的鞋", en: "A full day on your feet; wear good shoes" }
    ]
  },
  tenyu: {
    about: { zh: "箱根的高級溫泉酒店，每間客房都設有私人露天溫泉，坐擁山景。", en: "Upscale Hakone onsen hotel where every room has its own open-air hot-spring bath with mountain views." },
    todo: [
      { zh: "在房間的露天溫泉浸浴", en: "Soak in your room's open-air bath" },
      { zh: "亦可使用大浴場", en: "Try the large shared baths too" },
      { zh: "旅館晚餐", en: "Dinner at the hotel" }
    ],
    tips: [
      { zh: "強羅站有酒店接駁車", en: "Hotel shuttle from Gora Station" }
    ]
  },
  hakoneShrine: {
    about: { zh: "蘆之湖畔的神社。紅色「平和鳥居」矗立於湖水之中，是箱根最著名的拍照地點。", en: "Lakeside shrine whose red Peace Torii stands in the water of Lake Ashi, Hakone's most famous photo spot." },
    todo: [
      { zh: "在湖邊鳥居拍照", en: "Photo at the torii in the lake" },
      { zh: "穿過杉樹林登上神社參拜", en: "Climb through the cedar forest to the shrine" },
      { zh: "乘坐海盜船遊覽蘆之湖", en: "Cruise Lake Ashi on the pirate ship" },
      { zh: "天晴時可遠眺富士山", en: "Mt Fuji appears on clear days" }
    ],
    tips: [
      { zh: "拍攝鳥居須排隊，可能超過 30 分鐘", en: "The torii photo queue can top 30 minutes" },
      { zh: "前往神社須走樓梯", en: "There are stairs up to the shrine" },
      { zh: "冬季早上最容易看見富士山", en: "Winter mornings give the best Fuji odds" }
    ]
  },
  hachimangu: {
    about: { zh: "鎌倉最重要的神社，有九百多年歷史。神社前的小町通是熱鬧的小吃街。", en: "Kamakura's most important shrine, over 900 years old. Komachi-dori in front is a lively snack street." },
    todo: [
      { zh: "沿大參道走進神社", en: "Walk the grand approach to the shrine" },
      { zh: "登上石階到本宮，回望整條參道", en: "Climb to the main hall for the view down the approach" },
      { zh: "在小町通品嚐小吃、購買手信", en: "Snacks and souvenirs on Komachi-dori" }
    ],
    tips: [
      { zh: "由鎌倉站步行約 10 分鐘", en: "About 10 minutes on foot from Kamakura Station" }
    ]
  },
  daibutsu: {
    about: { zh: "高德院的鎌倉大佛：七百多年前鑄造、高十多米的露天青銅佛像。", en: "The Great Buddha of Kotoku-in: an open-air bronze Buddha over ten metres tall, cast more than 700 years ago." },
    todo: [
      { zh: "參觀大佛並拍照", en: "See and photograph the Buddha" },
      { zh: "順道參觀附近的長谷寺，可眺望大海", en: "Visit nearby Hase-dera for its sea view" }
    ],
    tips: [
      { zh: "須在鎌倉轉乘江之電，於長谷站下車後步行 7 分鐘", en: "Take the Enoden line to Hase, then walk 7 minutes" },
      { zh: "入場須付少量費用", en: "Small entry fee" }
    ]
  },
  minatomirai: {
    about: { zh: "橫濱海旁新區：Landmark Tower、摩天輪、紅磚倉庫及海濱步道。", en: "Yokohama's waterfront district: Landmark Tower, the big Ferris wheel, the Red Brick Warehouses and harbour promenades." },
    todo: [
      { zh: "逛紅磚倉庫", en: "Explore the Red Brick Warehouses" },
      { zh: "乘坐摩天輪", en: "Ride the Ferris wheel" },
      { zh: "杯麵博物館：親手設計杯麵", en: "Cup Noodles Museum: design your own cup" },
      { zh: "在海邊散步欣賞夜景", en: "Harbourside walk for the night view" }
    ],
    tips: [
      { zh: "黃昏至晚上最美", en: "Best from sunset into the evening" }
    ]
  },
  chinatown: {
    about: { zh: "日本最大的唐人街，有數百間中菜館和小吃攤。", en: "Japan's largest Chinatown, with hundreds of Chinese restaurants and food stalls." },
    todo: [
      { zh: "在彩色牌樓前拍照", en: "Photos at the colourful gates" },
      { zh: "品嚐小籠包、肉包及街頭小吃", en: "Soup dumplings, pork buns and street snacks" },
      { zh: "參觀關帝廟", en: "Visit the Kanteibyo temple" }
    ],
    tips: [
      { zh: "元町・中華街站出站即達", en: "Right outside Motomachi-Chukagai Station" }
    ]
  },
  yamashita: {
    about: { zh: "橫濱港旁的海濱公園，沿海散步可看到港口及停泊的冰川丸，與中華街相鄰。", en: "Yokohama's harbourside park next to Chinatown, with a seafront promenade and the moored Hikawa Maru liner." },
    todo: [
      { zh: "沿海濱步道散步看港口", en: "Walk the seafront promenade" },
      { zh: "順道逛元町購物街", en: "Add the Motomachi shopping street nearby" },
      { zh: "步行往紅磚倉庫", en: "Walk on to the Red Brick Warehouses" }
    ],
    tips: [
      { zh: "由中華街步行約 5 分鐘", en: "About 5 minutes on foot from Chinatown" }
    ]
  },
  eastgardens: {
    about: { zh: "皇居東御苑是昔日江戶城本丸及二之丸的所在地，現為免費開放的庭園，就在東京站以西步行約 15 分鐘。", en: "The East Gardens sit on the old inner citadel of Edo Castle and are open to the public for free, about 15 minutes' walk west of Tokyo Station." },
    todo: [
      { zh: "登上天守台石垣，眺望本丸草坪", en: "Climb the old keep's stone base and look over the Honmaru lawn" },
      { zh: "在二之丸庭園的池畔散步", en: "Walk around the pond in the Ninomaru garden" }
    ],
    tips: [
      { zh: "逢星期一及星期五休園，12 月 28 日起年末休園；26 日為星期六，照常開放", en: "Closed Mondays and Fridays, and for the year-end from 28 Dec; the 26th is a Saturday, so it's open" },
      { zh: "冬季約 16:00 閉園，宜上午前往", en: "Closes around 16:00 in winter, so go in the morning" }
    ]
  },
  nihombashi: {
    about: { zh: "三越本店是日本歷史最悠久的百貨公司之一，現存建築於 1935 年完成，中庭有高大的天女像，地庫美食街選擇豐富。", en: "Mitsukoshi's main store is one of Japan's oldest department stores; the current building dates from 1935, with a towering Tennyo statue in the atrium and a large basement food hall." },
    todo: [
      { zh: "在中庭欣賞天女像及古典裝潢", en: "See the Tennyo statue and classic interiors in the atrium" },
      { zh: "在地庫美食街試吃及購買手信", en: "Taste and buy gifts in the basement food hall" }
    ],
    tips: [
      { zh: "由日本橋向北步行數分鐘", en: "A few minutes' walk north of Nihonbashi Bridge" }
    ]
  },
  takashimaya: {
    about: { zh: "日本橋高島屋本館於 1933 年落成，是首間被列為日本重要文化財的百貨公司建築。", en: "Takashimaya's Nihombashi main building opened in 1933 and was the first department store to be named an Important Cultural Property of Japan." },
    todo: [
      { zh: "欣賞大堂及舊式手動升降機", en: "See the lobby and the old hand-operated lifts" },
      { zh: "在地庫美食街買手信", en: "Pick up gifts in the basement food hall" }
    ],
    tips: [
      { zh: "本日以三越為主要購物點，此處短逛即可", en: "Mitsukoshi is the day's main shopping stop, so keep this one short" }
    ]
  },
  nihonbashibridge: {
    about: { zh: "日本橋是江戶時代五條主要街道的起點，至今仍是日本道路距離的原點；現存石橋於 1911 年建成。", en: "Nihonbashi Bridge was the starting point of the five great Edo-era roads and is still the zero point for Japan's road distances; the stone bridge dates from 1911." },
    todo: [
      { zh: "看橋上的麒麟及獅子銅像", en: "Look for the bronze kirin and lion statues" },
      { zh: "找出路中央的「日本國道路元標」", en: "Find the road-origin marker in the middle of the road" }
    ],
    tips: []
  },
  fukutoku: {
    about: { zh: "福德神社是大廈之間的一座小神社，歷史可追溯至平安時代；旁邊的 COREDO 室町有不少日本工藝、刀具、和菓子及茶店。", en: "Fukutoku Shrine is a small shrine tucked between office towers, with roots going back to the Heian period; next door, COREDO Muromachi has Japanese crafts, knives, sweets and tea shops." },
    todo: [
      { zh: "參拜神社", en: "Pay a visit at the shrine" },
      { zh: "在 COREDO 室町逛工藝及手信店，或坐下喝茶", en: "Browse the craft and gift shops at COREDO Muromachi, or stop for tea" }
    ],
    tips: []
  },
  kichijoji: {
    about: { zh: "東京人最喜愛的住宅區之一。井之頭公園有大湖，周邊滿是咖啡店和小店。", en: "One of Tokyo's best-loved neighbourhoods. Inokashira Park has a big pond, with cafés and small shops around it." },
    todo: [
      { zh: "繞湖散步或划天鵝船", en: "Walk around the pond or pedal a swan boat" },
      { zh: "逛吉祥寺站附近的商店街和咖啡店", en: "Browse the shopping streets and cafés near the station" },
      { zh: "公園西面有吉卜力美術館", en: "The Ghibli Museum is on the park's west side" }
    ],
    tips: [
      { zh: "吉卜力美術館務必及早訂票", en: "The Ghibli Museum needs tickets booked well ahead" }
    ]
  },
  yanaka: {
    about: { zh: "東京保存最完好的舊城區，戰時未遭焚毀，至今仍是木屋、寺廟與老店。", en: "Tokyo's best-preserved old neighbourhood, spared in the war: wooden houses, temples and old shops." },
    todo: [
      { zh: "在谷中銀座商店街品嚐炸肉餅等小吃", en: "Fried menchi-katsu and other snacks on Yanaka Ginza" },
      { zh: "在「夕陽階段」觀賞日落", en: "Sunset from the Yuyake Dandan steps" },
      { zh: "步行至根津神社欣賞紅色鳥居", en: "Walk on to Nezu Shrine and its red torii tunnel" }
    ],
    tips: [
      { zh: "由日暮里站步行前往；大部分是平路", en: "Walk from Nippori Station; mostly flat" }
    ]
  },
  akiba: {
    about: { zh: "電器、動漫及模型的天堂，整條街都是電器店、模型店和扭蛋機。", en: "Paradise for electronics, anime and models: streets of gadget shops, hobby stores and capsule-toy machines." },
    todo: [
      { zh: "Yodobashi Akiba 大型電器店", en: "Yodobashi Akiba megastore" },
      { zh: "Radio Kaikan：整棟大樓都是模型及動漫店", en: "Radio Kaikan, a whole building of models and anime" },
      { zh: "扭蛋專門店", en: "Capsule-toy (gacha) shops" }
    ],
    tips: [
      { zh: "星期日下午中央通封路成為行人專用區", en: "Chuo-dori is pedestrian-only on Sunday afternoons" }
    ]
  },
  nakano: {
    about: { zh: "1966 年開業的老商場，內有數百間二手動漫、模型及古董錶店，是 Mandarake 的大本營。", en: "A 1966 shopping complex packed with hundreds of second-hand anime, model and vintage watch shops; home base of Mandarake." },
    todo: [
      { zh: "逛遍 Mandarake 各分店", en: "Explore the many Mandarake branches" },
      { zh: "逛舊玩具及古董錶", en: "Vintage toys and watches" },
      { zh: "地庫有超市及小吃", en: "Supermarket and snacks in the basement" }
    ],
    tips: [
      { zh: "不少店舖中午才開門", en: "Many shops open around noon" },
      { zh: "由中野站北口經 Sun Mall 步行 5 分鐘", en: "5 minutes from Nakano Station's north exit through Sun Mall" }
    ]
  },
  ueno: {
    about: { zh: "上野站旁的阿美橫丁是熱鬧的街市，售賣乾貨、海鮮、零食及平價衣鞋，頗有香港街市的感覺。附近是上野公園及博物館。", en: "Ameyoko, beside Ueno Station, is a lively street market of dried goods, seafood, snacks and bargain clothes, much like a Hong Kong market street. Ueno Park and its museums are next door." },
    todo: [
      { zh: "逛阿美橫丁，品嚐街頭小吃和水果串", en: "Walk Ameyoko and try street snacks and fruit skewers" },
      { zh: "購買朱古力、零食、乾貨作手信", en: "Pick up chocolate, snacks and dried goods as gifts" },
      { zh: "在上野公園散步，欣賞不忍池", en: "Stroll Ueno Park and Shinobazu Pond" }
    ],
    tips: [
      { zh: "東京國立博物館 22–25 日僅部分開放，26 日起休館", en: "Tokyo National Museum is only partly open 22–25 Dec and closed from the 26th" },
      { zh: "由上野乘地鐵往淺草約 5 分鐘", en: "About 5 minutes by subway from Ueno to Asakusa" }
    ]
  },
  shinjuku: {
    about: { zh: "東京最熱鬧的地區之一：大型百貨公司、電器店、霓虹燈街，還有免費的都廳觀景台。新宿站是全球使用人數最多的車站。", en: "One of Tokyo's busiest districts: big department stores, electronics shops, neon streets and a free observatory at the Metropolitan Government Building. Shinjuku Station is the world's busiest." },
    todo: [
      { zh: "伊勢丹、高島屋等百貨公司", en: "Department stores like Isetan and Takashimaya" },
      { zh: "在東京都廳免費觀景台欣賞夜景", en: "Free night view from the Tokyo Metropolitan Government observatory" },
      { zh: "思出橫丁：小巧的燒鳥小店", en: "Omoide Yokocho, an alley of tiny yakitori bars" },
      { zh: "新宿御苑散步（日間）", en: "Stroll Shinjuku Gyoen garden (daytime)" }
    ],
    tips: [
      { zh: "26 日午餐後約 15:30 由池袋乘 JR 抵達，至約 19:45；歌舞伎町霓虹或遊戲機可隨興", en: "On 26 Dec we arrive around 15:30 by JR from Ikebukuro after lunch and stay until about 19:45; Kabukicho neon or an arcade as the mood takes us" },
      { zh: "車站範圍很大，與人相約時須說明在哪個出口會合", en: "The station is huge; agree on a specific exit when meeting" },
      { zh: "前往箱根的浪漫特快亦由新宿出發", en: "The Romancecar to Hakone also leaves from here" }
    ],
    season: [
      { zh: "新宿站南口的 Minamilumi 燈飾（11 月 11 日至 2 月 14 日，16:30–24:00）就在車站旁，富士回遊列車抵達時順路。", en: "The Minamilumi lights at the station's south exit (11 Nov–14 Feb, 16:30–24:00) are right beside the station, handy on arriving from the Fuji train.", link: "minamilumi" }
    ]
  },
  omotesandolights: {
    about: { zh: "表參道兩旁的櫸樹在 12 月掛滿暖黃色燈飾，由原宿一直延伸至表參道十字路口。", en: "In December the zelkova trees along Omotesando are wrapped in warm lights, from Harajuku down to the Omotesando crossing." },
    todo: [
      { zh: "黃昏時沿大道散步", en: "Walk the avenue at dusk" },
      { zh: "在表參道之丘的天橋上拍攝整條燈飾大道", en: "Photograph the avenue from the pedestrian bridge by Omotesando Hills" }
    ],
    tips: [
      { zh: "2026 年 12 月 1–25 日（暫定），黃昏至 22:00", en: "1–25 Dec 2026 (provisional), dusk to 22:00" },
      { zh: "免費", en: "Free" }
    ]
  },
  bluecave: {
    about: { zh: "由澀谷公園通至代代木公園櫸樹大道的藍色燈飾，整條路像一條藍色隧道。", en: "Blue lights from Shibuya's Koen-dori to Yoyogi Park's zelkova avenue, turning the whole street into a blue tunnel." },
    todo: [
      { zh: "沿燈飾大道散步拍照", en: "Walk and take photos along the lit avenue" }
    ],
    tips: [
      { zh: "2026 年日期待主辦單位確認（資料顯示 12 月 11–27 日）；2025 年為 17:00–22:00", en: "2026 dates await the organiser's confirmation (listed as 11–27 Dec); 2025 hours were 17:00–22:00" },
      { zh: "免費；由澀谷站步行約 10 分鐘", en: "Free; about 10 minutes' walk from Shibuya Station" }
    ]
  },
  minamilumi: {
    about: { zh: "新宿站南口 Southern Terrace 一帶的冬季燈飾，就在車站旁邊。", en: "Winter lights around the Southern Terrace by Shinjuku Station's south exit, right next to the station." },
    todo: [
      { zh: "由南口出站即可欣賞", en: "See them straight out of the south exit" }
    ],
    tips: [
      { zh: "2026 年 11 月 11 日至 2027 年 2 月 14 日，16:30–24:00", en: "11 Nov 2026 to 14 Feb 2027, 16:30–24:00" },
      { zh: "免費", en: "Free" }
    ]
  },
  azabudaixmas: {
    about: { zh: "麻布台之丘中央廣場的聖誕市集，有小木屋攤位及聖誕裝飾，就在 teamLab Borderless 所在的建築群內。", en: "A Christmas market in Azabudai Hills' central plaza, with wooden stalls and decorations, in the same complex as teamLab Borderless." },
    todo: [
      { zh: "逛攤位、喝熱飲", en: "Browse the stalls and have a hot drink" },
      { zh: "參觀 teamLab Borderless 前後順道前往", en: "Fit it in before or after teamLab Borderless" }
    ],
    tips: [
      { zh: "麻布台之丘中央廣場，免費入場，11 月 21 日至 12 月 25 日，約 11:00–21:00", en: "Azabudai Hills central plaza, free entry, 21 Nov–25 Dec, about 11:00–21:00" },
      { zh: "2026 年 11 月 21 日至 12 月 25 日，11:00–21:00", en: "21 Nov to 25 Dec 2026, 11:00–21:00" },
      { zh: "免費入場", en: "Free entry" }
    ]
  },
  meguro: {
    about: { zh: "大崎至五反田一帶的目黑川兩岸冬季燈飾，以粉紅色燈光為主，燈飾以回收食油製成的生質燃料發電。", en: "Winter lights along the Meguro River between Osaki and Gotanda, mostly in pink, powered by biodiesel made from recycled cooking oil." },
    todo: [
      { zh: "沿河散步欣賞燈飾", en: "Walk along the river under the lights" }
    ],
    tips: [
      { zh: "12 月初至 1 月 31 日；由惠比壽乘 JR 山手線兩個站", en: "Early December to 31 Jan; two stops from Ebisu on the JR Yamanote Line" },
      { zh: "2026 年 12 月 4 日至 2027 年 1 月 31 日，17:00–22:00", en: "4 Dec 2026 to 31 Jan 2027, 17:00–22:00" },
      { zh: "主要會場為五反田觸水廣場一帶；由惠比壽乘 JR 山手線兩個站到五反田", en: "Centred on Gotanda Fureai Mizube Hiroba; two stops from Ebisu to Gotanda on the JR Yamanote Line" }
    ]
  },
  domecity: {
    about: { zh: "東京巨蛋城的冬季燈飾，遊樂設施與燈飾相映，適合晚上散步。", en: "Tokyo Dome City's winter illumination, with the amusement rides lit up around it; an easy evening stroll." },
    todo: [
      { zh: "晚上散步欣賞燈飾", en: "An evening walk among the lights" }
    ],
    tips: [
      { zh: "2026 年 11 月 19 日至 2027 年 2 月 28 日，17:00–24:00", en: "19 Nov 2026 to 28 Feb 2027, 17:00–24:00" },
      { zh: "免費", en: "Free" }
    ]
  },
  roppongihills: {
    about: { zh: "六本木之丘的櫸木坂是東京著名的冬季燈飾街道，與東京鐵塔同框；附近的麻布台之丘亦有聖誕裝飾。", en: "Keyakizaka in Roppongi Hills is one of Tokyo's best-known winter illumination streets, with Tokyo Tower in view; nearby Azabudai Hills also decorates for Christmas." },
    todo: [
      { zh: "沿櫸木坂欣賞燈飾，拍攝東京鐵塔", en: "Walk Keyakizaka under the lights and photograph Tokyo Tower" },
      { zh: "逛六本木之丘的商店", en: "Browse the Roppongi Hills shops" }
    ],
    tips: [
      { zh: "櫸木坂「SNOW & BLUE」燈飾 17:00–22:00，至 12 月 25 日；大屋根廣場的六本木聖誕市集（11:00–21:00）可選", en: "Keyakizaka \"SNOW & BLUE\" lights 17:00–22:00 until 25 Dec; the Roppongi Christmas market in the Ōyane Plaza (11:00–21:00) is optional" },
      { zh: "櫸木坂燈飾 2026 年 11 月 5 日至 12 月 25 日，17:00–22:00；聖誕市集 11 月 21 日至 12 月 25 日，11:00–21:00", en: "Keyakizaka lights 5 Nov to 25 Dec 2026, 17:00–22:00; Christmas market 21 Nov to 25 Dec, 11:00–21:00" },
      { zh: "由麻布台之丘步行或乘的士約 10 分鐘", en: "About 10 minutes from Azabudai Hills on foot or by taxi" }
    ]
  },
  meijiseimeikan: {
    about: { zh: "丸之內的免費重要文化財建築公開參觀，展示古典主義建築與歷史室內空間。", en: "Free public access to this Important Cultural Property in Marunouchi, with classical architecture and historic rooms." },
    todo: [ { zh: "參觀一、二樓", en: "Visit the first and second floors" } ],
    tips: [ { zh: "2026 年 12 月 27 日開放 09:30–19:00，最遲 18:30 入場。12 月 28 日星期一全館休館，12 月 29–30 日開放。", en: "Dec 27, 2026 open 09:30–19:00, last entry 18:30. Closed Monday Dec 28. Open Dec 29–30." } ]
  },
  itoya_midtown: {
    about: { zh: "東京中城 Galleria 3 樓的伊東屋文具店。", en: "Itoya stationery shop on Galleria 3F at Tokyo Midtown." },
    todo: [ { zh: "文具、筆記本及禮品", en: "Stationery, notebooks and gifts" } ],
    tips: [ { zh: "商場一般營業 11:00–20:00，店舖時間可能不同。", en: "Mall generally 11:00–20:00. Individual shop hours may vary." } ]
  },
  roppongi: {
    about: { zh: "東京的藝術與設計區：東京中城、六本木之丘，有美術館、設計店及眾多高級餐廳。", en: "Tokyo's art and design district: Tokyo Midtown and Roppongi Hills, with museums, design shops and many fine restaurants." },
    todo: [
      { zh: "在東京中城逛設計店，冬季有燈飾", en: "Design shops at Tokyo Midtown, with winter lights" },
      { zh: "六本木之丘的森美術館及觀景台", en: "Mori Art Museum and the Roppongi Hills observation deck" },
      { zh: "在附近晚餐", en: "Dinner nearby" }
    ],
    tips: [
      { zh: "美術館在聖誕新年假期或會休館，須查詢日期", en: "Museums may close over the holidays; check dates" },
      { zh: "由麻布台前往很近", en: "A short hop from Azabudai" }
    ]
  },
  daikanyama: {
    about: { zh: "澀谷旁的寧靜小區，有時尚小店、咖啡店，以及著名的蔦屋書店 (T-Site)。", en: "A calm neighbourhood next to Shibuya with stylish boutiques, cafés and the well-known Tsutaya T-Site bookshop." },
    todo: [
      { zh: "在蔦屋書店 T-Site 看書、喝咖啡", en: "Browse books and have coffee at T-Site" },
      { zh: "逛橫街小店", en: "Wander the backstreet boutiques" },
      { zh: "步行前往中目黑或惠比壽", en: "Walk on to Nakameguro or Ebisu" }
    ],
    tips: [
      { zh: "由澀谷步行約 15 分鐘", en: "About 15 minutes on foot from Shibuya" }
    ]
  },
  ebisu: {
    about: { zh: "餐廳與酒吧林立的住宅區。惠比壽花園廣場冬季有大型聖誕燈飾。", en: "A residential area full of restaurants and bars. Yebisu Garden Place has big Christmas illuminations in winter." },
    todo: [
      { zh: "在惠比壽花園廣場欣賞聖誕燈飾", en: "Christmas lights at Yebisu Garden Place" },
      { zh: "在車站附近晚餐", en: "Dinner near the station" }
    ],
    tips: [
      { zh: "部分燈飾至 2 月 28 日；Baccarat 水晶吊燈展至 1 月 11 日", en: "Some lights until 28 Feb; the Baccarat chandelier is on until 11 Jan" },
      { zh: "由代官山步行前往亦很近", en: "Easy walk from Daikanyama" }
    ]
  },
  odaiba: {
    about: { zh: "東京灣上的人工島，有海濱公園、商場及彩虹橋夜景。", en: "Man-made island on Tokyo Bay with a seaside park, malls and night views of the Rainbow Bridge." },
    todo: [
      { zh: "在海濱公園欣賞彩虹橋夜景", en: "Rainbow Bridge night view from the seaside park" },
      { zh: "逛商場", en: "Browse the malls" },
      { zh: "與實物大小的高達合照", en: "Photo with the life-size Gundam statue" }
    ],
    tips: [
      { zh: "由豐洲乘百合海鷗號前往十分方便", en: "Easy on the Yurikamome line from Toyosu" }
    ]
  },
  shinbashi: {
    about: { zh: "酒店附近的上班族區，大街小巷都是居酒屋、燒鳥及拉麵小店，晚上十分熱鬧，價錢親民。", en: "The office-worker district by the hotel, packed with izakaya, yakitori and ramen spots. Lively at night and good value." },
    todo: [
      { zh: "在高架橋下的居酒屋晚餐", en: "Dinner at an izakaya under the railway arches" },
      { zh: "到 SL 廣場看舊蒸汽火車頭", en: "See the old steam locomotive in SL Square" }
    ],
    tips: [
      { zh: "由酒店步行數分鐘", en: "A few minutes' walk from the hotel" }
    ]
  },
  hibiya: {
    about: { zh: "東京中城日比谷是商場，冬季戶外設聖誕燈飾，對面是日比谷公園及皇居。商場與 THE BLOSSOM HIBIYA 是不同地點，步行約 10–15 分鐘（估計）。", en: "Tokyo Midtown Hibiya is a mall with Christmas lights outside in winter, opposite Hibiya Park and the Imperial Palace. It is separate from THE BLOSSOM HIBIYA, roughly a 10–15 minute walk away (estimate)." },
    todo: [
      { zh: "欣賞復仇者聯盟主題的八米高聖誕樹及四周燈飾街道（燈飾 16:00–23:00，聖誕樹展至 12 月 25 日）", en: "See the Avengers-themed eight-metre tree and the lit-up street around it (lights 16:00–23:00; the tree is up until 25 Dec)" },
      { zh: "音樂燈光表演在每個整點及半點開始，約 90 秒；20 日希望趕上 21:30 的一場", en: "Music-and-light sequences start on the hour and half-hour and last about 90 seconds; on the 20th we aim for the 21:30 one" },
      { zh: "6 樓空中花園可眺望皇居（非必到）", en: "The sixth-floor sky garden looks over the Imperial Palace (not a required stop)" }
    ],
    tips: [
      { zh: "21:30 為目標場次；表演每個整點及半點開始，非預約", en: "21:30 is the target show; sequences start on the hour and half-hour and are not reserved" },
      { zh: "在廣場約停留 20–30 分鐘，包括拍照及等候表演；表演時間並非預約，視乎晚餐進度", en: "Allow about 20–30 minutes at the plaza for photos and waiting for a sequence; sequences are not reserved and depend on how dinner goes" },
      { zh: "商場商店及手作市集約 20:00 關門，甜甜圈攤位約 20:30；晚上主要是看燈飾，不是購物", en: "The mall shops and craft market close around 20:00 and the donut stall around 20:30; the evening visit is for the lights, not shopping" }
    ],
    season: [
      { zh: "HIBIYA Magic Time Illumination：11 月 12 日至 2 月 28 日，16:00–23:00；復仇者聯盟主題聖誕樹展至 12 月 25 日。", en: "HIBIYA Magic Time Illumination: 12 Nov–28 Feb, 16:00–23:00; the Avengers-themed tree is up until 25 Dec." }
    ]
  },
  imperialbar: {
    about: { zh: "帝國酒店內的歷史酒吧，房間保留了法蘭克・洛伊・萊特 1923 年設計的帝國酒店的大谷石及陶土磚元素，適合安坐喝一杯。", en: "The Imperial Hotel's historic bar. The room incorporates original Ōya stone and terracotta from Frank Lloyd Wright's 1923 Imperial Hotel, a good place to sit down for a quiet drink." },
    todo: [
      { zh: "燈飾之後輕鬆坐下，喝一杯睡前酒或無酒精飲品（四人同行，可選）", en: "A relaxed seated nightcap or soft drink after the lights (all four together, optional)" }
    ],
    tips: [
      { zh: "20 日約 21:45–22:00 起前往，視乎行程進度", en: "On 20 Dec, head over from about 21:45–22:00, depending on progress" },
      { zh: "晚上不設預約，需即場候位，視乎座位；若已客滿或感到疲倦，便返回酒店", en: "No evening reservations, so it is walk-in and depends on seats; if it is full or you are tired, go back to the hotel" },
      { zh: "無酒精飲品每杯由 ¥1,400 起（含稅及服務費）；具體飲品以店內供應為準", en: "Soft drinks start from ¥1,400 including tax and service; the exact drinks depend on what the bar has" },
      { zh: "營業至午夜，最後點單 23:30", en: "Open until midnight, last orders 23:30" }
    ]
  },
  yoyogi: {
    about: { zh: "明治神宮旁的大型公園，許多東京人在此散步、跑步和遛狗。", en: "The big park beside Meiji Jingu, where Tokyo locals walk, jog and walk their dogs." },
    todo: [
      { zh: "欣賞湖景與大草地", en: "Enjoy the pond and the big lawns" }
    ],
    tips: [
      { zh: "與明治神宮相連，可在參拜後順道散步", en: "Joined to Meiji Jingu, so an easy walk after the shrine" }
    ]
  },
  kappabashi: {
    about: { zh: "位於淺草與上野之間、約 800 米長的廚具街，有逾百間店舖售賣日本刀具、陶瓷餐具、漆器及餐廳用的仿真食物模型。", en: "An 800-metre street of kitchenware shops between Asakusa and Ueno: Japanese knives, ceramics, lacquerware and the plastic food models restaurants display." },
    todo: [
      { zh: "選購日本廚刀，部分店舖可代刻名字", en: "Shop for Japanese kitchen knives; some shops engrave names" },
      { zh: "看看仿真食物模型，可買小型擺設作手信", en: "Browse the plastic food models; small ones make good gifts" },
      { zh: "陶瓷碗碟及筷子", en: "Ceramic bowls, plates and chopsticks" }
    ],
    tips: [
      { zh: "多數店舖約 10:00–17:00 營業，部分星期日休息", en: "Most shops open about 10:00–17:00; some close on Sundays" },
      { zh: "由淺草寺步行約 15 分鐘", en: "About 15 minutes on foot from Senso-ji" }
    ]
  },
  sumoclub: {
    about: { zh: "淺草的相撲表演：坐著觀看真正的相撲手示範並聽取講解，還可享用相撲火鍋 (chanko)。12 月沒有正式相撲比賽，這是表演節目。", en: "A seated sumo show in Asakusa with real wrestlers demonstrating and explaining, plus chanko hotpot. There are no official tournaments in December; this is a show." },
    todo: [
      { zh: "觀看相撲示範並聽取講解", en: "Watch the demonstration and explanation" },
      { zh: "享用相撲火鍋", en: "Eat chanko hotpot" },
      { zh: "與相撲手合照", en: "Photos with the wrestlers" }
    ],
    tips: [
      { zh: "約兩小時；須預約", en: "About two hours; booking required" }
    ]
  },
  sakecenter: {
    about: { zh: "位於西新橋的日本酒資訊中心，設有展覽和試飲吧檯，可品嚐日本各地的清酒及燒酎，就在酒店附近。", en: "The Japan Sake and Shochu Information Center in Nishi-Shimbashi, with displays and a tasting counter for sake and shochu from around Japan. Close to the hotel." },
    todo: [
      { zh: "品嚐數款清酒（每杯約 ¥100 起）", en: "Try a few sakes (tastings from about ¥100)" }
    ],
    tips: [
      { zh: "平日 10:00–18:00；週末及年底休息", en: "Weekdays 10:00–18:00; closed weekends and over New Year" },
      { zh: "免費入場；試飲及品酒套裝另付", en: "Free entry; tastings and flights are paid" }
    ]
  },
  oshino: {
    about: { zh: "位於富士山腳的小村莊，有八個由富士山融雪滲出的清澈泉池，以富士山為背景，並有茅草屋和小吃攤。", en: "A village at the foot of Mt Fuji with eight crystal-clear spring ponds fed by Fuji snowmelt, thatched houses, snack stalls, and the mountain behind." },
    todo: [
      { zh: "欣賞清澈見底的泉池", en: "See the ponds, clear to the bottom" },
      { zh: "拍攝富士山與茅草屋", en: "Photograph Fuji with the thatched houses" },
      { zh: "品嚐草餅、烤糰子等小吃", en: "Try kusamochi and grilled dango" }
    ],
    tips: [
      { zh: "距富士吉田旅館最近；早上人較少", en: "Closest to the Fujiyoshida hotel; quieter in the morning" },
      { zh: "觀光巴士班次不多，須預先查看時間", en: "Sightseeing buses are infrequent; check times ahead" }
    ]
  },
  fujiTerrace: {
    about: { zh: "富士山站 Q-STA 六樓的露天觀景台，可眺望富士山和列車。", en: "An open-air terrace above Fujisan Station with views of Mt Fuji and passing trains." },
    tips: [{ zh: "免費入場。看完風景可直接到同一大樓地庫一樓用膳。", en: "Free entry. Take the lift down to B1 of the same building for lunch." }]
  },
  fujisanstation: {
    about: { zh: "富士急行線的富士山站，位於富士吉田市。23 日乘富士回遊號在此抵達，24 日由此乘車返回新宿。", en: "Fujisan Station on the Fujikyu line, in Fujiyoshida. The Fuji Excursion arrives here on 23 Dec and leaves from here on 24 Dec." },
    todo: [
      { zh: "23 日 12:17 抵達（富士回遊 15 號，新宿 10:30 開出）", en: "Arrive at 12:17 on 23 Dec (Fuji Excursion 15, leaving Shinjuku at 10:30)" },
      { zh: "24 日 16:56 乘富士回遊 44 號返回新宿，18:48 抵達", en: "Leave at 16:56 on 24 Dec on Fuji Excursion 44, reaching Shinjuku at 18:48" }
    ],
    tips: [
      { zh: "24 日的回程車票須在 23 日於新宿取票；富士山站無法取票", en: "Collect the 24 Dec return tickets at Shinjuku on 23 Dec; Fujisan Station cannot issue them" },
      { zh: "抵達後致電 Bessho Sasa 可安排免費接送（13:00–18:00）", en: "After arriving, call Bessho Sasa to arrange its free pickup (13:00–18:00)" }
    ]
  },
  oishi: {
    about: { zh: "河口湖北岸的湖畔公園，步道平坦，可遠眺富士山。", en: "A lakeside park on the north shore of Lake Kawaguchi, with an easy flat promenade and a view of Mt Fuji." },
    todo: [
      { zh: "沿湖畔步道散步，拍攝富士山", en: "Stroll the lakeside promenade and photograph Mt Fuji" }
    ],
    tips: [
      { zh: "24 日包車行程的最後一站，約 45 分鐘", en: "The last stop of the 24 Dec car tour, about 45 minutes" },
      { zh: "冬天湖邊風大，請帶備保暖衣物", en: "It is windy by the lake in winter, so bring warm layers" }
    ]
  },
  kuroki: {
    about: { zh: "淺草橋的拉麵店，招牌是清淡的鹽味清湯塩そば，獲東京拉麵大賞 (TRY) 鹽味部門選出。", en: "A ramen shop in Asakusabashi known for shio soba, a light salt-seasoned clear broth chosen in TRY's shio category." },
    todo: [ { zh: "塩そば", en: "Shio soba" } ],
    tips: [ { zh: "不設預約，四人一起到場輪候", en: "No reservations; all four queue together" }, { zh: "附近是貴和製作所等手工藝材料店", en: "Kiwa and other craft-supply shops are nearby" } ]
  },
  maikagura: {
    about: { zh: "世田谷千歲船橋的拉麵店，以濃厚幼滑的雞白湯聞名，也有醬油拉麵。", en: "A ramen shop in Chitose-Funabashi, Setagaya, known for rich, creamy chicken paitan; it also serves shoyu ramen." },
    todo: [ { zh: "鶏白湯；想比較可另點醬油拉麵", en: "Chicken paitan; add a shoyu bowl to compare" } ],
    tips: [ { zh: "只有 11:00 一場可預約；提早 5–10 分鐘到", en: "Only the 11:00 sitting can be booked; arrive 5–10 minutes early" }, { zh: "付現金", en: "Pay in cash" } ]
  },
  vironShibuya: {
    about: { zh: "宇田川町法式麵包店樓上的法式小館，以法包著名。2 樓翻新期間座位減半（2026 年 11 月起）。", en: "A French brasserie above the bakery in Udagawacho, known for its baguettes. 2F is at half capacity during renovation (from Nov 2026)." },
    todo: [ { zh: "21 日 10:00 四人早餐，不設預約", en: "Walk-in breakfast for four at 10:00 on 21 Dec" } ],
    tips: [ { zh: "餐廳在 2 樓；人龍太長便在樓下麵包店買", en: "The restaurant is on 2F; if the queue is too long, buy from the bakery downstairs" }, { zh: "¥3,000 以上才收信用卡；不收 AlipayHK、Suica 或 PayPay", en: "Cards only for ¥3,000+; no AlipayHK, Suica or PayPay" }, { zh: "由八公像步行 7–8 分鐘；往 Scramble Square 約 10 分鐘", en: "7–8 minutes' walk from Hachikō; about 10 minutes to Scramble Square" } ]
  },
  hachiko: {
    about: { zh: "澀谷站前的忠犬八公銅像，旁邊就是全球最繁忙的十字路口之一。", en: "The bronze statue of the faithful dog Hachikō outside Shibuya Station, beside one of the world's busiest crossings." },
    todo: [ { zh: "與八公像合照", en: "A photo with Hachikō" }, { zh: "走一次十字路口", en: "Walk the Scramble Crossing" } ], tips: []
  },
  towerrecords: {
    about: { zh: "澀谷的大型唱片店，6 樓 TOWER VINYL 專售黑膠唱片。", en: "Shibuya's big record store; TOWER VINYL on 6F sells vinyl." },
    todo: [ { zh: "Ben 看黑膠唱片", en: "Vinyl for Ben" } ], tips: [ { zh: "Kith 及宮下公園就在旁邊", en: "Kith and Miyashita Park are next door" } ]
  },
  miyashita: {
    about: { zh: "建在天台公園下的商場，有時裝店、餐廳及 Kith。", en: "A mall beneath a rooftop park, with fashion, restaurants and Kith." },
    todo: [ { zh: "Kith（北館）", en: "Kith (North)" }, { zh: "天台公園", en: "The rooftop park" } ], tips: []
  },
  loft: {
    about: { zh: "宇田川町七層高的生活雜貨店，文具、化妝品及家品都有。", en: "A seven-floor lifestyle store in Udagawacho: stationery, beauty and homeware." },
    todo: [ { zh: "日本文具", en: "Japanese stationery" } ], tips: [ { zh: "每日營業至 21:00", en: "Open daily until 21:00" } ]
  },
  megadonki: {
    about: { zh: "宇田川町的大型唐吉訶德，零食、藥妝及手信一應俱全。", en: "The big Don Quijote in Udagawacho for snacks, pharmacy goods and souvenirs." },
    todo: [ { zh: "零食及手信", en: "Snacks and souvenirs" } ], tips: [ { zh: "購物滿額可退稅，帶備護照", en: "Bring passports for tax-free shopping" } ]
  },
  parco: {
    about: { zh: "澀谷的時裝及潮流商場，有任天堂及寶可夢專門店。", en: "Shibuya's fashion and pop-culture mall, with the Nintendo and Pokémon stores." },
    todo: [ { zh: "時裝及潮流店", en: "Fashion and pop-culture shops" } ], tips: [ { zh: "有時間才去", en: "Only if there's time" } ]
  },
  nishimura: {
    about: { zh: "道玄坂的水果甜品店，2 樓設座位。", en: "A fruit parlour on Dogenzaka with seating on 2F." },
    todo: [ { zh: "水果芭菲", en: "Fruit parfait" } ], tips: [ { zh: "即場入座；人龍長便略過", en: "Walk in; skip it if the line is long" } ]
  },
  suzukien: {
    about: { zh: "淺草的老茶舖，雪糕有七種抹茶濃度可選。", en: "An old Asakusa tea shop whose gelato comes in seven matcha strengths." },
    todo: [ { zh: "抹茶雪糕，由淡到最濃的 No.7", en: "Matcha gelato, from mild to the strongest No. 7" } ], tips: [ { zh: "11:00 起；人龍短才去", en: "From 11:00; only if the line is short" } ]
  },
  pierreherme: {
    about: { zh: "青山的法式甜點店，以馬卡龍著名。", en: "The Aoyama shop of the French pâtissier, known for macarons." },
    todo: [ { zh: "馬卡龍", en: "Macarons" } ], tips: [ { zh: "聖誕期間存貨視乎當日", en: "Christmas stock varies" } ]
  },
  lamaison: {
    about: { zh: "丸之內的法式朱古力店。", en: "The Marunouchi shop of the French chocolatier." },
    todo: [ { zh: "朱古力外帶", en: "Chocolates to take away" } ], tips: []
  },
  asako: {
    about: { zh: "世田谷等等力的甜點店，設預約制的現造甜點座位。", en: "A pâtisserie in Todoroki, Setagaya, with a reservation-only counter for plated desserts made to order." },
    todo: [ { zh: "可查詢 Poire（¥5,720，連茶）", en: "Ask about the Poire (¥5,720 with tea)" } ],
    tips: [ { zh: "Noël 含酒精", en: "The Noël contains alcohol" }, { zh: "預付；3–2 天前取消收 50%，前一天及當天收全費", en: "Prepaid; cancelling 3–2 days before costs 50%, the day before or on the day 100%" } ]
  },
  sakurai: {
    about: { zh: "本町通小池時計店附近的吉田烏冬老店，入選 2024 年食べログ東日本烏冬百名店。", en: "A Yoshida udon shop just off Honcho Street by Koike Clock Shop. A 2024 Tabelog Udon East Top 100 pick." },
    todo: [ { zh: "熱湯烏冬配椰菜和油揚", en: "Hot udon with cabbage and fried tofu" } ],
    tips: [ { zh: "只收現金。星期一至六 10:00–14:30，售完即止。", en: "Cash only. Mon–Sat 10:00–14:30 or until sold out." } ]
  },
  togawa: {
    about: { zh: "富士山站 Q-STA 地庫的吉田烏冬店；吉田烏冬麵條粗而有嚼勁，是富士吉田的地道食物。", en: "A Yoshida udon counter in the basement of Q-STA at Fujisan Station. Yoshida udon is thick and chewy, Fujiyoshida's local dish." },
    todo: [ { zh: "吉田烏冬", en: "Yoshida udon" } ], tips: [ { zh: "不設預約", en: "No booking" } ]
  },
  onda: {
    about: { zh: "河口湖一帶的薄餅店。", en: "A pizzeria near Lake Kawaguchi." },
    todo: [ { zh: "拿坡里薄餅", en: "Neapolitan pizza" } ], tips: [ { zh: "由富士山站往返須額外乘的士", en: "Extra taxi rides needed from Fujisan Station" } ]
  },
  sanrokuen: {
    about: { zh: "河口湖的爐端燒餐廳，圍着地爐燒炭火串燒，亦有餺飥。", en: "A Kawaguchiko irori restaurant: charcoal skewers grilled around a sunken hearth, plus hōtō." },
    todo: [ { zh: "炭火串燒", en: "Charcoal-grilled skewers" }, { zh: "餺飥", en: "Hōtō" } ],
    tips: [ { zh: "電話 0555-73-1000", en: "Phone 0555-73-1000" }, { zh: "滿座便改到ほうとう不動 河口湖本店或小作 河口湖店", en: "If full, Hōtō Fudō main branch or Kosaku Kawaguchiko" } ]
  },
  hanaterasu: {
    about: { zh: "大石公園旁的小型商店街，有本地甜點、手工藝品及手信。", en: "A small row of shops next to Oishi Park with local sweets, crafts and gifts." },
    todo: [ { zh: "本地甜點及手信", en: "Local sweets and gifts" } ], tips: []
  },
  lawsonkawaguchiko: {
    about: { zh: "河口湖站前的便利店，富士山就在屋頂後方，是有名的拍照位置。", en: "The convenience store by Kawaguchiko Station, with Mt Fuji rising behind its roof: a well-known photo spot." },
    todo: [ { zh: "買飲品小食", en: "Drinks and snacks" } ], tips: [ { zh: "只在准許的地方拍照，不要站在馬路上", en: "Take photos only where allowed, never from the road" } ]
  },
  shinobazu: {
    about: { zh: "上野公園內的大池塘，池中小島上有供奉弁財天的弁天堂。", en: "The large pond in Ueno Park, with Bentendō, a temple to the goddess Benzaiten, on its island." },
    todo: [ { zh: "沿池邊短程散步", en: "A short stroll by the water" }, { zh: "過堤道到弁天堂", en: "Cross the causeway to Bentendō" } ], tips: [ { zh: "不用繞池一周；11:40 前往 JR 上野站", en: "No need to walk the full loop; head for JR Ueno by 11:40" } ]
  },
  tamashii: {
    about: { zh: "萬代 TAMASHII NATIONS 的旗艦店，展示及出售模型及可動人偶。", en: "Bandai's TAMASHII NATIONS flagship, showing and selling figures and collectibles." },
    todo: [ { zh: "看模型及可動人偶展品", en: "Browse the figure displays" } ], tips: [ { zh: "近秋葉原站電氣街口；13:45 乘的士往雷門", en: "Near Akihabara's Electric Town exit; take a taxi to Kaminarimon at 13:45" } ]
  },
  gokan: {
    about: { zh: "池袋的拉麵店，只接受預約，八個座位。", en: "A reservation-only ramen counter in Ikebukuro with eight seats." },
    todo: [ { zh: "鹽味或醬油拉麵", en: "Shio or shoyu ramen" } ],
    tips: [ { zh: "池袋站東口步行約 15 分鐘；提早十分鐘到", en: "About 15 minutes on foot from Ikebukuro East Exit; arrive ten minutes early" }, { zh: "只收現金，備千圓紙幣", en: "Cash only; bring ¥1,000 notes" }, { zh: "遲到或當作取消；24 小時內取消每位收 ¥2,000", en: "Arriving late may count as cancelling; cancelling within 24 hours costs ¥2,000 each" } ]
  },
  jiku: {
    about: { zh: "高井戶的塩そば店，湯底為清澈金黃的海鮮昆布湯。", en: "A shio soba shop in Takaido with a clear golden seafood and kelp broth." },
    todo: [ { zh: "特製塩そば", en: "Tokusei shio soba" }, { zh: "裏醤油只在星期五至日供應", en: "Ura shoyu, Friday to Sunday only" } ],
    tips: [ { zh: "高井戶站步行約 12 分鐘", en: "About 12 minutes on foot from Takaido Station" }, { zh: "到店後向職員報上姓名；八個座位，每輪 30 分鐘", en: "Give your name to the staff on arrival; eight seats, 30 minutes a sitting" }, { zh: "年底營業日須先確認", en: "Confirm year-end opening first" } ]
  },
  kabukihall: {
    about: { zh: "東急歌舞伎町大廈 2 樓的美食及娛樂大堂，以日本祭典為主題，霓虹燈裝飾，各攤檔售賣日本各地小食。", en: "A food and entertainment hall on 2F of Tokyu Kabukicho Tower, styled as a Japanese festival with neon décor and stalls of food from around Japan." },
    todo: [ { zh: "看節日裝飾、拍照或喝一杯", en: "Festive décor, photos or a drink" } ],
    tips: [ { zh: "由 JR 新宿站東口步行前往", en: "Walk from the East Exit of JR Shinjuku Station" }, { zh: "Hotel Gracery 的哥斯拉頭像就在附近", en: "The Godzilla Head at Hotel Gracery is nearby" } ]
  },
  suzuya: {
    about: { zh: "新宿的炸豬排茶漬飯老店。", en: "A long-running Shinjuku restaurant known for tonkatsu chazuke." },
    todo: [ { zh: "炸豬排茶漬飯", en: "Tonkatsu chazuke" } ], tips: []
  },
  mentsudan: {
    about: { zh: "西新宿的自助式讚岐烏冬店，簡單快捷。", en: "A casual, quick Sanuki udon shop on the west side of Shinjuku." },
    todo: [ { zh: "讚岐烏冬及天婦羅", en: "Sanuki udon and tempura" } ], tips: []
  },
  funabashiya: {
    about: { zh: "新宿的天婦羅老店。", en: "A long-established tempura restaurant in Shinjuku." },
    todo: [ { zh: "天婦羅定食", en: "Tempura set" } ], tips: [ { zh: "20:30 截單", en: "Last order 20:30" } ]
  },
  banban: {
    about: { zh: "歌舞伎町地庫的雞肉串燒店，35 個座位。", en: "A basement chicken yakitori bar in Kabukicho with 35 seats." },
    todo: [ { zh: "雞肉串燒", en: "Chicken yakitori" } ], tips: [ { zh: "只限即場，不設預約", en: "Walk-in only" } ]
  },
  ucchan: {
    about: { zh: "思出橫丁的豬內臟串燒小店，25 個座位。", en: "A small pork-offal skewer bar in Omoide Yokocho with 25 seats." },
    todo: [ { zh: "豬內臟串燒", en: "Pork offal skewers" } ], tips: [ { zh: "只限即場，不設預約", en: "Walk-in only" } ]
  },
  shima: {
    about: { zh: "西新宿五丁目的醬油拉麵店，只接受預約。", en: "A shoyu ramen shop in Nishi-Shinjuku-gochome; reservations only." },
    todo: [ { zh: "醤油らぁ麺；看看當日的雲吞配料", en: "Shoyu ramen; check the day's wonton toppings" } ],
    tips: [ { zh: "湯底含蝦", en: "The stock contains shrimp" }, { zh: "前一天 08:00（日本）開放預約；週末休息；取消連手續費每位 ¥2,390", en: "Bookings open the day before at 08:00 Japan time; closed at weekends; cancelling costs ¥2,390 per person including fees" } ]
  },
  morethan: {
    about: { zh: "西新宿 Hotel The Knot 地面層的麵包店，早上 8 時開門。", en: "A bakery on the ground floor of Hotel The Knot in Nishi-Shinjuku, open from 8am." },
    todo: [ { zh: "出發往明治神宮前吃早餐", en: "Breakfast before heading to Meiji Jingu" } ],
    tips: [ { zh: "由日比谷需要繞道前往；如去，明治神宮順延開始", en: "A detour from Hibiya; if we go, Meiji Jingu starts later" } ]
  },
  seeen: {
    about: { zh: "原宿神宮前的新建築，外牆設計獨特，內部用作展覽空間。", en: "A new building in Jingumae, Harajuku, with a distinctive facade; inside is an exhibition space." },
    todo: [ { zh: "在街上欣賞建築外觀", en: "See the building from the street" } ],
    tips: [ { zh: "地址：神宮前 6-1-7", en: "Address: 6-1-7 Jingumae" }, { zh: "能否入內視乎當時的展覽", en: "Whether you can go inside depends on the exhibition" } ]
  },
  timburton: {
    about: { zh: "豐洲 CREVIA BASE Tokyo 的沉浸式展覽，走進 Tim Burton 電影的奇幻世界。", en: "An immersive exhibition at CREVIA BASE Tokyo in Toyosu, walking through the worlds of Tim Burton's films." },
    todo: [ { zh: "John 與 Vanjai 參觀展覽", en: "John and Vanjai visit the exhibition" } ],
    tips: [
      { zh: "28 日 19:00 入場，兩位，未訂票", en: "19:00 entry on 28 Dec for two; not booked" },
      { zh: "目標 18:45 到達", en: "Aim to arrive by 18:45" }
    ]
  },
  hamarikyuTl: {
    about: { zh: "teamLab 在濱離宮恩賜庭園的夜間戶外展覽，把江戶時代的庭園化為光影作品。", en: "teamLab's night-time outdoor exhibition in Hama-rikyu Gardens, turning the Edo-period garden into light artworks." },
    todo: [ { zh: "晚餐前在庭園散步看光影作品", en: "A walk through the lit garden before dinner" } ],
    tips: [
      { zh: "由大手門入場；門票按半小時時段發售，時段是加入排隊的時間", en: "Enter at Otemon Gate; tickets are sold in half-hour slots, which tell you when to join the entry queue" },
      { zh: "22 日 18:00–18:30 入場，四人，已訂票；約 19:30 離開往銀座晚餐", en: "Entry 18:00–18:30 on 22 Dec for all four, booked; leave about 19:30 for dinner in Ginza" },
      { zh: "開放至 21:15", en: "Open until 21:15" }
    ]
  },
  sawamura: {
    about: { zh: "新宿 NEWoMan 2 樓的麵包店兼餐廳，位於新南口外。", en: "A bakery and restaurant on NEWoMan 2F, just outside Shinjuku's New South Gate." },
    todo: [ { zh: "乘富士回遊前吃早餐", en: "Breakfast before the Fuji Excursion" } ],
    tips: [ { zh: "09:30 最後點餐；排隊的話便買外帶", en: "Last orders 09:30; take away if there's a queue" }, { zh: "預留時間在上車前取 24 日回程車票", en: "Leave time to collect the 24 Dec return tickets before boarding" } ]
  },
  berrick: {
    about: { zh: "橫濱山手的元町公園一帶保留多座西洋館，貝里克廳是其中最大的一座，附近還有艾利斯曼邸及山手 234 番館。", en: "Motomachi Park in Yokohama's Yamate area is surrounded by Western-style houses; Berrick Hall is the largest, with the Ehrismann Residence and Yamate 234 nearby." },
    todo: [ { zh: "參觀貝里克廳及附近西洋館", en: "Visit Berrick Hall and the houses nearby" } ],
    tips: []
  },
  shibuyaSky: {
    about: { zh: "澀谷 Scramble Square 頂層的露天觀景台，高約 229 米，可俯瞰澀谷十字路口及整個東京。", en: "An open-air rooftop deck on top of Shibuya Scramble Square, about 229m up, looking down on the Scramble Crossing and across Tokyo." },
    todo: [
      { zh: "在頂層露天觀景台看東京全景", en: "Take in the Tokyo panorama from the open-air rooftop" },
      { zh: "在轉角位置俯瞰澀谷十字路口", en: "Look straight down on the Scramble Crossing from the corner" }
    ],
    tips: [
      { zh: "入口在 Scramble Square 14 樓，請提早到達", en: "The entrance is on 14F of Scramble Square; arrive early" },
      { zh: "門票按時段發售，21 日的門票於兩星期前開售", en: "Tickets are sold by time slot; 21 Dec tickets go on sale two weeks before" },
      { zh: "天氣惡劣時露天觀景台可能關閉；日落約 16:30", en: "The rooftop may close in bad weather; sunset is around 16:30" }
    ]
  },
  bia: {
    about: { zh: "泰日創意料理餐廳，位於乃木坂／西麻布一帶。", en: "A creative Thai-Japanese restaurant in the Nogizaka / Nishi-Azabu area." },
    todo: [
      { zh: "主廚品嚐套餐，在包廂用餐", en: "The chef's tasting course, in a private room" }
    ],
    tips: [
      { zh: "26 日 20:30，四人，已訂位", en: "20:30 on 26 Dec for all four; reserved" },
      { zh: "地址：六本木 7-3-21 北山大樓 2 樓（乃木坂站附近）", en: "Address: Kitayama Building 2F, 7-3-21 Roppongi (near Nogizaka Station)" },
      { zh: "價錢、付款方式及取消條款尚待確認", en: "Price, payment and cancellation terms are still to be confirmed" },
      { zh: "約 19:45 由新宿乘的士或鐵路前往", en: "Leave Shinjuku around 19:45 by taxi or train" }
    ]
  },
  honcho: {
    about: { zh: "富士吉田的老街，筆直街道盡頭正對富士山，是常見的明信片景色。", en: "An old street in Fujiyoshida that runs straight towards Mt Fuji, a classic postcard view." },
    todo: [
      { zh: "站在人行道上，拍攝富士山與老店招牌", en: "Photograph Mt Fuji above the old shopfronts" }
    ],
    tips: [
      { zh: "由下吉田觀光案內所出發，沿本町通步行。請勿走到車道上拍照。", en: "Start at Shimoyoshida Tourist Information Center. Stay on the pavement for photos." }
    ]
  },
  chureito: {
    about: { zh: "新倉山淺間公園內的五重塔，可同時拍到塔與富士山，是富士山最著名的景色之一。", en: "The five-storey pagoda in Arakurayama Sengen Park, framed with Mt Fuji in one of the mountain's most famous views." },
    todo: [
      { zh: "在觀景台拍攝五重塔與富士山", en: "Photograph the pagoda with Mt Fuji from the viewing deck" }
    ],
    tips: [
      { zh: "由山腳到塔約 400 級樓梯，另有較緩的斜路", en: "About 400 steps from the bottom to the pagoda, with a gentler sloping path as well" },
      { zh: "如不想爬樓梯，可改去河口湖大石公園", en: "If the stairs are too much, the Oishi Park lakeside at Lake Kawaguchi is a flat choice" }
    ]
  },
  yamanaka: {
    about: { zh: "富士五湖中最大的湖，湖面開闊，晴天可看到完整富士山倒影；平野、長池一帶較適合短暫下車拍照。", en: "The largest of the Fuji Five Lakes, with open water and full Fuji reflections on a clear day. Hirano and Nagaike are good for a short photo stop." },
    todo: [
      { zh: "在湖邊拍攝富士山倒影", en: "Photograph Fuji reflected in the lake" },
      { zh: "沿湖邊短步行，喝熱飲取暖", en: "Take a short lakeside walk and warm up with a hot drink" }
    ],
    tips: [
      { zh: "由 Bessho Sasa 出發比河口湖更順；冬天風大，停留 45–60 分鐘已足夠", en: "A more natural drive from Bessho Sasa than Kawaguchiko; winter wind can be strong, so 45–60 minutes is enough" },
      { zh: "湖上約有 60 隻常駐的天鵝，在平野、長池一帶有機會看到；天鵝造型遊覽船 12 月至 2 月停航", en: "About 60 resident swans live on the lake and are often seen around Hirano and Nagaike; the swan-shaped sightseeing boat is suspended December to February" }
    ]
  },
  kawaguchiko: {
    about: { zh: "富士五湖之一，在湖邊遠眺富士山是最經典的明信片景色。", en: "One of the Fuji Five Lakes; Fuji across the water is the classic postcard view." },
    todo: [
      { zh: "在湖邊散步遠眺富士山", en: "Lakeside walk with Fuji views" },
      { zh: "乘纜車登上天上山公園", en: "Ropeway up to Tenjo-yama Park" },
      { zh: "乘坐遊覽船", en: "Take a lake cruise" }
    ],
    tips: [
      { zh: "冬季早上最容易看見富士山", en: "Winter mornings give the clearest Fuji views" },
      { zh: "北岸的大石公園湖畔步道平坦，適合輕鬆散步", en: "The Oishi Park promenade on the north shore is flat and easy to walk" }
    ]
  },
  senkyaku: {
    about: { zh: "豐洲市場旁新開的江戶風美食街及溫泉設施，專為遊客而設。8 樓設有免費足湯，可一邊泡腳一邊看海。", en: "The new Edo-style food street and hot-spring complex beside Toyosu Market, built for visitors. The free 8th-floor footbath has bay views." },
    todo: [
      { zh: "8 樓免費足湯", en: "Free footbath on the 8th floor" },
      { zh: "逛江戶風美食街，如有興趣可隨意品嚐", en: "Stroll the Edo-style food street and snack on whatever appeals" }
    ],
    tips: [
      { zh: "大型溫泉須另行收費；足湯免費", en: "The main spa charges admission; the footbath is free" },
      { zh: "市場休市日照常開放", en: "Open even when the market is closed" }
    ]
  },
  uogashi: {
    about: { zh: "築地場外市場內一棟兩層高的建築，由批發商經營的生鮮賣場，早上 9 時起開放一般遊客參觀選購。", en: "A two-storey building inside Tsukiji Outer Market where professional buyers shop for seafood and dry goods; visitors can browse too." },
    todo: [
      { zh: "逛生鮮海鮮攤位", en: "Browse the professional seafood stalls" },
      { zh: "樓上設有食堂", en: "There's a canteen upstairs" }
    ],
    tips: [
      { zh: "早上 9 時前以專業買手優先", en: "Professional buyers have priority before 9:00" }
    ]
  },
  artaquarium: {
    about: { zh: "位於銀座三越內的金魚美術館：數千條真金魚配合燈光與藝術裝置，十分漂亮，非常適合拍照。", en: "A goldfish art museum inside Ginza Mitsukoshi: thousands of live goldfish in lit art installations. Beautiful and very photogenic." },
    todo: [
      { zh: "慢慢欣賞金魚燈光裝置", en: "Wander through the lit goldfish installations" },
      { zh: "拍照", en: "Take photos" }
    ],
    tips: [
      { zh: "10:00–19:00（18:00 最後入場）；網上購票約 ¥2,500", en: "10:00–19:00 (last entry 18:00); about ¥2,500 online" },
      { zh: "年底假期時間須再確認", en: "Check holiday hours near the date" }
    ]
  },
  dawn: {
    about: { zh: "日本橋的機械人咖啡店：店員是 OriHime 機械人，由因身體原因不便外出的人士在家中遙控，與顧客交談，並非 AI。", en: "A robot café in Nihonbashi whose OriHime robot staff are remotely piloted by people who find it hard to leave home. Real people, not AI." },
    todo: [
      { zh: "點一杯飲品，與機械人店員聊天", en: "Have a drink and chat with the robot staff" },
      { zh: "預約 OriHime Diner 可一邊用餐一邊與專屬遙控員交談", en: "Book the OriHime Diner for a meal with your own pilot" }
    ],
    tips: [
      { zh: "直接入場約 ¥2,200（含一杯飲品）；Diner 約 ¥5,500", en: "Walk-in about ¥2,200 with a drink; the Diner about ¥5,500" },
      { zh: "約一至兩小時", en: "Allow one to two hours" }
    ]
  },
  besshosasa: {
    about: { zh: "富士吉田的溫泉旅館，可眺望富士山。我們在此住一晚：下午泡溫泉、小酌、享用晚餐，翌日早餐後才離開。", en: "An onsen ryokan in Fujiyoshida with Mt Fuji views. One night: an afternoon soak, a little wine and dinner, then breakfast before checking out." },
    todo: [
      { zh: "泡溫泉", en: "Soak in the hot spring" },
      { zh: "眺望富士山", en: "Take in the Fuji view" },
      { zh: "旅館晚餐及早餐", en: "Dinner and breakfast at the ryokan" }
    ],
    tips: [
      { zh: "天氣晴朗時，可從客房或露天浴池眺望富士山。", en: "On clear days you can see Mt Fuji from the room or open-air bath." }
    ]
  },
  blossom: {
    about: { zh: "位於新橋與日比谷之間的酒店，鄰近 JR 新橋站及內幸町站，前往銀座、築地、豐洲都很方便。暫定入住，尚未正式預訂。", en: "Hotel between Shinbashi and Hibiya, near JR Shinbashi and Uchisaiwaicho stations, handy for Ginza, Tsukiji and Toyosu. Our likely Tokyo base, not booked yet." },
    todo: [],
    tips: [
      { zh: "入住 15:00；退房 11:00", en: "Check-in 15:00; check-out 11:00" }
    ]
  },
  ushigoroshinjuku: {
    about: { zh: "高級和牛燒肉，由店員代為燒烤。這是 Vanjai 所選銀座店的新宿分店，方便新宿購物後用餐。", en: "Upscale wagyu yakiniku, grilled for you by the staff. The Shinjuku branch of Vanjai's Ginza pick, handy after shopping in Shinjuku." },
    todo: [],
    tips: [
      { zh: "尚未訂位；新宿分店的地址及套餐請以官網為準", en: "Not booked; check the official site for the Shinjuku branch's address and courses" }
    ]
  },

  // Restaurant cards: short, decision-friendly descriptions for the itinerary.
  asakusaObservation: {
    about: { zh: "雷門對面由隈研吾設計的遊客中心，8 樓設免費展望台。", en: "The Kengo Kuma-designed tourist centre opposite Kaminarimon, with a free 8th-floor viewing terrace." },
    todo: [
      { zh: "俯瞰仲見世通及淺草寺，遠望晴空塔", en: "Look down on Nakamise and Senso-ji, with the Skytree beyond" }
    ],
    tips: [
      { zh: "免費入場；早上人較少", en: "Free; quieter in the morning" }
    ]
  },
  asakusaUnderground: {
    about: { zh: "1955 年開業、日本最古老的地下商店街之一，懷舊的小食店及小店。", en: "Opened in 1955 and one of Japan's oldest underground shopping streets, with retro food counters and small shops." },
    todo: [
      { zh: "短逛懷舊通道，感受昭和氣氛", en: "A short walk through the retro arcade's Showa-era feel" }
    ],
    tips: [
      { zh: "地方細小，約 15–20 分鐘已足夠", en: "It's small; 15–20 minutes is plenty" }
    ]
  },
  ramenmuseum: {
    about: { zh: "以昭和時代街景佈置的拉麵主題館，集合日本各地的名店。", en: "A ramen theme hall styled as a Showa-era street, gathering famous shops from around Japan." },
    todo: [
      { zh: "點幾間店的小碗拉麵比較口味", en: "Order small bowls from a few shops to compare styles" },
      { zh: "逛懷舊街景及小賣店", en: "Wander the retro streetscape and shops" }
    ],
    tips: [
      { zh: "入場另付門票；假日排隊較長", en: "Separate entry ticket; queues are longer on holidays" }
    ]
  },
  cupnoodles: {
    about: { zh: "介紹即食麵發明人安藤百福的博物館，可親手設計自己的杯麵。", en: "A museum about Momofuku Ando, inventor of instant noodles, where you can design your own cup noodles." },
    todo: [
      { zh: "My CUPNOODLES Factory：畫杯、揀湯底及配料", en: "My CUPNOODLES Factory: decorate a cup and pick the soup and toppings" },
      { zh: "參觀即食麵歷史展區", en: "See the instant noodle history displays" }
    ],
    tips: [
      { zh: "My CUPNOODLES Factory 須預約時段", en: "My CUPNOODLES Factory needs a timed booking" }
    ]
  },
  sushiyu: {
    about: { zh: "銀座一丁目的壽司店，位於 VORT 銀座 briller 8 樓。", en: "A sushi restaurant in Ginza 1-chome, on the 8th floor of VORT Ginza briller." },
    todo: [
      { zh: "品嚐壽司（套餐內容及價錢尚未有資料）", en: "Sushi (the course and price are not yet known)" }
    ],
    tips: [
      { zh: "21 日 17:30，Ben 與 Christine 兩位，已訂位", en: "17:30 on 21 Dec for Ben and Christine, two people; booked" },
      { zh: "餐廳資料列明每節約兩小時，預計用餐至約 19:30", en: "The restaurant's listing describes two-hour sittings, so expect to finish around 19:30" },
      { zh: "地址：銀座 1-14-6 VORT 銀座 briller 8 樓；座位安排、付款方式及取消條款待確認", en: "Address: VORT Ginza briller 8F, 1-14-6 Ginza. Seating, payment and cancellation terms are still to be confirmed" }
    ]
  },
  kitafuku: {
    about: { zh: "銀座的螃蟹專門店，以活蟹即場處理，冬季供應松葉蟹全蟹套餐。", en: "A crab specialist in Ginza that prepares live crab to order; in winter it serves a whole Matsuba snow crab course." },
    todo: [
      { zh: "冬季活松葉蟹多道菜套餐，一隻蟹以多種煮法上桌", en: "The winter live Matsuba crab course, one crab served several ways" }
    ],
    tips: [
      { zh: "已訂 22 日 20:30 四人；冬季活松葉蟹套餐每位 ¥55,000，另加 10% 服務費", en: "Booked for four at 20:30 on 22 Dec; winter live Matsuba crab course ¥55,000 pp plus 10% service" },
      { zh: "訂位時已登記信用卡，但在店內付款；最終價錢或按當日蟹價調整", en: "A card was registered to book, but payment is at the restaurant; the final price may rise with the day's crab price" },
      { zh: "地址：銀座 7-4-5 745 大廈 3 樓", en: "Address: 745 Bldg 3F, 7-4-5 Ginza" }
    ]
  },
  ushigoro: {
    about: { zh: "銀座的高級和牛燒肉，店員在私人房間內代客燒肉；氣氛安靜，適合四人慶祝晚餐。", en: "Premium wagyu yakiniku in Ginza. A grill master cooks the meat for you in a private room, making it a polished choice for a four-person celebration." },
    todo: [
      { zh: "品嚐店員代烤的稀有和牛部位", en: "Try rare wagyu cuts grilled by the staff" },
      { zh: "配搭清酒或葡萄酒", en: "Pair the tasting course with sake or wine" }
    ],
    tips: [
      { zh: "三人或以上的訂位用餐時限為 2.5 小時", en: "Parties of three or more have a 2.5-hour seating limit" },
      { zh: "已訂 20 日 18:30 四人，Q 套餐每位 ¥22,500，已預付", en: "Booked for four at 18:30 on 20 Dec; Q course ¥22,500 pp, prepaid" },
      { zh: "地址：銀座 7-7-7 777 大廈 6 樓", en: "Address: 777 Bldg 6F, 7-7-7 Ginza" }
    ]
  },
  icho: {
    about: { zh: "台場 Grand Nikko Tokyo 的 30 樓鐵板燒，可一邊看東京灣一邊由廚師即席煎煮。", en: "A 30th-floor teppanyaki restaurant at Grand Nikko Tokyo Daiba, with Tokyo Bay views and a chef cooking in front of you." },
    todo: [
      { zh: "觀看廚師在鐵板前即席烹調", en: "Watch the chef cook at the hot plate" },
      { zh: "享用和牛及海鮮套餐，欣賞灣景", en: "Enjoy wagyu and seafood with the bay view" }
    ],
    tips: [
      { zh: "晚餐約 ¥28,000–35,000／位，含稅及服務費；通常 17:30–21:30", en: "Dinner is roughly ¥28,000–35,000 per person including tax and service; usually 17:30–21:30" },
    ]
  },
  largent: {
    about: { zh: "霞關的現代法國菜餐廳，菜式以法國技法配合日本季節食材；聖誕期間有特別套餐。", en: "Modern French cooking in Kasumigaseki, using French technique with Japanese seasonal ingredients. A dedicated Christmas menu runs in December." },
    todo: [
      { zh: "聖誕限定品嚐套餐", en: "Try the Christmas tasting menu" },
      { zh: "餐後步行到日比谷／丸之內看燈飾", en: "Walk toward Hibiya or Marunouchi lights afterwards" }
    ],
    tips: [
      { zh: "25 日 19:30，四人，已訂位；聖誕套餐每位 ¥28,600（未計服務費）", en: "19:30 on 25 Dec for all four; booked. Christmas menu ¥28,600 per person before service" },
      { zh: "地址：霞關 3-2-6 東京俱樂部大樓 2 樓", en: "Address: Tokyo Club Building 2F, 3-2-6 Kasumigaseki" }
    ]
  },
  sezanne: {
    about: { zh: "東京站四季酒店內的高級法國菜，以日本季節食材、精準醬汁和精緻甜點見長；屬於非常正式的慶祝餐。", en: "A very high-end French restaurant at the Four Seasons Marunouchi, known for seasonal Japanese ingredients, precise sauces and polished desserts. Best treated as a formal celebration meal." },
    todo: [
      { zh: "主廚品嚐套餐", en: "Take the chef's tasting menu" },
      { zh: "順道看東京站及丸之內燈飾", en: "Pair it with Tokyo Station and Marunouchi lights" }
    ],
    tips: [
      { zh: "約 ¥60,000–80,000／位；星期一、二休息，男士須穿外套", en: "Roughly ¥60,000–80,000 per person; closed Mondays and Tuesdays, jacket required for men" },
      { zh: "日期待定；尚未訂位", en: "Date to be set; not booked" }
    ]
  },
  unis: {
    about: { zh: "虎之門 Hills 的 8 席吧枱創意法國菜；每位客人近距離看廚房，菜式偏實驗性和季節感。", en: "An eight-seat counter in Toranomon Hills serving inventive French cuisine. Everyone sits close to the kitchen, so it feels intimate and experimental." },
    todo: [
      { zh: "近距離觀看廚師完成每道菜", en: "Watch the team finish the tasting menu at close range" },
      { zh: "可選配葡萄酒", en: "Add a wine pairing if desired" }
    ],
    tips: [
      { zh: "約 ¥50,000–60,000／位；完全預約制，只有 8 席", en: "Roughly ¥50,000–60,000 per person; reservation only, just eight seats" },
      { zh: "通常星期日、一休息；22 日安排前須先確認開門日", en: "Usually closed Sunday and Monday; confirm the holiday opening before using it on the 22nd" }
    ]
  },
  leffervescence: {
    about: { zh: "南青山的法國菜，以日本食材和發酵、季節變化為主題；環境像一座安靜的住宅，適合把表參道日延伸成晚餐。", en: "A calm Minami-Aoyama French restaurant built around Japanese ingredients, fermentation and the seasons. Its quiet residential setting pairs naturally with an Omotesando day." },
    todo: [
      { zh: "預留時間享用完整品嚐套餐", en: "Set aside time for the full tasting menu" },
      { zh: "由表參道步行前往（約 12 分鐘）", en: "Walk from Omotesando (about 12 minutes)" }
    ],
    tips: [
      { zh: "約 ¥60,000–80,000／位，另收 15% 服務費；星期日、一休息", en: "Roughly ¥60,000–80,000 per person plus 15% service; closed Sunday and Monday" },
      { zh: "22 日（星期二）晚上營業時間待確認；尚未訂位", en: "Confirm holiday opening before considering 22 Dec; not booked" }
    ]
  },
  azur: {
    about: { zh: "西麻布的法國菜，適合在六本木／麻布台一帶活動後用餐；聖誕週會換成節日套餐。", en: "A French restaurant in Nishiazabu, convenient after Roppongi or Azabudai. It switches to a special festive menu over Christmas week." },
    todo: [
      { zh: "季節品嚐套餐", en: "Choose the seasonal tasting menu" },
      { zh: "由六本木乘的士約 5 分鐘", en: "Take a short taxi from Roppongi to Nishiazabu" }
    ],
    tips: [
      { zh: "聖誕套餐約 ¥41,800，另加 10% 服務費及稅；星期一通常休息", en: "Festive course about ¥41,800 before 10% service and tax; normally closed Mondays" },
      { zh: "22 日由淺草或清酒中心乘的士前往，須預留轉車時間", en: "On the 22nd, take a taxi from Asakusa or the sake centre; allow transfer time" }
    ]
  },
  maz: {
    about: { zh: "紀尾井町的秘魯創意菜，以秘魯不同地區的食材和生態設計品嚐套餐；是 John 與 Vanjai 兩人的特別晚餐。", en: "Creative Peruvian tasting in Kioicho, tracing ingredients and ecosystems from across Peru. A strong special-occasion dinner for John and Vanjai." },
    todo: [
      { zh: "完整的秘魯主題品嚐套餐", en: "Take the full Peru-inspired tasting menu" },
      { zh: "可配葡萄酒或無酒精飲品", en: "Add the wine or non-alcoholic pairing" }
    ],
    tips: [
      { zh: "約 ¥33,000／位，另加 10% 服務費；12 月訂位已開放", en: "About ¥33,000 per person plus 10% service; December bookings are open" },
      { zh: "29 日晚餐；尚未訂位", en: "Dinner on 29 Dec; not booked" }
    ]
  },
  maerge: {
    about: { zh: "南青山的現代法國菜，規模較小、氣氛適合約會；可和明治神宮、原宿、表參道排在同一天。", en: "A small modern-French restaurant in Minami-Aoyama with a date-night atmosphere. It fits naturally after Meiji Jingu, Harajuku and Omotesando." },
    todo: [
      { zh: "季節品嚐套餐", en: "Take the seasonal tasting menu" },
      { zh: "餐前在表參道散步購物", en: "Walk and shop around Omotesando first" }
    ],
    tips: [
      { zh: "27 日 John 與 Vanjai 的晚餐，時間待確認", en: "John and Vanjai's dinner on 27 Dec; time to be confirmed" },
      { zh: "價格以訂位頁當日套餐為準；取消政策較嚴格", en: "Use the booking page for the current menu price; cancellation policy is strict" }
    ]
  },
  yamashina: {
    about: { zh: "銀座的近江牛及海鮮鐵板燒，菜式比頂級法國菜輕鬆，適合想吃牛肉但不想走太遠的一晚。", en: "Ginza teppanyaki centred on Omi beef and seafood. A more relaxed beef-focused alternative when you want to stay close to Hibiya and Ginza." },
    todo: [
      { zh: "看廚師在鐵板上煎近江牛", en: "Watch Omi beef cooked on the hot plate" },
      { zh: "與銀座購物或夜間散步配搭", en: "Pair it with Ginza shopping or an evening walk" }
    ],
    tips: [
      { zh: "套餐約 ¥22,000／位（含稅）；尚未安排日期", en: "Course about ¥22,000 per person including tax; no date assigned" }
    ]
  },
  hachigo: {
    about: { zh: "東銀座的中華そば名店，清湯借鑑法式高湯，不另加醬汁調味；主理人曾是法國菜廚師。", en: "A chūka soba shop in Higashi-Ginza whose clear broth borrows from French stock, with no separate tare; the chef trained in French cooking." },
    todo: [ { zh: "原味中華そば，最能嚐到湯底", en: "The classic chūka soba, which shows the broth best" } ],
    tips: [
      { zh: "每星期六 09:00（日本）開放下星期二至日的預約；預約時段 12:00–16:00", en: "Bookings open every Saturday at 09:00 Japan time for the following Tue–Sun; booked slots 12:00–16:00" },
      { zh: "座位限時 30 分鐘；11:00 起另有現場輪候", en: "Seats are for 30 minutes; walk-up service from 11:00" }
    ]
  },
  honda: {
    about: { zh: "秋葉原的醬油拉麵名店。特製醬油拉麵是醬油清湯；招牌醬油沾麵獲東京拉麵大賞 (TRY) 獎項。", en: "A well-known shoyu ramen shop in Akihabara. Tokusei shoyu is a soy-seasoned clear broth; the shoyu tsuke dipping noodles won a TRY award." },
    todo: [ { zh: "特製醬油拉麵或醬油沾麵", en: "Tokusei shoyu ramen or shoyu tsuke" } ],
    tips: [
      { zh: "可登記四人優先入場，七天前開放；入座仍可能要等候", en: "Priority entry for four can be registered seven days ahead; there may still be a wait" },
      { zh: "星期三休息", en: "Closed Wednesdays" }
    ]
  },
  seishin: {
    about: { zh: "落合一間只有八個座位的新拉麵店，主打新派湯頭；屬於值得試但不能保證吃到的候選。", en: "A tiny eight-seat newcomer near Ochiai with a modern ramen style. Interesting as a bonus, but not reliable enough to anchor the day." },
    todo: [ { zh: "視乎隊伍長度再決定是否排隊", en: "Decide whether to queue after checking the line" } ],
    tips: [ { zh: "約 ¥1,500–2,000；不接受訂位，可能要長時間等候", en: "Roughly ¥1,500–2,000; no reservations and the wait can be long" } ]
  }
};
