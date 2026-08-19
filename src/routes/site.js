const express = require('express');
const Business = require('../models/Business');
const { renderTemplate1 } = require('../templates/template-1');

const router = express.Router();

// Path-based public site: /site/:slug
router.get('/:slug', async (req, res) => {
  const business = await Business.findOne({ slug: req.params.slug, status: 'published' });
  if (!business) {
    return res.status(404).send('<h1>Site not found</h1><p>This business page does not exist or is not published.</p>');
  }

  // theme.layout picks the template; only template-1 exists so far
  const html = renderTemplate1(business.toObject());
  res.set('Content-Type', 'text/html');
  res.send(html);
});

module.exports = router;
