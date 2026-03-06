const bcrypt = require('bcrypt');
const users = require('../data/users');
const { generateToken } = require('../utils/jwtUtil');

async function login(email, password) {
  const user = users.find((u) => u.email === email);

  if (!user) {
    throw new Error('User not found');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Invalid password');
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
    },
  };
}

async function signup(email, password) {
  const userExists = users.find((u) => u.email === email);
  if (userExists) {
    throw new Error('Email already registered');
  }
  const hash = await bcrypt.hash(password, 10);
  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    email,
    password: hash
  };
  users.push(newUser);
  const token = generateToken(newUser);
  return {
    token,
    user: {
      id: newUser.id,
      email: newUser.email,
    },
  };
}

module.exports = { login, signup };
