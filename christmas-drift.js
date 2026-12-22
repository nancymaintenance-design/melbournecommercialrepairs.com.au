/* A decorative layer for the bilingual homepage. */
(() => {
  const startsAt = Date.parse('2026-12-20T00:00:00+11:00');
  const endsAt = Date.parse('2027-01-04T00:00:00+11:00');
  const now = Date.now();

  if (now < startsAt || now >= endsAt) return;

  const layer = document.createElement('div');
  layer.className = 'christmas-drift';
  layer.setAttribute('aria-hidden', 'true');

  const snow = '❄\uFE0E';
  const particles = [
    [snow, 4, 15, 29, -7, 30],
    ['🎁', 2.5, 24, 34, -19, -18],
    ['✦', 23, 9, 24, -4, 21],
    [snow, 34, 11, 26, -23, -18],
    ['🦌', 69, 24, 39, -9, 24],
    [snow, 80, 14, 30, -20, -22],
    ['🎄', 89, 25, 36, -26, -22],
    ['✦', 96, 11, 33, -16, -19],
    ['🎄', 7, 21, 40, -6, 24],
    [snow, 18, 11, 32, -28, 16],
    ['✦', 46, 8, 25, -22, -15],
    ['🎁', 73, 21, 41, -32, 25],
    [snow, 93, 12, 27, -14, -27],
  ];

  for (const [symbol, x, size, duration, delay, drift] of particles) {
    const particle = document.createElement('span');
    particle.className = 'christmas-drift__particle';
    if (symbol === snow || symbol === '✦') particle.classList.add('christmas-drift__particle--spark');
    particle.style.setProperty('--drift-x', x + '%');
    particle.style.setProperty('--drift-size', size + 'px');
    particle.style.setProperty('--drift-duration', duration + 's');
    particle.style.setProperty('--drift-delay', delay + 's');
    particle.style.setProperty('--drift-distance', drift + 'px');
    particle.textContent = symbol;
    layer.append(particle);
  }

  document.body.append(layer);
  window.setTimeout(() => layer.remove(), endsAt - now);
})();
