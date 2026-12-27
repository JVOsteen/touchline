(() => {
  const $=id=>document.getElementById(id);
  const {icon}=TouchUI;
  const {coaches,levels,chapters,clips,path,coachByKey}=Course;
  const key='touchline-film-v1';
  let keyMoment=-1;
  const pad=n=>String(n).padStart(2,'0');
  const camera=tacticalCamera($('field'));
  const data={index:path("all")[0].index,path:'all',notes:[],best:{},latest:{},resume:{},speed:1,trails:true};
  const studied=i=>Array.isArray(data.best[i])&&data.best[i].length===2;
  const points=i=>studied(i)?data.best[i][0]+data.best[i][1]:0;
  try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
  if(!clips[data.index])data.index=path('all')[0].index;
  if(!path(data.path).includes(clips[data.index]))data.path='all';
  // Fresh visitors to the previous release had a blank scorecard at the original first clip.
  if(!data.courseRevision&&data.index===0&&!Object.keys(data.best).length&&!data.attempt)data.index=path('all')[0].index;
  data.courseRevision=2;
  // Preserve the previous explicit No hints setting. Unset preferences adapt.
  if(!['on','off','auto'].includes(data.assistance))data.assistance=data.noHints?'off':'auto';
  delete data.noHints;
  let persistent=true;
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{persistent=false}};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let clip,frames,build,playhead=0,playing=false,last=0,mark=null,answer=null,round=0,revealed=false,blind=false;
  let results=[],pins=[],render=true,previousStatus='',comparingOriginal=false;
  const live=()=>document.querySelector('dialog[open]');
  const end=()=>frames.length-1;
  const clamp=(value,lo,hi)=>Math.max(lo,Math.min(hi,value));
  const extend=(base,steps)=>steps.reduce((all,step)=>{
    all.push({players:{...all.at(-1).players,...step.move},ball:step.ball});
    return all;
  },base.slice());
  const total=()=>clips.filter(c=>studied(c.index)).length;
  const maxPoints=()=>clips.reduce((sum,c)=>sum+points(c.index),0);
  const first=path('foundations')[0];
  let guided=false,mode='course',waiting=false,teaching=true,report=null,firstTry=[],startPending=false;
  let firstOptions=[],reviews=[];
  const supportFor=index=>Training.levelFor(index,data.assistance);
  const hub=$('hub'),game=$('game');
  const linked=(id,text)=>{const el=$(id);el.textContent=text;Tactics.link(el)};
  const progress=()=>Training.showProgress();
  function score(){
    const stats=Training.stats();
    $('count').textContent=stats.streak?stats.streak+(stats.streak===1?' day':' days'):'';
    $('total').classList.toggle('empty',!stats.streak);
    $('total').setAttribute('aria-label','My progress, '+stats.streak+' day streak');
    $('total').title=stats.rank+' · '+stats.streak+' day streak';
  }
  function setPage(home){
    window.Studio?.leave();
    hub.hidden=!home;game.hidden=home;
    document.body.classList.toggle('inGame',!home);
    if(home)$('homeNav').setAttribute('aria-current','page');
    else $('homeNav').removeAttribute('aria-current');
    if(home)playing=false;
    window.scrollTo({top:0,behavior:'instant'});
  }
  function nextCourse(key){
    const track=path(key),resume=clips[data.resume[key]];
    return (track.includes(resume)&&!studied(resume.index)?resume:null)||
      track.find(c=>!studied(c.index))||track.find(c=>points(c.index)<2)||track[0];
  }
  function startPath(key){
    data.path=key;
    const next=nextCourse(key);
    const restore=data.inLesson && data.index===next.index && !data.sideSession;
    load(next.index,restore&&data.blind,restore);
  }
  function saveCourse(){
    if(!data.sideSession)data.savedCourse={support:data.support,hints:data.hints,variant:data.variant,path:data.path,index:data.index,attempt:data.attempt||null,inLesson:!!data.inLesson,failed:data.failed||false,blind:!!data.blind,guided:!!data.guided};
  }
  function special(item,type,hide=false){
    saveCourse();
    data.sideSession=type;
    data.path=item.coach?.key||'foundations';
    load(item.index,hide,false,type);
  }
  function restoreCourse(){
    if(!data.savedCourse)return;
    Object.assign(data,data.savedCourse);
    delete data.sideSession;delete data.savedCourse;
  }
  function enter(task){
    const {index,type='course',resume}=task;
    restoreCourse();
    if(resume){
      if(task.side){
        saveCourse();
        data.sideSession=type;
      }
      data.path=task.path;
      data.support=task.support;data.hints=task.hints;data.variant=task.variant;
      data.attempt=task.attempt||null;
      data.failed=task.failed||false;
      load(index,!!task.blind,true,type);
    }else if(type==='practice')special(clips[index],type,task.blind);
    else{
      data.path=clips[index].coach?.key||'foundations';
      load(index,!!task.blind,false,type);
    }
  }
  function showHome(){
    restoreCourse();
    setPage(true);
    const stats=Training.stats(),task=Journey.current();
    $('resumeLabel').textContent=task.label;
    $('welcome').textContent=task.title;
    if(task.title==='Read the game'){
      $('welcome').textContent='Read the ';textBlock($('welcome'),'em','game');
    }
    $('subtitle').textContent=task.detail;
    $('resume').onclick=Journey.play;
    const daily=Training.daily();
    $('today').textContent=stats.dailyDone?'Completed today · Replay':supportFor(daily.index)==='learn'?daily.title:'Mystery play';
    $('daily').dataset.done=String(stats.dailyDone);
    $('rank').textContent=stats.rank;
    $('daily').onclick=()=>{
      const active=Journey.recent('film'),daily=Training.daily();
      if(active?.index===daily.index)enter({...active,resume:true});
      else special(daily,'daily');
    };
    score();persist();
  }
  function room(){
    const foundations=path('foundations').filter(c=>studied(c.index)).length;
    document.querySelector('[data-path=foundations] strong').textContent=foundations+'/32';
    $('managers').querySelector('strong').textContent=(total()-foundations)+'/192';
    describeHints();
    $('room').showModal();
  }
  function describeHints(){
    const description={
      auto:'Clues fade as you solve lessons, read matches and progress through the season. You can still ask for help.',
      on:'Start new activities with tactical pointers. Replays still explain the movement after each decision.',
      off:'Start new activities without tactical clues. You can ask for a hint at any time. The tutorial stays guided.'
    }[data.assistance];
    for(const id of ['guidance','gameHints'])$(id).value=data.assistance;
    for(const id of ['difficultyTip','hintTip'])$(id).textContent=description;
  }
  for(const option of $('guidance').options)$('gameHints').add(option.cloneNode(true));
  $('gameHints').onchange=$('guidance').onchange=e=>{
    data.assistance=e.target.value;describeHints();persist();
    if(!hub.hidden)showHome();
  };
  $('moreNav').onclick=()=>{describeHints();$('moreMenu').showModal()};
  for(const btn of document.querySelectorAll('#moreMenu .menuRows button,#room .menuRows button')){
    btn.addEventListener('click',()=>btn.closest('dialog').close());
  }
  function runTutorial(){
    $('instructions').close();
    if(!total()&&!data.inLesson&&!data.attempt){
      data.path='foundations';
      load(first.index,false,false,'tutorial');
    }else special(first,'tutorial');
  }
  function showPaths(){
    const list=$('choices');
    list.replaceChildren();
    for(const c of coaches){
      const btn=textBlock(list,'button','');
      const info=textBlock(btn,'span','');
      textBlock(info,'b',c.name);
      textBlock(info,'small',c.label);
      textBlock(btn,'strong',path(c.key).filter(item=>studied(item.index)).length+'/32');
      btn.onclick=()=>{$('pathsMenu').close();startPath(c.key)};
    }
    $('pathsMenu').showModal();
  }
  function soundIcon(){
    const on=TouchUI.sound();
    $('audio').innerHTML=icon(on?'volume':'quiet');
    $('audio').setAttribute('aria-pressed',on);
    $('audio').title=on?'Mute sounds':'Enable sounds';
  }
  $('audio').onclick=()=>{TouchUI.sound(!TouchUI.sound());soundIcon();TouchUI.chime('correct')};
  soundIcon();
  $('homeNav').onclick=$('leave').onclick=$('finishHome').onclick=()=>{$('finish').close();showHome()};
  $('walk').onclick=$('tryGuide').onclick=runTutorial;
  $('dictionary').onclick=()=>Tactics.glossary();
  $('managers').onclick=showPaths;
  $('profileLink').onclick=$('progressNav').onclick=$('total').onclick=progress;
  document.querySelector('[data-path=foundations]').onclick=()=>startPath('foundations');
  $('tools').onclick=()=>{
    const tools=$('analysisTools');
    tools.hidden=!tools.hidden;
    $('tools').setAttribute('aria-expanded',!tools.hidden);
    if(tools.hidden)stopTracking();
  };
  $('teach').onclick=()=>{
    teaching=!teaching;
    $('teach').setAttribute('aria-pressed',teaching);
    $('teachingKey').hidden=!teaching;
    render=true;
  };
  function rounds(){
    const node=$('rounds');
    node.replaceChildren();
    for(let n=0;n<2;n++){
      const value=firstTry[n];
      const idea=firstOptions[n];
      const slot=textBlock(node,'span',idea?'+':value===1?'✓':value===0?'×':String(n+1),idea?'option':value===1?'hit':value===0?'miss':n===round?'current':'');
      slot.setAttribute('aria-label','Prediction '+(n+1)+(idea?' viable alternative':value===1?' correct':value===0?' missed':n===round?' current':' upcoming'));
    }
  }
  function seek(t,run=false){
    playhead=clamp(t,0,end());playing=run&&playhead<end();last=performance.now();render=true;
    $('play').innerHTML=icon(playing?'pause':'play');
    $('play').setAttribute('aria-label',playing?'Pause':playhead>=end()?'Replay':'Play');
    position();
  }
  function position(){
    const reached=playhead>=end();
    const pct=playhead/end();
    $('seek').value=Math.round(pct*1000);$('seek').style.setProperty('--pct',pct*100+'%');
    const status=revealed||waiting?comparingOriginal?'Original play':({correct:'Correct!',option:'Alternative',close:'Almost!',miss:'Missed'})[game.dataset.result]:
      reached?'Freeze frame':playing?'In play':'Paused';
    if(status!==previousStatus){
      $('live').textContent=status;previousStatus=status;
    }
    $('step').disabled=reached;
    if(startPending&&playhead>0)startPending=false;
    if(!revealed&&!waiting) {
      $('confirm').disabled=reached&&!mark;
      $('confirm').textContent=startPending?'Watch the move':!reached?'Skip animation':mark?'Check prediction':guided?'Tap the pitch to place your pin':'Tap the pitch to predict';
    }
  }
  function tick(now){
    requestAnimationFrame(tick);
    if(game.hidden){last=now;return}
    if(playing&&!live()&&!document.hidden){
      playhead+=Math.min(120,Math.max(0,now-last))*data.speed/1450;
      if(playhead>=end())seek(end());
      else position();
      render=true;
    }
    last=now;
    if(camera.dirty()||render) {
      const atEnd=playhead>=end();
      const atTarget=Math.abs(playhead-keyMoment)<.27;
      const counts=camera.draw(frames,playhead,data.trails,atEnd||revealed?mark:null,revealed&&(atEnd||atTarget)?answer:null,tracked,lens,
        revealed&&teaching?{clip,alternate:round===1&&!comparingOriginal}:null);
      if(counts){
        const line='Within 15 m   ·   Yellow '+counts.H+'   /   Red '+counts.A;
        if($('lensTip').textContent!==line)$('lensTip').textContent=line;
      }
      render=false;
    }
  }
  // Live viewing exercises are kept separate from the scripted solutions.
  const scouting={
    'Build-up':'On the next two goal kicks, count the pressers, then look for the player who can receive behind them. What changes when another forward joins the press?',
    'Final third':'Watch the winger farthest from the ball. When the play moves inside, does the winger hold the line, run behind, or drift toward the far post?',
    'Out of possession':'Pick one defender and follow them through a switch. Note what makes them leave the line and who takes the space they just left.',
    'Transition':'When possession changes, watch the first two passes. Who was already moving before the turnover, and who held back to cover?',
    'Set pieces':'Before the kick, count the runners and the players staying back. On the delivery, watch which defender has to change assignments.',
    'Game management':'Compare two attacks either side of a goal or substitution. Who now stays behind the ball? Which passing option disappears?'
  };
  const trainingPrompt='Pick one team. Watch its next three possessions and follow the same player away from the ball. Does the same movement keep happening?';
  function scoreboard(changed){
    const state=FilmReads.situation(clip,changed);
    $('matchMinute').textContent=state.minute;
    $('matchScore').textContent='Yellow '+state.yellow+' : '+state.red+' Red';
    $('matchContext').textContent=state.context;
    $('matchState').title='Illustrative match situation';
  }
  const anonymous=()=>data.support!=='learn'&&(!revealed||round===0);
  const blindCue=()=>round?'Same starting point. Look for the change in movement.':'Read both teams before committing to a spot.';
  function identify(){
    const who=clip.coach;
    const hidden=anonymous();
    const label=$('coachName');
    label.textContent=hidden?(blind?'Analyze':'Recognize'):who?who.name:'Foundations';
    label.className=hidden||!who?'':clip.side==='A'?'redSide':'yellowSide';
    const level=who?levels[clip.level]:chapters[clip.chapter];
    $('phase').textContent=hidden?'Predict':clip.phase;
    $('difficulty').textContent=hidden?'':level.name===clip.phase?'Level '+clip.level+' of 4':level.name;
    $('difficulty').title=hidden?'':levels[clip.level].goal;
    $('contextInfo').hidden=!who||hidden;
    document.querySelector('.kit.yellow span').textContent=who&&!hidden&&clip.side==='H'?who.short:'attacks right';
    document.querySelector('.kit.red span').textContent=who&&!hidden&&clip.side==='A'?who.short:'attacks left';
    $('contextInfo').textContent=who&&!hidden?who.short+' · '+(clip.side==='A'?'Red':'Yellow'):'';
    $('guide').hidden=hidden;
    $('guideName').textContent=who?'Coach guide':'Field guide';
    const trackName={tutorial:'Tutorial',daily:'Daily challenge',practice:'Practice',study:'Film study'}[mode];
    $('clip').textContent=hidden?(data.hints?.[round]?'Hint used':blind?'No hints':'One clue'):trackName||((who?.short||'Foundations')+' · '+pad(clip.number)+'/32');
    $('clip').title='Choose a lesson';
  }
  function newRound(number){
    stopTracking();
    round=number;comparingOriginal=false;mark=null;revealed=false;answer=null;previousStatus='';
    waiting=false;keyMoment=-1;
    const alternate=round===1;
    frames=build;
    if(alternate){
      const freeze=build.at(-1),first=clip.alternate[0];
      const early=first.ball===clip.alternate.at(-1).ball;
      const move=early?Object.fromEntries(Object.entries(first.move).filter(([id])=>id[0]!==first.ball[0])):first.move;
      frames=extend([freeze],[{move,ball:early?freeze.ball:first.ball}]);
    }
    $('decision').hidden=false;
    for(const id of ['verdict','retry','annotations','debrief','evidence'])$(id).hidden=true;
    delete game.dataset.result;
    identify();
    scoreboard(alternate);
    $('reveal').textContent='Show answer';
    startPending=guided&&!alternate;
    if(guided){
      tracked.clear();
      for(const id of (alternate?['A3','A4','H8']:['H7','A3']))tracked.add(id);
      trackMessage();
    }
    promptForRound();
    $('kicker').textContent=alternate?'Prediction 2 of 2':'Prediction 1 of 2';
    linked('assignment',anonymous()?trainingPrompt:alternate?clip.watch:chapters[clip.chapter]?.cue||scouting[clip.phase]||trainingPrompt);
    rounds();
    seek(startPending?0:reduce?end():0,!startPending&&!reduce);
    score();persist();
  }
  function promptForRound(){
    const hinted=data.hints[round],limited=anonymous()&&!hinted;
    $('askHint').hidden=!limited;
    $('askHint').textContent=blind?'Show hint':'Show another clue';
    $('title').textContent=guided?(round?'The defender moves wide':'Watch yellow #7'):
      limited?(round?'What changed?':blind?'Read the play':'Spot the opening'):round?'One change of plan':clip.title;
    const cue=guided?(round?'Red #3 now runs out to stop #7. This change is called an adjustment. Look inside, toward yellow #8.':'Yellow attacks right. Watch #7 near the top line and the red defender #3.'):
      limited?(blind?blindCue():Training.clue(clip.index)):round?clip.adjustment.replace(/[.]+$/,'')+'.':clip.focus;
    linked('cue',cue);
    linked('prompt',limited?FilmReads.question(clip,!!round):guided?(round?'Where can #8 get the pass between red #3 and #4?':'Where can #7 receive the next pass?'):round?clip.secondQuestion:clip.question);
  }
  $('askHint').onclick=()=>{
    data.hints[round]=true;
    identify();promptForRound();
    Journey.track('film',Journey.snapshot(data));persist();
  };
  function load(index,test=false,restore=false,type='course'){
    if(type==='course'){
      delete data.sideSession;delete data.savedCourse;
    }
    mode=type;guided=type==='tutorial';
    data.index=clips[index]?index:path('all')[0].index;
    Training.startRead(data.index,restore);
    data.support=guided?'learn':restore?(data.support||(test?'analyze':'learn')):test?'analyze':supportFor(data.index);
    blind=data.support==='analyze';
    data.hints=restore&&Array.isArray(data.hints)?data.hints.slice():[false,false];
    data.variant=restore?(data.variant||0):Training.repeats(data.index);
    data.blind=blind;data.guided=guided;data.inLesson=true;
    if(!data.sideSession)data.resume[data.path]=data.index;
    setPage(false);
    tracked.clear();setLens('');
    $('analysisTools').hidden=true;$('tools').setAttribute('aria-expanded','false');
    if(!restore){data.attempt=null;data.failed=false}
    clip=clips[data.index];results=[];pins=[];firstTry=[];firstOptions=[];reviews=[];report=null;
    if(blind)clip=FilmReads.variant(clip,data.variant);
    build=extend([{players:clip.start,ball:clip.ball}],clip.build);
    Journey.track('film',Journey.snapshot(data));
    const attempt=data.attempt;
    if(restore&&attempt?.index===data.index&&attempt.firstPin){
      pins[0]=attempt.firstPin;firstTry[0]=results[0]=attempt.hit;
      firstOptions[0]=!!attempt.option;
      reviews[0]=attempt.review;
      if(data.failed){firstTry[1]=0;firstOptions[1]=data.failed==='option'}
      newRound(1);
    }else{
      if(restore&&data.failed){firstTry[0]=0;firstOptions[0]=data.failed==='option'}
      newRound(0);
    }
  }
  function returnToField(){
    window.scrollTo({top:0,behavior:'instant'});
  }
  function record(){
    results[round]=firstTry[round];
    data.failed=false;
    if(round===0){
      data.attempt={index:data.index,firstPin:mark,hit:results[0],option:firstOptions[0],review:reviews[0]};
    }else{
      data.attempt=null;data.inLesson=false;
      data.latest[data.index]=results.slice();
      const prev=data.best[data.index]||[0,0];
      data.best[data.index]=results.map((correct,i)=>Math.max(correct,prev[i]));
      report=Training.record(data.index,results,{blind,assisted:data.hints.some(Boolean)});
      if(!data.sideSession){
        const track=path(data.path),n=track.indexOf(clips[data.index]);
        if(track[n+1])data.resume[data.path]=track[n+1].index;
      }
    }
    if(round===0)Journey.track('film',Journey.snapshot(data));
    else Journey.finish('film',data.index);
    score();persist();
  }
  const textBlock=(parent,tag,content,css='')=>{
    const el=document.createElement(tag);el.textContent=content;
    if(css)el.className=css;parent.append(el);return el;
  };
  function showEvidence(){
    const card=$('evidence');card.hidden=false;card.replaceChildren();
    textBlock(card,'h3',clip.coach?clip.coach.name+' in practice':'In practice');
    textBlock(card,'p',clip.example);
    const link=textBlock(card,'a','Read the analysis · '+clip.source);
    Tactics.link(card.querySelector('p'));
    link.href=clip.url;link.target='_blank';link.rel='noopener noreferrer';
  }
  function flash(type,label,detail){
    game.dataset.result=type;
    const box=$('verdict');box.hidden=false;box.replaceChildren();
    const badge=textBlock(box,'span',type==='correct'?'✓':type==='option'?'+':type==='close'?'≈':'×');
    badge.setAttribute('aria-hidden','true');
    textBlock(box,'b',label);
    textBlock(box,'small',detail);
    previousStatus='';position();
    if(!reduce)box.animate([{transform:'scale(.96)',opacity:.45},{transform:'scale(1)',opacity:1}],{duration:220});
  }
  function checkPin(reveal=false){
    if(!mark||revealed)return;
    stopTracking();
    const alternate=round===1;
    const fork=frames.at(-1);
    const held=alternate&&clip.alternate[0].ball===clip.alternate.at(-1).ball;
    const adjusted=alternate?extend(held?[build.at(-1),fork]:[build.at(-1)],clip.alternate):null;
    const solution=alternate?adjusted:extend(build,clip.finish);
    const final=solution.at(-1);
    const outcome=alternate?(clip.firstReception?solution[2].players[final.ball]:final.players[final.ball]):clip.answer;
    const read=FilmReads.assess(clip,alternate,fork,mark,outcome,guided);
    const {status}=read;
    const hit=status==='correct',option=status==='option';
    const first=firstTry[round]==null;
    const optionKey=clip.index+'.'+round;
    const newOption=option&&first&&!data.alternatives?.[optionKey];
    if(first){
      firstTry[round]=Number(hit);
      firstOptions[round]=option;
      if(newOption){
        data.alternatives??={};
        data.alternatives[optionKey]=true;
      }
    }
    rounds();
    $('decision').hidden=true;
    $('analysisTools').hidden=true;$('tools').setAttribute('aria-expanded','false');
    setLens('');
    const label=hit?(firstTry[round]?'Correct!':'Correct on retry'):option?'Viable option':status==='close'?'Almost!':'Missed the play';
    const sound=option?'correct':status;
    if(!hit&&!reveal){
      waiting=true;data.failed=firstOptions[round]?'option':true;Journey.track('film',Journey.snapshot(data));persist();
      flash(status,label,option?(newOption?'+1 alternative':first?'Found before':'On retry'):'Try again or reveal');
      TouchUI.chime(sound);
      $('retry').hidden=false;
      $('reveal').textContent=option?'Compare with replay':'Show answer';
      const dx=outcome[0]-mark[0],dy=outcome[1]-mark[1];
      const dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'bottom':'top');
      $('title').textContent=option?'Another way to play':status==='close'?'Right area, just off':blind?'Look again':read.title;
      const idea=option?'You spotted another route. Compare it with the replay to see the difference.':'Try another spot or watch the solution.';
      const hint='Try '+(status==='close'?'a little ':'')+'farther toward the '+dir+' of the pitch.';
      linked('cue',blind?idea:guided?hint+' '+$('prompt').textContent:option?read.message:read.message+' '+hint);
      returnToField();return;
    }
    reviews[round]={status,label,message:option?read.message:''};
    waiting=false;revealed=true;identify();
    $('retry').hidden=true;
    answer=outcome;frames=solution;
    pins[round]=mark;
    record();
    $('debrief').hidden=false;$('annotations').hidden=false;
    $('teachingKey').hidden=!teaching;
    linked('assignment',anonymous()?trainingPrompt:clip.watch);
    const details=$('debrief');details.replaceChildren();
    const keyFrame=textBlock(details,'button','','pinKey');
    keyFrame.id='keyFrame';
    textBlock(keyFrame,'span','Your pin');
    textBlock(keyFrame,'span','Outcome','playMark');
    textBlock(keyFrame,'strong','Key moment');
    keyFrame.onclick=()=>{seek(keyMoment);returnToField()};
    const resultLine=option?(firstOptions[round]?'Alternative found':'On retry'):
      alternate?results[0]+results[1]+' / 2 first try':
      firstTry[0]?'Excellent · 1/1':'0 / 1 first try';
    function review(original){
      comparingOriginal=original;
      const changed=alternate&&!original;
      scoreboard(changed);
      frames=changed?adjusted:solution;
      if(original)frames=extend([build.at(-1)],clip.finish);
      answer=changed?outcome:clip.answer;
      mark=pins[Number(changed)];
      const target=frames.findIndex((f,i)=>i>(alternate?0:build.length-1)&&
        f.players[f.ball][0]===answer[0]&&f.players[f.ball][1]===answer[1]);
      keyMoment=target<0?end():target;
      $('title').textContent=anonymous()?'The first play':clip.topic;
      $('kicker').textContent=changed?'Why it changed':'Why it worked';
      linked('cue',changed?clip.trade:clip.why);
      Tactics.key($('teachingKey'),clip,changed);
      const viewed=reviews[Number(changed)];
      details.querySelector('.otherRead')?.remove();
      if(viewed?.message){
        const idea=textBlock(details,'p','Your read · '+viewed.message,'otherRead');
        Tactics.link(idea);
      }
      if(original)flash(viewed?.status||(results[0]?'correct':'miss'),viewed?.label||(results[0]?'Correct!':'Missed first try'),'Original play');
      else flash(status,label,resultLine);
    }
    const advance=textBlock(details,'button',alternate?'Finish lesson':guided?'What if red moves wider?':'Try a different plan','primary');
    advance.id='advance';
    advance.onclick=()=>{if(alternate)finishLesson();else{newRound(1);returnToField()}};
    const replay=textBlock(details,'button',alternate?'Compare both plays':'Replay the move','alt');
    replay.id='compare';
    replay.onclick=()=>{
      if(alternate){
        review(!comparingOriginal);
        replay.textContent=comparingOriginal?'Show changed play':'Show original play';
      }
      seek(0,true);returnToField();
    };
    review(false);if(!anonymous())showEvidence();
    const at=alternate?1:build.length-1;
    seek(reduce?keyMoment:at,!reduce);
    TouchUI.chime(sound);returnToField();
  }
  $('retryPin').onclick=()=>{
    waiting=false;mark=null;render=true;delete game.dataset.result;
    $('retry').hidden=true;$('verdict').hidden=true;$('decision').hidden=false;
    $('title').textContent='Try another spot';
    promptForRound();
    previousStatus='';seek(end());returnToField();
    $('field').focus({preventScroll:true});
  };
  $('reveal').onclick=()=>checkPin(true);
  function finishLesson(){
    const modal=$('finish');
    const track=path(data.path),next=track[track.indexOf(clips[clip.index])+1];
    const a=report;
    $('stars').replaceChildren();
    for(let i=0;i<3;i++){
      const star=textBlock($('stars'),'i','',i<a.stars?'lit':'');
      star.innerHTML=icon('star');
    }
    $('stars').setAttribute('aria-label',a.stars+' out of 3 stars');
    $('finishLabel').textContent=a.rankUp?'Promoted · '+a.rankUp:a.dailyEarned?'Daily challenge complete':a.skill;
    $('finishTitle').textContent=guided?'Tutorial complete':mode==='daily'?'Challenge complete':'Lesson complete';
    const options=firstOptions.filter(Boolean).length;
    const optionsLine=options?' · '+options+' alternative'+(options===1?'':'s'):'';
    $('finishStats').textContent=(results[0]+results[1])+'/2 matched on the first try'+optionsLine+' · '+(a.earned?'+'+a.earned+' XP':'XP already earned');
    if(a.evidence)textBlock($('finishStats'),'span',a.evidence,'proofLabel');
    $('takeaway').textContent=clip.topic;
    linked('lessonSummary',clip.trade);
    linked('matchCue',clip.watch);
    const target=Journey.current();
    $('nextLabel').textContent='Up next · '+target.label;
    Journey.next($('next'));
    const stay=$('stayCourse');
    stay.hidden=!next||!!data.sideSession||(target.mode==='film'&&target.index===next.index);
    stay.textContent=data.assistance==='off'?'Next without hints':'Next '+(data.path==='all'?'Film Room':clip.coach?.short||'Foundations')+' lesson';
    stay.onclick=()=>{modal.close();load(next.index)};
    let footage=StudyMode.cases.findIndex(({lesson:[key,n]})=>path(key)[n-1].index===clip.index);
    if(footage<0)footage=Journey.footage(clip.index);
    const link=$('matchLink');
    link.hidden=footage<0||mode==='study';
    if(!link.hidden){
      link.textContent='Watch it in '+StudyMode.cases[footage].match;
      link.onclick=()=>{modal.close();Studio.open('study',footage)};
    }
    $('lessonOptions').open=false;
    modal.showModal();modal.scrollTop=0;TouchUI.chime('complete');
  }
  $('again').onclick=()=>{$('finish').close();load(data.index,blind,false,mode)};
  $('seePlans').onclick=()=>{$('finish').close();$('compare').click()};
  function pin(p){
    if(revealed||waiting)return;
    if(startPending){startPending=false;seek(0,true);return}
    if(playhead<end())seek(end());
    mark=p;render=true;position();
  }
  $('field').addEventListener('click',e=>{
    if(tracking){
      const id=camera.nearest(camera.point(e));
      if(id)togglePlayer(id);
      return;
    }
    if(revealed){toggle();return}
    pin(camera.point(e));
  });
  $('field').onkeydown=e=>{
    const k=e.key;
    if(tracking&&k==='Escape'){stopTracking();return}
    if(k===' '){e.preventDefault();toggle();return}
    if(revealed||waiting)return;
    if(k==='Enter'){e.preventDefault();$('confirm').click()}
    if(k.startsWith('Arrow')){
      e.preventDefault();if(playhead<end())seek(end());
      const [x,y]=mark||[50,34],delta=e.shiftKey?1:3;
      pin([clamp(x+delta*((k==='ArrowRight')-(k==='ArrowLeft')),0,100),
        clamp(y+delta*((k==='ArrowDown')-(k==='ArrowUp')),0,68)]);
    }
  };
  $('confirm').onclick=()=>{
    if(startPending){startPending=false;seek(0,true);return}
    if(playhead<end())seek(end());else checkPin();
  };
  function toggle(){if(playing)seek(playhead);else seek(playhead>=end()?0:playhead,true)}
  $('play').onclick=toggle;
  $('step').onclick=()=>seek(Math.floor(playhead+.0001)+1);
  $('seek').oninput=e=>seek(end()*Number(e.target.value)/1000);
  $('rewind').onclick=()=>seek(0,true);
  function settings(){
    $('speed').textContent=data.speed+'×';$('trails').setAttribute('aria-pressed',data.trails);
    render=true;persist();
  }
  $('speed').onclick=()=>{data.speed=data.speed===1?.5:data.speed===.5?1.5:1;settings()};
  $('trails').onclick=()=>{data.trails=!data.trails;settings()};
  let lens='';
  const lenses=document.querySelectorAll('[data-lens]');
  function setLens(value){
    lens=value;
    $('lensTools').hidden=!lens;
    $('lens').setAttribute('aria-pressed',String(!!lens));
    for(const el of lenses)el.setAttribute('aria-pressed',String(el.dataset.lens===lens));
    $('lensTip').textContent=lens==='lanes'?'The two shaded strips are the half-spaces, just inside the wings.':
      lens==='thirds'?'The middle third is shaded. Yellow attack to the right and red to the left.':'';
    render=true;
  }
  for(const el of lenses)el.onclick=()=>setLens(el.dataset.lens);
  $('lens').onclick=()=>setLens(lens?'':(['Build-up','Final third'].includes(clip.phase)?'lanes':'numbers'));
  $('hideLens').onclick=()=>{setLens('');$('lens').focus()};
  let tracking=false,tracked=new Set();
  function trackMessage(){
    const labels=Array.from(tracked,id=>(id[0]==='H'?'Yellow ':'Red ')+'#'+id.slice(1));
    $('trackMessage').textContent=labels.length?labels.join(' · '):'Tap up to three shirts to follow.';
    $('untrack').disabled=!labels.length;
    $('follow').setAttribute('aria-pressed',String(tracking||labels.length>0));
    $('follow').querySelector('span').textContent=labels.length?'Track '+labels.length:'Track';
    render=true;
  }
  function togglePlayer(id){
    if(tracked.has(id))tracked.delete(id);
    else if(tracked.size<3)tracked.add(id);
    else {$('trackMessage').textContent='Tap a tracked shirt to remove it first.';return}
    trackMessage();
  }
  function stopTracking(){
    tracking=false;
    $('spotHelp').hidden=true;trackMessage();
  }
  $('follow').onclick=()=>{
    if(tracking){stopTracking();return}
    seek(playhead);tracking=true;trackMessage();
    $('spotHelp').hidden=false;
  };
  $('doneTracking').onclick=stopTracking;
  $('untrack').onclick=()=>{tracked.clear();trackMessage()};
  $('trackSelect').onchange=e=>{
    if(e.target.value)togglePlayer(e.target.value);
    e.target.value='';
  };
  for(const code of ['H','A'])for(let n=1;n<=11;n++){
    $('trackSelect').add(new Option((code==='H'?'Yellow':'Red')+' #'+n,code+n));
  }

  let guideKey='foundations';
  function fieldGuide(){
    guideKey='foundations';
    $('guideTitle').textContent='Field guide';
    $('guideTabs').replaceChildren();
    const content=$('profile');content.replaceChildren();
    textBlock(content,'p','Foundations · 32 clips','eyebrow');
    textBlock(content,'h2','Read the next play');
    textBlock(content,'p','Each chapter has eight situations. Start with a question, follow the players off the ball and see whether the same pattern repeats.','lead');
    chapters.forEach((chapter,i)=>{
      const set=path('foundations').filter(c=>c.chapter===i);
      const enter=textBlock(content,'button',pad(i+1)+'   '+chapter.name,'chapterLink');
      textBlock(enter,'span',set.filter(c=>studied(c.index)).length+'/8  ›');
      enter.onclick=()=>{
        $('coachGuide').close();data.path='foundations';
        load((set.find(c=>!studied(c.index))||set[0]).index);returnToField();
      };
      textBlock(content,'p',chapter.cue);
    });
    Tactics.link(content);
    $('study').textContent='Browse coach guides';
    $('coachGuide').showModal();$('coachGuide').scrollTop=0;
  }
  function openGuide(key){
    const coach=coachByKey(key)||coaches[0];
    $('guideTitle').textContent='Coach guide';
    guideKey=coach.key;
    const tabs=$('guideTabs');tabs.replaceChildren();
    coaches.forEach(item=>{
      const tab=textBlock(tabs,'button',item.short);
      tab.setAttribute('aria-pressed',String(item===coach));
      tab.onclick=()=>openGuide(item.key);
    });
    const content=$('profile');content.replaceChildren();
    textBlock(content,'p',coach.name,'eyebrow');
    textBlock(content,'h2',coach.label);
    textBlock(content,'p',coach.question,'lead');
    coach.cues.forEach(([title,detail])=>{
      textBlock(content,'h3',title);
      textBlock(content,'p',detail);
    });
    textBlock(content,'h3','Try it on a live broadcast');
    textBlock(content,'p',coach.assignment);
    const source=textBlock(content,'a',coach.source);
    source.href=coach.url;source.target='_blank';source.rel='noopener noreferrer';
    Tactics.link(content);
    $('study').textContent=(!game.hidden&&data.path===guideKey?'Return to ':'Study ')+coach.short+' · '+path(guideKey).filter(c=>studied(c.index)).length+' / 32';
    if(!$('coachGuide').open)$('coachGuide').showModal();
    $('coachGuide').scrollTop=0;
  }
  $('study').onclick=()=>{
    if(guideKey==='foundations'){openGuide('guardiola');return}
    $('coachGuide').close();
    if(game.hidden||data.path!==guideKey)startPath(guideKey);
  };
  $('guide').onclick=()=>clip.coach?openGuide(clip.coach.key):fieldGuide();

  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,' ');
  const searchable=clips.map(c=>norm([c.title,c.topic,c.phase,c.coach?.name,chapters[c.chapter]?.name,c.example,c.why,c.watch,c.trade].join(' ')));
  $('who').add(new Option('All paths','all'));
  $('who').add(new Option('Foundations','foundations'));
  coaches.forEach(c=>$('who').add(new Option(c.name,c.key)));
  $('stage').add(new Option('All levels','all'));
  function stages(){
    const filter=$('stage'),key=$('who').value;
    filter.replaceChildren(new Option(key==='foundations'?'All chapters':'All levels','all'));
    if(key==='foundations'||key==='all')chapters.forEach((c,i)=>filter.add(new Option(c.name,'chapter'+i)));
    if(key!=='foundations')levels.forEach((l,i)=>{if(i)filter.add(new Option(l.name,i))});
  }
  $('situation').add(new Option('All phases','all'));
  for(const phase of new Set(clips.map(c=>c.phase)))$('situation').add(new Option(phase,phase));
  function filtered(){
    const words=norm($('query').value).split(' ').filter(Boolean);
    return path($('who').value).filter(c=>{
      const i=c.index;
      const stage=$('stage').value;
      if(stage!=='all'&&stage!==(c.coach?String(c.level):'chapter'+c.chapter))return false;
      if($('situation').value!=='all'&&$('situation').value!==c.phase)return false;
      if(!words.every(word=>searchable[i].includes(word)))return false;
      switch($('status').value){
        case 'new':return !studied(i);
        case 'missed':return studied(i)&&(data.latest[i]||data.best[i]).includes(0);
        case 'read':return points(i)===2;
        default:return true;
      }
    });
  }
  function chooseFromList(item,test){
    if($('menu').open)$('menu').close();
    data.path=$('who').value;
    load(item.index,test);
    returnToField();
  }
  function shuffle(){
    let candidates=filtered();
    if(!candidates.length){library();return}
    if(candidates.length>1)candidates=candidates.filter(c=>c.index!==data.index);
    chooseFromList(candidates[Math.floor(Math.random()*candidates.length)],true);
  }
  function showList(){
    const list=$('list');list.replaceChildren();
    const found=filtered();
    $('matches').textContent=found.length+(found.length===1?' clip':' clips');
    $('blind').disabled=!found.length;
    let lastLevel=-1;
    for(const item of found){
      const {index,level,coach}=item;
      const section=coach?levels[level]:chapters[item.chapter];
      if(section!==lastLevel){
        const heading=textBlock(list,'h3',section.name);
        textBlock(heading,'small',section.goal);
        lastLevel=section;
      }
      const btn=textBlock(list,'button','');
      const number=$('who').value!=='all'?item.number:item.ordinal;
      textBlock(btn,'small',pad(number));
      const info=textBlock(btn,'span','','info');
      textBlock(info,'span',item.topic);
      textBlock(info,'small',(coach?coach.short+' · ':'')+item.phase);
      if(studied(index)){
        const badge=textBlock(btn,'span',points(index)+'/2','rating');
        badge.setAttribute('aria-label',points(index)+' of two predictions matched');
      }
      if(index===data.index&&(game.hidden?!data.blind:!anonymous()))btn.setAttribute('aria-current','true');
      btn.onclick=()=>chooseFromList(item,false);
    }
    if(!found.length)textBlock(list,'p','No clips match these filters. Clear them to see the whole course.');
    list.scrollTop=0;
  }
  function resetFilters(selected='all'){
    $('query').value='';
    $('who').value=selected;stages();
    for(const id of ['stage','situation','status'])$(id).value='all';
    showList();
  }
  function library(selected='all'){
    const ideas=Object.keys(data.alternatives||{}).length;
    $('summary').textContent=total()+' of '+clips.length+' clips studied · '+maxPoints()+' of '+clips.length*2+' predictions matched across attempts.'+
      (ideas?' '+ideas+' viable alternative'+(ideas===1?'':'s')+' found.':'');
    resetFilters(selected);
    $('menu').showModal();
    const current=$('list').querySelector('[aria-current]');
    if(current)$('list').scrollTop=Math.max(0,current.offsetTop-75);
  }
  $('query').oninput=showList;
  $('who').onchange=()=>{stages();showList()};
  for(const id of ['stage','situation','status'])$(id).onchange=showList;
  $('clearFilters').onclick=()=>resetFilters();
  $('blind').onclick=shuffle;
  $('allClips').onclick=()=>library('all');
  $('clip').onclick=()=>library(anonymous()?'all':data.path);

  function showNotes(){
    $('entries').replaceChildren();
    for(const item of data.notes){
      const card=document.createElement('article');
      textBlock(card,'h3',item.name);
      if(item.tactic)textBlock(card,'small',item.tactic);
      textBlock(card,'p',item.observation);
      item.possessions?.forEach((line,i)=>{if(line)textBlock(card,'p','Possession '+(i+1)+' · '+line)});
      if(item.counter)textBlock(card,'p',item.counter);
      const remove=textBlock(card,'button','Delete note');
      remove.onclick=()=>{
        if(remove.textContent==='Delete note'){remove.textContent='Confirm deletion';return}
        data.notes=data.notes.filter(n=>n!==item);persist();showNotes();
      };
      $('entries').append(card);
    }
  }
  $('notebook').onclick=$('note').onclick=()=>{
    $('fieldTask').textContent=game.hidden?trainingPrompt:$('assignment').textContent;
    showNotes();$('journal').showModal();
  };
  $('entry').onsubmit=e=>{
    e.preventDefault();
    const fields=['matchName','observation','counter'].map(id=>$(id).value.trim());
    if(!fields[0]||!fields[1])return;
    const tactic=game.hidden?'':anonymous()?'Blind read':(clip.coach?clip.coach.short+' · ':'')+(revealed||studied(clip.index)?clip.topic:clip.title);
    const possessions=[1,2,3].map(i=>$('pos'+i).value.trim());
    data.notes.unshift({name:fields[0],observation:fields[1],counter:fields[2],tactic,possessions});
    $('liveTest').open=false;
    persist();showNotes();$('entry').reset();$('saved').textContent=persistent?'Saved on this device.':'Saved for this session only.';
  };
  $('help').onclick=()=>$('instructions').showModal();
  document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
  function openRoute(){
    const hash=location.hash.slice(1);
    if(window.Studio?.route(hash))return;
    const [key,id]=hash.split('-');
    if(coachByKey(key)||key==='foundations'){
      const list=path(key),index=Number(id)-1;
      data.path=key;
      if(list[index])load(list[index].index);
      else startPath(key);
      history.replaceState(null,'',location.pathname+location.search);
    }else if(hash==='room'){
      history.replaceState(null,'',location.pathname+location.search);
      showHome();room();
    }else if(hash==='library'){
      history.replaceState(null,'',location.pathname+location.search);
      showHome();library();
    }else if(/^[a-z0-9-]+$/i.test(hash)&&hash!=='film'){
      location.replace('./academy.html'+location.hash);
    }else if(hash==='film'){
      const active=Journey.recent('film');
      if(active)enter({...active,resume:true});
      else load(data.index,!!data.blind,true,data.sideSession||(data.inLesson&&data.guided?'tutorial':'course'));
    }
    else showHome();
  }
  window.FilmRoom={
    home:showHome,score,room,enter,
    play(key,number,test){
      const next=path(key)[number-1];
      if(!next)return;
      special(next,'study',!!test);
    }
  };
  window.addEventListener('hashchange',openRoute);
  Training.init(data,index=>special(clips[index],'practice'));
  Journey.init(data);
  settings();openRoute();requestAnimationFrame(tick);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
