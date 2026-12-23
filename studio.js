// Shared shell for match modes. Film Room retains its own in-progress lesson.
window.Studio=(()=>{
  const el=id=>document.getElementById(id);
  const modes={
    analysis:['Match Analysis','Read an anonymous sequence','shoot','AnalysisMode'],
    manager:['Manager','Choose the shape and react to the opposition','coach','ManagerMode'],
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
    const fromStudy=active==='study';
    leave();
    returnLink(fromStudy);
    active=key;
    FilmRoom.score();
    document.body.classList.add('inStudio','inGame');
    el('hub').hidden=el('game').hidden=true;
    for(const id of ['homeNav','scenes'])el(id).removeAttribute('aria-current');
    bar.hidden=root.hidden=false;
    const [title,,,module]=modes[key];
    el('studioName').textContent=title;
    const url='#'+key;
    if(location.hash!==url)history.replaceState(null,'',url);
    window.scrollTo(0,0);
    el('studioName').focus({preventScroll:true});
    const api={
      open,segment,home,previous:id=>Training.previous(id),
      complete:result=>{
        const report=Training.complete(result);
        FilmRoom.score();
        return report;
      },
      lesson:(track,n)=>{FilmRoom.play(track,n,false);returnLink(true)}
    };
    clean=window[module].open(root,api);
  }
  for(const [key,[name,detail,icon]] of Object.entries(modes)){
    const button=document.createElement('button');
    button.innerHTML=TouchUI.icon(icon)+'<span><b>'+name+'</b><small>'+detail+'</small></span>';
    button.onclick=()=>{if(active===key)picker.close();else open(key)};
    el('modeList').append(button);
    document.querySelector('[data-mode="'+key+'"]').onclick=()=>open(key);
  }
  el('studioMenu').onclick=()=>picker.showModal();
  el('studioBack').onclick=home;
  function route(hash){
    if(!Object.hasOwn(modes,hash))return false;
    open(hash);return true;
  }
  return {open,leave,route};
})();
