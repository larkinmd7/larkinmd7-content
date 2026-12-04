import {
  COLS, ROWS, TOWERS, ENEMIES, LEVELS, levelOf, towerAt, towerStats, refundValue,
  newGame, restoreGame, saveGame, resetLevel, isUnlocked, hasTower, supplyBonus, DOCTRINES,
  build, upgrade, sell, beginWave, chooseDoctrine, tick,
} from './game.mjs?v=3';
import { createBoard, drawIcon } from './art.mjs?v=3';
import { createSaveStore } from './save-store.mjs?v=3';

const KEY = 'rubezh.campaign.v1';
const element = (id) => document.getElementById(id);
const nodes = Object.fromEntries([
  'map', 'map-count', 'map-name', 'pads', 'health', 'gold', 'wave', 'wave-button', 'battle-title', 'battle-note',
  'speed-button', 'tower-shop', 'shop-hint', 'tower-detail', 'detail-title', 'tower-stats', 'upgrade-button',
  'sell-button', 'save-status', 'forecast-title', 'forecast-count', 'wave-forecast', 'supply-amount',
  'maps-dialog', 'help-dialog', 'restart-dialog', 'doctrine-dialog', 'doctrine-list', 'campaign-list', 'toast', 'restart-title', 'confirm-restart',
].map((id) => [id, element(id)]));

function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const telegram = window.Telegram?.WebApp;
const telegramUser = telegram?.initData ? telegram.initDataUnsafe?.user?.id : null;
const cloud = telegramUser && telegram.isVersionAtLeast('6.9') ? telegram.CloudStorage : null;
const saveLabels = {
  local: 'Автосохранение',
  'local-fallback': 'Сохранено на устройстве',
  syncing: 'Синхронизация…',
  cloud: 'Сохранения в Telegram',
  unavailable: 'Сохранение недоступно',
};
const store = createSaveStore({
  local: browserStorage(),
  localKey: telegramUser ? `${KEY}.telegram.${telegramUser}` : KEY,
  cloud,
  cloudExpected: Boolean(telegramUser),
  onStatus(status) {
    const indicator = nodes['save-status'];
    setText(indicator, saveLabels[status]);
    indicator.title = saveLabels[status];
    indicator.toggleAttribute('data-error', status === 'unavailable' || status === 'local-fallback');
    indicator.toggleAttribute('data-syncing', status === 'syncing');
  },
});

let game = restoreGame(await store.load()) ?? newGame();
let selectedType = null;
let selectedPad = null;
let hoverPad = null;
let paused = false;
let speed = 1;
let messageTimer;
let pendingLevel;
let forecastKey;
let lastDisplay;
let padButtons = [];
const shopButtons = new Map();
const renderBoard = createBoard(nodes.map);

function setText(node, value) {
  if (node.textContent !== value) node.textContent = value;
}

function persist() {
  store.put(JSON.stringify(saveGame(game)));
}

function notify(message) {
  clearTimeout(messageTimer);
  setText(nodes.toast, message);
  nodes.toast.hidden = false;
  messageTimer = setTimeout(() => { nodes.toast.hidden = true; }, 2100);
}

function icon(id, type = 'tower') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = type === 'tower' ? 15 : 17;
  canvas.setAttribute('aria-hidden', 'true');
  drawIcon(canvas, id);
  return canvas;
}

function makeSpan(className, value = '') {
  const span = document.createElement('span');
  span.className = className;
  span.textContent = value;
  return span;
}

function createShop() {
  for (const [id, info] of Object.entries(TOWERS)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tower-card';
    button.style.setProperty('--tower-color', info.color);
    const name = document.createElement('strong');
    name.textContent = info.name;
    const copy = document.createElement('span');
    copy.append(name, makeSpan('tower-role', info.role));
    const cost = makeSpan('tower-cost');
    const price = document.createTextNode('');
    const coin = makeSpan('mini-icon coin');
    coin.setAttribute('aria-hidden', 'true');
    cost.append(coin, price);
    button.append(icon(id), copy, cost);
    button.addEventListener('click', () => selectType(id));
    shopButtons.set(id, { button, coin, price });
    nodes['tower-shop'].append(button);
  }
}

