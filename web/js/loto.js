/** Lô tô họ hàng: chia tờ 3×3, đánh dấu, dò hàng. Không có DOM. */
import { CAU, NHOM, theoId, yCau } from './cau.js';

export const GIUA = 4;
/** Ô giữa giống nhau ở mọi tờ, để ai cũng có ô đầu tiên. */
export const CAU_GIUA = 'Về tới nhà rồi!';
export const HANG = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export const gon = (s, max = 40) => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
const tron = (ds, rng) => { const a = [...ds]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** Nhóm câu hỏi được dùng; người chơi tắt được nhóm nào nghe không vui, nhưng phải còn ít nhất hai nhóm. */
export const nhomHopLe = (ds) => { const n = Object.keys(NHOM).filter((k) => Array.isArray(ds) && ds.includes(k)); return n.length >= 2 ? n : Object.keys(NHOM); };

/** Tờ mới: tám câu khác ý nhau, trải đều các nhóm, ô giữa cho sẵn. Mỗi ô là { id } hoặc { tu: câu tự viết }. */
export function chiaTo(nhom = Object.keys(NHOM), rng = Math.random) {
  const n = nhomHopLe(nhom), dem = {}, y = new Set(), toiDa = Math.ceil(8 / n.length), chon = [];
  for (const x of tron(CAU.filter((x) => n.includes(x.nhom)), rng)) {
    if (chon.length === 8) break;
    if ((dem[x.nhom] ?? 0) < toiDa && !y.has(yCau(x.id))) { y.add(yCau(x.id)); dem[x.nhom] = (dem[x.nhom] ?? 0) + 1; chon.push({ id: x.id }); }
  }
  const o = tron(chon, rng);
  o.splice(GIUA, 0, null);
  return { o, dau: Array(9).fill(false), kinh: null };
}

export const chuO = (to, i) => (i === GIUA ? CAU_GIUA : to.o[i].tu ?? theoId.get(to.o[i].id).hoi);
export const hangTrung = (to) => HANG.filter((h) => h.every((i) => to.dau[i]));

/** Danh hiệu theo hàng kinh đầu tiên: từ hai câu cùng loại trở lên thì theo loại đó. */
const DANH_HIEU = { yeu: 'Người được cả họ quan tâm', viec: 'Kế toán bất đắc dĩ', hinh: 'Gương mặt của năm', so: 'Á quân mọi gia đình', an: 'Chiến binh mâm cỗ', xua: 'Nhân chứng lịch sử' };
export function danhHieu(to) {
  const hang = hangTrung(to);
  if (!hang.length) return '';
  if (to.dau.every(Boolean)) return 'Huyền thoại phòng khách';
  const dem = {};
  for (const i of hang[0]) { const n = theoId.get(to.o[i]?.id)?.nhom; if (n) dem[n] = (dem[n] ?? 0) + 1; }
  const n = Object.keys(dem).find((k) => dem[k] >= 2);
  return n ? DANH_HIEU[n] : 'Người hứng đủ mọi hướng';
}

/** Đánh hoặc bỏ dấu một ô. `kinh` giữ giờ của hàng đầu tiên; bỏ dấu làm mất hết hàng thì xóa giờ. */
export function danhDau(to, i, co, bayGio) {
  const moi = { ...to, dau: to.dau.map((x, k) => (k === i ? co : x)) };
  moi.kinh = hangTrung(moi).length ? to.kinh ?? bayGio : null;
  return moi;
}

/** Thay một ô bằng câu khác chưa có trên tờ, hoặc bằng câu tự viết. Ô đổi rồi thì chưa nghe. */
export function doiO(to, i, { nhom, tu, rng = Math.random } = {}) {
  let moi;
  if (tu != null) { const t = gon(tu); if (!t) return to; moi = { tu: t }; } else {
    const co = new Set(to.o.map((x) => x?.id && yCau(x.id))), con = CAU.filter((x) => nhomHopLe(nhom).includes(x.nhom) && !co.has(yCau(x.id)));
    if (!con.length) return to;
    moi = { id: con[Math.floor(rng() * con.length)].id };
  }
  return danhDau({ ...to, o: to.o.map((x, k) => (k === i ? moi : x)) }, i, false, null);
}

/** Đọc tờ đã lưu; hỏng chỗ nào thì coi như chưa có tờ. */
export function docTo(text) {
  let t;
  try { t = JSON.parse(text ?? 'null'); } catch { return null; }
  if (!t || !Array.isArray(t.o) || t.o.length !== 9 || !Array.isArray(t.dau) || t.dau.length !== 9) return null;
  const o = t.o.map((x, i) => (i === GIUA ? null : typeof x?.tu === 'string' && gon(x.tu) ? { tu: gon(x.tu) } : theoId.has(x?.id) ? { id: x.id } : undefined));
  if (o.includes(undefined)) return null;
  const to = { o, dau: t.dau.map((x) => x === true), kinh: null };
  if (hangTrung(to).length) to.kinh = Number.isFinite(t.kinh) ? t.kinh : null;
  return to;
}

// ---------- Ngày Tết ----------

/** Mùng 1 theo lịch Việt Nam. Hết bảng thì trang chỉ thôi đếm ngược, không sai. */
const TET = [[2027, 1, 6, 'Đinh Mùi'], [2028, 0, 26, 'Mậu Thân']];
const cachNgay = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86_400_000);

/** Tết đang tới hoặc đang diễn ra (tính tới hết mùng 10): { con: số ngày còn lại, 0 là mùng 1; ten }. */
export function tet(d) {
  for (const [y, m, n, ten] of TET) { const con = cachNgay(d, new Date(y, m, n)); if (con >= -9) return { con, ten: `Tết ${ten} ${y}` }; }
  return null;
}
export const demTet = (d) => { const t = tet(d); return !t ? '' : t.con > 0 ? `Còn ${t.con} ngày nữa là Tết` : `Hôm nay mùng ${1 - t.con} Tết`; };
const hai = (x) => String(x).padStart(2, '0');
/** "19:42, mùng 2 Tết" trong những ngày Tết, còn lại "19:42, 23/12". */
export function luc(d) {
  const t = tet(d);
  return `${hai(d.getHours())}:${hai(d.getMinutes())}, ${t && t.con <= 0 ? `mùng ${1 - t.con} Tết` : `${hai(d.getDate())}/${hai(d.getMonth() + 1)}`}`;
}
