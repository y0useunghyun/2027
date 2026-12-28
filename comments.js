const BLACK_HEAD = [
  '...kkkk.....',
  '..kkkk......',
  '...kk..kkk..',
  'kk....kkkkk.',
  'kkk.kkkwkkkk',
  '.kk.kkkkkkkk',
  '....kkkkkkk.',
  '.....kkkkk..',
];
const BLACK_BODY = CURLY_BODY.map((row) => row.replaceAll('w', 'k').replaceAll('r', 'w'));
const STORE_KEY = 'new-year-card-comments';
const SERVER = {
  url: 'https://moyujxduykmtvxjzexvy.supabase.co',
  key: 'sb_publishable_rZiIJYlKfHgohTgNeNciiA_aioE9Pq8',
};
const NEWEST = 300;
const MAX_LENGTH = 40;
const EDGE = 12;
const FAINT = '#949494';
const NEARBY = 12;
const VIEW_WIDTH = 1440;
const SIDE = 560;
const STAGE = { width: VIEW_WIDTH + SIDE * 2, height: 900 };
const CARD_WIDTH = 585;
const PHONE_MARGIN = 20;
const CORNERS = [
  { left: 0, top: 0, right: SIDE + 150, bottom: 150 },
  { left: SIDE + 1330, top: 0, right: STAGE.width, bottom: 100 },
  { left: SIDE + 1370, top: 840, right: STAGE.width, bottom: STAGE.height },
];

const main = document.querySelector('main');
const layer = document.querySelector('#comments');
const form = document.querySelector('#write');
const field = form.querySelector('textarea');
const sender = form.querySelector('button');
const invite = document.querySelector('#invite');
const hide = document.querySelector('#hide');
const stage = document.querySelector('#stage');
const isTouch = window.matchMedia('(pointer: coarse)');
const obstacles = [toggle, collie, canvas];

const enlarge = (sprite) => {
  const large = document.createElement('canvas');
  large.width = sprite.width * DOT;
  large.height = sprite.height * DOT;
  const pen = large.getContext('2d');
  pen.imageSmoothingEnabled = false;
  pen.drawImage(sprite, 0, 0, large.width, large.height);
  return large.toDataURL();
};

const outlineOf = (sprite) => {
  const { width, height } = sprite;
  const { data } = sprite.getContext('2d').getImageData(0, 0, width, height);
  const isFilled = (x, y) => x >= 0 && y >= 0 && x < width && y < height
    && data[(y * width + x) * 4 + 3] > 0;
  const line = document.createElement('canvas');
  line.width = width;
  line.height = height;
  const pen = line.getContext('2d');
  pen.fillStyle = FAINT;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const isInside = [[-1, 0], [1, 0], [0, -1], [0, 1]].every(([dx, dy]) => isFilled(x + dx, y + dy));
      if (isFilled(x, y) && !isInside) pen.fillRect(x, y, 1, 1);
    }
  }
  return line;
};

const standing = drawPose(BLACK_BODY, BLACK_HEAD)(LEG_STEPS[0], 0);
const blackSheep = enlarge(standing);
const emptySheep = enlarge(outlineOf(standing));

const isComment = (item) => typeof item?.text === 'string' && item.text.length <= MAX_LENGTH
  && Math.abs(item.u - 0.5) <= STAGE.width / VIEW_WIDTH / 2 + 0.001
  && item.v >= 0 && item.v <= 1;

const local = {
  load: async () => {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    return Array.isArray(saved) ? saved : [];
  },
  add: async (comment) => {
    localStorage.setItem(STORE_KEY, JSON.stringify([...await local.load(), comment]));
  },
};

