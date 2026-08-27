const rakhiConfig = {
  message: 'Through every laugh, every argument, every little fight and every unforgettable moment, some bonds only become stronger with time.\n\nRakhi is more than a thread.\n\nIt is a reminder of love, protection, memories and a bond that stays close to the heart.',
  letter: 'Some relationships are not measured by how often we say things.\n\nThey are measured by the memories we create, the laughter we share, the fights we forget, and the moments we continue to treasure.\n\nMay this Rakhi always remind us that some bonds are meant to stay forever.\n\nHappy Raksha Bandhan ♥',
  giftMessage: 'May this beautiful bond always remain filled with laughter, memories, happiness and countless moments worth remembering.',
  musicUrl: 'assets/music/rakhi.mp3',
  photos: [
    { image: 'assets/images/memory-01.jpg', caption: 'A beautiful memory' },
    { image: 'assets/images/memory-02.jpg', caption: 'A moment worth remembering' },
    { image: 'assets/images/memory-03.jpg', caption: 'Forever special' },
    { image: 'assets/images/memory-04.jpg', caption: 'Another beautiful memory' },
    { image: 'assets/images/memory-05.jpg', caption: 'Moments that matter' },
    { image: 'assets/images/memory-06.jpg', caption: 'A memory to keep forever' }
  ]
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const music = $('#music');
let musicStarted = false;

function typeText(element, text, speed = 18) {
  element.textContent = '';
  const lines = text.split('\n');
  let index = 0;
  const tick = () => {
    if (index >= lines.length) return;
    const line = lines[index++];
    const span = document.createElement('span');
    element.append(span);
    let character = 0;
    const write = () => {
      span.textContent = line.slice(0, character++);
      if (character <= line.length) setTimeout(write, reduceMotion ? 0 : speed);
      else { element.append(document.createElement('br')); setTimeout(tick, 180); }
    };
    write();
  };
  tick();
}

function renderMemories() {
  const grid = $('#memoryGrid');
  rakhiConfig.photos.forEach((photo, index) => {
    const card = document.createElement('article');
    card.className = 'memory-card reveal';
    card.style.setProperty('--tilt', `${index % 2 ? 2 : -2}deg`);
    const imageBox = document.createElement('div');
    imageBox.className = 'memory-image';
    const image = document.createElement('img');
    image.src = photo.image;
    image.alt = photo.caption;
    image.loading = 'lazy';
    image.addEventListener('load', () => {
      imageBox.classList.add('has-image');
      imageBox.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
    });
    image.addEventListener('error', () => image.removeAttribute('src'));
    imageBox.append(image);
    const caption = document.createElement('p');
    caption.className = 'memory-caption'; caption.textContent = photo.caption;
    card.append(imageBox, caption); grid.append(card);
  });
}

function attachPhotos(files) {
  const cards = $$('.memory-card');
  [...files].slice(0, 6).forEach((file, index) => {
    if (!file.type.startsWith('image/') || !cards[index]) return;
    const image = cards[index].querySelector('img');
    const imageBox = cards[index].querySelector('.memory-image');
    image.src = URL.createObjectURL(file);
    image.alt = `${file.name} memory`;
    imageBox.classList.add('has-image');
  });
  const total = Math.min(files.length, 6);
  $('#uploadStatus').textContent = total ? `${total} photo${total === 1 ? '' : 's'} added to your memories.` : 'Choose image files to add your memories.';
}

function restoreSavedPhotos() {
  let savedPhotos = [];
  try { savedPhotos = JSON.parse(localStorage.getItem('rakhiPhotos') || '[]'); } catch (error) { return; }
  const cards = $$('.memory-card');
  savedPhotos.slice(0, 6).forEach((photo, index) => {
    const image = cards[index]?.querySelector('img');
    const imageBox = cards[index]?.querySelector('.memory-image');
    if (!image || !imageBox) return;
    image.src = photo.data;
    image.alt = photo.name || `Memory ${index + 1}`;
    imageBox.classList.add('has-image');
  });
}

function startMusic() {
  if (musicStarted || !rakhiConfig.musicUrl) return;
  music.src = rakhiConfig.musicUrl;
  musicStarted = true;
  music.play().then(() => updateMusic(true)).catch(() => updateMusic(false));
}
function updateMusic(playing) { $('#musicToggle').classList.toggle('playing', playing); $('#musicToggle').setAttribute('aria-pressed', playing); $('.music-label').textContent = playing ? 'Sound on' : 'Sound off'; }

function createParticles(canvas, count = 55) {
  if (!canvas || reduceMotion) return;
  const context = canvas.getContext('2d'); let particles = [];
  const resize = () => { canvas.width = canvas.clientWidth * devicePixelRatio; canvas.height = canvas.clientHeight * devicePixelRatio; context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); particles = Array.from({ length: count }, () => ({ x: Math.random() * canvas.clientWidth, y: Math.random() * canvas.clientHeight, r: Math.random() * 1.8 + .4, speed: Math.random() * .25 + .05, alpha: Math.random() * .6 + .2 })); };
  const draw = () => { context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight); particles.forEach(p => { p.y -= p.speed; if (p.y < -4) p.y = canvas.clientHeight + 4; context.globalAlpha = p.alpha; context.fillStyle = '#f0d39a'; context.beginPath(); context.arc(p.x, p.y, p.r, 0, Math.PI * 2); context.fill(); }); requestAnimationFrame(draw); };
  resize(); window.addEventListener('resize', resize, { passive: true }); draw();
}
function petals() { const field = $('#petalField'); for (let i = 0; i < 16; i++) { const petal = document.createElement('i'); petal.className = 'petal'; petal.style.left = `${15 + Math.random() * 70}%`; petal.style.top = `${Math.random() * 20}%`; petal.style.animationDelay = `${Math.random() * .8}s`; petal.style.animationDuration = `${2 + Math.random() * 1.5}s`; field.append(petal); setTimeout(() => petal.remove(), 4500); } }
function resetExperience() { $$('.tied,.lit,.opening,.open,.opened,.visible').forEach(el => el.classList.remove('tied','lit','opening','open','opened','visible')); $('#giftReveal').classList.remove('visible'); $('#ceremonyMessage').classList.remove('visible'); $('#tieRakhi').textContent = 'Tie the Rakhi ✦'; $('#lightDiya').innerHTML = 'Light the Diya <span>✦</span>'; $('#openGift').style.display = ''; $('#openGift').textContent = 'Open the Gift ↗'; $('#lightDiya').disabled = false; $('#tieRakhi').disabled = false; $('#openGift').disabled = false; $('#openLetter').disabled = false; $('#letterText').textContent = ''; $('.diya-section').classList.remove('warm'); window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }

