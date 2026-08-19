// Pure function: Business-shaped object -> full HTML document string.
// No DB, no AI, no framework dependency. Testable in isolation.

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const DAY_LABELS = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

function renderServices(services = []) {
  if (!services.length) return '';
  return `
    <section class="services" id="services">
      <h2>Services</h2>
      <div class="service-grid">
        ${services.map(s => `
          <div class="service-card">
            <h3>${escapeHtml(s.name)}</h3>
            ${s.description ? `<p>${escapeHtml(s.description)}</p>` : ''}
            ${s.price ? `<span class="price">${escapeHtml(s.price)}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </section>`;
}

function renderPhotos(photos = []) {
  if (!photos.length) return '';
  return `
    <section class="gallery" id="gallery">
      <h2>Gallery</h2>
      <div class="photo-grid">
        ${photos.map(p => `<img src="${escapeHtml(p.url)}" alt="" loading="lazy" />`).join('')}
      </div>
    </section>`;
}

function renderHours(hours = {}) {
  const entries = Object.entries(hours).filter(([, v]) => v);
  if (!entries.length) return '';
  return `
    <section class="hours" id="hours">
      <h2>Hours</h2>
      <table>
        ${entries.map(([day, val]) => `
          <tr><td>${DAY_LABELS[day] || day}</td><td>${escapeHtml(val)}</td></tr>
        `).join('')}
      </table>
    </section>`;
}

function renderContact(contact = {}, location = {}) {
  const rows = [];
  if (location.address) rows.push(`<p>${escapeHtml(location.address)}, ${escapeHtml(location.city || '')}</p>`);
  if (contact.phone) rows.push(`<p><a href="tel:${escapeHtml(contact.phone)}">${escapeHtml(contact.phone)}</a></p>`);
  if (contact.whatsapp) rows.push(`<p><a href="https://wa.me/${escapeHtml(contact.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp</a></p>`);
  if (contact.email) rows.push(`<p><a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></p>`);
  if (location.mapLink) rows.push(`<p><a href="${escapeHtml(location.mapLink)}" target="_blank" rel="noopener">View on map</a></p>`);
  if (!rows.length) return '';
  return `
    <section class="contact" id="contact">
      <h2>Contact</h2>
      ${rows.join('')}
    </section>`;
}

function renderTemplate1(business) {
  const {
    name = 'Business Name',
    generatedCopy = {},
    theme = {},
    services = [],
    photos = [],
    hours = {},
    contact = {},
    location = {}
  } = business;

  const primaryColor = theme.primaryColor || '#0f766e';
  const tagline = generatedCopy.tagline || '';
  const about = generatedCopy.about || '';
  const seoDescription = generatedCopy.seoDescription || tagline || about;
  const heroPhoto = photos[0]?.url || '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(name)}</title>
<meta name="description" content="${escapeHtml(seoDescription)}" />
<style>
  :root { --primary: ${primaryColor}; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1a1a1a; line-height: 1.6; }
  header.hero {
    background: ${heroPhoto ? `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('${heroPhoto}') center/cover no-repeat` : 'var(--primary)'};
    color: #fff; padding: 4rem 1.5rem; text-align: center; min-height: 40vh;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
  }
  header.hero h1 { font-size: 2.2rem; margin-bottom: 0.5rem; }
  header.hero p { font-size: 1.1rem; opacity: 0.95; max-width: 480px; }
  nav { background: #fff; border-bottom: 1px solid #eee; position: sticky; top: 0; z-index: 10; }
  nav ul { list-style: none; display: flex; justify-content: center; gap: 1.5rem; padding: 0.8rem; flex-wrap: wrap; }
  nav a { color: var(--primary); text-decoration: none; font-weight: 600; font-size: 0.95rem; }
  main { max-width: 900px; margin: 0 auto; padding: 0 1.5rem; }
  section { padding: 2.5rem 0; border-bottom: 1px solid #f0f0f0; }
  section h2 { color: var(--primary); font-size: 1.5rem; margin-bottom: 1.2rem; }
  .about p { max-width: 700px; }
  .service-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
  .service-card { border: 1px solid #eee; border-radius: 10px; padding: 1.2rem; }
  .service-card h3 { font-size: 1.05rem; margin-bottom: 0.4rem; }
  .service-card .price { display: inline-block; margin-top: 0.6rem; font-weight: 700; color: var(--primary); }
  .photo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.6rem; }
  .photo-grid img { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; }
  .hours table { border-collapse: collapse; width: 100%; max-width: 320px; }
  .hours td { padding: 0.4rem 0.8rem 0.4rem 0; border-bottom: 1px solid #f5f5f5; }
  .contact a { color: var(--primary); text-decoration: none; font-weight: 600; }
  .contact p { margin-bottom: 0.5rem; }
  footer { text-align: center; padding: 1.5rem; color: #999; font-size: 0.85rem; }
</style>
</head>
<body>
  <header class="hero">
    <h1>${escapeHtml(name)}</h1>
    ${tagline ? `<p>${escapeHtml(tagline)}</p>` : ''}
  </header>
  <nav>
    <ul>
      ${about ? '<li><a href="#about">About</a></li>' : ''}
      ${services.length ? '<li><a href="#services">Services</a></li>' : ''}
      ${photos.length ? '<li><a href="#gallery">Gallery</a></li>' : ''}
      ${Object.keys(hours).length ? '<li><a href="#hours">Hours</a></li>' : ''}
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
  <main>
    ${about ? `<section class="about" id="about"><h2>About</h2><p>${escapeHtml(about)}</p></section>` : ''}
    ${renderServices(services)}
    ${renderPhotos(photos)}
    ${renderHours(hours)}
    ${renderContact(contact, location)}
  </main>
  <footer>Built with a local business site generator</footer>
</body>
</html>`;
}

module.exports = { renderTemplate1, escapeHtml };
