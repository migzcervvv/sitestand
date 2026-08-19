const { renderTemplate1 } = require('./template-1');
const fs = require('fs');
const path = require('path');

const sampleBusiness = {
  name: 'Sharma Chai Corner',
  category: 'chai_shop',
  generatedCopy: {
    tagline: 'Fresh chai, brewed the traditional way, every single morning.',
    about: 'For over 15 years, Sharma Chai Corner has served the neighborhood with hand-brewed masala chai, hot samosas, and a place to sit and talk. Every cup is made fresh, no shortcuts.',
    seoDescription: 'Traditional masala chai and snacks in Andheri West, Mumbai. Open daily.'
  },
  theme: { primaryColor: '#b45309', layout: 'template-1' },
  services: [
    { name: 'Masala Chai', description: 'Classic spiced tea, brewed fresh per cup', price: '₹20' },
    { name: 'Adrak Chai', description: 'Ginger chai, extra strong', price: '₹25' },
    { name: 'Samosa (2pc)', description: 'Crispy, served hot with chutney', price: '₹30' }
  ],
  photos: [
    { url: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800', publicId: 'sample1' },
    { url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800', publicId: 'sample2' }
  ],
  hours: { mon: '6:00 - 21:00', tue: '6:00 - 21:00', wed: '6:00 - 21:00', thu: '6:00 - 21:00', fri: '6:00 - 21:00', sat: '6:00 - 22:00', sun: '7:00 - 20:00' },
  contact: { phone: '+91 98765 43210', whatsapp: '+919876543210', email: 'sharmachai@example.com' },
  location: { address: 'Shop 4, SV Road', city: 'Mumbai', mapLink: 'https://maps.google.com' }
};

const html = renderTemplate1(sampleBusiness);
const outPath = path.join(__dirname, '../../../preview-output.html');
fs.writeFileSync(outPath, html);
console.log('Rendered', html.length, 'bytes to', outPath);
