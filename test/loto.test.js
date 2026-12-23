import test from 'node:test';
import assert from 'node:assert/strict';
import { CAU, NGUOI, NHOM, VUNG, theoId, yCau } from '../web/js/cau.js';
import { HINH, HINH_GIAY } from '../web/js/hinh.js';
import { MIEN } from '../web/js/giay.js';
import { CHUC, NGAY, ngayNao } from '../web/js/camnang.js';
import { GIUA, HANG, chiaTo, chuO, danhDau, danhHieu, demTet, docTo, doiO, hangTrung, luc, nhomHopLe, tet } from '../web/js/loto.js';

/** Số ngẫu nhiên lặp lại được. */
const hat = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const ids = (to) => to.o.filter(Boolean).map((x) => x.id);

test('câu hỏi: đủ ba cách đáp, không trùng, vừa ô, loại nào cũng đủ câu', () => {
  assert.equal(theoId.size, CAU.length);
  assert.equal(new Set(CAU.map((x) => x.hoi)).size, CAU.length);
  for (const x of CAU) {
    assert.ok(NHOM[x.nhom], x.id);
    assert.ok([...x.hoi].length <= 40, x.hoi);
    assert.equal(new Set(x.dap).size, 3, x.id);
    for (const d of x.dap) assert.match(d, /^Dạ.*[.!?]$/, d);
  }
});

test('không đưa sẵn câu về sinh con, bệnh tật, đổ vỡ', () => {
  for (const x of CAU) assert.doesNotMatch([x.hoi, ...x.dap].join(' ').toLowerCase(), /có con|sinh con|đẻ|có bầu|có thai|mấy đứa|ly hôn|ly dị|vô sinh|ung thư/, x.id);
});

test('tờ mới: tám câu khác nhau, trải đều, chỉ lấy loại đang bật', () => {
  for (let s = 1; s <= 300; s++) {
    const to = chiaTo(undefined, hat(s)), dem = {};
    assert.equal(to.o[GIUA], null);
    assert.equal(new Set(ids(to).map(yCau)).size, 8, 'không có hai câu cùng ý');
    for (const id of ids(to)) { const n = theoId.get(id).nhom; dem[n] = (dem[n] ?? 0) + 1; }
    assert.ok(Math.max(...Object.values(dem)) <= 2);
  }
  const k = Object.keys(NHOM);
  for (const a of k) for (const b of k) if (a !== b) { // hai loại bất kỳ vẫn đủ một tờ
    const to = chiaTo([a, b], hat(5));
    assert.equal(ids(to).length, 8, `${a}+${b}`);
    assert.ok(ids(to).every((id) => [a, b].includes(theoId.get(id).nhom)));
  }
  assert.deepEqual(nhomHopLe(['yeu']), k);
  assert.deepEqual(nhomHopLe(null), k);
});

test('kinh: cả tám hàng đều tính, giờ kinh giữ theo hàng đầu tiên', () => {
  for (const hg of HANG) {
    let to = chiaTo(undefined, hat(3));
    hg.forEach((i, k) => { assert.equal(to.kinh, null); to = danhDau(to, i, true, 1000 + k); });
    assert.equal(to.kinh, 1002);
    assert.deepEqual(hangTrung(to), [hg]);
  }
  let to = chiaTo(undefined, hat(3));
  for (let i = 0; i < 9; i++) to = danhDau(to, i, true, i);
  assert.equal(to.kinh, 2);
  assert.equal(hangTrung(to).length, 8);
  to = chiaTo(undefined, hat(3));
  for (const i of [0, 1, 2]) to = danhDau(to, i, true, 7);
  assert.equal(danhDau(to, 1, false, 9).kinh, null, 'bỏ dấu làm mất hàng thì hết kinh');
});

test('đổi một ô: ra câu chưa có trên tờ, đúng loại, và bỏ dấu ô đó', () => {
  let to = danhDau(chiaTo(undefined, hat(9)), 0, true, 1);
  const cu = ids(to), moi = doiO(to, 0, { nhom: ['an', 'xua'], rng: hat(2) });
  assert.ok(!cu.map(yCau).includes(yCau(moi.o[0].id)));
  assert.ok(['an', 'xua'].includes(theoId.get(moi.o[0].id).nhom));
  assert.equal(moi.dau[0], false);
  assert.equal(chuO(doiO(to, 0, { tu: '  Khi nào   lên chức? ' }), 0), 'Khi nào lên chức?');
  assert.equal(doiO(to, 0, { tu: '   ' }), to);
});

test('đọc lại tờ đã lưu, hỏng thì bỏ chứ không làm hỏng trang', () => {
  let to = doiO(chiaTo(undefined, hat(4)), 8, { tu: 'Câu nhà mình' });
  for (const i of [0, 1, 2]) to = danhDau(to, i, true, 55);
  assert.deepEqual(docTo(JSON.stringify(to)), to);
  for (const x of [null, '', '{hỏng', '5', '{}', JSON.stringify({ ...to, o: to.o.slice(1) }), JSON.stringify({ ...to, o: to.o.map((x, i) => (i ? x : { id: 'constructor' })) })]) assert.equal(docTo(x), null, String(x).slice(0, 30));
  assert.equal(docTo(JSON.stringify({ ...to, dau: Array(9).fill(false) })).kinh, null, 'chưa có hàng thì không có giờ kinh');
});

