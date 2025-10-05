const express = require('express');
const geoip = require('geoip-lite');
const Visit = require('../models/Visit');

const router = express.Router();

// 🛰️ Tracking endpoint
router.get('/track', async (req, res) => {
  try {
    // Get the real IP address (works behind proxies too)
    const ip =
      req.headers['x-forwarded-for']?.split(',')[0] ||
      req.socket.remoteAddress ||
      'unknown';

    // Lookup location
    const geo = geoip.lookup(ip);

    if (geo) {
      const visit = new Visit({
        ip,
        country: geo.country,
        region: geo.region,
        city: geo.city,
        latitude: geo.ll[0],
        longitude: geo.ll[1],
        timestamp: new Date(),
      });

      console.log('New visit:', visit);
      await visit.save();
    } else {
      console.warn(`No geolocation data for IP: ${ip}`);
    }

    // Send a simple HTML response
    res.send('<h1>Welcome to the Test Page</h1><p>Tracking recorded!</p>');
  } catch (error) {
    console.error('Error saving visit:', error);
    res.status(500).json({ error: 'Server error while tracking visit' });
  }
});

// 🔐 Dashboard data endpoint (simple password-protected access)
router.get('/visits', async (req, res) => {
  try {
    if (req.query.password !== 'testpassword') {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const visits = await Visit.find().sort({ timestamp: -1 });
    res.json(visits);
  } catch (error) {
    console.error('Error fetching visits:', error);
    res.status(500).json({ error: 'Error fetching visit logs' });
  }
});

module.exports = router;
