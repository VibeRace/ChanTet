/**
 * Những câu chắc chắn sẽ nghe ngày Tết. Mỗi câu có ba cách đáp: [ngoan, hài, lảng].
 * Nguyên tắc: cười tình huống, không chê người hỏi; không đưa chuyện sinh con, bệnh tật, đổ vỡ.
 * Câu đáp phải nói ra miệng được trước mặt người lớn.
 */
export const NHOM = { yeu: 'Cưới xin', viec: 'Công việc, tiền bạc', hinh: 'Ngoại hình', so: 'So sánh', an: 'Ăn nhậu', xua: 'Chuyện xưa' };
export const KIEU = ['Ngoan', 'Hài', 'Lảng'];

/** Người hỏi, có hình trong hinh.js. Câu đáp gọi "bác", "chú" thì người hỏi phải đúng vai đó. */
export const NGUOI = { 'bac-gai': 'Bác gái', 'bac-trai': 'Bác trai', co: 'Cô', chu: 'Chú', ba: 'Bà', ong: 'Ông' };
export const VUNG = { bac: 'giọng Bắc', trung: 'giọng Trung', nam: 'giọng Nam' };

const c = (id, nhom, nguoi, hoi, ngoan, hai, lang) => ({ id, nhom, nguoi, hoi, dap: [ngoan, hai, lang] });
/** Cùng một ý với câu `goc` nhưng nói theo giọng vùng khác; một tờ không có hai câu cùng ý. */
const v = (vung, goc, ...x) => ({ ...c(...x), vung, goc });
export const CAU = [
  c('cuoi', 'yeu', 'bac-gai', 'Bao giờ cho ăn cưới?', 'Dạ có tin là nhà mình biết đầu tiên ạ.', 'Dạ con đang chờ giá vàng xuống.', 'Dạ từ từ ạ. Mà bánh năm nay ai gói khéo thế?'),
  c('nguoi-yeu', 'yeu', 'co', 'Có người yêu chưa?', 'Dạ chưa, có là con dẫn về chào cả nhà liền.', 'Dạ có rồi, mà bên kia chưa biết.', 'Dạ để con ra xem nồi nước sôi chưa đã.'),
  c('dan-ve', 'yeu', 'co', 'Sao không dẫn ai về?', 'Dạ năm nay con về một mình cho gọn ạ.', 'Dạ con sợ nhà mình không đủ ghế.', 'Dạ con dẫn cái bụng đói về thôi, sắp ăn chưa ạ?'),
  c('ken', 'yeu', 'bac-gai', 'Kén quá là ế đấy', 'Dạ con cũng đang cố bớt kén ạ.', 'Dạ con không kén, tại người ta kén trước.', 'Dạ vâng. Món này ai nấu mà ngon vậy ạ?'),
  c('ngay-xua-cuoi', 'yeu', 'bac-trai', 'Tuổi này ngày xưa là cưới lâu rồi', 'Dạ các bác ngày xưa giỏi thật ạ.', 'Dạ ngày xưa nhà cũng rẻ hơn ạ.', 'Dạ thế ngày xưa hai bác quen nhau thế nào ạ?'),
  c('mai-moi', 'yeu', 'bac-gai', 'Để bác giới thiệu cho một đám', 'Dạ con cảm ơn bác, để con suy nghĩ ạ.', 'Dạ đám giỗ thì con đi liền.', 'Dạ để ăn xong bữa này đã ạ.'),
  c('sang-nam-co-doi', 'yeu', 'bac-gai', 'Sang năm phải có đôi đấy nhé', 'Dạ con ghi nhận ạ.', 'Dạ con có đôi rồi, đôi dép.', 'Dạ con chúc bác năm mới nhiều sức khỏe!'),

  c('luong', 'viec', 'bac-trai', 'Lương tháng được mấy chục?', 'Dạ con đủ sống ạ, cảm ơn bác hỏi thăm.', 'Dạ lương con như pháo hoa, đẹp mà mau tắt.', 'Dạ dạo này cái gì cũng lên giá bác nhỉ?'),
  c('thuong', 'viec', 'chu', 'Thưởng Tết được bao nhiêu?', 'Dạ công ty cũng có chút động viên ạ.', 'Dạ được cuốn lịch rất đẹp ạ.', 'Dạ để con đi rót thêm trà.'),
  c('nghe', 'viec', 'bac-trai', 'Rốt cuộc là làm nghề gì?', 'Dạ con làm văn phòng, ngồi máy tính ạ.', 'Dạ nghề chính của con là đi họp.', 'Dạ nghề của bác hồi trẻ mới hay, bác kể lại đi ạ.'),
  c('sua-may', 'viec', 'bac-trai', 'Sửa hộ bác cái điện thoại', 'Dạ bác đưa con xem thử ạ.', 'Dạ con sửa được, mà chỉ bảo hành tới hết mùng 1.', 'Dạ để con rửa tay đã, đang dính mỡ ạ.'),
  c('nha', 'viec', 'bac-gai', 'Mua được nhà chưa?', 'Dạ con đang để dành ạ.', 'Dạ con có móc khóa rồi, còn thiếu cái nhà.', 'Dạ nhà mình năm nay nhìn sáng sủa quá ạ.'),
  c('ve-que', 'viec', 'ong', 'Về quê mà làm cho gần nhà', 'Dạ con cũng có nghĩ tới ạ.', 'Dạ con xin về phụ trách khâu ăn ạ.', 'Dạ quê mình dạo này thay đổi nhiều ghê.'),
  c('on-dinh', 'viec', 'bac-trai', 'Kiếm việc gì ổn định đi', 'Dạ con đang cố cho ổn ạ.', 'Dạ con mệt rất ổn định rồi ạ.', 'Dạ vâng. Con ra xem lũ nhỏ chơi gì đã.'),
  c('li-xi', 'viec', 'co', 'Đi làm rồi, lì xì to vào nhé', 'Dạ con gửi các em lấy may đầu năm ạ.', 'Dạ phong bì to lắm, con chọn kỹ rồi.', 'Dạ, các em xếp hàng chúc Tết trước nào!'),

  c('map', 'hinh', 'bac-gai', 'Dạo này mập ra nhỉ', 'Dạ con ăn ngon ngủ ngon ạ.', 'Dạ con trữ sẵn cho cả năm.', 'Dạ tại cơm nhà ngon quá ạ.'),
  c('gay', 'hinh', 'ba', 'Sao gầy thế, có ăn uống gì không?', 'Dạ con vẫn ăn đều ạ.', 'Dạ con để dành bụng cho hôm nay.', 'Dạ vậy cho con xin thêm bát nữa.'),
  c('toc', 'hinh', 'ong', 'Tóc tai kiểu gì thế kia?', 'Dạ kiểu này đang được ưa chuộng ạ.', 'Dạ cắt nửa chừng thì tiệm nghỉ Tết.', 'Dạ để con đi chải lại ạ.'),
  c('ao', 'hinh', 'bac-gai', 'Tết mà ăn mặc thế à?', 'Dạ con đi thay liền ạ.', 'Dạ đồ đẹp con để dành mùng 2.', 'Dạ áo bác đẹp quá, bác mua ở đâu vậy ạ?'),
  c('met', 'hinh', 'co', 'Nhìn phờ phạc thế, thức khuya à?', 'Dạ mấy hôm nay con dọn nhà ạ.', 'Dạ con đón giao thừa từ tháng trước.', 'Dạ vậy con xin phép đi ngủ trưa ạ.'),

  c('o-to', 'so', 'bac-gai', 'Con nhà bên mới mua ô tô đấy', 'Dạ mừng cho bạn ấy ạ.', 'Dạ vậy Tết sau con xin đi nhờ.', 'Dạ xe màu gì vậy bác?'),
  c('hoc-gioi', 'so', 'co', 'Con nhà người ta giỏi lắm', 'Dạ bạn ấy giỏi thật ạ.', 'Dạ con cũng giỏi, giỏi ăn.', 'Dạ con ra phụ dọn mâm đã ạ.'),
  c('ban-cu', 'so', 'bac-trai', 'Bạn cũ của con làm sếp rồi đấy', 'Dạ con có nghe, bạn ấy giỏi ạ.', 'Dạ để con xin bạn ấy một chân.', 'Dạ thầy cô cũ dạo này khỏe không bác?'),
  c('em-ho', 'so', 'bac-gai', 'Em họ con sắp cưới rồi kìa', 'Dạ mừng cho em, con nhận bưng quả ạ.', 'Dạ để em nó đi trước dò đường.', 'Dạ cưới ở đâu vậy bác, để con đặt vé.'),
  c('tu-lap', 'so', 'bac-trai', 'Bằng tuổi con là bác tự lập rồi', 'Dạ con phải học bác nhiều ạ.', 'Dạ con tự lập rồi, tự lập kế hoạch thôi ạ.', 'Dạ hồi đó bác bắt đầu thế nào ạ?'),
  c('phai-khac', 'so', 'bac-trai', 'Năm sau phải khác đi nhé', 'Dạ con sẽ cố ạ.', 'Dạ năm sau con đổi kiểu tóc.', 'Dạ năm sau nhà mình chụp chung tấm hình đi ạ.'),

  c('an-them', 'an', 'bac-gai', 'Ăn thêm miếng nữa đi', 'Dạ con xin miếng nhỏ ạ.', 'Dạ con ăn từ năm ngoái tới giờ chưa nghỉ.', 'Dạ để con gắp cho bác trước ạ.'),
  c('an-it', 'an', 'co', 'Ăn ít thế, chê à?', 'Dạ ngon lắm ạ, con ăn từ từ.', 'Dạ con để bụng cho nhà kế tiếp.', 'Dạ món này nêm gì mà thơm vậy ạ?'),
  c('mot-ly', 'an', 'chu', 'Uống với chú một ly', 'Dạ con xin chúc chú bằng nước ngọt ạ.', 'Dạ con uống trà cũng say y như thật.', 'Dạ con còn lái xe, để con rót cho chú.'),
  c('khong-ne', 'an', 'chu', 'Không uống là không nể chú', 'Dạ con nể chú nên mới giữ tỉnh táo ạ.', 'Dạ con nể bằng cách nghe chú kể hết chuyện.', 'Dạ để con đi lấy thêm đá.'),
  c('tram', 'an', 'chu', 'Trăm phần trăm nào!', 'Dạ con xin phép chúc bằng nước lọc ạ.', 'Dạ trăm phần trăm nước suối ạ.', 'Dạ hình như ngoài cổng có khách.'),
  c('cam-banh', 'an', 'ba', 'Cầm thêm mấy cái bánh lên mà ăn', 'Dạ con xin ạ, lên đó thèm lắm.', 'Dạ va li con giờ thành tủ lạnh rồi ạ.', 'Dạ để con xem còn chỗ không đã.'),
  c('hat', 'an', 'chu', 'Lên hát một bài đi', 'Dạ con xin góp một bài ngắn ạ.', 'Dạ con hát là hàng xóm sang chúc Tết sớm.', 'Dạ bài này phải để chú hát mới hay ạ.'),
  c('rua-bat', 'an', 'co', 'Rửa hộ mấy cái bát nhé', 'Dạ để con ạ.', 'Dạ con rửa, vỡ cái nào là lộc cái đó.', 'Dạ con đang trông em bé ạ.'),

  c('hay-khoc', 'xua', 'ba', 'Hồi bé nó hay khóc lắm', 'Dạ giờ con đỡ rồi ạ.', 'Dạ giờ con chuyển sang khóc cuối tháng.', 'Dạ thế hồi bé ba con thế nào ạ?'),
  c('nho-ai', 'xua', 'bac-trai', 'Nhớ bác là ai không?', 'Dạ con chào bác, bác nhắc giúp con với ạ!', 'Dạ con nhớ mặt, còn tên để quên trên xe.', 'Dạ bác trẻ quá con không dám nhận ạ.'),
  c('be', 'xua', 'bac-gai', 'Hồi xưa bác bế con suốt đấy', 'Dạ con cảm ơn bác ạ.', 'Dạ giờ bác bế nữa là phải đi khám lưng.', 'Dạ bác còn giữ hình hồi đó không ạ?'),
  c('mau-lon', 'xua', 'bac-gai', 'Mới ngày nào mà lớn quá rồi', 'Dạ con vẫn là con cháu trong nhà ạ.', 'Dạ con lớn theo chiều ngang ạ.', 'Dạ bác thì chẳng khác gì mấy.'),
  c('suong', 'xua', 'bac-trai', 'Thanh niên giờ sướng thật', 'Dạ nhờ các bác ngày xưa ạ.', 'Dạ sướng nhất là mấy ngày này ạ.', 'Dạ hồi xưa ăn Tết thế nào hả bác?'),
  c('dien-thoai', 'xua', 'bac-trai', 'Suốt ngày ôm cái điện thoại', 'Dạ con cất liền ạ.', 'Dạ con đang chơi lô tô.', 'Dạ để con chụp cho bác tấm hình.'),
  c('ve-it', 'xua', 'ba', 'Cả năm về được có mấy hôm', 'Dạ năm nay con ráng về nhiều hơn ạ.', 'Dạ con về ít cho cả nhà đỡ chán ạ.', 'Dạ vậy mai con ở nhà phụ nấu cơm.'),

  c('tieu-chuan', 'yeu', 'bac-gai', 'Thế thích người thế nào?', 'Dạ người hiền lành là được ạ.', 'Dạ người biết rửa bát ngày Tết ạ.', 'Dạ bác chọn bác trai thế nào, kể con nghe với?'),
  c('ban-the', 'viec', 'co', 'Làm gì mà bận suốt thế?', 'Dạ cuối năm nhiều việc quá ạ.', 'Dạ con bận tìm hiểu xem mình bận gì.', 'Dạ giờ con rảnh rồi, có gì ăn không ạ?'),
  c('nghi-tet', 'viec', 'bac-trai', 'Được nghỉ Tết mấy ngày?', 'Dạ con nghỉ theo lịch công ty ạ.', 'Dạ đủ để tăng ba cân ạ.', 'Dạ bác tính đi chơi đâu chưa ạ?'),
  c('goi-video', 'viec', 'chu', 'Chỉ chú cách gọi video với', 'Dạ chú đưa con chỉ từng bước ạ.', 'Dạ bài một: chú đừng úp máy vào tai.', 'Dạ chú gọi thử cho con ở phòng bên nhé.'),
  c('giong-bo', 'hinh', 'ba', 'Càng lớn càng giống bố', 'Dạ con cũng thấy vậy ạ.', 'Dạ con giống cả cái bụng luôn ạ.', 'Dạ thế hồi trẻ bố con thế nào ạ?'),
  c('quan-rach', 'hinh', 'ong', 'Quần rách thế mà cũng mua à?', 'Dạ con đi thay quần lành ạ.', 'Dạ rách sẵn nên được giảm giá ạ.', 'Dạ hồi trẻ ông mặc kiểu gì ạ?'),
  c('day-tre', 'hinh', 'co', 'Mấy giờ rồi mới dậy?', 'Dạ con dậy phụ cô liền ạ.', 'Dạ con dậy sớm, mà dậy sớm cho ngày mai.', 'Dạ có món gì thơm quá, sáng nay ăn gì ạ?'),
  c('hoc-cu', 'so', 'bac-trai', 'Hồi xưa học giỏi lắm mà nhỉ', 'Dạ giờ con vẫn đang học thêm ạ.', 'Dạ con dùng hết phần giỏi từ hồi đó rồi ạ.', 'Dạ bác nhớ dai thật, bác uống trà không ạ?'),
  c('xe-cu', 'so', 'chu', 'Vẫn đi cái xe cũ đấy à?', 'Dạ xe còn chạy tốt ạ.', 'Dạ xe con quen đường về nhà rồi ạ.', 'Dạ chú xem giúp con cái phanh với ạ.'),
  c('dua-hanh', 'an', 'bac-gai', 'Dưa hành bác tự muối đấy, ăn đi', 'Dạ con xin ạ, giòn thật.', 'Dạ con ăn hết lọ này thì ai chịu trách nhiệm ạ?', 'Dạ bác chỉ con cách muối đi ạ.'),
  c('tet-xua', 'xua', 'ong', 'Ngày xưa Tết mới thật là Tết', 'Dạ ông kể con nghe với ạ.', 'Dạ ngày xưa đâu có lô tô này ạ.', 'Dạ hồi đó nhà mình gói bao nhiêu bánh ạ?'),
  c('con-ai', 'xua', 'ong', 'Đây là con nhà ai ấy nhỉ?', 'Dạ con là cháu ông đây ạ.', 'Dạ con cũng đang chờ ông nhớ ra ạ.', 'Dạ ông thử đoán xem, đúng con rót trà.'),

  v('bac', 'nguoi-yeu', 'nguoi-yeu-b', 'yeu', 'bac-gai', 'Thế đã có đám nào chưa cháu?', 'Dạ chưa ạ, có thì con thưa liền.', 'Dạ có đám giỗ tuần sau ạ.', 'Dạ bác thử miếng mứt này đi ạ.'),
  v('trung', 'cuoi', 'cuoi-t', 'yeu', 'co', 'Khi mô mới chịu cưới rứa con?', 'Dạ con chưa tính tới ạ.', 'Dạ khi mô có người chịu con ạ.', 'Dạ cô nấu món chi mà thơm rứa?'),
  v('nam', 'cuoi', 'cuoi-n', 'yeu', 'chu', 'Chừng nào cho uống rượu mừng đây?', 'Dạ khi nào có tin con báo chú liền.', 'Dạ rượu có rồi, còn thiếu đám cưới.', 'Dạ chú uống trà đỡ nghen.'),
  v('trung', 'nghe', 'nghe-t', 'viec', 'ba', 'Dạo ni mần chi rồi con?', 'Dạ con vẫn đi làm bình thường ạ.', 'Dạ con mần đủ thứ, trừ giàu ạ.', 'Dạ để con đấm lưng cho bà nghe.'),
  v('nam', 'luong', 'luong-n', 'viec', 'co', 'Lương nhiêu rồi con?', 'Dạ con đủ xài ạ.', 'Dạ đủ để cuối tháng nhớ nhà ạ.', 'Dạ năm nay chợ Tết đông không cô?'),
  v('trung', 'gay', 'gay-t', 'hinh', 'ba', 'Răng ốm rứa con?', 'Dạ con khỏe mà bà.', 'Dạ con ốm để mặc lại đồ cũ ạ.', 'Dạ bà cho con thêm miếng bánh tét hỉ.'),
  v('nam', 'map', 'map-n', 'hinh', 'co', 'Dữ hen, nay có da có thịt rồi', 'Dạ con ăn uống đều ạ.', 'Dạ mới vô mùa thôi cô, còn tăng nữa.', 'Dạ cô nấu ngon vầy sao ốm được.'),
  v('nam', 'mot-ly', 'mot-ly-n', 'an', 'chu', 'Vô đây làm một ly coi!', 'Dạ con xin ly nước ngọt nghen chú.', 'Dạ con vô, còn ly thì ở ngoài ạ.', 'Dạ để con đi lấy thêm mồi.'),
  v('trung', 'an-it', 'an-it-t', 'an', 'ba', 'Ăn chi mà ít rứa?', 'Dạ con no rồi bà ơi, ngon lắm.', 'Dạ con ăn ít, mà ăn nhiều lần ạ.', 'Dạ để con gắp cho bà hỉ.'),
  v('nam', 'an-them', 'an-them-n', 'an', 'ba', 'Ăn thêm chén nữa nghen con', 'Dạ con xin nửa chén thôi bà.', 'Dạ chén này là chén cuối của hiệp một.', 'Dạ bà ngồi ăn với con cho vui.'),
  v('nam', 'mau-lon', 'mau-lon-n', 'xua', 'ba', 'Hồi đó nhỏ xíu hà, giờ lớn dữ', 'Dạ nhờ bà thương ạ.', 'Dạ con lớn chứ nết còn nhỏ ạ.', 'Dạ bà còn nhớ hồi đó con phá gì không?'),
];
export const theoId = new Map(CAU.map((x) => [x.id, x]));
/** Khóa ý nghĩa: các câu khác giọng nhưng cùng ý có chung một khóa. */
export const yCau = (id) => theoId.get(id)?.goc ?? id;
