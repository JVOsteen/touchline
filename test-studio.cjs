// Run with node test-studio.cjs. Optionally pass a different app directory.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const dir = resolve(process.argv[2] || __dirname);
global.window = global;
for (const file of ['build-up','without-ball','final-third','foundations','klopp','ancelotti',
  'simeone','guardiola','mourinho','ferguson','course','progress','build','analysis','manager','study']) {
  require(resolve(dir,file+'.js'));
}

function pitch(players) {
  assert.equal(Object.keys(players).length,22);
  for (const [x,y] of Object.values(players)) assert.ok(x>=0 && x<=100 && y>=0 && y<=68);
}
assert.equal(AnalysisMode.games.length,8);
for (const game of AnalysisMode.games) {
  const frames = AnalysisMode.build(game);
  for (const {players,ball} of frames) {
    pitch(players);
    assert.ok(players[ball]);
  }
  assert.equal(game.tasks.length,3);
  for (const task of game.tasks) {
    for (const id of task.targets) assert.ok(frames[task.at].players[id]);
    const targets = new Set(task.targets);
    assert.equal(AnalysisMode.grade(task,targets,task.to),2);
    if (task.other) assert.equal(AnalysisMode.grade(task,targets,task.other),1);
    if (task.type==='forecast') {
      const next=frames[task.at+1];
      assert.deepEqual(next.players[next.ball],task.to);
    }
  }
}

assert.equal(ManagerMode.matches.length,4);
ManagerMode.matches.forEach(({clock},i)=>{
  assert.equal(clock.length,3);
  const state = ManagerMode.fresh(i);
  for (const minute of clock) {
    const plan = {line:0,moves:{}};
    const {players,play,targets} = ManagerMode.setup(state,plan);
    pitch(players);
    const before = ManagerMode.assess(state,plan);
    plan.moves = {[play.pick]:targets[0],[play.helper]:targets[1]};
    const result = ManagerMode.assess(state,plan);
    assert.equal(result.grade.length,5);
    assert.ok(result.points>=before.points && result.points<=10,play.title+' '+minute);
    assert.ok([-1,0,1].includes(result.goal));
    if (result.goal) state.score[Number(result.goal<0)]++;
    state.log.push(result);
  }
});

assert.equal(BuildMode.cases.length,6);
BuildMode.cases.forEach(([title],i)=>{
  const frame = BuildMode.start(i);
  pitch(frame.players);
  const routes = BuildMode.routes(i,[frame]);
  assert.ok(routes.length>=2,title);
  assert.equal(routes[0].cost,0,title);
  assert.ok(routes.every(route=>route.passes.length===3));
});
assert.equal(StudyMode.cases.length,6);
for (const {source,lesson:[key,num],segment} of StudyMode.cases) {
  assert.equal(new URL(StudyMode.sources[source]).hostname,'www.uefa.com');
  assert.ok(Course.path(key)[num-1]);
  assert.ok(AnalysisMode.games[Number(segment)-1]);
}

let saved;
global.localStorage = { getItem:()=>saved, setItem:(_,value)=>{saved=value} };
Training.init({});
const read = score=>Training.complete({id:'analysis-01',title:'First read',score,max:6});
assert.equal(read(3).earned,15);
assert.equal(read(6).earned,10);
assert.equal(read(6).earned,0);
Training.init({});
assert.equal(Training.stats().xp,25);
assert.deepEqual(Training.stats().counts.slice(4),[0,1,0]);
Training.complete({id:'analysis-02',score:4,max:6});
Training.complete({id:'manager-0',score:21,max:30});
assert.deepEqual(Training.stats().counts.slice(4),[1,2,1]);
const [a,b]=Course.path('all').filter(clip=>clip.level>=3);
Training.record(a.index,[1,1]);
Training.record(a.index,[1,1],{blind:true});
assert.equal(Training.stats().counts[4],1);
Training.record(b.index,[1,1],{blind:true});
assert.equal(Training.stats().counts[4],2);
console.log('8 analysis sequences, 4 manager matches, 6 passing challenges, 6 study links and progress rules passed.');
