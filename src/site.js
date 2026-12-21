import { catalog, premiumComponents } from './premium.js';
import { business, pages, photos, products } from './content.js';

export function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pages.find((page) => page.path === path) ?? { path, label: 'Page not found', id: 'missing' };
}

export function createSite(h) {
  const { brand, name, founder, established, location, email, phones } = business;
  const arrow = (symbol = '→') => h('span', { 'aria-hidden': 'true', className: 'arrow' }, symbol);
  const kicker = (label) => h('p', { className: 'kicker' }, label);
  const action = (label, href, style = 'button') => h('a', { className: style, href }, label, arrow());
  const mail = () => h('a', { href: `mailto:${email}` }, email);
  const phoneLinks = () => phones.map(({ label, href }) => h('a', { key: href, href }, label));

  const { Gallery, Timeline, Compare, Experience, Awareness, Reviews, FAQ, VisitCard, VisitGlobe } =
    premiumComponents(h, { action, kicker, phoneLinks });

  function Brand() {
    return h('a', { className: 'brand', href: '/', 'aria-label': `${brand} home` },
      h('img', { src: '/images/ambattur-ceragem-logo.png', alt: brand, width: '630', height: '210' }));
  }

  function Links({ page }) {
    const navigation = [
      ...pages.slice(0, 3), { path: '/about#awareness', label: 'Spine Health' },
      { path: '/visit', label: 'Our Centre' }, pages.find(item => item.id === 'contact'),
    ];
    return navigation.map(({ path, label }) => h('a', {
      key: path, href: path, 'aria-current': page.path === path ? 'page' : undefined,
    }, label));
  }

  function Header({ page }) {
    return h('header', null,
      h('div', { className: 'nav-bg' }, h('div', { className: 'shell navbar' },
        h(Brand),
        h('nav', { className: 'desktop-nav', 'aria-label': 'Main navigation' }, h(Links, { page })),
        h('a', { className: 'button nav-visit', href: '/visit#book' }, h(Icon, { kind: 'calendar' }), 'Book a Visit'),
        h('details', { className: 'mobile-menu' },
          h('summary', null, h('span', { className: 'menu-icon', 'aria-hidden': 'true' }), h('span', { className: 'sr-only' }, 'Menu')),
          h('nav', { 'aria-label': 'Mobile navigation' }, h(Links, { page }))))));
  }

  function FooterIcon({ kind }) {
    const paths = {
      phone: 'M6 3h3l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v3c0 2-1 3-3 3A18 18 0 0 1 3 6q0-3 3-3Z',
      email: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 6l9 7 9-7',
      Instagram: 'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17.4 6.7v.4',
      Facebook: 'M14 22v-9h3l.5-3.5H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2.5H7V13h3v9Z',
      YouTube: 'M5 5h14q3 0 3 4v6q0 4-3 4H5q-3 0-3-4V9q0-4 3-4ZM10 9l5 3-5 3Z',
    };
    return h('svg', { viewBox: '0 0 24 24', width: 19, height: 19, 'aria-hidden': true,
      stroke: 'currentColor', strokeWidth: 1.8, fill: kind === 'Facebook' ? 'currentColor' : 'none',
      strokeLinejoin: 'round', strokeLinecap: 'round' }, h('path', { d: paths[kind] }));
  }

  function Socials() {
    const platforms = ['Instagram', 'Facebook', 'YouTube'];
    const profiles = new Map(business.socialLinks.map(({label, href}) => [label.toLowerCase(), href]));
    return h('div', { className: 'socials' }, platforms.map(kind => {
      const href = profiles.get(kind.toLowerCase());
      const props = href ? { href } : { role: 'img' };
      return h(href ? 'a' : 'span', { ...props, key: kind, 'aria-label': kind }, h(FooterIcon, { kind }));
    }), business.socialLinks.filter(({label}) => !platforms.some(kind => kind.toLowerCase() === label.toLowerCase()))
      .map(({label, href}) => h('a', { key: href, href }, label)));
  }

  function Footer() {
    return h('footer', { className: 'site-footer' }, h('div', { className: 'shell' },
      h('div', { className: 'directory' },
        h('div', null, h('h2', null, 'Stay in touch'),
          h('details', { className: 'email-options' },
            h('summary', { className: 'write' }, 'Email our team', arrow('↓')),
            h('div', { className: 'email-panel' },
              h('a', { href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(email),
                target: '_blank', rel: 'noopener noreferrer' }, 'Compose in Gmail ↗'),
              h('a', { href: 'mailto:' + email }, 'Open mail app'),
              h('span', { className: 'email-address' }, email),
              h('button', { type: 'button', 'data-copy-email': '' }, 'Copy email address'),
              h('span', { role: 'status' }))),
          h(Socials)),
        h('div', { className: 'contact-methods' }, h('h2', null, 'Contact us'),
          phones.map(({label, href}) => h('a', { key: href, href }, h(FooterIcon, { kind: 'phone' }), label)),
          h('a', { href: 'mailto:' + email }, h(FooterIcon, { kind: 'email' }), h('span', null, email))),
        h('div', null, h('h2', null, 'Our centre'), h('p', null, name), h('p', null, location),
          h('a', { href: '/visit' }, 'Plan a visit →')),
        h('nav', { 'aria-label': 'Footer navigation' }, h('h2', null, 'Explore'),
          action('About us', '/about', 'plain'), action('Spine health', '/about#awareness', 'plain'),
          action('Testimonials', '/#testimonials', 'plain'), action('Contact', '/contact', 'plain'))),
      h('div', { className: 'signature' },
        h('p', null, 'We believe in', h('br'), h('strong', null, 'wellness from the', h('br'), 'spine up.')),
        h('svg', { viewBox: '0 0 100 100', 'aria-hidden': true },
          h('path', { fill: 'currentColor', d: 'M92 25 51 2 9 26v48l42 24 41-24-20-12-21 12-21-12V38l21-12 21 11Z' }),
          h('path', { fill: '#e8ad66', d: 'M30 62V38l21-12 21 11Z' }))),
      h('div', { className: 'fineprint' }, h('span', null, '© ', brand, ' · Since ', established),
        h('span', null, 'Centre and lifestyle images are illustrative.'),
        h('a', { href: '#top' }, 'Back to top ↑'))));
  }

  function Icon({ kind }) {
    return h('span', { className: `icon icon--${kind}`, 'aria-hidden': 'true' });
  }

  function Photo({ photo, label = photo.alt }) {
    return h('div', { className: `photo photo--${photo.kind}` }, photo.src
      ? h('img', { src: photo.src, alt: label, loading: 'lazy', decoding: 'async', 'data-media': '' })
      : h('div', { className: 'photo-placeholder', role: 'img', 'aria-label': `${label} photo placeholder` },
        h('div', { className: 'photo-art', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')),
        h('span', { className: 'photo-note' }, photo.placeholder ?? 'Product photo placeholder')));
  }

  function Intro({ label, title, accent, text, photo, children }) {
    return h('section', { className: `page-intro${photo ? ' page-intro--photo' : ''}` },
      h('div', { className: 'shell intro-inner' }, h('div', { className: 'hero-copy' },
        kicker(label), h('h1', null, title, ' ', h('em', null, accent)), h('p', { className: 'lead' }, text), children),
        photo && h(Photo, { photo })));
  }

  function SectionHeading({ label, title }) {
    return h('div', { className: 'section-heading' }, kicker(label), h('h2', null, title));
  }

  function ProductGrid({ full = false }) {
    return h('div', { className: 'product-grid premium-products' }, products.map((product) => {
      const info = catalog[product.id];
      const Heading = full ? 'h2' : 'h3';
      return h('article', { className: 'product-card', id: full ? product.id : undefined, key: product.id, 'data-reveal': '' },
        h(Gallery, { label: product.name, images: product.src ? [[product.src, product.name], ...info.images] : info.images,
          className: 'product-gallery' }),
        h('div', { className: 'product-copy' },
          h('p', { className: 'product-type' }, product.category),
          h(Heading, null, product.name),
          h('p', { className: 'product-summary' }, info.summary),
          full
            ? h('details', { className: 'product-details' },
              h('summary', null, 'View Details'),
              h('ul', null, info.features.map((feature) => h('li', { key: feature }, feature))),
              action('Manufacturer Details', info.source, 'text-link'),
              action('Ask About this Product', `mailto:${email}?subject=${encodeURIComponent(`Enquiry about ${product.name}`)}`, 'text-link'))
            : action('View Details', `/products#${product.id}`, 'card-link')));
    }));
  }

  function Banner({ title, text, label = 'Contact the Centre', href = '/contact', call = false }) {
    return h('section', { className: 'banner shell' },
      h('div', { className: 'banner-inner' }, h('div', { className: 'banner-copy' },
        h('span', { className: 'banner-icon' }, h(Icon, { kind: 'calendar' })),
        h('div', null, h('h2', null, title), h('p', null, text))),
      h('div', { className: 'banner-actions' },
        action(label, href, 'button button-light'),
        call && action('Call the Centre', phones[0].href, 'button button-outline-light'))));
  }

  function LineIcon({ kind }) {
    const paths = {
      spine: 'M14 2c-8 8 4 13-1 20M9 2c-7 9 5 14-1 20M6 5l9 1M5 9l10-1M7 13l10-2M9 17l9-2M8 20l9-1',
      lotus: 'M12 20Q4 12 12 2Q20 12 12 20ZM12 20Q2 20 1 9Q6 9 8 12M12 20Q22 20 23 9Q18 9 16 12M5 9V6L9 8M19 9V6L15 8',
      circle: 'M2 11A10 10 0 0 1 21 8m1 5A10 10 0 0 1 3 16m-1 4 1-4 4 1M17 7l4 1 1-4',
      heart: 'M12 21C-9 7 7-2 12 7c5-9 21 0 0 14Z',
      vision: 'M16 3a10 10 0 1 0 5 5M13 6a6 6 0 1 0 5 5M12 12l7-7m-2 2V4l3-3v3h3l-3 3Z',
      mission: 'M1 21l7-10 3 4 4-8 8 14ZM15 7V1h7l-2 2 2 2h-7M6 14l3 2 2-1 3 2 4-4',
    };
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
      strokeLinejoin: 'round', strokeLinecap: 'round', 'aria-hidden': true }, h('path', { d: paths[kind] }));
  }

  function Range() {
    const cards = [
      ['v6-master', 'V6 Master', 'Thermal massage with adjustable speed.', ['/images/v6.webp']],
      ['v4-master', 'V4 Master', 'Choose from nine massage intensity levels.', ['/images/v4.webp']],
      ['ceramix-s1-mat', 'Ceramix S1 & Accessories', 'Portable warmth for everyday comfort.', ['/images/mat.webp', '/images/cushion.webp']],
    ];
    return h('section', { className: 'shell range' }, kicker('Our products'), h('h2', null, 'Explore the Ceragem Range'),
      h('div', { className: 'range-grid' }, cards.map(([id, title, description, images]) =>
        h('a', { key: id, href: '/products#' + id },
          h('div', { className: 'range-art' }, images.map(file =>
            h('img', { key: file, src: file, alt: '' }))),
          h('h3', null, title), h('p', null, description), arrow('→')))));
  }

  function Home() {
    const book = style => h('a', { className: 'button ' + style, href: '/visit#book' },
      h(Icon, { kind: 'calendar' }), 'Book a Visit');
    const benefits = [['spine', 'Spine', 'Health'], ['lotus', 'Relaxation &', 'Stress Relief'],
      ['circle', 'Thermal', 'Massage'], ['heart', 'Everyday', 'Wellness']];
    return h('div', { className: 'landing' },
      h('section', { className: 'panorama' },
        h('div', { className: 'shell' }, kicker(brand),
          h('h1', null, 'Your Partner for', h('em', null, 'Spine Health &', h('br'), 'Holistic Wellness')),
          h('p', null, 'Explore Ceragem thermal massage and find a routine that fits your everyday life.'),
          h('div', { className: 'actions' },
            h('a', { href: '/products', className: 'button' }, 'Explore Products', arrow('→')), book('button-outline')))),
      h('div', { className: 'benefits shell' }, benefits.map(([kind, first, second]) =>
        h('div', { key: kind }, h(LineIcon, { kind }), h('span', null, first, h('br'), second)))),
      h('section', { className: 'legacy shell' },
        h('div', { className: 'storefront', role: 'img', 'aria-label': 'Illustration of an Ambattur Ceragem storefront' }),
        h('div', null, kicker('Our legacy'), h('h2', null, 'A Trusted Wellness Centre', h('em', null, `Since ${established}`)),
          h('p', null, 'Our team in Ambattur has helped visitors learn about spine health and explore Ceragem products with personal guidance.'),
          action('Know Our Journey', '/about#our-story', 'text-link')),
        h('div', { className: 'purpose' },
          h('div', null, h(LineIcon, { kind: 'vision' }), h('h3', null, 'Our Vision'), h('p', null, 'A community where spine care is part of everyday life.')),
          h('div', null, h(LineIcon, { kind: 'mission' }), h('h3', null, 'Our Mission'), h('p', null, 'To guide each visitor through the Ceragem range with care.')))),
      h(Range),
      h('section', { className: 'experience-band', id: 'centre' }, h('div', { className: 'shell' },
        kicker('The Ceragem experience'), h('h2', null, 'Relax · Recover · Rejuvenate'),
        h('p', null, 'A welcoming space to try thermal massage and talk with our team.'),
        action('Plan Your Visit', '/visit'))),
      h(Reviews), h(FAQ),
      h('section', { className: 'shell invitation', id: 'book' },
        h('div', null, h('h2', null, 'Visit Ambattur Ceragem Today'), h('p', null, 'Call our team to arrange a visit or ask for directions.')),
        h('div', { className: 'actions' }, book('button-light'), action('Call the Centre', phones[0].href, 'button button-outline-light'))));
  }

  function About() {
    return h('div', null,
      h(Intro, { label: 'About us', title: 'Therapeutic Wellness', accent: `Since ${established}`,
        text: `${brand} is a therapeutic wellness centre in ${location}.`, photo: { ...photos.interior, src: '/images/wellness-studio.jpg', alt: 'Illustrative wellness room' } },
        h('div', { className: 'actions' }, action('Our Story', '#our-story'))),
      h('section', { className: 'shell section founder-story founder-story--about split', id: 'our-story',
        'aria-labelledby': 'founder-story-title' },
        h('div', { className: 'founder-portrait' }, photos.founder.src
          ? h('img', { src: photos.founder.src, alt: photos.founder.alt, loading: 'lazy' })
          : h('div', { className: 'portrait-placeholder' },
            h('svg', { viewBox: '0 0 100 100', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true },
              h('circle', { cx: 50, cy: 50, r: 48 }),
              h('circle', { cx: 50, cy: 37, r: 17 }),
              h('path', { d: 'M17 84C22 48 78 48 83 84' })),
            h('span', null, 'Founder portrait'))),
        h('div', { className: 'founder-story-copy' },
          kicker('Our beginnings'),
          h('h2', { id: 'founder-story-title' }, 'The Founder’s Story'),
          h('p', { className: 'founder-story-lead' }, 'Ambattur Ceragem began with a daughter looking for help for her mother.'),
          h('p', null, founder, ' accompanied her mother, who was experiencing back pain, to a centre in Chennai. The visit inspired her to create a place where others could ask questions and learn more about spine health and everyday well-being.'),
          h('p', null, 'In ', established, ', she founded ', name, ' in Ambattur. Today, the centre welcomes visitors who want to learn about the Ceragem range and speak with the team.'),
          h('div', { className: 'founder-name' }, h('strong', null, founder), h('span', null, 'Founder')),
          h(Timeline))),

      h('section', { className: 'shell centre-facts', 'aria-label': 'About the centre' },
        h('article', null, h(Icon, { kind: 'calendar' }), h('h3', null, 'Established'), h('p', null, established)),
        h('article', null, h(Icon, { kind: 'pin' }), h('h3', null, 'Location'), h('p', null, location)),
        h('article', null, h(Icon, { kind: 'catalogue' }), h('h3', null, 'Product Range'),
          h('p', null, h('a', { href: '/products' }, 'Ceragem products')))),
      h(Awareness), h(Banner, { title: 'Come and Meet Us', text: 'Call the centre for directions before you travel.', label: 'Plan Your Visit', href: '/visit' }));
  }

  function Products() {
    return h('div', null,
      h(Intro, { label: 'Products', title: 'Discover the', accent: 'Ceragem range.',
        text: 'Explore the four models and accessories. Contact the centre for product information and current availability.' }),
      h('section', { className: 'section shell', 'aria-label': 'Ceragem products' }, h(ProductGrid, { full: true })), h(Compare),
      h(Banner, { title: 'Have a product question?', text: 'Speak with the centre about the model or accessory you’re interested in.' }));
  }

  function Visit() {
    const steps = [
      ['Call before travelling', 'Confirm when you can visit and ask for directions to the centre.'],
      ['Mention the product you’re interested in', 'If you have a model in mind, ask about current availability.'],
      ['Bring your questions', 'Ask the team about the products when you visit.'],
    ];
    return h('div', null,
      h(Intro, { label: 'Your visit', title: 'Plan your', accent: 'visit.',
        text: `Visit ${brand} in ${location}. A quick call can help you confirm directions and make the most of your visit.` }),
      h('section', { className: 'section shell split visit-split' },
        h('div', null, h('h2', null, 'Before you visit'), h('ol', { className: 'steps' },
          steps.map(([title, text]) => h('li', { key: title }, h('h3', null, title), h('p', null, text))))),
        h('aside', { className: 'location-card' }, kicker('Location'), h('h2', null, location),
          h('p', null, name), h('div', { className: 'visit-phones' }, phoneLinks()),
          action('More contact details', '/contact', 'text-link'))), h(Experience), h(VisitCard));
  }

  function Contact() {
    return h('div', null,
      h(Intro, { label: 'Contact', title: 'Get in', accent: 'touch.',
        text: 'Call or email the centre for directions, visit enquiries, or information about the Ceragem range.' }),
      h('section', { className: 'section shell contact-grid', 'aria-label': 'Contact details' },
        h('article', null, h('h2', null, 'Call us'), h('div', { className: 'contact-links' }, phoneLinks())),
        h('article', null, h('h2', null, 'Email us'), h('div', { className: 'contact-links' }, mail())),
        h('article', null, h('h2', null, 'Find us'), h('p', null, name), h('p', null, location),
          action('Call for directions', phones[0].href, 'text-link'))), h(VisitGlobe));
  }

  function Missing() {
    return h('section', { className: 'shell section' }, h('h1', null, 'Page not found'), action('Back to home', '/'));
  }

  const content = { home: Home, about: About, products: Products, visit: Visit, contact: Contact, missing: Missing };
  return function Site({ page }) {
    return h('div', { className: 'site', id: 'top' },
      h('a', { className: 'skip-link', href: '#main' }, 'Skip to content'),
      h(Header, { page }),
      h('main', { id: 'main', tabIndex: -1 }, h(content[page.id])),
      h(Footer));
  };
}
