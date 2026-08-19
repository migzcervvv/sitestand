const express = require('express');
const Business = require('../models/Business');

const router = express.Router();

// Create a new business (draft)
router.post('/', async (req, res) => {
  try {
    const business = await Business.create(req.body);
    res.status(201).json(business);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Slug already taken' });
    }
    res.status(400).json({ error: err.message });
  }
});

// Get a single business by slug (used by owner dashboard, editable)
router.get('/:slug', async (req, res) => {
  const business = await Business.findOne({ slug: req.params.slug });
  if (!business) return res.status(404).json({ error: 'Not found' });
  res.json(business);
});

// Update business fields
router.patch('/:slug', async (req, res) => {
  try {
    const business = await Business.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!business) return res.status(404).json({ error: 'Not found' });
    res.json(business);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Publish / unpublish
router.post('/:slug/publish', async (req, res) => {
  const business = await Business.findOneAndUpdate(
    { slug: req.params.slug },
    { $set: { status: 'published' } },
    { new: true }
  );
  if (!business) return res.status(404).json({ error: 'Not found' });
  res.json(business);
});

router.post('/:slug/unpublish', async (req, res) => {
  const business = await Business.findOneAndUpdate(
    { slug: req.params.slug },
    { $set: { status: 'draft' } },
    { new: true }
  );
  if (!business) return res.status(404).json({ error: 'Not found' });
  res.json(business);
});

// Delete
router.delete('/:slug', async (req, res) => {
  const result = await Business.deleteOne({ slug: req.params.slug });
  if (result.deletedCount === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

module.exports = router;