function createPads() {
  padButtons = levelOf(game).pads.map(([x, y], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pad';
    button.style.left = `${(x + 0.5) / COLS * 100}%`;
    button.style.top = `${(y + 0.5) / ROWS * 100}%`;
    button.addEventListener('click', () => usePad(x, y));
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') hoverPad = [x, y];
    });
    button.addEventListener('pointerleave', () => { hoverPad = null; });
    return { button, x, y, index };
  });
  nodes.pads.replaceChildren(...padButtons.map(({ button }) => button));
}

function selectType(id) {
  if (!hasTower(game, id)) return;
  if (game.phase === 'won' || game.phase === 'lost') {
    notify('Начни новую попытку, чтобы строить башни.');
    return;
  }
  selectedType = selectedType === id ? null : id;
  selectedPad = null;
  paintUi();
}

function usePad(x, y) {
  const tower = towerAt(game, x, y);
  if (tower || !selectedType) {
    selectedPad = [x, y];
    if (tower) selectedType = null;
    else notify('Выбери башню в магазине.');
    paintUi();
    return;
  }

  const result = build(game, selectedType, x, y);
  if (!result.ok) {
    notify(result.message);
    return;
  }
  selectedPad = [x, y];
  selectedType = null;
  persist();
  paintUi();
}

function clearSelection() {
  selectedPad = null;
  selectedType = null;
  paintUi();
}

function changeTower(action) {
  if (!selectedPad) return;
  const result = action(game, ...selectedPad);
  if (!result.ok) {
    notify(result.message);
    return;
  }
  if (action === sell) selectedPad = null;
  persist();
  paintUi();
}

function adjustSpeed() {
  speed = speed % 3 + 1;
  setText(nodes['speed-button'], `${speed}×`);
  nodes['speed-button'].setAttribute('aria-label', `Скорость боя, ${speed}×`);
}

function showDialog(dialog) {
  if (game.phase === 'battle') {
    paused = true;
    paintUi();
  }
  dialog.showModal();
}

function openMaps() {
  const buttons = LEVELS.map((level, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'campaign-button';
    button.disabled = !isUnlocked(game, index);
    if (index === game.level) button.setAttribute('aria-current', 'true');
    const record = game.records[index];
    const score = record === 15 ? '★★★' : record >= 8 ? '★★' : '★';
    const title = document.createElement('strong');
    title.textContent = `${index + 1}. ${level.name}`;
    button.append(title, makeSpan('mono', record ? score : button.disabled ? 'Закрыто' : `${level.waves.length} волн`));
    button.addEventListener('click', () => {
      if (game.doctrineReward && index !== game.level) {
        nodes['maps-dialog'].close();
        showDoctrineDialog();
        return;
      }
      nodes['maps-dialog'].close();
      if (index === game.level) return;
      if (game.phase === 'battle' || (game.phase === 'prep' && (game.wave || game.towers.length))) {
        requestRestart(index);
      } else {
        changeLevel(index);
      }
    });
    return button;
  });
  nodes['campaign-list'].replaceChildren(...buttons);
  showDialog(nodes['maps-dialog']);
}

function showDoctrineDialog() {
  if (!game.doctrineReward) return;
  nodes['doctrine-list'].replaceChildren(...Object.entries(DOCTRINES)
    .filter(([id]) => !game.doctrines.includes(id))
    .map(([id, doctrine]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'doctrine-card';
      const title = document.createElement('strong');
      title.textContent = doctrine.name;
      const description = document.createElement('span');
      description.textContent = doctrine.text;
      button.append(title, description);
      button.addEventListener('click', () => {
        const result = chooseDoctrine(game, id);
        if (!result.ok) return notify(result.message);
        nodes['doctrine-dialog'].close();
        persist();
        paintUi();
        if (game.level + 1 < LEVELS.length) changeLevel(game.level + 1);
        else notify('Доктрина добавлена в кампанию.');
      });
      return button;
    }));
  showDialog(nodes['doctrine-dialog']);
}

function requestRestart(level = game.level) {
  if (game.doctrineReward) {
    showDoctrineDialog();
    return;
  }
  pendingLevel = level;
  const sameLevel = level === game.level;
  setText(nodes['restart-title'], sameLevel ? 'Начать карту заново?' : 'Перейти на другую карту?');
  setText(nodes['confirm-restart'], sameLevel ? 'Начать заново' : 'Перейти');
  showDialog(nodes['restart-dialog']);
}

function changeLevel(level) {
  game = resetLevel(game, level);
  paused = false;
  hoverPad = null;
  selectedPad = null;
  selectedType = null;
  forecastKey = null;
  createPads();
  persist();
  paintUi();
}

