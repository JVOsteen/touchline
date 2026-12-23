// Anonymous, original match sequences. Field coordinates are in a 100 x 68 grid.
// Each beat names the receiving shirt, then any runs that arrive with the ball.
// All other shirts continue between their previous and next assignments.
window.AnalysisMode = (() => {
  const shirts = (team, coords) => Object.fromEntries(coords.split(' ').map((p,i) => [team+(i+1),p.split(',').map(Number)]));
  const yellows = '5,34 23,7 17,23 17,45 23,61 31,34 49,6 40,47 56,32 41,20 49,62';
  const reds = '93,34 69,12 71,27 71,40 69,56 57,41 55,57 57,26 41,40 42,28 55,12';
  const homeHigh = '15,34 59,6 39,27 39,45 56,62 51,36 75,8 65,44 77,34 66,22 73,60';
  const awayDeep = '96,34 82,13 84,27 84,40 82,54 71,42 70,55 71,27 55,38 55,27 70,13';
  const ids = text => text.split(' ');
  const group = (at, prompt, targets, formation, why) => ({type:'line',at,prompt,targets:ids(targets),formation,why});
  const shirt = (at, prompt, target, why) => ({type:'shirt',at,prompt,targets:[target],why});
  const fix = (at, prompt, target, from, to, why) => ({type:'fix',at,prompt,targets:[target],from,to,why});
  const zone = (at, prompt, to, targets, why) => ({type:'zone',at,prompt,to,targets:ids(targets),why});
  const predict = (at, prompt, to, targets, why, other, reason) => ({type:'forecast',at,prompt,to,targets:ids(targets),why,other,reason});
  const games = [
    {
      title:'The touchline trap', start:'18:11', score:[0,0], home:yellows, away:reds,
      beats:[
        'H5 A7:39,53 A9:33,44 A10:32,30 A11:43,17 A8:42,30',
        'H4 H5:25,60 A9:27,41','H1 H3:16,22 A10:27,31',
        'H3 A11:39,17 A10:26,24 H2:26,6',
        'H2 A11:31,10 A10:23,19 A8:35,24 H6:31,30',
        'H3 A11:29,13 H3:14,21','H1 A10:21,23',
        'H4 A9:28,44 H4:15,47','H5 A7:33,51 A9:29,48',
        'H8 H8:35,51 A6:42,46','H4 H4:22,44 A9:32,43',
        'H3 H3:23,21 A11:44,16 A8:43,28 A10:31,27 A6:44,42 A7:45,55',
        'H3 H3:26,19 A10:32,22 A11:42,15 H2:35,6 H6:38,29',
        'H2 A11:37,10 A10:30,16 A8:39,21 H7:53,5 A2:58,9',
        'H2 H2:34,8 A11:38,9 A8:38,19 A10:28,15 H6:37,30',
        'A8 A8:36,23 H6:37,29 A10:27,21','A10 A10:27,25 A9:27,36','A9 A9:24,34'
      ],
      tasks:[
        group(11,'Which reds form the midfield line before the second press?','A11 A8 A6 A7',[4,4,2],'Red defend in a 4-4-2. Two forwards sit ahead of a line of four. On the next pass, one of those four will break out toward the ball.'),
        shirt(13,'Which red midfielder jumps as the pass travels to yellow #2?','A11','Red #11 waits for the pass to the fullback, then closes from inside. Red #10 cuts off the pass back. The sideline does the work of another defender.'),
        predict(14,'Where can red intercept the pass infield toward yellow #6?',[36,23],'A8 H6','Red #8 moves into the lane before #6 receives. The wide press only works because the inside pass is covered.',[37,29],'Meeting #6 at the ball is possible, but pressing earlier denies the turn.')
      ],
      live:'Watch three passes to the same fullback. Does the winger sprint as the ball travels, and who takes away the return pass?'
    },
    {
      title:'Overload to isolate',start:'31:07',score:[0,0],home:homeHigh,away:awayDeep,
      beats:[
        'H5 A7:65,55','H4 A9:52,44','H6 H6:50,32',
        'H3 H3:44,24 H2:55,6','H2 A11:64,12 H7:72,6',
        'H10 H10:62,17 A8:69,21','H7 H7:73,10 A2:79,12',
        'H2 H2:65,7 A11:67,13 A6:71,32 A7:70,45 A5:81,46',
        'H6 H6:56,23 H8:68,31','H3 H3:49,19 A10:57,25',
        'H2 H2:64,5 H7:76,7 H10:68,18 H8:60,14 A11:69,9 A8:72,20 A2:80,10 A3:83,24',
        'H8 A6:71,30 A7:71,40 A5:81,42 H11:77,45 H5:65,62',
        'H10 H10:66,19 A8:70,18 A11:66,11',
        'H2 H2:59,7 A7:70,38 A5:80,41 H11:75,42 H5:69,63',
        'H6 H6:54,30 A10:57,21 A9:53,40',
        'H5 H5:73,61 A7:71,47 A5:80,50 H11:79,40',
        'H5 H5:81,60 A5:82,54','H11 H11:81,43'
      ],
      tasks:[
        zone(10,'Where have four yellows gathered against three reds?',[68,11],'H2 H7 H8 H10 A2 A8 A11','Both midfielders join the winger and fullback. Red have just a fullback, winger and one central midfielder on that flank. Watch the other side.'),
        shirt(13,'Which yellow holds width on the opposite flank while #11 comes inside?','H5','Yellow #5 stays outside the entire block. The move by #11 keeps the far defender occupied, so the fullback has to choose whom to leave.'),
        predict(14,'Where could yellow #6 send the next pass to exploit the shift?',[73,61],'H5 A7','Yellow #6 switches early to #5. Red have to cover the width of the pitch while the ball travels. The crowd on the first side created this gap.',[75,42],'Finding #11 attacks the inside channel, but #5 has more room to receive facing forward.')
      ],
      live:'When one wing becomes crowded, look away from the ball. Who is waiting on the opposite line, and what stops the far defender moving out?'
    },
    {
      title:'The missing screen',start:'62:34',score:[1,0],home:homeHigh,away:awayDeep,
      beats:[
        'H3 H3:44,26 H6:54,34 A9:53,43 A10:58,20',
        'H4 H4:45,46','H5 H5:64,60 A7:68,52',
        'H8 H8:61,44 A6:69,39','H6 H6:52,34',
        'H2 H2:65,6 A11:70,12','H7 H7:76,8 A2:81,11',
        'H10 H10:67,23 A8:72,26','H6 H6:56,28',
        'H4 A9:51,40','H5 H5:68,63 A7:71,54 H11:78,58',
        'H8 H8:65,48 H6:56,35 H3:45,24 H4:46,45 A9:51,35 A10:58,24',
        'H11 H11:78,55 H6:64,41 A5:83,54 H5:73,64',
        'H8 H8:69,47 H6:71,39 A6:74,43 A9:50,34 A10:56,22',
        'A6 A6:69,41 H6:74,38 H8:68,48 H3:45,23 H4:45,45',
        'A9 A9:51,35 H3:44,28 A10:49,22',
        'A10 A10:43,19 H3:41,26','A10 A10:34,17 H4:36,38'
      ],
      tasks:[
        shirt(13,'Which yellow has just left the space in front of the two center backs?','H6','Yellow #6 runs beyond the ball while both fullbacks are already high. Few players remain to defend an immediate turnover, an unnecessary gamble with a one-goal lead.'),
        fix(13,'Move yellow #6 back to screen red #9 while still offering a pass to #8.','H6',null,[57,37],'Between the ball and #9, #6 can delay the break and give the two center backs time to narrow. Here is how that cover would look.'),
        predict(14,'In the original play red win it. Where can they connect the first forward pass?',[51,35],'A9 H3 H4','Red #9 receives centrally and can set the runner outside. The missing screen lets one pass expose both center backs.',[56,22],'The diagonal to #10 is also open. It bypasses more players, but takes longer to reach its target.')
      ],
      live:'Before a cross, count the players still behind the attack. If the cross is cleared, who can slow down the first forward pass?'
    },
    {
      title:'A wingback with cover',start:'76:13',score:[2,1],
      home:'5,34 27,10 20,21 18,34 19,47 37,34 43,40 36,48 49,31 35,21 26,58',
      away:'90,34 44,5 65,22 65,47 47,62 52,34 30,53 43,24 27,32 44,46 30,14',
      beats:[
        'A5 H11:31,56','A10 H8:37,45','A6 H7:45,40',
        'A3 H9:51,28','A2 A2:39,6 H2:33,10 H3:24,18',
        'A8 A8:41,21 H10:35,23','A3 H2:25,11',
        'A4 H9:49,38','A5 H11:31,57 A5:39,61 H5:23,48',
        'A10 H8:38,48','A4 A4:60,46',
        'A3 A3:61,23 H2:22,10 H3:21,21 H4:20,34 H5:21,46 H11:22,57 H7:48,41 H9:46,29',
        'A8 A8:43,21 H10:36,23 A11:29,15',
        'A2 A2:38,5 H2:32,9 H3:25,17 H4:21,29 H5:20,41 H11:23,51 A11:29,21',
        'A2 A2:34,5 H2:31,8 H3:25,15 A11:30,21 A8:42,17',
        'H3 H3:27,15 H2:33,9 A11:30,19',
        'H10 H10:36,22 H9:48,29','H9 H9:52,30'
      ],
      tasks:[
        group(11,'Select every yellow in the deepest defensive line. Leave the goalkeeper out.','H2 H3 H4 H5 H11',[5,3,2],'Yellow defend in a 5-3-2. The wingbacks return level with three center backs to make a five. Look at the nearest two defenders when red switch play.'),
        fix(13,'Yellow #3 has been moved. Restore his cover behind the teammate confronting red #2.','H3',[18,31],[25,17],'Once #2 goes wide, #3 shifts behind him. He is close enough to defend the channel if the first defender is beaten.'),
        predict(14,'Where could yellow cut out an attempted pass to red #11?',[27,15],'H2 H3 A11','Yellow #3 arrives first. The wingback can be aggressive because a teammate has closed the channel behind him.',[30,21],'Staying tight to the receiver can work, though stepping in earlier gives yellow a cleaner route out.')
      ],
      live:'Count the last line before each switch of play. When a wingback presses, does a center back slide across before the pass arrives?'
    },
    {
      title:'A striker pulls the line apart',start:'42:02',score:[0,1],home:homeHigh,away:awayDeep,
      beats:[
        'H3 H9:79,33','H2 A11:69,13','H10 H10:63,21',
        'H9 H9:72,32 A3:77,29 H7:78,10','H6 H6:57,34 A3:82,27',
        'H8 H8:62,46 A6:68,43','H5 H5:61,61 H11:74,59',
        'H4 H4:48,45 H9:79,37 A4:84,39 A6:71,46',
        'H3 H3:47,25','H6 H6:54,33',
        'H4 H4:48,48 H5:65,61 A7:71,54',
        'H5 H9:80,36 A4:84,40 H11:76,57',
        'H8 H8:65,49 A6:68,43 H9:74,36 A4:80,40 H11:77,56',
        'H9 H9:67,36 A4:72,37 A3:84,27 A5:81,55 H11:79,49',
        'H8 H8:67,52 H11:82,46 A3:84,28 A5:81,55 A4:71,38 H9:66,35',
        'H11 H11:89,41 A4:80,39 A5:85,49 A3:86,32',
        'H11 H11:91,39 H7:85,23 H9:78,34','H7 H7:87,29'
      ],
      tasks:[
        shirt(13,'Which red has broken the back line to follow yellow #9 into midfield?','A4','The striker checks short. Red #4 follows across the line of midfielders rather than handing him over. A forward run can now attack the gap.'),
        fix(13,'Restore red #4 to the back line to shut the channel without following #9.','A4',null,[83,41],'Holding the line protects the run behind. The price is that a midfielder must now close #9 before he can turn.'),
        predict(14,'In the original play, where can yellow lead the next runner beyond the line?',[89,41],'H11 A4 A5','Yellow #11 starts level with the line, then runs diagonally into the space left by #4. The striker never needed to turn.',[82,46],'A pass straight to #11 is on, but leading the run takes the winger past the recovering fullback.')
      ],
      live:'When a striker drops short, watch the center back and the far runner. Does the runner start as the defender follows the striker?'
    },
    {
      title:'The keeper as a spare player',start:'08:14',score:[0,0],
      home:'8,34 42,14 37,28 36,42 42,54 52,34 69,51 55,46 72,32 56,22 69,16',
      away:'95,34 70,5 85,20 85,49 69,63 72,34 53,59 63,22 48,32 61,45 52,8',
      beats:[
        'A4 H7:76,49 A4:85,50 H9:73,36','A1 H9:79,36 H11:75,19',
        'A3 H11:79,19 A3:85,21','A2 H10:64,16 A2:71,8',
        'A3 H11:80,17','A1 H9:83,32 H7:76,47',
        'A4 H7:77,45 A5:67,61 H8:60,45 H9:75,35',
        'A6 A6:73,36 H9:72,31 H6:61,35','A3 H11:76,19',
        'A2 H10:67,16 H11:76,13','A8 A8:71,24 H9:76,31',
        'A3 A3:88,22 A4:84,48 H11:80,19 H9:78,32 H7:78,46 H10:64,20 H8:62,43',
        'A1 A1:94,32 H9:84,32 H11:84,21 H7:80,44 A5:69,61',
        'A1 A1:93,34 H9:88,33 A6:73,31 H7:79,45 H8:64,42 H5:47,51',
        'A5 A5:68,60 H7:73,53 H5:53,55 A7:50,64',
        'A10 A10:60,50 H8:64,46','A7 A7:47,62 H5:49,56'
      ],
      tasks:[
        group(11,'Select the yellow front line. Who is pressing ahead of the midfield?','H7 H9 H11',[4,3,3],'Yellow press in a 4-3-3. Three forwards split their attention between the keeper, the two center backs and the pivot. Watch the far fullback as the central forward closes.'),
        shirt(12,'Which yellow leaves the direct route into red #6 to chase the goalkeeper?','H9','The return pass tempts #9 to sprint. The two wide forwards are occupied by center backs, leaving the fullbacks for midfielders to chase.'),
        predict(13,'Where can the keeper bypass all three forwards with one pass?',[68,60],'A5 H7 H8','The far fullback is outside the winger and beyond the first press. Red can play up the line before the next defender arrives.',[73,31],'The pivot is another way through if he receives on the turn. He has less time than the fullback.')
      ],
      live:'When the ball returns to a keeper, see which player presses and who becomes free. Does the next pass go through the press or around it?'
    },
    {
      title:'When to stop chasing',start:'70:10',score:[1,1],home:homeHigh,away:awayDeep,
      beats:[
        'H4 H4:44,45 H6:53,34 A9:51,39','H6 H6:55,32','H10 H10:65,24 A8:71,23',
        'A8 A8:68,23 H7:71,15 H10:64,23 H6:58,29',
        'H6 H6:60,29 H10:65,26 H7:70,17',
        'H2 H2:59,6','H7 H7:75,7 A2:79,12',
        'H10 H10:66,22 H6:62,28','H3 H3:51,23 H6:57,32',
        'H4 H4:50,42 A9:55,33 H5:67,60','H5 H5:69,61 H6:57,34',
        'H11 H11:77,56 A5:81,55 A7:70,51 H8:69,43',
        'A7 A7:72,52 H11:76,55 H5:70,59 H8:72,44 H6:55,32 A9:53,29',
        'A6 A6:61,41 H8:67,44 H5:66,55 H4:49,44 H6:55,32',
        'A6 A6:59,39 A9:50,31 H8:64,43 H6:54,32 H4:47,42 H3:46,24 A11:50,8',
        'A11 A11:46,7 H2:50,16 H3:41,22 H4:43,39',
        'A11 A11:37,9 A9:42,31 H3:38,23','A9 A9:37,27 H3:34,24'
      ],
      tasks:[
        shirt(4,'Which yellow covers behind the two teammates converging on red #8 and regains the ball?','H6','Yellow #6 is close enough to intercept the pass out. The first pair slow red down while a teammate protects the exit.'),
        fix(13,'Yellow #6 is too close to the chase in this reconstruction. Move him to block the route from red #6 to #9.','H6',[64,36],[55,34],'This time the first pass has beaten the press. Dropping inside the ball protects the center and gives the defenders a chance to recover.'),
        predict(14,'Which open space can red switch into before yellow recover?',[46,7],'A11 H2','Red #11 stays wide beyond the nearest pressure. The diagonal gives red room to run while yellow #2 is still recovering.',[50,8],'Going straight to the winger is sensible. A pass into the run makes the most of the opening.')
      ],
      live:'Compare two turnovers. Did a tight second line win the ball, or did one pass escape the press? Track the next movement of the holding midfielder.'
    },
    {
      title:'Leaving a route out',start:'87:19',score:[1,0],
      home:'4,34 17,11 15,26 15,42 17,56 28,41 31,11 28,27 42,29 43,40 31,57',
      away:'87,34 41,7 59,23 59,44 40,61 48,34 23,59 36,22 20,34 35,44 23,9',
      beats:[
        'A3 A3:57,23 A4:57,44 H9:46,29 H10:43,40',
        'A2 A2:38,7','A11 A11:24,7 H2:19,10 H7:30,12','A8 A8:33,22',
        'A6 A6:46,34 H8:29,27','A4 A4:53,44',
        'A5 A5:38,61 H11:32,56','A7 A7:23,58 H5:18,56',
        'A10 A10:36,45','A6 A6:46,34 A3:51,22',
        'A8 A8:33,20 A2:24,6 A11:22,17 H7:27,15 H2:17,9 H9:42,27 H10:47,40 A4:53,44',
        'A2 A2:16,5 A11:21,20 H2:13,11 H3:14,23 H7:24,10 A3:42,19 A6:36,28',
        'A2 A2:11,7 A3:36,18 A4:51,42 H9:43,25 H10:44,36 A8:29,17 A6:35,30',
        'H3 H3:14,26 H4:15,39 A9:19,32 A3:32,17 A4:50,39 H9:44,23 H10:43,38',
        'H3 H3:17,26 A6:30,31 H9:47,23 A4:52,37 H10:44,41',
        'H9 H9:53,22 A4:54,33 H10:50,42',
        'H9 H9:61,16 A4:61,30','H10 H10:60,38'
      ],
      tasks:[
        group(10,'Who stays high for yellow while the rest defend? Select all the outlets.','H9 H10',[4,4,2],'In this 4-4-2, two high forwards keep both red center backs occupied. If one of those defenders joins the attack, the other has a difficult choice.'),
        shirt(12,'Which red center back has stepped beyond both outlets, leaving his partner exposed?','A3','Red #3 has moved up to contest a clearance. It may sustain pressure, but one clean pass could leave the other center back against two forwards.'),
        predict(14,'Where can yellow play forward into the space that defender left?',[53,22],'H9 A3 A4','Yellow #9 starts onside, then moves beyond halfway into the open channel. A forward outlet lets yellow escape the next wave of pressure.',[44,41],'Playing into #10 is a viable outlet too. He can hold the ball up or release #9 as the center back approaches.')
      ],
      live:'When a team protects a lead, count how many forwards stay high. Do they help clear pressure and keep defenders away from the attack?'
    }
  ];

  const STEP = 2.4;
  const pad = n => String(n).padStart(2,'0');
  const clock = seconds => pad(Math.floor(seconds / 60))+':'+pad(Math.floor(seconds % 60));
  const code = i => 'analysis-'+pad(i+1);
  const distance = (p,q) => Math.hypot(p[0]-q[0],p[1]-q[1]);
  const clamp = (n,hi) => Math.max(0,Math.min(hi,n));
  const name = id => (id[0]==='H'?'Yellow ':'Red ')+'#'+id.slice(1);

  function build(game) {
    const starting={...shirts('H',game.home),...shirts('A',game.away)};
    const frames=game.beats.map(beat=>{
      const [ball,...runs]=beat.split(' ');
      const players={};
      for(const run of runs){
        const [id,xy]=run.split(':');
        players[id]=xy.split(',').map(Number);
      }
      return {ball,players};
    });
    // An unmarked reception holds the player's last scripted position.
    // Fill the intervals with support runs and small shifts of the block.
    Object.keys(starting).forEach((id,n)=>{
      let prev=0;
      frames[0].players[id]??=starting[id];
      for(let i=1;i<frames.length;i++){
        const frame=frames[i];
        if(!frame.players[id]&&frame.ball!==id&&i<frames.length-1)continue;
        const a=frames[prev].players[id], b=frame.players[id]??a;
        frame.players[id]=b;
        for(let j=prev+1;j<i;j++){
          const t=(j-prev)/(i-prev);
          const swing=Math.sin(t*Math.PI)*(id.slice(1)==='1'?.55:1.9);
          frames[j].players[id]=a.map((v,k)=>v+(b[k]-v)*t+swing*Math.sin(n*.77+j*.84+k*2));
        }
        prev=i;
      }
    });
    return frames;
  }

  const hint = {
    shirt:'Tap one shirt. Tap again to change your selection.',
    fix:'Drag the ringed shirt or tap its new position.',
    zone:'Tap the pitch to mark the middle of the group.',
    forecast:'Tap the pitch to predict the next reception.',
    line:'Tap each shirt to add or remove it.'
  };
  const action = {shirt:'Spot the player',fix:'Repair the shape',zone:'Find the overload',forecast:'Read the next pass',line:'Identify the unit'};
  function grade(task,pick,point) {
    if(task.type==='line'||task.type==='shirt'){
      const correct=task.targets.filter(id=>pick.has(id)).length;
      const errors=task.targets.length-correct+pick.size-correct;
      return errors===0?2:correct>0&&errors===1?1:0;
    }
    const gap=distance(task.to,point);
    const other=task.other&&distance(task.other,point);
    if(task.other && other < Math.min(gap,7.5))return 1;
    const limit=task.type==='zone'?10:task.type==='fix'?7:8;
    return gap<=limit?2:gap<limit+4?1:0;
  }
  function open(root,api) {
    const {icon}=TouchUI;
    root.innerHTML=`
    <div class="ma">
      <div class="ma-film">
        <div class="ma-broadcast">
          <select class="ma-choose" aria-label="Select a match"></select>
          <div class="ma-score" aria-label="Score"><b>YEL</b><strong></strong><b>RED</b></div>
          <time></time>
        </div>
        <div class="ma-surface">
          <canvas tabindex="0" aria-label="Match analysis pitch" aria-describedby="ma-instructions"></canvas>
          <div class="ma-telestrate" aria-hidden="true"></div>
        </div>
        <div class="ma-transport">
          <button class="ma-play" title="Play"></button>
          <button class="ma-rewind" aria-label="Replay from start" title="Replay from start">${icon('rewind')}</button>
          <input aria-label="Scrub match footage" type="range" min="0" step=".01" value="0">
          <span class="ma-time"></span>
          <button class="ma-speed" title="Change playback speed">1×</button>
        </div>
      </div>
      <div class="ma-card" aria-live="polite"></div>
    </div>`;
    const $=s=>root.querySelector('.ma '+s);
    const field=$('canvas'),camera=tacticalCamera(field),panel=$('.ma-card');
    const play=$('.ma-play'),slider=$('input'),chooser=$('select');
    const slot=requestAnimationFrame;
    let index,game,frames,offset,pos,lastFrame,playing,speed=1,raf,taskIndex,phase,reading,ceiling,total;
    let pick,point,results,report,cursor,keyboardIndex,dragging;
    const review=()=>phase==='review'||phase==='summary';
    const question=()=>phase==='question';
    const onMoment=()=>Math.abs(pos-reading.at)<.02&&!playing;
    const jump=()=>window.scrollTo({top:0,behavior:'instant'});
    function options(){
      chooser.replaceChildren();
      games.forEach((g,n)=>{
        const done=api.previous(code(n));
        chooser.add(new Option('Match '+pad(n+1)+(done?' ✓':''),n));
      });
      chooser.value=index;
    }
    function begin(n){
      index=n;game=games[n];frames=build(game);
      const [mins,secs]=game.start.split(':').map(Number);
      offset=mins*60+secs;
      total=0;results=[];report=null;taskIndex=0;reading=game.tasks[0];
      phase='watch';pick=new Set();point=cursor=dragging=null;
      ceiling=game.tasks.at(-1).at;
      $('.ma-score strong').textContent=game.score.join(' : ');
      field.classList.remove('ma-active');
      options();seek(0);jump();
    }
    function watchPanel(){
      const started=playing||pos>0;
      panel.innerHTML=`
        <div class="ma-label">Watch · ${Math.round(ceiling*STEP)} seconds <span>${index+1} / ${games.length}</span></div>
        <h2>Read the game</h2>
        <p>Yellow attack right. Red attack left. Follow one team away from the ball. What keeps happening?</p>
        <button class="primary ma-watch">${started?'Skip to the first read':icon('play')+' Watch the match'}</button>
        <div class="ma-note" id="ma-instructions">${started?'The first question opens when the clock stops. Watch for repeated movements before the final pass.':'Three decisions follow the clip. You can pause, replay or speed up at any time.'}</div>`;
      $('.ma-watch').onclick=()=>started?ask(0):run(true);
    }
    function seek(t,advance=false){
      pos=clamp(t,ceiling);run(advance);
      slider.max=ceiling;render();
    }
    function run(on){
      playing=on&&pos<ceiling;
      lastFrame=performance.now();
      play.title=playing?'Pause':pos>=ceiling?'Replay':'Play';
      play.setAttribute('aria-label',play.title);
      play.innerHTML=icon(playing?'pause':'play');
      if(phase==='watch')watchPanel();
    }
    function toggle(){
      if(pos>=ceiling)seek(review()?Math.max(0,reading.at-2):0,true);
      else run(!playing);
    }
    play.onclick=toggle;
    $('.ma-rewind').onclick=()=>seek(0,true);
    slider.oninput=()=>seek(+slider.value);
    $('.ma-speed').onclick=e=>{
      speed=speed===1?1.5:speed===1.5?2:speed===2?.5:1;
      e.currentTarget.textContent=speed+'×';
      e.currentTarget.setAttribute('aria-label','Playback speed '+speed+'×');
    };
    function tick(now){
      const paused=document.hidden||document.querySelector('dialog[open]');
      if(playing&&!paused){
        pos=Math.min(ceiling,pos+Math.min(120,Math.max(0,now-lastFrame))*speed/(1000*STEP));
        if(pos>=ceiling){
          run(false);
          if(phase==='watch')ask(0);
        }
        render();
      }else if(camera.dirty())render();
      lastFrame=now;
      raf=slot(tick);
    }
    function showFrame(base,id,dest){
      const frozen={...base,players:{...base.players,[id]:dest}};
      return [frozen,frozen];
    }
    function render(){
      const now=clock(offset+pos*STEP);
      if($('time').textContent!==now)$('time').textContent=now;
      slider.value=pos;
      slider.style.setProperty('--played',pos/ceiling*100+'%');
      $('.ma-time').textContent=clock(pos*STEP);
      const stop=onMoment(),task=reading;
      const pausedOnKey=!playing&&Math.abs(pos-ceiling)<.02;
      let sequence=frames,time=pos;
      let track=new Set(),pin=null,target=null,trail=false;
      if(question()){
        const available=!pick.size&&!point;
        $('.ma-check').disabled=stop&&available;
        $('.ma-check').textContent=!stop?'Return to the moment':available?'Select on the pitch':'Check my read';
        if(stop){
          track=pick;
          if(task.type==='fix'){
            track=new Set(task.targets);
            sequence=showFrame(frames[task.at],task.targets[0],point||task.from||frames[task.at].players[task.targets[0]]);
            time=0;
          }else pin=cursor||point;
        }
      }
      if(review()&&pos>=task.at-1.8){
        track=new Set(task.targets);trail=playing||task.type==='forecast';
        if(pausedOnKey){
          target=task.to;pin=point;
          if(task.type==='fix'){
            sequence=showFrame(frames[task.at],task.targets[0],task.to);time=0;
          }
        }
      }
      camera.draw(sequence,time,trail,pin,target,track,'');
      const overlay=$('.ma-telestrate');
      if(!review()||!pausedOnKey){if(overlay.childNodes.length)overlay.replaceChildren();return}
      if(overlay.childNodes.length)return;
      let line=[];
      // Reconstruct the rest of the shape around the line the player identified.
      if(task.type==='line'){
        const team=task.targets[0][0];
        const [backCount,,frontCount]=task.formation;
        const ranked=Object.entries(frames[task.at].players)
          .filter(([id])=>id[0]===team&&id!==team+'1')
          .sort(([,a],[,b])=>(a[0]-b[0])*(team==='H'?1:-1));
        const units=[ranked.slice(0,backCount),ranked.slice(backCount,-frontCount),ranked.slice(-frontCount)];
        const diagram=units.map(unit=>{
          const coords=unit.map(([,p])=>p).sort((a,b)=>a[1]-b[1]);
          const color=unit.some(([id])=>task.targets.includes(id))?'#daff91':'#dae5ffb3';
          return stroke(coords,color);
        });
        overlay.innerHTML=diagram.join('');
        return;
      }
      if(task.type==='fix')line=[task.from||frames[task.at].players[task.targets[0]],task.to];
      if(task.type==='forecast')line=[frames[task.at].players[frames[task.at].ball],task.to];
      if(line.length)overlay.innerHTML=stroke(line,'#daff91');
    }
    function stroke(line,color){
      const pts=line.map(([x,y])=>(4.3+.914*x)+','+(3.264+.904*y)).join(' ');
      return `<svg viewBox="0 0 100 68" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width=".55" stroke-dasharray="1.25 1"/></svg>`;
    }
    function resetOverlay(){$('.ma-telestrate').replaceChildren()}
    function ask(n){
      taskIndex=n;reading=game.tasks[n];phase='question';
      pick=new Set();cursor=point=dragging=null;keyboardIndex=-1;
      ceiling=reading.at;
      field.classList.add('ma-active');
      const {type,prompt}=reading;
      panel.innerHTML=`
        <div class="ma-label">Read ${n+1} of 3 <span>${total} / 6 points</span></div>
        <h2>${action[type]}</h2>
        <p class="ma-prompt">${prompt}</p>
        <div class="ma-entry" id="ma-instructions"></div>
        <button class="ma-check primary"></button>
        <div class="ma-mini"><button class="ma-clue">${icon('replay')} Replay lead-up</button><button class="ma-clear">Clear</button></div>`;
      $('.ma-clue').onclick=()=>seek(Math.max(0,reading.at-2),true);
      $('.ma-clear').onclick=()=>ask(n);
      $('.ma-check').onclick=()=>onMoment()?submit():seek(reading.at);
      if(type==='shirt'||type==='line')field.setAttribute('aria-label','Select shirts. Use arrow keys to cycle players and Space to choose.');
      else field.setAttribute('aria-label','Select position. Use arrow keys to adjust.');
      pickLabel();seek(ceiling);jump();
    }
    function pickLabel(){
      $('.ma-entry').textContent=pick.size?[...pick].map(name).join(' · '):point?(reading.type==='fix'?'Shirt moved. ':'Position marked. ')+'Tap to adjust.':hint[reading.type];
    }
    function select(id){
      if(!id)return;
      if(pick.has(id))pick.delete(id);
      else {if(reading.type==='shirt')pick.clear();pick.add(id)}
      cursor=null;pickLabel();render();
    }
    function place(p){
      point=[Math.max(2,clamp(p[0],98)),Math.max(2,clamp(p[1],66))];
      pickLabel();render();
    }
    field.onpointerdown=e=>{
      if(!question()){toggle();return}
      if(!onMoment()){seek(reading.at);return}
      if(!e.isPrimary)return;
      const p=camera.point(e);
      if(['shirt','line'].includes(reading.type))select(camera.nearest(p));
      else {dragging=e.pointerId;field.setPointerCapture(e.pointerId);place(p)}
    };
    field.onpointermove=e=>{if(question()&&e.pointerId===dragging)place(camera.point(e))};
    field.onpointerup=field.onpointercancel=field.onlostpointercapture=()=>{dragging=null};
    field.onkeydown=e=>{
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Enter'].includes(e.key))return;
      e.preventDefault();
      if(!question()){toggle();return}
      if(!onMoment()){seek(reading.at);return}
      if(e.key==='Enter'){$('.ma-check').click();return}
      const x=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'),y=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp');
      if(['line','shirt'].includes(reading.type)){
        const keys=Object.keys(frames[reading.at].players);
        if(e.key===' '){select(keys[keyboardIndex]);return}
        keyboardIndex=(keyboardIndex+x+y+keys.length)%keys.length;
        cursor=frames[reading.at].players[keys[keyboardIndex]];
        $('.ma-entry').textContent=name(keys[keyboardIndex])+' · Space to select, Enter to check';
        render();
      }else{
        const p=point||reading.from||(reading.type==='fix'?frames[reading.at].players[reading.targets[0]]:[50,34]);
        place([p[0]+x*(e.shiftKey?1:3),p[1]+y*(e.shiftKey?1:3)]);
      }
    };
    function submit(){
      const score=grade(reading,pick,point);
      total+=score;
      const alt=point&&reading.other&&distance(reading.other,point)<Math.min(distance(reading.to,point),7.5);
      const result=score===2?'Good read':alt?'Viable alternative':score?'Close':'Missed this one';
      results.push({point,pick,score,result,alt});
      TouchUI.chime(score===2?'correct':score?'close':'miss');
      if(taskIndex===2){
        report=api.complete({id:code(index),score:total,max:6,title:game.title});
        options();
      }
      reveal(taskIndex);
    }
    function reveal(i){
      phase='review';reading=game.tasks[i];
      const item=results[i];point=item.point;pick=item.pick;
      const forecast=reading.type==='forecast';
      field.classList.remove('ma-active');
      ceiling=reading.at+(forecast?1:0);
      const current=i===taskIndex;
      const desc=pick.size?(item.score===2?'You found '+reading.targets.map(name).join(', ')+'.':'You chose '+[...pick].map(name).join(', ')+'. Look for '+reading.targets.map(name).join(', ')+'.'):
        reading.type==='fix'?'Blue marks your position. Green shows the suggested cover.':'Blue marks your read. Green shows the example.';
      panel.innerHTML=`
        <div class="ma-label">Read ${i+1} of 3 <span>${action[reading.type]}</span></div>
        <h2 class="ma-earned-${item.score}">${item.result} · ${item.score}/2</h2>
        <p>${item.alt?reading.reason+' ':''}${reading.why}</p>
        <button class="ma-next primary">${!current?'Back to report':i===2?'View match report':'Next read'} ${icon('arrow')}</button>
        <button class="ma-clue">${icon('replay')} Replay the evidence</button>
        <div class="ma-note" id="ma-instructions">${desc}</div>`;
      $('.ma-clue').onclick=()=>seek(Math.max(0,reading.at-2),true);
      $('.ma-next').onclick=()=>current&&i<2?ask(i+1):summary();
      resetOverlay();seek(forecast&&!matchMedia('(prefers-reduced-motion: reduce)').matches?reading.at:ceiling,forecast);jump();
    }
    function summary(){
      phase='summary';
      resetOverlay();seek(ceiling);
      const next=games.map((_,i)=>(i+index+1)%games.length).find(i=>!api.previous(code(i)))??(index+1)%games.length;
      const finished=games.filter((g,i)=>api.previous(code(i))).length;
      panel.innerHTML=`
        <div class="ma-label">Match report <span>${total} / 6 points${report?.earned?' · +'+report.earned+' XP':''}</span></div>
        <h2>${game.title}</h2>
        <div class="ma-recaps">${game.tasks.map((t,i)=>`<button><span>${action[t.type]}</span><b class="ma-earned-${results[i].score}">${results[i].score}/2</b>${icon('chevron')}</button>`).join('')}</div>
        <div class="ma-label">Watch it live</div>
        <p id="ma-instructions">${game.live}</p>
        <button class="ma-next primary">Next match ${icon('arrow')}</button>
        <div class="ma-mini"><button class="ma-retry">${icon('replay')} Retry</button><button class="ma-manage">Manager mode ${icon('arrow')}</button></div>
        <small>${report?.rankUp?'Promoted to '+report.rankUp+' · ':''}${finished} of ${games.length} matches reviewed</small>`;
      $('.ma-next').onclick=()=>begin(next);
      $('.ma-retry').onclick=()=>begin(index);
      $('.ma-manage').onclick=()=>api.open('manager');
      panel.querySelectorAll('.ma-recaps button').forEach((b,i)=>b.onclick=()=>reveal(i));
      jump();
    }
    chooser.onchange=()=>begin(+chooser.value);
    const chosen=games.findIndex((_,i)=>code(i)===api.segment);
    const fresh=games.findIndex((_,i)=>!api.previous(code(i)));
    begin(chosen>=0?chosen:Math.max(0,fresh));
    raf=slot(tick);
    return ()=>{cancelAnimationFrame(raf);camera.dispose()};
  }
  return {open,games,build,grade};
})();
