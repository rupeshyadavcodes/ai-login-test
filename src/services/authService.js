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
  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: users.length + 1, email, password: hashedPassword };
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

async function forgotPassword(email) {
  const user = users.find((u) => u.email === email);

  if (!user) {
    throw new Error('User not found');
  }

  // Here you would typically send a password reset email
  return { message: 'Password reset email sent' };
}

module.exports = { login, signup, forgotPassword };
