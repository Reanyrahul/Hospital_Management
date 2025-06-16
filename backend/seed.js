const mongoose = require('mongoose');
const Hospital = require('./models/Hospital');

mongoose.connect('mongodb://127.0.0.1:27017/hospitalBeds')
  .then(async () => {
    await Hospital.insertMany([
      { name: "City Hospital", city: "Mumbai", icuBeds: 5, normalBeds: 20 },
      { name: "Care Medical", city: "Delhi", icuBeds: 3, normalBeds: 15 }
      
    ]);
    console.log('Hospitals inserted');
    process.exit();
  });
