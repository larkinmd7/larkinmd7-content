import { COLS, ROWS, ENEMIES, TOWERS, levelOf, towerAt, towerStats } from './game.mjs?v=3';

const TILE = 24;
export const WIDTH = COLS * TILE;
export const HEIGHT = ROWS * TILE;

const terrains = {
  cinder: {
    floor: ['#29302c', '#2a322d', '#2d352f', '#30372f', '#2d332d'],
    grit: ['#464735', '#363f34', '#5d5238', '#3e4538', '#252b29'],
    rock: ['#202727', '#343c36', '#525745', '#686651'],
    scrub: ['#414631', '#636044', '#85714b'],
    road: ['#554230', '#695139', '#775a3e', '#7e6042', '#90704b'],
  },
  salt: {
    floor: ['#343434', '#383736', '#3c3938', '#403b39', '#403e3a'],
    grit: ['#56504b', '#554945', '#6c5951', '#534943', '#312d2e'],
    rock: ['#2c282d', '#493c44', '#69535a', '#826467'],
    scrub: ['#53433c', '#735447', '#9d7354'],
    road: ['#5c4739', '#705844', '#876b50', '#987756', '#ae8862'],
  },
  snow: {
    floor: ['#2a343c', '#2b3841', '#303e47', '#38464c', '#35434f'],
    grit: ['#475962', '#43525a', '#59707a', '#4e616b', '#212b36'],
    rock: ['#1d2531', '#303f4e', '#485e6c', '#738b91'],
    scrub: ['#414d56', '#5c767f', '#91a3a6'],
    road: ['#414a55', '#53606b', '#667681', '#728592', '#8ea2a7'],
  },
};

const sprites = {
  arrow: [
    '.............', '......1......', '...1222221...', '..123323321..',
    '..123242321..', '.12333433321.', '.12344444321.', '.12333433321.',
    '..123333321..', '..122222221..', '..111211111..', '...1222221...',
    '..111111111..',
  ],
  cannon: [
    '.............', '.............', '....11111....', '...1222221...',
    '..123333321..', '.12344443221.', '.12344444321.', '.12344444321.',
    '.12333433321.', '..122222221..', '..111211111..', '...1222221...',
    '..111111111..',
  ],
  frost: [
    '.............', '......4......', '.....434.....', '....43234....',
    '...4332334...', '..434434434..', '..432444234..', '...4332343...',
    '....43234....', '...1123211...', '..123333321..', '..122222221..',
    '.11111111111.',
  ],
  spark: [
    '.............', '......4......', '.....434.....', '....43434....',
    '....34443....', '.....333.....', '....12221....', '...1233321...',
    '....12221....', '....12321....', '...1222221...', '..123333321..',
    '.11111111111.',
  ],
  base: [
    '...................', '..11...11111...11..', '..121.1222221.121..',
    '..121.1234321.121..', '.12211123432111221.', '.12322222222223221.',
    '.12322333333323221.', '.12422344444324221.', '.12322342324323221.',
    '.12322342224323221.', '.12322342224323221.', '.12322342224323221.',
    '.12222342224322221.', '..111113222311111..', '......1111111......',
  ],
  scout: [
    '.........', '..1...1..', '..21112..', '.1233321.', '.1343431.',
    '.1333331.', '..12221..', '..21.12..', '.11...11.',
  ],
  runner: [
    '.........', '...111...', '..13331..', '.1234321.', '..13431..',
    '.1333331.', '11233321.', '...2.2...', '..1...1..',
  ],
  guard: [
    '...........', '..1111111..', '.123333321.', '.123434321.', '.123333321.',
    '12334443321', '12333333321', '.122333221.', '..1222221..', '..11.11...',
  ],
  boss: [
    '...............', '..11.......11..', '..121.....121..', '..13211111231..',
    '.1233333333321.', '123334333433321', '123333333333321', '123443333344321',
    '123334444433321', '.1234344434321.', '.1232333332321.', '..12222222221..',
    '..11..111..11..',
  ],
  rock: [
    '............', '....222.....', '...23332....', '..2443332...',
    '.244333322..', '.2433233222.', '12233222221.', '11122222111.',
  ],
  emblem: [
    '..444444444..', '..433333334..', '..434434434..', '..434434434..',
    '..433333334..', '..433333334..', '...4333334...', '...4333334...',
    '....43334....', '....43334....', '.....434.....', '......4......',
  ],
};

