# Hướng dẫn cập nhật Portfolio Tera Trần

Toàn bộ thông tin cá nhân, liên hệ, danh sách 5 bộ sưu tập và 12 bộ ảnh đều nằm tập trung trong một tệp duy nhất:

`src/data/portfolioData.ts`

## 1. Cập nhật thông tin liên hệ & số đo

Mở `src/data/portfolioData.ts` và chỉnh sửa object `MODEL_PROFILE`:
- `contact.email`: Email nhận lịch booking
- `contact.facebookUrl`: Đường dẫn Facebook
- `stats`: Chiều cao, vòng ngực, vòng eo, vòng hông
- `about`: Đoạn giới thiệu và điểm mạnh

## 2. Thêm ảnh mới vào bộ ảnh có sẵn

Trong mảng `ALBUMS`, tìm bộ ảnh cần cập nhật rồi thêm phần tử vào mảng `media`:

```ts
{
  type: 'image',
  driveId: 'MA_ID_GOOGLE_DRIVE',
  caption: 'Chú thích ngắn cho khung hình.',
  alt: 'Tên bộ ảnh — khung hình mới',
}
```

Đảm bảo file ảnh trên Google Drive được bật quyền **Bất kỳ ai có đường liên kết đều có thể xem**.

## 3. Thêm bộ ảnh mới

1. Sao chép một đối tượng trong mảng `ALBUMS`, đổi `id`, `order`, `issueNumber`, `title`, `description`, `cover`, và `media`.
2. Thêm `id` của bộ ảnh mới vào mảng `albumIds` của bộ sưu tập tương ứng trong `COLLECTIONS`.
3. Commit và đẩy lên nhánh `main` — GitHub Actions sẽ tự động cập nhật website.
