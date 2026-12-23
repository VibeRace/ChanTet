/** Cẩm nang: chuyện hay gặp theo từng ngày và câu chúc Tết để dùng ngay. Không có DOM. */

/** `con`: số ngày còn lại tới mùng 1 (0 là mùng 1, -1 là mùng 2). */
export const NGAY = [
  { ten: 'Trước giao thừa', se: 'Dọn nhà. Mỗi món đồ cũ là một cuộc họp gia đình.', meo: 'Nhận việc nào có giờ kết thúc: lau cửa thì xong được, sắp lại tủ thì không.' },
  { ten: 'Giao thừa', se: 'Cả nhà xem ti vi, ai cũng chê mà không ai tắt.', meo: 'Gọi trước cho người ở xa. Đúng nửa đêm mạng nghẽn, câu chúc tới lúc mùng 1.' },
  { ten: 'Mùng 1', se: 'Mặc đẹp, chúc nhau, và nghe câu đầu tiên trên tờ lô tô.', meo: 'Chúc trước khi bị hỏi. Người đang nhận lời chúc hiếm khi hỏi lương.' },
  { ten: 'Mùng 2', se: 'Đi một vòng họ hàng, nhà nào cũng có mâm.', meo: 'Mỗi nhà ăn một chút. Nhà đầu tiên ăn no là sai chiến thuật.' },
  { ten: 'Mùng 3', se: 'Bánh chưng xuất hiện ở dạng rán.', meo: 'Đây là lúc xin giấy miễn ăn thêm. Dưa hành thì nên ăn tiếp.' },
  { ten: 'Mùng 4', se: 'Người lớn bắt đầu hỏi: bao giờ lên lại?', meo: 'Câu này nghe như đuổi, thật ra là để kịp gói đồ ăn. Nhớ chừa chỗ trong va li.' },
  { ten: 'Từ mùng 5', se: 'Đi làm lại, tủ lạnh đầy giò và nỗi nhớ nhà.', meo: 'Nhắn về nhà một câu đã tới nơi. Chuyến về nào cũng có người chờ tin này.' },
];
export const ngayNao = (con) => (con > 1 ? 0 : con === 1 ? 1 : Math.min(2 - con, 6));

export const CHUC = {
  ongba: { nhan: 'Ông bà', cau: ['Con chúc ông bà năm mới mạnh khỏe, ăn ngon, ngủ yên, tuần nào cũng có cháu gọi về.', 'Năm mới con chúc ông bà bớt đau lưng, thêm tiếng cười, và luôn có người chịu nghe chuyện ngày xưa.', 'Con kính chúc ông bà sống lâu, sống khỏe, để con còn được về ăn Tết nhiều năm nữa.', 'Con chúc ông bà năm mới chân khỏe, mắt sáng, cây ngoài vườn trổ bông đúng dịp.'] },
  cobac: { nhan: 'Cô bác', cau: ['Con chúc cô bác năm mới nhiều sức khỏe, việc nhà yên ấm, việc ngoài suôn sẻ.', 'Năm mới con chúc cả nhà mình đi đâu cũng thuận, về nhà lúc nào cũng vui.', 'Con chúc cô bác làm ăn khấm khá, có thêm thật nhiều chuyện vui để kể vào Tết sau.', 'Con chúc cô bác năm nay ít lo, nhiều lộc, bữa cơm nào cũng đủ mặt.'] },
  bome: { nhan: 'Bố mẹ', cau: ['Con chúc bố mẹ năm mới khỏe mạnh, bớt lo cho con và lo cho mình nhiều hơn.', 'Năm mới con chúc nhà mình bình an. Con sẽ gọi về nhiều hơn năm cũ.', 'Con cảm ơn bố mẹ vì năm nào cũng giữ cho con một cái Tết để về.', 'Con chúc bố mẹ năm nay đi chơi được một chuyến thật đã, con lo phần đặt vé.'] },
  banbe: { nhan: 'Bạn bè', cau: ['Chúc bạn năm mới ngủ đủ giấc, tiền đủ xài, và không ai hỏi câu nào khó.', 'Năm mới chúc bạn mọi việc trôi như nước, trừ tiền thì ở lại.', 'Chúc bạn một năm ít họp, nhiều hẹn, hẹn nào cũng tới thật.', 'Năm mới chúc bạn vẫn là bạn, chỉ giàu hơn một chút.'] },
  sep: { nhan: 'Đồng nghiệp, sếp', cau: ['Chúc anh chị năm mới nhiều sức khỏe, công việc thuận lợi, cuối tuần được nghỉ trọn vẹn.', 'Năm mới chúc cả nhóm mình việc nào cũng xong đúng hẹn, họp nào cũng kết thúc sớm.', 'Kính chúc anh chị và gia đình một năm bình an, nhiều niềm vui và nhiều dự định thành hiện thực.', 'Cảm ơn anh chị đã đồng hành năm qua. Chúc năm mới mình cùng làm được nhiều điều đáng nhớ.'] },
  tre: { nhan: 'Trẻ con', cau: ['Chúc con năm mới hay ăn chóng lớn, chơi vui, ngủ ngon.', 'Năm mới chúc con thêm nhiều bạn, nhiều trò mới và ít bài tập khó.', 'Chúc con năm nay cao thêm một khúc, cười thêm thật nhiều.', 'Năm mới chúc con làm được một điều mà năm ngoái con chưa dám thử.'] },
};