const palettes = {
  arrow: ['#202322', '#805c3e', '#be8750', '#f2bf70'],
  cannon: ['#271f22', '#775149', '#bd6550', '#f89364'],
  frost: ['#17272f', '#426b76', '#71aeb9', '#b5e8e6'],
  spark: ['#221f33', '#665482', '#a98bdf', '#d9c6ff'],
  base: ['#202526', '#6f5942', '#a48d65', '#e9bd75'],
  emblem: ['#181a19', '#855439', '#3f2c23', '#ff9055'],
};

const enemyPalettes = {
  scout: ['#301f24', '#8a4541', ENEMIES.scout.color, '#ffe2a1'],
  runner: ['#392728', '#935a38', ENEMIES.runner.color, '#fff3c6'],
  guard: ['#292434', '#6d577f', ENEMIES.guard.color, '#efe1ff'],
  commander: ['#24352d', '#4f8565', ENEMIES.commander.color, '#e0ffe7'],
  splitter: ['#382633', '#8d4868', ENEMIES.splitter.color, '#ffe2f0'],
  boss: ['#35282d', '#a7754a', ENEMIES.boss.color, '#fff1bb'],
};
const enemySprites = { commander: 'guard', splitter: 'runner' };

function sprite(ctx, name, x, y, scale = 1, palette = palettes[name]) {
  const rows = sprites[name];
  const left = Math.round(x - rows[0].length * scale / 2);
  const top = Math.round(y - rows.length * scale / 2);
  rows.forEach((row, rowIndex) => {
    [...row].forEach((pixel, colIndex) => {
      if (pixel === '.') return;
      ctx.fillStyle = palette[Number(pixel) - 1];
      ctx.fillRect(left + colIndex * scale, top + rowIndex * scale, scale, scale);
    });
  });
}

function randomSource(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function pixelRect(ctx, color, x, y, width, height) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), width, height);
}

const px = (cell) => cell * TILE + TILE / 2;

