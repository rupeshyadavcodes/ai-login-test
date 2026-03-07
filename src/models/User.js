const users = require('../data/users');

class User {
  static async findByEmail(email) {
    return users.find((u) => u.email === email);
  }

  static async create(userData) {
    const newUser = { id: users.length + 1, ...userData };
    users.push(newUser);
    return newUser;
  }
}

module.exports = User;