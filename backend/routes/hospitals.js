const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');

// Add a hospital
router.post('/add', async (req, res) => {
  try {
    const hospital = new Hospital(req.body);
    await hospital.save();
    res.json({ message: 'Hospital added' });
  } catch (err) {
    res.status(500).json({ error: 'Could not add hospital' });
  }
});

// Delete a hospital
router.delete('/:id', async (req, res) => {
  try {
    await Hospital.findByIdAndDelete(req.params.id);
    res.json({ message: 'Hospital deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Could not delete hospital' });
  }
});

// ✅ Book a bed (ICU or Normal)
router.post('/book/:id', async (req, res) => {
  try {
    const { type } = req.body;
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) return res.status(404).json({ message: 'Hospital not found' });

    if (type === 'icu') {
      if (hospital.icuBeds <= 0) {
        return res.status(400).json({ message: 'No ICU beds available' });
      }
      hospital.icuBeds -= 1;
    } else if (type === 'normal') {
      if (hospital.normalBeds <= 0) {
        return res.status(400).json({ message: 'No Normal beds available' });
      }
      hospital.normalBeds -= 1;
    } else {
      return res.status(400).json({ message: 'Invalid bed type' });
    }

    await hospital.save();
    res.json({ message: '✅ Bed booked successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '❌ Server error while booking' });
  }
});

module.exports = router;
