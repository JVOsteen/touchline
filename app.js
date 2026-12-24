'use strict';

const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
const categories = ['Attacking', 'Defending', 'Transitions', 'Set Pieces', 'Laws & Game Knowledge'];
const puzzles = difficulties.flatMap(difficulty => {
  const buckets = categories.map(category => window.TOUCHLINE_PUZZLES.filter(item =>
    item.difficulty === difficulty && item.category === category));
  const longest = Math.max(...buckets.map(bucket => bucket.length));
  return Array.from({ length: longest }, (_, index) =>
    buckets.flatMap(bucket => bucket[index] ? [bucket[index]] : [])
  ).flat();
});
const puzzleNumbers = new Map(puzzles.map((item, index) => [item.id, index + 1]));
const pageSize = 6;
const letters = 'ABC';
const storeKey = 'touchline-progress-v1';
const byId = id => document.getElementById(id);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function loadProgress() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storeKey));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
  } catch {}
  return {};
}

function puzzleFromHash() {
  return puzzles.find(item => item.id === location.hash.slice(1));
}

const saved = loadProgress();
const solved = new Set(Array.isArray(saved.solved) ? saved.solved.filter(id => puzzles.some(item => item.id === id)) : []);
const pitch = byId('pitch');
const canvas = byId('trajectory');
const layer = byId('players');
const library = byId('library');
const moveOptions = byId('move-options');
const boardSelection = byId('board-selection');
const caption = byId('offline-status');
const difficultyFilter = byId('difficulty-filter');
const topicFilter = byId('topic-filter');
const search = byId('puzzle-search');

for (const level of difficulties) difficultyFilter.append(new Option(level, level));
for (const category of categories) topicFilter.append(new Option(category, category));
if (difficulties.includes(saved.difficulty)) difficultyFilter.value = saved.difficulty;
if (categories.includes(saved.category)) topicFilter.value = saved.category;

let puzzle = puzzleFromHash() ?? puzzles.find(item => item.id === saved.active) ?? puzzles[0];
const resuming = saved.active === puzzle.id;
let selected = resuming ? puzzle.options.find(option => option.id === saved.selected)?.id ?? null : null;
let wrong = selected && saved.wrong === selected && selected !== puzzle.answer ? selected : null;
let showingLesson = solved.has(puzzle.id) && (!resuming || saved.showingLesson !== false);
let previewing = false;
let hintOpen = false;
let localSaving = true;
let offlineReady = false;
let lineupPage = 0;

function updateCaption() {
  const progressText = localSaving ? 'Progress saves on this device.' : 'Progress saves for this session.';
  caption.textContent = offlineReady ? 'Ready to play offline. ' + progressText : progressText;
}

function persist() {
  if(showingLesson&&!previewing)Journey.finish('academy',puzzle.id);
  else Journey.track('academy',{index:puzzle.id,title:puzzle.title});
  try {
    localStorage.setItem(storeKey, JSON.stringify({
      active: puzzle.id, solved: [...solved], selected, wrong, showingLesson: showingLesson && !previewing,
      difficulty: difficultyFilter.value, category: topicFilter.value
    }));
  } catch {
    localSaving = false;
  }
  updateCaption();
}

function currentOption() {
  const optionId = showingLesson ? puzzle.answer : selected;
  return puzzle.options.find(option => option.id === optionId);
}

function filteredLineup() {
  const query = search.value.trim().toLowerCase();
  return puzzles.filter(item => {
    const difficulty = !difficultyFilter.value || item.difficulty === difficultyFilter.value;
    const category = !topicFilter.value || item.category === topicFilter.value;
    const searchable = [item.title, item.topic, item.category, item.difficulty, item.brief].join(' ').toLowerCase();
    return difficulty && category && (!query || searchable.includes(query));
  });
}

function pageFor(item) {
  const index = filteredLineup().indexOf(item);
  return index === -1 ? 0 : Math.floor(index / pageSize);
}

function puzzleNumber(item) {
  return String(puzzleNumbers.get(item.id)).padStart(2, '0');
}