const ask = async (query, options = {}) => {
  const response = await fetch(`${SERVER.url}/rest/v1/card_greetings${query}`, {
    ...options,
    headers: { apikey: SERVER.key, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`댓글 서버 응답 ${response.status}`);
  return response;
};

const remote = {
  load: async () => {
    const response = await ask(`?select=u,v,text&order=id.desc&limit=${NEWEST}`);
    return (await response.json()).reverse();
  },
  add: async ({ u, v, text }) => {
    await ask('', { method: 'POST', body: JSON.stringify({ u, v, text }) });
  },
};

const store = SERVER.url ? remote : local;

const clamp = (value, low, high) => Math.max(low, Math.min(value, Math.max(low, high)));

const overlaps = (x, y, size, box) =>
  x < box.right && x + size.width > box.left && y < box.bottom && y + size.height > box.top;

const gapTo = ({ x, y }, box) =>
  Math.hypot((box.left + box.right) / 2 - x, (box.top + box.bottom) / 2 - y);

const freeSpot = (wanted, size, view, boxes) => {
  const fit = ({ x, y }) => ({
    x: clamp(x, EDGE, view.width - size.width - EDGE),
    y: clamp(y, EDGE, view.height - size.height - EDGE),
  });
  const start = fit(wanted);
  const isFree = ({ x, y }) => !boxes.some((box) => overlaps(x, y, size, box));
  if (isFree(start)) return start;
  const near = [...boxes].sort((a, b) => gapTo(start, a) - gapTo(start, b)).slice(0, NEARBY);
  const xs = [start.x, ...near.flatMap((box) => [box.left - size.width, box.right])];
  const ys = [start.y, ...near.flatMap((box) => [box.top - size.height, box.bottom])];
  const far = ({ x, y }) => Math.hypot(x - start.x, y - start.y);
  return xs.flatMap((x) => ys.map((y) => fit({ x, y })))
    .sort((a, b) => far(a) - far(b))
    .find(isFree) ?? start;
};

const scaleFor = ({ clientWidth: width, clientHeight: height }) => (width >= height
  ? Math.min(1, width / VIEW_WIDTH, height / STAGE.height)
  : Math.min(1, (width - PHONE_MARGIN * 2) / CARD_WIDTH));

const scaleNow = () => stage.getBoundingClientRect().width / STAGE.width;

const boxOf = (node) => {
  const scale = scaleNow();
  const origin = stage.getBoundingClientRect();
  const box = node.getBoundingClientRect();
  return {
    left: (box.left - origin.left) / scale,
    right: (box.right - origin.left) / scale,
    top: (box.top - origin.top) / scale,
    bottom: (box.bottom - origin.top) / scale,
  };
};

const fixedBoxes = () => [...CORNERS, ...obstacles.map(boxOf)];

const spotFor = (node, { u, v }, sheep, boxes) => {
  const size = { width: node.offsetWidth, height: node.offsetHeight };
  const wanted = {
    x: SIDE + u * VIEW_WIDTH - size.width / 2,
    y: v * STAGE.height - size.height + sheep.offsetHeight / 2,
  };
  return freeSpot(wanted, size, STAGE, boxes);
};

const placeComment = ({ node, comment }, boxes) => {
  const { x, y } = spotFor(node, comment, node.querySelector('img'), boxes);
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  node.classList.toggle('left', x + node.offsetWidth / 2 > STAGE.width / 2);
  return boxOf(node);
};

const lift = (distance) => document.body.style.setProperty('--lift', `${distance}px`);

const liftFor = (y) => {
  const seen = window.visualViewport ?? { offsetTop: 0, height: main.clientHeight };
  const scale = scaleNow();
  const top = stage.parentElement.offsetTop + y * scale;
  const highest = seen.offsetTop + EDGE;
  const lowest = seen.offsetTop + seen.height - form.offsetHeight * scale - EDGE;
  lift(clamp(top, highest, lowest) - top);
};

const placeForm = (place) => {
  field.style.height = '';
  if (field.value) {
    field.style.height = '0';
    field.style.height = `${field.scrollHeight}px`;
  }
  const { x, y } = spotFor(form, place, sender, [...fixedBoxes(), ...flock.map(({ node }) => boxOf(node))]);
  form.style.left = `${x}px`;
  form.style.top = `${y}px`;
  liftFor(y);
  form.classList.toggle('left', x + form.offsetWidth / 2 > STAGE.width / 2);
};

const showForm = () => {
  const box = form.getBoundingClientRect();
  if (box.left < EDGE) main.scrollLeft += box.left - EDGE;
  if (box.right > main.clientWidth - EDGE) main.scrollLeft += box.right - main.clientWidth + EDGE;
};

let middle = 0.5;

const fitStage = () => {
  document.body.style.setProperty('--scale', scaleFor(main));
  main.scrollLeft = middle * main.scrollWidth - main.clientWidth / 2;
};

let flock = [];
let draft = null;
let sending = false;

const arrange = () => {
  flock.reduce((boxes, member) => [...boxes, placeComment(member, boxes)], fixedBoxes());
  if (draft) placeForm(draft);
};

const resized = new ResizeObserver(arrange);

const cancel = () => {
  draft = null;
  form.hidden = true;
  form.reset();
  lift(0);
};

const join = (comment) => {
  const node = document.createElement('p');
  const words = document.createElement('span');
  const image = document.createElement('img');
  words.textContent = comment.text;
  image.src = blackSheep;
  image.alt = '';
  node.append(words, image);
  layer.append(node);
  const member = { node, comment };
  placeComment(member, [...fixedBoxes(), ...flock.map((other) => boxOf(other.node))]);
  flock = [...flock, member];
  resized.observe(node);
};

const write = (place) => {
  const typed = field.value;
  cancel();
  draft = place;
  field.value = typed;
  form.hidden = false;
  arrange();
  showForm();
  field.setCustomValidity('');
  field.focus({ preventScroll: true });
};

main.addEventListener('click', (event) => {
  const isBackground = [main, stage, stage.parentElement].includes(event.target);
  if (!isBackground || sending || document.body.classList.contains('quiet')) return;
  const { left, top, width, height } = stage.getBoundingClientRect();
  const x = clamp((event.clientX - left) / width, 0, 1) * STAGE.width;
  write({ u: (x - SIDE) / VIEW_WIDTH, v: clamp((event.clientY - top) / height, 0, 1) });
});

invite.addEventListener('click', () => {
  if (!sending) write({ u: Math.random(), v: Math.random() });
});

hide.addEventListener('click', () => {
  if (sending) return;
  cancel();
  const quiet = document.body.classList.toggle('quiet');
  hide.setAttribute('aria-label', quiet ? '검은 양 다시 보기' : '검은 양 숨기기');
  hide.querySelector('img').src = quiet ? emptySheep : blackSheep;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = field.value.replace(/\s+/g, ' ').trim();
  if (!text || !draft || sending) return;
  const comment = { ...draft, text };
  sending = true;
  field.setCustomValidity('');
  try {
    await store.add(comment);
    cancel();
    join(comment);
  } catch (error) {
    console.error('댓글을 남기지 못했어요', error);
    field.setCustomValidity('남기지 못했어요. 다시 눌러 주세요.');
    field.reportValidity();
  } finally {
    sending = false;
  }
});

field.addEventListener('input', () => {
  field.setCustomValidity('');
  if (draft) placeForm(draft);
});

field.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  form.requestSubmit();
});

const sendOnLineBreak = (event) => {
  if (!['insertLineBreak', 'insertParagraph'].includes(event.inputType)) return;
  event.preventDefault();
  form.requestSubmit();
};
['beforeinput', 'input'].forEach((type) => field.addEventListener(type, sendOnLineBreak));

field.addEventListener('blur', () => {
  const isLeavingApp = document.activeElement === field || document.hidden;
  if (isTouch.matches && !isLeavingApp) form.requestSubmit();
});

sender.addEventListener('mousedown', (event) => event.preventDefault());

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !sending) cancel();
});

[sender, invite, hide].forEach((button) => { button.querySelector('img').src = blackSheep; });
fitStage();
main.addEventListener('scroll', () => {
  middle = (main.scrollLeft + main.clientWidth / 2) / main.scrollWidth;
});
store.load()
  .then((comments) => comments.filter(isComment).forEach(join))
  .catch((error) => console.error('댓글을 불러오지 못했어요', error));
window.addEventListener('resize', () => {
  fitStage();
  arrange();
});
['resize', 'scroll'].forEach((type) => window.visualViewport?.addEventListener(type, () => {
  if (draft) placeForm(draft);
}));
