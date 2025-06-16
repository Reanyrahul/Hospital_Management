const mongoose = require('mongoose');
const Admin = require('./models/Admin');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/hospital-system', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ Connected to MongoDB');

  // Check if an admin already exists
  const existingAdmin = await Admin.findOne({ username: 'admin' });
  if (existingAdmin) {
    console.log('⚠️ Admin already exists.');
  } else {
    // Create default admin
    const newAdmin = new Admin({
      username: 'admin',
      password: 'admin123', // 🔐 In production, hash this
    });

    await newAdmin.save();
    console.log('✅ Admin created: username=admin, password=admin123');
  }

  mongoose.disconnect();
})
.catch(err => {
  console.error('❌ Failed to connect:', err);
});
