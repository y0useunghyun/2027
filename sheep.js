const BODY = [
  '..............................',
  '.........wwwww..wwwww.........',
  '.........wwwwwwwwwwww.........',
  '....wwwwwwwwwwwwwwwwwwwwww....',
  '...wwwwww..wwwww..wwwwwwwww...',
  '...wwwww.wwwwww.wwwwwwwwwww...',
  '...wwwwww..wwwww..wwwwwwwww...',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwww..wwwww..wwwww..wwwwwwww.',
  '.www.wwwwww.wwwwww.wwwwwwwwww.',
  '.wwww..wwwww..wwwww..wwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwww..wwwww..wwwww..wwww.',
  '...wwwww.wwwwww.wwwwww.wwww...',
  '...wwwwww..wwwww..wwwww..ww...',
  '...wwwwwwwwwwwwwwwwwwwwwwww...',
  '....wwwwwwwwwwwwwwwwwwwwww....',
  '.........wwwwwwwwwwww.........',
  '.........wwwww..wwwww.........',
  '..............................',
];

const CHUBBY = [
  '.....................................',
  '.........wwwww..wwwww..wwwww.........',
  '.........wwwwwwwwwwwwwwwwwww.........',
  '....wwwwwwwwwwwwwwwwwwwwwwwwwwwww....',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '...wwwwww..wwwww..wwwww..wwwwwwwww...',
  '...wwwww.wwwwww.wwwwww.wwwwwwwwwww...',
  '.wwwwwwww..wwwww..wwwww..wwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwww..wwwww..wwwww..wwwww..wwwwwwww.',
  '.www.wwwwww.wwwwww.wwwwww.wwwwwwwwww.',
  '.wwww..wwwww..wwwww..wwwww..wwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwww..wwwww..wwwww..wwwww..wwww.',
  '.wwwwwww.wwwwww.wwwwww.wwwwww.wwwwww.',
  '.wwwwwwww..wwwww..wwwww..wwwww..wwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwww..wwwww..wwwww..wwwww..wwwwwwww.',
  '.www.wwwwww.wwwwww.wwwwww.wwwwwwwwww.',
  '...ww..wwwww..wwwww..wwwww..wwwwww...',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '....wwwwwwwwwwwwwwwwwwwwwwwwwwwww....',
  '.........wwwwwwwwwwwwwwwwwww.........',
  '.........wwwww..wwwww..wwwww.........',
  '.....................................',
];

const HEAD = [
  '...wwww.....',
  '..wwwwwww...',
  '..wwwwwkkk..',
  'kk.wwwkkkkk.',
  'kkk.kkkwkkkk',
  '.kk.kkkkkkkk',
  '....kkkkkkk.',
  '.....kkkkk..',
];

const COLLIE = [
  '........................kk...kk.....',
  '........................kkk.kkk.....',
  '........................kkkkkkkk....',
  '.......................kkkkkkwwkk...',
  '.......................kkkkwkkwwkk..',
  '.......................kkkkkkkwwwwkk',
  '.....kkkkkkkkkkkkkkkkkkkkkkkkwwwwwkk',
  '...kkkkkkkkkkkkkkkkkkwwwkkkkkwwwww..',
  '..kkkkkkkkkkkkkkkkkkkwwwwwkkkkkk....',
  '.kkkkkkkkkkkkkkkkkkkkwwwwwwww.......',
  'kkkkkkkkkkkkkkkkkkkkkwwwwwwww.......',
  'kkkkkkkkkkkkkkkkkkkkkkwwwwwk........',
  'kkkk.kkkkkkkkkkkkkkkkkwwwwwk........',
  'kkkk.kkkkkkkkkkkkkkkkkkwwwk.........',
  'wkkk.kkkkkkkkkkkkkkkkkkwwk..........',
  'wwwk.kkkkkkk.kk.kkkkkkkkk...........',
  '.www..kkkkk......kkkkkkk............',
];

