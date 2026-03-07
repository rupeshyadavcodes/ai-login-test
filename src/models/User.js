const bcrypt = require('bcrypt');

class User {
  constructor(id, email, password) {
    this.id = id;
    this.email = email;
    this.password = bcrypt.hashSync(password, 10);
  }

  static async create(email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return new User(User.nextId(), email, hashedPassword);
  }

  static nextId() {
    return User.currentId++;
  }
}

User.currentId = 1;

module.exports = User;