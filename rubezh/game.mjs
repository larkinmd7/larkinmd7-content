export const COLS = 14;
export const ROWS = 10;

export const TOWERS = {
  arrow: {
    name: 'Арбалет', role: 'Быстрые выстрелы', price: 55, upgrades: [45, 80],
    color: '#e6b066', unlock: 0, damage: 13, cooldown: 0.54, range: 2.65,
  },
  cannon: {
    name: 'Мортира', role: 'Урон по группе', price: 80, upgrades: [60, 100],
    color: '#f18060', unlock: 0, damage: 43, cooldown: 1.65, range: 3.0, minRange: 0.85,
  },
  frost: {
    name: 'Иней', role: 'Замедляет врагов', price: 65, upgrades: [50, 85],
    color: '#93d5df', unlock: 0, damage: 8, cooldown: 0.92, range: 2.45,
  },
  spark: {
    name: 'Тесла', role: 'Цепь по трём целям', price: 100, upgrades: [75, 115],
    color: '#c5acff', unlock: 1, damage: 25, cooldown: 1.05, range: 2.85,
  },
};

export const ENEMIES = {
  scout: { name: 'Разведчик', hp: 25, speed: 1.42, reward: 4, damage: 1, color: '#e36058' },
  runner: { name: 'Бегун', hp: 20, speed: 2.55, reward: 5, damage: 1, color: '#f3a860', defense: { cannon: 0.49 } },
  guard: { name: 'Тяжёлый', hp: 128, speed: 0.95, reward: 12, damage: 2, color: '#b898cf', defense: { arrow: 0.69 } },
  commander: { name: 'Сигнальщик', hp: 76, speed: 1.02, reward: 10, damage: 1, color: '#83c79b', aura: 2.2 },
  splitter: { name: 'Разломщик', hp: 74, speed: 1.12, reward: 8, damage: 1, color: '#d9789e', splits: 2 },
  boss: { name: 'Колосс', hp: 740, speed: 0.67, reward: 30, damage: 7, color: '#efc570', defense: { cannon: 0.39 } },
};

