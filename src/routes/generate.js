const express = require('express');
const Business = require('../models/Business');
const { generateBusinessCopy } = require('../services/aiGenerate');

const router = express.Router();
const MAX_GENERATIONS = 3;

router.post('/:slug/generate-copy', async (req, res) => {
  try {
    const business = await Business.findOne({ slug: req.params.slug });
    if (!business) return res.status(404).json({ error: 'Not found' });

    if (business.generationCount >= MAX_GENERATIONS) {
      return res.status(429).json({ error: `Generation limit reached (${MAX_GENERATIONS} max)` });
    }

    const copy = await generateBusinessCopy({
      name: business.name,
      category: business.category,
      services: business.services,
      city: business.location?.city
    });

    business.generatedCopy = copy;
    business.generationCount += 1;
    await business.save();

    res.json(business);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