function controlWave() {
  if (game.phase === 'won') {
    if (game.doctrineReward) {
      showDoctrineDialog();
      return;
    }
    if (game.level + 1 < LEVELS.length) changeLevel(game.level + 1);
    else openMaps();
    return;
  }
  if (game.phase === 'lost') {
    changeLevel(game.level);
    return;
  }
  if (game.phase === 'battle') paused = !paused;
  else if (beginWave(game)) {
    paused = false;
    persist();
  }
  paintUi();
}

function paintForecast() {
  const level = levelOf(game);
  const batch = level.waves[game.wave];
  const inBattle = game.phase === 'battle';
  const finished = game.phase === 'lost' || game.phase === 'won';
  const key = [game.level, game.wave, game.phase].join(':');
  if (key !== forecastKey) {
    forecastKey = key;
    const summary = new Map();
    if (!finished) {
      for (const [type, amount] of batch) {
        summary.set(type, (summary.get(type) ?? 0) + amount);
      }
    }
    const chips = [...summary].map(([type, amount]) => {
      const chip = document.createElement('div');
      chip.className = 'enemy-chip';
      chip.title = ENEMIES[type].name;
      chip.setAttribute('aria-label', `${ENEMIES[type].name}: ${amount}`);
      chip.append(icon(type, 'enemy'), makeSpan('enemy-name', ENEMIES[type].name), makeSpan('enemy-count', `×${amount}`));
      return chip;
    });
    if (finished) chips.push(makeSpan('mono', game.phase === 'won' ? 'Все волны отбиты' : 'Карта не пройдена'));
    nodes['wave-forecast'].replaceChildren(...chips);
  }
  setText(nodes['forecast-title'], inBattle ? 'Состав волны' : finished ? 'Итог боя' : 'Следующая волна');
  const total = finished ? 0 : inBattle ? game.battle.total : batch.reduce((sum, [, amount]) => sum + amount, 0);
  setText(nodes['forecast-count'], inBattle ? `${game.battle.defeated + game.battle.escaped}/${total}` : total ? String(total) : '');
  setText(nodes['supply-amount'], finished ? (game.lastBonus ? `+${game.lastBonus}` : '—')
    : `+${inBattle ? game.battle.bonus : supplyBonus(game.gold, game.doctrines)}`);
}

function paintBattleControls() {
  const level = levelOf(game);
  let title = 'Подготовка';
  let note = game.wave ? `Волна отбита · снабжение +${game.lastBonus}` : 'Выбери башню и площадку с крестом.';
  let action = `▶  Волна ${game.wave + 1}`;
  if (selectedType && game.phase === 'prep') note = `${TOWERS[selectedType].name}: выбери свободную площадку.`;
  if (game.phase === 'battle') {
    title = paused ? 'Пауза' : `Волна ${game.wave + 1} в бою`;
    note = paused ? 'Враги и башни остановлены.' : `Отбито: ${game.battle.defeated} · Прорвалось: ${game.battle.escaped}`;
    action = paused ? '▶  Продолжить' : 'Ⅱ  Пауза';
  }
  if (game.phase === 'won') {
    const next = LEVELS[game.level + 1];
    title = next ? 'Карта пройдена' : 'Кампания пройдена';
    note = next ? `Открыта карта «${next.name}»${game.level === 0 ? ' и башня «Тесла»' : ''}.` : 'Все рубежи удержаны.';
    if (game.doctrineReward) {
      note = 'Рубеж укреплён. Выбери постоянное улучшение перед следующей картой.';
      action = 'Выбрать улучшение →';
    } else action = next ? 'Следующая карта →' : 'Карты кампании';
  }
  if (game.phase === 'lost') {
    title = 'База пала';
    note = `Отбито волн: ${game.wave} из ${level.waves.length}.`;
    action = '↺  Ещё попытка';
  }
  setText(nodes['battle-title'], title);
  setText(nodes['battle-note'], note);
  setText(nodes['wave-button'], action);
  nodes['wave-button'].dataset.tone = game.phase === 'battle' && !paused ? 'battle' : '';
}

