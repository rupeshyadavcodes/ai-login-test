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
  const hashedPassword = await bcrypt.hash(password, 10);
  const id = users.length ? users[users.length - 1].id + 1 : 1;
  const user = { id, email, password: hashedPassword };
  users.push(user);
  const token = generateToken(user);
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
    },
  };
}

module.exports = { login, signup };
