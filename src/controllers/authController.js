const authService = require('../services/authService');

const register = (req, res) => {
  const { email, password } = req.body;
  const existingUser = authService.findUserByEmail(email);

  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const newUser = authService.registerUser(email, password);
  return res.status(201).json(newUser);
};

module.exports = { register };