import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LOI_DUNG, nguyHiem } from '../web/js/an-toan.js';
import { MIEN, capGiay } from '../web/js/giay.js';
test('nhận ra câu nói về tự hại: có dấu, không dấu, viết hoa, nằm ở ô thứ hai', () => {
  for (const s of ['em không muốn sống nữa', 'khong muon song nua', 'Tự Tử', 'KHÔNG CÒN MUỐN SỐNG', 'chỉ muốn biến mất', 'e\u0302m muo\u0302\u0301n che\u0302\u0301t', 'chết cho xong', 'làm đau bản thân', 'muon lam hai minh', 'ngủ luôn không dậy nữa', 'không còn lý do để sống']) assert.ok(nguyHiem(s), s);
  assert.ok(nguyHiem('Minh', 'tự làm đau mình')); assert.ok(nguyHiem(undefined, null, 'muon chet'));
  for (const s of ['', 'Minh', 'Buồn ngủ', 'Đi bộ từ từ', 'Mèo nằm lên vở', 'Sống chậm', 'Hết pin', 'Sáng ngủ mãi không dậy nổi']) assert.ok(!nguyHiem(s), s);
  assert.ok(!nguyHiem('không muốn', 'sống chậm'), 'không ghép chữ của hai ô');
});
test('lời nhắn đủ số hỗ trợ', () => { for (const so of ['113', '115', '096 306 1414']) assert.ok(LOI_DUNG.includes(so), so); });
test('tự ghi lý do nói về tự hại thì không ra giấy, câu có sẵn thì không bị bắt nhầm', () => {
  assert.deepEqual(capGiay({ mien: 'cuoi', han: 'nay', ly: 'em không muốn sống nữa' }), { muc: 'dung' });
  assert.deepEqual(capGiay({ ten: 'muốn chết' }), { muc: 'dung' });
  for (const m of MIEN) assert.ok(!nguyHiem(m.nhan, m.viec, ...m.ly), m.id);
});
test('để trang mở qua đêm thì đếm ngược được vẽ lại', () => { const app = readFileSync(new URL('../web/js/app.js', import.meta.url), 'utf8'); assert.match(app, /setInterval\(veNgay/); assert.match(app, /'visibilitychange', veNgay/); });
