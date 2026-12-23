/** Vẽ tờ lô tô (1080×1350) và giấy miễn trừ (1080×1080) bằng Canvas, không cần thư viện. */
import { theoId } from './cau.js';
import { HINH_GIAY, veHinh } from './hinh.js';
import { MAU } from './mau.js';
import { GIUA, chuO, danhHieu, hangTrung } from './loto.js';

/** Người nhận ảnh gõ địa chỉ này là tự chơi được. */
export const LINK = 'viberace.github.io/ChanTet';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
/** Con dấu luôn đỏ, theme nào cũng vậy. */
const DO = '#b3201f', GIAY = '#fffdf7', MUC = '#2b1512';

/** Xuống dòng theo bề rộng; từ quá dài thì cắt giữa từ, quá số dòng thì thêm dấu ba chấm. */
export function xuongDong(ctx, text, rong, toiDa = 9) {
  const ds = [];
  let cur = '';
  for (let tu of String(text).split(/\s+/).filter(Boolean)) {
    const thu = cur ? `${cur} ${tu}` : tu;
    if (ctx.measureText(thu).width <= rong) { cur = thu; continue; }
    if (cur) ds.push(cur);
    while (ctx.measureText(tu).width > rong) {
      const kt = [...tu];
      let n = kt.length;
      while (n > 1 && ctx.measureText(kt.slice(0, n).join('')).width > rong) n--;
      ds.push(kt.slice(0, n).join(''));
      tu = kt.slice(n).join('');
      if (!tu) break;
    }
    cur = tu;
  }
  if (cur) ds.push(cur);
  if (ds.length <= toiDa) return ds;
  const giu = ds.slice(0, toiDa);
  let cuoi = [...giu[toiDa - 1]];
  while (cuoi.length > 1 && ctx.measureText(`${cuoi.join('')}…`).width > rong) cuoi = cuoi.slice(0, -1);
  giu[toiDa - 1] = `${cuoi.join('').trimEnd()}…`;
  return giu;
}
function viet(ctx, text, x, y, rong, cao, toiDa) {
  for (const d of xuongDong(ctx, text, rong, toiDa)) { ctx.fillText(d, x, y); y += cao; }
  return y;
}
function khung(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function hop(ctx, x, y, w, h, r) {
  const [a, b] = Array.isArray(r) ? r : [r, r]; // [góc trên, góc dưới]
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, a);
  ctx.arcTo(x + w, y + h, x, y + h, b);
  ctx.arcTo(x, y + h, x, y, b);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** Con dấu nghiêng: khung kép, mỗi phần tử của `dong` một dòng. */
function dongDau(ctx, dong, x, y, { mau = DO, co = 38, nghieng = -0.12, nen = null } = {}) {
  const cao = co * 1.26;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(nghieng); ctx.font = `800 ${co}px ${SANS}`;
  const w = Math.max(...dong.map((d) => ctx.measureText(d).width)) + co * 1.7, h = dong.length * cao + co * 1.25;
  if (nen) { ctx.fillStyle = nen; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); }
  ctx.strokeStyle = ctx.fillStyle = mau;
  ctx.lineWidth = 7; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 8); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  dong.forEach((d, i) => ctx.fillText(d, 0, (i - (dong.length - 1) / 2) * cao + 2));
  ctx.restore();
}
/** Bông hoa của theme, tâm ở (x, y). */
function bong(ctx, hoa, x, y, r, xoay = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(xoay); veHinh(ctx, hoa, -1.4 * r, -1.4 * r, 2.8 * r); ctx.restore();
}
function nenDo(ctx, W, H, m) {
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, m.chinh); g.addColorStop(1, m.dam);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/** @param to tờ lô tô; `ten` người chơi (có thể trống); `tet` dòng phụ; `kinhLuc` giờ kinh đã viết thành chữ; `hoa` theme. */
export function veTo(to, { ten = '', tet = '', kinhLuc = '', hoa = 'mai' } = {}) {
  const m = MAU[hoa];
  const W = 1080, H = 1350, L = 60, [c, ctx] = khung(W, H), trung = hangTrung(to), nghe = to.dau.filter(Boolean).length;
  const font = (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; };
  nenDo(ctx, W, H, m);
  bong(ctx, hoa, W - 118, 116, 58, 0.2); bong(ctx, hoa, W - 218, 74, 32, 0.7); bong(ctx, hoa, W - 60, 208, 26, 0.4);
  ctx.fillStyle = m.nhat; font(800, 76); ctx.fillText('Lô tô họ hàng', L, 132);
  ctx.fillStyle = m.phu; font(500, 33); ctx.fillText(xuongDong(ctx, [ten && `Tờ của ${ten}`, tet].filter(Boolean).join(' · ') || 'Nghe câu nào, đánh dấu câu đó', W - 2 * L - 90, 1)[0], L, 188);

  const o = 312, k = 12, y0 = 236, sang = new Set(trung.flat());
  for (let i = 0; i < 9; i++) {
    const x = L + (i % 3) * (o + k), y = y0 + Math.floor(i / 3) * (o - 22 + k), h = o - 22, co = to.dau[i];
    ctx.fillStyle = co ? (sang.has(i) ? m.nhat : m.nhat2) : i === GIUA ? m.giua : GIAY;
    hop(ctx, x, y, o, h, 16); ctx.fill();
    if (co) { // hạt dưa đánh dấu, nằm dưới chữ
      ctx.save(); ctx.globalAlpha = 0.2; ctx.strokeStyle = m.chinh; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.ellipse(x + o / 2, y + h / 2, 128, 112, -0.15, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    ctx.fillStyle = MUC; ctx.textAlign = 'center'; font(700, 38);
    let ds = xuongDong(ctx, chuO(to, i), o - 44, 5);
    if (ds.length > 4) { font(700, 32); ds = xuongDong(ctx, chuO(to, i), o - 40, 5); }
    const cao = ds.length > 4 ? 40 : 46, hinh = 72, dinh = y + (h - hinh - 8 - ds.length * cao) / 2;
    ctx.fillStyle = '#fffdf7'; ctx.beginPath(); ctx.arc(x + o / 2, dinh + hinh / 2, hinh / 2 + 3, 0, Math.PI * 2); ctx.fill(); // nền sáng để hình vàng không chìm vào ô vàng
    veHinh(ctx, i === GIUA ? 'nha' : theoId.get(to.o[i].id)?.nhom ?? hoa, x + (o - 52) / 2, dinh + 10, 52);
    ctx.fillStyle = MUC;
    let ty = dinh + hinh + 8 + cao * 0.8;
    for (const d of ds) { ctx.fillText(d, x + o / 2, ty); ty += cao; }
    ctx.textAlign = 'left';
  }
  const ty = y0 + 3 * (o - 22 + k);
  ctx.fillStyle = '#fff'; font(700, 38);
  ctx.fillText(nghe === 9 ? 'Nghe đủ cả chín câu.' : `Đã nghe ${nghe}/9 câu`, L, ty + 52);
  if (trung.length) { ctx.fillStyle = m.nhat; font(700, 32); ctx.fillText(danhHieu(to), L, ty + 97); }
  ctx.fillStyle = m.phu; font(500, 30);
  ctx.fillText(trung.length ? (kinhLuc ? `Kinh lúc ${kinhLuc}` : 'Đã kinh') : 'Đủ ba câu một hàng là kinh', L, ty + (trung.length ? 138 : 98));
  font(600, 26); ctx.fillText(LINK, L, H - 30);
  if (trung.length) dongDau(ctx, nghe === 9 ? ['KINH', 'CẢ TỜ!'] : ['KINH!'], W - 218, ty + 84, { mau: DO, co: nghe === 9 ? 48 : 74, nghieng: -0.1, nen: GIAY });
  return c;
}

/**
 * @param g kết quả của `capGiay`; `ngay` chuỗi ngày in trên giấy.
 * `phan`: 'giay' là giấy chưa đóng dấu, 'dau' là riêng con dấu trên nền trong, để làm hiệu ứng đóng dấu.
 */
export function veGiay(g, ngay, { phan, hoa = 'mai' } = {}) {
  const m = MAU[hoa];
  const S = 1080, L = 128, W = S - 2 * L, [c, ctx] = khung(S, S);
  const font = (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; };
  const dau = () => dongDau(ctx, g.dau, S - 324, S - 210, { co: 40 });
  if (phan === 'dau') { dau(); return c; }
  nenDo(ctx, S, S, m);
  ctx.fillStyle = GIAY; hop(ctx, 56, 56, S - 112, S - 112, 12); ctx.fill();
  ctx.strokeStyle = m.vien; ctx.lineWidth = 4; hop(ctx, 76, 76, S - 152, S - 152, 6); ctx.stroke();
  bong(ctx, hoa, S - 92, 92, 52, 0.3); bong(ctx, hoa, 92, S - 92, 52, 0.9);

  ctx.fillStyle = '#7a4a3c'; font(600, 27); ctx.fillText('BAN CỨU TRỢ NGÀY TẾT', L, 150);
  ctx.textAlign = 'right'; ctx.fillText(ngay, S - L - 48, 150); ctx.textAlign = 'left';
  veHinh(ctx, HINH_GIAY[g.mien], S - L - 190, 186, 150);
  ctx.fillStyle = m.chinh; font(800, 78); ctx.fillText('Giấy miễn trừ', L, 254);
  ctx.fillStyle = '#7a4a3c'; font(500, 29); ctx.fillText('Cấp cho', L, 324);
  ctx.fillStyle = MUC; font(800, 54);
  let y = viet(ctx, g.ten, L, 384, W, 60, 2) + 14;
  ctx.fillStyle = '#7a4a3c'; font(500, 29); ctx.fillText('Được miễn', L, y); y += 50;
  ctx.fillStyle = MUC; font(700, 42); y = viet(ctx, g.viec, L, y, W, 50, 2) + 14;
  ctx.fillStyle = '#7a4a3c'; font(500, 29); ctx.fillText('Lý do', L, y); y += 44;
  ctx.fillStyle = MUC; font(500, 35); viet(ctx, g.ly, L, y, W, 44, 3);

  ctx.fillStyle = '#7a4a3c'; font(500, 29); ctx.fillText('Hiệu lực', L, S - 226);
  ctx.fillStyle = MUC; font(700, 35); ctx.fillText(g.han, L, S - 180);
  if (phan !== 'giay') dau();
  ctx.fillStyle = '#7a4a3c'; font(600, 25); ctx.fillText(LINK, L + 48, S - 108);
  return c;
}

export async function taoFile(canvas, ten) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh, thử lại giúp nhé.');
  return new File([blob], ten, { type: 'image/png' });
}
