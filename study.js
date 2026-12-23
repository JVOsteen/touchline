// External footage stays with UEFA. The related game situations are illustrations.
window.StudyMode=(()=>{
  const sources=[
  "https://www.uefa.com/uefachampionsleague/news/0291-1be67bd55c40-db86069e8d75-1000--champions-league-performance-insights-the-power-of-liverpo/",
  "https://www.uefa.com/uefachampionsleague/news/027e-176463173e12-9b66a02e6e88-1000--in-the-zone-madrid-masterclass/",
  "https://www.uefa.com/uefachampionsleague/news/0291-1be497954068-dcc483eb426a-1000--in-the-zone-how-inter-stifled-city/",
  "https://www.uefa.com/uefachampionsleague/news/0281-180d619da997-c0a9d363f3eb-1000--analysis-city-overwhelm-madrid/",
  "https://www.uefa.com/uefachampionsleague/news/0282-183fa8a707c0-4056c043e3d1-1000--in-the-zone-city-s-winning-formula/"
];
  const cases=[
    {name:'Force play wide',match:'Milan vs Liverpool',year:'2024/25',source:0,lesson:['ferguson',5],segment:'01',
     locate:'Second video · First Milan goal kick',
     cue:'Pause as Maignan sets up. Where is Jota steering the first pass? Pick the player who can close the other side.',
     read:'Jota tries to send Milan left. When Milan go the other way, Gakpo is ready to close down. Watch the winger on the far side before the goalkeeper kicks.',
     task:'Watch three goal kicks. Does the second forward block a pass or wait for the goalkeeper to commit?'},
    {name:'Draw them in, switch out',match:'Liverpool vs Real Madrid',year:'2022/23',source:1,lesson:['mourinho',23],segment:'02',
     locate:'Features · First sequence of Madrid switching sides',
     cue:'Freeze the move while Liverpool face Madrid’s right side. Count the players available for Madrid on the opposite flank.',
     read:'Madrid have a wide defender, midfielder and winger waiting on the left. Benzema drops toward them. The opening exists before the switch begins.',
     task:'Follow the far winger through three attacks. When does the nearest defender lose sight of them?'},
    {name:'Step out of a back five',match:'Manchester City vs Inter',year:'2024/25',source:2,lesson:['simeone',9],segment:'04',
     locate:'Video 2 · Inter defending in a 5-3-2',
     cue:'Ignore the ball for a few seconds. Which defender steps toward a receiver between the lines? Who narrows behind him?',
     read:'Bisseck and Bastoni can leave their outside center-back positions to engage a receiver. As one goes, check the next defender’s distance to the striker. The remaining cover makes the step possible.',
     task:'Compare two wide passes. Record who jumps from the line and when the covering defender slides over.'},
    {name:'Press again or recover?',match:'Manchester City vs Real Madrid',year:'2022/23',source:3,lesson:['guardiola',32],segment:'07',
     locate:'Second video · First clip with Camavinga',
     cue:'Pause as Madrid try to escape pressure. Count the nearest City players. Can anyone turn and pass forward?',
     read:'City close the routes around Modrić and crowd Camavinga. Rodri collects the ball. Compare that local support with the retreat in the diagram. A clean exit would change the decision.',
     task:'Watch three losses of possession. Write down the first forward pass that makes the chasing team retreat.'},
    {name:'Play beyond a marker',match:'Manchester City vs Inter',year:'2022/23 final',source:4,lesson:['guardiola',13],segment:'06',
     locate:'Inter marking in midfield · Ball back to Ederson',
     cue:'Watch Brozović when the ball goes back. Which short pass is he taking away? Predict Ederson’s next receiver.',
     read:'Brozović stays with Rodri. Ederson can skip that contested pass and find Stones farther ahead. A goalkeeper’s longer pass can exploit a specific marking assignment.',
     task:'Before each of three restarts, name the player being tightly marked and predict which line the keeper will bypass.'},
    {name:'Follow a dropping player',match:'Manchester City vs Inter',year:'2022/23 final',source:4,lesson:['guardiola',18],segment:'05',
     locate:'Inter’s back three out of possession · First clip',
     cue:'Watch Darmian and then Bastoni. How far do they follow their opponents? What is the cost of staying tight?',
     read:'Darmian follows De Bruyne high, then Bastoni does the same with Stones. That frees midfielders to maintain assignments, including Brozović near Rodri. The space left behind needs cover.',
     task:'Track a center back through three attacks. Does a teammate protect the channel each time the defender steps out?'}
  ];
  function open(root,api){
    const key='touchline-study-v1';
    let data={notes:{}};
    try{const old=JSON.parse(localStorage.getItem(key));if(old?.notes&&typeof old.notes==='object')data=old}catch{}
    let choice=Number(api.segment??data.index);
    if(!cases[choice])choice=0;
    root.innerHTML=`<section class="studyPage">
      <div class="studyList"><span class="eyebrow">Film study</span><h2>Watch the real thing</h2>
      <p>Study a pattern, test it in a different situation, then look for it in a UEFA clip. Start at any step.</p>
      <label>Choose a pattern<select aria-label="Choose a pattern"></select></label><div class="studyCases"></div></div>
      <div class="studyCase"></div></section>`;
    const pane=root.querySelector('.studyCase'),menu=root.querySelector('select');
    function save(){
      try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}
    }
    const list=root.querySelector('.studyCases');
    for(const [i,item] of cases.entries()){
      menu.add(new Option(item.name,i));
      const button=document.createElement('button');
      button.innerHTML='<b>'+item.name+'</b><small>'+item.match+' · '+item.year+'</small>';
      button.onclick=()=>select(i);
      list.append(button);
    }
    menu.onchange=()=>select(+menu.value);
    function select(i){
      data.index=choice=i;menu.value=String(i);
      const item=cases[i],clip=Course.path(item.lesson[0])[item.lesson[1]-1],id='analysis-'+item.segment;
      const response=api.previous(id);
      Array.from(list.children).forEach((button,n)=>button.setAttribute('aria-pressed',i===n));
      pane.innerHTML=`<div class="studySteps">
        <button><small>1 · Film Room</small><b>Play the diagram</b><span>${clip.topic}</span></button>
        <button><small>2 · Match Analysis</small><b>Test your read</b><span>${response?'Last score '+response.score+' / '+response.max:'Find the pattern without prompts'}</span></button>
        </div>
        <div class="watchCard">
         <div class="eyebrow">3 · Champions League · ${item.year}</div>
         <h2>${item.match}</h2>
         <strong>${item.locate}</strong>
         <p>${item.cue}</p>
         <a class="primary" href="${sources[item.source]}" rel="noopener noreferrer" target="_blank">${TouchUI.icon('play')} Open UEFA film & analysis</a>
         <small>Opens online in a new tab. If the video is unavailable, use UEFA’s written breakdown.</small>
         <details><summary>Compare your read</summary><p>${item.read}</p></details>
        </div>
        <div class="studyJournal"><h3>Try it in your next match</h3>
        <p>${item.task}</p><label for="studyEntry">Your observations</label>
        <textarea id="studyEntry" rows="3" maxlength="1600" placeholder="Match, minute, what I expected and what happened…"></textarea>
        <small role="status"></small><button class="alt">Next pattern</button></div>`;
      const input=pane.querySelector('textarea'),status=pane.querySelector('[role=status]');
      input.value=data.notes[i]||'';
      function describe(){status.textContent=save()?(input.value?'Saved on this device for this pattern.':'Notes save automatically on this device.'):'Storage unavailable. Copy your notes before leaving.'}
      describe();input.oninput=()=>{data.notes[i]=input.value;describe()};
      const [diagram,analyse,next]=pane.querySelectorAll('button');
      diagram.onclick=()=>api.lesson(...item.lesson);
      analyse.onclick=()=>api.open('analysis',id);
      next.onclick=()=>{select((choice+1)%cases.length);window.scrollTo(0,0)};
    }
    select(choice);
  }
  return {open,cases,sources};
})();
