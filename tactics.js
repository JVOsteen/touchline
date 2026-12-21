// Shared by Film Room and Academy. The glossary is independent of the live game.
window.Tactics = (() => {
  // Illustrations use a 100 by 60 pitch. Yellow attacks to the right.
  // Zone, yellow shirts, red shirts, runs and ball paths are authored separately.
  const entries = [];
  function term(name, aliases, meaning, cue, zone, yellow, red, runs = [], passes = [], reading = '') {
    entries.push({name, words:[name, ...aliases.split('|').filter(Boolean)], meaning, cue, zone, yellow, red, runs, passes, reading});
  }
  const high = [[72,8],[72,23],[72,37],[72,52]];
  const central = [[50,12],[50,26],[50,38],[50,50]];
  term('Adjustment', 'adjustments|change of plan',
    'A change to how a team plays in response to something it has seen. The same players can do different jobs.',
    'A red defender steps out to stop the winger. Look at the space left behind that defender.',
    [[72,13,13,9]], [[60,16],[76,4],[67,25]], high, [[72,8,76,4],[67,25,79,17]]);
  term('Half-space', 'half-spaces|half space|half spaces|inside channels|inside channel',
    'One of the two lanes between the middle of the pitch and the wings. A player here can threaten the goal or pass outside.',
    'When the wide defender follows the winger, watch who runs into the shaded lane just inside.',
    [[0,12,100,12],[0,36,100,12]], [[62,4],[60,30],[74,41],[50,18]], high, [[50,18,66,18]], [], 'half-spaces-football-tactics-explained');
  term('Width', 'hold the width|hold the touchline',
    'How far a team stretches across the field. Wide attackers can pull defenders apart even if they never receive the ball.',
    'Look at the widest player on each side. Can the defense protect both wings without leaving a gap inside?',
    [[0,0,100,9],[0,51,100,9]], [[68,4],[66,56],[55,30],[78,32]], [[74,14],[82,25],[82,35],[74,46]], [[74,14,72,6],[74,46,72,54]]);
  term('Between the lines', 'between two lines|central pocket|pocket|pockets',
    'A pocket of space behind one line of opponents and in front of the next, often between midfield and defense.',
    'Watch the receiver check over their shoulder. Can they turn before a defender steps forward?',
    [[54,9,14,42]], [[38,28],[61,21],[69,36]], [...central,...high], [], [[38,28,61,21]]);
  term('Weak side', 'weak-side|far side|far-side|far flank|opposite flank',
    'The side farther from the ball. Defenders often move toward the ball together and leave extra space across the pitch.',
    'As the ball moves toward one touchline, check how much room the opposite winger has.',
    [[43,44,57,16]], [[56,9],[65,6],[59,19],[75,54]], [[68,12],[67,21],[74,28],[74,40]], [], [[59,19,75,54]]);
  term('Switch of play', 'switch the play|switches of play|diagonal switch|far-side switch|switch play|switch sides',
    'Moving the ball from one side of the field to the other, directly or through teammates, before the defense can shift across.',
    'Watch the far winger before the switch. Have they stayed wide enough to receive beyond the nearest defender?',
    [[57,46,30,14]], [[61,6],[40,28],[71,54]], [[65,11],[70,18],[69,27],[70,38]], [], [[61,6,40,28],[40,28,71,54]]);
  term('Overload', 'overloads|overloading|numerical advantage|numerical superiority',
    'Creating more players than the opposition in one area. Three attackers against two defenders leave a teammate free if the spacing is good.',
    'Count the shirts in the shaded area. As one defender closes the ball, which of the three can receive?',
    [[48,2,34,26]], [[52,20],[62,6],[76,21],[72,54]], [[63,14],[71,10],[80,35]], [[63,14,55,19]], [], 'overloads-football-tactics-explained-guardiola-liverpool-messi');
  term('Overload to isolate', 'isolate a winger',
    'Crowd one side to attract opponents, then switch to a teammate with a one against one on the other side.',
    'Check whether the far attacker can face their opponent before help arrives.',
    [[60,41,31,19]], [[53,8],[60,17],[45,22],[75,53]], [[64,9],[66,17],[73,26],[81,47]], [], [[45,22,75,53]]);
  term('Passing lane', 'passing lanes|passing route|passing angle|passing angles|passing line',
    'The route from the ball to a teammate. A short sideways movement can turn a blocked pass into an open one.',
    'Draw an imaginary line from passer to receiver. Can a defender reach it before the ball passes?',
    [[32,15,43,7]], [[32,18],[75,18],[65,39]], [[53,31],[75,31]], [], [[32,18,75,18]]);
  term('Blindside', 'blind side|blind-side',
    'The space behind a defender’s field of vision. A runner can move there while the defender is looking at the ball.',
    'Watch the runner beyond the far defender just as the crosser looks up.',
    [[78,33,17,19]], [[79,6],[65,49],[85,23]], [[86,35],[82,27],[73,44]], [[65,49,89,39]], [[79,6,89,39]]);
  term('Pinning', 'pin the defender|pinning a defender|pins|pinned|pinning the fullback',
    'An attacker holds a defender in place by staying ready to exploit the space the defender would leave.',
    'The winger stays wide. If the defender steps inside, is a pass outside immediately available?',
    [[65,13,14,11]], [[73,5],[54,25],[62,31]], [[78,7],[80,28],[80,41],[64,37]], [[62,31,72,18]], [[54,25,72,18]]);
  term('Overlap', 'overlaps|overlapping|overlapping run|overlapping fullback',
    'A teammate runs beyond the player on the ball on the outside, closer to the touchline.',
    'Does the defender stay with the ball carrier or follow the outside run?',
    [[68,1,22,10]], [[62,15],[45,7]], [[70,19],[77,31]], [[45,7,80,6]], [[62,15,80,6]]);
  term('Underlap', 'underlaps|underlapping|underlapping run',
    'A supporting player runs past the ball carrier on the inside, between the wing and the center.',
    'Watch the gap between the wide defender and the nearest center back.',
    [[68,13,19,10]], [[62,6],[48,23]], [[71,9],[75,27]], [[48,23,82,17]], [[62,6,82,17]]);
  term('Third-player combination', 'third player|third-man combination|third man|third-man run|third-player|third-man|third player run',
    'One player passes to a second who redirects the ball to a third. This can reach a runner the first passer could not find directly.',
    'Watch the third player start moving while the first pass is still traveling.',
    [[63,12,20,11]], [[33,16],[56,33],[49,6]], [[50,17],[62,28]], [[49,6,72,18]], [[33,16,56,33],[56,33,72,18]], 'third-man-runs-football-tactics-explained-gasperini-guardiola');
  term('Layoff', 'layoffs|lay-off|lays off|lays the ball off',
    'A short pass back or sideways that sets the ball up for a teammate, often one facing forward.',
    'A striker receives with a defender behind them. Look for a teammate arriving in support.',
    [[52,26,12,14]], [[39,15],[72,19],[49,41]], [[78,21],[64,10]], [[49,41,59,32]], [[39,15,72,19],[72,19,59,32]]);
  term('Wall pass', 'one-two|give-and-go|give and go',
    'A player passes, runs around an opponent and receives the ball back from the same teammate.',
    'Check whether the original passer keeps running after releasing the ball.',
    [[67,13,15,13]], [[43,19],[60,34]], [[57,23],[74,39]], [[43,19,74,17]], [[43,19,60,34],[60,34,74,17]]);
  term('Cutback', 'cutbacks|cut-back|cut back',
    'A pass played backward from near the goal line to a teammate arriving farther from goal.',
    'As defenders race toward goal, look for a runner who waits near the penalty spot.',
    [[80,22,13,14]], [[96,13],[69,36],[93,30]], [[91,20],[91,34],[83,39]], [[69,36,86,29]], [[96,13,86,29]]);
  term('Second ball', 'second balls|second-ball|second contact',
    'The loose ball after an initial challenge or clearance. A team can lose the first duel and still gain possession.',
    'Look underneath the aerial contest. Which midfielder is already moving toward the drop?',
    [[49,26,16,13]], [[21,23],[68,23],[44,43]], [[73,23],[68,36]], [[44,43,57,32]], [[21,23,68,23],[68,23,57,32]]);
  term('Recycling possession', 'recycle|recycles|recycling|recycled',
    'Taking the ball back through a supporting player to keep possession and look for a different route.',
    'As the ball goes backward, see which teammate moves into a new passing lane.',
    [[25,19,18,20]], [[57,8],[34,29],[55,48]], [[61,12],[59,21],[66,39]], [], [[57,8,34,29],[34,29,55,48]]);
  term('Pivot', 'single pivot|holding midfielder|holding-midfielder|deep midfielder|single six',
    'A midfielder who offers a central link in front of the defense. They can connect the back line to players farther forward and guard against counters.',
    'Watch how the pivot slides sideways to offer a pass between two pressers.',
    [[32,19,16,22]], [[24,14],[24,46],[40,30],[65,42]], [[38,21],[36,39]], [], [[24,14,40,30],[40,30,65,42]]);
  term('Double pivot', 'double-pivot|two pivots|midfield pair',
    'Two midfielders sharing the deeper central role. One can move toward the ball while the other stays available beyond pressure.',
    'Look for the pair at slightly different depths. Can one opponent block both passes?',
    [[28,13,27,34]], [[18,17],[18,42],[34,22],[48,37]], [[40,29],[52,16]], [], [[18,17,34,22]], 'double-pivot-football-tactics-explained-bayern-munich-chelsea');
  term('Inverted fullback', 'inverted fullbacks|inverted right back|inverted left back|inverted full-back|inverting the fullback|fullbacks invert|fullback moves inside',
    'A wide defender moves into central midfield when their team has possession. This can create an extra passing option behind the first press.',
    'When the fullback steps inside, check who keeps the wing occupied.',
    [[33,15,22,16]], [[24,7],[25,24],[42,36],[64,5]], [[37,11],[50,39],[65,22]], [[24,7,44,22]], [], 'inverted-full-backs-guardiola-cancelo-trent-alexander-arnold-lahm-football-tactics');
  term('False nine', 'false 9|false-nine',
    'A center forward repeatedly drops toward midfield to link play, giving a center back a choice about whether to follow.',
    'When the striker comes short, look for a winger or midfielder running into the vacated channel.',
    [[72,18,17,17]], [[68,28],[53,8],[42,31]], [[72,14],[74,29],[74,41]], [[68,28,54,28],[53,8,82,22]], [], 'what-is-a-false-nine-explained-messi-kane-firmino-fabregas');
  term('Wingback', 'wingbacks|wing-back|wing-backs',
    'A wide player who can drop into a back five when defending and advance to supply width when attacking.',
    'Follow one wide player as possession changes. How far do they travel to rejoin the back line?',
    [[18,0,60,10],[18,50,60,10]], [[25,16],[22,30],[25,44],[31,6],[31,54]], [[50,17],[50,44]], [[31,6,71,6],[31,54,71,54]]);
  term('Inside forward', 'inside forwards|inside winger|inverted winger',
    'A forward who starts wide and moves toward goal through the inside channel.',
    'When the winger moves inside, which teammate takes the space they left wide?',
    [[66,14,23,11]], [[58,6],[78,34],[36,9]], [[69,11],[77,27]], [[58,6,84,19],[36,9,65,6]]);
  term('Deep-lying playmaker', 'deep playmaker|deepest midfielder',
    'A player who organizes attacks from a deeper position and can change the direction or speed of play.',
    'Look for the player who receives from a center back and immediately looks toward the far side.',
    [[28,22,17,16]], [[18,16],[36,30],[75,7],[60,51]], [[44,18],[46,44]], [], [[18,16,36,30],[36,30,75,7]]);
  term('Box midfield', 'midfield box',
    'Four midfield players occupy two deeper and two higher spots, making a square or rectangle in possession.',
    'Count the central players. Does one marker have to choose between two receivers?',
    [[33,13,36,34]], [[39,19],[39,41],[63,19],[63,41]], [[45,28],[55,23],[57,36]]);
  term('Midfield diamond', 'diamond|diamond midfield',
    'Four midfielders form a diamond with one at the base, two to the sides and one higher up.',
    'Check where the width comes from when all four midfielders are central.',
    [[26,8,46,44]], [[31,30],[49,13],[49,47],[67,30],[34,4],[34,56]], [[42,22],[42,38],[60,23],[60,37]]);
  term('Staggering', 'staggered|stagger|staggered cover',
    'Teammates stand at different depths to give the passer multiple angles or provide cover behind a teammate.',
    'Imagine the two midfielders level. Could a single presser block both of them?',
    [[30,11,32,37]], [[17,31],[35,17],[55,40]], [[43,30],[54,12]], [], [[17,31,35,17],[17,31,55,40]]);
  term('Rotation', 'rotations|rotate|rotating',
    'Two or more teammates exchange positions to create a free player while keeping the team connected.',
    'When one player leaves a lane, follow the teammate who fills it.',
    [[34,1,41,27]], [[38,8],[66,7],[56,23]], [[76,13],[70,25]], [[38,8,60,7],[66,7,58,18],[56,23,38,14]]);
  term('Pressing trigger', 'pressing triggers|press trigger|high-press trigger|triggers the press',
    'A cue to close down together, such as a backward pass or a loose first touch.',
    'Watch the players behind the first presser as the ball travels back toward goal.',
    [[15,12,22,15]], [[24,20],[44,35]], [[42,13],[49,27],[58,43]], [[42,13,29,20],[49,27,43,32]], [[44,35,24,20]]);
  term('Pressing trap', 'pressing traps|wide trap|touchline trap',
    'A team leaves a tempting pass open, then closes the receiver and nearby exits as the pass arrives.',
    'Check the teammate blocking the pass back. The touchline also limits the receiver’s options.',
    [[36,0,24,14]], [[25,21],[48,6],[60,25]], [[34,21],[56,17],[67,21]], [[34,21,38,12],[56,17,50,10],[67,21,60,19]], [[25,21,48,6]]);
  term('Cover shadow', 'cover shadows|cover-shadow',
    'The area behind a presser where their body blocks a direct pass. The shadow moves as the angle to the ball changes.',
    'Sight a line from the ball through the presser. Can a teammate step out from behind them?',
    'M43 26 L83 16 V44 L43 34 Z', [[16,30],[69,30]], [[43,30]], [[69,30,66,11]], [[16,30,39,30]]);
  term('Counterpress', 'counterpressing|counter-press|counter-pressing|counterpresses|gegenpressing',
    'An immediate attempt to win the ball back after losing it, before the new team in possession can escape.',
    'As red wins the ball, find the nearest yellow player closing it down and the second one blocking the exit.',
    [[44,12,32,29]], [[47,15],[66,15],[61,39]], [[57,24],[39,30]], [[47,15,52,21],[66,15,61,20],[61,39,49,27]], [], 'in-focus-counter-pressing-1');
  term('Rest defense', 'rest defence|rest-defense|rest-defence',
    'The players and spaces a team protects while it is attacking so it can stop a counter if possession changes.',
    'Look behind the attack. Do the players staying back cover the central route and the high forward?',
    [[34,9,29,42]], [[40,21],[41,40],[53,23],[53,37],[79,10],[84,33],[89,42]], [[47,31],[74,21],[89,30],[77,40]], [], [[79,10,84,33]], 'rest-defence-explained');
  term('High press', 'high-press|press high|presses high|high pressing|high block',
    'A team challenges opponents close to their own goal, trying to win possession before the opposition builds out.',
    'When the forwards jump to press, watch whether midfield moves up behind them.',
    [[0,0,33,60]], [[5,30],[18,13],[18,47],[28,30]], [[28,18],[28,42],[37,29],[45,16],[45,44]], [[28,18,20,14],[28,42,21,46],[37,29,31,29]], [[5,30,18,13]], 'in-focus-high-press');
  term('Mid-block', 'mid block|midfield block',
    'A compact defensive shape that waits to engage around midfield. The first pass out from the back is often left available.',
    'Check where the forwards begin to close the ball and how close their midfield stays.',
    [[34,3,43,54]], [[19,15],[28,33],[46,8],[44,45]], [[38,22],[38,38],...central,...high], [], [[19,15,28,33]]);
  term('Low block', 'low-block|deep block|deep defensive block',
    'A team defends close to its own goal with narrow gaps between defenders and midfielders.',
    'When the ball moves wide, which red player goes out and who guards the middle?',
    [[67,4,31,52]], [[58,14],[80,6],[65,33],[84,38]], [[64,21],[68,44],[74,12],[76,27],[76,38],[75,49],[88,17],[88,26],[88,34],[88,43]], [[74,12,78,8]], [[58,14,80,6]]);
  term('High line', 'high defensive line|high back line',
    'The back line defends far from its goal, compressing space in midfield and leaving space behind.',
    'Look up as the passer gets time. Can a runner start onside and get behind the line?',
    [[55,4,37,52]], [[28,30],[44,16]], central, [[44,16,73,22]], [[28,30,73,22]]);
  term('Compactness', 'compact|compact block|narrow block',
    'Keeping small gaps between teammates and lines so opponents have less space to advance through the team.',
    'As the near player steps out, check whether the far players slide across too.',
    [[54,6,31,39]], [[47,8],[53,28],[72,53]], [[60,10],[61,19],[61,28],[60,38],[74,13],[75,22],[75,31],[74,40]], [[60,10,51,8],[74,40,69,34]]);
  term('Screening', 'screens|screen the pass|screens the pass|screened|midfield screen',
    'A defender positions themselves between the ball and an intended receiver to deny a pass.',
    'When the ball moves sideways, does the defender adjust to keep the same target hidden?',
    [[40,20,13,19]], [[26,30],[68,30],[29,10]], [[46,30],[71,17]], [[46,30,46,19]], [[26,30,29,10]]);
  term('Pressure and cover', 'cover defender|covering defender|in cover',
    'One defender confronts the ball carrier. A second stands slightly deeper, ready to intervene if the first is beaten.',
    'If the dribbler gets past the first defender, can the second arrive before the next touch?',
    [[56,18,22,20]], [[44,19],[55,40]], [[55,21],[67,30]], [[55,21,48,19],[67,30,59,27]]);
  term('Man marking', 'man-marking|man-mark|man-marked|man-to-man|man-oriented|man oriented',
    'Defenders take their position from particular opponents. Following a player can leave their previous space open.',
    'When the attacker drops toward the ball, does the defender follow or hand them to a teammate?',
    [[53,8,22,18]], [[56,19],[61,39],[32,30]], [[61,18],[66,39]], [[56,19,39,11],[61,18,44,11]]);
  term('Transition', 'transitions|turnover|turnovers',
    'The first moments after the ball changes teams. One side has to start attacking while the other reorganizes to defend.',
    'Watch the nearest three players when red loses the ball. Can yellow go forward immediately?',
    [[48,15,25,27]], [[40,27],[62,11],[60,47]], [[36,24],[54,36],[72,29]], [[62,11,78,14],[60,47,78,45]], [[40,27,78,14]]);
  term('Counterattack', 'counter-attack|counterattacks|counterattacking|counter attack|on the break|on a counter',
    'A fast attack after winning possession that targets space before the opposition can recover.',
    'Compare the number of runners with the defenders still between the ball and goal.',
    [[52,2,35,19]], [[31,26],[46,13],[41,46]], [[25,35],[21,18],[60,22],[62,35]], [[46,13,75,9],[41,46,71,45]], [[31,26,75,9]]);
  term('Outlet', 'outlets|exit pass|release pass|first pass out',
    'A teammate or passing route that lets a team escape pressure, particularly after it wins the ball near its own goal.',
    'As the defense drops, spot the forward who stays available for a pass out.',
    [[47,2,25,18]], [[14,14],[17,35],[25,25],[56,9]], [[19,19],[24,34],[32,24],[61,14]], [], [[14,14,56,9]]);
  term('Recovery run', 'recovery runs|tracking back',
    'A sprint back toward the defensive end after an opponent breaks forward. It can restore numbers or block a direct route to goal.',
    'See which player sprints inside to protect the goal before moving out toward the ball.',
    [[59,13,20,25]], [[48,12],[56,44]], [[32,31],[72,35]], [[32,31,68,23],[48,12,75,12]]);
  term('Regain', 'regains|high regain|winning possession',
    'The moment a team wins back control of the ball. The first pass can start a break or buy time to reorganize.',
    'Look for the first teammate who offers a safe pass away from pressure.',
    [[48,13,19,17]], [[56,21],[39,40],[62,9]], [[51,19],[64,24]], [], [[56,21,39,40]]);

  // All SVG coordinates below come from the diagrams above, never from user text.
  function diagram(entry) {
    const {zone, yellow, red, runs, passes} = entry;
    const route = ([x,y,x2,y2], pass) =>
      '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" '+
      (pass ? 'stroke-dasharray="1.8 1.8" marker-end="url(#chalk-pass)"' : 'marker-end="url(#chalk-run)"')+'/>';
    const players = (team, color) => team.map(([x,y]) =>
      '<circle cx="'+x+'" cy="'+y+'" r="2.35" fill="'+color+'" stroke="#0b1929" stroke-width=".55"/>').join('');
    const shade = typeof zone === 'string' ? '<path d="'+zone+'"/>' : zone.map(([x,y,w,h]) =>
      '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1"/>').join('');
    return '<svg class="termBoard" viewBox="-3 -2 106 64" aria-hidden="true">'+
      '<defs>'+['run','pass'].map((id,i)=>
        '<marker id="chalk-'+id+'" viewBox="0 0 6 6" refX="'+(i?8.5:5.5)+'" refY="3" markerWidth="5" markerHeight="5" orient="auto" overflow="visible"><path fill="white" d="M0 0L6 3L0 6L1.5 3Z"/></marker>').join('')+
      '</defs><g fill="none" stroke="#a4d8c3" stroke-width=".4" opacity=".75">'+
      '<rect width="100" height="60"/><path d="M50 0V60M0 10H16V50H0M0 21H5V39H0M100 10H84V50H100M100 21H95V39H100M0 26H-2V34H0M100 26H102V34H100"/>'+
      '<circle cx="50" cy="30" r="9"/></g>'+
      '<g stroke="#aef2ff" stroke-width=".48" stroke-dasharray="1.6 1.3" fill="#72e2ff" fill-opacity=".23">'+shade+'</g>'+
      '<g stroke="white" stroke-width=".87">'+runs.map(line=>route(line,false)).join('')+passes.map(line=>route(line,true)).join('')+'</g>'+
      players(yellow,'#ffda3d')+players(red,'#ff696d')+'</svg>';
  }
  const aliases = new Map();
  for (const entry of entries) for (const word of entry.words) aliases.set(word.toLowerCase(), entry);
  const pattern = new RegExp('\\b('+Array.from(aliases.keys()).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
  const lookup = value => value.trim().toLowerCase().replace(/[- ]/g,'');
  const sorted = entries.slice().sort((a,b)=>a.name.localeCompare(b.name));
  const element = (tag, text, cls) => {
    const el=document.createElement(tag);
    if (cls) el.className=cls;
    if (text) el.textContent=text;
    return el;
  };

  let glossaryDialog, heading, main, query, list, selected;
  function setup() {
    if (glossaryDialog) return;
    const dialog=glossaryDialog=element('dialog');
    dialog.id='tacticalGlossary';
    dialog.setAttribute('aria-labelledby','termTitle');
    const bar=element('div',null,'termHeader');
    heading=element('h2');
    heading.id='termTitle';
    heading.tabIndex=-1;
    const close=element('button','×','termClose');
    close.setAttribute('aria-label','Close glossary');
    close.onclick=()=>dialog.close();
    bar.append(heading,close);
    main=element('div',null,'termContent');
    dialog.append(bar,main);
    dialog.addEventListener('click',e=>{
      if (e.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
    });
    document.body.append(dialog);
  }

  function show(title) {
    heading.textContent=title;
    if (!glossaryDialog.open) glossaryDialog.showModal();
    main.scrollTop=0;
    heading.focus({preventScroll:true});
  }
  function glossary() {
    setup();
    selected=null;
    query=element('input');
    query.type='search';
    query.placeholder='Find a term, like half-space';
    query.setAttribute('aria-label','Find a tactical term');
    list=element('div',null,'termList');
    const count=element('small',null,'termCount');
    count.setAttribute('role','status');
    function populate(){
      const q=lookup(query.value);
      const matches=sorted.filter(entry=>entry.words.some(word=>lookup(word).includes(q)));
      count.textContent=matches.length?matches.length+(matches.length===1?' term':' terms'):'No matches. Try a shorter word.';
      list.replaceChildren();
      for (const entry of matches) {
        const row=element('button',entry.name);
        row.onclick=()=>{selected=row;define(entry)};
        list.append(row);
      }
    }
    query.oninput=populate;
    populate();
    main.replaceChildren(query,count,list);
    show('Tactics glossary');
  }
  function define(entry) {
    setup();
    const back=element('button',selected?'Back to results':'Browse all terms','termBack');
    const previous=selected && Array.from(main.children);
    const offset=main.scrollTop;
    back.onclick=()=>{
      if (!previous) return glossary();
      main.replaceChildren(...previous);
      show('Tactics glossary');
      main.scrollTop=offset;
      selected.focus({preventScroll:true});
    };
    const art=element('div',null,'termDiagram');
    art.innerHTML=diagram(entry);
    const legend=element('div',null,'termLegend');
    legend.append(element('span','Yellow attacks →','chalkAttack'));
    if (entry.runs.length) legend.append(element('span','Run','chalkRun'));
    if (entry.passes.length) legend.append(element('span','Pass','chalkPass'));
    main.replaceChildren(element('p',entry.meaning,'termMeaning'),art,legend,
      element('h3','Watch for this'),element('p',entry.cue));
    if (entry.reading) {
      const source=element('a','Read more at Coaches’ Voice ↗');
      source.href='https://learning.coachesvoice.com/cv/'+entry.reading+'/';
      source.target='_blank';
      source.rel='noopener noreferrer';
      main.append(source);
    }
    main.append(back);
    show(entry.name);
  }

  // Keep the original text and surrounding formatting. Only the first occurrence
  // of a concept in each passage becomes a button.
  function link(root) {
    if (!root) return;
    const seen=new Set(Array.from(root.querySelectorAll('.tacticalTerm'),b=>b.dataset.term));
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while (walker.nextNode()) {
      const node=walker.currentNode;
      if (!node.parentElement.closest('a,button,label,input,textarea,select,script,style,[data-no-terms],#tacticalGlossary')) nodes.push(node);
    }
    for (const node of nodes) {
      const value=node.data;
      const fragment=document.createDocumentFragment();
      let offset=0;
      for (const match of value.matchAll(pattern)) {
        const entry=aliases.get(match[0].toLowerCase());
        if (!entry||seen.has(entry.name)) continue;
        seen.add(entry.name);
        const btn=element('button',match[0],'tacticalTerm');
        btn.type='button';
        btn.dataset.term=entry.name;
        btn.setAttribute('aria-haspopup','dialog');
        btn.title='Explain '+entry.name.toLowerCase();
        btn.onclick=()=>{selected=null;define(entry)};
        fragment.append(value.slice(offset,match.index),btn);
        offset=match.index+match[0].length;
      }
      if (offset) {
        fragment.append(value.slice(offset));
        node.replaceWith(fragment);
      }
    }
  }

  // Use the selected branch's actual frames and shirts, including mirrored reads.
  // A bare number can refer to either team. Only infer a shirt from explicit
  // colors, the ball carrier or the recorded receiving player.
  const focusCache=new WeakMap();
  function focus(clip,alternate) {
    if (!focusCache.has(clip)) focusCache.set(clip,[]);
    const cache=focusCache.get(clip), branch=Number(alternate);
    if (cache[branch]) return cache[branch];
    const steps=alternate?clip.alternate:clip.finish;
    const [x,y]=clip.answer;
    const moment=alternate ? (clip.firstReception?0:steps.length-1) :
      steps.findIndex(step=>step.move[step.ball]?.[0]===x && step.move[step.ball]?.[1]===y);
    const receiver=steps[moment]?.ball || steps.at(-1).ball;
    const carrier=clip.build.at(-1).ball;
    const focusText=alternate ? clip.adjustment+' '+clip.trade : clip.why+' '+clip.focus;
    const players=new Set();
    for (const [,color,num] of focusText.matchAll(/\b(red|yellow)\s+#(\d+)\b/gi)) {
      const id=(color.toLowerCase()==='yellow'?'H':'A')+num;
      if (clip.start[id] && id!==receiver) players.add(id);
    }
    if (!players.size && receiver!==carrier) players.add(carrier);
    const shirts=[...players].slice(0,2).concat(receiver);
    return cache[branch]={shirts,moment,steps};
  }

  function key(node,clip,alternate) {
    const {shirts}=focus(clip,alternate);
    node.classList.add('chalkKey');
    node.replaceChildren(element('span','Watch'));
    for (const id of shirts) {
      const badge=element('b',id.slice(1),id[0]==='H'?'chalkYellow':'chalkRed');
      badge.prepend(element('span',id[0]==='H'?'Yellow number ':'Red number ','sr-only'));
      node.append(badge);
    }
    node.append(element('span','Run','chalkRun'), element('span','Ball','chalkPass'));
  }

  function paint({c,X,Y,r,frames,time,layout,current,lesson}) {
    const {shirts,moment,steps}=focus(lesson.clip,lesson.alternate);
    const start=frames.length-steps.length;
    const arrival=moment<0?frames.length-1:start+moment;
    // Let the approach play through, then retain the decisive action even if
    // the last frame of the replay shows a subsequent pass.
    const end=Math.min(arrival,Math.max(1,Math.ceil(time)));
    const moving=time<=end;
    const to=moving ? current : layout(frames[end]);
    const from=layout(frames[end-1]);
    const size=Math.max(1.6,r*.19);

    function arrow(a,b,color,dashed=false) {
      const x=X(a[0]),y=Y(a[1]),dx=X(b[0])-x,dy=Y(b[1])-y;
      const distance=Math.hypot(dx,dy);
      const length=distance-r-2;
      if (length<r*.85) return;
      c.save();
      c.translate(x,y);
      c.rotate(Math.atan2(dy,dx));
      c.strokeStyle=color;c.lineWidth=size;c.fillStyle=color;
      if (dashed) c.setLineDash([size*2.5,size*2]);
      c.beginPath();c.moveTo(0,0);c.lineTo(length,0);c.stroke();
      c.beginPath();c.moveTo(length+1,0);c.lineTo(length-size*3,-size*2);
      c.lineTo(length-size*3,size*2);c.closePath();c.fill();
      c.restore();
    }
    c.save();
    c.shadowColor='#071d25cc';c.shadowBlur=2;c.lineCap='round';
    // Include the initial defensive reaction when reviewing the second plan.
    const origin=lesson.alternate?layout(frames[0]):from;
    for (const id of shirts) {
      arrow(origin[id],to[id],id[0]==='H'?'#ffe570':'#ffaea4');
    }
    // If a first touch becomes a carry, keep the pass to that first touch.
    let pass=end;
    while (pass>start && frames[pass-1].ball===frames[pass].ball) pass--;
    const source=frames[pass-1], target=frames[pass];
    if (source.ball!==target.ball) {
      arrow(layout(source)[source.ball],layout(target)[target.ball],'#fff',true);
    }
    for (const id of shirts) {
      const [x,y]=current[id];
      c.beginPath();
      c.arc(X(x),Y(y),r+4,0,2*Math.PI);
      c.fillStyle=id[0]==='H'?'#ffe5743d':'#ff9b923d';
      c.fill();
      c.strokeStyle=id[0]==='H'?'#ffea92':'#ffc5ba';c.lineWidth=size;c.stroke();
    }
    c.restore();
  }
  return {link,glossary,key,paint};
})();
