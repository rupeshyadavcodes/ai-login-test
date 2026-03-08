const User = require('../models/userModel');

const users = [
  {
    email: 'test@test.com',
    password: '123456', // This will be hashed during signup
  },
];

async function seedUsers() {
  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await User.create({ email: user.email, password: hashedPassword });
  }
}

module.exports = { seedUsers };