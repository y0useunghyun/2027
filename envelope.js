const ENVELOPE = [
  'rrrrrrrrrrrrrrrr',
  'rwrrrrrrrrrrrrwr',
  'rrwrrrrrrrrrrwrr',
  'rrrwwrrrrrrwwrrr',
  'rrrrrwrrrrwrrrrr',
  'rrrrrrwwwwrrrrrr',
  'rrrrrrwwwwrrrrrr',
  'rrrrrrwwwwrrrrrr',
  'rrrrrrrrrrrrrrrr',
  'rrrrrrrrrrrrrrrr',
  'rrrrrrrrrrrrrrrr',
];

const envelope = document.querySelector('#envelope');
const film = document.querySelector('#film');
const video = film.querySelector('video');

const sealed = document.createElement('canvas');
sealed.width = ENVELOPE[0].length;
sealed.height = ENVELOPE.length;
stamp(sealed.getContext('2d'), ENVELOPE, 0, 0);
envelope.querySelector('img').src = enlarge(sealed);

const SLOWLY = 900;
const GENTLY = 600;
const QUICKLY = 300;
let fades = [];

const fadeOut = (node, duration, done) => {
  const fade = node.animate({ opacity: [1, 0] }, { duration, easing: 'ease-in-out', fill: 'forwards' });
  fade.onfinish = done;
  fades = [...fades, fade];
};

const leave = (duration) => {
  if (!fades.some((fade) => fade.effect.target === film)) fadeOut(film, duration, () => film.close());
};

const giveUp = (error) => {
  if (!film.open) return;
  console.error('영상을 틀지 못했어요', error);
  film.close();
};

envelope.addEventListener('click', () => {
  film.showModal();
  film.animate({ opacity: [0, 1] }, { duration: QUICKLY });
  if (video.error) video.load();
  video.currentTime = 0;
  video.play().catch(giveUp);
});

film.addEventListener('click', () => leave(QUICKLY));
film.addEventListener('cancel', (event) => {
  event.preventDefault();
  leave(QUICKLY);
});
film.addEventListener('close', () => {
  video.pause();
  fades.forEach((fade) => fade.cancel());
  fades = [];
});
video.addEventListener('ended', () => fadeOut(video, SLOWLY, () => leave(GENTLY)));
