const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  restaurant_id: { type: String, required: true },
  name: { type: String, required: true },
  borough: { type: String, required: true },
  cuisine: { type: String, required: true },
  address: {
    building: String,
    street: String,
    zipcode: String,

  },
  grades: [
    {
      date: Date,
      grade: String,
      score: Number
    }
  ]
});

module.exports = mongoose.model('Restaurants', restaurantSchema);
