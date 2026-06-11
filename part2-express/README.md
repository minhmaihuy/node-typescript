# Phần 2: Ôn tập Node.js & Express

Đây là một API mẫu đơn giản được xây dựng bằng **Express.js** kết hợp với **TypeScript**.
Nó đóng vai trò là bước đệm, giúp người học thấy cách tự cấu hình thủ công mọi thứ (Router, Middleware) trước khi đến với sự tự động hóa của **Nest.js**.

## Cách chạy
1. Đảm bảo đã cài đặt các dependencies:
   ```bash
   npm install
   ```
2. Chạy server ở chế độ Development (sử dụng nodemon + ts-node):
   ```bash
   npx nodemon index.ts
   ```
   *Lưu ý: Bạn cũng có thể thêm script `"dev": "nodemon index.ts"` vào file `package.json`.*

## Test API
1. GET All Users
   - Mở trình duyệt: `http://localhost:3000/users`
2. POST New User (Dùng Postman)
   - Method: `POST`
   - URL: `http://localhost:3000/users`
   - Body (JSON):
     ```json
     {
       "name": "Charlie"
     }
     ```
