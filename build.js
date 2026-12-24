// Passing exercises use straight passes along the grass. A lane is tested
// against the current defensive positions before the block reacts to the pass.
window.BuildMode=(()=>{
  const ids=Array.from({length:11},(_,i)=>'H'+(i+1));
  const cases=[
    ['Beat the first line','18′', '0 : 0',1,49,0,68,'Draw the front two to one side, then find a player beyond them.',
      '5,34 24,6 16,21 16,47 27,61 31,36 55,9 44,53 64,36 48,22 52,61',
      '95,34 72,12 72,27 72,42 72,56 54,38 40,11 41,29 23,28 25,45 40,56'],
    ['Switch the point of attack','32′','0 : 0',7,60,47,68,'Red have crowded the top wing. Use a support pass to open the other flank.',
      '7,34 42,9 36,25 32,44 57,59 47,38 65,7 57,48 77,30 60,24 73,55',
      '94,34 78,8 79,23 80,39 79,49 64,33 54,8 53,23 38,16 39,39 62,47'],
    ['Break a low block','59′','0 : 1',6,75,15,53,'Draw a midfielder out, then use a third player to receive on the other side of the screen.',
      '12,34 65,6 46,26 47,43 64,60 54,36 80,9 68,47 84,36 76,23 81,51',
      '97,34 85,14 88,27 88,40 85,55 73,32 71,13 75,43 55,25 61,40 71,56'],
    ['Escape the touchline','66′','1 : 1',5,54,0,26,'A pass back inside can change the angle more than a long ball down the line.',
      '6,33 42,8 22,19 20,44 31,62 32,33 60,7 48,44 66,31 55,21 52,59',
      '93,34 71,18 72,34 70,48 66,60 52,33 47,19 43,39 29,49 22,29 40,61'],
    ['Counter through the middle','78′','1 : 1',4,67,18,50,'Use the open lane early. A runner can make space by taking a defender away.',
      '8,34 29,8 23,23 28,49 44,61 41,36 59,8 50,50 70,31 56,19 69,52',
      '94,34 63,16 74,25 73,42 61,56 47,25 28,13 42,45 21,39 33,29 30,56'],
    ['Find the cutback','87′','1 : 2',2,79,23,46,'Get around the outside first. As the line drops, look back into the space by the penalty spot.',
      '16,35 61,10 49,26 51,46 64,59 61,37 90,7 80,42 83,33 74,19 83,57',
      '97,34 79,23 91,28 93,41 90,50 75,36 64,25 70,52 55,32 62,44 72,61']
  ];
  function start(n){
    const row=cases[n],players={};
    for(const [index,code] of ['H','A'].entries()){
      row[8+index].split(' ').forEach((s,i)=>players[code+(i+1)]=s.split(',').map(Number));
    }
    return {players,ball:'H'+row[3]};
  }
  function assess(frame,to){
    const p=frame.players,a=p[frame.ball],b=p[to],dx=b[0]-a[0],dy=b[1]-a[1];
    const length=Math.hypot(dx,dy);
    const last=Math.max(...Object.entries(p).filter(([id])=>id.startsWith('A')&&id!=='A1').map(([,pt])=>pt[0]));
    if(b[0]>Math.max(last,a[0],50)){
      return {frame:{players:p,ball:'A1'},cost:2,message:'Offside. The runner is beyond both the ball and the second-last defender. Try a teammate in front of the line.'};
    }
    let block,near,gap=Infinity;
    for(let i=2;i<=11;i++){
      const id='A'+i, [x,y]=p[id],t=((x-a[0])*dx+(y-a[1])*dy)/(length*length);
      const dist=Math.hypot(b[0]-x,b[1]-y);
      if(dist<gap){gap=dist;near=id}
      if(t>.06 && t<1 && Math.hypot(a[0]+t*dx-x,a[1]+t*dy-y)<2.5+t*1.5 && (!block||block.t>t)){
        block={id,t,at:[a[0]+dx*t,a[1]+dy*t]};
      }
    }
    const players={...p},interceptor=block?.id||(gap<2.6?near:null);
    if(interceptor){
      players[interceptor]=block?.at||b;
      return {frame:{players,ball:interceptor},cost:2,message:'Red #'+interceptor.slice(1)+(block?' steps into the passing lane. Change the angle before trying to play through.':' is tight to the receiver and wins it. Look for more separation.')};
    }
    for(let i=2;i<=11;i++){
      const id='A'+i,[x,y]=p[id],offset=Math.min(1,4/Math.max(1,gap));
      players[id]=id===near?[x+(b[0]-x)*offset,y+(b[1]-y)*offset]:
        [x+Math.max(-2,Math.min(2,dx*.07)),Math.max(3,Math.min(65,y+Math.max(-5,Math.min(5,dy*.16))))];
    }
    const dangerous=gap<5.6||length>42;
    const why=gap<5.6?'Red #'+near.slice(1)+' is tight. Release quickly.':length>42?'That long pass gives the block time to shift.':Math.abs(dy)>24?'The switch pulls the block across.':dx<0?'A reset opens a new passing angle.':'You found space away from the nearest marker.';
    return {frame:{players,ball:to},cost:dangerous?1:0,message:why};
  }
  function reached(n,seq){
    const frame=seq.at(-1);
    if(n===5 && seq[2].ball!=='H7')return false;
    const [x,y]=frame.players[frame.ball],row=cases[n];
    return frame.ball[0]==='H'&&x>=row[4]&&y>=row[5]&&y<=row[6];
  }
  function routes(n,seq,limit=4){
    const frame=seq.at(-1);
    if(frame.ball[0]!=='H')return [];
    if(seq.length===limit)return reached(n,seq)?[{passes:[],cost:0}]:[];
    return ids.filter(id=>id!==frame.ball).flatMap(id=>{
      const step=assess(frame,id);
      return routes(n,seq.concat(step.frame),limit).map(r=>({passes:[id,...r.passes],cost:step.cost+r.cost+(seq.some(f=>f.ball===id)?1:0)+(id==='H1'?1:0)}));
    }).sort((a,b)=>a.cost-b.cost);
  }
  function open(root,api){
    root.innerHTML=`<section class="buildWrap"><div class="buildField"><div class="buildScore"><b></b><span>Yellow attacks right</span></div>
      <canvas tabindex="0" role="group" aria-label="Select a yellow shirt by tapping or use the numbered buttons below"></canvas>
      <div class="buildRun"></div></div>
      <div class="buildChoices"><label>Build an attack<select aria-label="Passing challenge"></select></label>
      <div class="buildTurn" aria-live="polite"></div><div class="buildNumbers"></div>
      <div class="buildHint" role="status"></div><div class="buildTools"></div></div></section>`;
    const $=s=>root.querySelector(s),canvas=$('canvas'),camera=tacticalCamera(canvas),menu=$('select'),c=canvas.getContext('2d');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seq,n,steps,ended,raf,animating,tip,reported=false;
    const code=i=>'build-'+(i+1);
    const menuTitle=i=>{
      const best=api.previous(code(i))?.best;
      return (i+1)+' · '+cases[i][0]+(best?' · '+Math.round(6*best)+'/6':'');
    };
    cases.forEach((_,i)=>menu.add(new Option(menuTitle(i),i)));
    const button=(name,f,cls='alt')=>{
      const b=document.createElement('button');b.textContent=name;b.className=cls;b.onclick=f;return b;
    };
    const number=id=>'#'+id.slice(1);
    function draw(time=seq.length-1){
      camera.draw(seq.length>1?seq:[seq[0],seq[0]],time,true,null,null,new Set(tip?[tip]:[]),'');
      const [,,,,x,y,z]=cases[n];
      const w=canvas.clientWidth,h=canvas.clientHeight;
      c.save();c.fillStyle='#b8fe7655';c.strokeStyle='#d1ffac';c.lineWidth=1.8;
      const box=[w*(.043+.00914*x),h*(.048+.904*y/68),w*.00914*(100-x),h*.904*(z-y)/68];
      c.fillRect(...box);c.setLineDash([5,4]);c.strokeRect(...box);c.restore();
    }
    function animate(from){
      if(reduced){draw();return}
      animating=true;
      const start=performance.now();
      function frame(now){
        const t=Math.min(seq.length-1,from+Math.max(0,now-start)/640);draw(t);
        if(t<seq.length-1)raf=requestAnimationFrame(frame);else animating=false;
      }
      raf=requestAnimationFrame(frame);
    }
    const storage='touchline-passing-v1';
    function remember(){
      try{
        if(ended&&seq.length===4&&reached(n,seq))localStorage.removeItem(storage);
        else localStorage.setItem(storage,JSON.stringify({index:n,passes:seq.slice(1).filter(f=>f.ball[0]==='H').map(f=>f.ball).slice(0,2)}));
      }catch{}
      if(!ended||seq.at(-1).ball[0]==='A'||!reached(n,seq))api.track({index:n,phase:Math.min(3,seq.length-Number(ended))});
    }
    function reset(i,resume=[]){
      cancelAnimationFrame(raf);n=i;menu.value=String(i);tip=null;reported=false;
      seq=[start(n)];steps=[];animating=false;
      for(const id of resume.slice(0,2)){
        if(!ids.includes(id)||id===seq.at(-1).ball)break;
        const step=assess(seq.at(-1),id);
        if(step.frame.ball!==id)break;
        steps.push(step);seq.push(step.frame);
      }
      render();draw();
    }
    function choose(id){
      if(ended||!ids.includes(id)||id===seq.at(-1).ball)return;
      cancelAnimationFrame(raf);
      tip=null;
      const step=assess(seq.at(-1),id);
      seq.push(step.frame);steps.push(step);render();animate(seq.length-2);
    }
    function render(){
      const current=seq.at(-1),lost=current.ball[0]==='A',success=!lost&&seq.length===4&&reached(n,seq);
      ended=lost||seq.length===4;
      remember();
      const title=lost?(current.ball==='A1'?'Offside':'Intercepted'):success?'Attack complete':ended?'Outside the target':'Pass '+seq.length+' of 3';
      const points=success?Math.max(1,6-steps.reduce((s,t)=>s+t.cost,0)):0;
      $('.buildScore b').textContent=cases[n][1]+'   Yellow '+cases[n][2]+' Red';
      $('.buildRun').textContent=seq.map(f=>(f.ball[0]==='A'?'Red ':'')+number(f.ball)).join('   /   ')+(ended?'':'   /   ?');
      $('.buildTurn').innerHTML='<h2>'+title+(success?' · '+points+'/6':'')+'</h2><p>'+(ended?(success?cases[n][7]:lost?'The move breaks down. Undo to explore a different route.':n===5?'Play the last pass from #7 back into the green box.':'The third pass must reach the shaded area. Try a different route.'):n===5?'Find #7 with pass two. Cut the third pass back into the green box.':'Tap a yellow teammate. Land your third ground pass in the green box.')+'</p>';
      const numbers=$('.buildNumbers'),tools=$('.buildTools'),hint=$('.buildHint');
      hint.textContent=steps.at(-1)?.message||'The white ring marks the ball. Red will shift after each pass.';
      tools.replaceChildren();numbers.replaceChildren();
      if(ended){
        if(!reported){
          const report=api.complete({id:code(n),title:cases[n][0],score:points,max:6});
          menu.options[n].textContent=menuTitle(n);
          if(success){
            const risks=steps.map((step,i)=>step.cost?'Pass '+(i+1)+' (−1) '+step.message:'').filter(Boolean);
            hint.textContent=(risks.join(' ')||'Three open passing lanes. Full marks.')+(report.earned?' +'+report.earned+' XP':'');
          }
          reported=true;
        }
        TouchUI.chime(success?'complete':'miss');
        const advance=button('Try again',()=>reset(n),'primary');
        if(success){
          hint.textContent+=' Up next · '+Journey.current().label;
          api.next(advance);
        }
        tools.append(advance,
          button('Replay',()=>{cancelAnimationFrame(raf);animate(0)}));
      }else{
        for(const id of ids){
          const b=button(number(id),()=>choose(id),'');b.disabled=current.ball===id;numbers.append(b);
        }
        tools.append(button('Hint',()=>{
          cancelAnimationFrame(raf);animating=false;
          const next=routes(n,seq)[0]?.passes[0];tip=next;
          hint.textContent=next?cases[n][7]+' Try '+number(next)+'.':'No open route from here. Undo the last pass.';draw();
        }));
      }
      if(steps.length)tools.append(button('Undo',()=>{cancelAnimationFrame(raf);animating=false;reported=false;tip=null;steps.pop();seq.pop();render();draw()}));
      if(ended&&success)tools.append(button('Restart',()=>reset(n)));
    }
    canvas.onclick=e=>{const id=camera.nearest(camera.point(e));if(id?.startsWith('H'))choose(id)};
    menu.onchange=()=>reset(+menu.value);
    let saved;
    try{saved=JSON.parse(localStorage.getItem(storage))}catch{}
    const preferred=Number(api.segment??saved?.index);
    const initial=cases[preferred]?preferred:Math.max(0,cases.findIndex((_,i)=>!api.previous(code(i))?.best));
    reset(initial,saved?.index===initial&&Array.isArray(saved.passes)?saved.passes:[]);
    const observer=new ResizeObserver(()=>{if(!animating)draw()});observer.observe(canvas);
    return ()=>{observer.disconnect();camera.dispose();cancelAnimationFrame(raf)};
  }
  return {open,cases,start,routes};
})();