function renderLineup() {
  byId('progress-text').textContent = solved.size + ' of ' + puzzles.length + ' solved';
  byId('progress-fill').style.width = solved.size / puzzles.length * 100 + '%';

  const matches = filteredLineup();
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  lineupPage = Math.min(lineupPage, pageCount - 1);
  const pageStart = lineupPage * pageSize;
  const onPage = matches.slice(pageStart, pageStart + pageSize);
  byId('lineup-count').textContent = matches.length
    ? (pageStart + 1) + '–' + (pageStart + onPage.length) + ' of ' + matches.length + ' puzzles'
    : 'No puzzles match these filters.';
  byId('page-status').textContent = (lineupPage + 1) + ' / ' + pageCount;
  byId('previous-page').disabled = lineupPage === 0;
  byId('next-page').disabled = lineupPage === pageCount - 1;
  document.querySelector('.lineup-pages').hidden = pageCount === 1;

  const entries = onPage.map(item => {
    const current = item.id === puzzle.id;
    const complete = solved.has(item.id);
    const entry = element('li');
    const button = element('button', 'puzzle-link');
    button.type = 'button';
    button.classList.toggle('is-solved', complete);
    button.setAttribute('aria-current', String(current));
    button.addEventListener('click', () => openPuzzle(item));
    const number = element('span', 'lineup-index', puzzleNumber(item));
    number.setAttribute('aria-hidden', 'true');
    const copy = element('span', 'lineup-copy');
    copy.append(element('strong', '', item.title), element('small', '', item.difficulty + ' · ' + item.topic));
    const status = element('span', 'lineup-status', complete ? '✓ Solved' : current ? 'Playing' : '');
    button.append(number, copy, status);
    entry.append(button);
    return entry;
  });
  byId('puzzle-list').replaceChildren(...entries);
  if (showingLesson) updateNextButton();
}

function playerPosition(node, x, y) {
  node.style.left = x + '%';
  node.style.top = y + '%';
}

function renderPitch() {
  const annotation = byId('board-context');
  annotation.replaceChildren();
  if (puzzle.context) {
    const { label, x, y } = puzzle.context;
    const marker = element('span', 'context-marker', label);
    playerPosition(marker, x, y);
    annotation.append(marker);
  }

  const pieces = puzzle.players.map(player => {
    const option = puzzle.options.find(option => option.to === player.id);
    const playable = option && !showingLesson;
    const possession = player.id === puzzle.ball;
    const piece = element(playable ? 'button' : 'span', 'player ' + player.side, String(player.number));
    const side = player.side === 'home' ? 'Your' : 'Opposition';
    piece.setAttribute('aria-label', [
      side + ' #' + player.number, player.role, possession ? 'has the ball' : '', playable ? option.label : ''
    ].filter(Boolean).join(', '));
    playerPosition(piece, player.x, player.y);
    piece.classList.toggle('possession', possession);
    piece.classList.toggle('answer', showingLesson && option?.id === puzzle.answer);
    if (playable) {
      piece.classList.add('target');
      piece.type = 'button';
      piece.dataset.option = option.id;
      piece.addEventListener('click', () => selectOption(option.id));
    } else piece.setAttribute('role', 'img');
    return piece;
  });

  const ball = element('span', 'ball');
  ball.setAttribute('aria-hidden', 'true');
  const possessor = puzzle.players.find(player => player.id === puzzle.ball);
  playerPosition(ball, possessor.x, possessor.y);
  layer.replaceChildren(...pieces, ball);
}

function placeBall() {
  const possessor = puzzle.players.find(player => player.id === puzzle.ball);
  const offset = pitch.clientWidth <= 520 ? 10 : 13;
  const ball = layer.querySelector('.ball');
  if (!ball) return;
  ball.style.left = 'calc(' + possessor.x + '% + ' + offset + 'px)';
  ball.style.top = 'calc(' + possessor.y + '% + ' + offset + 'px)';
}