const GREETING = [
  '...w...w.w....www..w.w........w.......w.......wwwwww...w....www....w.......w....w...w.....wwwww.......w...w.w.....wwwww...',
  '...w...w.w.........w.w........wwwwwwwww.......w....w...w...w...w...w.......w....w...w....w.....w......w...w.w....w.....w..',
  '...w...w.w..wwwwwwww.w........w.......w.......w....w...ww.w.....w..w.......wwwwww...ww..w.......w.....w...w.w...w.......w.',
  '...w...w.w.........w.w........wwwwwwwww.......w....w...w..w.....w..w.......w....w...w...w.......w.....w...w.w...w.......w.',
  '...w...w.w....www..w.w............w...........w....w...w..w.....w..w.......w....w...w...w.......w.....w.www.w...w.......w.',
  '..w.w..www...w...w.www.......wwwwwwwwwww......wwwwww...w..w.....w..w.......wwwwww...w....w.....w.....w.w..w.w....w.....w..',
  '..w.w..w.w...w...w.w.w...............................w....w.....w..w......................wwwww......w.w..w.w.....wwwww...',
  '.w...w.w.w...w...w.w.w........wwwwwwwww........w...wwwww..w.....w..w........wwwwwwwww...............w...w.w.w.....w...w...',
  '.w...w.w.w...w...w.w.w................w........w....www....w...w...w........w.......................w...w.w.w.....w...w...',
  'w.....ww.w....www..w.w................w........w...w...w....www....w........w..........wwwwwwwwwww.w.....ww.w..wwwwwwwwwww',
  '.......w.w.........w.w................w........wwww.www............w........wwwwwwwww.....................w.w.............',
];

const FLEECE = [
  '.............................................................................................................................................',
  '...............wwwww....................wwwwwwww....................wwwww....................wwwwwwww....................wwwww...............',
  '.............wwwwwwwww.................wwwwwwwwww......wwwww......wwwwwwwww.................wwwwwwwwww......wwwww......wwwwwwwww.............',
  '...........wwwwwwwwwwwww....wwwwww...wwwwwwwwwwwwww..wwwwwwwww..wwwwwwwwwwwww....wwwwww...wwwwwwwwwwwwww..wwwwwwwww..wwwwwwwwwwwww...........',
  '..........wwwwwwwwwwwwwww.wwwwwwwww.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.wwwwwwwww.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..........',
  '..........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..........',
  '.........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.........',
  '.........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '......wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww......',
  '....wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww....',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '..wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.',
  '..wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '...wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww...',
  '....wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww....',
  '......wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww......',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww........',
  '.........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.........',
  '.........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww.........',
  '..........wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..wwwwwwwww.wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww..wwwwwwwww.wwwwwwwwwwwwwww..........',
  '...........wwwwwwwwwwwww..wwwwwwwww...wwwwwwwwwwww....wwwwww....wwwwwwwwwwwww..wwwwwwwww...wwwwwwwwwwww....wwwwww....wwwwwwwwwwwww...........',
  '............wwwwwwwwwww.....wwwww......wwwwwwwwww................wwwwwwwwwww.....wwwww......wwwwwwwwww................wwwwwwwwwww............',
  '..............wwwwwww.....................wwww.....................wwwwwww.....................wwww.....................wwwwwww..............',
  '.............................................................................................................................................',
];

const INK = { r: '#e60012', k: '#000', w: '#fff' };
const WIDTH = 195;
const HEIGHT = 130;
const DOT = 6;
const FLEECE_LEFT = (WIDTH - FLEECE[0].length) / 2;
const LIFT = 7;
const FLEECE_TOP = (HEIGHT - FLEECE.length) / 2 - LIFT;
const GREETING_LEFT = Math.floor((WIDTH - GREETING[0].length) / 2);
const GREETING_TOP = Math.floor((HEIGHT - GREETING.length) / 2) - LIFT;
const FLEECE_SWAY = [0, -1, 0, 1];
const SWAY_TICKS = 8;

const SHEEP_WIDTH = 36;
const SHEEP_HEIGHT = 27;
const HEAD_X = 24;
const LEG_X = [6, 10, 18, 22];
const LEG_STEPS = [[0, 0, 0, 0], [2, -2, -2, 2], [0, 0, 0, 0], [-2, 2, 2, -2]];
const HOP = [0, 2, 4, 5, 5, 4, 2];
const FLOCK_HOP_CHANCE = 0.03;

const FIRST_FLOCK = [
  { x: 33, ground: FLEECE_TOP + 1, hop: 0, stride: 0, onFleece: true },
  { x: 93, ground: 118, hop: 0, stride: 3 },
  { x: 134, ground: 118, hop: 0, stride: 6, chubby: true },
];
const LOOP = 240;
const STROLL = 38;
const TICK = 90;
const QUIET_TICKS = { moving: 55, still: 22 };
const POLITE_FLOCK = 20;
const FULL_FLOCK = 120;

