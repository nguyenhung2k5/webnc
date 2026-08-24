const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/', (req, res) => {
  res.send('Hello từ Node.js trên GitHub Codespaces!');
});

app.get('/api/test', (req, res) => {
  res.json({
    status: 'success',
    message: 'API hoạt động tốt!'
  });
});

app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng cung cấp đầy đủ "name" và "email"!'
    });
  }

  res.status(201).json({
    success: true,
    message: 'Tạo người dùng thành công!',
    data: {
      id: Date.now(), 
      name,
      email,
      age: age || null
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});