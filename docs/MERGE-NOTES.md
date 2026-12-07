# Ghi chú hợp nhất

## Nguồn sử dụng

- `timcodepro`: nguồn nền cho `index.html`, `flower.html`, `hpbd.html`, `cake.html`, cấu trúc điều hướng và các stylesheet gốc.
- `codetim`: bổ sung 4 ảnh PNG, 1 MP3, 1 MP4; dùng CSS hoa có hộp quà được hoàn thiện hơn và lấy các media query responsive cho trang bánh kem.
- `hpsinhnhat`: đã so sánh hai biến thể `flower.html` và `flowerr.html`, stylesheet và `main.js`. Không nhập nguyên `main.js` vì nó vẽ một lớp canvas màu hồng liên tục, có thể phủ lên hoạt cảnh. Phần HTML/CSS còn lại không tạo thêm chức năng riêng đủ an toàn để ghép vào bản đầu.

## Các điều chỉnh kỹ thuật trong bản hợp nhất

- Chuẩn hóa đường dẫn vào `css/`, `js/` và `assets/`.
- Tạo SVG đơn giản cho những hình ảnh cục bộ được HTML tham chiếu nhưng không có trong ZIP nguồn.
- Sửa thẻ đóng của `flower.html` và bổ sung thẻ đóng còn thiếu ở `hpbd.html`.
- Sửa trang bánh kem để dùng đúng phần tử âm thanh, không tự phát âm thanh khi tải trang và yêu cầu người dùng bấm nút để bật microphone.
- Giới hạn chuỗi pháo giấy để không tạo nhiều bộ hẹn giờ lặp vô hạn.
- Thay ngày sinh/tên người nhận mẫu bằng placeholder để người dùng tự cá nhân hóa.

## Việc chưa được xác nhận

- Chưa kiểm thử bằng trình duyệt thật trên Windows, Android hoặc iOS.
- Chưa xác minh quyền sử dụng đối với video, nhạc, ảnh tham chiếu và các CDN bên ngoài.
- Chưa nghiệm thu responsive bằng screenshot ở các kích thước màn hình thực tế.
