const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const Booking = require('../models/Booking');
// POST /api/bookings
router.post('/', async (req, res) => {
  const { hospitalId, userName, userContact, bedType } = req.body;

  console.log("📥 Booking API hit with data:", req.body);

  try {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      console.log("❌ Hospital not found:", hospitalId);
      return res.status(404).json({ success: false, message: 'Hospital not found' });
    }

    // Check bed availability
    if (bedType === 'icu' && hospital.icuBeds > 0) {
      hospital.icuBeds -= 1;
    } else if (bedType === 'normal' && hospital.normalBeds > 0) {
      hospital.normalBeds -= 1;
    } else {
      console.log(`❌ No ${bedType} beds available at hospital ID: ${hospitalId}`);
      return res.status(400).json({ success: false, message: 'No beds available' });
    }

    await hospital.save();
    console.log("✅ Hospital updated: Remaining ICU Beds =", hospital.icuBeds, ", Normal Beds =", hospital.normalBeds);

    const booking = new Booking({ hospital: hospitalId, userName, userContact, bedType });
    await booking.save();
    console.log("✅ Booking saved:", booking);

    res.json({ success: true, message: 'Bed booked successfully', booking });

  } catch (err) {
    console.error("🔥 Error processing booking:", err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('hospital');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});
module.exports = router;
