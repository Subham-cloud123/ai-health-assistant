const mongoose = require('mongoose');
const healthLogSchema = new mongoose.Schema({
  userId: String,
  date: String,
  calories: Number,
  steps: Number,
  water: Number
});
module.exports = mongoose.model('HealthLog', healthLogSchema);