function drawGround(ctx, level, index) {
  const random = randomSource(4391 + index * 237);
  const sample = (array) => array[Math.floor(random() * array.length)];
  const colors = terrains[level.terrain];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const left = x * TILE;
      const top = y * TILE;
      pixelRect(ctx, sample(colors.floor), left, top, TILE, TILE);
      for (let i = 0; i < 15; i++) {
        pixelRect(ctx, sample(colors.grit), left + Math.floor(random() * TILE), top + Math.floor(random() * TILE),
          random() < 0.33 ? 2 : 1, random() < 0.25 ? 2 : 1);
      }
      if (random() > 0.48) {
        const centerX = left + 4 + random() * 16;
        const centerY = top + 4 + random() * 16;
        pixelRect(ctx, colors.scrub[0], centerX - 1, centerY, 6, 2);
        pixelRect(ctx, sample(colors.scrub), centerX, centerY - 2, 1, 3);
        pixelRect(ctx, sample(colors.scrub), centerX + 2, centerY - 3, 1, 4);
        pixelRect(ctx, sample(colors.scrub), centerX + 4, centerY - 1, 1, 2);
      }
    }
  }

  const landmarks = [
    [[1, 1, 2], [2.1, 1.2, 1], [11.7, 2, 2], [12.3, 2.9, 1], [1.1, 8, 2],
      [2, 8.9, 1], [6.2, 5.7, 2], [6.9, 6.4, 1], [6.7, 8.5, 1], [12.8, 8.7, 1]],
    [[1, 6, 2], [1.8, 6.8, 1], [3.5, 5, 2], [7.5, 1.2, 2], [8.6, 1.5, 1], [12, 6.7, 2], [12.7, 7.4, 1]],
    [[1, 2, 2], [1.7, 3.3, 1], [5, 5.3, 2], [5.8, 6.2, 1], [9.2, 1.8, 1], [13, 7, 2], [12.5, 8, 1]],
    [[1, 4, 2], [2, 5, 1], [12, 1, 2], [11, 4, 1], [7, 3, 2], [6, 7, 1], [2, 9, 1]],
  ][index];
  for (const [x, y, size] of landmarks) {
    sprite(ctx, 'rock', px(x), px(y) + 4, size, colors.rock);
  }

  const roadRects = level.paths.flatMap((path) => path.segments.map(({ startX, startY, x, y }) => ({
    x: Math.min(px(startX), px(x)), y: Math.min(px(startY), px(y)),
    width: Math.abs(px(startX) - px(x)), height: Math.abs(px(startY) - px(y)), startX,
  })));
  for (const path of level.paths) {
    const first = roadRects[path.segments.length ? level.paths.slice(0, level.paths.indexOf(path))
      .reduce((sum, previous) => sum + previous.segments.length, 0) : 0];
    if (!first) continue;
    if (path.route[0][0] === 0) {
      first.x = 0;
      first.width += TILE / 2;
    } else if (path.route[0][0] === COLS - 1) {
      first.width += TILE / 2;
    }
  }
  for (const { size, color } of [
    { size: 24, color: colors.grit[4] }, { size: 22, color: colors.road[0] },
    { size: 18, color: colors.road[1] }, { size: 14, color: colors.road[2] },
  ]) {
    for (const road of roadRects) {
      pixelRect(ctx, color, road.x - size / 2, road.y - size / 2, road.width + size, road.height + size);
    }
  }
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      if (random() > 0.105) continue;
      const road = roadRects.find((part) => x >= part.x - 8 && x < part.x + part.width + 8
        && y >= part.y - 8 && y < part.y + part.height + 8);
      if (road) pixelRect(ctx, sample(colors.road), x, y, random() > 0.74 ? 2 : 1, 1);
    }
  }

  for (const [x, y] of level.pads) {
    const left = px(x) - 8;
    const top = px(y) - 8;
    pixelRect(ctx, '#252d2a', left + 2, top, 12, 16);
    pixelRect(ctx, '#252d2a', left, top + 2, 16, 12);
    pixelRect(ctx, colors.grit[0], left + 2, top + 2, 12, 12);
    pixelRect(ctx, '#28312c', left + 3, top + 3, 10, 10);
    pixelRect(ctx, '#74715a', left + 7, top + 5, 2, 6);
    pixelRect(ctx, '#74715a', left + 5, top + 7, 6, 2);
    for (const [dx, dy] of [[0, 0], [12, 0], [0, 12], [12, 12]]) {
      pixelRect(ctx, '#878068', left + dx, top + dy, 4, 1);
      pixelRect(ctx, '#878068', left + dx + (dx ? 3 : 0), top + dy, 1, 4);
    }
  }

  for (const path of level.paths) {
    const [entryX, entryY] = path.route[0];
    const markerX = entryX === 0 ? 1 : WIDTH - 3;
    pixelRect(ctx, '#e2805b', markerX, px(entryY) - 8, 2, 16);
    pixelRect(ctx, '#f1a565', markerX + (entryX === 0 ? 3 : -3), px(entryY) - 5, 2, 10);
    pixelRect(ctx, '#f1a565', markerX + (entryX === 0 ? 6 : -6), px(entryY) - 2, 2, 4);

    const [baseX, baseY] = path.route.at(-1);
    pixelRect(ctx, '#222725', px(baseX) - 10, px(baseY) - 7, 20, 18);
    sprite(ctx, 'base', px(baseX), px(baseY) - 3);
    pixelRect(ctx, '#e1a757', px(baseX), px(baseY) - 13, 1, 6);
    pixelRect(ctx, '#fb9657', px(baseX) + 1, px(baseY) - 13, 5, 3);
  }
}

function drawTower(ctx, tower) {
  const x = px(tower.x);
  const y = px(tower.y);
  pixelRect(ctx, '#1b2321', x - 7, y + 5, 14, 4);
  sprite(ctx, tower.id, x, y - 1);
  if (tower.id === 'arrow' || tower.id === 'cannon') {
    const angle = tower.angle;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y - 2));
    ctx.rotate(angle);
    ctx.fillStyle = '#26252a';
    ctx.fillRect(0, -2, 9, 4);
    ctx.fillStyle = TOWERS[tower.id].color;
    ctx.fillRect(1, -1, 6, 2);
    ctx.restore();
  }
  for (let dot = 0; dot < tower.level; dot++) {
    pixelRect(ctx, TOWERS[tower.id].color, x - 1 - (tower.level - 1) * 2 + 4 * dot, y + 8, 2, 2);
  }
}

