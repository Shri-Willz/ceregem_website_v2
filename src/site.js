import { catalog, premiumComponents } from './premium.js';
import { business, pages, photos, products } from './content.js';

export function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pages.find((page) => page.path === path) ?? { path, label: 'Page not found', id: 'missing' };
}

export function createSite(h) {
  const { brand, name, founder, established, location, email, phones } = business;
  const arrow = (symbol = '↗') => h('span', { 'aria-hidden': 'true', className: 'arrow' }, symbol);
  const kicker = (label) => h('p', { className: 'kicker' }, label);
  const action = (label, href, style = 'button') => h('a', { className: style, href }, label, arrow());
  const mail = () => h('a', { href: `mailto:${email}` }, email);
  const phoneLinks = () => phones.map(({ label, href }) => h('a', { key: href, href }, label));

  const { Gallery, HeroArt, Trust, Timeline, Compare, Experience, Awareness, Reviews, FAQ, VisitCard, Utilities } =
    premiumComponents(h, { action, kicker, phoneLinks });

  function Brand() {
    return h('a', { className: 'brand', href: '/', 'aria-label': `${brand} home` },
      h('img', { src: '/images/ambattur-ceragem-logo.jpg', alt: brand, width: '1536', height: '768' }),
      h('span', null, name));
  }

  function Links({ page }) {
    return pages.map(({ path, label }) => h('a', {
      key: path, href: path, 'aria-current': page.path === path ? 'page' : undefined,
    }, label));
  }

  function Header({ page }) {
    return h('header', null,
      h('div', { className: 'topbar' }, h('div', { className: 'shell topbar-inner' },
        h('span', { className: 'top-location' }, h(Icon, { kind: 'pin' }), location),
        h('div', { className: 'phone-links', 'aria-label': 'Centre phone numbers' }, phoneLinks()))),
      h('div', { className: 'nav-bg' }, h('div', { className: 'shell navbar' },
        h(Brand),
        h('nav', { className: 'desktop-nav', 'aria-label': 'Main navigation' }, h(Links, { page })),
        h('a', { className: 'button nav-visit', href: '/visit#book' }, h(Icon, { kind: 'calendar' }), 'Book a Visit'),
        h('details', { className: 'mobile-menu' },
          h('summary', null, h('span', { className: 'menu-icon', 'aria-hidden': 'true' }), h('span', { className: 'sr-only' }, 'Menu')),
          h('nav', { 'aria-label': 'Mobile navigation' }, h(Links, { page }))))));
  }

  function FooterLogoColour() {
    return h('svg', { className: 'brand-filter', width: '0', height: '0', 'aria-hidden': 'true' },
      h('filter', { id: 'footer-logo-colour', x: '0%', y: '0%', width: '100%', height: '100%', colorInterpolationFilters: 'sRGB' },
        h('feColorMatrix', {
          in: 'SourceGraphic', type: 'matrix', result: 'light-lettering',
          values: '0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .89  -1.55 0 0 0 1.32',
        }),
        h('feColorMatrix', {
          in: 'SourceGraphic', type: 'matrix', result: 'warm-brand-colours',
          values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  3.8 0 -3.8 0 -.16',
        }),
        h('feMerge', { result: 'recolored-logo' },
          h('feMergeNode', { in: 'light-lettering' }),
          h('feMergeNode', { in: 'warm-brand-colours' })),
        h('feComposite', { in: 'recolored-logo', in2: 'SourceAlpha', operator: 'in' })));
  }

  function SocialIcon({ platform }) {
    const shape = {
      Instagram: [
        h('rect', { key: 'frame', x: 3, y: 3, width: 18, height: 18, rx: 5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }),
        h('circle', { key: 'lens', cx: 12, cy: 12, r: 4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }),
        h('circle', { key: 'flash', cx: 17.5, cy: 6.7, r: 1.15 }),
      ],
      Facebook: h('path', { d: 'M14.3 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7H18V2.5c-.4-.1-1.4-.2-2.7-.2-2.7 0-4.6 1.7-4.6 4.7v2.5H7.6V13h3.1v9z' }),
      YouTube: [
        h('rect', { key: 'frame', x: 2.5, y: 5.5, width: 19, height: 13, rx: 4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }),
        h('path', { key: 'play', d: 'm10 9 5 3-5 3z' }),
      ],
    };
    return h('svg', { width: 19, height: 19, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true', focusable: 'false' }, shape[platform]);
  }

  function FooterSocials() {
    const platforms = ['Instagram', 'Facebook', 'YouTube'];
    const configured = new Map((business.socialLinks ?? []).map((profile) => [profile.label.toLowerCase(), profile]));
    return h('div', { className: 'footer-social' },
      h('h2', null, 'Social Media'),
      h('ul', { className: 'social-icons' }, platforms.map((platform) => {
        const profile = configured.get(platform.toLowerCase());
        const icon = h(SocialIcon, { platform });
        return h('li', { key: platform }, profile?.href
          ? h('a', { href: profile.href, 'aria-label': platform }, icon)
          : h('span', { role: 'img', 'aria-label': platform }, icon));
      })),
      (business.socialLinks ?? []).filter(({ label, href }) => href &&
        !platforms.some((platform) => platform.toLowerCase() === label.toLowerCase()))
        .map(({ label, href }) => h('a', { key: href, href }, label)));
  }

  function Footer({ page }) {
    return h('footer', { className: 'footer' }, h(FooterLogoColour), h('div', { className: 'shell' },
      h('div', { className: 'footer-grid' },
        h('div', null, h(Brand), h('p', null, 'A therapeutic wellness centre in ', location, '.'), h(FooterSocials)),
        h('nav', { 'aria-label': 'Footer navigation' }, h('h2', null, 'Quick Links'), h(Links, { page })),
        h('nav', { 'aria-label': 'Product links' }, h('h2', null, 'Our Products'),
          products.map(({ id, name: productName }) => h('a', { key: id, href: `/products#${id}` }, productName))),
        h('div', { className: 'footer-contact' }, h('h2', null, 'Get in Touch'), phoneLinks(), mail(), h('p', null, location))),
      h('div', { className: 'footer-end' }, h('span', null, '© ', brand), h('span', null, 'Established in ', established))));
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

  function Home() {
    return h('div', null,
      h('section', { className: 'home-hero premium-hero' }, h('div', { className: 'shell hero-grid' },
        h('div', { className: 'hero-copy' }, kicker(`${brand} · ${location}`),
          h('h1', null, 'Your Centre for ', h('em', null, 'Therapeutic Wellness')),
          h('p', { className: 'lead' }, 'Explore the Ceragem range and get to know our centre in Ambattur, Chennai.'),
          h('div', { className: 'actions' }, action('Explore Products', '/products'), action('Book a Visit', '/visit#book', 'button button-outline'))),
        h('div', { className: 'hero-media' }, h(HeroArt), h('p', { className: 'hero-badge' }, h('span', null, 'Established in'), h('strong', null, established))))),
      h(Trust),
      h('section', { className: 'shell section founder-story split', 'data-reveal': '' },
        h(Photo, { photo: photos.founder }),
        h('div', { className: 'story-copy' }, kicker('Our story'),
          h('h2', null, 'A Wellness Centre ', h('em', null, 'Since 2007')),
          h('p', null, founder, ' founded ', name, ' in ', established, '. You’ll find us in ', location, '.'),
          h(Timeline), action('Get to Know Our Centre', '/about', 'text-link'))),
      h('section', { className: 'shell section product-section' },
        h(SectionHeading, { label: 'Our products', title: 'Explore the Ceragem Range' }), h(ProductGrid)),
      h(Compare),
      h(Experience),
      h(Awareness),
      h(Reviews),
      h(FAQ),
      h(VisitCard));
  }

  function About() {
    return h('div', null,
      h(Intro, { label: 'About us', title: 'Therapeutic Wellness', accent: 'Since 2007',
        text: `${brand} is a therapeutic wellness centre in ${location}.`, photo: photos.interior },
        h('div', { className: 'actions' }, action('Our Story', '#our-story'))),
      h('section', { className: 'shell section founder-story founder-story--about split', id: 'our-story',
        'aria-labelledby': 'founder-story-title' },
        h(Photo, { photo: photos.founder }),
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
          action('Browse Ceragem Products', '/products', 'text-link'))),
      h(Banner, { title: 'Come and Meet Us', text: 'Call the centre for directions before you travel.', label: 'Plan Your Visit', href: '/visit' }));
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
          action('More contact details', '/contact', 'text-link'))), h(VisitCard));
  }

  function Contact() {
    return h('div', null,
      h(Intro, { label: 'Contact', title: 'Get in', accent: 'touch.',
        text: 'Call or email the centre for directions, visit enquiries, or information about the Ceragem range.' }),
      h('section', { className: 'section shell contact-grid', 'aria-label': 'Contact details' },
        h('article', null, h('h2', null, 'Call us'), h('div', { className: 'contact-links' }, phoneLinks())),
        h('article', null, h('h2', null, 'Email us'), h('div', { className: 'contact-links' }, mail())),
        h('article', null, h('h2', null, 'Find us'), h('p', null, name), h('p', null, location),
          action('Call for directions', phones[0].href, 'text-link'))), h(VisitCard));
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
      h(Footer, { page }), h(Utilities));
  };
}
