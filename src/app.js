require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const businessRoutes = require('./routes/business');
const generateRoutes = require('./routes/generate');
const siteRoutes = require('./routes/site');

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Owner-facing API (form, dashboard)
app.use('/api/businesses', businessRoutes);
app.use('/api/businesses', generateRoutes);

// Public generated sites: yourapp.com/site/:slug
app.use('/site', siteRoutes);

const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed to connect to DB:', err.message);
    process.exit(1);
  });

module.exports = app;
