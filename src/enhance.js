export function enhanceSite() {
  const cleanup = new AbortController();
  const { signal } = cleanup;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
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
    document.documentElement.classList.toggle('show-top', scrollY > 360);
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

  for (const map of document.querySelectorAll('[data-map]')) {
    const disclosure = map.closest('details');
    disclosure.addEventListener('toggle', () => {
      if (!disclosure.open || map.firstChild) return;
      const frame = document.createElement('iframe');
      frame.title = 'Google Maps, Ambattur area';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.src = map.dataset.map;
      map.append(frame);
    }, { signal });
  }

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
    const review = target.closest('[data-review]');
    if (review) {
      const track = review.closest('.testimonials').querySelector('.reviews-track');
      track.scrollBy({ left: Number(review.dataset.review) * track.clientWidth, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }, { signal });

  return () => {
    cleanup.abort();
    observer?.disconnect();
    dialog.remove();
  };
}
