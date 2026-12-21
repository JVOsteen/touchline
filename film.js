(() => {
  const $=id=>document.getElementById(id);
  const {icon}=TouchUI;
  const {coaches,levels,chapters,clips,path,coachByKey}=Course;
  const narrow=matchMedia('(max-width:900px)');
  function orderEvidence(){
    const card=$('evidence');
    if(narrow.matches)$('readout').append(card);
    else document.querySelector('.arena').append(card);
  }
  narrow.addEventListener('change',orderEvidence);
  orderEvidence();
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
  // Each path shows progress across the same underlying clips.
  const paths=[{key:'all',short:'Full course',name:'Full course'},{key:'foundations',short:'Foundations',name:'Foundations'},...coaches];
  const pathButtons=paths.map(item=>{
    const btn=document.createElement('button');
    btn.dataset.path=item.key;
    btn.innerHTML='<span>'+item.short+'</span><small></small>';
    btn.onclick=()=>startPath(item.key);
    $('paths').append(btn);
    return btn;
  });
  function startPath(key){
    const track=path(key);
    const next=track.find(c=>c.index===data.resume[key]&&!studied(c.index))||
      track.find(c=>!studied(c.index))||track.find(c=>points(c.index)<2)||track[0];
    data.path=key;
    load(next.index);returnToField();
  }
  function score(){
    pathButtons.forEach(btn=>{
      const list=path(btn.dataset.path),n=list.filter(c=>studied(c.index)).length;
      btn.setAttribute('aria-pressed',String(btn.dataset.path===data.path));
      btn.querySelector('small').textContent=n+'/'+list.length;
      btn.style.setProperty('--progress',n/list.length*100+'%');
    });
    $('count').textContent=total()+'/'+clips.length;
    $('total').title=total()+' clips completed. '+maxPoints()+' of '+clips.length*2+' predictions matched.';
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
    const status=revealed?(round?(comparingOriginal?'Original plan':'Adjusted plan'):playing?'Replay':'Review'):reached?'Freeze frame':playing?'In play':'Paused';
    if(status!==previousStatus){
      $('live').textContent=status;previousStatus=status;
    }
    $('step').disabled=reached;
    if(!revealed) {
      $('confirm').disabled=reached&&!mark;
      $('confirm').textContent=!reached?'Skip to freeze':mark?'Play out my prediction':'Tap the pitch to predict';
    }
  }
  function tick(now){
    if(playing&&!live()&&!document.hidden){
      playhead+=Math.min(120,Math.max(0,now-last))*data.speed/1450;
      if(playhead>=end())seek(end());
      else position();
      render=true;
    }
    last=now;
    if(render||camera.dirty()) {
      const atEnd=playhead>=end();
      const atTarget=Math.abs(playhead-keyMoment)<.27;
      const counts=camera.draw(frames,playhead,data.trails,atEnd||revealed?mark:null,revealed&&(atEnd||atTarget)?answer:null,tracked,lens);
      if(counts){
        const line='Within 15 m   ·   Yellow '+counts.H+'   /   Red '+counts.A;
        if($('lensTip').textContent!==line)$('lensTip').textContent=line;
      }
      render=false;
    }
    requestAnimationFrame(tick);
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
  function identify(){
    const who=clip.coach;
    const hidden=blind&&!revealed;
    const label=$('coachName');
    label.textContent=hidden?'Blind read':who?who.name:'Foundations';
    label.className=hidden||!who?'':clip.side==='A'?'redSide':'yellowSide';
    const level=who?levels[clip.level]:chapters[clip.chapter];
    $('phase').textContent=hidden?'Predict':clip.phase;
    $('difficulty').textContent=hidden?'':level.name===clip.phase?'Level '+clip.level+' of 4':level.name;
    $('difficulty').title=levels[clip.level].goal;
    $('contextInfo').hidden=!who||hidden;
    document.querySelector('.kit.yellow span').textContent=who&&!hidden&&clip.side==='H'?who.short:'attacks right';
    document.querySelector('.kit.red span').textContent=who&&!hidden&&clip.side==='A'?who.short:'attacks left';
    $('contextInfo').textContent=who&&!hidden?who.short+' · '+(clip.side==='A'?'Red':'Yellow'):'';
    $('guide').hidden=hidden;
    $('guideName').textContent=who?'Coach guide':'Field guide';
  }
  function newRound(number){
    stopTracking();
    round=number;comparingOriginal=false;mark=null;revealed=false;answer=null;previousStatus='';
    const alternate=round===1;
    frames=build;
    if(alternate){
      const freeze=build.at(-1),first=clip.alternate[0];
      // Keep the forward pass hidden when it gives away the new opening.
      const early=first.ball===clip.alternate.at(-1).ball;
      const move=early?Object.fromEntries(Object.entries(first.move).filter(([id])=>id[0]!==first.ball[0])):first.move;
      frames=extend([freeze],[{move,ball:early?freeze.ball:first.ball}]);
    }
    $('decision').hidden=false;$('debrief').hidden=true;
    $('evidence').hidden=true;
    identify();
    $('title').textContent=alternate?'The adjustment':blind?'Read the game':clip.title;
    $('kicker').textContent=alternate?'02 / 02 · New plan':'01 / 02 · Watch off the ball';
    $('cue').textContent=alternate?clip.adjustment+'.':
      blind?'Follow both teams as the ball moves. Look for the player whose movement forces someone else to make a choice.':clip.focus;
    $('prompt').textContent=alternate?clip.secondQuestion:clip.question;
    $('assignment').textContent=blind?trainingPrompt:alternate?clip.watch:chapters[clip.chapter]?.cue||scouting[clip.phase]||trainingPrompt;
    const inPath=data.path!=='all';
    $('clip').textContent='Clip '+pad(inPath?clip.number:clip.ordinal)+' / '+path(data.path).length;
    $('clip').title='Choose a clip';
    seek(reduce?end():0,!reduce);
    score();persist();
  }
  function load(index,test=false,restore=false){
    data.index=clips[index]?index:path('all')[0].index;blind=test;
    data.resume[data.path]=data.index;
    tracked.clear();
    if(!restore)data.attempt=null;
    clip=clips[data.index];results=[];pins=[];
    if(blind){
      const flip=([x,y])=>[x,68-y];
      const mirror=points=>Object.fromEntries(Object.entries(points).map(([id,point])=>[id,flip(point)]));
      const series=items=>items.map(step=>({...step,move:mirror(step.move)}));
      clip={...clip,start:mirror(clip.start),answer:flip(clip.answer),build:series(clip.build),
        finish:series(clip.finish),alternate:series(clip.alternate)};
    }
    build=extend([{players:clip.start,ball:clip.ball}],clip.build);
    const attempt=data.attempt;
    if(restore&&attempt?.index===data.index&&attempt.firstPin&&!blind){
      pins[0]=attempt.firstPin;results[0]=attempt.hit;newRound(1);
    }else newRound(0);
  }
  function returnToField(){
    const headerBottom=document.querySelector('header').getBoundingClientRect().bottom;
    if($('field').getBoundingClientRect().top<Math.max(0,headerBottom))window.scrollTo({top:0,behavior:'instant'});
  }
  function record(hit) {
    results[round]=Number(hit);
    if(round===0){
      data.attempt=blind?null:{index:data.index,firstPin:mark,hit:Number(hit)};
      persist();
    }else{
      data.attempt=null;
      data.latest[data.index]=[results[0],results[1]];
      const prev=data.best[data.index]||[0,0];
      data.best[data.index]=results.map((correct,i)=>Math.max(correct,prev[i]));
      score();persist();
    }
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
    link.href=clip.url;link.target='_blank';link.rel='noopener noreferrer';
  }
  function showResult(){
    if(!mark||revealed)return;
    stopTracking();revealed=true;identify();
    const alternate=round===1;
    const fork=frames.at(-1);
    const held=alternate&&clip.alternate[0].ball===clip.alternate.at(-1).ball;
    const adjusted=alternate?extend(held?[build.at(-1),fork]:[build.at(-1)],clip.alternate):null;
    frames=alternate?adjusted:extend(build,clip.finish);
    const final=frames.at(-1);
    // The pressure bait clip asks for the reception before the carry.
    const outcome=alternate&&clip.firstReception?frames[2].players[final.ball]:final.players[final.ball];
    answer=alternate?outcome:clip.answer;
    const dist=Math.hypot(mark[0]-answer[0],mark[1]-answer[1]);
    const hit=dist<=8.25;
    record(hit);
    $('decision').hidden=true;
    $('debrief').hidden=false;
    $('title').textContent=clip.topic;
    $('kicker').textContent=hit?'You read the play':dist<15?'Close to the opening':'A different outcome';
    $('cue').textContent=alternate?clip.trade:clip.why;
    $('assignment').textContent=clip.watch;
    const details=$('debrief');details.replaceChildren();
    const keyFrame=textBlock(details,'button','','pinKey');
    keyFrame.id='keyFrame';
    textBlock(keyFrame,'span','Your pin');
    textBlock(keyFrame,'span','Outcome','playMark');
    textBlock(keyFrame,'strong','Freeze play');
    keyFrame.onclick=()=>{seek(keyMoment);returnToField()};
    function locateAnswer(start){
      const target=frames.findIndex((f,i)=>i>start&&f.players[f.ball][0]===answer[0]&&f.players[f.ball][1]===answer[1]);
      keyMoment=target<0?end():target;
    }
    locateAnswer(alternate?0:build.length-1);
    if(alternate){
      const receiver=(final.ball[0]==='H'?'Yellow':'Red')+' #'+final.ball.slice(1);
      textBlock(details,'p',receiver+' finishes with the ball. You read '+(results[0]+results[1])+' of 2 outcomes on this viewing.');
    }
    const track=path(data.path),current=track.findIndex(c=>c.index===data.index);
    const next=track[current+1];
    const nextLabel=blind?'Another blind read':!next?'See progress':next.level!==clip.level?'Next level':next.chapter!==clip.chapter?'Next chapter':'Next clip';
    const button=textBlock(details,'button',alternate?nextLabel:'Test the adjustment','primary');
    button.id='advance';
    button.onclick=()=>{
      if(!alternate)newRound(1);
      else if(blind)shuffle();
      else if(!next)library();
      else load(next.index);
      returnToField();
    };
    const replay=textBlock(details,'button',alternate?'Compare both plans':'Replay the full move','alt');
    replay.id='compare';let original=false;
    replay.onclick=()=>{
      if(alternate) {
        original=!original;comparingOriginal=original;
        frames=original?extend([build.at(-1)],clip.finish):adjusted;
        answer=original?clip.answer:outcome;
        mark=pins[original?0:1];
        locateAnswer(0);
        $('cue').textContent=original?clip.why:clip.trade;
        $('kicker').textContent=original?'Original plan':'Adjusted plan';
        replay.textContent=original?'Show adjusted plan':'Show original plan';
      }
      seek(0,true);returnToField();
    };
    showEvidence();
    pins[round]=mark;
    const at=alternate?1:build.length-1;
    seek(at,true);returnToField();
  }
  function pin(p){
    if(revealed)return;
    if(playhead<end()){seek(end());return}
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
    if(revealed)return;
    if(k==='Enter'){e.preventDefault();$('confirm').click()}
    if(k.startsWith('Arrow')){
      e.preventDefault();if(playhead<end())seek(end());
      const [x,y]=mark||[50,34],delta=e.shiftKey?1:3;
      pin([clamp(x+delta*((k==='ArrowRight')-(k==='ArrowLeft')),0,100),
        clamp(y+delta*((k==='ArrowDown')-(k==='ArrowUp')),0,68)]);
    }
  };
  $('confirm').onclick=()=>{if(playhead<end())seek(end());else showResult()};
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
    $('study').textContent=(data.path===guideKey?'Return to ':'Study ')+coach.short+' · '+path(guideKey).filter(c=>studied(c.index)).length+' / 32';
    if(!$('coachGuide').open)$('coachGuide').showModal();
    $('coachGuide').scrollTop=0;
  }
  $('study').onclick=()=>{
    if(guideKey==='foundations'){openGuide('guardiola');return}
    $('coachGuide').close();
    if(data.path!==guideKey)startPath(guideKey);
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
      if(index===data.index)btn.setAttribute('aria-current','true');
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
  function library(){
    $('summary').textContent=total()+' of '+clips.length+' clips studied · '+maxPoints()+' of '+clips.length*2+' predictions matched across attempts.';
    resetFilters(data.path);
    $('menu').showModal();
    const current=$('list').querySelector('[aria-current]');
    if(current)$('list').scrollTop=Math.max(0,current.offsetTop-75);
  }
  $('query').oninput=showList;
  $('who').onchange=()=>{stages();showList()};
  for(const id of ['stage','situation','status'])$(id).onchange=showList;
  $('clearFilters').onclick=()=>resetFilters();
  $('blind').onclick=shuffle;
  $('scenes').onclick=$('total').onclick=$('clip').onclick=library;

  function showNotes(){
    $('entries').replaceChildren();
    for(const item of data.notes){
      const card=document.createElement('article');
      textBlock(card,'h3',item.name);
      if(item.tactic)textBlock(card,'small',item.tactic);
      textBlock(card,'p',item.observation);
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
    $('fieldTask').textContent=$('assignment').textContent;
    showNotes();$('journal').showModal();
  };
  $('entry').onsubmit=e=>{
    e.preventDefault();
    const fields=['matchName','observation','counter'].map(id=>$(id).value.trim());
    if(!fields[0]||!fields[1])return;
    const tactic=(clip.coach?clip.coach.short+' · ':'')+(revealed||studied(clip.index)?clip.topic:clip.title);
    data.notes.unshift({name:fields[0],observation:fields[1],counter:fields[2],tactic});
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
    const [key,id]=hash.split('-');
    if(coachByKey(key)||key==='foundations'){
      const list=path(key),index=Number(id)-1;
      data.path=key;
      if(list[index])load(list[index].index);
      else startPath(key);
      history.replaceState(null,'',location.pathname+location.search);
    }else if(hash==='library'){
      history.replaceState(null,'',location.pathname+location.search);
      load(data.index,false,true);library();
    }else if(/^[a-z0-9-]+$/i.test(hash)&&hash!=='film'){
      location.replace('./academy.html'+location.hash);
    }else load(data.index,false,true);
  }
  window.addEventListener('hashchange',openRoute);
  settings();openRoute();requestAnimationFrame(tick);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
