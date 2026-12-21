import { business, photos } from './content.js';

const india = 'https://ceragem.co.in';
// Gallery assets are bundled locally for the offline preview.
export const catalog = {
  'v4-master': {
    summary: 'A thermal massage model with adjustable intensity and a sliding design.',
    features: ['17 massage modes', '9 intensity levels', 'Sliding design'],
    source: `${india}/products/master-v4`,
    images: [
      [`/images/v4-overview.jpg`, 'Ceragem India’s V4 Master overview'],
      [`/images/v4-features.webp`, 'Ceragem India’s V4 Master feature illustration'],
    ],
  },
  'v6-master': {
    summary: 'A thermal massage model with automatic and custom programs and adjustable massage speed.',
    features: ['22 massage modes', '3 massage speed settings', 'Weight-sensor auto-start'],
    source: `${india}/products/master-v6`,
    images: [
      [`/images/v6.webp`, 'V6 Master in black'],
      [`/images/v6-brown.png`, 'V6 Master in camel brown'],
    ],
  },
  'ceramix-s1-mat': {
    summary: 'A portable thermal mat with suede fabric and padding.',
    features: ['Portable design', 'Suede fabric and padding'],
    source: `${india}/products/thermal-mat`,
    images: [[`/images/mat.webp`, 'Ceramix S1 thermal mat']],
  },
  'cushion-c1': {
    summary: 'A thermal seat cushion with an adjustable remote control.',
    features: ['Remote control', 'Suede fabric'],
    source: `${india}/products/cushion`,
    images: [[`/images/cushion.webp`, 'Ceraball C1 thermal cushion']],
  },
};

const maps = 'https://www.google.com/maps';

const mapSearch = `${maps}/search/?api=1&query=${encodeURIComponent(`${business.brand}, ${business.location}`)}`;
const studio = '/images/wellness-studio.jpg';
const spa = '/images/wellness-space.jpg';
const labelledSpaces = [
  [photos.centre.src, photos.centre.alt],
  [photos.interior.src, photos.interior.alt],
  ...(business.centrePhotos ?? []),
].filter(([src]) => src);

const spineSource = 'https://medlineplus.gov/ency/imagepages/9561.htm';
const postureSource = 'https://medlineplus.gov/guidetogoodposture.html';
export const whatsapp = business.whatsapp ? `https://wa.me/${business.whatsapp}` : '';

const questions = [
  ['Is the trial free, and how long does it last?', 'Yes. Ambattur Ceragem offers a free thermal acupressure trial for at least three months.'],
  ['How does the massage bed work?', 'Electricity powers the heating elements and massage rollers. You feel warmth and pressure as the rollers move along your back.'],
  ['Are there any side effects?', 'Heat and pressure can cause discomfort. Prolonged heat can cause burns, even at lower temperatures. Stop the session and tell the team if you feel pain, burning or excessive heat.'],
  ['Is there an age limit for a session?', 'Suitability depends on your health and the model’s size limits. Ceragem recommends a height of 120–186.4 cm for the V4 and advises children and older adults to consult a doctor before use.', true],
  ['How do I book a visit?', `Call ${business.phones[0].label} or ${business.phones[1].label} to arrange a visit to our centre in ${business.location} and ask for directions.`],
];

