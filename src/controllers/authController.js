const authService = require('../services/authService');

const register = (req, res) => {
  const { email, password } = req.body;
  try {
    const newUser = authService.register(email, password);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = (req, res) => {
  const { email, password } = req.body;
  try {
    const user = authService.login(email, password);
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { register, login };