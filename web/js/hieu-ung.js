/** Cánh hoa, pháo giấy và tiếng trống. Người dùng chọn giảm chuyển động trong máy thì không có gì bay. */
const it = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const giamChuyenDong = it;

/** Một lớp Canvas phủ màn hình, tự gỡ khi mọi hạt đã rơi hết. `cha`: hộp đang mở, để hạt bay trên hộp. */
function bay(cha, hat, dt = 1 / 60) {
  const c = document.createElement('canvas'), ti = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
  c.className = 'bay'; c.setAttribute('aria-hidden', 'true'); c.width = W * ti; c.height = H * ti;
  cha.append(c);
  const x = c.getContext('2d');
  let truoc = 0;
  const ve = (t) => {
    const d = truoc ? Math.min((t - truoc) / 1000, 0.05) : dt; truoc = t;
    x.setTransform(ti, 0, 0, ti, 0, 0); x.clearRect(0, 0, W, H);
    let con = false;
    for (const h of hat) {
      if ((h.cho -= d) > 0) { con = true; continue; }
      h.vy += h.g * d; h.vx *= 1 - h.can * d; h.x += (h.vx + Math.sin((h.pha += d * 2.4)) * h.lac) * d; h.y += h.vy * d; h.xoay += h.vx2 * d;
      if (h.y > H + 30) continue;
      con = true;
      x.save(); x.translate(h.x, h.y); x.rotate(h.xoay); x.fillStyle = h.mau;
      if (h.hoa) { x.beginPath(); x.ellipse(0, 0, h.co, h.co * 0.62 * Math.max(0.25, Math.abs(Math.cos(h.pha))), 0, 0, Math.PI * 2); x.fill(); } else x.fillRect(-h.co / 2, -h.co / 4, h.co, (h.co / 2) * Math.cos(h.pha * 2));
      x.restore();
    }
    if (con && c.isConnected) requestAnimationFrame(ve); else c.remove();
  };
  requestAnimationFrame(ve);
}
const n = (a, b) => a + Math.random() * (b - a), mot = (ds) => ds[Math.floor(Math.random() * ds.length)];

/** Cánh hoa rơi một lượt rồi thôi, không lặp mãi cho đỡ tốn pin. */
export function hoaRoi(mau, cha = document.body, so = 22) {
  if (it()) return;
  bay(cha, Array.from({ length: so }, () => ({ x: n(0, innerWidth), y: -20, vx: n(-12, 12), vy: n(130, 210), g: 0, can: 0, lac: n(15, 40), pha: n(0, 6), xoay: n(0, 6), vx2: n(-1.5, 1.5), co: n(5, 9), cho: n(0, 1.8), hoa: true, mau: mot(mau) })));
}
/** Pháo giấy bắn lên từ hai góc dưới. */
export function phaoGiay(mau, cha, so = 130) {
  if (it()) return;
  const H = innerHeight, W = innerWidth;
  bay(cha, Array.from({ length: so }, (_, i) => ({ x: i % 2 ? W + 5 : -5, y: H * 0.86, vx: (i % 2 ? -1 : 1) * n(0.25, 1.25) * W, vy: -n(0.75, 1.45) * H, g: H * 1.5, can: 1.1, lac: 25, pha: n(0, 6), xoay: n(0, 6), vx2: n(-7, 7), co: n(8, 15), cho: n(0, 0.35), hoa: i % 5 === 0, mau: mot(mau) })));
}

let am;
/** Ba tiếng trống và một tiếng chuông, tự tạo bằng Web Audio nên không phải tải file. */
export function trong() {
  try {
    am ??= new AudioContext(); am.resume();
    const t0 = am.currentTime + 0.03;
    const keu = (t, f1, f2, dai, to, kieu) => {
      const o = am.createOscillator(), g = am.createGain();
      o.type = kieu; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dai);
      g.gain.setValueAtTime(to, t); g.gain.exponentialRampToValueAtTime(0.001, t + dai);
      o.connect(g).connect(am.destination); o.start(t); o.stop(t + dai);
    };
    for (const [d, to] of [[0, 0.5], [0.17, 0.5], [0.34, 0.8]]) { keu(t0 + d, 190, 55, 0.3, to, 'sine'); keu(t0 + d, 420, 90, 0.06, to * 0.4, 'triangle'); }
    keu(t0 + 0.52, 880, 870, 1.2, 0.16, 'sine'); keu(t0 + 0.52, 1320, 1310, 0.9, 0.08, 'sine');
  } catch { /* máy không cho phát tiếng thì thôi */ }
}
export const rung = (kieu) => { try { navigator.vibrate?.(kieu); } catch { /* không rung được thì thôi */ } };
