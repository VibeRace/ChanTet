/** Giấy miễn trừ ngày Tết. Không có DOM. `dau`: chữ trên con dấu, mỗi phần tử một dòng. */
import { nguyHiem } from './an-toan.js';
import { gon } from './loto.js';

export const MIEN = [
  { id: 'cuoi', nhan: 'Chuyện cưới xin', dau: ['MIỄN HỎI', 'CƯỚI XIN'], viec: 'trả lời mọi câu hỏi về chuyện cưới xin', ly: ['Đã trả lời năm ngoái, đáp án chưa đổi.', 'Có tin sẽ tự báo, không cần nhắc.', 'Người trong cuộc cũng đang chờ tin.'] },
  { id: 'luong', nhan: 'Chuyện lương thưởng', dau: ['MIỄN KHAI', 'LƯƠNG THƯỞNG'], viec: 'khai báo lương, thưởng và số dư', ly: ['Con số quá nhỏ để nhìn bằng mắt thường.', 'Đã khai với ví, ví cũng buồn.', 'Lương về rồi, và đi rồi.'] },
  { id: 'nhau', nhan: 'Nhậu', dau: ['MIỄN', 'UỐNG'], viec: 'uống rượu bia dưới mọi hình thức ép mời', ly: ['Còn phải lái xe về.', 'Cần một người tỉnh để dọn mâm.', 'Uống nước lọc vẫn vui như thường.'] },
  { id: 'an', nhan: 'Ăn thêm', dau: ['MIỄN', 'ĂN THÊM'], viec: 'ăn thêm dù chỉ một miếng nữa', ly: ['Đây là mâm thứ tư trong ngày.', 'Bụng đã hết chỗ từ mâm trước.', 'Còn ba nhà nữa đang chờ cơm.'] },
  { id: 'so', nhan: 'Bị so sánh', dau: ['MIỄN', 'SO SÁNH'], viec: 'bị so sánh với con nhà bên cạnh', ly: ['Hai bên không cùng hạng cân.', 'Con nhà bên cũng đang xin giấy này.', 'Mỗi nhà một mâm, mỗi người một kiểu.'] },
  { id: 'bat', nhan: 'Rửa bát một bữa', dau: ['MIỄN RỬA BÁT', '(MỘT BỮA)'], viec: 'rửa bát trong đúng một bữa', ly: ['Đã rửa từ hai chín Tết tới giờ.', 'Hôm qua làm vỡ hai cái, cần nghỉ ngơi.', 'Nhường cơ hội cho người chưa rửa lần nào.'] },
  { id: 'day', nhan: 'Dậy sớm', dau: ['MIỄN', 'DẬY SỚM'], viec: 'dậy trước mặt trời để tiếp khách', ly: ['Đêm qua thức đón năm mới, chưa đón xong.', 'Khách tới lúc sáu giờ là khách nhầm giờ.', 'Ngủ đủ giấc thì cả năm mới tươi.'] },
  { id: 'may', nhan: 'Sửa máy cho cả họ', dau: ['MIỄN', 'SỬA MÁY'], viec: 'sửa điện thoại, máy tính và ti vi cho cả họ', ly: ['Hôm nay đã cài lại ba cái điện thoại.', 'Biết dùng máy không có nghĩa là biết sửa.', 'Thợ cũng cần được ăn Tết.'] },
  { id: 'tre', nhan: 'Trông trẻ con', dau: ['MIỄN', 'TRÔNG TRẺ'], viec: 'trông lũ trẻ trong lúc cả nhà đánh bài', ly: ['Các em đã thắng tuyệt đối.', 'Hết pin trước các em từ lâu.', 'Bộ đồ này mới, chưa muốn có hình vẽ.'] },
  { id: 'hat', nhan: 'Hát karaoke', dau: ['MIỄN', 'LÊN HÁT'], viec: 'lên hát karaoke góp vui', ly: ['Vì sự bình yên của hàng xóm.', 'Giọng đang được bảo tồn.', 'Bài tủ đã có chú giành trước.'] },
];
export const HAN = [{ id: 'nay', nhan: 'Hôm nay', chu: 'Trong hôm nay' }, { id: 'ba', nhan: 'Hết mùng 3', chu: 'Tới hết mùng 3' }, { id: 'ca', nhan: 'Cả Tết', chu: 'Tới khi hết bánh mứt' }];

const bam = (s) => { let n = 7; for (const k of s) n = (n * 31 + k.codePointAt(0)) >>> 0; return n; };

/** `lan`: bấm "Lý do khác" bao nhiêu lần. Người dùng tự ghi lý do thì dùng lý do đó. Trả { muc: 'dung' } nếu cần dừng đùa. */
export function capGiay({ mien, han, ten, ly, lan = 0 }) {
  if (nguyHiem(ten, ly)) return { muc: 'dung' };
  const m = MIEN.find((x) => x.id === mien), h = HAN.find((x) => x.id === han);
  if (!m) return { loi: 'Chọn việc muốn được miễn đã nhé.', o: 'mien' };
  if (!h) return { loi: 'Chọn thời hạn của giấy.', o: 'han' };
  const t = gon(ten, 30);
  return { mien, ten: t || 'Người cầm giấy này', viec: m.viec, dau: m.dau, han: h.chu, ly: gon(ly, 80) || m.ly[(bam(t + mien) + lan) % m.ly.length] };
}