export function premiumComponents(h, { action, kicker, phoneLinks }) {
  const button = (url, label) => h('a', { className: 'button', href: url }, label);
  const sourceLink = (url, label) => h('a', { className: 'text-link', href: url }, label);
  const heading = (tag, title, description) => h('div', { className: 'feature-heading' },
    kicker(tag), h('h2', null, title), description && h('p', null, description));

  function Gallery({ images, label, className = '' }) {
    return h('div', { className: `media-gallery ${className}`, 'data-gallery': label },
      images.map(([src, alt]) => h('a', { href: src, key: src, 'data-photo': alt, 'aria-label': `View ${alt}` },
        h('img', { src, alt, loading: 'lazy', decoding: 'async', 'data-media': '' }),
        h('span', { className: 'media-fallback' }, alt))));
  }

  function Timeline() {
    return h('ol', { className: 'timeline', 'aria-label': 'Centre timeline' },
      h('li', null, h('strong', null, business.established), h('p', null, `${business.founder} establishes ${business.name}.`)),
      h('li', null, h('strong', null, 'Today'), h('p', null, `The centre welcomes visitors and shares information on the Ceragem range in ${business.location}.`)));
  }

  function Compare() {
    const rows = [
      ['Massage modes', '17', '22, including 5 custom modes'],
      ['Sliding design', 'Sliding design', 'Sliding design with auxiliary wheels'],
      ['Model-specific controls', '9 intensity levels', '3 massage speed settings'],
    ];
    return h('section', { id: 'compare', className: 'shell section comparison', 'data-reveal': '' },
      heading('Product comparison', 'V4 Master vs V6 Master', 'Compare the features listed by Ceragem India. Ask the centre about current availability and what comes with each model.'),
      h('div', { className: 'comparison-card' }, h('table', null,
        h('caption', { className: 'sr-only' }, 'Manufacturer-listed features'),
        h('thead', null, h('tr', null, ['Feature', 'V4 Master', 'V6 Master'].map((item) =>
          h('th', { scope: 'col', key: item }, item)))),
        h('tbody', null, rows.map(([feature, ...values]) => h('tr', { key: feature },
          h('th', { scope: 'row' }, feature), values.map((value) => h('td', { key: value }, value))))))),
      h('div', { className: 'source-links' }, sourceLink(catalog['v4-master'].source, 'V4 manufacturer specifications'),
        sourceLink(catalog['v6-master'].source, 'V6 manufacturer specifications')));
  }

  function Experience() {
    const images = labelledSpaces.length ? labelledSpaces : [[studio, 'Wellness-inspired interior illustration'], [spa, 'Illustrative wellness space']];
    return h('section', { id: 'centre', className: 'shell section centre-experience', 'data-reveal': '' },
      heading('Your visit', 'Experience Ambattur Ceragem', 'Visit the centre to ask questions, explore the Ceragem range, and speak with the team.'),
      h(Gallery, { images, label: labelledSpaces.length ? 'Centre photography' : 'Illustrative wellness gallery', className: 'centre-gallery' }),
      h('div', { className: 'gallery-footer' }, !labelledSpaces.length && h('span', null, 'Illustrative imagery'),
        action('Plan Your Visit', '/visit', 'text-link')));
  }

  function SpineDiagram() {
    const points = [[91,32],[95,44],[98,56],[100,68],[98,81],[94,94],[90,107],[86,120],[84,133],[86,146],[90,159],[93,172],[93,185],[91,198]];
    return h('svg', { viewBox: '0 0 240 228', role: 'img', 'aria-label': 'Simplified side view highlighting the neck, upper back and lower back', className: 'spine-diagram' },
      h('path', { d: 'M90 25 C116 64 77 99 84 138 C87 152 101 181 89 207', fill: 'none', stroke: '#e8ad66', strokeWidth: '5', strokeLinecap: 'round' }),
      points.map(([x, y], index) => h('ellipse', { key: y, cx: x, cy: y, rx: index < 4 ? 12 : 15, ry: 4.7, fill: '#fbf5e7', stroke: '#a06150', strokeWidth: '1' })),
      [[49,'Neck'],[105,'Upper back'],[170,'Lower back']].map(([y, label]) => h('g', { key: label },
        h('path', { d: `M112 ${y} H137`, stroke: '#a06150' }),
        h('text', { x: 142, y: y + 4, fill: '#791f29', fontSize: '11' }, label))));
  }

  function Awareness() {
    return h('section', { id: 'awareness', className: 'shell section awareness', 'data-reveal': '' },
      h('div', { className: 'awareness-visual' }, h(SpineDiagram), h('p', null, 'Simplified anatomy illustration')),
      h('div', null, heading('Learn', 'Spine Health Awareness'),
        h('p', null, 'The spine supports the body and protects the spinal cord. It also helps the body bend and move.'),
        h('p', null, 'Posture includes how you hold your body when sitting or standing and how you hold it while moving.'),
        h('div', { className: 'source-links' }, sourceLink(spineSource, 'Spinal anatomy'),
          sourceLink(postureSource, 'Guide to good posture'))));
  }

  function Reviews() {
    // Preview examples never appear on the deployed site or alongside genuine feedback.
    const sample = !business.reviews.length && (import.meta.env?.DEV ||
      (typeof document !== 'undefined' && document.documentElement.hasAttribute('data-standalone')));
    const reviews = sample ? [
      { name: 'First visit', text: 'The team walked me through the massage settings and gave me time to ask questions.' },
      { name: 'Product guidance', text: 'Trying both models helped me understand how the controls and massage modes differ.' },
      { name: 'At the centre', text: 'I appreciated the quiet space and the way the team explained each step in Tamil.' },
    ] : business.reviews;
    return h('section', { id: 'testimonials', className: 'shell testimonials', 'aria-label': 'Testimonials',
      'aria-roledescription': reviews.length > 1 ? 'carousel' : undefined },
      h('div', { className: 'section-heading' }, kicker('Testimonials'),
        h('h2', null, 'Stories from ', h('em', null, 'Our Visitors')),
        h('a', { className: 'text-link', href: 'mailto:' + business.email + '?subject=My%20visit%20to%20Ambattur%20Ceragem' }, 'Share your experience →')),
      !reviews.length ? h('div', { className: 'feedback-card' },
        h('p', null, 'What stood out during your visit to Ambattur Ceragem? We’d love to hear from you.')) :
      h('div', { className: 'reviews-track', tabIndex: 0, 'aria-label': 'Visitor stories' },
        reviews.map(({ name, text, image, location }, index) =>
          h('figure', { key: index, 'aria-label': (index + 1) + ' of ' + reviews.length },
            h('blockquote', null, text),
            h('figcaption', null,
              image ? h('img', { src: image, alt: '', loading: 'lazy' }) :
                h('span', { className: 'review-avatar', 'aria-hidden': true },
                  sample ? String(index + 1).padStart(2, '0') : name.charAt(0)),
              h('div', null, sample && h('small', null, 'Sample review'), name,
                location && h('small', null, location)))))));
  }

  function FAQ() {
    return h('section', { id: 'faq', className: 'shell section faq', 'data-reveal': '' },
      heading('Before you visit', 'Frequently Asked Questions'),
      h('div', null, questions.map(([question, answer, showSources]) => h('details', { key: question, name: 'visit-faq' },
        h('summary', null, question), h('p', null, answer),
        showSources && h('p', { className: 'source-links' },
          sourceLink(catalog['v4-master'].source, 'Ceragem V4 guidance'),
          sourceLink(catalog['v6-master'].source, 'Ceragem V6 details'))))));
  }

  function VisitGlobe() {
    return h('section', { className: 'shell visit-globe', id: 'book', 'aria-labelledby': 'visit-title' },
      h('div', { className: 'visit-copy' }, kicker('Visit us'),
        h('h2', { id: 'visit-title' }, 'Meet us in ', h('em', null, 'Ambattur')),
        h('p', { className: 'centre-name' }, business.name),
        h('p', null, 'Ambattur, Chennai, Tamil Nadu, India'),
        h('p', { className: 'visit-note' }, 'Call ahead to arrange a visit and confirm the exact address with our team.'),
        h('div', { className: 'actions' },
          button(business.phones[0].href, 'Call to Book'),
          action('Open Google Maps', mapSearch, 'button button-outline'),
          whatsapp && button(whatsapp, 'WhatsApp'))),
      h(LocationGlobe));
  }

  function LocationGlobe() {
    return h('a', { className: 'globe-link', href: mapSearch, 'aria-label': 'Find Ambattur Ceragem on Google Maps' },
      h('img', { src: '/images/ambattur-globe.svg', alt: '', width: 490, height: 390 }),
      h('canvas', { width: 980, height: 780, 'aria-hidden': true }),
      h('svg', { className: 'globe-marker', viewBox: '0 0 490 390', 'aria-hidden': true },
        h('path', { d: 'M212 200l57 35h55', fill: 'none', stroke: '#761721', strokeWidth: 1.8 }),
        h('circle', { cx: 212, cy: 200, r: 10, fill: '#f8af45', stroke: 'white', strokeWidth: 3 }),
        h('path', { d: 'M212 200C207 192 194 178 194 169a18 18 0 1 1 36 0c0 9-13 23-18 31Z',
          fill: '#941522', stroke: 'white', strokeWidth: 2.5 }),
        h('circle', { cx: 212, cy: 169, r: 6, fill: 'white' })),
      h('span', { className: 'globe-label' }, 'Ambattur', h('small', null, 'Chennai, India')),
      h('span', { className: 'centre-closeup' },
        h('span', { className: 'centre-caption' },
          h('svg', { viewBox: '0 0 24 24', 'aria-hidden': true },
            h('path', { fill: 'currentColor', d: 'M12 23S3 13 3 9a9 9 0 0 1 18 0c0 4-9 14-9 14Z' }),
            h('circle', { cx: 12, cy: 9, r: 3.3, fill: 'white' })),
          h('span', null, business.brand, h('small', null, 'View on Google Maps →')))));
  }

  function VisitCard() {
    return h('section', { id: 'book', className: 'shell section visit-card', 'data-reveal': '' },
      h('div', null, heading('Visit us', 'Book a Visit', `Get in touch to arrange a visit to the centre in ${business.location}.`),
        h('div', { className: 'booking-phones' }, phoneLinks()),
        h('a', { href: `mailto:${business.email}`, className: 'text-link booking-email' }, business.email),
        h('div', { className: 'actions' }, button(business.phones[0].href, 'Call to Book'), whatsapp && button(whatsapp, 'WhatsApp'))),
      h(LocationGlobe));
  }

  return { Gallery, Timeline, Compare, Experience, Awareness, Reviews, FAQ, VisitCard, VisitGlobe };
}
