import express, { Request, Response } from 'express';

// Khởi tạo app Express
const app = express();
const port = 3000;

// Middleware để parse JSON body
app.use(express.json());

// Fake database
let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// Routes
app.get('/', (req: Request, res: Response) => {
  res.send('Chào mừng đến với API Express + TypeScript!');
});

// GET /users
app.get('/users', (req: Request, res: Response) => {
  res.json(users);
});

// POST /users
app.post('/users', (req: Request, res: Response) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Tên không được để trống' });
  }

  const newUser = {
    id: users.length + 1,
    name
  };
  users.push(newUser);
  
  res.status(201).json(newUser);
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${port}`);
  console.log('Bạn có thể thử nghiệm với Postman hoặc trình duyệt.');
  console.log('Thử truy cập: http://localhost:3000/users');
});