export const LEVELS = [
  {
    name: 'Пепельный перевал', terrain: 'cinder', gold: 140, scale: 1,
    route: [[0, 5], [4, 5], [4, 1], [9, 1], [9, 7], [13, 7]],
    pads: [[3, 3], [8, 4], [2, 4], [2, 6], [4, 6], [5, 4], [3, 1],
      [5, 2], [7, 0], [7, 2], [10, 1], [10, 4], [8, 6], [10, 6],
      [11, 8], [12, 6], [5, 7]],
    waves: [
      [['scout', 7, 0.83]],
      [['scout', 9, 0.64], ['runner', 5, 0.60]],
      [['runner', 12, 0.48], ['guard', 3, 1.15]],
      [['scout', 13, 0.45], ['guard', 5, 0.91]],
      [['runner', 15, 0.38], ['scout', 10, 0.46], ['guard', 5, 0.73]],
      [['guard', 8, 0.74], ['runner', 16, 0.40]],
      [['runner', 12, 0.34], ['guard', 13, 0.56], ['runner', 8, 0.35]],
      [['guard', 8, 0.55], ['boss', 1, 0.8], ['runner', 20, 0.33], ['guard', 8, 0.53]],
    ],
  },
  {
    name: 'Соляные низины', terrain: 'salt', gold: 165, scale: 1.15,
    route: [[0, 2], [5, 2], [5, 7], [9, 7], [9, 3], [13, 3]],
    pads: [[3, 3], [6, 3], [1, 1], [3, 1], [6, 1], [4, 5], [6, 5],
      [4, 8], [7, 6], [7, 8], [10, 8], [8, 5], [10, 5], [8, 3], [11, 2], [12, 4]],
    waves: [
      [['scout', 9, 0.69], ['runner', 4, 0.53]],
      [['runner', 13, 0.50], ['guard', 4, 1]],
      [['guard', 6, 0.75], ['scout', 16, 0.42]],
      [['runner', 22, 0.34], ['guard', 7, 0.65]],
      [['guard', 10, 0.64], ['runner', 12, 0.34], ['guard', 6, 0.64]],
      [['guard', 9, 0.62], ['boss', 1, 1], ['runner', 22, 0.29], ['guard', 10, 0.53]],
    ],
  },
  {
    name: 'Северный шпиль', terrain: 'snow', gold: 210, scale: 1.22,
    route: [[0, 7], [3, 7], [3, 2], [7, 2], [7, 6], [11, 6], [11, 1], [13, 1]],
    pads: [[2, 5], [4, 3], [2, 8], [4, 7], [2, 2], [5, 1], [6, 3], [8, 3],
      [6, 5], [8, 5], [8, 7], [10, 7], [10, 5], [12, 5], [10, 2], [12, 2]],
    waves: [
      [['scout', 12, 0.55], ['runner', 7, 0.49]],
      [['guard', 5, 0.74], ['runner', 12, 0.44]],
      [['runner', 16, 0.38], ['guard', 7, 0.70]],
      [['guard', 7, 0.55], ['boss', 1, 1], ['runner', 14, 0.35]],
      [['runner', 24, 0.33], ['guard', 18, 0.54]],
      [['guard', 12, 0.55], ['boss', 2, 3.1], ['runner', 24, 0.31], ['guard', 8, 0.58]],
    ],
  },
  {
    name: 'Двойной разлом', terrain: 'salt', gold: 245, scale: 1.3,
    routes: [
      [[0, 2], [3, 2], [3, 5], [7, 5], [7, 1], [10, 1], [10, 3], [13, 3]],
      [[13, 8], [10, 8], [10, 6], [7, 6], [7, 9], [4, 9], [4, 7], [0, 7]],
    ],
    pads: [[1, 0], [2, 4], [5, 3], [6, 4], [8, 2], [9, 4], [11, 2], [12, 4],
      [12, 9], [11, 5], [8, 7], [9, 9], [6, 8], [5, 6], [2, 8], [1, 6]],
    waves: [
      [['scout', 6, 0.82, 0], ['scout', 6, 0.82, 1]],
      [['runner', 8, 0.49, 0], ['runner', 8, 0.49, 1], ['guard', 3, 0.9, 0]],
      [['commander', 2, 2.4, 0], ['runner', 10, 0.43, 0], ['commander', 2, 2.4, 1], ['runner', 10, 0.43, 1]],
      [['splitter', 7, 0.8, 0], ['guard', 5, 0.77, 1], ['splitter', 7, 0.8, 1]],
      [['commander', 3, 1.8, 1], ['runner', 18, 0.34, 0], ['guard', 8, 0.62, 1]],
      [['boss', 1, 1, 0], ['splitter', 12, 0.52, 1], ['commander', 2, 2.1, 0], ['guard', 9, 0.6, 1]],
    ],
  },
].map((level) => {
  const routes = level.routes ?? [level.route];
  const paths = routes.map((route) => {
    let distance = 0;
    const segments = route.slice(1).map(([x, y], index) => {
      const [startX, startY] = route[index];
      const length = Math.abs(x - startX) + Math.abs(y - startY);
      const segment = { startX, startY, x, y, length, distance };
      distance += length;
      return segment;
    });
    return { route, segments, distance };
  });
  return { ...level, route: paths[0].route, paths, routes: paths.map(({ route }) => route),
    segments: paths[0].segments, distance: paths[0].distance };
});

const MAX_HP = 15;
const SAVE_VERSION = 3;
export const DOCTRINES = {
  quartermaster: { name: 'Полевой склад', text: 'На старте каждой карты +20 золота.', icon: 'coin' },
  optics: { name: 'Баллические линзы', text: 'Все башни бьют на 8% дальше.', icon: 'range' },
  supply: { name: 'Сигнальные костры', text: 'Снабжение за волну увеличено на 4.', icon: 'flag' },
};
export const levelOf = (game) => LEVELS[game.level];
export const towerAt = (game, x, y) => game.towers.find((tower) => tower.x === x && tower.y === y);
export const supplyBonus = (gold, doctrines = []) => 8 + Math.min(6, Math.floor(gold / 20))
  + (doctrines.includes('supply') ? 4 : 0);

export function newGame(level = 0, records = LEVELS.map(() => 0), doctrines = []) {
  return {
    level, records: [...records], doctrines: [...doctrines],
    gold: LEVELS[level].gold + doctrines.filter((id) => id === 'quartermaster').length * 20, hp: MAX_HP,
    wave: 0, phase: 'prep', towers: [], enemies: [], effects: [], lastBonus: 0,
    battle: null, checkpoint: null, doctrineReward: false,
  };
}