function drawTrajectory() {
  if (puzzle.format === 'quiz') return;
  const { clientWidth: width, clientHeight: height } = pitch;
  if (!width || !height) return;
  placeBall();
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  const context = canvas.getContext('2d');
  const option = currentOption();
  if (!context || !option) return;

  context.scale(pixelRatio, pixelRatio);
  const from = puzzle.players.find(player => player.id === option.from);
  const to = puzzle.players.find(player => player.id === option.to);
  const x1 = width * from.x / 100;
  const y1 = height * from.y / 100;
  const x2 = width * to.x / 100;
  const y2 = height * to.y / 100;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const marker = width <= 520 ? 17 : 23;
  const startX = x1 + Math.cos(angle) * marker;
  const startY = y1 + Math.sin(angle) * marker;
  const endX = x2 - Math.cos(angle) * marker;
  const endY = y2 - Math.sin(angle) * marker;
  const color = showingLesson ? '#73f2ba' : wrong === selected ? '#ff695d' : '#f5f7fb';

  context.strokeStyle = color;
  context.lineWidth = showingLesson ? 3 : 2;
  context.lineCap = 'round';
  if (!showingLesson || option.kind === 'run') context.setLineDash([6, 6]);
  context.beginPath();
  context.moveTo(startX, startY);
  context.lineTo(endX, endY);
  context.stroke();
  context.setLineDash([]);
  context.beginPath();
  context.moveTo(endX - 10 * Math.cos(angle - Math.PI / 5), endY - 10 * Math.sin(angle - Math.PI / 5));
  context.lineTo(endX, endY);
  context.lineTo(endX - 10 * Math.cos(angle + Math.PI / 5), endY - 10 * Math.sin(angle + Math.PI / 5));
  context.stroke();
}

function renderChoices() {
  const quiz = puzzle.format === 'quiz';
  moveOptions.hidden = !quiz;
  boardSelection.hidden = quiz;
  if (!quiz) {
    moveOptions.replaceChildren();
    return;
  }

  const choices = puzzle.options.map((option, index) => {
    const choice = element('label', 'move-option');
    const input = element('input');
    input.type = 'radio';
    input.name = 'move';
    input.value = option.id;
    input.addEventListener('change', () => selectOption(option.id));
    const body = element('span', 'option-body');
    const letter = element('span', 'option-letter', letters[index]);
    letter.setAttribute('aria-hidden', 'true');
    const description = element('span', 'option-copy');
    description.append(element('strong', '', option.label), element('small', '', option.detail));
    body.append(letter, description);
    choice.append(input, body);
    return choice;
  });
  moveOptions.replaceChildren(element('legend', 'sr-only', 'Choose an option'), ...choices);
}

function updateChoices() {
  moveOptions.querySelectorAll('input').forEach(input => {
    input.checked = input.value === selected;
    input.closest('label').classList.toggle('tried', wrong === input.value);
  });
  layer.querySelectorAll('[data-option]').forEach(piece => {
    const active = piece.dataset.option === selected;
    piece.classList.toggle('selected', active);
    piece.classList.toggle('tried', piece.dataset.option === wrong);
    piece.setAttribute('aria-pressed', String(active));
  });
  if (!boardSelection.hidden) {
    const action = currentOption()?.label ?? 'Tap a ringed player on the pitch.';
    if (boardSelection.textContent !== action) boardSelection.textContent = action;
  }

  const hint = byId('hint');
  hint.hidden = !hintOpen || showingLesson;
  byId('show-hint').hidden = showingLesson;
  byId('show-hint').setAttribute('aria-expanded', String(!hint.hidden));
  byId('show-hint').textContent = hintOpen ? 'Hide hint' : 'Hint';
  const feedback = byId('move-feedback');
  const attempt = !showingLesson && puzzle.options.find(option => option.id === wrong);
  feedback.hidden = !attempt;
  byId('move-footer').hidden = !!attempt;
  if (attempt) {
    byId('miss-reason').textContent = attempt.feedback;
    Tactics.link(byId('miss-reason'));
  }
  byId('check-move').disabled = !selected || selected === wrong;
  drawTrajectory();
}