function drawEnemy(ctx, enemy, time) {
  const x = px(enemy.x);
  const y = px(enemy.y);
  const jump = Math.floor((time + enemy.distance / 3) * 8) % 2;
  const large = enemy.type === 'boss' || enemy.type === 'guard';
  if (enemy.type === 'commander') {
    ctx.strokeStyle = '#83c79b55';
    ctx.strokeRect(Math.round(x - 7), Math.round(y - 7), 14, 14);
  }
  pixelRect(ctx, '#332827', x - 4, y + 3, 9, 3);
  if (enemy.slow > 0) pixelRect(ctx, '#8bcbdd', x - 4, y + 4, 9, 1);
  const palette = enemy.flash > 0 ? ['#643d40', '#d89071', '#ffb782', '#fff5cf'] : enemyPalettes[enemy.type];
  sprite(ctx, enemySprites[enemy.type] ?? enemy.type, x, y - 1 - jump, 1, palette);
  if (enemy.hp < enemy.maxHp || large) {
    const width = enemy.type === 'boss' ? 15 : 9;
    pixelRect(ctx, '#30282a', x - width / 2, y - 10, width, 2);
    pixelRect(ctx, enemy.type === 'boss' ? '#f4c36b' : '#eb826d',
      x - width / 2, y - 10, Math.ceil(width * enemy.hp / enemy.maxHp), 1);
  }
}

function drawEffect(ctx, effect) {
  const x = px(effect.x);
  const y = px(effect.y);
  const fraction = effect.life / effect.maxLife;
  ctx.save();
  ctx.globalAlpha = Math.min(1, fraction * 2);
  if (effect.kind === 'hit') {
    const targetX = px(effect.targetX);
    const targetY = px(effect.targetY);
    const color = TOWERS[effect.id].color;
    ctx.strokeStyle = color;
    ctx.lineWidth = effect.id === 'spark' ? 1.2 : 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y - 2);
    ctx.lineTo(targetX, targetY);
    for (const chain of effect.chains) {
      ctx.moveTo(targetX, targetY);
      ctx.lineTo((targetX + px(chain.x)) / 2 + 2, (targetY + px(chain.y)) / 2 - 2);
      ctx.lineTo(px(chain.x), px(chain.y));
    }
    ctx.stroke();
    pixelRect(ctx, '#fff0c1', targetX - 1, targetY - 1, 3, 3);
    if (effect.id === 'cannon') {
      const radius = 3 + Math.round((1 - fraction) * 10);
      ctx.strokeRect(Math.round(targetX - radius), Math.round(targetY - radius), radius * 2, radius * 2);
    }
  } else {
    ctx.fillStyle = effect.kind === 'gold' ? '#ffe692' : '#ff9b80';
    ctx.font = 'bold 7px monospace';
    ctx.fillText(`${effect.kind === 'gold' ? '+' : '−'}${effect.amount}`, Math.round(x - 4), Math.round(y - 6 - (1 - fraction) * 8));
  }
  ctx.restore();
}

export function drawIcon(canvas, id) {
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  sprite(context, enemySprites[id] ?? id, canvas.width / 2, canvas.height / 2, 1, palettes[id] ?? enemyPalettes[id]);
}

export function createBoard(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const ground = document.createElement('canvas');
  ground.width = canvas.width = WIDTH;
  ground.height = canvas.height = HEIGHT;
  ctx.imageSmoothingEnabled = false;
  let renderedLevel = null;

  return function render(game, selectedPad, selectedTower, time) {
    if (renderedLevel !== game.level) {
      drawGround(ground.getContext('2d'), levelOf(game), game.level);
      renderedLevel = game.level;
    }
    ctx.drawImage(ground, 0, 0);
    if (selectedPad) {
      const [x, y] = selectedPad;
      const preview = towerAt(game, x, y) ?? (selectedTower
        ? { id: selectedTower, level: 1, doctrines: game.doctrines } : null);
      if (preview) {
        ctx.beginPath();
        ctx.arc(px(x), px(y), towerStats(preview).range * TILE, 0, Math.PI * 2);
        ctx.fillStyle = '#fbc06a1a';
        ctx.strokeStyle = '#fbc06a8c';
        ctx.lineWidth = 0.65;
        ctx.fill();
        ctx.stroke();
      }
    }
    for (const tower of game.towers) drawTower(ctx, tower);
    for (const enemy of game.enemies) drawEnemy(ctx, enemy, time);
    for (const effect of game.effects) drawEffect(ctx, effect);
  };
}
