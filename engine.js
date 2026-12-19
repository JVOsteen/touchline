// Matchday is a deterministic, turn-based model. Positions use units on the pitch,
// independent of the viewport. Each move returns a new state and its replay path.
window.Match = (() => {
  const clamp = (n,min,max) => Math.max(min,Math.min(n,max));
  const distance = (a,b) => Math.hypot(b.x-a.x,b.y-a.y);
  const mix = (a,b,t) => ({x:a.x+(b.x-a.x)*t, y:a.y+(b.y-a.y)*t});
  const walk = (a,b,amount) => ({...a,...mix(a,b,Math.min(1,amount/(distance(a,b)||1)))});
  const roster = list => list.map(([n,x,y]) => ({n,x,y}));
  const find = (side,n) => side.find(p=>p.n===n);
  const start = f => ({
    team:roster(f.team), rivals:roster(f.rivals), passes:f.passes||0, runs:f.runs,
    ball:roster(f.defend?f.rivals:f.team)[0], keeper:{n:1,x:97,y:35}, result:null
  });
  // First player close enough to cut the line, including pressure on the receiver.
  function block(players,a,b,radius) {
    let first=null;
    for(const p of players){
      const t=clamp(((p.x-a.x)*(b.x-a.x)+(p.y-a.y)*(b.y-a.y))/(distance(a,b)**2||1),0,1);
      const at=mix(a,b,t);
      if(t>0.025 && distance(at,p)<=radius && (!first||first.t>t)) first={p,t,at};
    }
    return first;
  }
  const line = s => Math.max(s.ball.x,...s.rivals.map(p=>p.x));
  function react(f,s,target) {
    const closest=s.rivals.reduce((a,b)=>distance(a,target)<distance(b,target)?a:b);
    return s.rivals.map(p=>{
      if(f.style==='press' && distance(p,target)<30 && (p===closest || p.x<56)) {
        return walk(p,target,Math.min(8,Math.max(0,distance(p,target)-6)));
      }
      const chase = f.style==='recover' ? 5 : 0;
      const shift = clamp((target.y-p.y)*.16,-5,5);
      const next = { ...p, x:Math.min(94,p.x+chase), y:p.y+shift };
      return distance(next,target)<5?p:next;
    });
  }
  function destination(f,s,p,point) {
    return walk(p,{x:clamp(point.x,3,97),y:clamp(point.y,5,67)},f.defend?24:22);
  }
  function run(f,s,n,point) {
    if(!s.runs) return {error:'Your runs are used up. Undo a move to change the shape.'};
    const p=find(s.team,n);
    if(!p || (!f.defend&&n===s.ball.n)) return {error:'Move a teammate without the ball to create a passing option.'};
    const dest=destination(f,s,p,point);
    if(distance(p,dest)<2) return {error:'Choose a patch of grass a little farther away.'};
    if(s.team.some(q=>q.n!==n&&distance(q,dest)<4)) return {error:'That space is occupied. Give your teammates some room.'};
    if(!f.defend && s.rivals.some(q=>distance(q,dest)<3)) return {error:'A defender is standing there. Find a pocket of space.'};
    const team=s.team.map(q=>q.n===n?dest:q);
    let rivals=s.rivals;
    let marker;
    if(f.style==='mark'){
      const near=rivals.reduce((a,b)=>distance(a,p)<distance(b,p)?a:b);
      if(distance(near,p)<=10) {
        marker=near.n;
        rivals=rivals.map(q=>q===near?walk(q,{x:Math.min(94,dest.x+6),y:dest.y},17):q);
      }
    }
    const after={...s,runs:s.runs-1,team,rivals};
    const note=f.defend?'Check the routes. Green means you can stop the pass.':
      dest.x>line(after)?'That runner is offside for a forward pass. Bring the ball higher or undo the run.':
      marker?'Red #'+marker+' followed the run. Look at the space they left behind.':'The run changes the angle. Check the lane before passing.';
    return {kind:'run',from:p,to:dest,n,after,note};
  }
  function pass(f,s,n) {
    if(f.defend || !s.passes) return {error:'No passes left. Shoot now or undo to try another route.'};
    const a=s.ball,b=find(s.team,n);
    if(!b || a.n===n) return {error:'Pick another yellow shirt to pass, or drag a teammate to make a run.'};
    const cut=block(s.rivals,a,b,3.8);
    const off=b.x>line(s)+.05;
    const to=off?b:cut?cut.at:b;
    const rivals=off?s.rivals:react(f,s,b).map(p=>cut&&cut.p.n===p.n?{...p,...to}:p);
    const keeper={...s.keeper,y:35+clamp((b.y-35)*.24,-6,6)};
    const result=off?{win:false,title:'Offside',detail:'Your #'+n+' was ahead of both the ball and the second-last opponent when the pass left. Start the run from deeper.'}:
      cut?{win:false,title:'Intercepted',detail:'Red #'+cut.p.n+' stepped into the lane to #'+n+'. Change the angle with a shorter pass or pull a runner wide.'}:null;
    return {kind:'pass',from:a,to,n,after:{...s,ball:to,rivals,keeper,passes:s.passes-1,result},
      note:distance(b,{x:100,y:35})<=36?'Within range. Look for a clear path to either corner of the goal.':
        s.passes===1?'No passes left and the goal is too far away. Undo to find a closer finish.':
        f.style==='press'?'The press has followed the ball. Who is free on the other side?':'The defense has shifted. Look for an open lane toward the box.'};
  }
  function shoot(f,s,aim) {
    const a=s.ball;
    if(f.defend) return {error:'Set your defense and play out the attack.'};
    const far=distance(a,{x:100,y:35})>36;
    const angle=Math.abs(a.y-35)>15 && a.x>86;
    const options=(aim?[aim]:[28,42]).map(y=>{
      const b={x:101,y},cut=block(s.rivals,a,b,3.5);
      return {b,cut,space:Math.abs(s.keeper.y-y)};
    });
    const {b,cut,space}=options.sort((u,v)=>Number(!!u.cut)-Number(!!v.cut)||v.space-u.space)[0];
    let result={win:true,title:'Goal!'};
    let to=b,rivals=s.rivals,keeper={...s.keeper,y:s.keeper.y+Math.sign(b.y-s.keeper.y)*4};
    if(far || angle) {
      result={win:false,title:far?'Too far out':'Too tight',detail:far?'The keeper has time to read that shot. Get within the shooting arc shown on the pitch.':'From the byline there is very little goal to aim at. Look back toward the penalty spot.'};
      to=keeper;
    } else if(cut) {
      result={win:false,title:'Shot blocked',detail:'Red #'+cut.p.n+' was between the shooter and the goal. Move the ball sideways to open a better angle.'};
      to=cut.at; rivals=rivals.map(q=>q.n===cut.p.n?{...q,...to}:q);
    } else if(space<4) {
      result={win:false,title:'Saved!',detail:'The keeper was already covering that corner. Look across goal or move the ball back inside.'};
      keeper={...keeper,y:b.y}; to=keeper;
    }
    return {kind:'shot',from:a,to,after:{...s,ball:to,result,rivals,keeper}};
  }
  function routes(f,s) {
    const press=f.pressable && s.team.find(q=>distance(q,s.ball)<=5.5);
    return f.threat.map(n=>{
      const b=find(s.rivals,n);
      const cut=press?{p:press,at:s.ball,t:0}:block(s.team,s.ball,b,4.6);
      return {b,cut};
    });
  }
  function defend(f,s) {
    const lanes=routes(f,s), open=lanes.find(r=>!r.cut);
    const {cut,b}=open||lanes[0];
    const to=cut?cut.at:b;
    const team=s.team.map(p=>cut&&p.n===cut.p.n?{...p,...to}:p);
    const result=cut?{win:true,title:!cut.t?'Ball won!':'Attack stopped!',detail:'Your #'+cut.p.n+' wins the ball. All '+lanes.length+' passing routes were covered.'}:
      {win:false,title:'Goal conceded',detail:'Red #'+b.n+' had a clear route to receive and finish. Screen the red line or mark the receiver before you play the attack.'};
    const end=cut?to:{x:101,y:b.y<35?42:28};
    return {kind:'defend',from:s.ball,to:end,via:open?to:null,after:{...s,team,ball:end,result}};
  }
  function apply(f,s,move) {
    if(s.result) return {error:'This move has ended.'};
    if(move.kind==='run') return run(f,s,move.n,move.point);
    if(move.kind==='pass') return pass(f,s,move.n);
    if(move.kind==='shot') return shoot(f,s,move.aim);
    if(move.kind==='defend'&&f.defend) return defend(f,s);
    return {error:'Unknown move.'};
  }
  return {start,apply,routes,line,find,mix,distance,destination,block};
})();
