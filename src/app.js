const express = require('express');
const users = require('./data/users');

const app = express();
app.use(express.json());

app.get('/users', (req, res) => {
  res.json(users);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});