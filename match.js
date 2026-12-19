(() => {
  const $=id=>document.getElementById(id);
  const glyphs={
    pitch:'M2 4H22V20H2Z M12 4V20 M2 9H5V15H2M22 9H19V15H22 M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
    book:'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21',
    calendar:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 14H9M15 14H16M8 17H9',
    cup:'M6 3H18V9C18 18 6 18 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17',
    help:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2L12 13V14M12 17V17.2',
    mute:'M3 9H7L12 5V19L7 15H3ZM17 10L21 14M21 10L17 14',
    sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',
    pass:'M10 16a4 4 0 1 1-8 0a4 4 0 1 1 8 0M7 8Q12 3 21 6M17 2L21 6L17 10M14 16H21',
    run:'M16 4a1.6 1.6 0 1 1-3.2 0a1.6 1.6 0 1 1 3.2 0M5 10L8 7L13 8L16 12H21M13 8L10 14L15 16L14 22M10 14L7 19H2',
    shoot:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 1V6M12 18V23M1 12H6M18 12H23M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
    undo:'M9 5L3 11L9 17M4 11H13Q21 11 21 20',
    restart:'M4 9A9 9 0 1 1 4 16M4 3V9H10',
    bulb:'M8 16C8 13 5 13 5 9A7 7 0 1 1 19 9C19 13 16 13 16 16ZM9 19H15M11 22H13',
    close:'M6 6L18 18M6 18L18 6', play:'M6 4V20L20 12Z',
    star:'M12 2L15 8.5L22 9.5L17 14.5L18 22L12 18L6 22L7 14.5L2 9.5L9 8.5Z'
  };
  const icon=(name,empty=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="'+(empty?'empty':'')+'" fill="'+(name==='star'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[name]+'"/></svg>';
  document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
  const stars=n=>[1,2,3].map(i=>icon('star',i>n)).join('');
  const two=n=>String(n).padStart(2,'0');
  for(const team of ['home','away']) TouchArt.crest($(team).getContext('2d'),team);
  const logo=$('logo').getContext('2d');
  logo.fillStyle='#ffda3d';
  [[5,4,16],[0,10,18],[5,16,13]].forEach(([x,y,w])=>logo.fillRect(x,y,w,3));
  logo.translate(24,12);
  for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++) {
    let r=Math.hypot(x,y),a=Math.atan2(y,x);
    if(r>11)continue;
    const panel=Math.cos(5*a+.55);
    logo.fillStyle=r<4.2+panel*.54||(panel<-.68&&r>7)||(panel>.91&&r<8)||r>10.3?'#11192d':y>=5?'#a1bad3':'#fff';
    logo.fillRect(x,y,1,1);
  }
  const key='touchline-matchday-v1';
  let data={index:0,best:[],sound:false,moves:[],hint:false,miss:false};
  try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
  if(!Array.isArray(data.best))data.best=[];
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{}};
  let f,s,events=[],motion=null,press=null,notes='',showHint=false,keyboard=0;
  let audio=null;
  const ui={mode:'pass',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
  const pitch=makePitch($('pitch'));
  function soundToggle(){
    $('sound').innerHTML=icon(data.sound?'sound':'mute');
    const label=data.sound?'Turn sound off':'Turn sound on';
    $('sound').title=label;$('sound').setAttribute('aria-label',label);
  }
  function unlock(){
    if(!data.sound)return;
    try{audio ||= new AudioContext(); if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
  }
  function sound(which) {
    if(!data.sound||!audio)return;
    const tones={pass:[190,95],run:[130,170],shot:[180,82],defend:[210,130],win:[392,494,587,784],lose:[240,155,115],click:[410]};
    const beat=which==='win'||which==='lose'?.12:.05;
    (tones[which]||tones.click).forEach((freq,i)=>{
      const t=audio.currentTime+i*beat,osc=audio.createOscillator(),amp=audio.createGain();
      osc.type='triangle';osc.frequency.value=freq;osc.connect(amp);amp.connect(audio.destination);
      amp.gain.setValueAtTime(.001,t);amp.gain.exponentialRampToValueAtTime(.19,t+.008);
      amp.gain.exponentialRampToValueAtTime(.001,t+beat*1.5);osc.start(t);osc.stop(t+beat*1.6);
    });
  }
  $('sound').onclick=()=>{data.sound=!data.sound;unlock();sound('click');soundToggle();save()};
  document.addEventListener('pointerdown',unlock);
  function clearSelection(){
    press=null;ui.chosen=null;ui.dest=null;ui.hover=null;keyboard=-1;ui.showRange=false;
    ui.mode=f.defend?'run':'pass';
  }
  const initial=()=>f.defend?'Drag your yellow defenders to cover the red routes. Press Play attack when you’re ready.':'Tap a yellow teammate to pass. Drag a player into space to make a run.';
  const cue=text=>{$('cue').textContent=text};
  function reset(index,restore=false) {
    data.index=fixtures[index]?index:0; f=fixtures[data.index];s=Match.start(f);
    if(!restore)Object.assign(data,{moves:[],hint:false,miss:false});
    const moves=data.moves;
    data.moves=[];events=[];motion=null;ui.animation=ui.track=null;showHint=false;notes='';
    if(restore && Array.isArray(moves)) {
      try{
        for(const move of moves.slice(0,8)){
          const event=Match.apply(f,s,move);
          if(event.error)break;
          events.push({...event,before:s});data.moves.push(move);s=event.after;
        }
      }catch{reset(data.index);return}
      notes=events.at(-1)?.note||'';
    }
    clearSelection();update();save();
  }
  const total=()=>data.best.reduce((a,n)=>a+(n||0),0);
  const rating=()=>3-Number(data.hint)-Number(data.miss);
  function meter(id,remain,max,label) {
    $(id).hidden=!max;
    $(id).querySelector('strong').innerHTML='<span class="sr">'+remain+' of '+max+' '+label+' left</span>'+Array.from({length:max},(_,i)=>'<b class="'+(i<remain?'on':'')+'"></b>').join('');
  }
  function controls(){
    const busy=!!motion || !!s.result;
    $('reviewControls').hidden=!motion?.replaying;
    $('liveControls').hidden=!!motion?.replaying;
    $('pass').hidden=!!f.defend;
    $('pass').disabled=busy||!s.passes;$('run').disabled=busy||!s.runs;
    $('pass').setAttribute('aria-pressed',ui.mode==='pass'&&!!s.passes);
    $('run').setAttribute('aria-pressed',ui.mode==='run'&&!!s.runs);
    $('run').querySelector('span').textContent=f.defend?'Move':'Run';
    $('shoot').querySelector('span').textContent=f.defend?'Play attack':'Shoot';
    $('shoot').querySelector('i').innerHTML=icon(f.defend?'play':'shoot');
    $('shoot').classList.toggle('expand',!!f.defend);
    $('shoot').disabled=busy;
    $('undo').disabled=!!motion||!events.length;
    $('hint').disabled=!!motion;
    $('pitch').setAttribute('aria-label',f.title+'. '+(f.defend?'Defend the goal on the right.':'Attack the goal on the right. Ball with yellow number '+s.ball.n+'.')+' '+s.runs+' runs, '+s.passes+' passes remaining.');
  }
  function score() {
    $('opponent').textContent=f.opponent;
    $('clock').textContent=f.minute+'′';
    $('for').textContent=f.score[0]+Number(!f.defend&&!!s.result?.win);
    $('against').textContent=f.score[1]+Number(!!f.defend&&!!s.result&&!s.result.win);
  }
  function update(){
    score();controls();
    ui.analyze=showHint;
    $('number').textContent='Match '+two(data.index+1)+' / '+fixtures.length;
    $('title').textContent=f.title;$('intro').textContent=f.intro;
    $('count').textContent=total()+'/'+(fixtures.length*3);
    $('total').setAttribute('aria-label','Fixtures. '+total()+' stars out of '+fixtures.length*3);
    $('stars').innerHTML=stars(data.best[data.index]||0);
    $('stars').setAttribute('aria-label',(data.best[data.index]||0)+' stars');
    meter('passes',s.passes,f.passes||0,'passes');meter('runs',s.runs,f.runs,'runs');
    $('phase').textContent=showHint?'Tactical hint':f.defend?'Out of possession':'In possession';
    $('hint').querySelector('span').textContent=showHint?'Hide hint':'Show hint';
    cue(showHint?f.hint+(f.defend?'':' White lanes are open. Red lanes are risky.'):notes||initial());
    TouchArt.coach($('coach').getContext('2d'),showHint?'think':events.length?'happy':'normal');
    $('brief').hidden=!!s.result;$('report').hidden=!s.result;
    $('flash').hidden=!s.result&&!motion?.replaying;
    if(motion?.replaying)$('flash').textContent='Replay';
    ui.track=s.result?events.at(-1):null;
    if(s.result)report();
  }
  function report(){
    const {win,title,detail}=s.result;
    const inSeason=data.best.filter(Boolean).length;
    const last=data.index===fixtures.length-1;
    const summary=events.map(ev=>ev.kind==='run'?'Run #'+ev.n:ev.kind==='pass'?'Pass to #'+ev.n:ev.kind==='shot'?'Shot':'Defend').join(' · ');
    $('flash').textContent=title;
    $('report').innerHTML='<section><div class="meta"><span>Match '+two(data.index+1)+'</span><span class="rating" aria-label="'+(win?rating():0)+' stars">'+stars(win?rating():0)+'</span></div>'+
      '<h2 class="'+(win?'':'failure')+'">'+title+'</h2>'+
      (win?'<h3>'+f.concept+'</h3><p>'+(detail?detail+' ':'')+f.lesson+'</p><p><strong>Watch the replay. </strong>'+f.watch+'</p>':
        '<p>'+detail+'</p><p><strong>Try this. </strong>'+f.hint+'</p>')+
      '<p class="sequence">'+summary+'</p>'+
      '<div class="actions"><button class="primary" id="next">'+(win?(last?'Season results':'Next match'):'Undo last move')+'</button>'+
      '<button class="alt" id="replay">'+icon('play')+'Replay</button><button class="alt" id="retry">Retry</button></div>'+
      '<a href="academy.html#'+f.study+'">'+icon('book')+'Practice in Academy</a></section>';
    $('next').onclick=()=>win?(last?openList():reset(data.index+1)):undo();
    $('retry').onclick=()=>reset(data.index);
    $('replay').onclick=()=>{clearSelection();showHint=false;begin(0,true);showPitch()};
    $('next').addEventListener('click',showPitch);
    $('retry').addEventListener('click',showPitch);
    if(last&&win&&inSeason===fixtures.length)$('next').textContent='Season complete · '+total()+' stars';
  }
  function showPitch(){
    if($('pitch').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:'instant'});
  }
  function replayCue(event){
    if(event.kind==='run')return 'Watch #'+event.n+'. '+event.note;
    if(event.after.result&&!event.after.result.win)return event.after.result.detail;
    if(event.kind==='pass'){
      const a=event.from,b=event.to,defenders=event.before.rivals;
      const nearest=defenders.reduce((p,q)=>Match.distance(p,b)<Match.distance(q,b)?p:q);
      const mark=Match.find(event.after.rivals,nearest.n);
      return 'Pass to #'+b.n+'. '+(Math.abs(a.y-b.y)>22?'Watch how the switch changes the angle of attack.':
        Match.distance(mark,nearest)>1?'Follow red #'+nearest.n+' as the ball travels. What space opens up?':'Look at the defenders on either side of this passing lane.');
    }
    return f.defend?event.after.result.detail:'The shot beats the keeper. '+f.watch;
  }
  function replayButtons(){
    $('pause').textContent=motion.pausedAt!=null?'Resume':'Pause';
    $('back').disabled=motion.index===0;
    $('forward').disabled=motion.index===events.length-1;
    $('flash').textContent='Replay · '+(motion.index+1)+' / '+events.length;
  }
  function begin(index,replaying,paused=false){
    const event=events[index];
    motion={index,replaying,start:performance.now(),duration:ui.reduced?90:
      (event.via?1050:Math.min(820,300+Match.distance(event.from,event.to)*7))*(replaying?1.55:1)};
    s=event.before;ui.animation={event,t:0};
    if(!replaying||!index)update();
    else {score();meter('passes',s.passes,f.passes||0,'passes');meter('runs',s.runs,f.runs,'runs')}
    if(replaying){
      if(paused)motion.pausedAt=motion.start;
      replayButtons();cue(replayCue(event));
    }
    if(!paused)sound(event.kind);
  }
  $('pause').onclick=()=>{
    if(!motion?.replaying)return;
    if(motion.pausedAt!=null){
      motion.start+=performance.now()-motion.pausedAt;motion.pausedAt=null;
    }else motion.pausedAt=performance.now();
    replayButtons();
  };
  $('back').onclick=()=>{if(motion?.replaying&&motion.index>0)begin(motion.index-1,true,true)};
  $('forward').onclick=()=>{if(motion?.replaying&&motion.index+1<events.length)begin(motion.index+1,true,true)};
  $('finish').onclick=()=>{
    if(!motion?.replaying)return;
    motion=null;ui.animation=null;s=events.at(-1).after;clearSelection();update();
  };
  let lastDraw=0;
  function tick(now){
    if(motion && motion.pausedAt==null){
      const raw=Math.max(0,(now-motion.start)/motion.duration);
      ui.animation.t=Math.min(raw,1);
      if(raw>=(motion.replaying?1.24:1)){
        const {replaying,index}=motion,event=events[index];
        motion=null;ui.animation=null;s=event.after;
        if(replaying&&index<events.length-1)begin(index+1,true);
        else{
          notes=event.note||'';
          if(s.result){
            if(s.result.win) {
              data.best[data.index]=Math.max(data.best[data.index]||0,rating());
              ui.celebrate=now;
            } else data.miss=true;
            sound(s.result.win?'win':'lose');
          }
          clearSelection();update();save();
        }
      }
    }
    if(!document.hidden&&(motion||press||ui.hover||ui.dest||now-ui.celebrate<1800||now-lastDraw>70)){
      pitch.draw(f,s,ui,now);lastDraw=now;
    }
    requestAnimationFrame(tick);
  }
  function play(move){
    if(s.result||motion)return;
    const event=Match.apply(f,s,move);
    if(event.error){cue(event.error);return}
    clearSelection();events.push({...event,before:s});data.moves.push(move);
    showHint=false;notes='';begin(events.length-1,false);
  }
  function undo(){
    if(!events.length||motion)return;
    s=events.pop().before;data.moves.pop();clearSelection();
    showHint=false;notes=events.at(-1)?.note||'';update();save();
  }
  function mode(name){
    if(motion||s.result||f.defend&&name==='pass')return;
    clearSelection();ui.mode=name;showHint=false;update();
    cue(name==='run'?'Select a yellow player, then tap where you want them to run.':'Tap a yellow teammate to pass the ball.');
  }
  $('pass').onclick=()=>mode('pass');
  $('run').onclick=()=>mode('run');
  $('shoot').onclick=()=>play({kind:f.defend?'defend':'shot'});
  $('shoot').onmouseenter=()=>{ui.showRange=true};
  $('shoot').onmouseleave=()=>{ui.showRange=false};
  $('restart').onclick=()=>reset(data.index);
  $('undo').onclick=undo;
  $('hint').onclick=()=>{showHint=!showHint;if(showHint)data.hint=true;update();save()};
  function choose(p){
    if(!p)return;
    if(ui.mode==='pass'){play({kind:'pass',n:p.n});return}
    if(!f.defend && p.n===s.ball.n){cue('Select a player without the ball.');return}
    ui.chosen=p.n;ui.dest=null;ui.hover=null;
    cue('Tap the grass to move #'+p.n+'. The circle shows how far they can run.');
  }
  const canvas=$('pitch');
  canvas.onpointerdown=e=>{
    if(e.button!==0||motion||s.result||!e.isPrimary)return;
    const pos=pitch.pointer(e),p=pitch.hit(s,pos);
    canvas.setPointerCapture(e.pointerId);
    press={id:e.pointerId,pos,p,drag:false};
  };
  canvas.onpointermove=e=>{
    if(motion||s.result)return;
    const pos=pitch.pointer(e),over=pitch.hit(s,pos);
    if(press?.id===e.pointerId&&press.p&&s.runs&&(f.defend||press.p.n!==s.ball.n)&&Match.distance(press.pos,pos)>4) {
      ui.mode='run';ui.chosen=press.p.n;press.drag=true;controls();
    }
    if(ui.chosen) ui.dest=pitch.field(pos);
    ui.hover=over?.n;
    canvas.style.cursor=over?'pointer':'crosshair';
  };
  canvas.onpointerup=e=>{
    if(!press||e.pointerId!==press.id)return;
    const {p,drag}=press;press=null;
    const point=pitch.field(pitch.pointer(e));
    ui.hover=null;
    if(ui.chosen){
      if(p?.n===ui.chosen&&!drag){clearSelection();update();return}
      play({kind:'run',n:ui.chosen,point});return;
    }
    if(p)choose(p);
    else if(!f.defend&&point.x>=97&&point.y>=19&&point.y<=46) play({kind:'shot',aim:point.y<34?28:42});
    else cue(ui.mode==='run'?'Select a yellow shirt to make a run.':'Tap a yellow shirt to pass or drag one to make a run.');
  };
  canvas.onpointercancel=()=>{clearSelection();update()};
  canvas.onpointerleave=()=>{if(!press){ui.hover=null;ui.dest=null}};
  canvas.onblur=()=>{if(!press)ui.hover=null};
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||motion)return;
    const key=e.key.toLowerCase();
    if(['p','r','s','u'].includes(key)){
      e.preventDefault();$(({p:'pass',r:'run',s:'shoot',u:'undo'})[key]).click();return;
    }
    if(s.result)return;
    if(key==='escape'){clearSelection();update();return}
    if(e.target!==canvas)return;
    if(key.startsWith('arrow')){
      e.preventDefault();
      if(ui.chosen){
        const cur=ui.dest||Match.find(s.team,ui.chosen),inc=e.shiftKey?1:3;
        ui.dest=Match.destination(f,s,Match.find(s.team,ui.chosen),{
          x:cur.x+inc*((key==='arrowright')-(key==='arrowleft')),
          y:cur.y+inc*((key==='arrowdown')-(key==='arrowup'))});
      } else {
        let team=s.team.filter(p=>f.defend||p.n!==s.ball.n);
        keyboard=(keyboard+(key==='arrowleft'?-1:1)+team.length)%team.length;
        ui.hover=team[keyboard].n;
        cue('Selected #'+ui.hover+'. Press Enter to '+(ui.mode==='pass'?'pass.':'start a run.'));
      }
    }
    if(key==='enter'||key===' '){
      e.preventDefault();
      if(ui.chosen&&ui.dest)play({kind:'run',n:ui.chosen,point:ui.dest});
      else choose(Match.find(s.team,ui.hover));
    }
  });
  function openList(){
    $('summary').textContent=data.best.filter(Boolean).length+' of '+fixtures.length+' matches complete · '+total()+' of '+fixtures.length*3+' stars';
    $('list').innerHTML=fixtures.map((m,i)=>'<button data-index="'+i+'" '+(i===data.index?'aria-current="true"':'')+'><small>'+two(i+1)+'</small>'+m.title+'<span class="rating" aria-label="'+(data.best[i]||0)+' stars">'+stars(data.best[i]||0)+'</span></button>').join('');
    $('menu').showModal();
  }
  $('list').onclick=e=>{const b=e.target.closest('button');if(b){$('menu').close();reset(Number(b.dataset.index));showPitch()}};
  $('fixtures').onclick=$('total').onclick=openList;
  $('help').onclick=()=>$('instructions').showModal();
  document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
  soundToggle();reset(data.index,true);requestAnimationFrame(tick);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
