'use strict';
const welcome = document.querySelector('#welcome');
const garden = document.querySelector('#garden');
const motion = document.querySelector('#motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const song = document.querySelector('#background-song');
song.volume = 0.45;
let retrySong = false;

// Every welcome bloom has an exactly mirrored partner.
const positions = [
  [10, 13, false, -25], [90, 13, false, 25],
  [5, 43, false, 20], [95, 43, false, -20],
  [13, 76, false, -15], [87, 76, false, 15],
  [29, 94, false, 10], [71, 94, false, -10],
  [31, 6, true, -30], [69, 6, true, 30],
  [5, 96, true, 25], [95, 96, true, -25],
  [24, 40, true, 0], [76, 40, true, 0],
];
const flowerField = document.querySelector('.welcome-flowers');
positions.forEach(([x, y, small, turn], index) => {
  const bloom = document.createElement('div');
  bloom.className = `welcome-bloom${small ? ' small' : ''}`;
  bloom.style.cssText = `left:${x}%;top:${y}%;--turn:${turn}deg`;
  const img = document.createElement('img');
  img.src = `peony-${Math.floor(index / 2) % 3 + 1}.webp`;
  img.alt = '';
  img.width = img.height = 800;
  bloom.append(img);
  flowerField.append(bloom);
});

document.querySelector('#open-garden').addEventListener('click', () => {
  song.play().then(() => { retrySong = false; }).catch(() => { retrySong = true; });
  welcome.hidden = true;
  garden.hidden = false;
  document.body.classList.add('open');
  document.querySelector('meta[name="theme-color"]').content = '#22131c';
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('#garden-title').focus({ preventScroll: true });
});
document.querySelector('#back-to-welcome').addEventListener('click', event => {
  event.preventDefault();
  song.pause();
  retrySong = false;
  garden.hidden = true;
  welcome.hidden = false;
  document.body.classList.remove('open');
  document.querySelector('meta[name="theme-color"]').content = '#f8f1e8';
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('#open-garden').focus({ preventScroll: true });
});

function updateMotion() {
  const paused = document.body.classList.contains('paused');
  motion.setAttribute('aria-pressed', String(paused));
  motion.innerHTML = `<span aria-hidden="true">${paused ? '▷' : 'Ⅱ'}</span> ${paused ? 'Resume' : 'Pause'} flowers`;
  // The operating-system motion preference always takes priority over animation.
  motion.hidden = reducedMotion.matches;
}
motion.addEventListener('click', () => {
  document.body.classList.toggle('paused');
  updateMotion();
});
reducedMotion.addEventListener('change', updateMotion);
updateMotion();
document.addEventListener('pointerdown', () => {
  if (retrySong && !garden.hidden) {
    song.play().then(() => { retrySong = false; }).catch(() => {});
  }
});
