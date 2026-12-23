import { CAU, KIEU, NGUOI, NHOM, VUNG, theoId } from './cau.js';
import { CHUC, NGAY, ngayNao } from './camnang.js';
import { HINH_GIAY, svg } from './hinh.js';
import { giamChuyenDong, hoaRoi, phaoGiay, rung, trong } from './hieu-ung.js';
import { LOI_DUNG, TUA_DUNG, nguyHiem } from './an-toan.js';
import { CAU_GIUA, GIUA, chiaTo, chuO, danhDau, danhHieu, demTet, docTo, doiO, gon, hangTrung, luc, nhomHopLe, tet } from './loto.js';
import { HAN, MIEN, capGiay } from './giay.js';
import { MAU, hoaHopLe } from './mau.js';
import { taoFile, veGiay, veTo } from './anh.js';

const $ = (id) => document.getElementById(id);
function h(the, thuoc = {}, ...con) {
  const e = document.createElement(the);
  for (const [k, v] of Object.entries(thuoc)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v != null && v !== false) e.setAttribute(k, v);
  }
  e.append(...con.filter((x) => x != null));
  return e;
}
const TUA = document.title, DIA_CHI = location.href.split(/[?#]/)[0];
const doc = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };

let hen;
function bao(chu, hoanTac) {
  const t = $('bao');
  t.replaceChildren(chu, ...(hoanTac ? [h('button', { type: 'button', onclick: () => { t.hidden = true; hoanTac(); } }, 'Hoàn tác')] : []));
  t.hidden = false;
  clearTimeout(hen); hen = setTimeout(() => { t.hidden = true; }, hoanTac ? 8000 : 4000);
}

// ---------- Trang: mỗi trang một hash để nút Back của điện thoại hoạt động ----------

let coGiay = false;
function doiTrang({ dau = false } = {}) {
  const raGiay = coGiay && location.hash === '#to-giay';
  const nao = ['#giay', '#to-giay'].includes(location.hash) ? 'giay' : location.hash === '#cam-nang' ? 'cam' : 'loto';
  $('don').hidden = raGiay; $('kq').hidden = !raGiay;
  for (const [k, tua] of Object.entries({ loto: TUA, giay: 'Giấy miễn trừ · Chán Tết', cam: 'Cẩm nang ngày Tết · Chán Tết' })) {
    $(`trang-${k}`).hidden = k !== nao;
    if (k === nao) { $(`tab-${k}`).setAttribute('aria-current', 'page'); document.title = tua; } else $(`tab-${k}`).removeAttribute('aria-current');
  }
  for (const id of ['hop-cau', 'hop-anh']) if ($(id).open) $(id).close();
  if (dau) return;
  $('bao').hidden = true;
  document.querySelectorAll('.bay').forEach((e) => e.remove());
  scrollTo(0, 0);
  if (raGiay) $('kq-tua').focus({ preventScroll: true });
}
addEventListener('hashchange', () => doiTrang());
/** Đang ở đúng hash đó (tải lại trang, hoặc bấm Back về) thì không có hashchange, nên phải tự đổi trang. */
const toi = (hash) => { if (location.hash === hash) doiTrang(); else location.hash = hash; };

// ---------- Theme hoa mai, hoa đào ----------

const K_HOA = 'chan_tet_hoa';
let hoa = hoaHopLe(doc(K_HOA));
function datHoa(x) {
  hoa = hoaHopLe(x);
  document.documentElement.dataset.hoa = hoa;
  document.querySelector('meta[name=theme-color]').content = MAU[hoa].chinh;
  $('logo').src = hoa === 'dao' ? 'icon-dao.svg' : 'icon.svg';
  $('goc-hoa').replaceChildren(svg(hoa), svg(hoa), svg(hoa));
  for (const b of $('doi-hoa').children) b.setAttribute('aria-pressed', String(b.dataset.hoa === hoa));
}
$('doi-hoa').replaceChildren(...Object.entries(MAU).map(([k, m]) => h('button', { type: 'button', 'data-hoa': k, title: `Hoa ${m.nhan.toLowerCase()}`, onclick: () => {
  if (k === hoa) return;
  datHoa(k); ghi(K_HOA, k); veO();
  if (!$('kq').hidden) raGiay(); // giấy đang xem cũng đổi màu theo
  document.querySelectorAll('.bay').forEach((e) => e.remove());
  hoaRoi(MAU[k].roi);
} }, svg(k), h('span', { class: 'an' }, 'Hoa '), m.nhan)));
addEventListener('storage', (e) => { if (e.key === K_HOA) { datHoa(e.newValue); veO(); } });

// ---------- Ảnh: gửi hoặc lưu ----------

async function moiChoi(o) {
  try { if (navigator.share) { await navigator.share({ title: 'Lô tô họ hàng', text: 'Tết này chơi lô tô họ hàng không? Mỗi người một tờ, ai kinh trước thắng.', url: DIA_CHI }); return; } }
  catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(DIA_CHI); o('Đã sao chép link. Dán vào nhóm gia đình để rủ chơi.'); }
  catch { o(DIA_CHI); }
}
/** Ảnh kèm nút. `lop`: { giay, dau } để đóng dấu trước mắt người xem. File tạo sẵn vì Safari chỉ cho mở bảng chia sẻ ngay trong lúc bấm nút. */
async function oAnh(canvas, tenFile, moTa, lop) {
  const f = await taoFile(canvas, tenFile), dong = h('p', { class: 'mo nho', role: 'status' });
  const luu = () => {
    const url = URL.createObjectURL(f); h('a', { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    dong.textContent = 'Đã tải ảnh về máy. Không thấy ảnh thì nhấn giữ vào ảnh để lưu.';
  };
  const gui = async () => { try { await navigator.share({ files: [f] }); } catch (e) { if (e?.name !== 'AbortError') luu(); } };
  const co = !!navigator.canShare?.({ files: [f] });
  // Dùng data URL để nhấn giữ lưu được cả trong trình duyệt của Facebook, Zalo.
  const du = canvas.toDataURL('image/png'), co2 = lop && !giamChuyenDong();
  const anh = h('img', { src: co2 ? lop.giay.toDataURL('image/png') : du, alt: moTa, width: canvas.width, height: canvas.height });
  const dau = co2 ? h('img', { class: 'dong-dau', src: lop.dau.toDataURL('image/png'), alt: '' }) : null;
  if (dau) setTimeout(() => { rung(40); anh.src = du; anh.decode().catch(() => {}).then(() => dau.remove()); }, 750);
  return h('div', { class: 'o-anh' },
    h('div', { class: 'khung-anh' }, anh, dau),
    h('div', { class: 'nut-hang' },
      co ? h('button', { class: 'nut chinh', type: 'button', onclick: gui }, 'Gửi ảnh cho cả nhà') : null,
      h('button', { class: co ? 'nut' : 'nut chinh', type: 'button', onclick: luu }, 'Lưu ảnh'),
      h('button', { class: 'nut', type: 'button', onclick: () => moiChoi((t) => { dong.textContent = t; }) }, 'Gửi link')), dong);
}
for (const id of ['hop-cau', 'hop-anh']) $(id).addEventListener('click', (e) => { if (e.target === $(id) || e.target.closest('[data-dong]')) $(id).close(); });

// ---------- Lô tô ----------

const K_TO = 'chan_tet_to', K_NHOM = 'chan_tet_nhom', K_TEN = 'chan_tet_ten';
const docNhom = () => { try { return nhomHopLe(JSON.parse(doc(K_NHOM) ?? 'null')); } catch { return nhomHopLe(null); } };
let nhom = docNhom(), to = docTo(doc(K_TO)) ?? chiaTo(nhom), luuDuoc = true;
function luuTo() {
  const ok = ghi(K_TO, JSON.stringify(to));
  if (!ok && luuDuoc) bao('Trình duyệt không cho lưu. Đừng đóng trang khi đang chơi.');
  luuDuoc = ok;
}

/** `vua`: ô vừa đánh dấu, để vẽ vòng; `chia`: lật từng ô như chia bài. */
function veO({ vua = -1, chia = false } = {}) {
  const sang = new Set(hangTrung(to).flat()), nghe = to.dau.filter(Boolean).length;
  $('to').replaceChildren(...to.o.map((_, i) => h('button', { type: 'button', class: `o-cau${to.dau[i] ? ' nghe' : ''}${i === vua ? ' vua' : ''}${sang.has(i) ? ' trung' : ''}${i === GIUA ? ' giua' : ''}`, 'aria-pressed': String(to.dau[i]), onclick: () => (i === GIUA ? danh(i, !to.dau[i]) : moCau(i)) }, svg(i === GIUA ? 'nha' : theoId.get(to.o[i].id)?.nhom ?? hoa), h('span', {}, chuO(to, i)))));
  $('to').classList.toggle('chia', chia);
  $('dem').textContent = nghe === 9 ? 'Kinh cả tờ! Nghe đủ chín câu.' : sang.size ? `Kinh rồi! Đã nghe ${nghe}/9 câu.` : `Đã nghe ${nghe}/9 câu.`;
}
function danh(i, co) {
  const truoc = to, hang = hangTrung(to).length, d = new Date();
  to = danhDau(to, i, co, d.getTime()); luuTo(); veO({ vua: co ? i : -1 });
  $('to').children[i].focus({ preventScroll: true });
  if (!co) return;
  rung(15); nhay(theoId.get(to.o[i]?.id)?.nguoi);
  if (!hang && hangTrung(to).length) moToAnh('KINH!');
  else if (to.dau.every(Boolean) && !truoc.dau.every(Boolean)) moToAnh('KINH CẢ TỜ!');
}

/** Người hỏi câu này nhảy lên một cái ở hàng họ hàng phía trên tờ. */
function nhay(ai) {
  for (const e of $('ho-hang').children) { e.classList.remove('nhay'); if (!ai || e.dataset.ai === ai) { void e.getBoundingClientRect(); e.classList.add('nhay'); } }
}

/** Trong ô tự viết có câu nói về tự hại: thôi đùa, chỉ còn lời nhắn. */
function dungDua() {
  $('hop-cau-hoi').replaceChildren(h('h2', { id: 'hop-cau-tua', tabindex: '-1' }, TUA_DUNG));
  $('hop-cau-than').replaceChildren(h('p', {}, LOI_DUNG));
  if (!$('hop-cau').open) $('hop-cau').showModal();
  $('hop-cau-tua').focus({ preventScroll: true });
}

function moCau(i) {
  const x = to.o[i], cau = x.id ? theoId.get(x.id) : null, co = to.dau[i], dong = () => $('hop-cau').close();
  const doi = (tuy) => { const cu = to; to = doiO(to, i, tuy); if (to === cu) return; luuTo(); veO(); moCau(i); };
  const tu = h('input', { id: 'tu-viet', type: 'text', maxlength: 40, autocomplete: 'off', placeholder: 'vd: Khi nào cho bác uống rượu mừng?' });
  const ai = cau?.nguoi;
  $('hop-cau-hoi').replaceChildren(svg(ai ?? hoa, 'mat'), h('div', { class: 'loi-thoai' }, h('p', { class: 'nho' }, ai ? `${NGUOI[ai]}${cau.vung ? `, ${VUNG[cau.vung]}` : ''}` : 'Người nhà bạn'), h('h2', { id: 'hop-cau-tua', tabindex: '-1' }, chuO(to, i))));
  $('hop-cau-than').replaceChildren(...[
    cau ? h('dl', { class: 'dap' }, ...cau.dap.map((d, k) => h('div', {}, h('dt', {}, KIEU[k]), h('dd', {}, d)))) : h('p', { class: 'mo' }, 'Câu này của riêng nhà bạn, nên câu trả lời cũng để bạn tự nghĩ.'),
    h('button', { class: 'nut chinh to', type: 'button', onclick: () => { dong(); danh(i, !co); } }, co ? 'Bỏ đánh dấu' : 'Nghe rồi, đánh dấu'),
    co ? null : h('button', { class: 'nut', type: 'button', onclick: () => doi({ nhom }) }, 'Đổi câu khác'),
    co ? null : h('details', {}, h('summary', {}, 'Tự viết câu nhà mình hay hỏi'),
      h('form', { class: 'ghep', onsubmit: (e) => { e.preventDefault(); if (nguyHiem(tu.value)) dungDua(); else if (gon(tu.value)) doi({ tu: tu.value }); else tu.focus(); } }, h('label', { class: 'an', for: 'tu-viet' }, 'Câu tự viết'), tu, h('button', { class: 'nut', type: 'submit' }, 'Dùng'))),
  ].filter(Boolean));
  if (!$('hop-cau').open) $('hop-cau').showModal();
  $('hop-cau-tua').focus({ preventScroll: true });
}

async function moToAnh(tua) {
  if (nguyHiem($('ten-to').value)) { dungDua(); return; }
  const kinh = tua.startsWith('KINH');
  if (kinh && amThanh) trong();
  const t = tet(new Date()), ten = gon($('ten-to').value, 30), nghe = to.o.map((_, i) => (to.dau[i] ? chuO(to, i) : null)).filter(Boolean);
  const moTa = `Tờ lô tô họ hàng${ten ? ` của ${ten}` : ''}. ${to.kinh ? `Kinh lúc ${luc(new Date(to.kinh))}. Danh hiệu: ${danhHieu(to)}. ` : ''}Đã nghe ${nghe.length} trên 9 câu${nghe.length ? `: ${nghe.join('; ')}` : ''}.`;
  try { $('hop-anh-than').replaceChildren(await oAnh(veTo(to, { hoa, ten, tet: t?.ten ?? '', kinhLuc: to.kinh ? luc(new Date(to.kinh)) : '' }), 'lo-to-ho-hang.png', moTa)); }
  catch (e) { bao(e.message); return; }
  $('hop-anh-tua').textContent = tua; $('hop-anh-tua').classList.toggle('kinh', kinh);
  $('danh-hieu').textContent = kinh ? `Danh hiệu: ${danhHieu(to)}` : ''; $('danh-hieu').hidden = !kinh;
  $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
  if (kinh) { phaoGiay(MAU[hoa].phao, $('hop-anh'), tua === 'KINH!' ? 130 : 240); rung([60, 60, 60, 60, 160]); nhay(); }
}
$('khoe').addEventListener('click', () => moToAnh('Tờ lô tô của bạn'));
$('ru').addEventListener('click', () => moiChoi(bao));
$('to-moi').addEventListener('click', () => {
  const cu = to; to = chiaTo(nhom); luuTo(); veO({ chia: true });
  bao('Đã đổi tờ mới.', () => { to = cu; luuTo(); veO(); });
});

$('nhom').replaceChildren(...Object.entries(NHOM).map(([k, n]) => h('label', { class: 'gat' }, h('input', { type: 'checkbox', value: k, checked: nhom.includes(k) }), n)));
$('nhom').addEventListener('change', (e) => {
  const chon = [...$('nhom').querySelectorAll('input:checked')].map((x) => x.value);
  if (chon.length < 2) { e.target.checked = true; bao('Cần ít nhất hai loại để đủ câu cho một tờ.'); return; }
  nhom = chon; ghi(K_NHOM, JSON.stringify(nhom));
  // Câu thuộc loại vừa tắt mà chưa nghe thì đổi ngay, không bắt chia lại cả tờ.
  to.o.forEach((x, i) => { if (x?.id && !to.dau[i] && !nhom.includes(theoId.get(x.id).nhom)) to = doiO(to, i, { nhom }); });
  luuTo(); veO();
});
for (const id of ['ten-to', 'ten']) $(id).value = gon(doc(K_TEN), 30);
$('ten-to').addEventListener('change', () => { ghi(K_TEN, gon($('ten-to').value, 30)); $('ten').value = gon($('ten-to').value, 30); });
addEventListener('storage', (e) => { if (e.key === K_TO || e.key === null) { to = docTo(doc(K_TO)) ?? to; if ($('hop-cau').open) $('hop-cau').close(); veO(); } });

let amThanh = doc('chan_tet_am') === '1';
$('am').checked = amThanh;
$('am').addEventListener('change', () => { amThanh = $('am').checked; ghi('chan_tet_am', amThanh ? '1' : '0'); if (amThanh) trong(); });
$('ho-hang').replaceChildren(...Object.keys(NGUOI).map((k) => h('span', { 'data-ai': k }, svg(k))));

// ---------- Giấy miễn trừ ----------

const don = $('don');
const chon = (ten, ds, hinh) => ds.map((x) => h('label', {}, h('input', { type: 'radio', name: ten, value: x.id }), h('span', {}, hinh ? svg(hinh[x.id]) : null, x.nhan)));
$('o-mien').replaceChildren(...chon('mien', MIEN, HINH_GIAY)); $('o-han').replaceChildren(...chon('han', HAN));
let lan = 0;
async function raGiay() {
  const r = capGiay({ ...Object.fromEntries(new FormData(don)), lan });
  if (r.loi) {
    $('loi').textContent = r.loi;
    const o = $(`o-${r.o}`).querySelector('input'); o.focus({ preventScroll: true }); o.closest('fieldset').scrollIntoView({ block: 'center' });
    return false;
  }
  const dung = r.muc === 'dung';
  $('kq-tua').textContent = dung ? TUA_DUNG : 'Đơn đã được duyệt';
  if (dung) { $('kq-than').replaceChildren(h('p', { class: 'the' }, LOI_DUNG)); $('ly-khac').hidden = true; coGiay = true; return true; }
  const d = new Date(), ngay = [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((x) => String(x).padStart(2, '0')).join('/');
  const moTa = `Giấy miễn trừ. Cấp cho ${r.ten}. Được miễn ${r.viec}. Lý do: ${r.ly} Hiệu lực: ${r.han}. Con dấu: ${r.dau.join(' ')}.`;
  try { $('kq-than').replaceChildren(await oAnh(veGiay(r, ngay, { hoa }), 'giay-mien-tru-tet.png', moTa, { giay: veGiay(r, ngay, { hoa, phan: 'giay' }), dau: veGiay(r, ngay, { phan: 'dau' }) })); }
  catch (e) { $('loi').textContent = e.message; return false; }
  $('ly-khac').hidden = !!gon($('ly').value);
  coGiay = true;
  return true;
}
don.addEventListener('input', () => { $('loi').textContent = ''; });
don.addEventListener('submit', async (e) => { e.preventDefault(); lan = 0; if (await raGiay()) toi('#to-giay'); });
$('ly-khac').addEventListener('click', () => { lan++; raGiay(); });
$('giay-khac').addEventListener('click', () => { location.hash = '#giay'; });

// ---------- Cẩm nang ----------

let ngayVe = '';
/** Đếm ngược tới Tết và dấu "Hôm nay"; sang ngày mới thì vẽ lại, vì nhiều người để trang mở qua đêm. */
function veNgay() {
  const now = new Date(); if (now.toDateString() === ngayVe) return;
  ngayVe = now.toDateString();
  const homNay = tet(now), nayLa = homNay && homNay.con < 40 ? ngayNao(homNay.con) : -1;
  $('tet-toi').textContent = demTet(now);
  $('ngay').replaceChildren(...NGAY.map((x, i) => h('li', { class: i === nayLa ? 'nay' : null, 'aria-current': i === nayLa ? 'date' : null },
    h('h3', {}, x.ten, i === nayLa ? h('span', { class: 'nhan' }, 'Hôm nay') : null), h('p', {}, x.se), h('p', { class: 'meo' }, h('b', {}, 'Mẹo: '), x.meo))));
}
veNgay(); setInterval(veNgay, 30_000);
document.addEventListener('visibilitychange', veNgay);
let chucAi = Object.keys(CHUC)[0], chucThu = 0;
const veChuc = () => { const ds = CHUC[chucAi].cau; $('chuc').textContent = ds[chucThu % ds.length]; };
$('o-chuc').replaceChildren(...chon('chuc-ai', Object.entries(CHUC).map(([id, x]) => ({ id, nhan: x.nhan }))));
$('o-chuc').querySelector('input').checked = true;
$('o-chuc').addEventListener('change', (e) => { chucAi = e.target.value; chucThu = 0; veChuc(); });
$('chuc-khac').addEventListener('click', () => { chucThu++; veChuc(); });
$('chuc-chep').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('chuc').textContent); bao('Đã chép lời chúc.'); } catch { bao('Không chép được. Nhấn giữ vào lời chúc để chép.'); }
});
veChuc();

$('so-cau').textContent = CAU.length;
$('cau-giua').textContent = CAU_GIUA;
datHoa(hoa); veO({ chia: true }); luuTo();
doiTrang({ dau: true });
hoaRoi(MAU[hoa].roi);
