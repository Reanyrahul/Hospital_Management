
const mongoose = require('mongoose');

const HospitalSchema = new mongoose.Schema({
  name: String,
  city: String,
  icuBeds: Number,
  normalBeds: Number,
});

module.exports = mongoose.model('Hospital', HospitalSchema);
