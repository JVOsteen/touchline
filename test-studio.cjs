// Run with node test-studio.cjs. Optionally pass a different app directory.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const dir = resolve(process.argv[2] || __dirname);
global.window = global;
for (const file of ['build-up','without-ball','final-third','foundations','klopp','ancelotti',
  'simeone','guardiola','mourinho','ferguson','course','progress','build','analysis','manager','study','drills','journey']) {
  require(resolve(dir,file+'.js'));
}

function pitch(players) {
  assert.equal(Object.keys(players).length,22);
  for (const [x,y] of Object.values(players)) assert.ok(x>=0 && x<=100 && y>=0 && y<=68);
}
assert.equal(AnalysisMode.games.length,16);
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
assert.equal(PitchDrills.cases.length,6);
PitchDrills.cases.forEach((task,i)=>{
  const {players,ball}=PitchDrills.frame(i);
  pitch(players);
  assert.ok(players[ball]);
  for (const id of task.shirts||[]) assert.ok(players[id]);
  assert.ok(PitchDrills.correct(task,task.shirts||[],task.to));
  assert.ok(!PitchDrills.correct(task,[],[100,68]));
});
assert.equal(ManagerMode.campaign([{score:[1,0]},{score:[1,0]},{score:[1,0]}]).won,false);
for(const [last,points] of [[[0,1],9],[[1,1],10],[[1,0],12]]){
  const results=[[2,0],[2,1],[3,2],last].map(score=>({score}));
  assert.deepEqual(ManagerMode.campaign(results),{played:4,finished:true,points,won:points>=10});
}

// Each activity is reachable with Continue, including all the optional study stops.
const storage=new Map();
global.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
const data={best:{}};
Training.init(data);
Journey.init(data);
assert.equal(Journey.current().type,'tutorial');
Journey.track('film',{index:108,type:'tutorial'});
Journey.track('manager',{index:2,phase:2});
assert.equal(Journey.current().phase,2);
Journey.finish('manager',2);
assert.equal(Journey.current().index,108);
Journey.finish('film',108);
assert.equal(Journey.current().mode,'build');
const seen=new Set();
for(let i=0;i<70;i++){
  const {mode,index,type}=Journey.current();
  if(type==='practice')break;
  const key=mode+'-'+index;
  assert.ok(!seen.has(key),'Repeated activity '+key);
  seen.add(key);
  if(mode==='film')data.best[index]=[1,1];
  else if(mode!=='study'){
    const id=mode==='analysis'?'analysis-'+String(index+1).padStart(2,'0'):mode==='build'?'build-'+(index+1):key;
    Training.complete({id,score:1,max:1});
  }
  Journey.finish(mode,index);
}
assert.equal(seen.size,Journey.units.reduce((sum,row)=>sum+row.length-1,0)-1);
assert.equal(Journey.current().type,'practice');
assert.equal(Training.stats().drills.length,6);
console.log('16 analysis matches, 4 fixtures, 12 drills, 6 study links, campaign and guided progression passed.');