function renderLesson(justSolved) {
  const { headline, summary, reads, takeaway, source } = puzzle.lesson;
  byId('lesson').classList.toggle('preview', previewing);
  byId('lesson').classList.toggle('celebrate', justSolved);
  byId('solved-label').textContent = previewing ? 'Solution' : justSolved ? '✓ Correct!' : '✓ Solved';
  byId('solved-count').textContent = previewing
    ? 'Review only'
    : solved.size === puzzles.length ? 'Academy complete' : solved.size + ' / ' + puzzles.length + ' solved';
  byId('lesson-answer').textContent = currentOption().label;
  byId('next-puzzle').hidden = previewing;
  byId('replay-puzzle').textContent = previewing ? 'Try this puzzle' : 'Replay puzzle';
  byId('breakdown').open = false;
  byId('lesson-title').textContent = headline;
  byId('lesson-summary').textContent = summary;
  byId('lesson-takeaway').textContent = takeaway;
  const breakdown = reads.map(read => {
    const panel = element('article');
    panel.append(element('h3', '', read.title), element('p', '', read.body));
    return panel;
  });
  byId('lesson-reads').replaceChildren(...breakdown);
  const sourceLink = byId('lesson-source');
  sourceLink.textContent = source.title;
  sourceLink.href = source.url;
  for (const id of ['lesson-summary', 'lesson-reads', 'lesson-takeaway']) Tactics.link(byId(id));
}

function updateNextButton() {
  byId('next-puzzle').textContent = nextPuzzle() ? 'Next puzzle' : 'Back to lineup';
}

function render(justSolved = false) {
  const quiz = puzzle.format === 'quiz';
  byId('puzzle-number').textContent = 'Academy ' + puzzleNumber(puzzle);
  byId('puzzle-topic').textContent = puzzle.topic;
  byId('puzzle-difficulty').textContent = puzzle.difficulty;
  byId('puzzle-title').textContent = puzzle.title;
  byId('puzzle-brief').textContent = puzzle.brief;
  byId('puzzle-objective').textContent = puzzle.objective;
  byId('move-title').textContent = quiz ? 'Make your call' : 'What’s your move?';
  byId('check-move').textContent = quiz ? 'Check answer' : 'Check move';
  byId('board-card').hidden = quiz;
  if (!quiz) {
    const direction = byId('board-direction');
    const leftward = puzzle.direction === 'left';
    direction.firstChild.textContent = puzzle.defending ? 'They attack ' : 'You attack ';
    direction.querySelector('[aria-hidden]').textContent = leftward ? '←' : '→';
    direction.querySelector('.sr-only').textContent = leftward ? ' right to left' : ' left to right';
    renderPitch();
  }
  byId('hint').textContent = puzzle.hint;
  for (const id of ['puzzle-brief', 'puzzle-objective', 'hint']) Tactics.link(byId(id));
  byId('move-panel').hidden = showingLesson;
  byId('lesson').hidden = !showingLesson;
  renderChoices();
  updateChoices();
  renderLineup();
  if (showingLesson) renderLesson(justSolved);
}

function selectOption(id) {
  const isNew = id !== selected;
  selected = id;
  if (isNew) wrong = null;
  updateChoices();
  persist();
}

function focusSection(id, region = id) {
  const heading = byId(id);
  heading.focus({ preventScroll: true });
  if (id === 'puzzle-title') window.scrollTo({ top: 0, behavior: 'instant' });
  else byId(region).scrollIntoView({ block: 'nearest' });
}

function openPuzzle(item, replay = false) {
  history.replaceState(null, '', '#' + item.id);
  if (!replay && item.id === puzzle.id) {
    focusSection('puzzle-title');
    return;
  }
  puzzle = item;
  selected = null;
  wrong = null;
  hintOpen = false;
  previewing = false;
  showingLesson = solved.has(item.id) && !replay;
  lineupPage = pageFor(item);
  render();
  persist();
  focusSection('puzzle-title');
}

function nextPuzzle() {
  const lineup = filteredLineup();
  const index = lineup.indexOf(puzzle);
  return [...lineup.slice(index + 1), ...lineup.slice(0, Math.max(0, index))]
    .find(item => !solved.has(item.id));
}

