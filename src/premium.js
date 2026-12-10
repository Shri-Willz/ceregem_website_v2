import { business, photos } from './content.js';

const india = 'https://ceragem.co.in';
const asset = `${india}/assets/images`;
export const catalog = {
  'v4-master': {
    summary: 'A thermal massage model with adjustable intensity and a sliding design.',
    features: ['17 massage modes', '9 intensity levels', 'Sliding design'],
    source: `${india}/products/master-v4`,
    images: [
      [`${asset}/video-thumb/ceragem-master-v4-introduction-c-1.jpg`, 'Ceragem India’s V4 Master overview'],
      [`${asset}/video-thumb/episode-3.png`, 'Ceragem India’s V4 Master feature illustration'],
    ],
  },
  'v6-master': {
    summary: 'A thermal massage model with automatic and custom programs and adjustable massage speed.',
    features: ['22 massage modes', '3 massage speed settings', 'Weight-sensor auto-start'],
    source: `${india}/products/master-v6`,
    images: [
      [`${asset}/master-v6-new/balck-img.png`, 'V6 Master in black'],
      [`${asset}/master-v6-new/brown-img.png`, 'V6 Master in camel brown'],
    ],
  },
  'ceramix-s1-mat': {
    summary: 'A portable thermal mat with suede fabric and padding.',
    features: ['Portable design', 'Suede fabric and padding'],
    source: `${india}/products/thermal-mat`,
    images: [[`${asset}/thermal-mat/Ceramix-S1.webp`, 'Ceramix S1 thermal mat']],
  },
  'cushion-c1': {
    summary: 'A thermal seat cushion with an adjustable remote control.',
    features: ['Remote control', 'Suede fabric'],
    source: `${india}/products/cushion`,
    images: [[`${asset}/cushion/Ceraball-C1-Temperature-.png`, 'Ceraball C1 thermal cushion']],
  },
};

const maps = 'https://www.google.com/maps';
const area = encodeURIComponent(business.location);
const mapSearch = `${maps}/search/?api=1&query=${encodeURIComponent(`${business.brand}, ${business.location}`)}`;
const studio = '/images/wellness-studio.jpg';
const spa = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=82';
const labelledSpaces = [
  [photos.centre.src, photos.centre.alt],
  [photos.interior.src, photos.interior.alt],
  ...(business.centrePhotos ?? []),
].filter(([src]) => src);

const spineSource = 'https://medlineplus.gov/ency/imagepages/9561.htm';
const postureSource = 'https://medlineplus.gov/guidetogoodposture.html';
export const whatsapp = business.whatsapp ? `https://wa.me/${business.whatsapp}` : '';

const questions = [
  ['How can I book a visit?', `Call ${business.phones[0].label} or ${business.phones[1].label} to arrange your visit and check availability.`],
  ['Which Ceragem products can I ask about?', 'Ask about the V4 Master, V6 Master, Ceramix S1 Mat and Cushion C1. The centre can confirm current availability.'],
  ['Where is the centre?', `We are in ${business.location}. Contact the team for the exact directions before travelling.`],
  ['How do I choose between the V4 and V6?', 'Start with the comparison above to see manufacturer-listed features. Contact the centre to discuss the models in more detail.'],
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

  function HeroArt() {
    return h('div', { className: 'hero-art' },
      h('img', { src: photos.hero.src || studio, alt: photos.hero.src ? photos.hero.alt : 'Sunlit, neutral wellness-inspired interior',
        decoding: 'async', fetchPriority: 'high', 'data-media': '' }),
      !photos.hero.src && h('span', { className: 'image-credit' }, 'Illustrative wellness imagery'));
  }

  function Trust() {
    return h('div', { className: 'trust-strip shell', 'aria-label': 'About the centre' },
      h('div', null, h('strong', null, '2007'), h('span', null, 'Established')),
      h('div', null, h('strong', null, business.location), h('span', null, 'Our location')),
      h('div', null, h('strong', null, 'Visit and explore'), h('span', null, 'Ceragem product information')));
  }

  function Timeline() {
    return h('ol', { className: 'timeline', 'aria-label': 'Centre timeline' },
      h('li', null, h('strong', null, '2007'), h('p', null, `${business.founder} establishes ${business.name}.`)),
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
    if (!business.reviews?.length) return null;
    return h('section', { className: 'shell section testimonials', 'data-reveal': '', 'aria-roledescription': 'carousel', 'aria-label': 'Testimonials' },
      heading('Customer experiences', 'What Visitors Say'),
      h('div', { className: 'reviews-track', tabIndex: 0 }, business.reviews.map(({ name, text, image }, index) =>
        h('figure', { key: `${name}-${index}` },
          image && h('img', { src: image, alt: '', loading: 'lazy', 'data-media': '' }),
          h('blockquote', null, text), h('figcaption', null, name)))),
      business.reviews.length > 1 && h('div', { className: 'review-controls' },
        h('button', { type: 'button', 'data-review': '-1' }, 'Previous review'),
        h('button', { type: 'button', 'data-review': '1' }, 'Next review')));
  }

  function FAQ() {
    return h('section', { id: 'faq', className: 'shell section faq', 'data-reveal': '' },
      heading('Before you visit', 'Frequently Asked Questions'),
      h('div', null, questions.map(([question, answer]) => h('details', { key: question, name: 'visit-faq' },
        h('summary', null, question), h('p', null, answer)))));
  }

  function VisitCard() {
    return h('section', { id: 'book', className: 'shell section visit-card', 'data-reveal': '' },
      h('div', null, heading('Visit us', 'Book a Visit', `Get in touch to arrange a visit to the centre in ${business.location}.`),
        h('div', { className: 'booking-phones' }, phoneLinks()),
        h('a', { href: `mailto:${business.email}`, className: 'text-link booking-email' }, business.email),
        h('div', { className: 'actions' }, button(business.phones[0].href, 'Call to Book'), whatsapp && button(whatsapp, 'WhatsApp'))),
      h('div', { className: 'map-card' },
        h('details', null, h('summary', null, 'Show Ambattur area map'),
          h('div', { 'data-map': `https://maps.google.com/maps?q=${area}&output=embed` })),
        h('p', null, 'Contact the centre for the exact address.'),
        sourceLink(mapSearch, 'Find Ambattur Ceragem on Google Maps')));
  }

  function PhoneIcon() {
    return h('svg', { width: '22', height: '22', viewBox: '0 0 24 24', fill: 'none',
      'aria-hidden': 'true', focusable: 'false' },
      h('path', { d: 'M8 3h2l1.2 5-2.4 1.4a13 13 0 0 0 5.8 5.8l1.4-2.4L21 14v2a4 4 0 0 1-4.4 4 16 16 0 0 1-12.6-12.6A4 4 0 0 1 8 3Z',
        stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round' }));
  }

  function Utilities() {
    return h('div', { className: 'floating-tools' },
      h('a', { className: 'button button-outline back-to-top', href: '#top', 'aria-label': 'Back to top' }, '↑'),
      h('a', {
        className: whatsapp ? 'button floating-contact' : 'button floating-contact phone-trigger',
        href: whatsapp || business.phones[0].href,
        'aria-label': whatsapp ? undefined : 'Call the Centre',
      }, whatsapp ? 'WhatsApp' : h(PhoneIcon)));
  }

  return { Gallery, HeroArt, Trust, Timeline, Compare, Experience, Awareness, Reviews, FAQ, VisitCard, Utilities };
}
