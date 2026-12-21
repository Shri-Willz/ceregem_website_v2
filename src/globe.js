import { landRows } from './land.js';

const radians = Math.PI / 180;
const tilt = 16 * radians;
const finalLongitude = 87; // Ambattur (80.154 E, 13.115 N) projects to (212, 200).

export function animateGlobe(globe, motion, signal) {
  const ctx = globe.querySelector('canvas').getContext('2d');
  if (!ctx) return;
  ctx.scale(2, 2);
  const ink = ctx.createRadialGradient(175, 100, 0, 230, 192, 160);
  ink.addColorStop(0, '#bc6351');
  ink.addColorStop(1, '#791624');
  ctx.fillStyle = ink;

  // Rotate geographic coordinates around Earth's axis, hiding the far hemisphere.
  const rows = landRows.map((cuts, index) => {
    const latitude = (index - 89) * radians;
    const radius = Math.cos(latitude);
    const longitudes = [];
    for (let i = 0; i < cuts.length; i += 2) {
      for (let lon = cuts[i]; lon < cuts[i + 1]; lon += 1 / radius) {
        longitudes.push(lon * radians);
      }
    }
    return { radius, height: Math.sin(latitude), longitudes };
  });

  function draw(center) {
    ctx.clearRect(0, 0, 490, 390);
    ctx.beginPath();
    for (const { radius, height, longitudes } of rows) {
      for (const longitude of longitudes) {
        const angle = longitude - center * radians;
        const depth = radius * Math.cos(angle);
        if (depth * Math.cos(tilt) + height * Math.sin(tilt) <= 0) continue;
        const x = 230 + 159 * radius * Math.sin(angle);
        const y = 192 - 159 * (height * Math.cos(tilt) - depth * Math.sin(tilt));
        ctx.moveTo(x + 1, y);
        ctx.arc(x, y, 1, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }

  let frame;
  let observer;
  function finish() {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    draw(finalLongitude);
    globe.classList.remove('spinning');
    globe.classList.add('arrived');
  }
  if (motion.matches || !('IntersectionObserver' in window)) return finish();

  globe.classList.add('spinning');
  draw(finalLongitude - 205);
  observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.3) return;
    observer.disconnect();
    const start = performance.now();
    function spin(now) {
      const progress = Math.min(1, (now - start) / 2600);
      if (progress >= 1) return finish();
      draw(finalLongitude - 205 * (1 - progress) ** 2);
      frame = requestAnimationFrame(spin);
    }
    frame = requestAnimationFrame(spin);
  }, { threshold: 0.3 });
  observer.observe(globe);
  motion.addEventListener('change', finish, { signal });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  }, { once: true });
}
