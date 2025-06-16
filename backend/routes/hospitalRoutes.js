const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');

// ✅ GET all hospitals
router.get('/', async (req, res) => {
  const hospitals = await Hospital.find();
  res.json(hospitals);
});

// ✅ POST a new hospital (💥 This was missing)
router.post('/', async (req, res) => {
  console.log("POST /api/hospitals hit");
  console.log("Body:", req.body);
  try {
    const newHospital = new Hospital(req.body);
    await newHospital.save();
    res.status(201).json(newHospital);
  } catch (err) {
    console.error("Error saving hospital:", err);
    res.status(400).json({ message: err.message });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Hospital.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send('Hospital not found');
    res.send('Hospital deleted');
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ Book a bed
router.post('/book/:id', async (req, res) => {
  const { type } = req.body;
  const hospital = await Hospital.findById(req.params.id);
  if (!hospital) return res.status(404).send('Hospital not found');

  if (type === 'icu' && hospital.icuBeds > 0) {
    hospital.icuBeds -= 1;
  } else if (type === 'normal' && hospital.normalBeds > 0) {
    hospital.normalBeds -= 1;
  } else {
    return res.status(400).send('No available beds of selected type');
  }

  await hospital.save();
  res.send('Bed booked successfully');
});

module.exports = router;
