const bcrypt = require('bcrypt');
const User = require('../models/userModel');

async function seedUsers() {
  const existingUser = await User.findOne({ email: 'test@test.com' });
  if (!existingUser) {
    const hashedPassword = bcrypt.hashSync('123456', 10);
    const user = new User({
      email: 'test@test.com',
      password: hashedPassword,
    });
    await user.save();
  }
}

seedUsers();
