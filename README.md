# Our Little Fortune ♡

Sổ thu chi cho hai người, giao diện hồng và xanh dương pastel. Cài ra màn hình chính iPhone như một app (PWA). Tiền tính bằng VND.

Dữ liệu nằm trên điện thoại của từng người và đồng bộ qua một Google Sheet của hai bạn. **Không có dữ liệu, link Sheet hay mật khẩu nào trong code này**, nên đưa code lên GitHub công khai vẫn an toàn.

## Bật web (GitHub Pages)

1. Mở repo trên GitHub, vào **Settings > Pages**.
2. Ở **Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
3. Chờ một hai phút, GitHub hiện địa chỉ dạng `https://<tên-bạn>.github.io/<tên-repo>/`.

Repo riêng tư chỉ dùng được Pages nếu tài khoản có gói trả phí. Gói miễn phí cần repo công khai (vẫn an toàn như nói ở trên).

## Cài ra màn hình chính iPhone

1. Mở địa chỉ web bằng **Safari**.
2. Bấm nút **Chia sẻ** (hình vuông có mũi tên lên).
3. Chọn **Thêm vào Màn hình chính**, bấm **Thêm**.

## Nối Google Sheet (làm một lần, nên làm trên máy tính)

1. Tạo một Google Sheet trống, đặt tên tùy ý.
2. Vào **Tiện ích mở rộng > Apps Script**, xóa code mẫu, dán toàn bộ file `apps-script/Code.gs`, bấm **Lưu**.
3. Bên trái chọn **Cài đặt dự án** (hình bánh răng), kéo xuống **Thuộc tính tập lệnh**, bấm **Thêm thuộc tính tập lệnh**: tên `TOKEN`, giá trị là một mật khẩu chung do hai bạn tự đặt (đừng dùng mật khẩu thật của tài khoản nào). Bấm **Lưu**.
4. Bấm **Triển khai > Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**. Đặt **Thực thi bằng** là **Tôi**, **Người có quyền truy cập** là **Bất kỳ ai**. Bấm **Triển khai** và cấp quyền khi Google hỏi.
5. Sao chép **URL ứng dụng web** (kết thúc bằng `/exec`).
6. Trên mỗi điện thoại, vào app: **Khác > Cài đặt > Nối Google Sheet**, dán URL và mật khẩu, bấm **Thử kết nối**, rồi **Lưu**.

Hai điện thoại dùng cùng URL và mật khẩu thì thấy cùng dữ liệu. Nếu quên cài Sheet, app vẫn chạy bình thường và lưu trên máy.

## Cấu trúc

- `index.html`, `style.css`, `app.js`: toàn bộ app, không cần build.
- `sw.js`, `manifest.webmanifest`, `icons/`: để cài ra màn hình chính và chạy khi mất mạng.
- `apps-script/Code.gs`: mã dán vào Google Sheet.
