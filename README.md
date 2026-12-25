# Portfolio Người Mẫu Ảnh — TERA TRẦN (Trần Hương Ly)

Website portfolio người mẫu ảnh tự do **Tera Trần** hoạt động tại Hà Nội, Việt Nam — được thiết kế theo tinh thần **Dreamlike Luxury × High-Fashion Editorial × Contemporary Art**.

## Điểm nổi bật

- **5 bộ sưu tập tách biệt** với bầu không khí và bố cục riêng:
  1. **Editorial Thời Trang** (*Ánh Đèn Sau Phố*, *Hồng Nhan Giữa Thác Ngàn*)
  2. **Di Sản Việt** (*Mộng Cổ*, *Ngày Xuân*, *Dấu Xưa Phố Hội*)
  3. **Editorial Á Đông Huyền Bí** (*Huyền Ảnh*, *Bướm Đêm*)
  4. **Chân Dung Mộng Mơ** (*Giấc Mơ Trắng*, *Em Xinh*, *Ngày Êm*)
  5. **Editorial Mùa Lễ Hội** (*Giáng Sinh Đỏ*, *Thỏ Noel*)
- **Bảo toàn toàn bộ 12 bộ ảnh và 60 ảnh gốc trên Google Drive** với cơ chế tải ảnh dự phòng đa nguồn tự động.
- **Trình xem chương ảnh dạng Artbook** cùng **Lightbox toàn màn hình** hỗ trợ phím mũi tên và vuốt trên điện thoại.
- **Nhạc nền Ambient Piano** tạo bằng Web Audio API (chỉ phát khi người dùng chủ động bật).
- **Hồ sơ người mẫu / Comp Card** với đầy đủ số đo (`170 cm · 85–68–96 cm`) và thông tin liên hệ.
- **Biểu mẫu tạo bản nháp đặt lịch (Booking)** kiểm tra dữ liệu đầy đủ, mở trực tiếp ứng dụng email hoặc sao chép tóm tắt.

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Triển khai lên GitHub Pages

1. Đẩy mã nguồn lên nhánh `main` của repository GitHub.
2. Vào **Settings → Pages → Build and deployment → Source** chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sẽ tự động biên dịch `npm run build` và xuất bản thư mục `dist/` lên GitHub Pages.

Xem hướng dẫn chi tiết cách cập nhật thêm album hoặc thay đổi thông tin cá nhân tại file [`HUONG_DAN_CAP_NHAT.md`](./HUONG_DAN_CAP_NHAT.md).