export function isUnlocked(game, level) {
  return Number.isInteger(level) && level >= 0 && level < LEVELS.length
    && (level === 0 || game.records[level - 1] > 0);
}

export function hasTower(game, id) {
  return Object.hasOwn(TOWERS, id) && isUnlocked(game, TOWERS[id].unlock);
}

export function resetLevel(game, level = game.level) {
  return isUnlocked(game, level) ? newGame(level, game.records, game.doctrines) : game;
}

export function towerStats(tower) {
  const base = TOWERS[tower.id];
  return {
    damage: Math.round(base.damage * [1, 1.62, 2.5][tower.level - 1]),
    cooldown: base.cooldown * [1, 0.91, 0.80][tower.level - 1],
    range: (base.range + 0.19 * (tower.level - 1)) * (1 + (tower.doctrines?.includes('optics') ? 0.08 : 0)),
  };
}

export function refundValue(tower) {
  const type = TOWERS[tower.id];
  const invested = type.upgrades.slice(0, tower.level - 1).reduce((gold, cost) => gold + cost, type.price);
  return Math.floor(invested * 0.65);
}

const failure = (message) => ({ ok: false, message });

export function build(game, id, x, y) {
  if (game.phase !== 'battle' && game.phase !== 'prep') return failure('Попробуй новый бой.');
  if (!hasTower(game, id)) return failure('Башня пока закрыта.');
  if (!levelOf(game).pads.some(([padX, padY]) => x === padX && y === padY) || towerAt(game, x, y)) {
    return failure('Выбери свободную площадку.');
  }
  if (game.gold < TOWERS[id].price) return failure('Не хватает золота.');
  game.gold -= TOWERS[id].price;
  game.towers.push({ id, x, y, level: 1, doctrines: [...game.doctrines], timer: 0, angle: -Math.PI / 2 });
  return { ok: true };
}

export function upgrade(game, x, y) {
  if (game.phase !== 'battle' && game.phase !== 'prep') return failure('Попробуй новый бой.');
  const tower = towerAt(game, x, y);
  if (!tower || tower.level >= 3) return failure('Улучшение недоступно.');
  const cost = TOWERS[tower.id].upgrades[tower.level - 1];
  if (game.gold < cost) return failure('Не хватает золота.');
  game.gold -= cost;
  tower.level++;
  return { ok: true };
}

export function sell(game, x, y) {
  if (game.phase !== 'battle' && game.phase !== 'prep') return failure('Попробуй новый бой.');
  const tower = towerAt(game, x, y);
  if (!tower) return failure('Выбери башню.');
  game.gold += refundValue(tower);
  game.towers.splice(game.towers.indexOf(tower), 1);
  return { ok: true };
}

export function chooseDoctrine(game, id) {
  if (game.phase !== 'won' || !game.doctrineReward || !Object.hasOwn(DOCTRINES, id)
    || game.doctrines.includes(id)) return failure('Это улучшение сейчас недоступно.');
  game.doctrines.push(id);
  game.doctrineReward = false;
  return { ok: true };
}

function checkpoint(game) {
  return {
    level: game.level, records: [...game.records], gold: game.gold, hp: game.hp,
    wave: game.wave, phase: game.phase, lastBonus: game.lastBonus,
    doctrines: [...game.doctrines], doctrineReward: game.doctrineReward,
    towers: game.towers.map(({ id, x, y, level }) => ({ id, x, y, level })),
  };
}

export function saveGame(game) {
  return { version: SAVE_VERSION, state: game.checkpoint ?? checkpoint(game) };
}

