const express = require('express');
const router = express.Router();
const TrafficLog = require('../models/TrafficLog');

let simulationInterval = null;

const generateRandomTraffic = async () => {
  const protocols = ['TCP', 'UDP', 'ICMP'];
  const randomIP = () => `192.168.${Math.floor(Math.random()*256)}.${Math.floor(Math.random()*256)}`;

  const log = new TrafficLog({
    sourceIP: randomIP(),
    destinationIP: randomIP(),
    protocol: protocols[Math.floor(Math.random() * protocols.length)],
    bandwidthUsed: parseFloat((Math.random() * 10).toFixed(2)),
    timestamp: new Date()
  });

  await log.save();
};

router.get('/', async (req, res) => {
  const logs = await TrafficLog.find().sort({ timestamp: -1 }).limit(50);
  res.json(logs);
});

router.post('/start', (req, res) => {
  if (!simulationInterval) {
    simulationInterval = setInterval(generateRandomTraffic, 3000);
  }
  res.send('Simulation started');
});

router.post('/stop', (req, res) => {
  clearInterval(simulationInterval);
  simulationInterval = null;
  res.send('Simulation stopped');
});

router.delete('/clear', async (req, res) => {
  await TrafficLog.deleteMany({});
  res.send('Logs cleared');
});

module.exports = router;