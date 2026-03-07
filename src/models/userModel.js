const bcrypt = require('bcrypt');

class User {
  constructor(id, email, password) {
    this.id = id;
    this.email = email;
    this.password = password;
  }

  static hashPassword(password) {
    return bcrypt.hashSync(password, 10);
  }

  static createUser(id, email, password) {
    return new User(id, email, User.hashPassword(password));
  }
}

module.exports = User;