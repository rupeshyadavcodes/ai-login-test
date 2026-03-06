const User = require('../models/userModel');

const register = (email, password) => {
  const existingUser = User.findByEmail(email);
  if (existingUser) {
    throw new Error('User already exists');
  }
  return User.create(email, password);
};

const login = (email, password) => {
  const user = User.findByEmail(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    throw new Error('Invalid email or password');
  }
  return user;
};

module.exports = { register, login };