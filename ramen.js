// Ramen booking plan for the Ramen tab (#/ramen) and the ramen rows on day pages.
// open:   the moment bookings open, as an ISO time with offset (null = walk-up, no booking).
//         openDay: a Japan date when the shop gives only the day, not the hour (no countdown is shown).
//         openEstimate: true when the shop does not publish the hour (our suggested check time).
// status: "tobook" | "booked" | "missed" (could not get a table) | "skip" (not needed, e.g. the other shop in the pair is booked).
//         Update status here when a booking is made; the tab, the countdown and the day rows all follow it.
// Never put reservation numbers or booking-management links here: the page is public.
window.RAMEN = {
  slots: [
    { id: "d22", date: "2026-12-22", label: { zh: "22 日午餐 · 二選一", en: "Lunch, 22 Dec · one of two" } },
    { id: "d25", date: "2026-12-25", label: { zh: "25 日午餐 · 二選一", en: "Lunch, 25 Dec · one of two" } },
    { id: "d26", date: "2026-12-26", label: { zh: "26 日午餐 · 二選一", en: "Lunch, 26 Dec · one of two" } },
    { id: "d29", date: "2026-12-29", label: { zh: "29 日午餐 · John 與 Vanjai", en: "Lunch, 29 Dec · John and Vanjai" } }
  ],
  shops: [
    {
      id: "honda", place: "honda", slot: "d22", status: "booked",
      open: "2026-12-15T00:00:00+09:00", openEstimate: true,
      meal: { zh: "22 日（二）12:30 · 四位（已付優先費 ¥2,000）", en: "Tue 22 Dec, 12:30 · four people (¥2,000 priority fee paid)" },
      book: "https://www.tablecheck.com/en/shops/mendokoro-honda-akihabara/reserve",
      kind: { zh: "秋葉原 · 醬油 · Tabelog 3.81", en: "Akihabara · shoyu · Tabelog 3.81" },
      how: { zh: "登記四人「優先入場」，七天前開放；開放時刻未公布，零時未見可在早上再查。入座仍可能要等候。", en: "Register priority entry for four, seven days ahead. The release hour is unpublished; if nothing shows at midnight, check again in the morning. There may still be a wait." },
      dish: { zh: "特製醬油拉麵是醬油清湯；招牌「醤油つけ」是醬油沾麵，獲 TRY 獎項。", en: "Tokusei shoyu for a soy-seasoned clear broth; the shoyu tsuke dipping noodles won a TRY award." },
      plan: { zh: "淺草寺 → 11:45 乘的士，約 12:15 到 → 12:30 午餐，到達後直接向職員報到 → 淺草橋手作店（可選）→ 合羽橋。", en: "Senso-ji → taxi at 11:45, arriving about 12:15 → lunch at 12:30; go straight to the staff on arrival → Asakusabashi craft shops (optional) → Kappabashi." },
      links: { photo: "https://tokyoramenoftheyear.com/ja/ramen/ramen-00129", menu: "https://tabelog.com/tokyo/A1310/A131001/13246285/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1310/A131001/13246285/" }
    },
    {
      id: "kuroki", place: "kuroki", slot: "d22", status: "tobook", open: null,
      meal: { zh: "22 日（二）午餐 · 即場輪候", en: "Tue 22 Dec, lunch · walk up and queue" },
      book: null,
      kind: { zh: "淺草橋 · 鹽味 · Tabelog 3.93", en: "Asakusabashi · shio · Tabelog 3.93" },
      how: { zh: "不設預約。如未訂到 Honda，淺草寺之後四人一起到場輪候，時間視乎人流。", en: "No reservations. If Honda is not booked, all four queue together after Senso-ji; the wait varies." },
      dish: { zh: "招牌塩そば，清淡的鹽味清湯，獲 TRY 鹽味部門選出。", en: "Shio soba, a lighter salt-seasoned clear broth, chosen in TRY's shio category." },
      plan: { zh: "淺草寺 → 淺草橋午餐 → 附近手作店 → 合羽橋。", en: "Senso-ji → lunch in Asakusabashi → the craft shops nearby → Kappabashi." },
      links: { photo: "https://tabelog.com/tokyo/A1311/A131103/13290780/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1311/A131103/13290780/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1311/A131103/13290780/", guide: "https://tokyoramenoftheyear.com/ja/shop/shop-00042" }
    },
    {
      id: "maikagura", place: "maikagura", slot: "d25", status: "booked",
      open: "2026-12-18T00:00:00+09:00", openEstimate: true,
      meal: { zh: "25 日（五）11:00 · 四位", en: "Fri 25 Dec, 11:00 · four people" },
      book: "https://www.tablecheck.com/en/shops/maikagura/reserve",
      kind: { zh: "千歲船橋 · 雞白湯 · Tabelog 3.86", en: "Chitose-Funabashi · chicken paitan · Tabelog 3.86" },
      how: { zh: "七天前開放，只有 11:00 一場可預約；開放時刻未公布。提早 5–10 分鐘到，付現金。", en: "Opens seven days ahead; only the 11:00 sitting can be booked. Release hour unpublished. Arrive 5–10 minutes early and pay cash." },
      dish: { zh: "首選鶏白湯，濃厚幼滑的雞湯；想比較的話可另點一碗醬油拉麵。", en: "Chicken paitan, a rich creamy chicken broth; add a shoyu bowl to compare." },
      plan: { zh: "10:00 準時由酒店出發，最好直接乘的士；目標 10:50 到，在店外等候。之後往明治神宮、原宿、表參道及六本木。當天 09:00（日本）後取消，每位或收 ¥1,000。", en: "Leave the hotel at 10:00 sharp, ideally by direct taxi; aim to arrive at 10:50 and wait outside. Then Meiji Jingu, Harajuku, Omotesando and Roppongi. Cancelling after 09:00 Japan time that morning may cost ¥1,000 per person." },
      links: { photo: "https://tabelog.com/tokyo/A1301/A130101/13218425/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1301/A130101/13218425/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1301/A130101/13218425/" }
    },
    {
      id: "hachigo", place: "hachigo", slot: "d26", status: "tobook",
      open: "2026-12-19T09:00:00+09:00", openEstimate: false,
      meal: { zh: "26 日（六）12:00 · 四位", en: "Sat 26 Dec, 12:00 · four people" },
      book: "https://www.tablecheck.com/en/shops/ginza-hachigou/reserve",
      kind: { zh: "東銀座 · 中華そば · Tabelog 3.95", en: "Higashi-Ginza · chūka soba · Tabelog 3.95" },
      how: { zh: "每星期六 09:00（日本）開放下星期二至日；預約時段 12:00–16:00，11:00 起另有現場輪候。座位限時 30 分鐘。27 日同時開放，可一併查看，但須預留往機場的時間。", en: "Every Saturday at 09:00 Japan time for the following Tue–Sun. Booked slots 12:00–16:00; walk-up from 11:00. Seats are for 30 minutes. 27 Dec opens at the same time and can be checked too, allowing time to reach the airport." },
      dish: { zh: "中華そば的清湯借鑑法式高湯，不另加醬汁調味；選原味最能嚐到湯底。", en: "The chūka soba's clear broth borrows from French stock, with no separate tare; the classic bowl shows it best." },
      plan: { zh: "皇居東御苑、東京站之後的午餐，再往新宿。", en: "Lunch after the East Gardens and Tokyo Station, then on to Shinjuku." },
      links: { photo: "https://tabelog.com/tokyo/A1301/A130101/13228602/dtlphotolst/1/smp2/", menu: "https://katsumoto-japan.com/ja/ginza_hachigou.html", listing: "https://tabelog.com/tokyo/A1301/A130101/13228602/" }
    },
    {
      id: "shima", place: "shima", slot: "d25", status: "tobook",
      open: "2026-12-24T08:00:00+09:00", openEstimate: false,
      meal: { zh: "25 日（五）午餐 · 四位（如不選 MAIKAGURA）", en: "Fri 25 Dec, lunch · four people (instead of MAIKAGURA)" },
      book: "https://www.tablecheck.com/en/shops/ramenya-shima/reserve",
      kind: { zh: "西新宿五丁目 · 醬油 · Tabelog 4.08", en: "Nishi-Shinjuku-gochome · shoyu · Tabelog 4.08" },
      how: { zh: "只接受預約，前一天 08:00（日本）開放，最多六人；週末休息。取消連手續費每位 ¥2,390。", en: "Reservations only; opens the day before at 08:00 Japan time, up to six people. Closed at weekends. Cancelling costs ¥2,390 per person including fees." },
      dish: { zh: "醤油らぁ麺；想試雲吞可看當日配料。湯底含蝦。", en: "Shoyu ramen; check the day's wonton toppings. The stock contains shrimp." },
      plan: { zh: "如不選 MAIKAGURA，25 日在西新宿午餐，再往明治神宮及原宿。另一選擇：John 與 Vanjai 於 27 日 08:00（日本）查看 28 日兩位（如營業）。", en: "Instead of MAIKAGURA: lunch in Nishi-Shinjuku on 25 Dec, then Meiji Jingu and Harajuku. Another option: John and Vanjai check 28 Dec for two at 08:00 Japan time on 27 Dec, if the shop is open." },
      links: { photo: "https://tabelog.com/tokyo/A1304/A130401/13247487/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1304/A130401/13247487/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1304/A130401/13247487/" }
    },
    {
      id: "gokan", place: "gokan", slot: "d26", status: "tobook",
      open: "2026-12-20T10:00:00+09:00", openEstimate: false,
      meal: { zh: "26 日（六）午餐 · 四位（如未訂到八五）", en: "Sat 26 Dec, lunch · four people (if Hachigō falls through)" },
      book: "https://www.tablecheck.com/en/shops/ramen-gokan/reserve",
      kind: { zh: "池袋 · 鹽味或醬油 · Tabelog 3.94", en: "Ikebukuro · shio or shoyu · Tabelog 3.94" },
      how: { zh: "只接受預約。每星期日 10:00（日本）開放下星期三至日。香港時間 20 日 09:00 開放，距預定起飛只有五分鐘，請在登機前準備好。八個座位，每輪 30 分鐘，四人可能分開坐。每位 ¥390 不設退款；24 小時內取消每位另收 ¥2,000，遲到或當作取消。", en: "Reservations only. Every Sunday at 10:00 Japan time for the following Wed–Sun. That is 09:00 HK on 20 Dec, five minutes before the scheduled takeoff, so be ready before boarding. Eight seats, 30 minutes a sitting; the four of us may be seated apart. ¥390 each, non-refundable; cancelling within 24 hours costs another ¥2,000 each, and arriving late may count as cancelling." },
      dish: { zh: "鹽味或醬油拉麵。", en: "Shio or shoyu ramen." },
      plan: { zh: "如未訂到八五，26 日四人在池袋午餐，再往新宿；由東京站出發需預留轉車時間。池袋站東口步行約 15 分鐘。提早十分鐘到，付現金，備千圓紙幣。如情況許可，亦可考慮 25 日四人或 27 日兩位。", en: "If Hachigō falls through, lunch for four in Ikebukuro on 26 Dec, then on to Shinjuku; allow for the detour from Tokyo Station. About 15 minutes on foot from Ikebukuro East Exit. Arrive ten minutes early and pay cash with ¥1,000 notes. 25 Dec for four or 27 Dec for two are also possible if they fit." },
      links: { photo: "https://tabelog.com/tokyo/A1305/A130501/13284009/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1305/A130501/13284009/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1305/A130501/13284009/" }
    },
    {
      id: "jiku", place: "jiku", slot: "d29", status: "tobook",
      open: null, openDay: "2026-12-26",
      meal: { zh: "29 日（二）11:30 · John 與 Vanjai 兩位", en: "Tue 29 Dec, 11:30 · John and Vanjai, two people" },
      book: "https://www.tablecheck.com/ja/shops/sio-soba-jiku/reserve",
      kind: { zh: "高井戶 · 特製塩そば · Tabelog 3.84", en: "Takaido · tokusei shio soba · Tabelog 3.84" },
      how: { zh: "優先入場（FastPass）最早三天前開放，確實時間未公布；26 日可查看，名額仍有時當日亦可購買。每位 ¥390 不設退款。八個座位，每輪 30 分鐘。到店後向職員報上姓名，仍可能要稍候；亦可即場輪候。年底營業日須先確認。", en: "Priority entry (FastPass) opens up to three days ahead; the hour is unpublished. Check on 26 Dec; same-day passes are sold if any remain. ¥390 each, non-refundable. Eight seats, 30 minutes a sitting. Give your name to the staff on arrival; there may still be a short wait. Walk-ins are also possible. Confirm year-end opening first." },
      dish: { zh: "特製塩そば，清澈金黃的海鮮昆布湯。裏醤油只在星期五至日供應。", en: "Tokusei shio soba in a clear golden seafood and kelp broth. Ura shoyu is served Friday to Sunday only." },
      plan: { zh: "高井戶站步行約 12 分鐘。午餐後可往吉祥寺及井之頭公園。另一選擇：24 日查看 27 日（如有名額）。", en: "About 12 minutes on foot from Takaido. After lunch, Kichijoji and Inokashira Park. Alternative: check 27 Dec on 24 Dec if free." },
      links: { photo: "https://tabelog.com/tokyo/A1301/A130101/13287906/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1301/A130101/13287906/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1301/A130101/13287906/" }
    }
  ]
};
