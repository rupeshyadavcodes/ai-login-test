const bcrypt = require('bcrypt');
const users = require('../data/users');

class User {
  constructor(id, email, password) {
    this.id = id;
    this.email = email;
    this.password = password;
  }

  static findById(id) {
    return users.find(user => user.id === id);
  }

  static findByEmail(email) {
    return users.find(user => user.email === email);
  }

  static create(email, password) {
    const id = users.length + 1;
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = new User(id, email, hashedPassword);
    users.push(newUser);
    return newUser;
  }
}

module.exports = User;
