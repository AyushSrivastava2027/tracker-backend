const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema({
  ip: String,
  country: String,
  region: String,
  city: String,
  latitude: Number,
  longitude: Number,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Visit', visitSchema);