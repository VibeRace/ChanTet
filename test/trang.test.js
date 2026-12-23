import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { xuongDong } from '../web/js/anh.js';
import { MAU, hoaHopLe } from '../web/js/mau.js';
import { HINH } from '../web/js/hinh.js';

const doc = (f) => readFileSync(new URL(`../web/${f}`, import.meta.url), 'utf8');
const html = doc('index.html'), app = doc('js/app.js');

test('mọi phần tử app.js cần đều có trong trang, không trùng id', () => {
  const id = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(id).size, id.length);
  for (const [, x] of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(id.includes(x), x);
});

test('file trang dùng tới đều có, và trang không tải gì từ nơi khác', () => {
  for (const [, x] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) assert.ok(existsSync(new URL(`../web/${x}`, import.meta.url)), x);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(?:script|img|iframe)[^>]+src="https?:/);
  assert.doesNotMatch(app, /innerHTML|insertAdjacentHTML|fetch\(/);
});

test('ảnh xem trước đúng cỡ đã khai trong thẻ og', () => {
  const b = readFileSync(new URL('../web/mau.png', import.meta.url));
  const khai = (k) => Number(html.match(new RegExp(`og:image:${k}" content="(\\d+)"`))[1]);
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [khai('width'), khai('height')]);
});

test('xuống dòng không tràn bề rộng, không mất chữ, quá dài thì có dấu ba chấm', () => {
  const ctx = { measureText: (s) => ({ width: [...s].length * 10 }) };
  for (const s of ['một hai ba bốn năm sáu', 'W'.repeat(40), `ngắn ${'🏓'.repeat(25)} hết`, '']) {
    const ds = xuongDong(ctx, s, 100);
    assert.ok(ds.every((d) => [...d].length <= 10), s);
    assert.equal(ds.join('').replaceAll(' ', ''), s.replaceAll(' ', ''));
  }
  const cat = xuongDong(ctx, 'W'.repeat(40), 100, 2);
  assert.equal(cat.length, 2);
  assert.ok(cat[1].endsWith('…') && [...cat[1]].length <= 10);
});

test('hai theme đủ màu, chữ đủ tương phản, và màu trong style.css khớp với màu vẽ ảnh', () => {
  const sang = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const tp = (a, b) => { const [x, y] = [sang(a), sang(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const css = doc('style.css'), khoi = { mai: css.slice(css.indexOf(':root {')), dao: css.slice(css.indexOf(':root[data-hoa=dao] {')) };
  for (const [k, m] of Object.entries(MAU)) {
    assert.ok(HINH[k], k);
    assert.deepEqual(Object.keys(m), Object.keys(MAU.mai));
    for (const nen of [m.chinh, m.dam]) for (const chu of ['#ffffff', m.phu]) assert.ok(tp(nen, chu) >= 4.5, `${k}: ${chu} trên ${nen}`);
    assert.ok(tp(m.chinh, m.nhat) >= 3 && tp('#2b1512', m.nhat) >= 7);
    for (const [bien, mau] of [['do', m.chinh], ['dam', m.dam], ['vang', m.nhat], ['vang2', m.nhat2], ['giua', m.giua]]) assert.equal(khoi[k].match(new RegExp(`--${bien}: (#\\w+)`))[1], mau, `${k} --${bien}`);
  }
  assert.equal(hoaHopLe('constructor'), 'mai');
  assert.equal(hoaHopLe('dao'), 'dao');
});

test('gửi lại khi đang ở sẵn màn hình kết quả (tải lại trang, bấm Back) vẫn ra kết quả', () => {
  assert.ok(app.includes("toi('#to-giay')")); assert.ok(!app.includes("location.hash = '#to-giay'"));
});
