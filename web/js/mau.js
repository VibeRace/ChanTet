/** Hai theme hoa. Màu của trang nằm trong style.css; đây là màu cho ảnh Canvas và hiệu ứng, hai nơi phải khớp nhau. */
export const MAU = {
  mai: { nhan: 'Mai', chinh: '#b3201f', dam: '#8d1516', nhat: '#ffcf4a', nhat2: '#ffe7a6', giua: '#fde3df', phu: '#ffe9c9', vien: '#d99a1c', roi: ['#ffcf4a', '#ffdc78', '#ffc22e', '#ffe7a6'], phao: ['#ffcf4a', '#e33b36', '#ff8a5c', '#fff3cf', '#4fae78', '#ffdc78'] },
  dao: { nhan: 'Đào', chinh: '#b52f5c', dam: '#7f1a40', nhat: '#ffb3c8', nhat2: '#ffdce6', giua: '#fdeef3', phu: '#ffe0e9', vien: '#e08aa4', roi: ['#f9b0c0', '#ffd0dc', '#f28fa9', '#ffe3ea'], phao: ['#f28fa9', '#d6336c', '#ffd0dc', '#ffcf4a', '#6fbf8b', '#ffb3c8'] },
};
export const hoaHopLe = (x) => (Object.hasOwn(MAU, x) ? x : 'mai');