function animateSolution(option) {
  if (puzzle.format === 'quiz' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const from = puzzle.players.find(player => player.id === option.from);
  const to = puzzle.players.find(player => player.id === option.to);
  const marker = element('span', 'ball');
  marker.setAttribute('aria-hidden', 'true');
  if (option.kind === 'run') marker.style.background = '#ffda3d';
  layer.append(marker);
  marker.animate([
    { left: from.x + '%', top: from.y + '%', opacity: 1 },
    { left: to.x + '%', top: to.y + '%', opacity: 1, offset: .85 },
    { left: to.x + '%', top: to.y + '%', opacity: 0 }
  ], { duration: 670, easing: 'ease-out', fill: 'forwards' }).finished.then(() => marker.remove(), () => marker.remove());
}

byId('check-move').addEventListener('click', () => {
  if (showingLesson || !selected || wrong === selected) return;
  if (selected !== puzzle.answer) {
    wrong = selected;
    hintOpen = false;
    updateChoices();
    persist();
    focusSection('miss-label', 'move-feedback');
    TouchUI.chime('miss');
    return;
  }
  const option = currentOption();
  solved.add(puzzle.id);
  showingLesson = true;
  render(true);
  animateSolution(option);
  persist();
  focusSection('solved-label', 'lesson');
  TouchUI.chime(solved.size === puzzles.length ? 'complete' : 'correct');
});
byId('retry-move').addEventListener('click', () => {
  const quiz = puzzle.format === 'quiz';
  const input = quiz ? moveOptions.querySelector('input:checked') : layer.querySelector('[aria-pressed="true"]');
  selected = wrong = null;
  updateChoices();
  persist();
  input?.focus({ preventScroll: true });
  (quiz ? moveOptions : pitch).scrollIntoView({ block: 'nearest' });
});
byId('show-solution').addEventListener('click', () => {
  // A guided review shows the move but leaves this attempt unsolved.
  previewing = true;
  showingLesson = true;
  render();
  animateSolution(currentOption());
  focusSection('solved-label', 'lesson');
});
byId('show-hint').addEventListener('click', () => {
  hintOpen = !hintOpen;
  updateChoices();
});
byId('next-puzzle').addEventListener('click', () => {
  const next = nextPuzzle();
  if (next) openPuzzle(next);
  else focusSection('library-title');
});
byId('replay-puzzle').addEventListener('click', () => openPuzzle(puzzle, true));
function updateSound() {
  const on = TouchUI.sound();
  byId('academy-sound').textContent = on ? 'Sound on' : 'Sound off';
  byId('academy-sound').setAttribute('aria-pressed', String(on));
}
byId('open-help').addEventListener('click', () => {
  updateSound();
  byId('help-dialog').showModal();
});
byId('academy-sound').addEventListener('click', () => {
  TouchUI.sound(!TouchUI.sound());
  updateSound();
});
byId('open-glossary').addEventListener('click', () => {
  byId('help-dialog').close();
  Tactics.glossary();
});
document.querySelector('.library-link').addEventListener('click', event => {
  event.preventDefault();
  library.scrollIntoView({ block: 'start' });
  byId('library-title').focus({ preventScroll: true });
});

function changeFilters() {
  lineupPage = 0;
  renderLineup();
  persist();
}

function changePage(offset) {
  lineupPage += offset;
  renderLineup();
  if (document.activeElement?.disabled) byId('lineup-count').focus();
}

byId('lineup-count').tabIndex = -1;
byId('previous-page').addEventListener('click', () => changePage(-1));
byId('next-page').addEventListener('click', () => changePage(1));
difficultyFilter.addEventListener('change', changeFilters);
topicFilter.addEventListener('change', changeFilters);
search.addEventListener('input', changeFilters);
window.addEventListener('hashchange', () => {
  const next = puzzleFromHash();
  if (next) openPuzzle(next);
});

lineupPage = pageFor(puzzle);
render();
persist();
new ResizeObserver(drawTrajectory).observe(pitch);

if ('serviceWorker' in navigator) {
  const markReady = () => {
    if (!navigator.serviceWorker.controller) return;
    offlineReady = true;
    updateCaption();
  };
  navigator.serviceWorker.addEventListener('controllerchange', markReady);
  navigator.serviceWorker.register('./sw.js').then(markReady).catch(() => {});
}
