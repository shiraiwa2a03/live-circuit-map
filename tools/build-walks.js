// 会場どうしの徒歩経路を前もって計算して walks.js に書き出す
//   node tools/build-walks.js        (既にある組はスキップ。会場を追加したら再実行)
// 経路: OpenStreetMap のデータを使う FOSSGIS の徒歩ルーティング(routing.openstreetmap.de)
// 当日に通信しなくても線が出るよう、結果はリポジトリに入れて配信する
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "venues.js"), "utf8") + "\nthis.VENUE_DB = VENUE_DB;", ctx);
const out = path.join(root, "walks.js");
let WALKS = {};
if (fs.existsSync(out)) { const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(out, "utf8") + "\nthis.WALKS = WALKS;", c); WALKS = c.WALKS; }

const key = (a, b) => [`${a.lat},${a.lon}`, `${b.lat},${b.lon}`].sort().join("|");
const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 111000 * Math.cos(a.lat * Math.PI / 180));
// イベント独自の会場(event.js の extraVenues)も含める
const extra = [];
for (const d of fs.readdirSync(path.join(root, "events"))) {
  const p = path.join(root, "events", d, "event.js");
  if (!fs.existsSync(p)) continue;
  const c = {}; vm.createContext(c);
  vm.runInContext(fs.readFileSync(p, "utf8") + "\nthis.EVENT = EVENT;", c);
  extra.push(...(c.EVENT.extraVenues || []));
}
const locs = [...new Map([...ctx.VENUE_DB, ...extra].map(v => [`${v.lat},${v.lon}`, { lat: v.lat, lon: v.lon }])).values()];
const pairs = [];
for (let i = 0; i < locs.length; i++) for (let j = i + 1; j < locs.length; j++) {
  const a = locs[i], b = locs[j];
  if (dist(a, b) > 3000) continue; // 別エリアどうしは計算しない
  const [ka] = key(a, b).split("|");
  const [p, q] = ka === `${a.lat},${a.lon}` ? [a, b] : [b, a]; // キーの先頭側を始点にする
  if (!WALKS[key(a, b)]) pairs.push([p, q]);
}
console.log(`${locs.length} 地点, 新規 ${pairs.length} 組`);
(async () => {
  for (const [a, b] of pairs) {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a.lon},${a.lat};${b.lon},${b.lat}?overview=full&geometries=polyline`;
    const r = await (await fetch(url, { headers: { "User-Agent": "live-circuit-map-walks/1.0" } })).json();
    if (r.code !== "Ok") { console.log("NG", key(a, b), r.code); continue; }
    WALKS[key(a, b)] = { d: Math.round(r.routes[0].distance), p: r.routes[0].geometry };
    process.stdout.write(".");
    await new Promise(res => setTimeout(res, 1100)); // 公開サーバーなので1秒に1回まで
  }
  const body = Object.keys(WALKS).sort().map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(WALKS[k])},`).join("\n");
  fs.writeFileSync(out, `// 会場間の徒歩経路(tools/build-walks.js で生成。手で編集しない)\n// キー: "緯度,経度|緯度,経度"(文字列順)。d: 距離m、p: 経路(Google polyline 形式、先頭側の地点から)\n// 経路データ © OpenStreetMap contributors\nconst WALKS = {\n${body}\n};\n`);
  console.log(`\n${Object.keys(WALKS).length} 組を書き出し`);
})();
