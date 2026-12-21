import { animateGlobe } from './globe.js';

export function enhanceSite() {
  const cleanup = new AbortController();
  const { signal } = cleanup;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const carousel = document.querySelector('.testimonials');
  if (carousel) setupReviews(carousel, reduceMotion, signal);
  const copyEmail = document.querySelector('[data-copy-email]');
  copyEmail?.addEventListener('click', async () => {
    const panel = copyEmail.closest('.email-panel');
    const address = panel.querySelector('.email-address');
    const status = panel.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = 'Email address copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Address selected. Use your device’s Copy command.';
    }
  }, { signal });
  const header = document.querySelector('header');
  const highlightProduct = () => {
    const section = document.getElementById(window.location.hash.slice(1));
    const details = section?.querySelector('.product-details');
    if (details) details.open = true;
  };
  highlightProduct();
  window.addEventListener('hashchange', highlightProduct, { signal });
  const visualState = () => {
    header?.classList.toggle('is-scrolled', scrollY > 12);
  };
  window.addEventListener('scroll', visualState, { passive: true, signal });
  visualState();

  let observer;
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add('reveal-in');
          observer.unobserve(target);
        }
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section));
  }

  for (const image of document.querySelectorAll('img[data-media]')) {
    const mark = () => image.classList.toggle('media-unavailable', !image.naturalWidth);
    image.addEventListener('error', mark, { signal });
    image.addEventListener('load', mark, { signal });
    if (image.complete) mark();
  }

  const globe = document.querySelector('.globe-link');
  if (globe) animateGlobe(globe, reduceMotion, signal);

  const dialog = document.createElement('dialog');
  dialog.className = 'image-dialog';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML = '<button type="button" data-close aria-label="Close image viewer">×</button><figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><div class="image-controls"><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const controls = dialog.querySelector('.image-controls');
  let photos = [];
  let active = 0;
  let opener;

  function showPhoto(index) {
    active = (index + photos.length) % photos.length;
    image.classList.remove('media-unavailable');
    image.src = photos[active].href;
    image.alt = photos[active].dataset.photo;
    caption.textContent = `${image.alt} · ${active + 1} of ${photos.length}`;
  }

  image.addEventListener('error', () => {
    image.classList.add('media-unavailable');
    caption.textContent = `${image.alt} · Image unavailable`;
  }, { signal });
  dialog.addEventListener('close', () => opener?.focus(), { signal });
  dialog.addEventListener('keydown', (event) => {
    if (photos.length < 2) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }, { signal });
  document.addEventListener('click', (event) => {
    const target = event.target;
    target.closest?.('.mobile-menu a')?.closest('details')?.removeAttribute('open');
    if (!(target instanceof Element)) return;
    const photo = target.closest('[data-photo]');
    if (photo && typeof dialog.showModal === 'function' && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      opener = photo;
      photos = Array.from(photo.closest('[data-gallery]').querySelectorAll('[data-photo]'));
      controls.hidden = photos.length < 2;
      showPhoto(photos.indexOf(photo));
      dialog.showModal();
      return;
    }
    if (target === dialog || target.closest('[data-close]')) dialog.close();
    const step = target.closest('[data-step]');
    if (step) showPhoto(active + Number(step.dataset.step));
  }, { signal });

  return () => {
    cleanup.abort();
    observer?.disconnect();
    dialog.remove();
  };
}

function setupReviews(section, reduceMotion, signal) {
  const track = section.querySelector('.reviews-track');
  if (!track || track.children.length < 2) return;
  let hovering = false;
  let touching = false;
  let timer;

  function advance() {
    const count = track.children.length;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    const next = (current + 1) % count;
    track.scrollTo({ left: next * track.clientWidth, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
  }

  function schedule() {
    clearTimeout(timer);
    if (!reduceMotion.matches && !document.hidden && !hovering && !touching && document.activeElement !== track) {
      timer = setTimeout(advance, 5000);
    }
  }

  track.addEventListener('pointerenter', event => {
    hovering = event.pointerType === 'mouse';
    schedule();
  }, { signal });
  track.addEventListener('pointerleave', () => { hovering = false; schedule(); }, { signal });
  track.addEventListener('touchstart', () => { touching = true; schedule(); }, { signal, passive: true });
  for (const event of ['touchend', 'touchcancel', 'blur']) {
    track.addEventListener(event, () => { touching = false; schedule(); }, { signal });
  }
  track.addEventListener('focus', schedule, { signal });
  track.addEventListener('scroll', schedule, { signal });
  document.addEventListener('visibilitychange', schedule, { signal });
  reduceMotion.addEventListener('change', schedule, { signal });
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
  schedule();
}
