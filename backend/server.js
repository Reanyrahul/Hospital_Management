
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const hospitalRoutes = require('./routes/hospitalRoutes');
const adminRoutes = require('./routes/admin');
const bookingRoutes = require('./routes/bookings');


const app = express();
app.use(express.json());

app.use('/api/bookings', bookingRoutes);
app.use(cors());
app.use(express.json());
app.use('/api/hospitals', hospitalRoutes);
app.use(express.json());
app.use('/api/admin', adminRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/hospitalBeds')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
