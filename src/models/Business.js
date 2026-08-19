const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: String, default: '' } // string to allow "₹200" / "Starting at $50" etc.
}, { _id: false });

const PhotoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String, required: true } // Cloudinary id, needed for deletion
}, { _id: false });

const HoursSchema = new mongoose.Schema({
  mon: String, tue: String, wed: String, thu: String,
  fri: String, sat: String, sun: String
}, { _id: false });

const BusinessSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only']
  },
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['chai_shop', 'salon', 'tutor', 'restaurant', 'retail', 'other']
  },
  services: { type: [ServiceSchema], default: [] },
  location: {
    address: { type: String, default: '' },
    city: { type: String, required: true },
    mapLink: { type: String, default: '' }
  },
  contact: {
    phone: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    email: { type: String, default: '' }
  },
  photos: { type: [PhotoSchema], default: [] },
  hours: { type: HoursSchema, default: {} },
  generatedCopy: {
    tagline: { type: String, default: '' },
    about: { type: String, default: '' },
    seoDescription: { type: String, default: '' }
  },
  theme: {
    primaryColor: { type: String, default: '#0f766e' },
    layout: { type: String, enum: ['template-1', 'template-2'], default: 'template-1' }
  },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  generationCount: { type: Number, default: 0 } // for rate limiting AI regen
}, { timestamps: true });

module.exports = mongoose.model('Business', BusinessSchema);
