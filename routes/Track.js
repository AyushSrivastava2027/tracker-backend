const express = require('express');
const geoip = require('geoip-lite');
const Visit = require('../models/Visit');

const router = express.Router();

// Tracking endpoint
router.get('/track', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress; // Handle proxies
  const geo = geoip.lookup(ip);

  if (geo) {
    const visit = new Visit({
      ip,
      country: geo.country,
      region: geo.region,
      city: geo.city,
      latitude: geo.ll[0],
      longitude: geo.ll[1]
    });
    await visit.save();
  }

  // Serve an innocuous page to the visitor
  res.send('<h1>Welcome to the Test Page</h1><p>Nothing to see here!</p>');
});

// Dashboard data endpoint (protected by simple password query param for demo)
router.get('/visits', async (req, res) => {
  if (req.query.password !== 'testpassword') {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  const visits = await Visit.find().sort({ timestamp: -1 });
  res.json(visits);
});

module.exports = router;