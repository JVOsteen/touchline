// Activity order and handoff only. Scores and in-game state stay with their own modes.
window.Journey=(()=>{
  const key='touchline-journey-v1';
  let state={},film;
  try{state=JSON.parse(localStorage.getItem(key))||{}}catch{}
  if(!Array.isArray(state.recent))state.recent=[];
  state.done??={};
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
  const pad=n=>String(n).padStart(2,'0');
  const id=(mode,index)=>mode+'-'+(mode==='analysis'?pad(index+1):mode==='build'?index+1:index);
  function track(mode,info){
    state.recent=state.recent.filter(item=>item.mode!==mode||(mode==='film'&&info.side&&!item.side));
    state.recent.unshift({...info,mode});
    save();
  }
  function finish(mode,index){
    const activity=recent(mode);
    state.recent=state.recent.filter(item=>item!==activity);
    if(mode==='film'&&activity?.type==='practice')state.reviewDay=new Date().toDateString();
    if(!['daily','practice','study'].includes(activity?.type)&&mode!=='academy'){
      state.last=id(mode,index);
    }
    if(mode==='study'||mode==='manager')state.done[id(mode,index)]=true;
    save();
  }
  // Each row teaches a pattern, varies the task, then tests transfer.
  // The first four culminate in the four fixtures of the Manager campaign.
  const units=[
    ['foundations',1,'build-2','analysis-02','manager-0','study-1'],
    ['foundations',24,'drill-0','analysis-15','manager-1'],
    ['foundations',19,'drill-1','analysis-01','manager-2','study-0'],
    ['foundations',10,'build-1','analysis-06','manager-3','study-4'],
    ['foundations',5,'build-3','analysis-11'],
    ['foundations',7,'build-6','analysis-12'],
    ['foundations',13,'build-4','analysis-10'],
    ['foundations',26,'build-5','analysis-08'],
    ['foundations',29,'drill-2','analysis-03'],
    ['foundations',22,'drill-3','analysis-13'],
    ['simeone',9,'analysis-04','study-2'],
    ['guardiola',18,'analysis-05','study-5'],
    ['foundations',14,'drill-4','analysis-09'],
    ['foundations',15,'analysis-14'],
    ['foundations',12,'drill-5','analysis-16'],
    ['guardiola',32,'analysis-07','study-3']
  ];
  let plans;
  function init(data){
    film=data;
    plans=units.map(([path,n,...steps])=>[id('film',Course.path(path)[n-1].index),...steps]);
    if(!state.started){
      state.started=true;
      if(data.inLesson||data.attempt)track('film',snapshot(data));
      // Older releases saved Manager plans separately. Ignore unplayed defaults.
      try{
        const m=JSON.parse(localStorage.getItem('touchline-manager-v1'));
        const entry=m?.[m.current];
        if(entry&&(entry.s.log.length||Object.keys(entry.plan.moves).length||entry.plan.sub||entry.plan.line)){
          track('manager',{index:m.current,phase:entry.s.log.length+1});
        }
      }catch{}
      save();
    }
  }
  function snapshot(data){
    const {index,path,attempt,failed,blind,guided,sideSession}=data;
    return {index,path,attempt,failed,blind,guided,type:sideSession||(guided?'tutorial':'course'),side:!!sideSession};
  }
  function footage(index){
    const activity=plans.find(steps=>steps[0]===id('film',index))?.find(step=>step.startsWith('study-'));
    return activity?decode(activity).index:-1;
  }
  function complete(step){
    if(step.startsWith('film-'))return !!film.best[Number(step.slice(5))];
    if(step.startsWith('manager-'))return !!state.done[step];
    if(step.startsWith('build-'))return !!Training.previous(step)?.best;
    return !!(state.done[step]||Training.previous(step));
  }
  function decode(step){
    const [mode,n]=step.split('-');
    return {mode,index:Number(n)-Number(mode==='analysis'||mode==='build')};
  }
  function propose(){
    const last=state.last;
    const active=plans.find(steps=>steps.includes(last));
    const follow=active?.slice(active.indexOf(last)+1).find(step=>!complete(step));
    if(follow)return decode(follow);
    // Space out reviews without letting a backlog crowd out new situations.
    if(state.reviewDay!==new Date().toDateString()){
      const due=Training.review?.();
      if(due!=null)return {mode:'film',index:due,type:'practice',blind:true};
    }
    const pending=plans.flat().find(step=>!complete(step));
    if(pending)return decode(pending);
    const item=Training.recommendation();
    return {mode:'film',index:item.index,blind:film.noHints||Training.isDue(item.index),type:'practice'};
  }
  function describe(item,resume){
    const {mode,index,phase}=item;
    let label,title,detail;
    if(mode==='film'){
      const clip=Course.clips[index];
      if(!resume&&!item.type&&film.noHints)item.blind=true;
      const first=clip===Course.path('foundations')[0]&&!Object.keys(film.best).length;
      const guided=item.type==='tutorial'||(!resume&&first&&!item.type);
      if(guided){item.type='tutorial';item.blind=false}
      const kind={daily:'Daily challenge',tutorial:'Guided lesson',practice:item.blind?'Review':'Practice',study:'Film study'};
      label='Film Room · '+(kind[item.type]||(item.blind?'No hints':(clip.coach?.short||'Foundations')+' '+pad(clip.number)));
      title=item.blind?'Read the play':guided?'Read the game':clip.title;
      detail=item.attempt?'Prediction 2 of 2. Find the new opening.':guided?'Watch the move, predict the pass and see what changes.':item.blind?'Read the situation without hints.':clip.topic;
    }else if(mode==='analysis'){
      label='Match Analysis · Match '+pad(index+1);
      title=resume?'Read '+(phase||1)+' of 3':'Spot the pattern';
      detail=resume?'Pick up the match where you left it.':'Follow the players off the ball. Make three reads.';
    }else if(mode==='manager'){
      label='Manager · Fixture '+(index+1);
      title=ManagerMode.matches[index].title;
      detail=(resume?'Phase '+phase+' of 3. ':'')+ManagerMode.matches[index].goal;
    }else if(mode==='build'){
      label='Film Room · Passing drill';
      title=BuildMode.cases[index][0];
      detail=resume?'Pass '+phase+' of 3. Find the next open shirt.':'Link three passes against a shifting defense.';
    }else if(mode==='drill'){
      label='Film Room · Pitch drill';
      title=PitchDrills.cases[index].title;
      detail='Read the shape and solve one move on the pitch.';
    }else if(mode==='study'){
      label='Film Room · Match footage';
      title=StudyMode.cases[index].name;
      detail=StudyMode.cases[index].match+' · Optional UEFA video';
    }else if(mode==='academy'){
      label='Film Room · Academy';title=item.title;detail='Return to your puzzle.';
    }
    return {...item,label,title,detail,resume};
  }
  function recent(mode){return state.recent.find(item=>item.mode===mode)}
  function current(){
    const item=state.recent[0];
    return item?describe({...item},true):describe(propose(),false);
  }
  function play(){
    const task=current(),{mode,index}=task;
    if(mode==='film')FilmRoom.enter(task);
    else if(mode==='academy')location.assign('./academy.html#'+encodeURIComponent(index));
    else Studio.open(mode,mode==='analysis'?id(mode,index):mode==='manager'?String(index+1):index);
  }
  function next(button){
    const target=current();
    button.textContent='Continue playing';
    button.title=target.label+' · '+target.title;
    if(button.id==='mgContinue'||button.matches('.ma-next')){
      const label=document.createElement('div');
      label.className='nextActivity';
      label.textContent='Up next · '+target.label;
      button.before(label);
    }
    button.onclick=()=>{button.closest('dialog')?.close();play()};
    return true;
  }
  return {init,track,finish,current,play,next,snapshot,units,footage,recent};
})();
