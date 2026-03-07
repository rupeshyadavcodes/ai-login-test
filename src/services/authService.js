const bcrypt = require('bcrypt');
const users = require('../data/users');

class AuthService {
  static async register(email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: users.length + 1,
      email,
      password: hashedPassword,
    };
    users.push(newUser);
    return newUser;
  }

  static async login(email, password) {
    const user = users.find(user => user.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid password');
    }
    return user;
  }
}

module.exports = AuthService;