# Our Little

Sổ hũ chi tiêu cho hai người: hạn mức từng hũ, thu chi, hóa đơn trả sau, nợ nhau, trả nợ vay, mục tiêu tiết kiệm và phân tích theo tháng.

- Dữ liệu lưu ngay trên máy của bạn (trình duyệt), không gửi đi đâu.
- Kho này chỉ có dữ liệu mẫu. Số liệu thật không nằm trong code.
- Có nút **Sao chép dữ liệu** và **Nhập dữ liệu** trong Cài đặt để chuyển sang máy khác.

## Cài ra màn hình chính

- iPhone (Safari): Chia sẻ, rồi **Thêm vào Màn hình chính**.
- Android (Chrome): menu ba chấm, rồi **Cài đặt ứng dụng** hoặc **Thêm vào màn hình chính**.

## Dùng chung và sao lưu bằng Google Sheet

1. Mở Google Sheet của hai bạn, vào **Tiện ích mở rộng > Apps Script**, dán nội dung `apps-script/Code.gs`.
2. Trong Apps Script, vào **Cài đặt dự án > Thuộc tính tập lệnh**, thêm `TOKEN` là một mật khẩu của riêng bạn.
3. **Triển khai > Triển khai mới > Ứng dụng web**: chạy bằng tài khoản của bạn, ai cũng truy cập được (cần mật khẩu mới dùng được). Chép link `.../exec`.
4. Trong app: **Thêm > Cài đặt > Đồng bộ Google Sheet**, dán link và mật khẩu, bấm Kết nối.

Link và mật khẩu chỉ lưu trên máy bạn, không nằm trong code.

## Sao lưu hằng tuần trong Google Sheet (cập nhật mới)

Bản `Code.gs` mới tự thêm tab ẩn **Sao lưu tuần**: mỗi tuần một bản, giữ 8 bản gần nhất (không kèm ảnh). Để bật: mở Apps Script gắn với Sheet, dán lại toàn bộ `apps-script/Code.gs`, bấm **Triển khai > Quản lý triển khai > Chỉnh sửa (biểu tượng bút) > Phiên bản mới > Triển khai**. Link `/exec` giữ nguyên, mật khẩu TOKEN giữ nguyên.
