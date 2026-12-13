// Ramen booking plan for the Ramen tab (#/ramen) and the ramen rows on day pages.
// open:   the moment bookings open, as an ISO time with offset (null = walk-up, no booking).
//         openEstimate: true when the shop does not publish the hour (our suggested check time).
// status: "tobook" | "booked" | "missed" (could not get a table) | "skip" (not needed, e.g. the other shop in the pair is booked).
//         Update status here when a booking is made; the tab, the countdown and the day rows all follow it.
// Never put reservation numbers or booking-management links here: the page is public.
window.RAMEN = {
  slots: [
    { id: "d22", date: "2026-12-22", label: { zh: "22 日午餐 · 二選一", en: "Lunch, 22 Dec · one of two" } },
    { id: "d25", date: "2026-12-25", label: { zh: "25 日午餐", en: "Lunch, 25 Dec" } },
    { id: "d26", date: "2026-12-26", label: { zh: "26 日午餐 · 二選一", en: "Lunch, 26 Dec · one of two" } }
  ],
  shops: [
    {
      id: "honda", place: "honda", slot: "d22", status: "tobook",
      open: "2026-12-15T00:00:00+09:00", openEstimate: true,
      meal: { zh: "22 日（二）12:00 或 12:30 · 四位", en: "Tue 22 Dec, 12:00 or 12:30 · four people" },
      book: "https://www.tablecheck.com/en/shops/mendokoro-honda-akihabara/reserve",
      kind: { zh: "秋葉原 · 醬油 · Tabelog 3.81", en: "Akihabara · shoyu · Tabelog 3.81" },
      how: { zh: "登記四人「優先入場」，七天前開放；開放時刻未公布，零時未見可在早上再查。入座仍可能要等候。", en: "Register priority entry for four, seven days ahead. The release hour is unpublished; if nothing shows at midnight, check again in the morning. There may still be a wait." },
      dish: { zh: "特製醬油拉麵是醬油清湯；招牌「醤油つけ」是醬油沾麵，獲 TRY 獎項。", en: "Tokusei shoyu for a soy-seasoned clear broth; the shoyu tsuke dipping noodles won a TRY award." },
      plan: { zh: "淺草寺 → 秋葉原午餐 → 淺草橋手作店 → 合羽橋。", en: "Senso-ji → lunch in Akihabara → Asakusabashi craft shops → Kappabashi." },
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
      id: "maikagura", place: "maikagura", slot: "d25", status: "tobook",
      open: "2026-12-18T00:00:00+09:00", openEstimate: true,
      meal: { zh: "25 日（五）11:00 · 四位", en: "Fri 25 Dec, 11:00 · four people" },
      book: "https://www.tablecheck.com/en/shops/maikagura/reserve",
      kind: { zh: "千歲船橋 · 雞白湯 · Tabelog 3.86", en: "Chitose-Funabashi · chicken paitan · Tabelog 3.86" },
      how: { zh: "七天前開放，只有 11:00 一場可預約；開放時刻未公布。提早 5–10 分鐘到，付現金。", en: "Opens seven days ahead; only the 11:00 sitting can be booked. Release hour unpublished. Arrive 5–10 minutes early and pay cash." },
      dish: { zh: "首選鶏白湯，濃厚幼滑的雞湯；想比較的話可另點一碗醬油拉麵。", en: "Chicken paitan, a rich creamy chicken broth; add a shoyu bowl to compare." },
      plan: { zh: "先到世田谷吃麵，再往明治神宮、原宿、表參道及六本木。", en: "Ramen in Setagaya first, then Meiji Jingu, Harajuku, Omotesando and Roppongi." },
      links: { photo: "https://tabelog.com/tokyo/A1301/A130101/13218425/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1301/A130101/13218425/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1301/A130101/13218425/" }
    },
    {
      id: "hachigo", place: "hachigo", slot: "d26", status: "tobook",
      open: "2026-12-19T09:00:00+09:00", openEstimate: false,
      meal: { zh: "26 日（六）12:00 · 四位", en: "Sat 26 Dec, 12:00 · four people" },
      book: "https://www.tablecheck.com/en/shops/ginza-hachigou/reserve",
      kind: { zh: "東銀座 · 中華そば · Tabelog 3.95", en: "Higashi-Ginza · chūka soba · Tabelog 3.95" },
      how: { zh: "每星期六 09:00（日本）開放下星期二至日；預約時段 12:00–16:00，11:00 起另有現場輪候。座位限時 30 分鐘。", en: "Every Saturday at 09:00 Japan time for the following Tue–Sun. Booked slots 12:00–16:00; walk-up from 11:00. Seats are for 30 minutes." },
      dish: { zh: "中華そば的清湯借鑑法式高湯，不另加醬汁調味；選原味最能嚐到湯底。", en: "The chūka soba's clear broth borrows from French stock, with no separate tare; the classic bowl shows it best." },
      plan: { zh: "皇居東御苑、東京站之後的午餐。", en: "Lunch after the East Gardens and Tokyo Station." },
      links: { photo: "https://tabelog.com/tokyo/A1301/A130101/13228602/dtlphotolst/1/smp2/", menu: "https://katsumoto-japan.com/ja/ginza_hachigou.html", listing: "https://tabelog.com/tokyo/A1301/A130101/13228602/" }
    },
    {
      id: "shima", place: "shima", slot: "d26", status: "tobook",
      open: "2026-12-25T08:00:00+09:00", openEstimate: false,
      meal: { zh: "26 日（六）午餐 · 四位", en: "Sat 26 Dec, lunch · four people" },
      book: "https://www.tablecheck.com/en/shops/ramenya-shima/reserve",
      kind: { zh: "西新宿五丁目 · 醬油 · Tabelog 4.08", en: "Nishi-Shinjuku-gochome · shoyu · Tabelog 4.08" },
      how: { zh: "只接受預約，前一天 08:00（日本）開放，最多六人。取消每人收 ¥2,000，另計手續費。", en: "Reservations only; opens the day before at 08:00 Japan time, up to six people. Cancelling costs ¥2,000 per person plus the booking fee." },
      dish: { zh: "醤油らぁ麺；想試雲吞可看當日配料。湯底含蝦。", en: "Shoyu ramen; check the day's wonton toppings. The stock contains shrimp." },
      plan: { zh: "如未訂到八五，在西新宿吃午餐。如已訂八五，John 與 Vanjai 可於 26 日 08:00 嘗試訂 27 日（視乎航班時間）。", en: "If Hachigō is not booked, lunch in Nishi-Shinjuku. If it is, John and Vanjai can try for 27 Dec at 08:00 on the 26th, flights permitting." },
      links: { photo: "https://tabelog.com/tokyo/A1304/A130401/13247487/dtlphotolst/1/smp2/", menu: "https://tabelog.com/tokyo/A1304/A130401/13247487/dtlmenu/photo/", listing: "https://tabelog.com/tokyo/A1304/A130401/13247487/" }
    }
  ]
};
