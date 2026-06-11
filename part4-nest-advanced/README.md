# Phần 4: Nest.js Nâng cao (TypeORM & Swagger)

Phần này minh họa cách kết nối cơ sở dữ liệu và tự động hóa tài liệu API với Swagger.

## Điểm nổi bật
1. **TypeORM & SQLite**: Được cấu hình tại `app.module.ts`. DB là SQLite được tạo dưới dạng file `database.sqlite` để tiện chạy mà không cần setup database engine phức tạp.
2. **Entities**: `user.entity.ts` định nghĩa bảng dữ liệu.
3. **Repository Pattern**: Inject `Repository<User>` vào `UsersService` để thao tác DB.
4. **Swagger API Docs**: Được kích hoạt ở `main.ts`. Sử dụng các Decorators như `@ApiTags`, `@ApiOperation` trong Controller.

## Cách chạy
1. Cài đặt các package:
   ```bash
   npm install
   ```
2. Chạy server ở môi trường Development:
   ```bash
   npm run start:dev
   ```

## Test & Tương tác
- **Truy cập Swagger UI:** Mở trình duyệt và vào đường dẫn:
  `http://localhost:3000/api/docs`
- Từ giao diện Swagger, bạn có thể trực tiếp test các API:
  - GET `/users` (Lấy danh sách, ban đầu là mảng rỗng)
  - POST `/users` (Tạo user mới, bảng tự động tạo nhờ `synchronize: true`)
  - DELETE `/users/:id` (Xóa user)
