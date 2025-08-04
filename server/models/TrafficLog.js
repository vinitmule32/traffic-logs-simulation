const mongoose = require('mongoose');

const trafficLogSchema = new mongoose.Schema({
  sourceIP: String,
  destinationIP: String,
  protocol: String,
  bandwidthUsed: Number,
  timestamp: Date
});

module.exports = mongoose.model('TrafficLog', trafficLogSchema);