renderMemories();
restoreSavedPhotos();
$('#typedMessage').dataset.message = rakhiConfig.message;
$('#letterText').dataset.message = rakhiConfig.letter;
$('#openGift').parentElement.querySelector('.gift-reveal > p:not(.eyebrow)').textContent = rakhiConfig.giftMessage;
createParticles($('#particleCanvas')); createParticles($('#finalCanvas'), 80);

window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), reduceMotion ? 0 : 1200));
window.addEventListener('scroll', () => { const scroll = window.scrollY / (document.documentElement.scrollHeight - innerHeight) * 100; $('#progress').style.width = `${scroll}%`; $('#siteHeader').classList.toggle('scrolled', window.scrollY > 40); }, { passive: true });
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); if (entry.target.id === 'typedMessage') typeText(entry.target, rakhiConfig.message); } }), { threshold: .14 });
$$('.reveal, #typedMessage').forEach(el => observer.observe(el));
$$('[data-scroll]').forEach(button => button.addEventListener('click', () => { startMusic(); $(button.dataset.scroll).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }));
$$('nav a').forEach(link => link.addEventListener('click', () => $('.site-header').classList.remove('menu-open')));
$('#menuToggle').addEventListener('click', () => { const header = $('.site-header'); const open = header.classList.toggle('menu-open'); $('#menuToggle').setAttribute('aria-expanded', open); });
$('#musicToggle').addEventListener('click', () => { if (!musicStarted) startMusic(); else if (music.paused) music.play().then(() => updateMusic(true)).catch(() => {}); else { music.pause(); updateMusic(false); } });
$('#tieRakhi').addEventListener('click', (event) => { startMusic(); const button = event.currentTarget; button.disabled = true; $('#ceremonyRakhi').classList.add('tied'); petals(); setTimeout(() => $('#ceremonyMessage').classList.add('visible'), 700); setTimeout(() => { button.textContent = 'Continue the surprise →'; button.disabled = false; button.onclick = () => $('#gift').scrollIntoView({ behavior: 'smooth' }); }, 1500); });
$('#lightDiya').addEventListener('click', (event) => { startMusic(); event.currentTarget.disabled = true; $('#diya').classList.add('lit'); $('.diya-section').classList.add('warm'); event.currentTarget.innerHTML = 'The bond is glowing <span>✦</span>'; });
$('#openGift').addEventListener('click', (event) => { startMusic(); const button = event.currentTarget; button.disabled = true; const section = $('.gift-section'); $('#giftBox').classList.add('opening'); setTimeout(() => $('#giftBox').classList.add('open'), 550); setTimeout(() => { section.classList.add('opened'); $('#giftReveal').classList.add('visible'); button.style.display = 'none'; }, 1300); });
$('#moreSurprise').addEventListener('click', () => $('#letter').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }));
$('#openLetter').addEventListener('click', (event) => { startMusic(); event.currentTarget.disabled = true; $('#letterText').textContent = rakhiConfig.letter; $('#envelope').classList.add('open'); setTimeout(() => $('#finale').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), 2200); });
$('#replay').addEventListener('click', resetExperience);
if (!('ontouchstart' in window)) { const dot = $('.cursor-dot'), ring = $('.cursor-ring'); window.addEventListener('pointermove', e => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`; }); $$('a,button').forEach(el => { el.addEventListener('mouseenter', () => ring.classList.add('hover')); el.addEventListener('mouseleave', () => ring.classList.remove('hover')); }); }
document.addEventListener('pointerdown', startMusic, { once: true });
document.addEventListener('visibilitychange', () => { if (document.hidden && !music.paused) music.pause(); });
