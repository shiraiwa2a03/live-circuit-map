// 対応イベント一覧。?e= を付けずに開くと、これからのイベントで一番近いもの(無ければ一番新しいもの)を表示する
// area / dateLabel はイベントを選ぶ画面に出す
const EVENT_LIST = [
  { id: "shimonite26", title: "下北沢にて'26", date: "2026-12-05", dateLabel: "2026.12.5 SAT", area: "東京・下北沢" },
  { id: "hyperluvpop27", title: "Hyper Luv Pop 2027", date: "2027-02-28", dateLabel: "2027.2.28 SUN", area: "大阪・心斎橋" },
  { id: "synchronicity27", title: "SYNCHRONICITY'27", date: "2027-04-10", dateLabel: "2027.4.10–11", area: "東京・渋谷" },
];
// ?e= の無い古い共有リンク(#p=...)の読み込み先。初期の共有リンクにはイベントIDが入っていない
const LEGACY_EVENT = "shimonite26";
