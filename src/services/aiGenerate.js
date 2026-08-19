const OpenAI = require('openai');

let client;
function getClient() {
  if (!client) {
    client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return client;
}

const CATEGORY_HINTS = {
  chai_shop: 'a small tea/chai stall serving hot beverages and light snacks',
  salon: 'a hair and beauty salon offering grooming services',
  tutor: 'an individual or small tutoring service teaching academic subjects',
  restaurant: 'a small local restaurant or eatery',
  retail: 'a small local retail shop',
  other: 'a small local business'
};

/**
 * Generates tagline, about text, and SEO description for a business.
 * Pure-ish: takes plain data in, returns parsed JSON out. No DB access.
 * Throws on API failure or invalid JSON - caller handles error response.
 */
async function generateBusinessCopy({ name, category, services = [], city }) {
  const hint = CATEGORY_HINTS[category] || CATEGORY_HINTS.other;
  const serviceList = services.map(s => s.name).join(', ') || 'general services';

  const prompt = `You are writing website copy for ${hint}.

Business name: ${name}
City: ${city || 'not specified'}
Services offered: ${serviceList}

Return ONLY a JSON object (no markdown, no code fences, no preamble) with exactly these keys:
{
  "tagline": "one short punchy sentence, under 12 words",
  "about": "a warm 2-3 sentence paragraph about the business, written for customers, no fluff or corporate tone",
  "seoDescription": "one sentence, under 160 characters, for a search engine meta description"
}`;

  const response = await getClient().chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.8,
    response_format: { type: 'json_object' }
  });

  const raw = response.choices[0].message.content;
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    throw new Error('AI returned invalid JSON: ' + raw.slice(0, 200));
  }

  const { tagline, about, seoDescription } = parsed;
  if (!tagline || !about || !seoDescription) {
    throw new Error('AI response missing required fields');
  }

  return { tagline, about, seoDescription };
}

module.exports = { generateBusinessCopy };
