# Thắp sáng cây thông

Mini game đố vui Noel nhiều người chơi, chạy hoàn toàn trên trình duyệt (GitHub Pages).

- `chu-phong.html`: màn hình chủ phòng, hiện mã QR, câu hỏi, bảng xếp hạng và kết quả chia thưởng.
- `index.html`: trang cho người chơi trên điện thoại, vào bằng mã QR.

Mỗi câu, người đúng và nhanh nhất được 15 điểm (bằng số người chơi tối đa đã cài), nhanh nhì 14... Tổng thưởng chia theo tỷ lệ điểm.

Người chơi tự gõ tên khi vào phòng. Bộ câu hỏi chỉ lưu trong trình duyệt của chủ phòng, không nằm trong kho này. Hai bên trao đổi qua trạm MQTT công cộng, nội dung mã hóa AES-GCM bằng khóa nằm trong mã QR.

Nhạc tổng hợp bằng WebAudio từ hai giai điệu đã hết bản quyền: Jingle Bells và Deck the Halls.

Thư viện: MQTT.js (MIT), qrcode-generator (MIT).