function paintUi() {
  const level = levelOf(game);
  setText(nodes['map-name'], level.name);
  setText(nodes['map-count'], `Карта ${game.level + 1} из ${LEVELS.length}`);
  setText(nodes.health, String(game.hp));
  setText(nodes.gold, String(game.gold));
  setText(nodes.wave, `${Math.min(game.wave + 1, level.waves.length)} / ${level.waves.length}`);
  for (const [id, { button, coin, price }] of shopButtons) {
    const info = TOWERS[id];
    const available = hasTower(game, id);
    button.disabled = !available;
    button.setAttribute('aria-pressed', String(id === selectedType));
    button.toggleAttribute('data-poor', game.gold < info.price);
    coin.hidden = !available;
    price.data = available ? String(info.price) : 'Карта 2';
  }
  for (const { button, x, y, index } of padButtons) {
    const tower = towerAt(game, x, y);
    button.setAttribute('aria-pressed', String(selectedPad?.[0] === x && selectedPad?.[1] === y));
    button.setAttribute('aria-label', tower
      ? `${TOWERS[tower.id].name}, уровень ${tower.level}, площадка ${index + 1}` : `Площадка ${index + 1}`);
  }

  const tower = selectedPad ? towerAt(game, ...selectedPad) : null;
  nodes['tower-detail'].hidden = !tower;
  setText(nodes['shop-hint'], selectedType ? 'Поставь на карту' : tower ? 'Башня выбрана' : 'Выбери башню');
  if (tower) {
    const info = TOWERS[tower.id];
    const cost = info.upgrades[tower.level - 1];
    const stats = towerStats(tower);
    const over = game.phase === 'won' || game.phase === 'lost';
    setText(nodes['detail-title'], `${info.name} · ур. ${tower.level}`);
    setText(nodes['tower-stats'], `Урон ${stats.damage} · радиус ${stats.range.toFixed(1)} кл.`);
    nodes['upgrade-button'].disabled = !cost || game.gold < cost || over;
    nodes['sell-button'].disabled = over;
    setText(nodes['upgrade-button'], cost ? `Улучшить · ${cost}` : 'Максимум');
    setText(nodes['sell-button'], `Продать · +${refundValue(tower)}`);
  }
  paintForecast();
  paintBattleControls();
}

element('maps-button').addEventListener('click', openMaps);
element('help-button').addEventListener('click', () => showDialog(nodes['help-dialog']));
element('restart-button').addEventListener('click', () => requestRestart());
element('cancel-restart').addEventListener('click', () => nodes['restart-dialog'].close());
nodes['confirm-restart'].addEventListener('click', () => {
  nodes['restart-dialog'].close();
  changeLevel(pendingLevel);
});
document.querySelectorAll('.dialog-close').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});
element('clear-selection').addEventListener('click', clearSelection);
nodes['upgrade-button'].addEventListener('click', () => changeTower(upgrade));
nodes['sell-button'].addEventListener('click', () => changeTower(sell));
nodes['speed-button'].addEventListener('click', adjustSpeed);
nodes['wave-button'].addEventListener('click', controlWave);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.phase === 'battle') {
    paused = true;
    paintUi();
  }
});
window.addEventListener('keydown', (event) => {
  if (event.repeat || document.querySelector('dialog[open]')) return;
  if (event.code === 'Escape') clearSelection();
  const index = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(event.code);
  if (index >= 0 && !event.metaKey && !event.ctrlKey && !event.altKey) selectType(Object.keys(TOWERS)[index]);
  if (event.code === 'Space' && event.target === document.body) {
    event.preventDefault();
    controlWave();
  }
});

document.querySelectorAll('[data-icon]').forEach((canvas) => drawIcon(canvas, canvas.dataset.icon));
createShop();
createPads();
paintUi();
if (telegramUser) {
  telegram.ready();
  telegram.expand();
}

let previousTime = performance.now();
let accumulated = 0;
const step = 1 / 60;
function frame(time) {
  const elapsed = Math.min(0.05, (time - previousTime) / 1000);
  previousTime = time;
  if (!paused) {
    accumulated += elapsed * (game.phase === 'battle' ? speed : 1);
    const previousPhase = game.phase;
    while (accumulated >= step) {
      tick(game, step);
      accumulated -= step;
    }
    if (previousPhase === 'battle' && game.phase !== 'battle') persist();
    const key = [game.phase, game.gold, game.hp, game.battle?.escaped, game.battle?.defeated].join(':');
    if (key !== lastDisplay) {
      lastDisplay = key;
      paintUi();
    }
  }
  renderBoard(game, selectedType ? hoverPad ?? selectedPad : selectedPad, selectedType, time / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
