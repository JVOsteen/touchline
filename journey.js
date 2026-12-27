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
  // The opening cup introduces coaching. Later fixtures revisit a pattern from both sides.
  const units=[
    ['foundations',1,'build-2','analysis-02','manager-0','study-1'],
    ['foundations',24,'drill-0','analysis-15','manager-1','study-6'],
    ['foundations',19,'drill-1','analysis-01','manager-2','study-0'],
    ['foundations',10,'build-1','analysis-06','manager-3','study-4'],
    ['foundations',5,'build-3','analysis-11','study-11'],
    ['foundations',7,'build-6','analysis-12','study-7'],
    ['mourinho',23,'analysis-18','manager-4','study-14'],
    ['simeone',9,'analysis-04','manager-5','study-2'],
    ['foundations',13,'build-4','analysis-10','manager-6','study-8'],
    ['guardiola',18,'analysis-05','manager-7','study-5'],
    ['ancelotti',12,'study-16'],
    ['foundations',26,'build-5','analysis-08','study-9'],
    ['foundations',29,'drill-2','analysis-03','study-10'],
    ['klopp',3,'analysis-20','manager-8','study-15'],
    ['foundations',14,'drill-4','analysis-09'],
    ['foundations',12,'drill-5','analysis-16'],
    ['guardiola',13,'analysis-17','manager-9'],
    ['foundations',22,'drill-3','analysis-13','study-13'],
    ['mourinho',13,'analysis-19','study-17'],
    ['foundations',15,'analysis-14','manager-10','study-12'],
    ['ferguson',18,'analysis-21'],
    ['guardiola',32,'analysis-07','study-3'],
    ['klopp',26,'analysis-22','manager-11']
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
  function assistance(){return film.assistance || (film.noHints?'off':'auto')}
  function snapshot(data){
    const {index,path,attempt,failed,blind,guided,sideSession}=data;
    return {index,path,attempt,failed,blind,guided,support:data.support,hints:data.hints,variant:data.variant,type:sideSession||(guided?'tutorial':'course'),side:!!sideSession};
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
      if(due!=null)return {mode:'film',index:due,type:'practice',review:true};
    }
    const pending=plans.flat().find(step=>!complete(step));
    if(pending)return decode(pending);
    const item=Training.recommendation();
    return {mode:'film',index:item.index,review:Training.isDue(item.index),type:'practice'};
  }
  function describe(item,resume){
    const {mode,index,phase}=item;
    let label,title,detail;
    if(mode==='film'){
      const clip=Course.clips[index];
      const first=clip===Course.path('foundations')[0]&&!Object.keys(film.best).length;
      const guided=item.type==='tutorial'||(!resume&&first&&!item.type&&assistance()!=='off');
      if(guided)item.type='tutorial';
      item.support=guided?'learn':resume?(item.support||(item.blind?'analyze':'learn')):Training.levelFor(index,assistance());
      item.blind=item.support==='analyze';
      const kind={tutorial:'Guided lesson',daily:'Daily challenge',practice:item.review?'Review':'Practice',study:'Film study'};
      const stage={learn:'Learn',recognize:'Recognize',analyze:'Analyze'}[item.support];
      label='Film Room · '+(kind[item.type]||stage);
      title=guided?'Read the game':item.support==='learn'?clip.title:item.blind?'Read the play':'Spot the change';
      detail=item.attempt?'Prediction 2 of 2. Find the new opening.':guided?'Watch the move, predict the pass and see what changes.':
        item.blind?'Predict without clues. Ask for a hint if you get stuck.':item.support==='recognize'?'One clue this time. Follow the movement.':clip.topic;
    }else if(mode==='analysis'){
      label='Match Analysis · Match '+pad(index+1);
      title=resume?(index>=16?'Play ':'Read ')+(phase||1)+' of 3':index>=16?'Read three attacks':'Spot the pattern';
      detail=resume?'Pick up the match where you left it.':'Follow the players off the ball. Make three reads.';
    }else if(mode==='manager'){
      label='Manager · Coach';
      const preview=ManagerMode.preview(index,assistance());
      title=preview.title;
      detail=resume?'Phase '+(phase||1)+' of 3. Continue your match against '+ManagerMode.matches[index].club+'.':preview.detail;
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
      title=StudyMode.title(index,assistance());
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
  return {init,assistance,track,finish,current,play,next,snapshot,units,footage,recent};
})();
