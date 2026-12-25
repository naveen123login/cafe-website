/* brand.js: the one file to change for a new client. Name, phone, hours, place. Everything on the site reads from here. */
window.BRAND = {
  id: 'cafe',
  name: 'Nurai',
  local: 'நுரை',                         // the name in the local script, or leave it empty
  kind: 'Filter coffee and cold drinks',
  tagline: 'Filter coffee, pulled by the metre.',
  palette: 'rosemilk',                  // rosemilk, tender or jaggery
  demoPanel: true,                      // lets a link show the site under another name: index.html?name=Blue%20Palm&palette=jaggery   Set to false before launch
  tz: 'Asia/Kolkata',
  currency: { code: 'INR', locale: 'en-IN', rate: 1 },
  contact: { phone: '+91 90000 00000', whatsapp: '+91 90000 00000', email: 'hello@example.com', instagram: 'https://www.instagram.com/' },   // sample numbers
  place: { label: 'Mylapore, Chennai', address: 'Sample address, Mylapore, Chennai', map: 'https://www.google.com/maps/search/?api=1&query=Mylapore+Chennai' },
  hours: { Mon: [[7, 22]], Tue: [[7, 22]], Wed: [[7, 22]], Thu: [[7, 22]], Fri: [[7, 23]], Sat: [[7, 23]], Sun: [[7, 22]] },   // 24-hour numbers. Two openings a day: [[7, 11], [16, 22]]
  order: { ready: 12, seats: 34 }       // minutes to have an order ready, seats inside
};
