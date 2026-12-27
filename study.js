// External footage stays with UEFA. The related game situations are illustrations.
window.StudyMode=(()=>{
  const sources=[
    "https://www.uefa.com/uefachampionsleague/news/0291-1be67bd55c40-db86069e8d75-1000--champions-league-performance-insights-the-power-of-liverpo/",
    "https://www.uefa.com/uefachampionsleague/news/027e-176463173e12-9b66a02e6e88-1000--in-the-zone-madrid-masterclass/",
    "https://www.uefa.com/uefachampionsleague/news/0291-1be497954068-dcc483eb426a-1000--in-the-zone-how-inter-stifled-city/",
    "https://www.uefa.com/uefachampionsleague/news/0281-180d619da997-c0a9d363f3eb-1000--analysis-city-overwhelm-madrid/",
    "https://www.uefa.com/uefachampionsleague/news/0282-183fa8a707c0-4056c043e3d1-1000--in-the-zone-city-s-winning-formula/",
    "https://www.uefa.com/uefachampionsleague/news/029d-1ed6577d678b-a8e995ccd337-1000--champions-league-performance-insights-the-art-of-wing-play/",
    "https://www.uefa.com/uefachampionsleague/news/0295-1cf23f131450-a7fbf2264d6a-1000--champions-league-performance-insights-man-marking-and-ho/",
    "https://www.uefa.com/uefachampionsleague/news/02a3-201ad22ed67b-ce4ac24ab0e9-1000--champions-league-performance-insights-the-importance-of-coun/",
    "https://www.uefa.com/uefachampionsleague/news/02a0-1f6c7bff11f6-1722e9800f58-1000--champions-league-performance-insights-how-liverpool-prof/",
    "https://www.uefa.com/uefachampionsleague/news/0299-1da9a3d4171f-925c0ba282a4-1000--champions-league-performance-insights-paris/",
    "https://www.uefa.com/uefachampionsleague/news/02a3-2022f1b523a1-dd237ba98f3f-1000--champions-league-performance-insights-newcastle-barcelona-/",
    "https://www.uefa.com/uefachampionsleague/news/029f-1f25ce9b0681-4030c248c105-1000--champions-league-performance-insights-how-liverpool-shut-/",
    "https://www.uefa.com/uefachampionsleague/news/027a-164a89398c3e-e897e0d41d32-1000--in-the-zone-chelsea-s-marauding-wing-backs/",
    "https://www.uefa.com/uefachampionsleague/news/029a-1de9d126962d-87e708b9adaf-1000--in-the-zone-how-paris-movement-bewildered-inter/",
    "https://www.uefa.com/uefachampionsleague/news/0288-19b1553435e3-8c18d3b43da7-1000--in-the-zone-dortmund-1-1-paris-performance-analysis/",
    "https://www.uefa.com/uefachampionsleague/news/029e-1f09b4c02fc6-e335dc1d5848-1000--champions-league-performance-insights-arsenal-s-set-piece-s/"
  ];
  // locate identifies a clip without disclosing its solution. The frame also
  // lets someone try the exercise without leaving the app or going online.
  const cases=[
    {name:'Force play wide',match:'Milan vs Liverpool',year:'2024/25',source:0,lesson:['ferguson',5],segment:'01',
     locate:'Video 2 · First Milan goal kick',
     frame:'Maignan sets up to restart. Liverpool have three players close together in the middle.',
     cue:'Where is Jota steering the first pass? Pick the player who can close the other side.',
     hint:'Look at the angle of Jota’s run.',
     read:'Jota tries to send Milan left. When Milan go the other way, Gakpo is ready to close down. Watch the winger on the far side before the goalkeeper kicks.',
     task:'Watch three goal kicks. Does the second forward block a pass or wait for the goalkeeper to commit?'},
    {name:'Draw them in, switch out',match:'Liverpool vs Real Madrid',short:'Liverpool vs Madrid ’23',year:'2022/23',source:1,lesson:['mourinho',23],segment:'02',
     locate:'Features · First clip with Madrid in possession',
     frame:'Madrid have the ball on the right. Eight Liverpool players look that way.',
     cue:'Count Madrid’s options on the far wing. Where will the attack go next?',
     hint:'Check the players farthest from the ball.',
     read:'Madrid have a wide defender, midfielder and winger waiting on the left. Benzema drops toward them. The opening exists before the switch begins.',
     task:'Follow the far winger through three attacks. When does the nearest defender lose sight of them?'},
    {name:'Step out of a back five',match:'Manchester City vs Inter',short:'City vs Inter ’24',year:'2024/25',source:2,lesson:['simeone',9],segment:'04',
     locate:'Video 2 · City in possession',
     frame:'Inter have three midfielders covering the width of the pitch. City have receivers behind them.',
     cue:'Which defender steps toward a receiver between the lines? Who narrows behind him?',
     hint:'Follow the defenders on either side of the central defender.',
     read:'Bisseck and Bastoni can leave their outside center-back positions to engage a receiver. As one goes, check the next defender’s distance to the striker. The remaining cover makes the step possible.',
     task:'Compare two wide passes. Record who jumps from the line and when the covering defender slides over.'},
    {name:'Press again or recover?',match:'Manchester City vs Real Madrid',short:'City vs Real Madrid',year:'2022/23',source:3,lesson:['guardiola',32],segment:'07',
     locate:'Features · Second video, first clip',
     frame:'Madrid try to play out. Modrić cannot find a clear pass. Pause as the focus moves to Camavinga.',
     cue:'Count the nearest City players. Can anyone turn and pass forward?',
     hint:'Check the space around Camavinga.',
     read:'City close the routes around Modrić and crowd Camavinga. Rodri collects the ball. Compare that local support with the retreat in the diagram. A clean exit would change the decision.',
     task:'Watch three losses of possession. Write down the first forward pass that makes the chasing team retreat.'},
    {name:'Play beyond a marker',match:'Manchester City vs Inter',short:'City vs Inter ’23 · 1',year:'2022/23 final',source:4,lesson:['guardiola',13],segment:'06',
     locate:'Features · Inter’s midfield, ball back to Ederson',
     frame:'City play back to Ederson. Rodri is close enough to receive a short pass.',
     cue:'Watch Brozović. Which pass is he taking away? Predict Ederson’s next receiver.',
     hint:'Watch Rodri’s nearest opponent.',
     read:'Brozović stays with Rodri. Ederson can skip that contested pass and find Stones farther ahead. A goalkeeper’s longer pass can exploit a specific marking assignment.',
     task:'Before each of three restarts, name the player being tightly marked and predict which line the keeper will bypass.'},
    {name:'Follow a dropping player',match:'Manchester City vs Inter',short:'City vs Inter ’23 · 2',year:'2022/23 final',source:4,lesson:['guardiola',18],segment:'05',
     locate:'Features · Inter’s back three, first clip',
     frame:'City have De Bruyne and Stones available on opposite sides of Inter’s midfield.',
     cue:'Watch Darmian and then Bastoni. How far do they follow their opponents? What is the cost of staying tight?',
     hint:'Watch the distance between Inter’s defenders.',
     read:'Darmian follows De Bruyne high, then Bastoni does the same with Stones. That frees midfielders to maintain assignments, including Brozović near Rodri. The space left behind needs cover.',
     task:'Track a center back through three attacks. Does a teammate protect the channel each time the defender steps out?'},
    {name:'Lose the marker for a cutback',match:'Athletic Club vs Arsenal',year:'2025/26',source:5,lesson:['foundations',24],segment:'15',
     locate:'Video 2 · Clip 1, Martinelli on the ball',
     frame:'Pause before Martinelli delivers. Trossard can see the back of Paredes, who stands between him and the ball.',
     cue:'Can Trossard move back into the passing lane while Paredes is looking away? Point to his next touch.',
     hint:'Compare what Trossard can see with what Paredes can see.',
     read:'Trossard pulls away from Paredes to meet Martinelli’s pass back near the front post. A defender racing toward goal needs to check behind him as well as track the ball.',
     task:'Watch two attacks that reach the end line. Does a defender check the runner again before the pass comes back?'},
    {name:'Clear the far post',match:'Slavia Praha vs Bodø/Glimt',short:'Slavia vs Bodø/Glimt',year:'2025/26',source:5,lesson:['foundations',7],segment:'12',
     locate:'Video 2 · Clip 2, Provod on the ball',
     frame:'Slavia have several targets in the box. Stop as Provod prepares to deliver.',
     cue:'Who occupies Riisnæs in the middle? Predict which teammate can arrive beyond him.',
     hint:'Follow the central runner even if the ball misses him.',
     read:'Sadílek occupies Riisnæs centrally. That gives Mbodji room beyond the defender to finish Provod’s cross. Work backward from the finish to see who made the far post hard to protect.',
     task:'For three crosses, follow a runner who never gets a touch. Does that run change which defender can challenge for the ball?'},
    {name:'Release the third runner',match:'Barcelona vs Atalanta',year:'2024/25',source:6,lesson:['foundations',13],segment:'10',
     locate:'Video 3 · Atalanta’s late attack',
     frame:'Barcelona lead late. Atalanta play forward through the middle. Stop at the first forward pass of the move.',
     cue:'Look past the immediate receiver. Which third player can arrive behind the defense on the next ball?',
     hint:'Watch Pašalić before his teammates look his way.',
     read:'Pašalić runs beyond the players combining in front of him and scores the equalizer. The first pass changes the angle. The third player is already moving when the second passer can find him.',
     task:'Before a forward receives with his back to goal, name another runner. Count how often that runner moves before the first touch.'},
    {name:'Outrun the recovery',match:'Inter vs Bodø/Glimt',year:'2025/26',source:7,lesson:['klopp',2],segment:'08',
     locate:'Video 1 · Clip 1, Bodø/Glimt’s second goal',
     frame:'Inter have kept the ball for over a minute. Freeze the moment Bodø/Glimt take possession.',
     cue:'Can the first receiver play forward immediately? How many touches can each teammate take before Inter recover?',
     hint:'Count touches per player, starting at the regain.',
     read:'Four quick forward passes reach Evjen for the finish. Nobody needs a third touch. Look for the next receiving option forming while the ball is still traveling.',
     task:'At the next three turnovers, compare the first two passes. When does the recovering side have time to reorganize?'},
    {name:'Keep a spare defender',match:'Inter vs Liverpool',year:'2025/26',source:8,lesson:['guardiola',10],segment:'03',
     locate:'Video 1 · Compare clips 1 and 2',
     frame:'Liverpool have four midfielders against Inter’s three. Inter leave two forwards high. Pause as the view shifts to Liverpool’s defenders.',
     cue:'Can Liverpool keep a spare player against two forwards while also outnumbering Inter in midfield?',
     hint:'Locate Gravenberch in both clips.',
     read:'Gravenberch sits in front of the center backs. He is part of the midfield four and also the third point of a triangle against two forwards. The two advantages depend on one player’s position.',
     task:'Freeze a settled attack and count the defenders and outlets behind the ball. Who can help both midfield and defense?'},
    {name:'Trade jobs on the wing',match:'Arsenal vs Paris',year:'2024/25',source:9,lesson:['ferguson',1],segment:'11',
     locate:'Video 1 · Paris in possession after the opening press',
     frame:'On the far side Hakimi has drawn two Arsenal players. Pause before Paris advance on the near side.',
     cue:'If Kvaratskhelia runs inside, who takes over his wide position? What does that do to the defender’s options?',
     hint:'Follow the pair on Paris’s left.',
     read:'Kvaratskhelia runs inside and beyond the line. Nuno Mendes steps up outside him. Paris keep a wide passing option while sending a runner into a different lane.',
     task:'Watch a winger leave the touchline three times. Who replaces him, how quickly and what happens when nobody does?'},
    {name:'Sustain the second attack',match:'Newcastle vs Barcelona',year:'2025/26',source:10,lesson:['ferguson',28],segment:'14',
     locate:'Video 1 · End of clip 1 through clip 2',
     frame:'Elanga’s cross wins Newcastle a corner. Pause at the first contest for the resulting delivery.',
     cue:'Where can a clearance land? Which Newcastle players can contest it and keep Barcelona from breaking out?',
     hint:'Check the players just outside the box.',
     read:'Newcastle get the ball forward again quickly after the corner. Teammates return to the attacking third before Barcelona can get out. Replay the moment after first contact to see how soon the next attack starts.',
     task:'Follow three corners past the first clearance. Count attackers close to the next contact and note who wins it.'},
    {name:'Press with cover behind',match:'Liverpool vs Real Madrid',short:'Liverpool vs Madrid ’25',year:'2025/26',source:11,lesson:['foundations',22],segment:'13',
     locate:'Videos 1 and 2 · Compare the opening clips',
     frame:'Madrid can threaten the space behind Liverpool early on. Pause in the second video as Madrid build on their right.',
     cue:'Can Liverpool mark tightly near the ball and still keep a spare defender? Which Madrid players are they willing to leave open?',
     hint:'Count opponents around Salah on the far side.',
     read:'Liverpool compress play on Madrid’s right. Salah covers two players on the far side, allowing Liverpool to keep an extra defender against the runners. An accurate switch could test that compromise.',
     task:'When the press shifts to one side, check both the far winger and the last defender. Where is the extra player for each team?'},
    {name:'Turn a switch into a run',match:'Chelsea vs Milan',year:'2022/23',source:12,lesson:['simeone',12],segment:'18',
     locate:'Features · Compare clips 1 and 3',
     frame:'Chilwell has the ball on Chelsea’s left. Pause before his pass. Rewind the third clip to its first pass in midfield.',
     cue:'Where can James receive on the right? Does he need another teammate to free him before he can deliver?',
     hint:'Track James from the moment the ball leaves the opposite wing.',
     read:'In the first move James exchanges passes with Sterling to get clear after Chilwell finds him. In the third he already has space to advance and cross. The same switch calls for a different next action depending on how quickly Milan recover.',
     task:'Compare two switches to the same flank. Does the receiver drive forward, combine or turn back? Explain the difference.'},
    {name:'Move the whole press',match:'Paris vs Inter',year:'2024/25 final',source:13,lesson:['klopp',3],segment:'01',
     locate:'Video 1 · Compare the first two clips',
     frame:'Inter have possession in their own half. In each clip, pause when Dembélé starts to run.',
     cue:'What must happen behind Dembélé for his sprint to force a long ball? Who will be in range to win it?',
     hint:'In the second clip, follow the deepest Paris players.',
     read:'Dembélé closes Sommer and the long ball reaches Nuno Mendes. Against Bastoni and Acerbi, the rest of Paris push up behind the striker. They reduce the space Inter can use if they beat the first defender.',
     task:'Track three sprints at a goalkeeper. Does the last line move up as well? Who reaches the next loose ball?'},
    {name:'Change the striker’s job',match:'Dortmund vs Paris',year:'2023/24',source:14,lesson:['ancelotti',12],segment:'21',
     locate:'Features · Video 1, first three clips and final clip',
     frame:'Paris have Mbappé central. Stop each sequence before his first involvement.',
     cue:'Is Mbappé coming short to pass or threatening the space behind? Who can attack depth when he comes short?',
     hint:'Compare Mbappé’s starting height with Barcola’s.',
     read:'Mbappé drops to create chances, including Barcola’s shot against the post. In the last clip he goes through himself and Süle clears. The same forward can provide the pass or become the runner.',
     task:'Track one forward for five minutes. Each time he comes short, who threatens the goal? Record a possession where the roles reverse.'},
    {name:'Change shape without a substitution',match:'Arsenal vs Atlético',year:'2025/26',source:15,lesson:['mourinho',13],segment:'04',
     locate:'Video 2 · Compare attacks from both wings',
     frame:'Atlético start with two banks of four. Pause when Lewis-Skelly advances, then again when Arsenal attack down the other side.',
     cue:'Which midfielder becomes the fifth defender? Is the trigger the run of the fullback, the threat of a cross or both?',
     hint:'Track Giuliano Simeone across the two attacks.',
     read:'Giuliano Simeone drops when Lewis-Skelly advances and also protects the box against deliveries from the opposite side. Atlético can shift from 4-4-2 into 5-3-2 without changing personnel. Watch who changes lines before labeling the shape.',
     task:'On three wide attacks, count the back line before and after the winger moves. Name the cue and the space the winger leaves.'}
  ];
  // Saved notes use stable case indices. Display numbers and fading cues
  // follow Continue playing, even when an older exercise appears late.
  function order(){
    const visits=(window.Journey?.units||[]).flat()
      .filter(step=>String(step).startsWith('study-')).map(step=>Number(step.slice(6)));
    return [...new Set([...visits,...cases.keys()])];
  }
  function stage(position,assistance){
    if(assistance==='off')return 2;
    if(assistance==='on')return 0;
    return Math.floor(3*position/cases.length);
  }
  const title=(i,assistance)=>stage(order().indexOf(i),assistance)?'Read the match':cases[i].name;
  const labels=['Learn','Recognize','Analyze'];
  const number=i=>String(i+1).padStart(2,'0');
  function open(root,api){
    const key='touchline-study-v1';
    let data={};
    try{
      const old=JSON.parse(localStorage.getItem(key));
      if(old&&typeof old==='object'&&!Array.isArray(old))data=old;
    }catch{}
    for(const field of ['notes','forecasts','corrections','reviewed']){
      if(!data[field]||typeof data[field]!=='object')data[field]={};
    }
    const sequence=order();
    const initial=Number(api.segment??data.index);
    root.innerHTML=`<section class="studyPage">
      <div class="studyList">
        <span class="eyebrow">Film Room</span><h2>Match footage</h2>
        <small class="studyCount"></small>
        <label>Choose a match<select aria-label="Choose a match"></select></label>
        <div class="studyCases"></div>
      </div>
      <div class="studyCase"></div></section>`;
    const pane=root.querySelector('.studyCase'),menu=root.querySelector('select');
    const list=root.querySelector('.studyCases'),count=root.querySelector('.studyCount');
    function save(){
      try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}
    }
    function refreshList(){
      const reviewed=cases.filter((_,i)=>data.reviewed[i]).length;
      count.textContent=reviewed+' of '+cases.length+' breakdowns reviewed';
      for(const [position,i] of sequence.entries()){
        const item=cases[i],guided=stage(position,api.assistance)===0;
        const prefix=(data.reviewed[i]?'✓ ':'')+number(position)+' · ';
        const label=guided?item.name:item.match;
        const detail=guided?item.match+' · '+item.year:item.year;
        menu.options[position].textContent=prefix+(item.short||item.match);
        const button=list.children[position];
        button.innerHTML='<b>'+prefix+label+'</b><small>'+detail+'</small>';
        button.setAttribute('aria-pressed',data.index===i);
      }
    }
    sequence.forEach(i=>{
      menu.add(new Option(cases[i].match,i));
      const button=document.createElement('button');
      button.onclick=()=>select(i);
      list.append(button);
    });
    menu.onchange=()=>select(+menu.value);
    function select(i){
      data.index=i;
      menu.value=String(i);
      api.track({index:i});
      refreshList();
      const item=cases[i],clip=Course.path(item.lesson[0])[item.lesson[1]-1],id='analysis-'+item.segment;
      const response=api.previous(id),level=stage(sequence.indexOf(i),api.assistance);
      const prompt=[
        item.cue,
        item.hint+' What happens next, and why?',
        'What is the plan? Predict the next action and name one movement that supports your read.'
      ][level];
      pane.innerHTML=`<div class="watchCard">
          <div class="eyebrow">${labels[level]} · Champions League · ${item.year}</div>
          <h2>${item.match}</h2>
          <strong>${item.locate}</strong>
          <p>${item.frame}</p>
          <a class="alt" href="${sources[item.source]}" rel="noopener noreferrer" target="_blank">${TouchUI.icon('play')} Open UEFA film &amp; analysis</a>
          <small class="studyConnection"></small>
          <h3>${level?'Your prediction':item.name}</h3>
          <p>${prompt}</p>
          ${level?'<details class="studyClue"><summary>Show a clue</summary><p>'+item.cue+'</p></details>':''}
          <label for="studyForecast">What I expect <span>· Optional</span></label>
          <textarea id="studyForecast" rows="2" maxlength="600" placeholder="I think… because…"></textarea>
          <details class="studyCompare"><summary>Compare your read</summary>
            <h3>${item.name}</h3>
            <p>${item.read}</p>
            <label for="studyCorrection">What I noticed on replay</label>
            <textarea id="studyCorrection" rows="2" maxlength="600" placeholder="The movement that changed my mind was…"></textarea>
            <div class="studyJournal"><h3>Try it in your next match</h3>
              <p>${item.task}</p>
            </div>
          </details>
          <small role="status"></small>
          <button class="primary studyContinue">Continue playing</button>
        </div>
        <div class="studySteps">
          <button><small>Film Room</small><b>Play the diagram</b><span>${level?'Try a related situation':clip.topic}</span></button>
          <button><small>Match Analysis</small><b>Test your read</b><span>${response?'Last score '+response.score+' / '+response.max:'Find the pattern on the pitch'}</span></button>
        </div>
        <div class="studyJournal">
          <label for="studyEntry">My match notes</label>
          <textarea id="studyEntry" rows="3" maxlength="1600" placeholder="Match, minute, what I expected and what happened…"></textarea>
          <small class="studySaved"></small>
        </div>`;
      connection();
      const [diagram,analyse]=pane.querySelectorAll('.studySteps button');
      const compare=pane.querySelector('.studyCompare');
      compare.ontoggle=()=>{
        if(compare.open){
          data.reviewed[i]=true;
          refreshList();
          describe();
        }
        if(level)diagram.querySelector('span').textContent=compare.open?clip.topic:'Try a related situation';
      };
      const status=pane.querySelector('[role=status]'),saved=pane.querySelector('.studySaved');
      function describe(){
        const notes=data.notes[i]||data.forecasts[i]||data.corrections[i];
        status.textContent=saved.textContent=save()?(notes?'Saved on this device for this exercise.':'Notes save automatically on this device.'):'Storage unavailable. Copy your notes before leaving.';
      }
      for(const [selector,field] of [['#studyEntry','notes'],['#studyForecast','forecasts'],['#studyCorrection','corrections']]){
        const input=pane.querySelector(selector);
        input.value=data[field][i]||'';
        input.oninput=()=>{data[field][i]=input.value;describe()};
      }
      describe();
      diagram.onclick=()=>api.lesson(...item.lesson);
      analyse.onclick=()=>api.open('analysis',id);
      pane.querySelector('.studyContinue').onclick=()=>{Journey.finish('study',i);Journey.play()};
    }
    function connection(){
      const offline=!navigator.onLine;
      pane.querySelector('.watchCard a').hidden=offline;
      pane.querySelector('.studyConnection').textContent=offline?'You’re offline. Try the written situation and compare your read below.':'Use the setup or watch in a new tab. Predict before reading UEFA’s analysis.';
    }
    select(cases[initial]?initial:sequence[0]);
    const active=list.children[sequence.indexOf(data.index)];
    list.scrollTop=active.getBoundingClientRect().top-list.getBoundingClientRect().top;
    window.addEventListener('online',connection);
    window.addEventListener('offline',connection);
    return ()=>{
      window.removeEventListener('online',connection);
      window.removeEventListener('offline',connection);
    };
  }
  return {open,cases,sources,title,order};
})();
