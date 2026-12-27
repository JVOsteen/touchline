// Shared shell for match modes. Film Room retains its own in-progress lesson.
window.Studio=(()=>{
  const el=id=>document.getElementById(id);
  const modes={
    film:['Film Room','Learn a tactic and practice on the pitch','film'],
    analysis:['Match Analysis','Read an anonymous sequence','shoot','AnalysisMode'],
    manager:['Manager','Choose the shape and react to the opposition','coach','ManagerMode'],
    drill:['Pitch drills','PitchDrills'],
    build:['Build an attack','Link three passes against a shifting defense','tactic','BuildMode'],
    study:['Match footage','Connect a diagram to a real match','film','StudyMode']
  };
  const root=el('studio'),bar=el('studioBar'),picker=el('modePicker');
  let clean,active;
  function returnLink(visible){
    el('footageBack').hidden=!visible;
    el('footageBack').onclick=()=>open('study');
  }
  function leave(){
    returnLink(false);
    if(!active)return;
    clean?.();clean=null;active=null;
    bar.hidden=root.hidden=true;
    root.replaceChildren();
    document.body.classList.remove('inStudio');
    if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  }
  function home(){FilmRoom.home()}
  function open(key,segment){
    if(!Object.hasOwn(modes,key))return;
    if(picker.open)picker.close();
    if(key==='film'){FilmRoom.room();return}
    const fromStudy=active==='study'&&key==='analysis';
    leave();
    returnLink(fromStudy);
    active=key;
    FilmRoom.score();
    document.body.classList.add('inStudio','inGame');
    el('hub').hidden=el('game').hidden=true;
    for(const id of ['homeNav','scenes'])el(id).removeAttribute('aria-current');
    bar.hidden=root.hidden=false;
    const title=modes[key][0],module=modes[key].at(-1);
    el('studioName').textContent=title;
    const url='#'+key;
    if(location.hash!==url)history.replaceState(null,'',url);
    window.scrollTo(0,0);
    el('studioName').focus({preventScroll:true});
    const api={
      open,segment,home,assistance:Journey.assistance(),stats:Training.stats,previous:id=>Training.previous(id),
      track:info=>Journey.track(key,info),
      next:button=>Journey.next(button),
      complete:result=>{
        const report=Training.complete(result);
        const number=Number(result.id.split('-')[1]);
        if(key!=='build'||result.score>0)Journey.finish(key,number-Number(key==='analysis'||key==='build'));
        FilmRoom.score();
        return report;
      },
      lesson:(track,n)=>{FilmRoom.play(track,n,false);returnLink(true)}
    };
    clean=window[module].open(root,api);
  }
  for(const [key,[name,detail,icon]] of Object.entries(modes)){
    const launcher=document.querySelector('[data-mode="'+key+'"]');
    launcher.onclick=()=>{el('room').close();open(key)};
    if(!['film','analysis','manager'].includes(key))continue;
    const button=document.createElement('button');
    button.innerHTML=TouchUI.icon(icon)+'<span><b>'+name+'</b><small>'+detail+'</small></span>';
    button.onclick=()=>{if(active===key)picker.close();else open(key)};
    el('modeList').append(button);
  }
  el('studioMenu').onclick=()=>picker.showModal();
  el('studioBack').onclick=home;
  function route(hash){
    if(hash==='film'||!Object.hasOwn(modes,hash))return false;
    open(hash);return true;
  }
  return {open,leave,route};
})();
