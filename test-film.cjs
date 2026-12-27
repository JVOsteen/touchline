// Run with node test-film.cjs. A path argument optionally selects a different app directory.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
global.window = global;
const dir = resolve(process.argv[2] || __dirname);
for (const file of ['build-up','without-ball','final-third','foundations','klopp','ancelotti','simeone','guardiola','mourinho','ferguson','course','reads']) {
  require(resolve(dir,file+'.js'));
}
const { clips, levels, coaches, path } = Course;
const shirts = ['H','A'].flatMap(c=>Array.from({length:11},(_,i)=>c+(i+1))).sort();
const text = ['title','topic','phase','focus','question','secondQuestion','why','adjustment','trade','watch','example','source','url'];
assert.equal(clips.length,224);
assert.equal(path('all').length,224);
assert.equal(new Set(path('all').map(c=>c.index)).size,224);
assert.equal(path('foundations').length,32);
assert.equal(coaches.length,6);
assert.equal(clips[0].title,'One more angle');
assert.equal(clips[107].coach.key,'ferguson');
assert.equal(clips[107].number,32);
assert.equal(path('all')[0].title,'The widest shirt');
path('foundations').forEach((c,i)=>{
  assert.equal(c.chapter,Math.floor(i/8));
  assert.equal(c.number,i+1);
});
path('all').forEach((c,i)=>assert.equal(c.ordinal,i+1));
assert.deepEqual(levels.map((_,i)=>clips.filter(c=>c.level===i).length),[32,48,48,48,48]);
const boards=new Set(),sources=new Set();
function valid(point){
  return Array.isArray(point) && point.length===2 && point.every(Number.isFinite) &&
    point[0]>=0 && point[0]<=100 && point[1]>=0 && point[1]<=68;
}
function play(start,moves,name){
  let shape=start;
  return moves.map(frame=>{
    for (const [id,point] of Object.entries(frame.move)){
      assert.ok(shirts.includes(id)&&valid(point),name+' invalid move '+id+' '+point);
    }
    assert.ok(shirts.includes(frame.ball),name+' unknown ball carrier '+frame.ball);
    shape={...shape,...frame.move};
    return {shape,point:shape[frame.ball]};
  });
}
for (const [i,c] of clips.entries()) {
  const name=(i+1)+' '+c.title;
  assert.equal(c.index,i);
  for (const field of text)assert.ok(typeof c[field]==='string'&&c[field].trim().length,name+' missing '+field);
  assert.equal(new URL(c.url).protocol,'https:',name);
  sources.add(c.url);
  assert.deepEqual(Object.keys(c.start).sort(),shirts,name);
  assert.ok(shirts.includes(c.ball),name);
  assert.ok(c.build.length>=3&&c.finish.length>=2&&c.alternate.length>=2,name+' missing frames');
  for(const p of Object.values(c.start))assert.ok(valid(p),name+' start position');
  const build=play(c.start,c.build,name);
  const freeze=build.at(-1).shape;
  const finish=play(freeze,c.finish,name);
  const alternate=play(freeze,c.alternate,name);
  const signature=JSON.stringify(build.map(f=>[f.point,shirts.map(k=>f.shape[k])]));
  assert.ok(!boards.has(signature),name+' duplicate build');
  boards.add(signature);
  assert.ok(finish.some(f=>f.point[0]===c.answer[0]&&f.point[1]===c.answer[1]),name+' target never reached');
  if(c.coach||i>=108){
    if(c.coach)assert.ok(['H','A'].includes(c.side),name+' side');
    assert.deepEqual(c.answer,finish[0].point,name+' first target');
    assert.notEqual(c.alternate[0].ball,c.alternate.at(-1).ball,name+' alternate revealed too soon');
    const p=alternate.at(-1).point;
    assert.ok(Math.hypot(p[0]-c.answer[0],p[1]-c.answer[1])>8.25,name+' overlapping solutions');
  }
}
// Replays may change the shape or swap flanks. Actual recipients must
// still meet the transformed targets and both predictions must stay distinct.
for(const clip of clips)for(let run=0;run<4;run++){
  const c=FilmReads.variant(clip,run);
  const freeze=play(c.start,c.build,c.title).at(-1).shape;
  const outcome=play(freeze,c.finish,c.title);
  const second=play(freeze,c.alternate,c.title).at(-1).point;
  assert.ok(outcome.some(f=>f.point[0]===c.answer[0]&&f.point[1]===c.answer[1]));
  if(c.coach||c.index>=108)assert.ok(Math.hypot(second[0]-c.answer[0],second[1]-c.answer[1])>8.25,c.title+' overlapping targets');
}
for(const coach of coaches){
  const set=path(coach.key);
  assert.equal(set.length,32);
  assert.equal(new Set(set.map(c=>c.topic)).size,32);
  assert.equal(new Set(set.map(c=>c.question)).size,32);
  set.forEach((c,i)=>{assert.equal(c.level,1+Math.floor(i/8));assert.equal(c.number,i+1)});
  console.log(coach.name,set.length+' clips, '+new Set(set.map(c=>c.url)).size+' sources');
}
console.log(boards.size+' distinct sequences, '+clips.length*2+' predictions, '+sources.size+' source links.');
