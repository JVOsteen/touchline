(() => {
  const $=id=>document.getElementById(id);
  const {icon}=TouchUI;
  const groups=[window.buildUp,window.withoutBall,window.finalThird];
  const phases=['Build-up','Out of possession','Final third'];
  const clips=Array.from({length:4},(_,i)=>groups.map((group,k)=>({...group[i],phase:phases[k]}))).flat();
  // One change of plan per clip. Cue the tactical decision, not the receiver.
  const questions=[
    'Red #10 screens the pass into #8. Where can yellow escape after recycling?',
    'Red #11 stays inside to protect the center. Mark the space yellow can now carry into.',
    'Red #7 stays close to the far wing. Where can yellow now play through the block?',
    'Red #9 shuts off the first outlet as #10 presses the keeper. Which passing lane opens instead?',
    'The near winger covers the fullback and #9 jumps. Where can yellow emerge after going back through the keeper?',
    'Red #4 leaves the middle to cover the underlap. Mark the new target for the delivery.',
    'Red #7 shadows the fullback inside. Where does that leave yellow an unmarked outlet?',
    'Red avoid the crowded center. Where can they advance before yellow’s cover gets across?',
    'Red #5 drops back to protect the run in behind. Where can yellow receive and turn?',
    'Red #4 releases the player he was marking. Where can yellow now receive under the cover defender?',
    'Red use the keeper to escape. Where can a longer pass bypass the counterpress?',
    'The far defender follows the runner. Where can a teammate arrive for a different delivery?'
  ];
  const narrow=matchMedia('(max-width:900px)');
  function orderEvidence(){
    const card=$('evidence');
    if(narrow.matches)$('readout').append(card);
    else document.querySelector('.arena').append(card);
  }
  narrow.addEventListener('change',orderEvidence);
  orderEvidence();
  const key='touchline-film-v1';
  const pad=n=>String(n).padStart(2,'0');
  const camera=tacticalCamera($('field'));
  const data={index:0,notes:[],best:{},speed:1,trails:true};
  try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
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
  const total=()=>Object.values(data.best).filter(v=>v.length===2).length;
  const maxPoints=()=>Object.values(data.best).flat().reduce((a,n)=>a+n,0);
  function score(){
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
      $('step').disabled=reached;
    }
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
      camera.draw(frames,playhead,data.trails,atEnd||revealed?mark:null,revealed&&atEnd?answer:null);
      render=false;
    }
    requestAnimationFrame(tick);
  }
  const trainingPrompt='Pick one team. Watch its next three possessions and follow the same player away from the ball. Does the same movement keep happening?';
  function newRound(number){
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
    $('phase').textContent=blind?'Blind read':clip.phase;
    $('title').textContent=alternate?'The adjustment':blind?'Read the game':clip.title;
    $('kicker').textContent=alternate?'02 / 02 · New plan':'01 / 02 · Watch off the ball';
    $('cue').textContent=alternate?clip.adjustment+'.':
      blind?'Follow both teams as the ball moves. Look for the player whose movement forces someone else to make a choice.':clip.focus;
    $('prompt').textContent=alternate?questions[data.index]:clip.question;
    $('assignment').textContent=alternate?clip.watch:trainingPrompt;
    $('clip').textContent='Clip '+pad(data.index+1)+' / '+clips.length;
    $('clip').title='Choose a clip';
    seek(reduce?end():0,!reduce);
    score();persist();
  }
  function load(index,test=false){
    data.index=clips[index]?index:0;blind=test;
    clip=clips[data.index];results=[];pins=[];
    if(blind){
      const flip=([x,y])=>[x,68-y];
      const mirror=points=>Object.fromEntries(Object.entries(points).map(([id,point])=>[id,flip(point)]));
      const series=items=>items.map(step=>({...step,move:mirror(step.move)}));
      clip={...clip,start:mirror(clip.start),answer:flip(clip.answer),build:series(clip.build),
        finish:series(clip.finish),alternate:series(clip.alternate)};
    }
    build=extend([{players:clip.start,ball:clip.ball}],clip.build);
    newRound(0);
  }
  function returnToField(){
    if($('field').getBoundingClientRect().top<0)window.scrollTo({top:0,behavior:'instant'});
  }
  function record(hit) {
    results[round]=Number(hit);
    if(round===1){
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
    textBlock(card,'h3','From a real match');
    textBlock(card,'p',clip.example);
    const link=textBlock(card,'a','Read the analysis · '+clip.source);
    link.href=clip.url;link.target='_blank';link.rel='noopener noreferrer';
  }
  function showResult(){
    if(!mark||revealed)return;
    revealed=true;
    const alternate=round===1;
    const fork=frames.at(-1);
    const held=alternate&&clip.alternate[0].ball===clip.alternate.at(-1).ball;
    const adjusted=alternate?extend(held?[build.at(-1),fork]:[build.at(-1)],clip.alternate):null;
    frames=alternate?adjusted:extend(build,clip.finish);
    const final=frames.at(-1);
    // The pressure bait clip asks for the reception before the carry.
    const outcome=alternate&&data.index===9?frames[2].players[final.ball]:final.players[final.ball];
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
    textBlock(details,'p','Your pin in blue · Outcome in green','pinKey');
    if(alternate){
      const receiver=(final.ball[0]==='H'?'Yellow':'Red')+' #'+final.ball.slice(1);
      textBlock(details,'p',receiver+' finishes with the ball. You read '+(results[0]+results[1])+' of 2 outcomes on this viewing.');
    }
    const button=textBlock(details,'button',alternate?(data.index===clips.length-1?'See progress':'Next clip'):'Test the adjustment','primary');
    button.id='advance';
    button.onclick=()=>{
      if(!alternate)newRound(1);
      else if(data.index===clips.length-1)library();
      else load(data.index+1);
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
    if(revealed){toggle();return}
    pin(camera.point(e));
  });
  $('field').onkeydown=e=>{
    const k=e.key;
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
  function library(){
    $('summary').textContent=total()+' of '+clips.length+' clips studied · '+maxPoints()+' of '+clips.length*2+' predictions matched across attempts.';
    $('list').replaceChildren();
    const shuffle=textBlock($('list'),'button','Blind read · Mirrored clip without a cue');
    shuffle.onclick=()=>{
      $('menu').close();const offset=1+Math.floor(Math.random()*(clips.length-1));
      load((data.index+offset)%clips.length,true);returnToField();
    };
    clips.forEach((item,i)=>{
      const btn=textBlock($('list'),'button','');
      textBlock(btn,'small',pad(i+1));
      const name=data.best[i]?item.topic:item.title;
      textBlock(btn,'span',name);
      textBlock(btn,'span',data.best[i]?data.best[i].reduce((a,n)=>a+n,0)+'/2':item.phase,'rating');
      if(i===data.index)btn.setAttribute('aria-current','true');
      btn.onclick=()=>{$('menu').close();load(i);returnToField()};
    });
    $('menu').showModal();
  }
  $('scenes').onclick=$('total').onclick=$('clip').onclick=library;
  function showNotes(){
    $('entries').replaceChildren();
    for(const item of data.notes){
      const card=document.createElement('article');
      textBlock(card,'h3',item.name);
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
    data.notes.unshift({name:fields[0],observation:fields[1],counter:fields[2]});
    persist();showNotes();$('entry').reset();$('saved').textContent=persistent?'Saved on this device.':'Saved for this session only.';
  };
  $('help').onclick=()=>$('instructions').showModal();
  document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
  if(/^#[a-z0-9-]+$/i.test(location.hash)&&location.hash!=='#film')location.replace('./academy.html'+location.hash);
  settings();load(data.index);requestAnimationFrame(tick);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