export function restoreGame(serialized) {
  try {
    const { version, state } = JSON.parse(serialized);
    const { level, records, gold, hp, wave, phase, lastBonus, towers } = state;
    const doctrines = version === 1 ? [] : state.doctrines;
    const savedRecords = version < SAVE_VERSION && Array.isArray(records) && records.length === LEVELS.length - 1
      ? [...records, 0] : records;
    const map = LEVELS[level];
    if (![1, 2, SAVE_VERSION].includes(version) || !Number.isInteger(level) || !map
      || !Array.isArray(savedRecords) || savedRecords.length !== LEVELS.length
      || savedRecords.some((record) => !Number.isInteger(record) || record < 0 || record > MAX_HP)
      || !Number.isSafeInteger(gold) || gold < 0 || !Number.isInteger(hp) || hp < 0 || hp > MAX_HP
      || !Number.isInteger(wave) || wave < 0 || wave > map.waves.length
      || !['prep', 'lost', 'won'].includes(phase)
      || (hp === 0) !== (phase === 'lost')
      || (wave === map.waves.length) !== (phase === 'won')
      || !Number.isInteger(lastBonus) || lastBonus < 0 || !Array.isArray(towers)
      || !Array.isArray(doctrines) || doctrines.some((id) => !Object.hasOwn(DOCTRINES, id))
      || new Set(doctrines).size !== doctrines.length) return null;
    const game = newGame(level, savedRecords, doctrines);
    if (!isUnlocked(game, level)) return null;
    for (const tower of towers) {
      if (!hasTower(game, tower.id) || ![1, 2, 3].includes(tower.level)
        || !map.pads.some(([x, y]) => x === tower.x && y === tower.y) || towerAt(game, tower.x, tower.y)) return null;
      game.towers.push({ id: tower.id, x: tower.x, y: tower.y, level: tower.level,
        doctrines: [...doctrines], timer: 0, angle: -Math.PI / 2 });
    }
    return Object.assign(game, { gold, hp, wave, phase, lastBonus,
      doctrineReward: version >= 2 && state.doctrineReward === true });
  } catch {
    return null;
  }
}

export function progressOnRoute(game, distance, routeIndex = 0) {
  const segments = levelOf(game).paths[routeIndex]?.segments ?? levelOf(game).segments;
  const segment = segments.find((part) => distance <= part.distance + part.length) ?? segments.at(-1);
  const fraction = Math.min(1, Math.max(0, (distance - segment.distance) / segment.length));
  return {
    x: segment.startX + (segment.x - segment.startX) * fraction,
    y: segment.startY + (segment.y - segment.startY) * fraction,
  };
}

export function beginWave(game) {
  if (game.phase !== 'prep') return false;
  const batches = levelOf(game).waves[game.wave];
  let time = 0.9;
  const queue = [];
  for (const [type, count, spacing, route = 0] of batches) {
    for (let enemy = 0; enemy < count; enemy++) {
      queue.push({ type, time, route });
      time += spacing;
    }
    time += 0.36;
  }
  game.checkpoint = checkpoint(game);
  game.phase = 'battle';
  game.effects = [];
  game.battle = { elapsed: 0, queue, spawned: 0, defeated: 0, escaped: 0, total: queue.length,
    bonus: supplyBonus(game.gold, game.doctrines) };
  for (const tower of game.towers) tower.timer = 0;
  return true;
}

function spawn(game, type, route = 0, distance = 0) {
  const base = ENEMIES[type];
  const health = Math.round(base.hp * levelOf(game).scale * (1 + game.wave * 0.09));
  const path = levelOf(game).paths[route] ?? levelOf(game).paths[0];
  return { type, hp: health, maxHp: health, distance, route, maxDistance: path.distance,
    slow: 0, slowTime: 0, flash: 0, ...progressOnRoute(game, distance, route) };
}

function fire(game, tower, target, damage) {
  const { id, x, y } = tower;
  tower.angle = Math.atan2(target.y - y, target.x - x);
  const hits = [target];
  if (id === 'cannon') {
    const radius = 0.85 + tower.level * 0.1;
    hits.push(...game.enemies.filter((enemy) => enemy !== target && enemy.hp > 0
      && Math.hypot(enemy.x - target.x, enemy.y - target.y) <= radius));
  }
  if (id === 'spark') {
    const nearby = game.enemies.filter((enemy) => enemy !== target && enemy.hp > 0
      && Math.hypot(enemy.x - target.x, enemy.y - target.y) <= 1.65);
    hits.push(...nearby.slice(0, 2));
  }
  for (const enemy of hits) {
    const chain = enemy !== target && id === 'spark' ? 0.70 : 1;
    const resistance = ENEMIES[enemy.type].defense?.[id] ?? 1;
    enemy.hp -= Math.round(damage * chain * resistance);
    enemy.flash = 0.13;
    if (id === 'frost') {
      const intensity = (0.36 + 0.10 * tower.level) * (enemy.type === 'boss' ? 0.45 : 1);
      enemy.slow = Math.max(enemy.slow, intensity);
      enemy.slowTime = 0.95 + tower.level * 0.2;
    }
  }
  game.effects.push({
    kind: 'hit', id, x, y, targetX: target.x, targetY: target.y,
    chains: id === 'spark' ? hits.slice(1).map(({ x, y }) => ({ x, y })) : [],
    life: 0.24, maxLife: 0.24,
  });
}

