const express = require('express');
const bodyParser = require('body-parser');
const users = require('./data/users');

const app = express();
app.use(bodyParser.json());

// Endpoint to get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Endpoint to create a new user
app.post('/users', (req, res) => {
  const { email, password } = req.body;
  const newUser = {
    id: users.length + 1,
    email,
    password: bcrypt.hashSync(password, 10),
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
