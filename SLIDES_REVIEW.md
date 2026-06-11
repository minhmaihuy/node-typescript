---
theme: default
paginate: true
---

# 🚀 TỔNG HỢP ÔN TẬP LÝ THUYẾT & THỰC HÀNH
## Workshop: Làm chủ Backend với TypeScript, Node.js và Nest.js

> **Mục đích:** Slide này giúp người học hệ thống hóa lại kiến thức lý thuyết và đối chiếu trực tiếp với các bài mẫu (samples) đã thực hành.

---

## 🛑 Slide 1: TypeScript - Tại sao lại cần?
**Lý thuyết:**
- JavaScript là ngôn ngữ kiểu động (Dynamic typing), dễ xảy ra lỗi Runtime (lỗi khi đang chạy).
- TypeScript thêm "kiểu tĩnh" (Static typing) vào JS, giúp phát hiện lỗi ngay lúc viết code (Compile time).
- Hỗ trợ OOP mạnh mẽ (Interfaces, Classes, Access Modifiers).

**🔗 Map với Sample:** `part1-typescript/index.ts`
- Hãy xem ví dụ phần **1. Basic Types** và **2. Interfaces** để thấy sự chặt chẽ khi khai báo biến `User`. Nếu truyền sai kiểu dữ liệu, VS Code sẽ báo lỗi màu đỏ ngay lập tức.

---

## 🛑 Slide 2: TypeScript - Generics & Decorators
**Lý thuyết:**
- **Generics (`<T>`):** Viết code linh hoạt, tái sử dụng cho nhiều kiểu dữ liệu khác nhau mà vẫn giữ được tính an toàn (Type-safe).
- **Decorators (`@`):** Một hàm đặc biệt dùng để "đính kèm" thêm metadata hoặc thay đổi hành vi của Class, Method, Property. Đây là **trái tim của Nest.js**.

**🔗 Map với Sample:** `part1-typescript/index.ts`
- Hãy xem ví dụ phần **4. Generics**: Hàm `wrapInArray<T>` có thể nhận cả `number` và `string`.
- Hãy xem ví dụ phần **5. Decorators**: Decorator `@LogMethod` tự động in ra log mỗi khi hàm thanh toán được gọi.

---

## 🛑 Slide 3: Node.js & Express - Những bước đi đầu
**Lý thuyết:**
- **Node.js** cung cấp môi trường để chạy JavaScript trên Server.
- **Express.js** là framework tối giản (minimalist), giúp tạo Web Server và API nhanh chóng.
- Tuy nhiên, Express không ép buộc cấu trúc thư mục -> Dự án lớn rất dễ trở thành "nồi lẩu thập cẩm" (Spaghetti code).

**🔗 Map với Sample:** `part2-express/index.ts`
- Mở file này lên, bạn sẽ thấy mọi thứ (Routing, Logic, Middleware) thường bị nhét chung vào một file, hoặc tổ chức rất thủ công. Hãy chạy `npm run dev` và dùng trình duyệt gọi `/users` để xem Express hoạt động ra sao.

---

## 🛑 Slide 4: Nest.js - Kiến trúc chuẩn Enterprise
**Lý thuyết:**
- Nest.js ra đời để giải quyết vấn đề của Express: Cung cấp một **kiến trúc chuẩn mực**, lấy cảm hứng từ Angular.
- Sử dụng **Modules** để đóng gói tính năng.
- Sử dụng **Controllers** để bắt Request/Response.
- Sử dụng **Services (Providers)** để xử lý Business Logic.
- Sử dụng **Dependency Injection (DI)** để quản lý sự phụ thuộc giữa các class.

**🔗 Map với Sample:** `part3-nest-basics`
- Xem file `src/products/products.module.ts` -> Khai báo Controller và Provider.
- Xem `products.controller.ts` -> Chỉ điều hướng HTTP (`@Get`, `@Post`), logic được đẩy sang `products.service.ts` thông qua DI ở `constructor`.

---

## 🛑 Slide 5: DTO & Validation trong Nest.js
**Lý thuyết:**
- Dữ liệu từ Client gửi lên (Body, Query) không bao giờ đáng tin cậy. Cần phải kiểm tra (Validate).
- **DTO (Data Transfer Object):** Class định nghĩa cấu trúc dữ liệu mong muốn.
- Cấu hình `ValidationPipe` toàn cục để tự động chặn các Request sai định dạng.

**🔗 Map với Sample:** `part3-nest-basics`
- Xem file `src/products/dto/create-product.dto.ts` -> Sử dụng Decorator như `@IsString()`, `@IsNotEmpty()` từ `class-validator`.
- Xem file `main.ts` -> Nơi kích hoạt `app.useGlobalPipes(new ValidationPipe())`.
- *Thực hành:* Dùng Postman gửi một POST Request thiếu `name` để xem Nest.js tự động chửi (trả lỗi 400) mượt như thế nào.

---

## 🛑 Slide 6: TypeORM - Tương tác với Database
**Lý thuyết:**
- ORM (Object-Relational Mapping) giúp tương tác với Database bằng Code (Object) thay vì viết câu lệnh SQL thuần.
- TypeORM hỗ trợ mạnh mẽ TypeScript và Decorators.
- **Entity:** Class đại diện cho 1 Bảng trong DB.
- **Repository:** Cung cấp các hàm có sẵn (`find`, `save`, `delete`) để thao tác với Entity.

**🔗 Map với Sample:** `part4-nest-advanced`
- Xem file `src/users/user.entity.ts` -> Cách dùng `@Entity()` và `@Column()` để định nghĩa bảng `User`.
- Xem file `src/users/users.service.ts` -> Cách dùng `@InjectRepository(User)` để gọi các hàm tương tác với SQLite DB.

---

## 🛑 Slide 7: Swagger - Tự động hóa API Docs
**Lý thuyết:**
- Viết API xong thì phải có tài liệu cho Frontend/Mobile gọi. Viết tay rất cực và dễ out-date.
- Swagger (OpenAPI) giúp sinh ra giao diện mô tả API ngay từ code (dựa vào Decorators).

**🔗 Map với Sample:** `part4-nest-advanced`
- Xem `main.ts` -> Cách cấu hình `DocumentBuilder` và `SwaggerModule`.
- Xem `users.controller.ts` -> Các Decorator `@ApiTags`, `@ApiOperation`, `@ApiResponse` để làm đẹp tài liệu.
- *Thực hành:* Chạy `npm run start:dev` và truy cập `http://localhost:3000/api/docs`. Bạn có thể trực tiếp test tạo User, xóa User ngay trên giao diện này mà không cần Postman.

---

## 🎉 TỔNG KẾT
- **TypeScript:** Giúp code an toàn, ít bug, có gợi ý rõ ràng.
- **Express:** Linh hoạt, nhanh gọn nhưng cấu trúc yếu.
- **Nest.js:** Đưa backend Node.js lên tầm "Enterprise", kiến trúc Module hóa xuất sắc, kết hợp hoàn hảo cùng TypeORM và Swagger.
- Lời khuyên: Hãy giữ các Sample này lại làm "Cheat sheet" (phao cứu sinh) mỗi khi bắt đầu một project mới!