function finishWave(game) {
  const cleared = game.hp > 0;
  const bonus = cleared ? game.battle.bonus : 0;
  game.lastBonus = bonus;
  game.gold += bonus;
  if (cleared) game.wave++;
  game.phase = cleared ? (game.wave === levelOf(game).waves.length ? 'won' : 'prep') : 'lost';
  if (game.phase === 'won') {
    game.records[game.level] = Math.max(game.hp, game.records[game.level]);
    game.doctrineReward = game.doctrines.length < Object.keys(DOCTRINES).length;
  }
  game.battle = null;
  game.checkpoint = null;
  game.enemies = [];
}

export function tick(game, dt) {
  for (const effect of game.effects) effect.life -= dt;
  game.effects = game.effects.filter(({ life }) => life > 0);
  if (game.phase !== 'battle') return;

  const battle = game.battle;
  battle.elapsed += dt;
  while (battle.spawned < battle.queue.length && battle.queue[battle.spawned].time <= battle.elapsed) {
    const next = battle.queue[battle.spawned++];
    game.enemies.push(spawn(game, next.type, next.route));
  }
  for (const enemy of game.enemies) {
    enemy.flash = Math.max(0, enemy.flash - dt);
    enemy.slowTime -= dt;
    if (enemy.slowTime <= 0) enemy.slow = 0;
    const supported = game.enemies.some((ally) => ally !== enemy && ally.type === 'commander'
      && Math.hypot(ally.x - enemy.x, ally.y - enemy.y) <= ENEMIES.commander.aura);
    enemy.distance += ENEMIES[enemy.type].speed * (supported ? 1.2 : 1) * (1 - enemy.slow) * dt;
    Object.assign(enemy, progressOnRoute(game, enemy.distance, enemy.route));
  }
  for (const tower of game.towers) {
    tower.timer = Math.max(0, tower.timer - dt);
    if (tower.timer > 0) continue;
    const { damage, cooldown, range } = towerStats(tower);
    let target;
    for (const enemy of game.enemies) {
      const distance = Math.hypot(enemy.x - tower.x, enemy.y - tower.y);
      if (enemy.hp <= 0 || enemy.distance >= enemy.maxDistance
        || distance > range || distance < (TOWERS[tower.id].minRange ?? 0)) continue;
      if (!target || enemy.distance > target.distance) target = enemy;
    }
    if (!target) continue;
    fire(game, tower, target, damage);
    tower.timer = cooldown;
  }
  const survivors = [];
  const splitlings = [];
  for (const enemy of game.enemies) {
    const info = ENEMIES[enemy.type];
    if (enemy.hp <= 0) {
      battle.defeated++;
      game.gold += info.reward;
      game.effects.push({ kind: 'gold', x: enemy.x, y: enemy.y, amount: info.reward, life: 0.72, maxLife: 0.72 });
      if (info.splits) {
        battle.total += info.splits - 1;
        for (let child = 0; child < info.splits; child++) {
          splitlings.push(spawn(game, 'scout', enemy.route, Math.max(0, enemy.distance - child * 0.12)));
        }
      }
      continue;
    }
    if (enemy.distance < enemy.maxDistance) {
      survivors.push(enemy);
      continue;
    }
    battle.escaped++;
    game.hp = Math.max(0, game.hp - info.damage);
    game.effects.push({ kind: 'leak', x: enemy.x, y: enemy.y, amount: info.damage, life: 0.72, maxLife: 0.72 });
  }
  game.enemies = survivors.concat(splitlings);
  if (game.hp === 0 || (battle.spawned === battle.queue.length && game.enemies.length === 0)) finishWave(game);
}
