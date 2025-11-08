// Импортируем необходимые модули
const express = require('express');

// Создаем экземпляр приложения Express
const app = express();
const PORT = 5000;

// Обрабатываем GET запрос к корневому маршруту
app.get('/', (req, res) => {
  res.send('Сервер работает успешно!');
});

// Запускаем серсер на порту 5000
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);  
});