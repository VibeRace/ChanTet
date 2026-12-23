// Chạy trước khi trang hiện ra để người đã chọn hoa đào không thấy màu hoa mai lóe lên.
try { if (localStorage.getItem('chan_tet_hoa') === 'dao') document.documentElement.dataset.hoa = 'dao'; } catch { /* không đọc được thì dùng hoa mai */ }
