const bcrypt = require('bcrypt');
const User = require('../models/User');
const { generateToken } = require('../utils/jwtUtil');

async function login(email, password) {
  const user = await User.findOne({ email });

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
      id: user._id,
      email: user.email,
    },
  };
}

async function signup(name, email, password) {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashedPassword });
  await newUser.save();

  const token = generateToken(newUser);

  return {
    token,
    user: {
      id: newUser._id,
      email: newUser.email,
    },
  };
}

async function forgotPassword(email) {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error('User not found');
  }

  // Here you would typically send a password reset email
  return { message: 'Password reset email sent' };
}

module.exports = { login, signup, forgotPassword };