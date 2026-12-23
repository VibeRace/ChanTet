import test from 'node:test';
import assert from 'node:assert/strict';
import { HAN, MIEN, capGiay } from '../web/js/giay.js';

test('mọi loại giấy với mọi thời hạn đều đủ chữ, bấm lý do khác thì xoay hết các lý do', () => {
  for (const m of MIEN) for (const h of HAN) {
    const ly = [0, 1, 2].map((lan) => capGiay({ mien: m.id, han: h.id, ten: 'Minh', lan }));
    assert.deepEqual(new Set(ly.map((x) => x.ly)), new Set(m.ly));
    assert.ok(ly.every((x) => x.ten === 'Minh' && x.han === h.chu && x.dau.length <= 2));
  }
});

test('thiếu lựa chọn thì chỉ đúng ô; tên và lý do để trống vẫn ra giấy', () => {
  assert.equal(capGiay({ han: 'ca' }).o, 'mien');
  assert.equal(capGiay({ mien: 'nhau' }).o, 'han');
  assert.equal(capGiay({ mien: 'nhau', han: 'ca', ten: '  ' }).ten, 'Người cầm giấy này');
  assert.equal(capGiay({ mien: 'nhau', han: 'ca', ly: ' Lái  xe ' }).ly, 'Lái xe');
});
