const assert = require('node:assert/strict');
const { resolve } = require('node:path');

global.window = global;
const directory = __dirname;
require(resolve(directory, 'fixtures.js'));
require(resolve(directory, 'engine.js'));

const pass = n => ({ kind: 'pass', n });
const run = (n, x, y) => ({ kind: 'run', n, point: { x, y } });
const shoot = { kind: 'shot' };
const defend = { kind: 'defend' };

const solutions = [
  [pass(7), pass(9), shoot],
  [pass(5), pass(11), run(9,65,28), pass(9), shoot],
  [run(8,75,35), pass(8), shoot],
  [run(2,80,22), run(5,76,39), defend],
  [pass(9), pass(11), shoot],
  [run(8,61,23), defend],
  [run(7,72,56), pass(7), shoot],
  [pass(10), run(8,75,28), pass(8), shoot],
  [run(4,88,43), run(3,90,48), defend],
  [run(9,70,57), run(8,66,43), pass(8), shoot],
  [run(5,58,30), defend],
  [pass(8), run(7,62,66), run(10,63,34), pass(10), pass(9), shoot],
];

const describe = move => move.kind === 'run' ? 'Run #' + move.n + ' to (' + move.point.x + ', ' + move.point.y + ')'
  : move.kind === 'pass' ? 'Pass to #' + move.n
  : move.kind === 'shot' ? 'Shoot'
  : 'Play attack';

assert.equal(fixtures.length, solutions.length);

for (const [index, fixture] of fixtures.entries()) {
  const moves = solutions[index];
  let state = Match.start(fixture);
  let sawDecoy = false;
  for (const [step, move] of moves.entries()) {
    const prior = JSON.stringify(state);
    const answer = Match.apply(fixture, state, move);
    assert.equal(JSON.stringify(state), prior, fixture.title + ' keeps preceding state intact');
    assert.ok(!answer.error, fixture.title + ', ' + describe(move) + ': ' + answer.error);
    if ((index === 9 && step === 0) || (index === 11 && step === 1)) {
      sawDecoy = answer.note?.includes('followed the run');
    }
    state = answer.after;
    if (step < moves.length - 1) assert.equal(state.result, null, fixture.title + ' ended at step ' + (step + 1));
  }
  assert.equal(state.result?.win, true, fixture.title + ' ' + JSON.stringify(state.result));
  if (index === 5) assert.equal(state.result.title, 'Ball won!');
  if (index === 9 || index === 11) assert.equal(sawDecoy, true, fixture.title + ' decoy moves opponent');
  console.log((index + 1) + '. ' + fixture.title + ' | ' + moves.map(describe).join(' → ') + ' | ' + state.result.title);
}
const first = fixtures[0];
const opening = Match.start(first);
assert.equal(Match.apply(first,opening,pass(9)).after.result.title,'Intercepted');
assert.equal(Match.apply(first,opening,shoot).after.result.title,'Too far out');
const lateRun = Match.apply(first,opening,run(9,88,30)).after;
assert.equal(Match.apply(first,lateRun,pass(9)).after.result.title,'Offside');
const fourth = fixtures[3];
assert.equal(Match.apply(fourth,Match.start(fourth),defend).after.result.title,'Goal conceded');
console.log('Verified turnovers, shooting range, offside and unguarded routes.');
