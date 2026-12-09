// 会場台帳(イベントをまたいで使い回す)
// - aliases: タイムテーブルでの表記ゆれ(大文字小文字・全角半角・空白は無視して照合)
// - bldg: 同じ建物にある会場は同じ値にすると、地図上で1つのピンにまとまる
// - 座標は国土地理院ジオコーダで住所(番地)から取得
const VENUE_DB = [
  // ---- 下北沢 ----
  { id: "shimokita-shangrila", name: "下北沢シャングリラ", aliases: ["シャングリラ", "SHANGRI-LA", "下北沢SHANGRI-LA"], addr: "東京都世田谷区北沢2-4-5", lat: 35.660599, lon: 139.668442 },
  { id: "shimokita-club251", name: "下北沢CLUB251", aliases: ["CLUB251", "251", "下北沢251"], bldg: "daizawa5-29-15", addr: "東京都世田谷区代沢5-29-15", lat: 35.65826, lon: 139.66748 },
  { id: "shimokita-440", name: "下北沢440", aliases: ["440", "four forty", "下北沢440"], bldg: "daizawa5-29-15", addr: "東京都世田谷区代沢5-29-15", lat: 35.65826, lon: 139.66748 },
  { id: "shimokita-basementbar", name: "下北沢BASEMENTBAR", aliases: ["BASEMENTBAR", "BASEMENT BAR"], bldg: "daizawa5-18-1", addr: "東京都世田谷区代沢5-18-1", lat: 35.6567, lon: 139.667465 },
  { id: "shimokita-three", name: "下北沢THREE", aliases: ["THREE", "下北沢THREE"], bldg: "daizawa5-18-1", addr: "東京都世田谷区代沢5-18-1", lat: 35.6567, lon: 139.667465 },
  { id: "shimokita-liveholic", name: "下北沢LIVEHOLIC", aliases: ["LIVE HOLIC", "LIVEHOLIC"], addr: "東京都世田谷区北沢2-6-5", lat: 35.661591, lon: 139.669006 },
  { id: "shimokita-flowersloft", name: "下北沢Flowers Loft", aliases: ["Flowers Loft", "FLOWERS LOFT", "フラワーズロフト"], addr: "東京都世田谷区北沢2-24-5", lat: 35.662239, lon: 139.667572 },
  { id: "shimokita-monarecords", name: "mona records", aliases: ["mona records", "モナレコード"], addr: "東京都世田谷区北沢2-13-5", lat: 35.660446, lon: 139.667465 },
  { id: "shimokita-cream", name: "下北沢CREAM", aliases: ["CREAM"], addr: "東京都世田谷区北沢2-33-7", lat: 35.663261, lon: 139.668655 },
  { id: "shimokita-reg", name: "下北沢ReG", aliases: ["ReG", "REG"], addr: "東京都世田谷区代沢5-30-10", lat: 35.658104, lon: 139.667984 },
  { id: "shimokita-shelter", name: "下北沢SHELTER", aliases: ["SHELTER", "シェルター"], addr: "東京都世田谷区北沢2-6-10", lat: 35.661472, lon: 139.66954 },
  { id: "shimokita-spread", name: "下北沢SPREAD", aliases: ["SPREAD"], addr: "東京都世田谷区北沢2-12-6", lat: 35.660881, lon: 139.667587 },
  { id: "shimokita-livehaus", name: "下北沢LIVE HAUS", aliases: ["LIVE HAUS", "LIVEHAUS"], addr: "東京都世田谷区北沢2-14-2", lat: 35.659477, lon: 139.66745 },
  { id: "shimokita-mosaic", name: "下北沢MOSAiC", aliases: ["MOSAiC", "MOSAIC"], addr: "東京都世田谷区北沢2-2-14", lat: 35.659756, lon: 139.668625 },
  { id: "shimokita-daisybar", name: "下北沢DaisyBar", aliases: ["DaisyBar", "Daisy Bar"], bldg: "kitazawa2-2-3", addr: "東京都世田谷区北沢2-2-3", lat: 35.659512, lon: 139.668137 },
  { id: "shimokita-laguna", name: "下北沢Laguna", aliases: ["Laguna"], bldg: "kitazawa2-2-3", addr: "東京都世田谷区北沢2-2-3", lat: 35.659512, lon: 139.668137 },
  { id: "shimokita-era", name: "下北沢ERA", aliases: ["ERA"], addr: "東京都世田谷区北沢2-34-5", lat: 35.663372, lon: 139.668243 },
  { id: "shimokita-waver", name: "下北沢WAVER", aliases: ["WAVER"], addr: "東京都世田谷区北沢2-14-13", lat: 35.66013, lon: 139.667969 },
  { id: "shimokita-chikamatsu", name: "下北沢 近松", aliases: ["近松"], addr: "東京都世田谷区北沢2-14-16", lat: 35.65979, lon: 139.667725 },
  { id: "shimokita-chikamichi", name: "下北沢 近道", aliases: ["近道"], bldg: "kitazawa3-31-15", addr: "東京都世田谷区北沢3-31-15", lat: 35.664639, lon: 139.667053 },
  { id: "shimokita-otemae", name: "下北沢 おてまえ", aliases: ["おてまえ"], bldg: "kitazawa3-31-15", addr: "東京都世田谷区北沢3-31-15", lat: 35.664639, lon: 139.667053 },

  // ---- 大阪・心斎橋(アメリカ村) ----
  { id: "shinsaibashi-sunhall", name: "心斎橋SUNHALL", aliases: ["SUNHALL", "SUN HALL", "心斎橋サンホール"], addr: "大阪府大阪市中央区西心斎橋2-9-28 ビッグステップサウスB2", lat: 34.671062, lon: 135.498245 },
  { id: "shinsaibashi-anima", name: "LIVE HOUSE ANIMA", aliases: ["ANIMA", "心斎橋ANIMA", "LIVEHOUSE ANIMA"], addr: "大阪府大阪市中央区西心斎橋2-10-21 スパジオビルB1F", lat: 34.671288, lon: 135.498199 },
  { id: "shinsaibashi-pangea", name: "LIVE HOUSE Pangea", aliases: ["Pangea", "心斎橋Pangea", "パンゲア"], addr: "大阪府大阪市中央区西心斎橋2-10-34 心斎橋ウエスト363ビル1F", lat: 34.671879, lon: 135.498962 },
  { id: "shinsaibashi-hokage", name: "心斎橋HOKAGE", aliases: ["HOKAGE", "ホカゲ"], addr: "大阪府大阪市中央区西心斎橋2-9-36 カサドマートビルB1F/B2F", lat: 34.671074, lon: 135.4991 },
  // iiie は住所の出典が1件だけ(飲食店サイト)なので位置は概算扱い
  { id: "shinsaibashi-iiie", name: "iiie", aliases: ["心斎橋iiie", "イーエ"], addr: "大阪府大阪市中央区西心斎橋2-9-32 ARROW HOTEL B1F", lat: 34.671074, lon: 135.498672, approx: true },

  // ---- 東京・渋谷 ----
  { id: "shibuya-oeast", name: "Spotify O-EAST", aliases: ["O-EAST", "渋谷O-EAST", "Spotify O-EAST"], bldg: "dogenzaka2-14-8", addr: "東京都渋谷区道玄坂2-14-8 2F", lat: 35.65852, lon: 139.695679 },
  { id: "shibuya-duo", name: "duo MUSIC EXCHANGE", aliases: ["duo", "duo MUSIC EXCHANGE"], bldg: "dogenzaka2-14-8", addr: "東京都渋谷区道玄坂2-14-8 O-EASTビル 1F", lat: 35.65852, lon: 139.695679 },
  { id: "shibuya-ocrest", name: "Spotify O-Crest", aliases: ["O-Crest", "渋谷O-Crest", "Spotify O-Crest"], bldg: "dogenzaka2-14-8", addr: "東京都渋谷区道玄坂2-14-8 O-EASTビル 5F", lat: 35.65852, lon: 139.695679 },
  { id: "shibuya-owest", name: "Spotify O-WEST", aliases: ["O-WEST", "渋谷O-WEST", "Spotify O-WEST"], bldg: "maruyamacho2-3", addr: "東京都渋谷区円山町2-3 2F", lat: 35.658516, lon: 139.695374 },
  { id: "shibuya-onest", name: "Spotify O-nest", aliases: ["O-nest", "渋谷O-nest", "Spotify O-nest"], bldg: "maruyamacho2-3", addr: "東京都渋谷区円山町2-3 6F", lat: 35.658516, lon: 139.695374 },
  { id: "shibuya-7thfloor", name: "7thFLOOR", aliases: ["Shibuya 7thFLOOR", "7th FLOOR", "渋谷7thFLOOR"], bldg: "maruyamacho2-3", addr: "東京都渋谷区円山町2-3 7F", lat: 35.658516, lon: 139.695374 },
  { id: "shibuya-clubasia", name: "clubasia", aliases: ["club asia", "渋谷clubasia"], addr: "東京都渋谷区円山町1-8", lat: 35.658985, lon: 139.695358 },
  { id: "shibuya-quattro", name: "SHIBUYA CLUB QUATTRO", aliases: ["CLUB QUATTRO", "QUATTRO", "渋谷クアトロ", "渋谷CLUB QUATTRO"], addr: "東京都渋谷区宇田川町3-13 4-5F", lat: 35.662792, lon: 139.698517 },
  { id: "shibuya-veats", name: "Veats Shibuya", aliases: ["Veats", "ヴィーツシブヤ"], addr: "東京都渋谷区宇田川町33-1 グランド東京渋谷ビル", lat: 35.660648, lon: 139.697617 },
  { id: "shibuya-www", name: "WWW", aliases: ["渋谷WWW", "WWW Shibuya"], bldg: "udagawa13-17", addr: "東京都渋谷区宇田川町13-17 B1F シネマライズビル", lat: 35.661629, lon: 139.6987 },
  { id: "shibuya-wwwx", name: "WWW X", aliases: ["WWWX", "渋谷WWW X"], bldg: "udagawa13-17", addr: "東京都渋谷区宇田川町13-17 シネマライズビル2F", lat: 35.661629, lon: 139.6987 },
  { id: "shibuya-tokio", name: "TOKIO TOKYO", aliases: ["TOKIO", "トキオトウキョウ"], addr: "東京都渋谷区宇田川町3-7 B1F", lat: 35.662491, lon: 139.699127 },
  { id: "shibuya-fows", name: "SHIBUYA FOWS", aliases: ["FOWS", "渋谷FOWS"], addr: "東京都渋谷区宇田川町12-7 渋谷エメラルドビルB1", lat: 35.661472, lon: 139.698166 },
];
