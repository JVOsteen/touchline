// Film Room course. Preserve indices 0-107 for existing progress.
// Coach paths have stable local numbers for links when switching between coaches.
window.Course=(()=>{
  const coaches=[
    {
      key:'guardiola',short:'Guardiola',name:'Pep Guardiola',label:'Find the spare player',
      question:'Who can receive facing forward after the press commits?',
      cues:[
        ['Count the first line','When two forwards press, look for a third player joining the center backs. See which forward has to leave their original assignment.'],
        ['Check the far side','When a fullback moves inside, follow the winger on that side. Staying wide can keep a defender from helping in midfield.'],
        ['Test the explanation','If the opposition marks every short pass, look beyond the press. A long ball to an isolated forward can be the point of the short build-up.']
      ],
      assignment:'Over three restarts, count the first line of the press and the players building around the keeper. Who becomes free when the press changes?',
      source:'The Coaches’ Voice on Guardiola’s teams',url:'https://learning.coachesvoice.com/coach-watch-pep-guardiola-manchester-city-barcelona-bayern-munich/'
    },
    {
      key:'mourinho',short:'Mourinho',name:'José Mourinho',label:'Read the exit pass',
      question:'What is the defense giving up, and who is available when the ball changes hands?',
      cues:[
        ['Locate the invitation','Track the midfield line as the ball goes wide. If the center stays crowded while a fullback has time, the wide pass may be the one the defense wants.'],
        ['Find the outlet','Before a regain, check which forward has stayed high. Does the first pass go into their feet, or into the space a runner attacks beyond them?'],
        ['Check the opponent','A deep line alone tells you little. Watch for a recurring pressing trigger, the cover behind it and where the first two passes go after the regain.']
      ],
      assignment:'For the next three turnovers, name the opponent’s most advanced fullback. Which exit is available behind them, and who tries to reach it first?',
      source:'The Coaches’ Voice on Mourinho’s teams',url:'https://learning.coachesvoice.com/cv/jose-mourinho-roma/'
    },
    {
      key:'ferguson',short:'Ferguson',name:'Sir Alex Ferguson',label:'Spot the change of pace',
      question:'When the passer gets time to look up, which players accelerate?',
      cues:[
        ['Watch for a free passer','Look away from a midfielder with time on the ball. A run in behind or from the flank can start before the pass leaves their foot.'],
        ['Follow the wide pair','If the winger comes inside, does the fullback go beyond? If the winger holds the line, look for the fullback staying behind to protect the return pass.'],
        ['Compare two possessions','Watch how United change tempo or switch the player supplying width. An early cross, a recycle and a fast break solve different defensive problems.']
      ],
      assignment:'Pick one flank for five minutes. On each attack, record who supplies width, who enters the box and what happened just before the tempo changed.',
      source:'René Meulensteen on Ferguson’s principles',url:'https://learning.coachesvoice.com/cv/rene-meulensteen-alex-ferguson-tactics/'
    },
    {
      key:'klopp',short:'Klopp',name:'Jürgen Klopp',label:'Read the first reaction',
      question:'Who is already close enough to press when possession changes?',
      cues:[
        ['Look before the loss','Count how many teammates are a short pass away. If several are already close, the nearest can attack the ball while others block the next pass.'],
        ['Follow the second player','A lone sprint can be a recovery run. Watch whether a second and third player move at the same time to trap the receiver. Check whether the back line also steps up.'],
        ['Find the release','After a regain, look behind the opposing fullbacks. If a forward turns inside, who supplies the width? Liverpool used both overlapping fullbacks and midfielders moving outside.']
      ],
      assignment:'Follow three losses in the attacking half. For each one, identify the first presser, the teammate cutting off a pass and the defender protecting the space behind them.',
      source:'The Coaches’ Voice on Klopp’s Liverpool',url:'https://learning.coachesvoice.com/cv/jurgen-klopp-tactics-liverpool/'
    },
    {
      key:'ancelotti',short:'Ancelotti',name:'Carlo Ancelotti',label:'Follow the job that changes',
      question:'When a player leaves a position, who takes over that responsibility?',
      cues:[
        ['Compare the two flanks','Track which player stays wide on each side. At Madrid, the threat of a winger cutting inside could change whether the fullback went outside or came in to support.'],
        ['Count the lines again','Watch the team settle without the ball. A wide attacker dropping into midfield can make a front three into two. Follow the same shirt through the next attack.'],
        ['Check the response','If both central midfielders drop to help beat a high press, look beyond them. Which forward can now receive a direct pass? Look for the role change that makes the new route possible.']
      ],
      assignment:'Sketch the positions of the same three teammates at a goal kick, during a settled attack and after losing the ball. Note who provides width and who covers each time.',
      source:'The Coaches’ Voice on Ancelotti’s teams',url:'https://learning.coachesvoice.com/cv/carlo-ancelotti-real-madrid/'
    },
    {
      key:'simeone',short:'Simeone',name:'Diego Simeone',label:'Read the whole block',
      question:'Who steps out to meet a wide pass, and who protects the inside lane?',
      cues:[
        ['Measure the gaps','Watch the gap between midfield and defense, then the gap between teammates on the same line. A compact unit can move up the pitch together and still deny space inside.'],
        ['Watch the far side','As the ball travels wide, follow the midfielder on the opposite side. Moving inside helps close the center but increases the distance to a switch.'],
        ['Count the last line','Compare a wide midfielder leaving a four with a wingback leaving a five. Where does the next defender stand? Who stays high to contest the first pass out?']
      ],
      assignment:'Watch three passes from a center back to a fullback. For each one, identify the player who jumps, the player who closes the inside route and the outlet left high.',
      source:'The Coaches’ Voice on Simeone’s Atlético',url:'https://learning.coachesvoice.com/atletico-madrid-diego-simeone-la-liga-real-madrid/'
    }
  ];
  const chapters=[
    {name:'Read space',goal:'Find the gap a teammate creates',cue:'Follow a wide player, then look one lane inside. If a defender moves with the winger, who is free in the gap?'},
    {name:'Beat pressure',goal:'Get beyond the first line',cue:'Count the pressers and the players building up. Include the keeper. Find a passing angle that takes a presser out of the play.'},
    {name:'Defend together',goal:'Connect pressure, cover and balance',cue:'As the first defender steps out, find the player covering behind and the teammate moving in from the far side. Which lane stays open?'},
    {name:'Read turnovers',goal:'Choose when to break, delay or reset',cue:'Scan both teams just before a loose touch. Who can reach the ball first, and who can protect the route to goal if the press fails?'}
  ];
  const levels=[
    {name:'Foundations',goal:'Read the whole pitch'},
    {name:'First cues',goal:'Identify one decisive movement'},
    {name:'Combinations',goal:'Connect two or more movements'},
    {name:'Counterplans',goal:'Read the response to an adjustment'},
    {name:'Game management',goal:'Balance the score, time and risk'}
  ];
  const groups=[window.buildUp,window.withoutBall,window.finalThird];
  const phases=['Build-up','Out of possession','Final third'];
  const foundations=Array.from({length:4},(_,i)=>groups.map((group,k)=>({...group[i],phase:phases[k]}))).flat();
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

  // Save keys never depend on the order of a course or the selected path.
  const clips=foundations.map((clip,index)=>({
    ...clip,index,level:0,coach:null,secondQuestion:questions[index],firstReception:index===9
  }));
  function addCoaches(group){
    for(let lesson=0;lesson<32;lesson++){
      for(const coach of group){
        const item=window[coach.key][lesson];
        if(!item)throw new Error('Missing scenario for '+coach.name+' '+(lesson+1));
        clips.push({...item,coach,number:lesson+1,index:clips.length,level:1+Math.floor(lesson/8)});
      }
    }
  }
  addCoaches(coaches.slice(0,3));
  for(const clip of window.foundationsExtra)clips.push({...clip,index:clips.length,level:0,coach:null});
  addCoaches(coaches.slice(3));
  const course=[
    108,109,110,111,5,8,11,2,
    112,3,113,114,0,6,115,9,
    116,117,1,118,4,119,120,121,
    122,123,10,124,7,125,126,127
  ].map((index,i)=>Object.assign(clips[index],{number:i+1,chapter:Math.floor(i/8)}));
  const tracks=new Map([['foundations',course.slice()]]);
  for(const coach of coaches)tracks.set(coach.key,clips.filter(c=>c.coach===coach));
  for(let i=0;i<32;i++)for(const coach of coaches)course.push(tracks.get(coach.key)[i]);
  course.forEach((clip,i)=>clip.ordinal=i+1);
  tracks.set('all',course);
  const path=key=>tracks.get(key)||[];
  const coachByKey=key=>coaches.find(c=>c.key===key);
  return {coaches,chapters,levels,clips,path,coachByKey};
})();