const COLLIE_WIDTH = 36;
const COLLIE_HEIGHT = 24;
const COLLIE_LEGS = [{ x: 5, ink: 'k' }, { x: 9, ink: 'k' }, { x: 17, ink: 'w' }, { x: 21, ink: 'w' }];
const COLLIE_STEPS = [[0, 0, 0, 0], [-5, -3, 3, 5], [0, 0, 0, 0], [4, 5, -5, -4]];
const COLLIE_SPEED = 6;
const COLLIE_CLIMB = 5;
const SHEEP_SPEED = 9;
const SCARE = 26;

const canvas = document.querySelector('#card canvas');
const card = canvas.getContext('2d');
card.imageSmoothingEnabled = false;

const dot = (pen, ink, x, y, w = 1, h = 1) => {
  pen.fillStyle = INK[ink];
  pen.fillRect(x, y, w, h);
};

const stamp = (pen, rows, x, y) => rows.forEach((row, dy) =>
  [...row].forEach((ink, dx) => { if (ink !== '.') dot(pen, ink, x + dx, y + dy); }));

const isCurl = (rows, x, y) => rows[y][x] === '.'
  && rows[y].slice(0, x).includes('w') && rows[y].slice(x).includes('w')
  && rows.slice(0, y).some((row) => row[x] === 'w') && rows.slice(y).some((row) => row[x] === 'w');

const withCurls = (rows) =>
  rows.map((row, y) => [...row].map((ink, x) => (isCurl(rows, x, y) ? 'r' : ink)).join(''));

const CURLY_BODY = withCurls(BODY);

const cutAround = (pen, rows, x, y) => rows.forEach((row, dy) =>
  [...row].forEach((ink, dx) => { if (ink !== '.') pen.clearRect(x + dx - 1, y + dy - 1, 3, 3); }));

const drawPose = (body, head) => (legs, pose) => {
  const wider = body[0].length - BODY[0].length;
  const taller = body.length - BODY.length;
  const height = SHEEP_HEIGHT + taller;
  const sprite = document.createElement('canvas');
  sprite.width = SHEEP_WIDTH + wider + 2;
  sprite.height = height + 1;
  const pen = sprite.getContext('2d');
  pen.translate(1, 1);
  const top = 1 - (pose % 2);
  legs.forEach((shift, i) => {
    const x = LEG_X[i] + (i > 1 ? wider : 0);
    const hip = top + taller + 16;
    dot(pen, 'k', x, hip, 2, 4);
    dot(pen, 'k', x + shift / 2, hip + 4, 2, 3);
    dot(pen, 'k', x + shift, hip + 7, 2, height - hip - 7 - (shift > 0 ? 1 : 0));
  });
  stamp(pen, body, 0, top);
  cutAround(pen, head, HEAD_X + wider, top + 1);
  stamp(pen, head, HEAD_X + wider, top + 1);
  return sprite;
};

const swapped = (rows) => rows.map((row) => row
  .replace(/[wr]/g, (ink) => (ink === 'w' ? 'r' : 'w'))
  .replace('krk', 'kwk'));

const SPRITES = LEG_STEPS.map(drawPose(CURLY_BODY, HEAD));
const CHUBBY_SPRITES = LEG_STEPS.map(drawPose(withCurls(CHUBBY), HEAD));
const RED_SPRITES = LEG_STEPS.map(drawPose(swapped(CURLY_BODY), swapped(HEAD)));

const drawCollie = (legs, pose) => {
  const sprite = document.createElement('canvas');
  sprite.width = COLLIE_WIDTH + 2;
  sprite.height = COLLIE_HEIGHT + 2;
  const pen = sprite.getContext('2d');
  pen.translate(1, 1);
  const top = 1 - (pose % 2);
  legs.forEach((shift, i) => {
    const { x, ink } = COLLIE_LEGS[i];
    const hip = top + 15;
    dot(pen, 'k', x, hip, 3, 3);
    dot(pen, 'k', x + Math.round(shift / 2), hip + 3, 3, 2);
    dot(pen, ink, x + shift, hip + 5, 3, COLLIE_HEIGHT - hip - 5 - (shift ? 1 : 0));
  });
  stamp(pen, COLLIE, 0, top);
  return sprite;
};

