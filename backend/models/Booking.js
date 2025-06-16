const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
  userName: String,
  userContact: String,
  bedType: String, // 'icu' or 'normal'
  bookingDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
