# Phần 3: Khởi đầu với Nest.js

Project này được tạo bằng Nest CLI (`nest new`) để minh họa cách cấu trúc một ứng dụng Nest.js cơ bản (Modules, Controllers, Services) và cách Validate dữ liệu.

## Điểm nổi bật trong code
1. **Modules**: `AppModule` và `ProductsModule`.
2. **Controllers**: Xử lý Routing (`/products`) và lấy dữ liệu từ Request (sử dụng Decorators như `@Get`, `@Post`, `@Body`, `@Param`).
3. **Services**: Chứa Business Logic, được inject vào Controller qua Dependency Injection.
4. **DTO & Validation**: Sử dụng `class-validator` và `class-transformer` để tự động kiểm tra xem Request Body gửi lên có hợp lệ không (cấu hình `ValidationPipe` ở `main.ts`).

## Cách chạy
```bash
npm run start:dev
```

## Test API
1. GET `http://localhost:3000/products`
2. POST `http://localhost:3000/products`
   - Gửi Body thiếu trường `name` hoặc `price` âm để thấy Lỗi Validation trả về siêu chuẩn.
   - Ví dụ JSON chuẩn:
     ```json
     {
       "name": "Iphone 15",
       "price": 1000
     }
     ```
