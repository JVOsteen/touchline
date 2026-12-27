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
assert.equal(AnalysisMode.games.length,22);
assert.equal(AnalysisMode.games.filter(g=>g.cuts).length,6);
const familiarity=n=>({analysis:Array(n).fill({best:4/6})});
const opener=AnalysisMode.games[0];
assert.equal(AnalysisMode.assistance('auto',familiarity(0),opener),'guided');
assert.equal(AnalysisMode.assistance('auto',familiarity(1),opener),'recognize');
assert.equal(AnalysisMode.assistance('auto',familiarity(4),opener),'analyze');
assert.equal(AnalysisMode.assistance('off',familiarity(0),opener),'analyze');
assert.equal(AnalysisMode.assistance('on',familiarity(4),opener),'guided');
for (const match of AnalysisMode.games) for(let run=0;run<4;run++) {
  const game=AnalysisMode.variant(match,run);
  if(game.cuts){
    assert.equal(game.cuts.length,3);
    assert.equal(AnalysisMode.assistance('auto',familiarity(0),game),'analyze');
    assert.ok(game.tasks.every((task,i)=>task.at>=game.cuts[i] && task.at<(game.cuts[i+1]??Infinity)));
  }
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

assert.equal(ManagerMode.matches.length,12);
// A legal plan can win every fixture on each of the six rematch setups.
for(let attempt=0;attempt<6;attempt++){
  const season=ManagerMode.matches.map(({clock},i)=>{
    assert.equal(clock.length,3);
    const state=ManagerMode.fresh(i,attempt);
    for(const minute of clock){
      const plan={line:0,moves:{}};
      const {players,play,targets,type}=ManagerMode.setup(state,plan);
      if(type==='press')plan.line=1;
      const before=ManagerMode.assess(state,plan);
      const buildup=ManagerMode.buildup(state,plan);
      for(const frame of buildup){
        pitch(frame.players);
        assert.ok(frame.players[frame.ball]);
      }
      assert.deepEqual(buildup.at(-1),{players:ManagerMode.setup(state,plan).players,ball:play.ball});
      plan.moves={[play.pick]:targets[0],[play.helper]:targets[1]};
      const shape=ManagerMode.setup(state,plan);
      pitch(shape.players);
      for(const [shirt,point] of Object.entries(plan.moves)){
        const from=shape.original['H'+shirt];
        assert.ok(Math.hypot(from[0]-point[0],from[1]-point[1])<=36);
      }
      const result=ManagerMode.assess(state,plan);
      assert.equal(result.grade.length,5);
      assert.ok(result.points>=before.points && result.points<=10,play.title+' '+minute);
      assert.ok([-1,0,1].includes(result.goal));
      if(result.goal)state.score[Number(result.goal<0)]++;
      state.log.push(result);
      state.line=plan.line;
    }
    return {score:state.score};
  });
  assert.equal(ManagerMode.campaign(season).points,36);
}

assert.equal(BuildMode.cases.length,6);
BuildMode.cases.forEach(([title],i)=>{
  const frame = BuildMode.start(i);
  pitch(frame.players);
  const routes = BuildMode.routes(i,[frame]);
  assert.ok(routes.length>=2,title);
  assert.equal(routes[0].cost,0,title);
  assert.ok(routes.every(route=>route.passes.length===3));
});
assert.equal(StudyMode.cases.length,18);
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
assert.deepEqual(Training.stats().counts.slice(4,7),[0,1,0]);
Training.complete({id:'analysis-02',score:4,max:6,independent:true});
Training.complete({id:'manager-0',score:21,max:30});
assert.deepEqual(Training.stats().counts.slice(4,7),[1,2,1]);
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
  assert.deepEqual(ManagerMode.openingCup(results),{played:4,finished:true,points,won:points>=10});
}

for(const [last,points] of [[[0,1],27],[[1,1],28],[[1,0],30]]){
  const season=Array.from({length:12},(_,i)=>({score:i===11?last:i<9?[1,0]:[0,1]}));
  assert.deepEqual(ManagerMode.campaign(season),{played:12,finished:true,points,won:points>=28});
}

// Saved results, hints and time between attempts distinguish recognition from practice.
const reset=()=>{saved=null;Training.init({})};
reset();
const sample=Course.path('all').filter(c=>Training.skill(c.index)==='Creating space');
assert.equal(Training.levelFor(sample[0].index),'learn');
Training.record(sample[0].index,[1,1]);
assert.equal(Training.levelFor(sample[1].index),'recognize');
for(const c of sample.slice(1,3))Training.record(c.index,[1,1]);
assert.equal(Training.levelFor(sample[3].index),'analyze');
assert.equal(Training.levelFor(sample[3].index,'on'),'learn');
assert.equal(Training.levelFor(sample[3].index,'off'),'analyze');
Training.record(a.index,[1,1],{blind:true,assisted:true});
Training.record(a.index,[1,1],{blind:true});
assert.equal(Training.stats().proof.first,0);
Training.record(b.index,[1,1],{blind:true});
assert.equal(Training.stats().proof.correct,1);
Training.record(b.index,[1,1],{blind:true});
assert.equal(Training.stats().proof.retained,0);
Training.startRead(sample[4].index,false);
Training.startRead(sample[4].index,false);
Training.record(sample[4].index,[1,1],{blind:true});
assert.equal(Training.stats().proof.first,1);
const matchTest={id:'analysis-17',score:5,max:6,extended:true};
Training.complete({...matchTest,assisted:true});
Training.complete({...matchTest,independent:true});
assert.equal(Training.stats().proof.extended,0);
const backdate=JSON.parse(saved);
backdate.sessions['analysis-17'].lastDay-=8;
backdate.log[b.index].lastDay-=8;
backdate.log[b.index].due-=8;
saved=JSON.stringify(backdate);
Training.init({});
Training.record(b.index,[1,1],{blind:true});
Training.complete({...matchTest,independent:true});
Training.complete({id:'manager-11',score:22,max:30,independent:true});
Training.init({});
assert.deepEqual(Training.stats().proof,{first:1,correct:1,retained:1,delayed:1,analysis:1,extended:1,manager:1});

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
for(let i=0;i<120;i++){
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
assert.deepEqual(StudyMode.order(),Journey.units.flat().filter(k=>String(k).startsWith('study-')).map(k=>Number(k.slice(6))));
assert.equal(StudyMode.order().length,18);
for(const [mode,count] of Object.entries({manager:12,analysis:22,study:18,build:6,drill:6})){
  for(let i=0;i<count;i++)assert.ok(seen.has(mode+'-'+i)||(mode==='manager'&&i===2),mode+' '+i);
}
console.log('22 analysis matches, 12 fixtures, 12 drills, 18 studies, adaptive prompts, delayed recall and guided progression passed.');
