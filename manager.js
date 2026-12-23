// A manager controls Yellow through three linked highlights. Each match is a
// teaching model. The scoring rules describe space and cover, not goal odds.
window.ManagerMode = (() => {
  const matches = [
    {title:'The comeback',clock:[67,76,88],score:[0,1],first:'attack',goal:'Win against a narrow 4-4-2.'},
    {title:'Close it out',clock:[78,85,90],score:[2,1],first:'defend',goal:'Protect a one-goal lead.'},
    {title:'Set the trap',clock:[59,72,86],score:[0,0],first:'press',goal:'Win the ball high and take the lead.'},
    {title:'Beat the press',clock:[71,81,89],score:[1,1],first:'build',goal:'Play through pressure and find a winner.'}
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
    build:{
      title:'Escape the first line',ball:'H1',pick:2,helper:8,
      h:[[6,34],[18,18],[18,28],[17,41],[20,51],[30,35],[51,10],[29,24],[56,31],[39,44],[50,55]],
      a:[[92,34],[63,17],[65,27],[64,43],[62,55],[43,29],[26,12],[44,43],[23,28],[24,41],[28,55]],
      points:[[16,6],[36,16],[50,10],[18,29],[18,41]],
      brief:'Three red shirts are pressing your keeper. Create a wide outlet, then a diagonal passing angle beyond the press.',
      clue:'Pull #2 toward the corner of your own box, close to the touchline. Move #8 beyond the nearest presser to offer the next pass.',
      watch:'Count the players pressing the goal kick. When one jumps toward the fullback, who appears behind that player?'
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
  const typeOf=(s)=>{
    const last=s.log.at(-1);
    if(!last)return matches[s.match].first;
    if(s.score[0]>s.score[1])return last.type==='defend'&&last.points>=7?'build':'defend';
    if(last.type==='build'||last.type==='press')return 'attack';
    if(last.type==='attack')return last.points>=7?'build':'press';
    return 'press';
  };
  const isMirrored=s=>!!(s.log.length%2);
  const fresh=m=>({match:m,score:matches[m].score.slice(),log:[],line:0,sub:null,moves:{}});
  function setup(s,plan) {
    const type=typeOf(s),play=plays[type],last=s.log.at(-1);
    const mirrored=isMirrored(s);
    const players={};
    const orient=p=>mirrored?flip(p):p.slice();
    const sub=plan.sub;
    play.h.forEach((p,i)=>{
      const n=i+1;
      let [x,y]=p;
      if(n>=2&&n<=5)x=clamp(x+plan.line*7,6,92);
      if(sub?.out===n){
        if(n===7)[x,y]=type==='defend'?[33,11]:type==='build'?[51,6]:play.points[0];
        if(n===8)[x,y]=play.points[1];
        if(n===10)[x,y]=({attack:[80,46],defend:[56,49],press:[75,49],build:[53,44]})[type];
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
  // Each factor is graded independently. Any outfield shirt can do a job.
  // One shirt cannot simultaneously press the ball and cover inside.
  function assess(s,plan){
    const {players,type,play,targets,orient,mirrored}=setup(s,plan);
    const leading=s.score[0]>s.score[1],behind=s.score[0]<s.score[1];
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
      const offside=[a,b,c].filter(r=>players[r.id][0]>85);
      offside.forEach(r=>r.value=0);
      add('Width',a.value,num(a.id)+' pulls the fullback away.','Get wide beyond midfield, level with the back line or behind the ball.');
      add('Penetration',b.value,num(b.id)+' can run inside the fullback.','Offer a second route between the fullback and center back.');
      add('Box threat',c.value,num(c.id)+' pins a center back.','Leave an onside runner close to the penalty area.');
      add('Counter cover',cover,'Two central players can defend the first clearance.','Keep two central players behind #6 to slow a counter.');
      const extra=inside(73,85,20,48).length;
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
      const high=inside(48,58,19,49).length;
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
    return {type,points,grade,goal,path,explanation,switched};
  }

  const storage='touchline-manager-v1';
  const copy=v=>JSON.parse(JSON.stringify(v));
  const initialPlan=s=>({moves:{},line:s.line,sub:s.sub});
  const rating=points=>points>=9?'Excellent':points>=7?'Good':points>=5?'Risky':'Poor';
  const actionLabel={attack:'Attack',press:'Press',build:'Build',defend:'Defend'};
  const scoreLabel=g=>g===1?'Goal for yellow!':g===-1?'Red score':'No goal';
  function open(root,api){
    const {icon,chime}=TouchUI;
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(storage))||{}}catch{}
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
        <dialog id="mgPicker" aria-labelledby="mgPickerTitle"><div class="bar"><h2 id="mgPickerTitle">Choose a match</h2>
        <button id="mgClose" aria-label="Close">${icon('close')}</button></div><div id="mgCards"></div></dialog>
      </div>`;
    const canvas=el('Pitch'),camera=tacticalCamera(canvas);
    const picker=el('Picker'),panel=el('Panel'),deck=el('Deck');
    const redraw=()=>{dirty=true};
    function save(){
      saved.current=s.match;
      if(stage==='final')delete saved[s.match];
      else saved[s.match]={s,plan};
      try{localStorage.setItem(storage,JSON.stringify(saved))}catch{}
    }
    function start(index,restart=false){
      const entry=restart?null:saved[index];
      const ok=entry?.s?.match===index&&entry.s.log?.length<3&&entry.plan?.moves;
      s=ok?entry.s:fresh(index);
      plan=ok?entry.plan:initialPlan(s);
      compare=null;
      prepare();
    }
    function prepare(){
      picked=plays[typeOf(s)].pick;showClue=false;subPanel=false;
      playback=null;playing=false;stage='edit';drag=null;baseline=null;
      edit();save();top();
    }
    function top(){window.scrollTo({top:0,behavior:'instant'})}
    function scoreboard(){
      const [home,away]=score();
      const m=matches[s.match],clock=m.clock[Math.min(2,s.log.length)];
      el('Clock').textContent=stage==='final'?'FT':clock+'′';
      el('Score').innerHTML='<span>Yellow</span><b>'+home+' : '+away+'</b><span>Red</span>';
    }
    el('Matches').onclick=()=>{
      const cards=el('Cards');cards.replaceChildren();
      matches.forEach((m,i)=>{
        const previous=api.previous?.('manager-'+i);
        const current=i===s.match&&stage!=='final',ongoing=saved[i]?.s;
        const card=document.createElement('button');
        const label=current?'Playing':ongoing?'Resume · '+(ongoing.log.length+1)+'/3':previous?previous.score+'/30':'Play';
        card.innerHTML='<span><strong>'+m.title+'</strong><small>'+m.clock[0]+'′ · '+m.score.join(' : ')+' · '+m.goal+'</small></span><b>'+label+'</b>';
        card.onclick=()=>{picker.close();if(!current)start(i)};
        cards.append(card);
      });
      picker.showModal();
    };
    el('Close').onclick=()=>picker.close();
    const player=n=>shirt(n,plan.sub);
    const number=n=>'#'+player(n);
    function message(){
      const last=s.log.at(-1);
      if(!last)return matches[s.match].goal;
      const response={
        attack:last.type==='press'?'Red now sit deeper and squeeze the middle.':'Red retreat into two narrow banks.',
        defend:'Red send another runner toward the far post.',
        press:'Red start short again with a spare midfielder close to the ball.',
        build:'Red step up to pressure your keeper.'
      };
      const aim=s.score[0]>s.score[1]?'Protect the lead.':s.score[0]===s.score[1]?'Find a winner.':'Chase the equalizer.';
      return aim+' '+response[typeOf(s)];
    }
    function valid(n){return n>=2&&n<=11&&'H'+n!==plays[typeOf(s)].ball}
    function edit(){
      const {play}=setup(s,plan);
      scoreboard();
      const moveCount=Object.keys(plan.moves).length;
      const sub=plan.sub;
      const rows=Array.from({length:10},(_,i)=>i+2).filter(valid).map(n=>
        '<option value="'+n+'"'+(picked===n?' selected':'')+'>Yellow '+number(n)+'</option>').join('');
      deck.innerHTML=`
        <div class="mg-controls">
          <select id="mgChoose" aria-label="Choose a yellow shirt">${rows}</select>
          <span id="mgCount">${moveCount}/2 moved</span>
          ${button('Hint',icon('help')+' Guide')}${button('Undo',icon('replay')+' Reset')}
        </div>`;
      el('Hint').setAttribute('aria-pressed',showClue);
      el('Choose').onchange=e=>{picked=+e.target.value;refreshPin();canvas.focus({preventScroll:true})};
      el('Undo').onclick=()=>{plan=initialPlan(s);picked=play.pick;subPanel=false;edit();save()};
      el('Hint').onclick=()=>{showClue=!showClue;edit()};
      let changeHtml='';
      if(subPanel){
        changeHtml=group('mg-sublist',bench.map((v,i)=>button('Sub'+i,
          '<b>#'+v.num+' for #'+v.out+'</b><span>'+v.name+'. '+v.info+'</span>')).join('')
          +(sub?button('CancelSub','Cancel the change'):''));
      }
      const prior=compare?'<div class="mg-prior">Last plan · '+compare.points+'/10 · '+scoreLabel(compare.goal)+'</div>':'';
      panel.innerHTML=`
        <div class="mg-kicker"><span>${matches[s.match].title}</span><span>Phase ${s.log.length+1}/3</span></div>
        <h2>${play.title}</h2><p class="mg-brief"><strong>${message()}</strong> ${play.brief}</p>
        <p id="mgInstruction" aria-live="polite"></p>
        ${showClue?'<p class="mg-clue">'+play.clue.replace(/#(\d+)/g,(_,n)=>number(+n))+'</p>':''}
        ${button('Run',icon('play')+' Play the phase','primary')}
        ${prior}
        <div class="mg-choices">
          <div class="mg-kicker">Back line</div>
          <div class="mg-line" role="group" aria-label="Back line height">
            ${['Drop off','Hold','Push up'].map((l,i)=>button('Line'+i,l)).join('')}
          </div>
          ${button('Bench',icon('shuffle')+(sub?'#'+sub.num+' on for #'+sub.out+(s.sub?' · Used':' · Edit'):'Make a substitution')+'<small> '+(s.sub?'0':'1')+' left</small>')}
          ${changeHtml}
        </div>
        <details><summary>How to manage</summary><p>You manage yellow and attack right. Tap a yellow shirt, then a space. Dragging works too. On a keyboard, select a shirt and use the arrow keys on the pitch. Hold Shift for smaller moves.</p>
        <p>Move up to two outfield players per phase, set your line, or leave the team as it is. Your line and one permanent substitution carry over. Each new highlight resets individual positions as play shifts.</p>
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
      el('Run').onclick=run;
      refreshPin();
    }
    function refreshPin(text){
      if(stage!=='edit')return;
      const count=Object.keys(plan.moves).length;
      el('Choose').value=picked;
      el('Count').textContent=count+'/2 moved';
      el('Instruction').textContent=text||(count===2?'Adjust a moved shirt or play your plan.':
        count?'Choose a second shirt or play the phase.':'Tap open grass to move '+number(picked)+', or drag any yellow outfielder.');
      el('Pitch').setAttribute('aria-label','Yellow '+number(picked)+' selected. Use arrows to move, Shift for precision.');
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
    function run(){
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
          if(moves[id]||id===target||id.endsWith('1')||id===prev.ball)continue;
          const [bx,by]=next[target];
          next[id]=[clamp(x+(bx-x)*.045,2,98),clamp(y+(by-y)*.075,2,66)];
        }
        steps.push({players:next,ball:target});
      }
      frames=steps.map(renumber);t=0;last=performance.now();playing=true;
      panel.innerHTML='<div class="mg-kicker">Phase '+(s.log.length+1)+' of 3</div><h2>Plan in motion</h2><p>Watch the first pass, then the defenders who move to cover it.</p>'+button('Skip','See outcome','primary');
      deck.innerHTML=group('mg-playing','<span>Yellow attack right</span><span>Red attack left</span>');
      el('Skip').onclick=finishPlay;
      top();redraw();
      if(reduce)finishPlay();
    }
    function finishPlay(){
      t=frames.length-1;playing=false;redraw();
      if(stage==='result'){el('Replay').textContent='Replay';return}
      stage='result';scoreboard();
      const {points,explanation,goal,grade}=playback;
      const style=points>=7?'good':points>=5?'risk':'bad';
      const scoreTag=rating(points)+' · '+points+'/10';
      const old=compare||baseline;
      chime(goal===1?'complete':goal===-1?'miss':points>=7?'correct':'close');
      deck.innerHTML='<div class="mg-controls"><span class="mg-tag '+style+'">'+scoreTag+'</span>'+button('Replay','Replay')+button('Retry','Try another plan')+'</div>';
      el('Replay').onclick=()=>{
        if(playing){playing=false;el('Replay').textContent='Resume'}
        else{if(t===frames.length-1)t=0;last=performance.now();playing=true;el('Replay').textContent='Pause'}
      };
      el('Retry').onclick=()=>{
        compare=playback;stage='edit';playing=false;playback=null;subPanel=false;edit();top();
      };
      const next=s.log.length===2?'Full time':'Next phase · '+matches[s.match].clock[s.log.length+1]+'′';
      panel.innerHTML=`
        <div class="mg-kicker"><span>Phase ${s.log.length+1} of 3</span><span>${actionLabel[playback.type]}</span></div>
        <h2 aria-live="polite">${goal?scoreLabel(goal):points>=7?'Control restored':'Chance gone'}</h2>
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
      const {type,goal,points,explanation}=playback;
      s.log.push({type,goal,points,explanation});
      s.sub=plan.sub;s.line=plan.line;
      compare=null;
      if(s.log.length<3){
        plan=initialPlan(s);prepare();return;
      }
      stage='final';save();scoreboard();
      const m=matches[s.match],total=s.log.reduce((v,item)=>v+item.points,0);
      api.complete({id:'manager-'+s.match,title:m.title,score:total,max:30});
      const next=(s.match+1)%matches.length;
      const diff=s.score[0]-s.score[1],result=diff>0?'You won':diff===0?'Draw':'Red win';
      deck.innerHTML='<div class="mg-playing"><b>'+m.title+'</b><span>Full time</span></div>';
      panel.innerHTML=`
        <div class="mg-kicker"><span>Manager report</span><span>${total}/30 points</span></div>
        <h2 aria-live="polite">${result} · ${s.score.join(' : ')}</h2>
        <p>${diff>0?'You saw the game out.':diff===0?'Level at the whistle.':'Red took the points.'} The coaching score rates your decisions across all three phases.</p>
        <div class="mg-breakdown">${s.log.map((item,i)=>'<div><strong>'+m.clock[i]+'′ · '+plays[item.type].title+'</strong><b>'+item.points+'/10</b><p>'+item.explanation+'</p></div>').join('')}</div>
        ${button('Continue','Next · '+matches[next].title,'primary')}
        <div class="mg-line">${button('Again','Rematch')}${button('Analyze','Match Analysis')}</div>`;
      el('Continue').onclick=()=>start(next);
      el('Again').onclick=()=>start(s.match,true);
      el('Analyze').onclick=()=>api.open('analysis');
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
      ring(active,radius+4,'#75f5ff',[]);
      if(drag&&dist(active,drag.p)>3){
        line(active,drag.p);ring(drag.p,radius+2,'#fff',[]);
      }
      ctx.restore();
    }
    function loop(now){
      if(playing&&!document.querySelector('dialog[open]')&&!document.hidden){
        t=Math.min(frames.length-1,t+Math.min(100,Math.max(0,now-last))/970);
        if(t===frames.length-1)finishPlay();
        redraw();
      }
      last=now;
      if((dirty||camera.dirty())&&canvas.clientWidth){
        paint();dirty=false;
      }
      raf=requestAnimationFrame(loop);
    }
    const initial=Number(api.segment)-1;
    start(matches[initial]?initial:matches[saved.current]?saved.current:0);
    raf=requestAnimationFrame(loop);
    return ()=>{cancelAnimationFrame(raf);camera.dispose();picker.close()};
  }
  return {open,matches,fresh,setup,assess};
})();