const inked = (sprite) => {
  const { width, height } = sprite;
  const { data } = sprite.getContext('2d').getImageData(0, 0, width, height);
  const isWhite = (x, y) => x >= 0 && y >= 0 && x < width && y < height
    && data[(y * width + x) * 4] > 127;
  const outlined = document.createElement('canvas');
  outlined.width = width;
  outlined.height = height;
  const pen = outlined.getContext('2d');
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if ([[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dx, dy]) => isWhite(x + dx, y + dy))) dot(pen, 'k', x, y);
    }
  }
  pen.drawImage(sprite, 0, 0);
  return outlined;
};

const COLLIE_SPRITES = COLLIE_STEPS.map(drawCollie);

const strollAt = (beat) => {
  const along = (beat + STROLL) % (STROLL * 4);
  const left = along >= STROLL * 2;
  return { shift: (left ? STROLL * 4 - along : along) - STROLL, left };
};

const edgeAt = (x, beat, width) =>
  ((x + strollAt(beat).shift + width) % LOOP + LOOP) % LOOP - width;

const sheepAt = (point, { beat, flock }) => ({
  x: Math.round(point.x - SHEEP_WIDTH / 2) - strollAt(beat).shift,
  ground: Math.round(point.y + SHEEP_HEIGHT / 2),
  hop: 0,
  stride: flock.length * 3 % 8,
});

const randomPoint = () => {
  const x = Math.random() * WIDTH;
  const above = FLEECE_TOP - SHEEP_HEIGHT / 2 - 1;
  const below = FLEECE_TOP + FLEECE.length + SHEEP_HEIGHT / 2 + 1;
  const y = Math.random() * (above + HEIGHT - below);
  return { x, y: y < above ? y : y - above + below };
};

const add = (scene, point) => ({ ...scene, flock: [...scene.flock, sheepAt(point, scene)] });

const next = ({ beat, flock }) => ({
  beat: beat + 1,
  flock: flock.map((sheep) => {
    const hopping = sheep.hop > 0 || Math.random() < FLOCK_HOP_CHANCE / flock.length;
    return { ...sheep, hop: hopping ? (sheep.hop + 1) % HOP.length : 0 };
  }),
});

const swayAt = (beat) => FLEECE_SWAY[Math.floor(beat / SWAY_TICKS) % FLEECE_SWAY.length];

const drawFleece = () => {
  const layer = document.createElement('canvas');
  layer.width = WIDTH * DOT;
  layer.height = HEIGHT * DOT;
  const pen = layer.getContext('2d');
  pen.scale(DOT, DOT);
  stamp(pen, FLEECE, FLEECE_LEFT, FLEECE_TOP);
  stamp(pen, GREETING.map((row) => row.replaceAll('w', 'r')), GREETING_LEFT, GREETING_TOP);
  return layer;
};

const FLEECE_LAYER = drawFleece();

const drawSheep = ({ x, ground, hop, stride, onFleece, chubby }, beat) => {
  const sprites = chubby ? CHUBBY_SPRITES : SPRITES;
  const width = sprites[0].width - 2;
  const height = sprites[0].height - 1;
  const floor = ground + (onFleece ? swayAt(beat) : 0);
  const { left } = strollAt(beat);
  const walking = Math.floor((beat + stride) / 2) % sprites.length;
  const pose = hop ? 1 : walking;
  const lift = moving ? HOP[hop] : 0;
  const edge = edgeAt(x, beat, width);
  card.save();
  card.scale(DOT, DOT);
  card.translate(left ? edge + width : edge, floor - height - lift);
  card.scale(left ? -1 : 1, 1);
  card.drawImage(sprites[moving ? pose : 0], -1, -1);
  card.restore();
};

const toggle = document.querySelector('#toggle');
const toggleCanvas = toggle.querySelector('canvas');
const togglePen = toggleCanvas.getContext('2d');
togglePen.imageSmoothingEnabled = false;

const drawToggle = (beat) => {
  const { left } = strollAt(beat);
  togglePen.clearRect(0, 0, toggleCanvas.width, toggleCanvas.height);
  togglePen.save();
  togglePen.scale(DOT, DOT);
  togglePen.translate(left ? SHEEP_WIDTH : 0, 0);
  togglePen.scale(left ? -1 : 1, 1);
  togglePen.drawImage(RED_SPRITES[moving ? Math.floor(beat / 2) % RED_SPRITES.length : 0], -1, -1);
  togglePen.restore();
};

const draw = ({ beat, flock }) => {
  dot(card, 'r', 0, 0, WIDTH * DOT, HEIGHT * DOT);
  card.drawImage(FLEECE_LAYER, 0, swayAt(beat) * DOT);
  flock.forEach((sheep) => drawSheep(sheep, beat));
  drawToggle(beat);
};