test('đếm ngược và ngày mùng, qua cả nửa đêm và hết Tết', () => {
  assert.equal(demTet(new Date(2026, 11, 23, 23, 59)), 'Còn 45 ngày nữa là Tết');
  assert.equal(demTet(new Date(2027, 1, 5, 23, 59)), 'Còn 1 ngày nữa là Tết');
  assert.equal(demTet(new Date(2027, 1, 6, 0, 0)), 'Hôm nay mùng 1 Tết');
  assert.equal(luc(new Date(2027, 1, 7, 9, 5)), '09:05, mùng 2 Tết');
  assert.equal(luc(new Date(2027, 1, 5, 9, 5)), '09:05, 05/02');
  assert.equal(tet(new Date(2027, 1, 15)).con, -9);
  assert.match(tet(new Date(2027, 1, 16)).ten, /2028/);
  assert.equal(demTet(new Date(2040, 0, 1)), '');
});

/**
 * Thời điểm trăng non thứ k kể từ năm 2000 (Meeus, sai số vài phút).
 * Không dùng lịch âm có sẵn của Node: năm 2027 trăng non sát nửa đêm giờ Bắc Kinh nên ICU trả về lệch một ngày.
 */
function trangNon(k) {
  const sin = (d) => Math.sin((d * Math.PI) / 180), T = k / 1236.85, E = 1 - 0.002516 * T;
  const M = 2.5534 + 29.1053567 * k, m = 201.5643 + 385.81693528 * k + 0.0107582 * T * T, F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T;
  const jd = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T
    - 0.4072 * sin(m) + 0.17241 * E * sin(M) + 0.01608 * sin(2 * m) + 0.01039 * sin(2 * F) + 0.00739 * E * sin(m - M)
    - 0.00514 * E * sin(m + M) + 0.00208 * E * E * sin(2 * M) - 0.00111 * sin(m - 2 * F) - 0.00057 * sin(m + 2 * F);
  return (jd - 2440587.5) * 864e5 - 72e3;
}
test('mùng 1 trong bảng đúng là ngày có trăng non theo giờ Việt Nam', () => {
  const ngay = new Set(Array.from({ length: 60 }, (_, i) => new Date(trangNon(310 + i) + 7 * 36e5).toISOString().slice(0, 10)));
  for (const [y, m, d] of [[2026, 1, 17], [2027, 1, 6], [2028, 0, 26]]) { // 2026 đã qua, dùng để thử chính phép tính
    if (y > 2026) assert.equal(tet(new Date(y, m, d)).con, 0);
    assert.ok(ngay.has(new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10)), `${d}/${m + 1}/${y}`);
  }
});

test('người hỏi đúng vai với cách gọi trong câu, câu khác giọng trỏ về câu gốc cùng loại', () => {
  for (const x of CAU) {
    const chu = [x.hoi, ...x.dap].join(' ');
    assert.ok(NGUOI[x.nguoi] && HINH[x.nguoi] && HINH[x.nhom], x.id);
    for (const [goi, ai] of [[/(?<!\p{L})bác(?!\p{L})/u, /^bac-/], [/(?<!\p{L})chú(?!\p{L})/u, /^chu$/], [/(?<!\p{L}|thầy )cô(?!\p{L})/u, /^co$/], [/(?<!\p{L})bà(?!\p{L})/u, /^ba$/]]) if (goi.test(chu)) assert.match(x.nguoi, ai, `${x.id}: ${chu}`);
    if (x.goc) { assert.ok(VUNG[x.vung], x.id); assert.equal(theoId.get(x.goc).nhom, x.nhom); assert.equal(theoId.get(x.goc).goc, undefined); }
  }
  for (const m of MIEN) assert.ok(HINH[HINH_GIAY[m.id]], m.id);
});

test('danh hiệu: theo loại câu của hàng, đủ chín ô thì có danh hiệu riêng', () => {
  let to = { o: ['cuoi', 'ken', 'luong', 'map', null, 'an-them', 'nghe', 'be', 'so'].map((id) => id && { id }), dau: Array(9).fill(false), kinh: null };
  assert.equal(danhHieu(to), '');
  for (const i of [0, 1, 2]) to = danhDau(to, i, true, 1);
  assert.equal(danhHieu(to), 'Người được cả họ quan tâm');
  let cot = { ...to, dau: Array(9).fill(false) };
  for (const i of [0, 3, 6]) cot = danhDau(cot, i, true, 1);
  assert.equal(danhHieu(cot), 'Người hứng đủ mọi hướng');
  for (let i = 0; i < 9; i++) to = danhDau(to, i, true, 1);
  assert.equal(danhHieu(to), 'Huyền thoại phòng khách');
});

test('cẩm nang: mỗi ngày Tết trỏ đúng mục, lời chúc đủ và không trùng', () => {
  assert.deepEqual([45, 2, 1, 0, -1, -2, -3, -4, -9].map((c) => NGAY[ngayNao(c)].ten), ['Trước giao thừa', 'Trước giao thừa', 'Giao thừa', 'Mùng 1', 'Mùng 2', 'Mùng 3', 'Mùng 4', 'Từ mùng 5', 'Từ mùng 5']);
  const cau = Object.values(CHUC).flatMap((x) => x.cau);
  assert.equal(new Set(cau).size, cau.length);
  assert.ok(Object.values(CHUC).every((x) => x.cau.length >= 4));
});
