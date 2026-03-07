const User = require('../models/userModel');
const users = require('../data/users');

const findUserByEmail = (email) => {
  return users.find(user => user.email === email);
};

const registerUser = (email, password) => {
  const id = users.length + 1;
  const newUser = User.createUser(id, email, password);
  users.push(newUser);
  return newUser;
};

module.exports = { findUserByEmail, registerUser };