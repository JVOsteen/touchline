// Film Room course. Preserve indices 0-11 for existing progress.
// Coach paths have stable local numbers for links even when studying all three.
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
    }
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

  const clips=foundations.map((clip,index)=>({
    ...clip,index,level:0,coach:null,number:index+1,secondQuestion:questions[index],
    // The original pressure bait clip grades the first reception before a carry.
    firstReception:index===9
  }));
  for(let lesson=0;lesson<32;lesson++){
    for(const coach of coaches){
      const item=window[coach.key][lesson];
      if(!item)throw new Error('Missing scenario for '+coach.name+' '+(lesson+1));
      clips.push({...item,coach,number:lesson+1,index:clips.length,level:1+Math.floor(lesson/8)});
    }
  }
  function path(key){
    return key==='all'?clips:clips.filter(c=>c.coach?.key===key);
  }
  const coachByKey=key=>coaches.find(c=>c.key===key);
  return {coaches,levels,clips,path,coachByKey};
})();
