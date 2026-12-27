// A manager controls Yellow through three linked highlights. Each match is a
// teaching model. The scoring rules describe space and cover, not goal odds.
window.ManagerMode = (() => {
  const matches = [
    {title:'The comeback',club:'Vale',style:'Narrow 4-4-2',clock:[67,76,88],score:[0,1],first:'attack',goal:'Win against a narrow 4-4-2.'},
    {title:'Close it out',club:'Harbor',style:'Crosses and late runners',clock:[78,85,90],score:[2,1],first:'defend',goal:'Protect a one-goal lead.'},
    {title:'Set the trap',club:'Grove',style:'Short passing triangles',clock:[59,72,86],score:[0,0],first:'press',goal:'Win the ball high and take the lead.'},
    {title:'Beat the press',club:'Summit',style:'High pressure',clock:[71,81,89],score:[1,1],first:'build',goal:'Play through pressure and find a winner.'},
    {title:'The long diagonal',club:'Rovers',style:'Ball-side pressure',clock:[46,64,83],score:[0,0],first:'switch',goal:'Use their narrow shape against them.',protect:'recover',chase:'third'},
    {title:'The far runner',club:'Northbank',style:'Quick changes of flank',clock:[52,69,87],score:[1,0],first:'recover',goal:'Keep the lead against a shifting front line.',protect:'cross',chase:'break'},
    {title:'Beyond the marker',club:'Atlas',style:'Man marking',clock:[58,74,85],score:[0,1],first:'third',goal:'Beat the marking and come from behind.',protect:'screen',chase:'switch'},
    {title:'Cut the connection',club:'Union',style:'A roaming striker',clock:[61,75,89],score:[1,1],first:'track',goal:'Disrupt the combination and find a winner.',protect:'recover',chase:'break'},
    {title:'After the turnover',club:'City',style:'First-time passes',clock:[57,68,82],score:[0,0],first:'squeeze',goal:'Seize the initiative after losing the ball.',protect:'aerial',chase:'third'},
    {title:'The first wave',club:'Athletic',style:'Counterpressing',clock:[64,78,90],score:[1,1],first:'escape',goal:'Escape their pressure and win it late.',protect:'track',chase:'switch'},
    {title:'Under siege',club:'Ridge',style:'Direct passes',clock:[72,83,90],score:[2,1],first:'aerial',goal:'Survive a direct aerial assault.',protect:'defend',chase:'break'},
    {title:'The final push',club:'Crown',style:'A shifting back five',clock:[53,70,88],score:[0,1],first:'overlap',goal:'Overturn a deficit against five defenders.',protect:'squeeze',chase:'third'}
  ];
  // Shirt positions for one side of each setup. The opposition can switch
  // flanks or shift a line between highlights in response to the last play.
  const plays = {
    attack:{
      title:'Open the block',ball:'H6',pick:7,helper:8,
      h:[[9,34],[51,12],[40,25],[39,43],[49,55],[55,34],[68,16],[58,21],[79,35],[62,42],[69,51]],
      a:[[97,34],[84,16],[85,28],[85,40],[84,51],[68,28],[67,14],[68,40],[47,29],[48,39],[67,53]],
      points:[[77,6],[73,22],[80,35],[45,25],[45,43]],
      brief:'Red are packed into the middle. Stretch a fullback wide and send a second runner through the gap inside.',
      clue:'Try #7 near the touchline beyond the midfield line. Send #8 into the space between their fullback and center back.',
      watch:'When a winger receives wide, watch the next runner. Does the fullback have to leave a gap to reach the ball?'
    },
    defend:{
      title:'Stop the cutback',ball:'A7',pick:2,helper:6,
      h:[[4,33],[22,19],[14,31],[13,43],[20,55],[33,33],[41,15],[34,46],[54,31],[43,41],[40,56]],
      a:[[94,36],[48,10],[67,24],[68,44],[51,57],[41,30],[25,6],[28,26],[17,36],[19,49],[30,58]],
      points:[[21,10],[22,23],[13,31],[12,44],[53,29]],
      brief:'Their winger is free. Get goal side, close the cutback and keep cover across the six-yard box.',
      clue:'Move #2 out to delay the winger. Slide #6 back across the edge of the box to block the pass behind your defenders.',
      watch:'As the fullback moves wide, check who protects the space just behind the penalty spot and who stays ready to break.'
    },
    press:{
      title:'Trap the fullback',ball:'A3',pick:7,helper:8,
      h:[[19,34],[47,12],[44,26],[44,44],[45,55],[54,35],[60,18],[53,26],[77,32],[62,40],[62,54]],
      a:[[94,34],[77,7],[81,25],[84,46],[74,58],[67,28],[42,18],[66,42],[40,36],[54,49],[46,62]],
      points:[[72,12],[67,21],[78,29],[51,25],[51,44]],
      brief:'Let the pass go wide. Close the receiver, screen the ball inside and bring the back line close enough to compete.',
      clue:'Send #7 up to arrive as the pass reaches red #2. Move #8 across the inside lane to red #6. Try pushing the line up.',
      watch:'After a backpass, see whether the midfield steps with the forwards. If the back line stays deep, a pass over the press may defeat it.'
    },
    cross:{
      title:'Guard the far post',ball:'A7',pick:5,helper:8,
      h:[[4,35],[19,10],[12,27],[15,39],[25,57],[23,30],[38,17],[36,43],[53,33],[35,29],[42,54]],
      a:[[93,36],[49,10],[66,25],[65,42],[49,56],[42,32],[14,5],[29,40],[14,24],[19,34],[16,51]],
      points:[[11,48],[22,41],[13,27],[18,11],[53,33]],
      brief:'Their far winger is darting inside. Cover that run and protect the second ball at the edge of the box.',
      clue:'Tuck #5 inside the far winger. Bring #8 back to cover the space just outside the box. Hold your line.',
      watch:'As the cross starts, watch the opposite fullback. Can they see both the ball and the runner behind them?'
    },
    break:{
      title:'Break into the channel',ball:'H6',pick:7,helper:8,
      h:[[13,34],[37,12],[31,24],[31,44],[38,58],[43,32],[46,14],[40,24],[62,36],[51,41],[41,51]],
      a:[[92,34],[37,7],[66,28],[65,43],[45,57],[46,40],[27,10],[39,25],[32,39],[35,34],[29,57]],
      points:[[63,8],[55,21],[63,35],[34,26],[34,42]],
      brief:'Both red fullbacks have gone forward. Get a runner level with the last defenders and a teammate underneath for the first pass.',
      clue:'Send #7 wide but keep level with the center backs. Position #8 halfway between the ball and that run.',
      watch:'When both fullbacks push forward, watch where the first two passes go after a turnover. Which runner draws a center back away?'
    },
    screen:{
      title:'Stop the through ball',ball:'A6',pick:6,helper:8,
      h:[[10,34],[43,14],[38,26],[37,44],[42,56],[62,31],[68,9],[60,16],[77,34],[63,42],[66,58]],
      a:[[94,36],[77,10],[78,22],[78,44],[77,57],[56,34],[44,11],[65,23],[41,38],[46,26],[46,56]],
      points:[[49,34],[42,22],[35,43],[36,27],[67,50]],
      brief:'Red #6 has time to look up. Close the passer, take away the diagonal and keep cover behind you.',
      clue:'Get #6 between the ball and red #9. Move #8 across to block #10. Hold the line or drop off.',
      watch:'When the passer has time to look up, do the defenders step toward the ball or turn to protect the space behind them?'
    },
    build:{
      title:'Escape the first line',ball:'H1',pick:2,helper:8,
      h:[[6,34],[18,18],[18,28],[17,41],[20,51],[30,35],[51,10],[29,24],[56,31],[39,44],[50,55]],
      a:[[92,34],[63,17],[65,27],[64,43],[62,55],[43,29],[26,12],[44,43],[23,28],[24,41],[28,55]],
      points:[[16,6],[36,16],[50,10],[18,29],[18,41]],
      brief:'Three red shirts are pressing your keeper. Create a wide outlet, then a diagonal passing angle beyond the press.',
      clue:'Pull #2 toward the corner of your own box, close to the touchline. Move #8 beyond the nearest presser to offer the next pass.',
      watch:'Count the players pressing the goal kick. When one jumps toward the fullback, who appears behind that player?'
    },
    switch:{
      title:'Change the point of attack',ball:'H8',pick:5,helper:11,
      h:[[12,32],[62,6],[43,19],[42,39],[48,49],[52,28],[74,9],[66,18],[79,30],[70,25],[65,38]],
      a:[[96,32],[81,8],[84,21],[84,33],[78,43],[68,27],[63,11],[66,34],[46,30],[54,17],[58,41]],
      points:[[68,61],[77,45],[79,30],[43,19],[42,39]],
      brief:'Draw the fullback inside with one runner. Keep a second player wide on the far side for the switch.',
      cue:'Compare the space on each wing. Who could use the empty side?',
      clue:'Send #5 high and wide across from the ball. Hold #11 just inside the far fullback so the defender must choose.',
      watch:'Before the diagonal pass, look for the inside runner who stops the far defender sliding out early.'
    },
    recover:{
      title:'Defend the switch',ball:'A8',pick:5,helper:8,
      h:[[5,33],[19,9],[19,21],[16,35],[23,40],[32,24],[38,11],[38,35],[56,27],[47,19],[42,44]],
      a:[[93,35],[39,6],[63,21],[63,39],[35,61],[48,31],[21,8],[32,14],[20,30],[35,23],[24,46]],
      points:[[26,55],[20,43],[16,34],[19,21],[56,27]],
      brief:'Red can switch to an unmarked fullback. Get close as the ball travels and cover the runner inside.',
      cue:'Follow the far fullback. Who else could get behind your defense?',
      clue:'Move #5 across to meet their fullback. Have #8 drop just inside to track the run of red #11.',
      watch:'When a diagonal is in flight, check which midfielder covers the gap left by the closing fullback.'
    },
    third:{
      title:'Play through a third player',ball:'H6',pick:9,helper:8,
      h:[[11,34],[53,8],[37,20],[38,43],[55,59],[49,37],[76,5],[57,31],[79,34],[61,48],[75,56]],
      a:[[95,34],[82,8],[81,24],[82,41],[81,56],[61,34],[54,12],[65,47],[45,26],[47,44],[58,58]],
      points:[[67,27],[74,17],[75,56],[37,20],[38,43]],
      brief:'Use a dropping forward as a wall. Release a midfielder into the space created as a defender follows.',
      cue:'Watch the marker behind your striker. Who could arrive as the striker checks short?',
      clue:'Bring #9 toward the ball between the red lines. Send #8 beyond the midfield for a layoff inside the fullback.',
      watch:'Ignore the first receiver for a moment. Which teammate starts moving before the layoff?'
    },
    track:{
      title:'Stop the third player',ball:'A6',pick:6,helper:3,
      h:[[7,34],[24,8],[26,30],[24,41],[25,55],[42,40],[50,8],[45,32],[62,35],[53,48],[47,58]],
      a:[[93,34],[59,5],[68,22],[66,43],[55,60],[50,33],[28,7],[40,17],[35,27],[35,44],[29,56]],
      points:[[33,29],[25,20],[24,41],[24,8],[62,35]],
      brief:'Pass the dropping striker on to midfield. Leave a center back free to intercept the next run.',
      cue:'Red #9 comes short. Which other player is facing forward?',
      clue:'Bring #6 goal side of red #9. Move #3 across the channel between their winger and striker, ready for #8.',
      watch:'If a striker drops, does a center back follow or hand the player over to a midfielder? Watch the next run.'
    },
    squeeze:{
      title:'Press after losing it',ball:'A6',pick:8,helper:7,
      h:[[16,35],[52,8],[42,22],[41,43],[51,56],[55,36],[73,5],[72,33],[81,28],[71,49],[77,58]],
      a:[[94,33],[80,10],[83,23],[82,42],[80,55],[65,22],[52,10],[60,42],[47,31],[45,45],[56,59]],
      points:[[62,25],[59,16],[55,36],[42,22],[41,43]],
      brief:'The ball has just turned over. Pressure the new carrier, close the first exit and leave cover for the long pass.',
      cue:'Who can reach the ball before the next pass? Check the escape route.',
      clue:'Move #8 between red #6 and your goal. Drop #7 across the pass to their winger. Keep the back line behind the striker.',
      watch:'After a loss, watch the second player to react. Do they chase the ball or close the first passing lane?'
    },
    escape:{
      title:'Escape a counterpress',ball:'H6',pick:3,helper:8,
      h:[[6,33],[24,6],[20,32],[21,44],[30,56],[34,22],[57,7],[47,15],[62,36],[42,46],[56,57]],
      a:[[91,34],[62,9],[67,27],[66,42],[61,57],[46,37],[37,12],[52,46],[32,30],[39,25],[33,51]],
      points:[[24,15],[44,30],[62,36],[21,44],[42,46]],
      brief:'Red have surrounded the ball after losing it. Offer one safe release behind the ball and a diagonal out.',
      cue:'Which side of the nearest three reds is unguarded?',
      clue:'Pull #3 toward the near touchline for a short release. Move #8 beyond red #10, toward the center circle.',
      watch:'After a regain, count the touches before the ball leaves the congested area. Who makes the escape possible?'
    },
    aerial:{
      title:'Win the second ball',ball:'A4',pick:3,helper:6,
      h:[[9,34],[38,8],[40,17],[34,43],[39,55],[51,34],[61,8],[52,17],[66,32],[63,44],[53,59]],
      a:[[93,34],[63,10],[72,24],[70,46],[63,58],[59,32],[42,7],[50,20],[39,27],[40,38],[39,54]],
      points:[[36,26],[31,34],[34,43],[38,8],[66,32]],
      brief:'Contest the long ball into their striker. Put a midfielder where a flick or knockdown could fall.',
      cue:'Watch the players nearest red #9. Where might a glancing header land?',
      clue:'Get #3 goal side of red #9. Recover #6 just behind the duel and leave the second center back in cover.',
      watch:'As a defender goes up for a header, look for the nearest two midfielders. Who can win a loose ball?'
    },
    overlap:{
      title:'Get around the wingback',ball:'H7',pick:2,helper:10,
      h:[[10,34],[58,8],[45,20],[44,43],[57,58],[54,31],[70,17],[59,24],[81,36],[60,45],[74,55]],
      a:[[97,34],[75,12],[84,21],[85,34],[84,48],[71,31],[69,21],[69,44],[51,34],[70,55],[77,59]],
      points:[[80,6],[76,28],[81,36],[45,20],[44,43]],
      brief:'The wingback has jumped to the ball. Run past on the outside and give the byline runner a cutback option.',
      cue:'Check the space behind the wingback before deciding who enters the box.',
      clue:'Send #2 beyond the wingback, still level with the center backs. Have #10 arrive behind #9 for a low pass back.',
      watch:'When a wingback steps out, see if the nearest center back has to leave the middle. Who arrives late in that gap?'
    }
  };
  const bench = [
    {out:7,num:17,name:'Winger',info:'Holds the touchline or closes a fullback earlier.'},
    {out:8,num:18,name:'Midfielder',info:'Moves across to cover the channel or offer a passing angle.'},
    {out:10,num:19,name:'Striker',info:'Pins a defender higher up and leaves midfield.'}
  ];
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const flip=([x,y])=>[x,68-y];
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
  const shirt=(n,sub)=>sub?.out===n?sub.num:n;
  // The opponent adapts to the accepted plan. A successful trap changes
  // the next problem, while an exposed back line invites a direct attack.
  function typeOf(s){
    const last=s.log.at(-1);
    if(!last)return matches[s.match].first;
    if(s.pendingType)return s.pendingType;
    const ahead=s.score[0]>s.score[1],solid=last.kept??(last.points>=7);
    if(matches[s.match].protect)return nextPlay(s,matches[s.match],last,solid);
    if(ahead){
      if(last.type==='defend')return s.match===1?'cross':solid?'build':'cross';
      if(last.type==='cross')return solid?'break':'defend';
      if(last.type==='screen')return solid?'build':'defend';
      return ['cross','defend','screen','defend'][s.match];
    }
    if(last.type==='screen'||last.type==='cross'||last.type==='defend')return solid?'break':'attack';
    if(last.type==='build')return solid?'break':'press';
    if(last.type==='press')return solid?'attack':'screen';
    if(last.type==='break')return 'attack';
    if(last.goal>0)return 'press';
    if(last.points<7&&s.log.length===1)return 'screen';
    return 'press';
  }
  const tiers=['Guided','Observe','Independent'];
  const level=(index,assistance)=>assistance==='on'?0:assistance==='off'?2:Math.floor(index/4);
  function preview(index,assistance){
    const m=matches[index],stage=level(index,assistance);
    return {title:stage===0?m.title:'Yellow vs '+m.club,
      detail:tiers[stage]+' · Fixture '+(index+1)+' of '+matches.length+' · '+m.clock[0]+'′ · '+m.score.join(' : ')};
  }
  // The score and the way the last possession ended both matter. A team
  // breaking a press can attack in transition. A clearance alone gives red
  // time to regroup. Repeated pressure invites a different response.
  function nextPlay(s,m,last,solid){
    const lead=s.score[0]-s.score[1];
    const rematch=s.attempt%2===1;
    const repeated=type=>s.log.some(entry=>entry.type===type);
    const freshChoice=(type,other)=>repeated(type)?other:type;
    // Red can exploit a sustained high line directly, or push their
    // wingbacks up when you concede ground. Neither change is automatic.
    if(s.line>0&&(!solid||lead>0))return freshChoice('aerial','screen');
    if(s.line<0&&lead>0)return freshChoice('cross','recover');
    if(lead>0){
      if(!solid)return freshChoice(m.protect,'screen');
      if(last.type==='aerial'||last.type==='recover'||last.type==='track'||last.type==='cross'){
        return rematch?'escape':'build';
      }
      return freshChoice(m.protect,rematch?'track':'cross');
    }
    if(!solid){
      if(last.type==='squeeze'||last.type==='press')return rematch?'recover':'screen';
      if(last.type==='build'||last.type==='escape')return freshChoice('press','squeeze');
      if(lead<0||s.log.length===2)return freshChoice('squeeze','press');
      return freshChoice('track','recover');
    }
    if(last.type==='build'||last.type==='escape')return rematch?'overlap':'break';
    if(last.type==='aerial'||last.type==='track'||last.type==='recover')return rematch?'third':'break';
    if(last.type==='press'||last.type==='squeeze')return freshChoice(m.chase,'overlap');
    if(last.goal>0)return rematch?'squeeze':'press';
    return freshChoice(m.chase,rematch?'attack':'overlap');
  }
  const repeat=(s)=>s.attempt||0;
  const isMirrored=s=>!!((s.log.length+repeat(s))%2);
  const fresh=(m,attempt=0)=>({match:m,attempt,assisted:false,score:matches[m].score.slice(),log:[],line:0,sub:null,moves:{}});
  function setup(s,plan) {
    const type=typeOf(s),play=plays[type],last=s.log.at(-1);
    const mirrored=isMirrored(s);
    const players={};
    // Keep one layout throughout a plan, its replay and a saved game. On
    // return visits vary the defensive line, distances and side together.
    const offset=[0,-3,3,0,2,-2][repeat(s)%6];
    const orient=([x,y])=>{
      const shift=offset*Math.max(0,Math.min(1,(x-10)/14,(90-x)/14));
      const pos=[x+shift,y];
      return mirrored?flip(pos):pos;
    };
    const sub=plan.sub;
    play.h.forEach((p,i)=>{
      const n=i+1;
      let [x,y]=p;
      if(n>=2&&n<=5)x=clamp(x+plan.line*7,6,92);
      if(sub?.out===n){
        if(n===7)[x,y]=play.pick===7?play.points[0]:play.helper===7?play.points[1]:({defend:[33,11],build:[51,6],cross:[43,9],screen:[62,7]})[type]||[65,7];
        if(n===8)[x,y]=play.pick===8?play.points[0]:play.helper===8?play.points[1]:[x,y];
        if(n===10)[x,y]=({attack:[80,46],defend:[56,49],press:[75,49],build:[53,44],cross:[54,44],break:[64,46],screen:[70,48]})[type]||(play.helper===10?play.points[1]:[Math.min(80,x+8),y]);
      }
      players['H'+n]=orient([x,y]);
    });
    play.a.forEach((p,i)=>players['A'+(i+1)]=orient(p));
    if(last){
      // The next highlight starts after the opposition's tactical response.
      const slide=last.points>=7?4:2;
      const move=(n,x,y)=>players['A'+n]=orient([x,y]);
      if(type==='defend'){move(11,20,58-slide);move(8,26,25)}
      if(type==='press'){move(2,78,6);move(6,65+slide,30);move(10,53,34)}
      if(type==='build'){move(7,23,15);move(8,42-slide,43);move(6,45,25)}
      if(type==='attack'){move(7,68,14+slide);move(8,66,39);move(2,84,19)}
    }
    const original={...players};
    for(const [n,p] of Object.entries(plan.moves))players['H'+n]=p;
    return {players,type,play,original,targets:play.points.map(orient),mirrored,orient};
  }
  // Three passes before each decision. Off-ball runners and the carrier
  // converge on the exact starting frame used by the coaching board.
  const buildups={
    attack:['H4 H5 H4',{H7:[56,6],H8:[49,27],A2:[79,8],A7:[61,6]}],
    defend:['A3 A6 A2',{A7:[40,9],A8:[42,35],A9:[28,40],H2:[32,15]}],
    press:['A4 A3 A1',{A3:[88,33],A2:[84,13],A6:[73,37],H9:[68,37]}],
    build:['H6 H4 H3',{H3:[26,31],H4:[26,45],A9:[36,25],A10:[39,44],A7:[40,9]}],
    cross:['A6 A8 A2',{A7:[31,6],A9:[25,30],A11:[32,62],A10:[32,39]}],
    break:['A5 A8 A6',{A2:[52,9],A5:[58,54],A8:[52,25],H6:[32,35]}],
    screen:['A4 A8 A3',{A10:[57,31],A9:[54,42],A6:[70,37],H6:[52,34]}],
    switch:['H6 H2 H7',{A5:[78,59],A8:[62,46],A11:[53,55],A6:[66,34],H11:[62,48]}],
    recover:['A6 A2 A7',{H5:[23,54],H8:[37,46],A5:[50,54],A11:[37,51]}],
    third:['H4 H10 H4',{A3:[78,36],A6:[58,45],H8:[50,24],H9:[75,42]}],
    track:['A4 A10 A8',{A9:[29,35],A8:[52,26],A6:[57,40],H3:[26,23]}],
    squeeze:['H2 H7 H8',{H8:[56,25],H7:[62,9],A6:[74,31],A7:[64,11]}],
    escape:['A2 A7 A10',{A7:[52,12],A10:[48,38],A9:[46,31],H6:[31,35]}],
    aerial:['A1 A3 A1',{A9:[54,34],A10:[55,40],A4:[80,36],H3:[49,22]}],
    overlap:['H4 H6 H8',{A2:[83,12],A7:[65,29],H7:[60,14],H2:[45,8]}]
  };
  function buildup(s,plan){
    const {players,play,orient,type}=setup(s,{...plan,moves:{}});
    const [start,runs]=buildups[type];
    return [...start.split(' '),play.ball].map((ball,i)=>{
      const frame={...players};
      for(const [id,from] of Object.entries(runs)){
        const origin=orient(from);
        frame[id]=players[id].map((v,j)=>v+(origin[j]-v)*(3-i)/3);
      }
      return {players:frame,ball};
    });
  }
  // Each factor is graded independently. Any outfield shirt can do a job.
  // One shirt cannot simultaneously press the ball and cover inside.
  function assess(s,plan){
    const {players,type,play,targets,orient,mirrored}=setup(s,plan);
    const behind=s.score[0]<s.score[1];
    const available=Object.keys(players).filter(k=>k[0]==='H'&&k!=='H1'&&k!==play.ball);
    const assigned=new Set();
    const role=(target,r1,r2)=>{
      const rank=available.filter(id=>!assigned.has(id)).sort((a,b)=>dist(players[a],target)-dist(players[b],target));
      const id=rank[0],gap=dist(players[id],target);
      assigned.add(id);
      return {id,value:gap<=r1?2:gap<=r2?1:0};
    };
    const map=p=>mirrored?flip(p):p;
    const inside=(x1,x2,y1,y2)=>available.filter(id=>{
      const [x,y]=map(players[id]);return x>=x1&&x<=x2&&y>=y1&&y<=y2;
    });
    // In possession, both wings are viable. An overlap that pins the fullback
    // and an underlapping midfielder score on the same positional principles.
    const either=type==='attack'||type==='build';
    const flankQuality=side=>[0,1].reduce((v,i)=>{
      const t=side?flip(targets[i]):targets[i];
      return v+Math.min(...available.map(id=>dist(players[id],t)));
    },0);
    const switched=either&&flankQuality(true)+.05<flankQuality(false);
    const target=i=>switched?flip(targets[i]):targets[i];
    const point=(x,y)=>orient([x,switched?68-y:y]);
    const grade=[];
    const add=(name,n,yes,no)=>{
      const value=clamp(n,0,2);
      grade.push({name,value,text:value===2?yes:no});
    };
    const num=id=>'#'+shirt(+id.slice(1),plan.sub);
    let a,b,c,goal=0,path,explanation;
    const cover=inside(27,54,17,51).length;
    if(type==='attack'){
      a=role(target(0),8,13);b=role(target(1),8,14);c=role(target(2),10,18);
      const offside=[a,b,c].filter(r=>players[r.id][0]>players.A3[0]);
      offside.forEach(r=>r.value=0);
      add('Width',a.value,num(a.id)+' pulls the fullback away.','Get wide beyond midfield, level with the back line or behind the ball.');
      add('Penetration',b.value,num(b.id)+' can run inside the fullback.','Offer a second route between the fullback and center back.');
      add('Box threat',c.value,num(c.id)+' pins a center back.','Leave an onside runner close to the penalty area.');
      add('Counter cover',cover,'Two central players can defend the first clearance.','Keep two central players behind #6 to slow a counter.');
      const extra=inside(target(1)[0]-.1,players.A3[0],20,48).length;
      add('Match risk',behind?(extra>=2?2:1):(cover>=2&&plan.line<=0?2:1),
        behind?'An extra runner gives you a chance to equalize.':'The line has room to defend a long pass.',
        behind?'A goal down, you can send another runner into the box.':'A high line risks a break through the middle.');
      const clean=a.value===2&&b.value===2&&c.value>=1;
      const marker=switched?'A5':'A2',wide=switched?'A11':'A7';
      if(clean){
        goal=1;
        path=[[a.id,{[marker]:point(82,10)}],[b.id,{[b.id]:point(83,22),[marker]:point(81,8)}],
          [c.id,{[c.id]:point(91,33),A3:point(86,27)}],['HGoal',{}]];
        explanation=num(a.id)+' pulls a defender wide. '+num(b.id)+' attacks the gap and cuts it back for '+num(c.id)+'.';
      }else if(cover<2&&a.value<2){
        goal=-1;path=[[wide,{}],['A9',{A9:point(39,30)}],['A9',{A9:point(24,33)}],['AGoal',{}]];
        explanation='The pass is cut out. Red #9 breaks through your depleted cover before the midfield can recover.';
      }else if(a.value===2){
        path=[[a.id,{[marker]:point(81,10)}],[marker,{}],[wide,{}]];
        explanation=num(a.id)+' receives wide, but the next run is missing. The fullback blocks the delivery.';
      }else{
        path=[['A6',{A6:point(65,31)}],['A9',{}],['H3',{}]];
        explanation='Red stay narrow and intercept the central feed. Your cover wins the next pass.';
      }
      if(offside.length)explanation+=' '+offside.map(r=>num(r.id)).join(', ')+' started beyond the last outfield defender.';
    }else if(type==='defend'){
      a=role(target(0),7,11);b=role(target(1),7,12);c=role(target(2),7,12);
      const far=role(target(3),8,13),outlet=role(target(4),15,25);
      add('Delay',a.value,num(a.id)+' slows the cross.','Get between the winger and goal before the delivery.');
      add('Cutback',b.value,num(b.id)+' protects the pass back inside.','Cover the gap behind the player closing the ball.');
      add('Near post',c.value,num(c.id)+' stays between the runner and goal.','Keep a player in front of the nearest goal threat.');
      add('Far post',far.value,num(far.id)+' protects the back post.','Track the runner on the far side of the goal.');
      add('Exit route',outlet.value,num(outlet.id)+' offers a way out.','Leave a forward high to keep the ball after a clearance.');
      if(a.value+b.value<2||c.value+far.value<2){
        goal=-1;
        const runner=c.value<far.value?'A9':'A10';
        const cut=a.value+b.value<2;
        path=[['A7',{A7:orient([16,7])}],[cut?'A8':runner,{[cut?'A8':runner]:orient(cut?[21,22]:[10,37])}],['AGoal',{}]];
        explanation=cut?'Red reach the byline. The cutback finds #8 arriving unmarked through the gap.':'The cross finds a runner free in front of goal. Your back line left too much space behind it.';
      }else if(b.value===2&&a.value===2){
        path=[['A7',{A7:orient([20,5]),[a.id]:orient([19,11])}],[b.id,{}],[outlet.value===2?outlet.id:'A6',{}]];
        explanation=num(a.id)+' delays the winger and '+num(b.id)+' reads the cutback. '+(outlet.value===2?num(outlet.id)+' gives the defense a breather.':'Red collect the clearance and keep up the pressure.');
      }else{
        path=[['A7',{A7:orient([16,7])}],[c.id,{}],['A6',{}]];
        explanation='Red get the delivery away. '+num(c.id)+' clears at the near post, but red collect the second ball.';
      }
    }else if(type==='press'){
      a=role(target(0),7,11);b=role(target(1),6,12);c=role(target(2),8,14);
      const high=inside(48,58,19,49).filter(id=>['H2','H3','H4','H5'].includes(id)).length;
      const anchor=inside(42,58,21,47).filter(id=>!assigned.has(id)).length;
      add('Trigger',a.value,num(a.id)+' arrives as the fullback receives.','Start close enough to jump as the ball travels wide.');
      add('Inside lane',b.value,num(b.id)+' blocks the pass into red #6.','Screen the return inside instead of sending two players wide.');
      add('Return pass',c.value,num(c.id)+' closes the way back to #3.','Keep a forward in reach of the passing center back.');
      add('High line',high,'The back line steps up to compete for clearances.','Close the gap between the back line and the press.');
      add('Cover',anchor,'A central pair can cover if red escape.','Keep cover between their forward and your goal.');
      if(a.value===2&&b.value===2&&c.value===2&&high>=2){
        goal=1;
        path=[['A2',{[a.id]:orient([74,12])}],[b.id,{[b.id]:orient([70,20])}],[c.id,{[c.id]:orient([84,30])}],['HGoal',{}]];
        explanation=num(a.id)+' forces the inside ball. '+num(b.id)+' reads it and releases '+num(c.id)+' before red can reset.';
      }else if(a.value+b.value<2&&high>=2){
        goal=-1;
        path=[['A2',{}],['A6',{}],['A9',{A9:orient([31,36])}],['A9',{A9:orient([15,34])}],['AGoal',{}]];
        explanation='Red #6 turns freely. The next ball runs behind your high line and #9 is clear.';
      }else if(a.value===2&&b.value===2){
        path=[['A2',{}],['A9',{A9:orient([48,34])}],['A8',{}]];
        explanation='You force red to play long, but they win the second ball. The trap needs support behind it.';
      }else{
        path=[['A2',{}],['A6',{}],['A8',{}]];explanation='Red escape through midfield before the second presser can help.';
      }
    }else if(type==='cross'){
      const far=role(target(0),6,10),edge=role(target(1),6,11),near=role(target(2),6,10);
      const pressure=role(target(3),7,12),outlet=role(target(4),13,23);
      add('Far post',far.value,num(far.id)+' gets goal side of the far winger.','Bring the weak-side defender inside the far winger.');
      add('Second ball',edge.value,num(edge.id)+' protects the edge of the area.','Recover a midfielder toward the likely clearance.');
      add('Near post',near.value,num(near.id)+' tracks the first run.','Keep a defender between the first runner and the goal.');
      add('Delivery',pressure.value,num(pressure.id)+' hurries the cross.','Close the crosser before the delivery.');
      add('Outlet',outlet.value,num(outlet.id)+' gives the block an exit.','Keep a forward available for the clearance.');
      if(far.value<2||near.value===0){
        goal=-1;
        const free=far.value<2;
        path=[[free?'A11':'A9',free?{A11:orient([9,45])}:{A9:orient([9,28])}],['AGoal',{}]];
        explanation=free?'Red #11 starts outside the fullback and arrives unmarked at the back post.':'Your line leaves red #9 space for the first header.';
      }else if(edge.value===0){
        path=[[far.id,{}],['A8',{A8:orient([21,40])}],['H1',{}]];
        explanation=num(far.id)+' clears the cross, but the second ball drops to red #8. Your keeper has to save.';
      }else{
        path=[[far.id,{}],[edge.id,{}],[outlet.value?outlet.id:'A6',{}]];
        explanation=num(far.id)+' beats the winger to the cross. '+num(edge.id)+' collects the clearance and '+(outlet.value?'finds the outlet.':'tries a long pass but red regain it.');
      }
    }else if(type==='break'){
      a=role(target(0),8,14);b=role(target(1),7,12);c=role(target(2),8,13);
      const offside=[a,b,c].filter(r=>players[r.id][0]>players.A3[0]);
      offside.forEach(r=>r.value=0);
      const safety=inside(24,44,19,49).length;
      const support=inside(41,60,32,51).length;
      add('Wide run',a.value,num(a.id)+' attacks the open flank.','Start wide, level with the deepest red center back.');
      add('First pass',b.value,num(b.id)+' connects the ball to the runner.','Offer a short diagonal between the ball and the runner.');
      add('Depth',c.value,num(c.id)+' occupies the second center back.','Keep an onside forward between the center backs.');
      add('Cover',safety,'Your defenders cover a turnover.','Keep two central players behind the first pass.');
      add('Support',support?2:0,'A second wave can support the finish.','Keep one midfielder free on the opposite side.');
      if(a.value===2&&b.value===2&&c.value>=1){
        goal=1;
        path=[[b.id,{}],[a.id,{[a.id]:orient([77,14]),A3:orient([71,20])}],
          [c.id,{[c.id]:orient([85,32]),A4:orient([78,40])}],['HGoal',{}]];
        explanation=num(b.id)+' releases '+num(a.id)+' beyond the fullback. As the center back moves out, '+num(c.id)+' arrives to finish.';
      }else{
        path=[['A3',{A3:orient([59,22])}],['A6',{}]];
        explanation=offside.length?'The run starts too early. '+offside.map(r=>num(r.id)).join(', ')+' moved beyond the back line, so the passer delays and loses the ball.':'Without a pair of connected runs, red recover in time to cut out the first diagonal.';
      }
    }else if(type==='screen'){
      a=role(target(0),6,10);b=role(target(1),6,10);c=role(target(2),8,12);
      const far=role(target(3),8,12),outlet=role(target(4),18,24);
      add('Pressure',a.value,num(a.id)+' screens the pass into #9.','Close from the goal side to block the forward pass.');
      add('Diagonal',b.value,num(b.id)+' cuts off #10.','Place a second player across the diagonal.');
      add('Cover',c.value,num(c.id)+' protects the central run.','Keep cover between the forward and your goal.');
      add('Depth',far.value,num(far.id)+' tracks the inside channel.','Leave room to recover if the pass gets through.');
      add('Outlet',outlet.value,num(outlet.id)+' stays ready for a counter.','Keep someone ahead of the ball.');
      if(a.value+b.value<2||c.value+far.value<2){
        goal=-1;
        path=[['A10',{A10:orient([40,24])}],['A9',{A9:orient([28,34])}],['A9',{A9:orient([15,35])}],['AGoal',{}]];
        explanation='Red #10 receives between the lines and releases #9 into the space behind your center backs.';
      }else if(a.value===2&&b.value===2){
        path=[['A10',{}],[b.id,{[b.id]:orient([44,25])}],[outlet.value?outlet.id:'A4',{}]];
        explanation=num(a.id)+' screens #9. The next pass goes toward #10, where '+num(b.id)+' steps in to intercept.';
      }else{
        path=[['A10',{}],['A7',{}],[far.id,{}]];
        explanation='Your midfield leaves a diagonal open, but '+num(far.id)+' recovers to clear the danger.';
      }
    }else if(type==='switch'||type==='third'||type==='overlap'){
      a=role(target(0),7,12);b=role(target(1),7,12);c=role(target(2),8,13);
      const line=Math.max(...Object.entries(players).filter(([id])=>id.startsWith('A')&&id!=='A1').map(([,p])=>p[0]));
      const offside=[a,b,c].filter(r=>players[r.id][0]>line);
      offside.forEach(r=>r.value=0);
      const wide=type==='switch',run=type==='overlap';
      const links=wide?
        ['Far width','Inside run','Box threat','stretches the far side.','holds the fullback inside.','Stay wide beyond midfield across from the ball.','Give the fullback a second runner inside.']:
        run?['Overlap','Cutback','Box threat','gets beyond the wingback.','arrives for the low ball back.','Run outside the winger before the line drops.','Offer a late option behind the striker.']:
        ['Layoff','Third player','Far winger','drops behind their midfield.','runs off the shoulder of the marker.','Drop into the space between lines for the first pass.','Run beyond the first receiver, inside the fullback.'];
      add(links[0],a.value,num(a.id)+' '+links[3],links[5]);
      add(links[1],b.value,num(b.id)+' '+links[4],links[6]);
      add(links[2],c.value,num(c.id)+' occupies the last defender.',wide||run?'Leave a central runner in scoring range.':'Keep a winger high to stretch the far side.');
      add('Cover',cover,'Two players can delay a counter.','Keep two players behind the attack in central areas.');
      const recycle=inside(36,64,16,50).some(id=>!assigned.has(id));
      add('Reset',recycle?2:0,'A midfielder can recycle a blocked pass.','Leave an option behind the first pass.');
      if(a.value===2&&b.value===2&&c.value){
        goal=1;
        if(wide){
          path=[['H6',{A8:orient([62,30])}],[a.id,{A5:orient([77,53])}],[b.id,{[b.id]:orient([85,45])}],[c.id,{[c.id]:orient([90,34])}],['HGoal',{}]];
          explanation='Red collapse around the ball. The switch to '+num(a.id)+' pulls the fullback out. '+num(b.id)+' slips inside and squares for '+num(c.id)+'.';
        }else if(run){
          path=[[a.id,{[a.id]:orient([86,8]),A3:orient([86,15])}],[b.id,{[b.id]:orient([83,27]),A4:orient([89,34])}],['HGoal',{}]];
          explanation=num(a.id)+' runs past the wingback. '+num(c.id)+' takes a center back toward goal, leaving '+num(b.id)+' free for the cutback.';
        }else{
          path=[[a.id,{A3:orient([72,28])}],[b.id,{[b.id]:orient([80,19])}],[b.id,{[b.id]:orient([89,26])}],['HGoal',{}]];
          explanation=num(a.id)+' drops and draws the center back. The first-time layoff frees '+num(b.id)+' to run through and finish.';
        }
      }else if(cover<2&&a.value<2){
        goal=-1;
        path=[['A6',{}],['A9',{A9:orient([36,32])}],['A9',{A9:orient([17,30])}],['AGoal',{}]];
        explanation='Red win the first pass. With little protection behind your attack, their striker breaks clear.';
      }else if(a.value===2){
        path=[[a.id,{}],[wide?'A5':'A3',{}],['A4',{}]];
        explanation=num(a.id)+' reaches the ball but the next option is missing. Red recover before a shot opens up.';
      }else{
        path=[['A6',{}],['A8',{}],['A4',{}]];
        explanation=wide?'Both wide options are too close to the crowd. Red can defend one side of the pitch.':run?'The wingback traps your winger. Nobody has run around the outside.':'The target is isolated. Red step in front of the forced pass and keep possession.';
      }
      if(offside.length)explanation+=' Check the last defender. '+offside.map(r=>num(r.id)).join(', ')+' started offside.';
    }else if(type==='recover'||type==='track'||type==='aerial'){
      a=role(target(0),6,11);b=role(target(1),6,11);c=role(target(2),8,12);
      const near=role(target(3),9,15),outlet=role(target(4),15,22);
      const wide=type==='recover',air=type==='aerial';
      const tasks=wide?['Close wide','Inside cover','meets the switch.','tracks the inside runner.','Meet the pass before their fullback turns.','Protect the lane inside your fullback.']:
        air?['First contact','Knockdown','contests the long pass.','can collect a flick on.','Challenge the striker from the goal side.','Cover the space just beyond the duel.']:
        ['Handover','Runner','picks up the dropping striker.','guards the channel behind.','Have midfield take the dropping striker.','Protect the channel for the next runner.'];
      add(tasks[0],a.value,num(a.id)+' '+tasks[2],tasks[4]);
      add(tasks[1],b.value,num(b.id)+' '+tasks[3],tasks[5]);
      add('Balance',c.value,num(c.id)+' protects the middle.','Keep the other center back between the ball and goal.');
      add('Far cover',near.value,num(near.id)+' guards the other route.','Keep a defender on the other side of the action.');
      add('Way out',outlet.value,num(outlet.id)+' offers the next pass.','Leave a forward ready for the clearance.');
      const start=wide?'A5':'A9',runner=wide?'A11':air?'A10':'A8';
      if(a.value===2&&b.value===2&&c.value){
        path=[[start,{}],[b.id,{[runner]:target(1)}],[outlet.value?outlet.id:'A6',{}]];
        explanation=wide?num(a.id)+' closes the switch and '+num(b.id)+' steps across the return inside.':
          air?num(a.id)+' contests the header. '+num(b.id)+' is first to the loose ball while red #10 is still arriving.':
          num(a.id)+' follows the dropping striker. '+num(b.id)+' stays in the channel and intercepts the layoff.';
        explanation+=outlet.value?' The ball goes straight to '+num(outlet.id)+'.':' There is no outlet and the clearance comes back.';
      }else if(a.value+b.value<3||!c.value){
        goal=-1;
        path=[[start,{}],[runner,{[runner]:orient(wide?[19,45]:air?[29,35]:[20,20])}],[runner,{[runner]:orient([12,31])}],['AGoal',{}]];
        explanation=wide?'The switch stretches your back line. Red #11 bursts inside the fullback for the finish.':
          air?'The header drops behind the duel. Red #10 reaches the loose ball with only the keeper left.':
          'Red #9 sets the ball first time. Their midfielder runs past the striker into an open channel.';
      }else{
        path=[[start,{}],[c.id,{}],['A6',{}]];
        explanation=num(c.id)+' clears the danger, but the unprotected second pass gives red another attack.';
      }
    }else if(type==='squeeze'||type==='escape'){
      const win=type==='squeeze';
      a=role(target(0),6,11);b=role(target(1),6,11);c=role(target(2),8,14);
      const safety=win?inside(30,47,17,51).length:inside(12,31,12,50).length;
      const spare=inside(38,62,36,53).some(id=>!assigned.has(id));
      add(win?'Pressure':'Release',a.value,num(a.id)+(win?' closes from goal side.':' gives a backward angle.'),win?'Get close enough to force a hurried pass.':'Offer a short outlet away from the nearest red shirts.');
      add(win?'First exit':'Pass out',b.value,num(b.id)+(win?' screens the near winger.':' offers a pass beyond the pressure.'),win?'Protect the lane from red #6 to #7.':'Arrive on the other side of the pressure.');
      add(win?'Screen':'Depth',c.value,num(c.id)+(win?' closes the pass through the middle.':' keeps the last line occupied.'),win?'Keep a midfielder behind the press.':'Leave a runner high for the next pass.');
      add('Last line',safety,'There is cover behind the ball.','Hold the line goal side of the nearest red attackers.');
      add('Balance',spare?2:0,'You have support on the opposite side.','Keep a midfielder on the far side.');
      if(a.value===2&&b.value===2&&c.value){
        if(win){
          goal=1;
          path=[[b.id,{A6:orient([63,20])}],[a.id,{[a.id]:orient([72,24])}],['H9',{H9:orient([87,31])}],['HGoal',{}]];
          explanation=num(a.id)+' rushes the pass. '+num(b.id)+' reads it, plays back inside and the striker finishes before red can reset.';
        }else{
          path=[[a.id,{A9:orient([29,25])}],[b.id,{[b.id]:orient([48,30])}],[c.id,{}]];
          explanation='The backward pass draws a second presser. '+num(b.id)+' receives beyond the crowd and finds '+num(c.id)+' with room to turn.';
        }
      }else if(safety<2||(!win&&a.value+b.value===0)){
        goal=-1;
        path=[['A10',{}],['A9',{A9:orient([24,33])}],['A9',{A9:orient([15,31])}],['AGoal',{}]];
        explanation=win?'The first press fails. Red #10 finds the striker beyond the last line.':'Red #10 steals the hurried pass and finds their striker near the penalty area.';
      }else{
        path=win?[['A7',{}],['A8',{}]]:[['H1',{}],['A3',{}]];
        explanation=win?'The nearest players cannot close both exits. A wide pass takes the ball away from pressure.':'Red force the pass back to your keeper. There is no short option left and red win the long ball.';
      }
    }else{
      a=role(target(0),8,13);b=role(target(1),8,14);c=role(target(2),10,16);
      const deep=inside(8,23,21,47).length;
      const link=inside(26,39,24,44).length;
      add('Outlet',a.value,num(a.id)+' gives the keeper a wide pass.','Create a wide angle before the first wave of pressure.');
      add('Next pass',b.value,num(b.id)+' offers a diagonal beyond the press.','Find a second player beyond the wide presser.');
      add('Depth',c.value,num(c.id)+' pins the far line.','Keep a winger high enough to hold the defender.');
      add('Safety',deep,'Two defenders cover a short turnover.','Keep two defenders close to the keeper.');
      add('Central link',link?2:0,'A midfielder is free to collect the next pass.','Keep an option in the middle once the press turns.');
      const presser=switched?'A11':'A7';
      if(a.value===2&&b.value===2){
        path=[[a.id,{[presser]:point(21,10)}],[b.id,{}],[c.value?c.id:'H9',{}]];
        explanation='The keeper draws the first wave. '+num(a.id)+' finds '+num(b.id)+' behind the press and yellow advance with control.';
      }else if(deep<2||a.value+b.value===0){
        goal=-1;path=[['A9',{A9:point(20,27)}],['AGoal',{}]];
        explanation='The keeper tries a short pass without a safe exit. Red #9 intercepts close to goal.';
      }else{
        path=[[a.value?a.id:'H3',{}],['H1',{}],['A3',{}]];
        explanation='The short pass comes straight back. Your keeper goes long, and red win the header.';
      }
    }
    const points=grade.reduce((n,m)=>n+m.value,0);
    const kept=goal===1||(!goal&&path.at(-1)[0].startsWith('H'));
    return {type,points,grade,goal,path,explanation,switched,kept};
  }

  const storage='touchline-manager-v1';
  const fixturePoints=score=>score[0]>score[1]?3:score[0]===score[1]?1:0;
  const goalPoints=28;
  function standingsFor(results,count,target){
    const played=matches.slice(0,count).map((m,i)=>results[i]).filter(Boolean);
    const points=played.reduce((n,r)=>n+fixturePoints(r.score),0);
    const finished=played.length===count;
    return {points,played:played.length,won:finished&&points>=target,finished};
  }
  const campaign=results=>standingsFor(results,matches.length,goalPoints);
  // The original four-match title remains a permanent milestone.
  const openingCup=results=>standingsFor(results,4,10);
  const rules='Play all 12 fixtures and earn 28 points to win the league. Wins earn 3, draws 1. Your best result against each team counts. Earn 10 in the first four for the Opening Cup.';
  const questions={
    attack:'How tight are their two banks of four?',
    defend:'Look behind the first defender. Who is arriving?',
    press:'Which pass could tempt red into a trap?',
    cross:'Where can a runner arrive unseen?',
    break:'Which red defenders are ahead of the ball?',
    screen:'How much time does the passer have?',
    build:'Where does their first line leave space?'
  };
  // Honor plans saved before the campaign added new phase branches.
  function legacyPhase(s){
    const last=s.log.at(-1);
    if(!last)return matches[s.match].first;
    if(s.score[0]>s.score[1])return last.type==='defend'&&last.points>=7?'build':'defend';
    if(last.type==='build'||last.type==='press')return 'attack';
    if(last.type==='attack')return last.points>=7?'build':'press';
    return 'press';
  }
  const initialPlan=s=>({moves:{},line:s.line,sub:s.sub});
  const rating=points=>points>=9?'Excellent':points>=7?'Good':points>=5?'Risky':'Poor';
  const actionLabel={attack:'Attack',press:'Press',build:'Build',defend:'Defend',screen:'Cover',cross:'Defend',break:'Counter',switch:'Switch',recover:'Recover',third:'Combination',track:'Cover',squeeze:'Counterpress',escape:'Escape',aerial:'Second ball',overlap:'Overlap'};
  const scoreLabel=g=>g===1?'Goal for yellow!':g===-1?'Red score':'No goal';
  function open(root,api){
    const {icon,chime}=TouchUI;
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(storage))||{}}catch{}
    saved.results ||= {};
    saved.attempts ||= {};
    const nextFixture=after=>{
      const order=matches.map((m,i)=>(after+i+1)%matches.length);
      return order.find(i=>!saved.results[i])??order.find(i=>fixturePoints(saved.results[i].score)<3)??order[0];
    };
    let s,plan,picked,playback,showClue=false,stage='edit',dirty=true,subPanel=false,baseline;
    let drag=null,frames,raf,last=0,t=0,playing=false,compare=null;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el=id=>root.querySelector('#mg'+id);
    const button=(id,label,cls='')=>'<button type="button" id="mg'+id+'" class="'+cls+'">'+label+'</button>';
    const group=(cls,html)=>'<div class="'+cls+'">'+html+'</div>';
    const score=()=>s.score.map((v,i)=>v+(playback&&stage==='result'&&playback.goal===(i?-1:1)?1:0));
    root.innerHTML=`
      <div class="mg">
        <div class="mg-board">
          <div class="mg-score">
            <span class="mg-clock" id="mgClock"></span><div id="mgScore" aria-live="polite"></div>
            <button id="mgMatches" aria-haspopup="dialog">Matches ${icon('layers')}</button>
          </div>
          <canvas id="mgPitch" tabindex="0" aria-label="Manager pitch. Yellow attacks right. Choose a shirt below and use arrows to reposition."></canvas>
          <div id="mgDeck"></div>
        </div>
        <div id="mgPanel"></div>
        <dialog id="mgPicker" aria-labelledby="mgPickerTitle"><div class="bar"><h2 id="mgPickerTitle">Season</h2>
        <button id="mgClose" aria-label="Close">${icon('close')}</button></div>
        <div id="mgStandings"></div>
        <p>${rules}</p>
        <div id="mgCards"></div></dialog>
      </div>`;
    const canvas=el('Pitch'),camera=tacticalCamera(canvas);
    const picker=el('Picker'),panel=el('Panel'),deck=el('Deck');
    const redraw=()=>{dirty=true};
    function save(){
      if(stage==='final'){
        delete saved[s.match];
        saved.current=nextFixture(s.match);
      }else{
        saved.current=s.match;
        saved[s.match]={s,plan,stage,picked};
      }
      try{localStorage.setItem(storage,JSON.stringify(saved))}catch{}
    }
    function start(index,restart=false){
      const entry=restart?null:saved[index];
      const ok=entry?.s?.match===index&&entry.s.log?.length<3&&entry.plan?.moves;
      s=ok?entry.s:fresh(index,saved.attempts[index]??(saved.results[index]?1:0));
      if(ok&&s.assisted==null)s.assisted=true;
      plan=ok?entry.plan:initialPlan(s);
      if(ok&&!entry.stage)s.pendingType=legacyPhase(s);
      compare=null;
      prepare(ok?entry.picked:null);
      if(ok&&entry.stage==='result')run(true);
    }
    function prepare(selection){
      const tier=level(s.match,api.assistance);
      // Switching support later cannot turn a coached match into an unaided one.
      if(tier<2)s.assisted=true;
      picked=valid(selection)?selection:tier===0?plays[typeOf(s)].pick:0;
      showClue=false;subPanel=false;
      playback=null;playing=false;stage='edit';drag=null;baseline=null;
      edit();save();top();
      api.track?.({index:s.match,phase:s.log.length+1,title:preview(s.match,api.assistance).title});
    }
    function top(){window.scrollTo({top:0,behavior:'instant'})}
    function scoreboard(){
      const [home,away]=score();
      const m=matches[s.match],clock=m.clock[Math.min(2,s.log.length)];
      el('Clock').textContent=stage==='final'?'FT':clock+'′';
      el('Score').innerHTML='<span>Yellow</span><b>'+home+' : '+away+'</b><span>Red</span>';
    }
    function standings(){
      const {points,played,won}=campaign(saved.results);
      const cup=openingCup(saved.results);
      const badges=matches.map((m,i)=>{
        const r=saved.results[i];
        const badge=r?['L','D','','W'][fixturePoints(r.score)]:'';
        return '<span class="mg-mark mg-'+badge+'">'+(badge||i+1)+'</span>';
      });
      return '<div class="mg-campaign"><div><b>'+(won?icon('star')+' League won':played+' / '+matches.length+' fixtures')+'</b><strong>'+points+' pts · Target '+goalPoints+'</strong></div>'+
        '<progress value="'+Math.min(points,goalPoints)+'" max="'+goalPoints+'" aria-label="League points toward the title"></progress>'+
        '<div class="mg-form" aria-hidden="true">'+badges.join('')+'</div>'+
        (cup.won?'<small>'+icon('star')+' Opening Cup won · '+cup.points+' / 12 points</small>':'')+'</div>';
    }
    el('Matches').onclick=()=>{
      el('Standings').innerHTML=standings();
      const cards=el('Cards');cards.replaceChildren();
      matches.forEach((m,i)=>{
        if(i%4===0){
          const chapter=document.createElement('h3');
          chapter.textContent=['Opening Cup','Midseason','Title race'][i/4]+' · '+tiers[level(i,api.assistance)];
          cards.append(chapter);
        }
        const previous=api.previous?.('manager-'+i);
        const current=i===s.match&&stage!=='final',ongoing=saved[i]?.s;
        const card=document.createElement('button');
        const best=saved.results[i];
        const progress=ongoing?'Resume · '+(ongoing.log.length+1)+'/3':best?'Rematch':previous?previous.score+'/30':'Play';
        const label=current?'Playing':progress;
        const status=best?'<small>Best '+best.score.join(' : ')+' · '+fixturePoints(best.score)+(fixturePoints(best.score)===1?' pt':' pts')+(best.independent?' · Unaided':'')+'</small>':'';
        const name=level(i,api.assistance)===0?m.title+' · '+m.club:'Yellow vs '+m.club;
        const notes=level(i,api.assistance)<2?' · '+m.style:'';
        card.innerHTML='<span><strong>'+(i+1)+' · '+name+'</strong><small>'+m.clock[0]+'′ · '+m.score.join(' : ')+notes+'</small>'+status+'</span><b>'+label+'</b>';
        card.onclick=()=>{picker.close();if(!current)start(i)};
        cards.append(card);
      });
      picker.showModal();picker.scrollTop=0;
    };
    el('Close').onclick=()=>picker.close();
    const player=n=>shirt(n,plan.sub);
    const number=n=>'#'+player(n);
    function message(aim){
      const last=s.log.at(-1);
      if(!last)return matches[s.match].goal;
      const response={
        switch:'Red crowd the wing and leave space on the other side.',
        recover:'Red overload the side with the ball.',
        third:'Red mark your midfield tightly.',
        track:'Red pull a striker away from your back line.',
        squeeze:'Red regain in their own half.',
        escape:'Red swarm your first receiver.',
        aerial:'Red go long toward their striker.',
        overlap:'Red match your width with wingbacks.',
        attack:last.type==='press'?'Red now sit deeper and squeeze the middle.':'Red retreat into two narrow banks.',
        defend:'Red send another runner toward the far post.',
        press:'Red start short again with a spare midfielder close to the ball.',
        build:'Red step up to pressure your keeper.',
        screen:last.type==='press'&&last.goal===1?'Red now skip your first press.':'Red bypass your forwards and attack centrally.',
        cross:last.type==='defend'?'Red switch from cutbacks to early crosses.':'Red now target the back post.',
        break:last.type==='build'?'You bypassed the press. Both fullbacks are up.':'Red commit extra players and lose possession.'
      };
      const type=typeOf(s);
      if(s.line>0&&type==='aerial')return aim+' Red bypass your high line with an early long pass.';
      if(s.line<0&&type==='cross')return aim+' Your deep block gives their winger time to cross.';
      return aim+' '+response[type];
    }
    function briefing(play){
      const n=level(s.match,api.assistance);
      const m=matches[s.match];
      const deficit=s.score[1]-s.score[0];
      const aim=deficit<0?'Protect the lead.':deficit===0?'Find a winner.':deficit===1?'Chase the equalizer.':'Get a goal back.';
      const who=play.ball.startsWith('A')?'Red':'Yellow';
      const turnover=['squeeze','break','escape'].includes(typeOf(s));
      const ball=who+' #'+(who==='Red'?play.ball.slice(1):player(+play.ball.slice(1)))+(turnover?' just won the ball.':' has the ball.');
      const name=n===0||showClue?m.title:tiers[n];
      const title=n===0||showClue?play.title:who+' in possession';
      const intro=n===0||showClue?message(aim)+' '+play.brief:
        n===1?ball+' '+(play.cue||questions[typeOf(s)]):
        ball+' '+aim;
      return '<div class="mg-kicker"><span>'+name+' · vs '+m.club+'</span><span>Phase '+(s.log.length+1)+'/3</span></div>'+
        '<h2>'+title+'</h2><p class="mg-brief">'+intro+'</p>';
    }
    function valid(n){return n>=2&&n<=11&&'H'+n!==plays[typeOf(s)].ball}
    function edit(){
      const {play}=setup(s,plan);
      scoreboard();
      const moveCount=Object.keys(plan.moves).length;
      const sub=plan.sub;
      const rows=(picked?'':'<option value="0" disabled selected>Shirt</option>')+Array.from({length:10},(_,i)=>i+2).filter(valid).map(n=>
        '<option value="'+n+'"'+(picked===n?' selected':'')+'>Yellow '+number(n)+'</option>').join('');
      deck.innerHTML=`
        <div class="mg-controls">
          <select id="mgChoose" aria-label="Choose a yellow shirt">${rows}</select>
          <span id="mgCount">${moveCount}/2 moved</span>
          ${button('Hint',icon('help')+' Guide')}${button('Undo',icon('replay')+' Reset')}
        </div>`;
      el('Hint').setAttribute('aria-pressed',showClue);
      el('Choose').onchange=e=>{picked=+e.target.value;refreshPin();canvas.focus({preventScroll:true})};
      el('Undo').onclick=()=>{plan=initialPlan(s);picked=showClue||level(s.match,api.assistance)===0?play.pick:0;subPanel=false;edit();save()};
      el('Hint').onclick=()=>{
        showClue=!showClue;
        if(showClue){
          s.assisted=true;
          if(!picked)picked=play.pick;
        }
        edit();save();
      };
      let changeHtml='';
      if(subPanel){
        changeHtml=group('mg-sublist',bench.map((v,i)=>button('Sub'+i,
          '<b>#'+v.num+' for #'+v.out+'</b><span>'+v.name+'. '+v.info+'</span>')).join('')
          +(sub?button('CancelSub','Cancel the change'):''));
      }
      const prior=compare?'<div class="mg-prior">Last plan · '+compare.points+'/10 · '+scoreLabel(compare.goal)+'</div>':'';
      panel.innerHTML=`
        ${briefing(play)}
        <p id="mgInstruction" aria-live="polite"></p>
        ${showClue?'<p class="mg-clue">'+play.clue.replace(/#(\d+)/g,(_,n)=>number(+n))+'</p>':''}
        <div class="mg-actions">
          ${button('Watch','Watch buildup')}
          ${button('Run',icon('play')+' Play the phase','primary')}
        </div>
        ${prior}
        <div class="mg-choices">
          <div class="mg-kicker">Back line</div>
          <div class="mg-line" role="group" aria-label="Back line height">
            ${['Drop off','Hold','Push up'].map((l,i)=>button('Line'+i,l)).join('')}
          </div>
          ${button('Bench',icon('shuffle')+(sub?'#'+sub.num+' on for #'+sub.out+(s.sub?' · Used':' · Edit'):'Make a substitution')+'<small> '+(s.sub?'0':'1')+' left</small>')}
          ${changeHtml}
        </div>
        <details><summary>Season · Fixture ${s.match+1} of ${matches.length} · ${campaign(saved.results).points} pts</summary>
        ${standings()}<p>${rules}</p><p>Rematches change the setup. Select Matches to pick any opponent.</p></details>
        <details><summary>How to manage</summary><p>You manage yellow and attack right. Tap a yellow shirt, then a space. Dragging works too. On a keyboard, select a shirt and use the arrow keys on the pitch. Hold Shift for smaller moves.</p>
        <p>Move up to two outfield players per phase, set your line, or leave the team as it is. Your line and one permanent substitution carry over. Each new highlight resets individual positions as play shifts.</p>
        <p>With automatic help, the first four opponents include instructions. The next four give a question. In the last four you decide unaided. Use Guide anytime to see suggested runs.</p>
        <p>Each of five coaching checks earns up to two points. The scoreline follows a scripted outcome for your shape. A strong decision can still lead to a missed chance. You can try another plan before advancing.</p></details>`;
      for(let i=0;i<3;i++){
        const b=el('Line'+i);
        b.setAttribute('aria-pressed',i===plan.line+1);
        b.onclick=()=>{plan.line=i-1;edit();save()};
      }
      el('Bench').disabled=!!s.sub;
      el('Bench').setAttribute('aria-expanded',subPanel);
      el('Bench').onclick=()=>{subPanel=!subPanel;edit();if(subPanel)el('Bench').scrollIntoView({block:'start'})};
      if(subPanel){
        const change=v=>{
          if(plan.sub)delete plan.moves[plan.sub.out];
          plan.sub=v;
          if(v)delete plan.moves[v.out];
          subPanel=false;edit();save();top();
        };
        bench.forEach((v,i)=>el('Sub'+i).onclick=()=>change(v));
        if(sub)el('CancelSub').onclick=()=>change(null);
      }
      el('Watch').onclick=watch;
      el('Run').onclick=()=>run();
      refreshPin();
    }
    function refreshPin(text){
      if(stage!=='edit')return;
      const count=Object.keys(plan.moves).length;
      el('Choose').value=picked;
      el('Count').textContent=count+'/2 moved';
      el('Instruction').textContent=text||(!picked?'Drag a yellow shirt or select one and tap open grass.':count===2?'Adjust a moved shirt or play your plan.':
        count?'Choose a second shirt or play the phase.':'Tap open grass to move '+number(picked)+', or drag any yellow outfielder.');
      el('Pitch').setAttribute('aria-label',!picked?'Choose a yellow shirt below before using arrows.':'Yellow '+number(picked)+' selected. Use arrows to move, Shift for precision.');
      redraw();
    }
    function place(p){
      if(!valid(picked)||stage!=='edit')return;
      const {players,original}=setup(s,plan);
      const id='H'+picked;
      if(dist(original[id],p)<=1){
        delete plan.moves[picked];
      }else{
        if(!plan.moves[picked]&&Object.keys(plan.moves).length>=2)return refreshPin('Two moves used. Adjust a moved shirt or reset.');
        if(dist(original[id],p)>36)return refreshPin('Too far for one move. Try a closer position.');
        if(Object.entries(players).some(([other,pt])=>other!==id&&other.startsWith('H')&&dist(pt,p)<4.3))return refreshPin('Leave space between teammates. Try a nearby spot.');
        plan.moves[picked]=p;
      }
      save();refreshPin();
    }
    function point(e){
      const [x,y]=camera.point(e);
      return [clamp(Math.round(x),2,98),clamp(Math.round(y),3,65)];
    }
    canvas.onpointerdown=e=>{
      if(stage!=='edit'||!e.isPrimary||e.button!==0)return;
      const p=point(e);
      const {players}=setup(s,plan);
      const tolerance=Math.max(3.5,15/(canvas.clientWidth*.00914));
      const n=Array.from({length:10},(_,i)=>i+2).filter(valid)
        .sort((a,b)=>dist(players['H'+a],p)-dist(players['H'+b],p))[0];
      const hit=dist(players['H'+n],p)<tolerance;
      if(hit)picked=n;
      drag={id:e.pointerId,start:p,p,hit};
      canvas.setPointerCapture(e.pointerId);
      refreshPin(hit?'Yellow '+number(picked)+' selected. Tap where they should move.':null);
    };
    canvas.onpointermove=e=>{
      if(drag&&drag.id===e.pointerId){drag.p=point(e);redraw()}
    };
    canvas.onpointercancel=()=>{drag=null;redraw()};
    canvas.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      const p=point(e),d=drag;
      drag=null;
      if(!d.hit||dist(p,d.start)>3)place(p);
      redraw();
    };
    canvas.onkeydown=e=>{
      if(stage!=='edit')return;
      const k=e.key;
      if(k==='Enter'){e.preventDefault();run();return}
      if(!k.startsWith('Arrow'))return;
      e.preventDefault();
      if(!picked)return refreshPin('Choose a yellow shirt first.');
      const [x,y]=setup(s,plan).players['H'+picked];
      const step=e.shiftKey?1:3;
      place([clamp(x+step*((k==='ArrowRight')-(k==='ArrowLeft')),2,98),
        clamp(y+step*((k==='ArrowDown')-(k==='ArrowUp')),3,65)]);
    };
    function renumber(frame){
      if(!plan.sub)return frame;
      const from='H'+plan.sub.out,to='H'+plan.sub.num;
      const players={...frame.players,[to]:frame.players[from]};
      delete players[from];
      return {players,ball:frame.ball===from?to:frame.ball};
    }
    function watch(){
      stage='watch';drag=null;t=0;playing=true;last=performance.now();
      frames=buildup(s,plan).map(renumber);
      deck.innerHTML=group('mg-controls',button('Pause','Pause')+button('Back','Back to plan'));
      panel.innerHTML='<div class="mg-kicker">Before your decision</div><h2>Watch the buildup</h2><p>Follow the ball, then replay to see who moved away from it. Your changes return when the clip ends.</p>';
      el('Pause').onclick=()=>{
        playing=!playing;el('Pause').textContent=playing?'Pause':'Resume';
      };
      el('Back').onclick=endWatch;
      top();redraw();
    }
    function endWatch(){
      playing=false;stage='edit';edit();top();redraw();
    }
    function run(restore=false){
      if(stage!=='edit')return;
      const {play,players}=setup(s,plan);
      playback=assess(s,plan);stage='play';
      baseline=assess(s,initialPlan(s));
      const steps=[{players,ball:play.ball}];
      for(const [receiver,moves] of playback.path){
        const prev=steps.at(-1);
        const next={...prev.players,...moves};
        const goal=receiver==='HGoal'||receiver==='AGoal';
        const target=goal?(receiver==='HGoal'?'A1':'H1'):receiver;
        if(goal)next[target]=[target==='A1'?100:0,35];
        // Keep both blocks moving toward the next action, including players
        // without the ball. Explicit runs take priority.
        for(const [id,[x,y]] of Object.entries(next)){
          if(moves[id]||id===target||id==='H1'||id==='A1'||id===prev.ball)continue;
          const [bx,by]=next[target];
          next[id]=[clamp(x+(bx-x)*.045,2,98),clamp(y+(by-y)*.075,2,66)];
        }
        steps.push({players:next,ball:target});
      }
      frames=steps.map(renumber);t=0;last=performance.now();playing=true;
      panel.innerHTML='<div class="mg-kicker">Phase '+(s.log.length+1)+' of 3</div><h2>Plan in motion</h2><p>Watch the first pass, then the defenders who move to cover it.</p>'+button('Skip','See outcome','primary');
      deck.innerHTML=group('mg-playing','<span>Yellow attack right</span><span>Red attack left</span>');
      el('Skip').onclick=()=>finishPlay();
      top();redraw();
      if(reduce||restore)finishPlay(restore);
    }
    function finishPlay(silent=false){
      t=frames.length-1;playing=false;redraw();
      if(stage==='result'){el('Replay').textContent='Replay';return}
      stage='result';scoreboard();save();
      const {points,explanation,goal,grade}=playback;
      const style=points>=7?'good':points>=5?'risk':'bad';
      const scoreTag=rating(points)+' · '+points+'/10';
      const old=compare||baseline;
      if(!silent)chime(goal===1?'complete':goal===-1?'miss':points>=7?'correct':'close');
      deck.innerHTML='<div class="mg-controls"><span class="mg-tag '+style+'">'+scoreTag+'</span>'+button('Replay','Replay')+button('Retry','Try another plan')+'</div>';
      el('Replay').onclick=()=>{
        if(playing){playing=false;el('Replay').textContent='Resume'}
        else{if(t===frames.length-1)t=0;last=performance.now();playing=true;el('Replay').textContent='Pause'}
      };
      el('Retry').onclick=()=>{
        s.assisted=true;compare=playback;stage='edit';playing=false;playback=null;subPanel=false;edit();save();top();
      };
      const next=s.log.length===2?'Full time':'Next phase · '+matches[s.match].clock[s.log.length+1]+'′';
      panel.innerHTML=`
        <div class="mg-kicker"><span>Phase ${s.log.length+1} of 3</span><span>${actionLabel[playback.type]}</span></div>
        <h2 aria-live="polite">${goal?scoreLabel(goal):playback.kept?'Yellow have the ball':'Red have the ball'}</h2>
        <p class="mg-brief">${explanation}</p>
        ${button('Next',next+' '+icon('arrow'),'primary')}
        <div class="mg-breakdown">
          <div class="mg-kicker"><span>Coaching checks</span><span>${compare?'Previous plan':'Original shape'} ${old.points}/10</span></div>
          ${grade.map((g,i)=>'<div><strong>'+g.name+'</strong><b class="'+['bad','risk','good'][g.value]+'">'+g.value+'/2'+(g.value>old.grade[i].value?' ↑':g.value<old.grade[i].value?' ↓':'')+'</b><p>'+g.text+'</p></div>').join('')}
        </div>
        <div class="mg-kicker">Watch it live</div><p>${plays[playback.type].watch}</p>`;
      el('Next').onclick=advance;
    }
    function advance(){
      if(stage!=='result')return;
      playing=false;
      s.score=score();
      const {type,goal,points,explanation,kept}=playback;
      const weak=playback.grade.reduce((a,b)=>a.value<=b.value?a:b);
      delete s.pendingType;
      s.log.push({type,goal,points,explanation,kept,weak:weak.value<2?weak:null});
      s.sub=plan.sub;s.line=plan.line;
      compare=null;
      if(s.log.length<3){
        plan=initialPlan(s);prepare();return;
      }
      const tally=fixturePoints(s.score);
      saved.attempts[s.match]=repeat(s)+1;
      if(!saved.results[s.match]||tally>fixturePoints(saved.results[s.match].score)){
        saved.results[s.match]={score:s.score.slice(),independent:!s.assisted};
      }else if(!s.assisted&&tally===fixturePoints(saved.results[s.match].score)){
        saved.results[s.match].independent=true;
      }
      stage='final';save();scoreboard();
      const m=matches[s.match],total=s.log.reduce((v,item)=>v+item.points,0);
      api.complete({id:'manager-'+s.match,title:m.title,score:total,max:30,independent:!s.assisted,assisted:!!s.assisted});
      const next=saved.current;
      const record=campaign(saved.results);
      const diff=s.score[0]-s.score[1],result=diff>0?'You won':diff===0?'Draw':'Red win';
      const turningPoint=s.log.findLastIndex(item=>item.goal!==0);
      const weakest=s.log.reduce((a,b)=>a.points<=b.points?a:b);
      const moment=turningPoint>=0?turningPoint:s.log.indexOf(weakest);
      const advice=weakest.weak?weakest.weak.text:plays[weakest.type].watch;
      const focus=weakest.weak?'Try next time · '+weakest.weak.name:'Watch it live';
      deck.innerHTML='<div class="mg-playing"><b>vs '+m.club+'</b><span>Full time · '+tally+' league '+(tally===1?'point':'points')+'</span></div>';
      panel.innerHTML=`
        <div class="mg-kicker"><span>${s.assisted?'Manager report':'Unaided match'}</span><span>Coaching ${total}/30</span></div>
        <h2 aria-live="polite">${result} · ${s.score.join(' : ')}</h2>
        <p><strong>${m.clock[moment]}′ · ${turningPoint>=0?scoreLabel(s.log[moment].goal):'Key moment'}</strong><br>${s.log[moment].explanation}</p>
        ${standings()}
        ${record.finished&&!record.won?'<p>Replay a draw or defeat to reach '+goalPoints+' league points.</p>':''}
        ${button('Continue','Continue playing','primary')}
        <div class="mg-line">${button('Again','Rematch')}${button('Fixture',record.finished?'Fixtures':'Next fixture')}</div>
        <div class="mg-kicker">${focus}</div><p>${advice}</p>
        <details><summary>All three phases</summary>
        <p>Your coaching score rates the shape you chose. League points depend on the result.</p>
        <div class="mg-breakdown">${s.log.map((item,i)=>'<div><strong>'+m.clock[i]+'′ · '+plays[item.type].title+'</strong><b>'+item.points+'/10</b><p>'+item.explanation+'</p></div>').join('')}</div></details>`;
      el('Again').onclick=()=>start(s.match,true);
      el('Fixture').onclick=()=>record.finished?el('Matches').click():start(next);
      if(!api.next?.(el('Continue'))){
        el('Continue').textContent='Next · '+matches[next].title;
        el('Continue').onclick=()=>start(next);
        el('Fixture').hidden=true;
      }
      top();redraw();chime('complete');
    }

    const empty=new Set();
    function paint(){
      if(stage!=='edit'){
        camera.draw(frames,t,true,null,null,empty,'');
        return;
      }
      const {players,play,original,targets}=setup(s,plan);
      const frame=renumber({players,ball:play.ball});
      camera.draw([frame,frame],0,false,null,null,empty,'');
      const ctx=canvas.getContext('2d'),box=canvas.getBoundingClientRect(),u=box.width,v=box.height;
      const xy=p=>[u*(.043+.00914*p[0]),v*(.048+.904*p[1]/68)];
      const radius=Math.max(8,Math.min(16,u<540?u*.023:u*.018));
      const ring=(p,r,color,dash)=>{
        ctx.beginPath();ctx.arc(...xy(p),r,0,2*Math.PI);
        ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);
      };
      function line(p,q){
        const [x,y]=xy(p),[a,b]=xy(q),length=Math.hypot(a-x,b-y);
        if(length<radius+5)return;
        const gap=(radius+3)/length;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a+(x-a)*gap,b+(y-b)*gap);
        ctx.lineWidth=2;ctx.strokeStyle='#96ffff';ctx.setLineDash([5,3]);ctx.stroke();ctx.setLineDash([]);
      }
      ctx.save();
      if(showClue){
        for(const [i,p] of targets.slice(0,2).entries()){
          ring(p,radius+6,'#caff93',[5,4]);
          const id='H'+(i===0?play.pick:play.helper);
          line(players[id],p);
        }
      }
      for(const [n,p] of Object.entries(plan.moves)){
        line(original['H'+n],p);ring(original['H'+n],radius*.65,'#98e0ea',[2,3]);
        ring(p,radius+2,'#fff4a2',[]);
      }
      const active=players['H'+picked];
      if(active)ring(active,radius+4,'#75f5ff',[]);
      if(drag&&dist(active,drag.p)>3){
        line(active,drag.p);ring(drag.p,radius+2,'#fff',[]);
      }
      ctx.restore();
    }
    function loop(now){
      if(playing&&!document.querySelector('dialog[open]')&&!document.hidden){
        t=Math.min(frames.length-1,t+Math.min(100,Math.max(0,now-last))/970);
        if(t===frames.length-1){
          if(stage==='watch')endWatch();else finishPlay();
        }
        redraw();
      }
      last=now;
      if((dirty||camera.dirty())&&canvas.clientWidth){
        paint();dirty=false;
      }
      raf=requestAnimationFrame(loop);
    }
    const initial=Number(api.segment)-1;
    const current=saved.current;
    const resume=matches[current]&&saved[current]?current:nextFixture(-1);
    start(matches[initial]?initial:resume);
    raf=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(raf);camera.dispose();picker.close()};
  }
  return {open,matches,fresh,setup,assess,buildup,campaign,openingCup,goalPoints,preview};
})();
