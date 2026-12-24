// Revisit a Foundations freeze frame with a different job on the same pitch.
window.PitchDrills=(()=>{
  const cases=[
    {lesson:24,title:'Stop the cutback',move:'H8',from:[28,49],to:[15,34],radius:6,
      prompt:'Red #11 has reached the byline. Move yellow #8 to get between the ball and the late run of red #8.',
      clue:'The center backs have the goalmouth. Look a few steps in front of that line.',
      why:'Yellow #8 can intercept the backward pass before red #8 has a shot. Dropping onto the goal line leaves the runner free.'},
    {lesson:19,title:'Spring the trap',shirts:['H2'],
      prompt:'Red #9 is steering play toward the upper touchline. Tap the yellow receiver whose next touch should trigger the wide press.',
      clue:'Find the short pass that red #11 can close while the ball travels.',
      why:'The pass to #2 is the signal. Red #11 can sprint forward, #9 can shut off the return pass and the sideline limits the escape.'},
    {lesson:29,title:'Protect the center',shirts:['H2','H6'],
      prompt:'Yellow have just lost possession. Select the two yellow players screening their center backs against a pass to red #9.',
      clue:'Look for the central pair ahead of yellow #4 and #5.',
      why:'Yellow #2 tucked inside next to #6 before possession changed. They can close the first pass while the center backs protect depth.'},
    {lesson:22,title:'Cover the run',move:'H3',from:[27,50],to:[14,51],radius:6,
      prompt:'Red #8 has time to play forward. Drop yellow #3 to cover the run of red #7 down the lower wing.',
      clue:'Stay on the goal side of #7 and close enough to the other defenders to protect the inside lane.',
      why:'The unpressured passer can look up. A few steps back give #3 a head start without retreating all the way to the keeper.'},
    {lesson:14,title:'Find the extra player',shirts:['H2'],
      prompt:'Yellow have made a box in midfield. Tap the fullback who has left the lower wing to create a central overload.',
      clue:'The wide yellow #7 keeps red #7 out of the middle. Look alongside yellow #6.',
      why:'Yellow #2 has stepped inside. If red #8 presses the fullback, yellow #10 can receive behind that pressure.'},
    {lesson:12,title:'Mark the opening',to:[46,17],radius:7,
      prompt:'Yellow #4 has drawn red #9 out. Mark the space just ahead of yellow #8 where a pass takes the presser out of the play.',
      clue:'Look beyond red #9, inside the wide players, toward the right goal.',
      why:'By carrying first, #4 drew the forward toward the ball. A pass into #8’s stride now breaks the first line.'}
  ];
  const frame=i=>{
    const task=cases[i],clip=Course.path('foundations')[task.lesson-1];
    const players=Object.assign({},clip.start,...clip.build.map(beat=>beat.move));
    if(task.move)players[task.move]=task.from;
    return {players,ball:clip.build.at(-1).ball};
  };
  const correct=(task,pick,point)=>task.shirts?
    pick.length===task.shirts.length&&task.shirts.every(id=>pick.includes(id)):
    !!point&&Math.hypot(point[0]-task.to[0],point[1]-task.to[1])<=task.radius;
  function open(root,api){
    root.innerHTML=`<section class="buildWrap drills">
      <div class="buildField"><div class="buildScore"><b>Film Room</b><span>Yellow attacks right</span></div>
        <canvas tabindex="0" role="group" aria-label="Tactical pitch"></canvas>
        <div class="drillStatus" role="status"></div></div>
      <div class="buildChoices"><select aria-label="Pitch drill"></select>
        <div class="buildTurn"><h2></h2><p></p></div>
        <div class="buildHint" role="status"></div><button class="primary checkDrill">Check move</button>
        <div class="buildTools"><button class="alt">Hint</button><button class="alt">Show answer</button></div>
      </div></section>`;
    const $=s=>root.querySelector(s),canvas=$('canvas'),camera=tacticalCamera(canvas),menu=$('select');
    const check=$('.checkDrill'),message=$('.buildHint'),[hint,reveal]=root.querySelectorAll('.alt');
    const code=n=>'drill-'+n;
    let i,task,base,point,pick,review,drag=false;
    const key='touchline-drill-v1';
    function checkpoint(){
      try{
        if(review)localStorage.removeItem(key);
        else localStorage.setItem(key,JSON.stringify({index:i,pick,point}));
      }catch{}
    }
    cases.forEach(({title},n)=>menu.add(new Option((n+1)+' · '+title,n)));
    function render(){
      const target=review?task.to:point;
      const f=task.move&&target?{...base,players:{...base.players,[task.move]:target}}:base;
      const ids=task.move?[task.move]:review?task.shirts||[]:pick;
      camera.draw([f,f],0,false,task.move?null:point,review?task.to:null,new Set(ids),'');
      $('.drillStatus').textContent=review?'Example solution':pick.length?pick.map(k=>'Yellow #'+k.slice(1)).join(' · '):
        point?'Tap to adjust':task.shirts?'Tap a shirt to select it':task.move?'Drag the ringed player or tap a spot':'Tap the open space';
      check.disabled=!review&&!point&&!pick.length;
    }
    function start(n,resume){
      i=n;task=cases[i];base=frame(i);point=null;pick=[];review=drag=false;
      if(resume?.index===i){
        if(Array.isArray(resume.pick))pick=resume.pick.filter(id=>Object.hasOwn(base.players,id));
        if(resume.point?.length===2&&Array.isArray(resume.point)&&resume.point.every(Number.isFinite))point=resume.point;
      }
      checkpoint();
      menu.selectedIndex=i;$('.buildTurn h2').textContent=task.move?'Move the defender':task.shirts?(task.shirts.length>1?'Pick two players':'Pick the player'):'Mark the space';$('.buildTurn p').textContent=task.prompt;
      message.textContent='';check.textContent='Check move';check.onclick=()=>submit(false);
      reveal.hidden=false;hint.textContent='Hint';
      hint.onclick=()=>message.textContent=task.clue;
      canvas.style.touchAction=task.move?'none':'manipulation';
      canvas.setAttribute('aria-label',task.prompt+(task.shirts?' Use number keys, 0 for 10 and minus for 11.':' Use arrow keys to position.'));
      api.track({index:i});render();
    }
    function select(id){
      if(!id?.startsWith('H'))return;
      if(pick.includes(id))pick=pick.filter(k=>k!==id);
      else pick=[...pick,id].slice(-task.shirts.length);
    }
    function submit(show){
      const hit=!show&&correct(task,pick,point);
      if(!hit&&!show){
        message.textContent='Try again. '+task.clue;
        TouchUI.chime('miss');return;
      }
      review=true;checkpoint();render();
      const report=api.complete({id:code(i),title:task.title,score:Number(hit),max:1});
      $('.buildTurn h2').textContent=hit?'Correct!':'One solution';
      $('.buildTurn p').textContent=task.why;
      $('.drillStatus').textContent=hit?'Correct!':'Example solution';
      message.textContent=(report.earned?'+'+report.earned+' XP · ':'')+'Up next · '+Journey.current().label;
      reveal.hidden=true;hint.textContent='Try again';hint.onclick=()=>start(i);
      api.next(check);TouchUI.chime(hit?'correct':'complete');
    }
    function place(e){
      const p=camera.point(e);
      if(task.shirts)select(camera.nearest(p));else point=p;
      render();
    }
    canvas.onpointerdown=e=>{
      if(review||!e.isPrimary||e.button!==0)return;
      if(task.move){drag=true;canvas.setPointerCapture(e.pointerId)}
      place(e);
    };
    canvas.onpointermove=e=>{if(drag&&e.isPrimary&&!review)place(e)};
    canvas.onpointercancel=canvas.onpointerup=()=>{drag=false;if(!review)checkpoint()};
    canvas.onkeydown=e=>{
      if(review)return;
      if(e.key==='Enter'){e.preventDefault();check.click();return}
      if(task.shirts&&/^[0-9-]$/.test(e.key))select('H'+(e.key==='-'?11:Number(e.key)||10));
      else if(!task.shirts&&e.key.startsWith('Arrow')){
        e.preventDefault();
        const [x,y]=point||task.from||[50,34];
        point=[Math.min(100,Math.max(0,x+(e.key==='ArrowRight'?2:e.key==='ArrowLeft'?-2:0))),
          Math.min(68,Math.max(0,y+(e.key==='ArrowDown'?2:e.key==='ArrowUp'?-2:0)))];
      }else return;
      render();checkpoint();
    };
    reveal.onclick=()=>submit(true);
    menu.onchange=()=>start(menu.selectedIndex);
    let saved;
    try{saved=JSON.parse(localStorage.getItem(key))}catch{}
    const preferred=Number(api.segment??saved?.index);
    start(cases[preferred]?preferred:Math.max(0,cases.findIndex((_,n)=>!api.previous(code(n))?.best)),saved);
    const observer=new ResizeObserver(render);observer.observe(canvas);
    return ()=>{observer.disconnect();camera.dispose()};
  }
  return {open,cases,frame,correct};
})();
