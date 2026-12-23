# Chán Tết

**Chán Tết, nhưng vẫn về.** Bộ đồ nghề sống sót qua mùa hỏi thăm.

- **Lô tô họ hàng:** mỗi người một tờ 3×3 gồm những câu chắc chắn sẽ nghe. Nghe câu nào thì đánh dấu câu đó, đủ ba câu một hàng là **KINH!** và có ảnh để khoe. Có 64 câu, gồm cả giọng Bắc, Trung, Nam; mỗi câu có sẵn ba cách đáp: ngoan, hài, lảng.
- **Giấy miễn trừ:** xin miễn chuyện cưới xin, khai lương, nhậu, ăn thêm, bị so sánh, rửa bát (một bữa), dậy sớm, sửa máy, trông trẻ hoặc lên hát. Có đóng dấu.
- **Cẩm nang:** lời chúc theo từng người để chép dùng ngay, và chuyện hay gặp theo từng ngày Tết.

Có hai theme **hoa mai** và **hoa đào**, đổi ở góc trên của trang; ảnh chia sẻ cũng đổi màu theo.

Chơi tại **https://viberace.github.io/ChanTet/**. Không cài đặt, không tài khoản. Tờ lô tô, tên và câu tự viết chỉ nằm trong trình duyệt của bạn.

Tập #03 của [VibeRace](https://viberace.github.io/).

## Chạy trên máy

```bash
npm run dev
```

Rồi mở http://localhost:8793. Cần Node 22 trở lên để chạy kiểm thử, không cần cài gói nào:

```bash
npm test
```

## Cấu trúc

| File | Việc |
|---|---|
| `web/js/cau.js` | Câu hỏi và câu đáp |
| `web/js/loto.js` | Luật lô tô, ngày Tết |
| `web/js/giay.js` | Các loại giấy miễn trừ |
| `web/js/camnang.js` | Lời chúc, chuyện theo từng ngày |
| `web/js/mau.js` | Màu của hai theme cho ảnh và hiệu ứng (màu trang nằm trong `web/style.css`) |
| `web/js/hinh.js` | Hình vẽ họ hàng và biểu tượng, dùng chung cho SVG và Canvas |
| `web/js/hieu-ung.js` | Hoa rơi, pháo giấy, tiếng trống; tôn trọng “Giảm chuyển động” |
| `web/js/anh.js` | Vẽ ảnh bằng Canvas |
| `web/js/an-toan.js` | Nhận ra câu nói về tự hại trong ô tự viết để thôi đùa và đưa lời nhắn; cùng danh sách từ với Chán Đú, Chán Tết, Chán Việc, Chán Học, Chán Nản |
| `web/js/app.js` | Giao diện |
| `test/anh-thu.html` | Vẽ thử ảnh, `web/mau.png` và biểu tượng (mở từ thư mục gốc) |

## Góp câu hỏi

Thêm một dòng vào `web/js/cau.js`, kèm người hỏi và đủ ba câu đáp. Câu cùng ý nhưng khác giọng thì dùng `v(vùng, câu gốc, …)`. Nguyên tắc:

1. Cười tình huống, không chê người hỏi.
2. Câu đáp phải nói ra được trước mặt người lớn.
3. Không đưa chuyện sinh con, bệnh tật, đổ vỡ.
4. Câu hỏi tối đa 40 ký tự.

## Cần xem lại định kỳ

- **Số khẩn cấp** trong `web/js/an-toan.js`: 113 và 115 dự kiến hợp nhất trong năm 2027.
- **Ngày Tết** trong `web/js/loto.js` có tới 2028. Hết bảng thì trang thôi đếm ngược. Đừng lấy ngày từ lịch âm của trình duyệt: năm 2027 nó lệch một ngày.
- **Số khẩn cấp** trong phần hỏi đáp: 113 và 115 dự kiến hợp nhất trong năm 2027.

Giấy phép [MIT](LICENSE).