let moving = false;
let chase = null;
let isEmptied = false;
let quiet = 0;
let scene = { beat: 0, flock: FIRST_FLOCK };

const standingAt = ({ x, ground, stride, onFleece, chubby }, beat) => {
  const width = (chubby ? CHUBBY_SPRITES : SPRITES)[0].width - 2;
  return {
    x: edgeAt(x, beat, width),
    ground: ground + (onFleece ? swayAt(beat) : 0),
    stride,
    chubby,
    isScared: false,
  };
};

const startChase = ({ beat, flock }) => ({
  tick: 0,
  x: -COLLIE_WIDTH,
  ground: HEIGHT - 6,
  flock: flock.map((sheep) => standingAt(sheep, beat)),
});

const nextChase = ({ tick, x, ground, flock }) => {
  const target = flock.filter((sheep) => !sheep.isScared).sort((a, b) => a.x - b.x)[0];
  const climb = Math.max(-COLLIE_CLIMB, Math.min(COLLIE_CLIMB, (target?.ground ?? ground) - ground));
  const ahead = x + COLLIE_SPEED;
  return {
    tick: tick + 1,
    x: ahead,
    ground: ground + climb,
    flock: flock
      .map((sheep) => {
        const isScared = sheep.isScared || sheep.x < ahead + COLLIE_WIDTH + SCARE;
        return { ...sheep, isScared, x: sheep.x + (isScared ? SHEEP_SPEED : 0) };
      })
      .filter((sheep) => sheep.x < WIDTH),
  };
};

const drawChase = ({ tick, x, ground, flock }) => {
  card.save();
  card.scale(DOT, DOT);
  flock.forEach((sheep) => {
    const sprites = sheep.chubby ? CHUBBY_SPRITES : SPRITES;
    const step = sheep.isScared ? (tick + sheep.stride) % sprites.length : 0;
    const lift = sheep.isScared ? HOP[(tick + sheep.stride) % HOP.length] : 0;
    card.drawImage(sprites[step], sheep.x - 1, sheep.ground - sprites[0].height - lift);
  });
  card.drawImage(COLLIE_SPRITES[tick % COLLIE_SPRITES.length], x - 1, ground - COLLIE_HEIGHT - 1);
  card.restore();
};

const collie = document.querySelector('#collie');
const colliePen = collie.querySelector('canvas').getContext('2d');
colliePen.imageSmoothingEnabled = false;
colliePen.scale(DOT, DOT);
colliePen.drawImage(inked(COLLIE_SPRITES[0]), -1, SHEEP_HEIGHT - COLLIE_HEIGHT - 1);

const endChase = () => {
  chase = null;
  isEmptied = true;
  scene = { ...scene, flock: [] };
  collie.classList.remove('away');
};

const runChase = () => {
  chase = nextChase(chase);
  if (moving) scene = { ...scene, beat: scene.beat + 1 };
  draw({ ...scene, flock: [] });
  drawChase(chase);
  if (chase.x > WIDTH && !chase.flock.length) endChase();
};

const run = () => {
  if (chase) {
    runChase();
    return;
  }
  if (moving) scene = next(scene);
  quiet += 1;
  if (!isEmptied && quiet >= (moving ? QUIET_TICKS.moving : QUIET_TICKS.still) && scene.flock.length < POLITE_FLOCK) {
    quiet = 0;
    scene = add(scene, randomPoint());
  }
  draw(scene);
};

const pointOf = (event) => {
  if (event.detail === 0) return { x: WIDTH / 2, y: HEIGHT / 2 };
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) / box.width * WIDTH,
    y: (event.clientY - box.top) / box.height * HEIGHT,
  };
};

document.querySelector('#card').addEventListener('click', (event) => {
  quiet = 0;
  if (chase || scene.flock.length >= FULL_FLOCK) return;
  isEmptied = false;
  scene = add(scene, pointOf(event));
  draw(scene);
});

const label = () => {
  toggle.setAttribute('aria-label', moving ? '양 멈추기' : '양 움직이기');
};

toggle.addEventListener('click', () => {
  moving = !moving;
  quiet = 0;
  label();
  if (!chase) draw(scene);
});

collie.addEventListener('click', () => {
  if (chase) return;
  chase = startChase(scene);
  collie.classList.add('away');
});

label();
draw(scene);
setInterval(run, TICK);
