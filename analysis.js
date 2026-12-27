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
    },
    {
      title:'A fullback comes inside',start:'12:23',score:[0,0],home:yellows,away:reds,
      beats:[
        'H1 H2:24,6 H6:31,34 A9:36,43 A10:34,24',
        'H3 A10:26,22','H2 H2:28,7 A11:40,13 H7:54,6',
        'H3 H3:17,19 A11:36,10','H1 H2:26,13 H5:24,57 H6:33,42',
        'H4 H4:18,45 A9:29,44 H2:30,22',
        'H5 H5:26,57 A7:40,52 A6:46,41',
        'H6 H6:32,41 H3:20,16 H4:18,36 H5:24,54 H2:32,25',
        'H4 H4:21,34 A9:32,38 A10:30,26',
        'H3 H3:21,14 H4:21,34 H5:22,54 H2:36,26 H6:37,42 A11:47,15 A10:30,22',
        'H7 H7:50,5 A11:45,10 A2:61,10 H10:54,22',
        'H3 H3:27,12 A11:38,8 A10:33,18 H2:41,27 H6:41,41',
        'H4 H4:28,34 A9:35,39 A10:33,22 A8:52,24',
        'H2 H2:43,27 H10:55,21 A8:48,27 A11:43,11 A2:63,9',
        'H2 H2:44,26 A8:49,26 A10:37,22 H7:58,6 H10:56,19 H9:64,31',
        'H10 H10:60,19 A8:53,24 A3:67,26',
        'H7 H7:64,6 A2:66,12','H10 H10:68,20 A3:72,24'
      ],
      tasks:[
        group(9,'Yellow began with four defenders. Which shirts now form the deepest outfield line?','H3 H4 H5',[3,2,5],'The center backs fan out and #5 narrows. These three can move the ball around the two red forwards. Check where the missing defender went.'),
        shirt(12,'Who left the touchline to share the center with yellow #6?','H2','Fullback #2 has moved inside, creating a second passing target behind the press. Winger #7 keeps the sideline occupied so the red winger cannot just follow.'),
        predict(14,'Red #8 steps out. Where can yellow pass just beyond that midfielder and inside the fullback?',[60,19],'H10 A8 A2','Yellow #10 receives in the inside channel. The fullback coming in forced a midfielder forward, and the winger outside holds the defender wide.',[58,6],'Going wide keeps possession, but the winger still has the fullback to beat.')
      ],
      live:'Compare the fullback’s location at a restart and three passes later. Does the winger stay wide as the fullback forms a midfield pair?'
    },
    {
      title:'Reaching the third player',start:'36:14',score:[0,1],
      home:'8,34 41,6 27,22 27,47 42,60 38,35 59,9 48,48 65,32 51,21 63,58',
      away:'95,34 72,13 74,27 75,41 72,55 56,42 54,55 55,26 43,42 42,27 54,13',
      beats:[
        'H3 A10:37,25','H2 H2:38,7 A11:48,12','H3 H3:29,20',
        'H4 H4:29,47 A9:39,43','H5 H5:41,61 A7:50,56',
        'H8 H8:45,49 A6:52,46 H9:60,37 A4:68,41',
        'H4 H4:32,46','H6 H6:40,34 A9:41,42 A10:42,26',
        'H3 H3:34,19 H10:50,24 A8:52,29',
        'H2 H2:46,6 A11:51,11 H7:65,6 A2:71,11',
        'H3 H3:37,18 H10:55,19 A8:52,24 A10:45,22 H9:67,32',
        'H6 H6:44,35 H10:60,20 A8:52,28 A10:44,25 H9:65,35',
        'H6 H6:45,34 H10:61,21 A8:53,28 H9:62,36 A3:72,26 A4:71,39',
        'H9 H9:59,36 A4:65,37 A8:54,31 H10:61,20',
        'H10 H10:64,23 A8:58,28 A3:72,26 H7:68,7',
        'H7 H7:71,6 A2:73,13','H10 H10:73,20'
      ],
      tasks:[
        shirt(12,'Which red is screening the direct pass from yellow #6 to #10?','A8','Draw a line from #6 to #10. Red #8 is on it. Yellow can still reach #10 by changing the angle with another teammate.'),
        shirt(13,'Which yellow checks toward the ball to provide the new passing angle?','H9','The striker comes short. Red #4 follows, so turning is difficult. But #9 has a clear diagonal past the side of red #8.'),
        predict(13,'Where should the striker lay the ball off to complete the combination beyond red #8?',[64,23],'H10 H9 A8','This is a third-player combination. Yellow #6 finds #9, whose layoff reaches #10 facing forward. The first passer never needed a direct route.',[45,34],'A return to #6 is safer if #10 is tracked. Here it would let the screen recover.')
      ],
      live:'Start with a midfielder blocked by a marker. Can a forward receive first and set the pass back to that midfielder from a new angle?'
    },
    {
      title:'An underlap from deep',start:'56:29',score:[1,1],home:homeHigh,away:awayDeep,
      beats:[
        'H5 H5:57,60 H11:74,60','H11 A5:79,55','H8 H8:64,43',
        'H4 H4:49,44','H3 H3:48,25 H6:56,32',
        'H2 H2:60,5 H7:74,12 A2:81,15','H10 H10:65,21',
        'H6 H6:57,30 H2:59,13 H7:72,5 A11:66,12',
        'H4 H4:51,42','H8 H8:65,47 A6:73,43 A8:71,34',
        'H6 H6:58,35 H2:60,21 H10:73,27 H9:79,38 A3:83,31',
        'H3 H3:53,14 A11:63,16 A2:80,13 H7:74,5',
        'H7 H7:75,5 A2:80,9 A11:68,10 H2:67,19 H10:76,27 A3:82,29',
        'H7 H7:77,6 A2:82,9 A11:70,9 H2:74,19 A8:72,31 A3:83,28',
        'H7 H7:78,7 A2:83,9 H2:81,18 H10:78,28 A3:84,30',
        'H2 H2:88,17 A2:85,11 A3:87,26',
        'H2 H2:92,21 A3:89,27 H9:86,36 H10:83,30','H10 H10:85,31'
      ],
      tasks:[
        shirt(12,'Who holds the top touchline and draws the red fullback away from the center back?','H7','Yellow #7 waits outside. When red #2 goes out, the distance to red #3 grows. Yellow #10 is already occupying that center back.'),
        shirt(13,'Which yellow starts a run up the inside of the winger?','H2','Fullback #2 starts deeper than the winger and accelerates through the inside channel. This is an underlap. Red #11 has gone toward the ball and lost the runner.'),
        predict(14,'Where can the winger release the run behind the two defenders?',[88,17],'H2 A2 A3','The pass travels between fullback and center back. #2 starts onside and crosses the defensive line after the ball is released.',[78,28],'Finding #10 keeps possession but gives red #3 a chance to challenge.')
      ],
      live:'On a wide reception, look behind the winger. Does a defender run outside for a cross, or inside toward the gap in the back line?'
    },
    {
      title:'Arriving at the far post',start:'68:08',score:[2,2],
      home:'4,34 18,14 15,28 15,40 18,54 28,41 33,13 28,27 43,30 42,43 31,56',
      away:'87,34 40,6 57,24 57,44 39,60 48,35 24,60 35,24 22,35 35,42 28,9',
      beats:[
        'A4 H10:45,44','A5 A5:39,62 H11:32,57','A7 A7:24,61 H5:18,56',
        'A10 A10:34,47 H6:28,43','A6 A6:43,33','A3 A3:49,22',
        'A8 A8:35,21 A2:27,5 A11:25,17 H7:30,14',
        'A2 A2:21,6 H2:17,12 H3:16,24 H4:16,35 H5:18,47 A7:23,58',
        'A11 A11:25,20 H8:24,27','A8 A8:34,17 H7:29,11',
        'A3 A3:45,22 A2:24,5','A8 A8:30,17 H2:18,12 H5:17,45 A7:21,57',
        'A2 A2:17,6 H2:15,12 H3:13,24 H4:14,34 H5:16,42 A9:18,30 A7:19,55',
        'A2 A2:13,8 H2:12,14 H3:10,23 H4:12,32 H5:13,38 A9:14,27 A7:16,49',
        'A2 A2:10,10 H3:8,23 H4:9,30 H5:12,36 A7:12,46 A9:10,25 A10:20,34',
        'A7 A7:7,40 H5:8,34 H4:7,29 A9:7,24',
        'H1 H1:3,36 H5:6,35','H6 H6:18,39'
      ],
      tasks:[
        shirt(12,'With red crossing from the top flank, which yellow fullback has to track the far winger?','H5','Yellow #5 narrows with the back line. The central cover is useful, but red #7 is still outside and can run behind the fullback.'),
        fix(13,'Move yellow #5 to stay between red #7 and the far post while the center backs cover #9.','H5',null,[10,43],'The far fullback can drop a few steps and open out toward the runner. Cover the goal side of #7 without stepping all the way out to the wing.'),
        predict(14,'In the original attack, where can red deliver over the two center backs?',[7,40],'A7 H5 A9','Red #9 attacks the near post. The far winger moves in behind #5 to meet the cross just beyond the far post. Track the winger before the ball is kicked.',[20,34],'Cutting back to #10 would avoid the crowd, though it asks for a finish from farther out.')
      ],
      live:'Watch the opposite winger as a fullback prepares to cross. When does the far defender last turn to check the runner?'
    },
    {
      title:'Drop when pressure disappears',start:'77:42',score:[1,0],
      home:'15,34 44,11 43,27 43,40 44,55 53,28 55,12 54,42 67,27 67,42 55,56',
      away:'95,34 67,7 80,23 79,45 68,61 71,34 49,57 61,22 47,33 62,46 51,9',
      beats:[
        'A3 H9:73,25 H10:69,39 H2:44,11 A11:49,9',
        'A2 A2:68,6 H7:62,11 H9:71,21','A3 A3:81,20 H9:75,22',
        'A1 H9:82,30 H10:76,43','A4 A4:83,48 H10:78,44',
        'A5 A5:69,62 H11:64,55 H5:50,52 A7:53,61',
        'A4 H10:76,49','A6 A6:71,34 H9:76,28 H8:62,39',
        'A4 A4:82,46 H9:71,30 H10:74,45',
        'A3 A3:79,21 H9:69,28 H7:57,13 H2:48,12 H3:47,27 H4:47,41 H5:48,55 A11:54,9',
        'A8 A8:62,22 H6:57,25 H9:68,28',
        'A3 A3:76,18 H9:63,24 H7:56,13 A11:52,12',
        'A3 A3:71,20 H9:58,27 H2:44,10 H3:44,25 H4:45,39 H5:45,53 A11:48,15',
        'A3 A3:68,21 H2:43,9 H3:37,27 H4:37,40 H5:38,53 A11:45,16 A9:43,32',
        'A11 A11:31,17 H2:34,11 H3:29,26 H4:31,38 A9:34,32',
        'A11 A11:22,15 H3:21,24 H1:10,33','A9 A9:24,31 H4:21,37'
      ],
      tasks:[
        group(9,'Which yellows are holding the high defensive line while red circulate?','H2 H3 H4 H5',[4,4,2],'The back four are close to halfway. This keeps the team compact while pressure on red forces short passes. The space behind is a risk if that pressure disappears.'),
        fix(13,'Red #3 now has time to pass long. Move yellow #2 to drop with the others and protect the gap beside #3.','H2',null,[36,16],'The three teammates have started dropping. Yellow #2 needs to turn and come inside with them. Staying high alone cannot catch a runner offside.'),
        predict(13,'Back in the original play, where can red send the winger behind the fullback?',[31,17],'A11 H2 H3','Red #11 starts onside, then accelerates inside the fullback. The passer has enough time to lift a ball beyond the line.',[43,32],'Finding the striker in front of the line is also possible. The wide runner has more open grass ahead.')
      ],
      live:'When a forward stops pressing a center back, look immediately at the opposite defensive line. Do all four defenders turn together?'
    },
    {
      title:'Winning the second ball',start:'49:25',score:[0,0],
      home:'7,34 22,8 16,22 16,46 22,60 29,34 47,8 37,45 58,37 40,25 51,60',
      away:'92,34 59,13 62,26 62,40 59,54 45,42 32,57 46,27 27,41 28,25 32,12',
      beats:[
        'H4 A9:24,44','H5 H5:21,62 A7:27,57','H4 H4:14,49 A9:22,46',
        'H1 H1:6,34 A10:26,27','H3 H3:16,20 A10:24,24',
        'H2 H2:24,5 A11:30,10','H3 H3:12,19 A10:19,21',
        'H1 H1:7,32 A9:21,40 H9:57,36 A4:60,40',
        'H4 H4:17,49 A9:22,45','H1 H1:8,34 H6:32,34 H8:39,44 H10:40,27 A6:47,36 A8:49,23',
        'H1 H1:11,34 A9:21,38 A10:24,21 H9:56,35 A4:60,38 H8:44,45 H10:46,24',
        'A4 A4:58,36 H9:55,34 H8:46,45 H10:50,24 A6:50,34 A8:51,18',
        'H8 H8:49,42 H10:49,27 H9:56,34 A4:59,37 A6:51,35 A7:38,54',
        'H8 H8:51,45 A5:60,48 A6:52,38 H11:57,62 H9:56,36',
        'H11 H11:66,60 A5:63,54 A4:63,40 H9:61,36',
        'H11 H11:74,57 A5:70,53 A4:68,39 H9:67,35','H9 H9:74,37'
      ],
      tasks:[
        shirt(11,'The keeper kicks long. Which red defender reaches the ball first?','A4','Red #4 wins the aerial duel, but pressure from yellow #9 sends the clearance back into midfield. Who has moved up in anticipation?'),
        zone(11,'Where are three yellows surrounding one red midfielder near the aerial duel?',[50,34],'H8 H9 H10 A6','Yellow #8 and #10 move within range of the knockdown on either side of #9. Red #6 has no second midfielder nearby. Yellow #8 collects the loose ball.'),
        predict(13,'Red #5 has squeezed inside for the duel. Where can yellow send the first wide runner?',[66,60],'H11 A5 H8','Yellow #11 stays out of the contest and starts level with the back line. A pass outside #5 turns a lost header into a chance to attack an exposed flank.',[56,36],'Bouncing the ball off #9 is possible, but red #4 is still close after the duel.')
      ],
      live:'At the next long kick, watch the two midfielders closest to the target. Do they move toward the landing area before the header?'
    },
    {
      title:'Defending the cutback',start:'82:14',score:[1,1],
      home:'4,34 17,12 15,26 15,42 17,56 29,41 31,13 29,27 46,34 35,34 31,55',
      away:'89,34 40,6 56,22 56,45 42,62 46,34 24,59 35,23 21,36 36,44 25,9',
      beats:[
        'A3 H9:46,29','A2 A2:38,6 H7:30,12','A11 A11:23,7 H2:18,12',
        'A8 A8:34,21 H8:28,25','A6 A6:44,34 H10:36,32',
        'A4 A4:51,45 H9:43,39','A5 A5:40,62 H11:31,56 A7:23,55',
        'A10 A10:35,45 H6:27,42','A6 A6:41,36','A4 A4:44,46 A5:32,62',
        'A7 A7:23,51 A5:24,62 H5:17,53 H11:30,57 H6:22,43',
        'A5 A5:16,60 H5:14,52 H4:12,40 H3:13,30 A9:15,38 A10:31,44',
        'A5 A5:9,55 H5:10,49 H4:9,40 H3:10,31 H6:15,42 A9:12,38 A10:23,39 H8:22,27',
        'A5 A5:5,49 H5:8,45 H4:6,39 H3:7,30 A9:8,35 H6:7,42 A10:18,36 H8:20,26',
        'A10 A10:15,34 H6:10,37 H4:8,37 H8:18,29',
        'H3 H3:9,32 H1:4,35','H8 H8:17,26'
      ],
      tasks:[
        shirt(12,'Which red midfielder is arriving late behind the striker as the defenders retreat?','A10','Red #10 waits outside until #5 reaches the byline. The center backs are running toward their own goal with #9. Look behind that first group.'),
        fix(13,'Move yellow #6 out of the crowd to cut the pass back from #5 to #10.','H6',null,[14,39],'A position a few steps farther from goal puts #6 between the passer and the arriving midfielder. The back line can defend the near post.'),
        predict(13,'In the original play, where can #5 roll the ball back for a first-time shot?',[15,34],'A10 H6 A5','The ball travels away from goal to meet the late run. Yellow #6 followed the center backs too far and has to turn to block the shot.',[8,35],'A low cross to #9 is on, but the striker has a defender on either side.')
      ],
      live:'As a winger hits the byline, count how many defenders are level with the striker. Who is left to cover a pass back toward the penalty spot?'
    },
    {
      title:'The spare center back carries',start:'64:18',score:[2,1],
      home:'8,34 34,13 33,28 33,41 34,55 48,40 49,11 48,26 62,28 62,40 49,56',
      away:'95,34 52,5 79,17 81,34 79,51 66,27 48,61 66,41 40,35 51,24 52,46',
      beats:[
        'A4 H9:68,27 H10:68,41','A3 A3:77,16 H9:71,22','A2 A2:54,6 H7:50,12',
        'A3 H9:69,19','A4 A4:80,33 H9:68,29 H10:69,39',
        'A5 A5:77,52 H10:71,47','A8 A8:66,39 H6:56,43','A4 A4:78,34 H9:69,29',
        'A3 A3:73,17 H9:67,21 H10:69,36 H7:52,10 A2:46,5',
        'A4 A4:75,33 H9:67,26 H10:67,37 A5:74,54',
        'A4 A3:74,14 A4:75,34 A5:74,54 H9:68,24 H10:69,35 H11:48,54',
        'A5 A5:68,53 H10:66,39 A7:42,62 H11:49,55 H5:35,53',
        'A5 A5:60,53 H10:64,42 H11:52,55 H6:49,42 A11:46,48',
        'A5 A5:55,51 H11:51,54 H5:35,53 H6:46,39 A7:40,62 A11:43,47',
        'A7 A7:35,62 H5:32,56 H11:45,55 A11:38,45',
        'A11 A11:32,45 H4:27,42 A9:31,31','A9 A9:28,33'
      ],
      tasks:[
        group(10,'Which red outfield players form the first line in possession against two yellow forwards?','A3 A4 A5',[3,2,5],'Red have three center backs against two forwards. Passing across the three forces a choice. One forward can chase wide or protect the center.'),
        shirt(12,'Which red defender carries past both yellow forwards without a pass?','A5','Red #5 advances until the wide midfielder has to leave the wing. Carrying the ball commits the next opponent before red release it.'),
        predict(13,'The yellow winger has stepped inside. Where can red now release a teammate down the line?',[35,62],'A7 H11 A5','Red #7 receives outside the yellow fullback. With the winger bypassed, the defender must move wide and leave the inside run for a teammate.',[43,47],'Red #11 can also receive inside, but a pass out to #7 pulls the fullback farther from the center back.')
      ],
      live:'Count the first line of buildup against the press. When the extra defender receives, do they pass immediately or carry until the next line breaks?'
    }
  ];

  // Match 17 onward follows a problem through three separate possessions.
  // Each reset is a cut in time, never a pass from the end of the last clip.
  // On a rematch the last possession can change, including the best destination.
  const clip=(beats,read,question)=>({beats,read:{...read,question}});
  const next=(to,players,why,other,reason)=>predict(0,'Where will the next touch be?',to,players,why,other,reason);
  function series(match,alternate=false){
    const beats=[],cuts=[],tasks=[];
    const clips=[match.first,match.second,alternate?match.response:match.last];
    for(const {beats:move,read} of clips){
      cuts.push(beats.length);
      const at=read.type==='forecast'?move.length-2:move.length-1;
      tasks.push({...read,at:beats.length+at});
      beats.push(...move);
    }
    return {...match,cuts,beats,tasks};
  }
  games.push(...[
    {
      title:'Invite the press, then escape',start:'07:22',score:[0,0],home:yellows,away:reds,
      first:clip([
        'H1 H3:17,18 H4:16,51 H2:25,5 H5:25,63 A9:31,42 A10:28,27',
        'H4 A9:24,48 H6:28,32 A8:34,29',
        'H1 H1:7,36 A9:16,44 A10:21,23 A11:31,12',
        'H3 H3:14,19 A10:19,19 A11:24,12',
        'H1 H1:6,30 A10:12,24 A9:16,39 A11:21,16 H2:29,5',
        'H2 H2:33,5 A11:26,13'
      ],next([33,5],'H2 A11 H1','Red #11 has followed the ball inside. The goalkeeper can skip the center back and find #2 beyond the first wave.',[28,32],'The central pass is shorter, but #6 has an opponent on his shoulder.'),'Where can the keeper pass beyond the two forwards?'),
      second:clip([
        'H4 H4:16,48 H3:18,17 H2:30,6 A9:26,45 A10:28,25 A11:38,14',
        'H1 A9:19,43 A10:23,22 A11:32,11',
        'H3 H3:15,16 A10:22,17 A11:32,8',
        'H1 H1:7,30 A10:15,22 A9:19,39 A11:29,7 H2:32,5 H6:25,29 A8:40,27'
      ],shirt(0,'Which red stays with yellow #2 instead of following the ball inside?','A11','Red #11 has changed the press. The same return to the keeper now leaves the pass to #2 covered.'),'Which red has changed position since the first possession?'),
      last:clip([
        'H1 H6:33,36 H2:29,6 A8:40,29 A11:32,10',
        'H4 H4:16,46 A9:23,45 H6:29,34',
        'H1 A9:16,38 H3:18,17 A10:22,22',
        'H3 H3:15,16 A10:20,16 A11:29,7 H2:31,5',
        'H1 H1:7,32 A10:13,21 A9:16,42 A11:30,8 A8:38,26 H6:27,32',
        'H6 H6:24,31 A8:33,29'
      ],next([24,31],'H6 A8 A11','Both forwards have split. The winger covers #2, but red #8 has not stepped close enough to yellow #6. Play through the gap.',[16,46],'Going back to #4 invites another chase from red #9.'),'Look between the two forwards as red protect the flank.'),
      response:clip([
        'H1 H6:33,36 H2:29,6 A8:40,29 A11:32,10',
        'H4 H4:16,46 A9:23,45 H6:29,34 A8:34,33',
        'H1 A9:18,39 H3:18,17 A10:22,22 H5:27,62',
        'H3 H3:15,16 A10:20,16 A11:29,7 H2:31,5 A7:36,42',
        'H1 H1:7,32 A10:13,21 A9:17,35 A11:30,8 A8:29,30 H6:26,31 H5:31,63 A7:33,44',
        'H5 H5:34,62 A7:32,50'
      ],next([34,62],'H5 A7 A8','This time red #8 follows #6, with #7 tucked inside behind him. The keeper can clip the ball beyond the press to #5.',[16,46],'The short ball to #4 is on, but red #9 can quickly close it.'),'One winger has narrowed to help the center. Look outside.'),
      live:'On successive goal kicks, compare the far winger with the nearest midfielder. Which passing lane does each leave when the keeper gets the ball back?'
    },
    {
      title:'The switch that stops working',start:'18:42',score:[0,1],home:homeHigh,away:awayDeep,
      first:clip([
        'H3 H2:56,6 H5:61,62 H11:73,48',
        'H2 H2:63,7 H8:61,18 A11:67,13 A2:80,9',
        'H7 H7:77,7 H10:72,16 A8:69,20 A6:70,29 A7:71,42',
        'H8 H8:62,16 H5:68,62 A5:82,44 A7:69,38',
        'H6 H6:55,31 H5:70,62 A7:70,39 A5:82,45',
        'H5 H5:76,61 A7:71,47 A5:83,49'
      ],next([76,61],'H5 H11 A7','Red slide across to contain the ball. Yellow #11 occupies the fullback, leaving #5 free to attack the opposite wing.',[63,7],'Returning to #2 keeps the ball, but red are ready to trap the next pass.'),'Look beyond the group around the ball.'),
      second:clip([
        'H3 H2:57,6 H5:61,62 H11:75,47 A7:71,52',
        'H2 H2:61,7 H8:63,16 A11:65,11',
        'H7 H7:75,6 H10:71,17 A8:71,21 A6:70,30 A7:70,57',
        'H8 H8:63,18 H5:68,62 A5:83,45 A7:69,57',
        'H6 H6:56,31 H5:70,62 A7:72,60 A5:82,46'
      ],shirt(0,'Who now stays wide to take away the pass to yellow #5?','A7','Red #7 tracks #5 instead of following the other midfielders across. The long diagonal is no longer free.'),'Which red has stopped shifting with the rest of midfield?'),
      last:clip([
        'H3 H2:56,6 H5:61,62 H11:73,48 A7:69,52',
        'H2 H2:63,7 H8:61,18 A11:67,13 A2:80,9',
        'H7 H7:77,7 H10:72,16 A8:69,20 A6:70,29 A7:69,57',
        'H8 H8:62,16 H5:68,62 A5:82,45 A7:69,58',
        'H6 H6:55,31 H5:70,62 H11:74,44 A7:72,59 A5:83,49 A6:68,28',
        'H11 H11:70,42 A5:79,46'
      ],next([70,42],'H11 A7 A6','The wide pass is marked. Red #7 and #6 are too far apart, so #11 checks into the gap before the fullback can follow.',[63,7],'Going back to the first wing misses the opening between the midfielders.'),'With the wide player marked, inspect the gap in midfield.'),
      response:clip([
        'H3 H2:56,6 H5:61,62 H11:73,48 A7:69,52',
        'H2 H2:63,7 H8:61,18 A11:67,13 A2:80,9',
        'H7 H7:77,7 H10:72,16 A8:69,20 A6:70,29 A7:69,57',
        'H8 H8:62,16 H5:68,62 A5:79,45 A7:69,58 A6:69,37',
        'H6 H6:55,31 H5:70,62 H11:74,44 A7:72,59 A5:78,45 A6:71,41 H9:77,31 A8:67,17',
        'H9 H9:73,30 A3:81,26'
      ],next([73,30],'H9 A6 A8','Red #6 stays near #11 as #7 marks #5. That stretches midfield on both sides of the ball. Yellow #9 can drop into the middle.',[63,7],'The return pass works, but the middle is open now.'),'The two midfielders have split. Who can come short?'),
      live:'Watch what happens after the first successful switch. If the defending winger stays out next time, who can play in the space just inside?'
    },
    {
      title:'Defending the second runner',start:'32:07',score:[1,1],
      home:'4,34 17,12 15,26 15,42 17,56 29,41 31,13 29,27 46,34 35,34 31,55',
      away:'89,34 40,6 56,22 56,45 42,62 46,34 24,59 35,23 21,36 36,44 25,9',
      first:clip([
        'A6 A5:38,63 H6:25,42 A10:32,41',
        'A5 A5:28,62 H5:19,54 A7:21,51',
        'A7 A7:21,49 A5:18,62 H5:17,49 A9:15,37 A10:27,39',
        'A5 A5:10,56 H5:12,51 H6:16,43 H4:9,39 H3:11,30 A10:22,36',
        'A5 A5:6,47 H5:9,46 H6:7,41 H4:7,37 H3:9,29 A9:10,34 A10:19,36',
        'A10 A10:16,35 H6:11,39'
      ],next([16,35],'A10 H6 A5','Yellow #6 has joined the defenders on the six-yard line. Red #10 holds back until the defenders are facing goal, then steps onto the cutback.',[10,34],'A low cross is possible, but #9 is between two defenders.'),'Compare the space near goal with the space behind the striker.'),
      second:clip([
        'A6 A5:38,63 H6:25,42 A10:32,41',
        'A5 A5:28,62 H5:19,54 A7:21,51',
        'A7 A7:21,49 A5:18,62 H5:17,49 A9:15,37 A10:27,39',
        'A5 A5:10,56 H5:12,51 H6:17,42 H4:9,39 H3:11,30 A10:22,36',
        'A5 A5:6,47 H5:9,46 H6:13,40 H4:7,37 H3:9,29 A9:10,34 A10:19,36'
      ],shirt(0,'Who has stopped following the back line toward goal to block the cutback?','H6','Yellow #6 checks the run and holds a few steps ahead of the center backs. That takes away the pass back to #10.'),'Which yellow has adjusted the depth of the cover?'),
      last:clip([
        'A6 A5:38,63 H6:25,42 A10:32,41 A11:22,10 H2:19,15',
        'A5 A5:28,62 H5:19,54 A7:21,51 A11:18,14',
        'A7 A7:21,49 A5:18,62 H5:17,49 A9:15,37 A10:27,39 H2:17,19',
        'A5 A5:10,56 H5:12,51 H6:17,42 H4:9,39 H3:11,30 A10:22,36 A11:13,18',
        'A5 A5:6,47 H5:9,46 H6:13,40 H4:7,37 H3:9,30 A9:10,34 A10:19,36 A11:10,21 H2:16,24',
        'A11 A11:7,24 H2:13,25'
      ],next([7,24],'A11 H2 H6','The cutback is covered. The far winger is goal side of yellow #2, so #5 can lift the cross beyond the center backs.',[21,49],'Keeping the ball is safe, but the far winger has a head start.'),'Look beyond both center backs before the cross.'),
      response:clip([
        'A6 A5:38,63 H6:25,42 A10:32,41 A11:22,10 H2:17,16',
        'A5 A5:28,62 H5:19,54 A7:21,51 A11:18,14',
        'A7 A7:21,49 A5:18,62 H5:17,49 A9:15,37 A10:27,39 H2:12,20',
        'A5 A5:10,56 H5:12,51 H6:17,42 H4:9,39 H3:11,30 A10:22,36 A11:13,18',
        'A5 A5:6,47 H5:9,46 H6:13,40 H4:7,37 H3:9,30 A9:10,34 A10:19,36 A11:10,21 H2:8,23 A7:19,54',
        'A7 A7:20,55 H5:12,50'
      ],next([20,55],'A7 H2 H6','Yellow #2 is goal side at the far post and #6 still screens the cutback. Red #7 has stayed outside to restart the attack.',[10,34],'The near cross puts #9 in a crowded duel.'),'Check the far post, then look for the pass that keeps possession.'),
      live:'Compare two attacks down the same wing. As a defender protects the cutback, who takes responsibility for the far post?'
    },
    {
      title:'Who protects the attack?',start:'52:13',score:[1,0],home:homeHigh,away:awayDeep,
      first:clip([
        'H3 H3:44,26 H4:45,44 A9:53,36 A10:56,21',
        'H6 H6:54,33 H2:66,6 H5:67,62',
        'H10 H10:66,24 A8:69,24 H6:60,28 A9:53,36',
        'H7 H7:78,9 A2:80,11 H6:69,26',
        'A8 A8:67,24 H6:72,21 A9:52,35 H3:43,23 H4:44,46',
        'A9 A9:50,35 A10:47,19'
      ],next([50,35],'A9 H6 H3','Yellow #6 has run past the ball. Red #9 can turn between the two center backs before the midfield recovers.',[56,21],'The short touch to #10 is possible, but more yellow shirts can pursue it.'),'Who is free behind the midfield when red regain the ball?'),
      second:clip([
        'H3 H3:44,26 H4:45,44 A9:53,36 A10:56,21',
        'H6 H6:54,33 H2:66,6 H5:67,62',
        'H10 H10:66,24 A8:69,24 H6:57,30 A9:53,36',
        'H7 H7:78,9 A2:80,11 H6:57,32',
        'A8 A8:67,24 H6:58,31 A9:52,35 H3:43,23 H4:44,46'
      ],shirt(0,'Who now stands between red #8 and the previous outlet?','H6','Yellow #6 stayed behind the attack. Screening the first forward pass buys the back line time without asking the center backs to step out.'),'Which yellow has made the first break harder to repeat?'),
      last:clip([
        'H3 H3:44,26 H4:45,44 A9:53,36 A10:56,21 A11:51,9',
        'H6 H6:54,33 H2:66,6 H5:67,62 A11:49,7',
        'H10 H10:66,24 A8:69,24 H6:57,30 A9:53,36',
        'H7 H7:78,9 A2:80,11 H6:57,32 H2:73,5 A11:47,6',
        'A8 A8:67,24 H6:58,31 A9:52,35 H3:43,23 H4:44,46 A11:45,6',
        'A11 A11:38,6 H3:39,17'
      ],next([38,6],'A11 H2 H6','The center is covered but both yellow fullbacks have attacked. Red #11 can start level with #3 and race into the open lane.',[56,21],'Red #10 can receive, but the space beyond the advanced fullback is already open.'),'Look outside the midfielder who now shields the center.'),
      response:clip([
        'H3 H3:44,26 H4:45,44 A9:53,36 A10:56,21 A11:51,9',
        'H6 H6:54,33 H2:48,10 H5:67,62 A11:49,7',
        'H10 H10:66,24 A8:69,24 H6:57,30 A9:53,36 A7:50,59',
        'H7 H7:78,9 A2:80,11 H6:57,32 H2:45,10 A11:47,6',
        'A8 A8:67,24 H6:58,31 A9:52,35 H3:43,23 H4:44,46 A11:45,6 H2:42,10 A7:47,60 H5:72,62',
        'A7 A7:39,61 H4:40,50'
      ],next([39,61],'A7 H5 H2','Yellow #2 stayed home this time. The other fullback is well ahead of play, so red can send #7 down the opposite flank.',[56,21],'The short pass is on, but an early diagonal releases a runner in space.'),'Which fullback is still high?'),
      live:'Freeze the play just before a turnover. Name the first outlet, the player blocking it and the runner who becomes available if the center is closed.'
    },
    {
      title:'Beat the line or come short?',start:'66:04',score:[1,1],home:yellows,away:reds,
      first:clip([
        'H4 A2:60,13 A3:61,27 A4:61,41 A5:60,55 H7:50,9',
        'H6 H6:34,36 A9:29,45 A10:30,25 H7:54,8',
        'H3 H3:26,21 A10:32,23 A3:58,27 A2:58,13',
        'H6 H6:37,31 A8:47,24 H7:55,8 A2:56,15 A3:57,26 A4:57,41 A5:57,55',
        'H7 H7:68,10 A2:61,14'
      ],next([68,10],'H7 A2 H6','Yellow #6 has time to look up. Red step toward halfway as #7 begins a run from just inside the line. Lead the runner.',[26,21],'Recycling protects the ball but wastes the early run.'),'Compare the depth of the last defender with the runner closest to the touchline.'),
      second:clip([
        'H4 A2:60,13 A3:61,27 A4:61,41 A5:60,55 H7:50,9',
        'H6 H6:34,36 A9:29,45 A10:30,25 H7:54,8',
        'H3 H3:26,21 A10:32,23 A3:60,26 A2:60,13 A8:49,27',
        'H6 H6:37,31 A8:41,30 H7:55,8 A2:64,12 A3:65,26 A4:65,41 A5:64,55'
      ],shirt(0,'Which red midfielder closes the passer as the back line retreats?','A8','Red #8 anticipates the return pass, denying #6 time to look up. The defenders use that time to drop and protect the long run.'),'Who has taken time away from the yellow passer?'),
      last:clip([
        'H4 A2:60,13 A3:61,27 A4:61,41 A5:60,55 H7:50,9',
        'H6 H6:34,36 A9:29,45 A10:30,25 H7:54,8 H9:54,32',
        'H3 H3:26,21 A10:32,23 A3:60,26 A2:60,13 A8:49,27 H10:47,16',
        'H6 H6:37,31 A8:41,27 H7:55,8 A2:64,12 A3:65,26 A4:65,41 A5:64,55 H9:53,34 A6:55,47',
        'H9 H9:49,34 A8:41,32'
      ],next([49,34],'H9 A8 A3','The back four are dropping while #8 presses. Yellow #9 can come toward the ball in the gap between those two movements.',[26,21],'Playing backwards invites more pressure even though a forward pass is available.'),'Find the receiver between the retreat and the press.'),
      response:clip([
        'H4 A2:60,13 A3:61,27 A4:61,41 A5:60,55 H7:50,9',
        'H6 H6:34,36 A9:29,45 A10:30,25 H7:54,8 H9:54,32',
        'H3 H3:26,21 A10:32,23 A3:60,26 A2:60,13 A8:48,29 H2:31,6',
        'H6 H6:37,31 A8:42,32 H7:55,8 A2:64,12 A3:65,26 A4:65,41 A5:64,55 H9:53,34 A6:50,35 H2:35,6 A11:55,19',
        'H2 H2:41,6 A11:52,14'
      ],next([41,6],'H2 A8 A6','Red #6 follows the striker and #8 blocks the straight pass. The fullback can move beyond the press while the winger pins the last line.',[26,21],'Returning to the center back keeps the ball but gives up the space outside.'),'If the striker is marked, which fullback can move beyond the press?'),
      live:'Watch the passer before watching the runner. When the passer loses time, does the defense step up or drop? Where can a teammate receive instead?'
    },
    {
      title:'When the press loses its cover',start:'79:14',score:[2,1],
      home:'7,34 34,10 30,27 31,41 34,58 46,33 58,12 48,45 66,33 55,27 57,54',
      away:'96,34 62,5 73,23 73,45 62,63 60,39 43,58 57,22 37,34 51,40 43,10',
      first:clip([
        'A1 A3:77,22 H9:69,35 H10:56,27 H7:57,14',
        'A4 H9:70,40 A3:76,19',
        'A1 H9:76,35 H10:62,30 A2:61,5',
        'A3 A3:74,20 H9:72,26 H7:62,14 A8:55,24 H6:49,32',
        'A2 A2:61,6 H7:61,11 H10:59,22 H2:41,10 A11:45,8',
        'H10 H10:57,19 A8:54,24'
      ],next([57,19],'H10 H7 A8','Yellow #7 presses the wide receiver while #10 anticipates the return inside. The two actions together force a turnover.',[45,8],'A pass along the line can escape, but #2 is close to the receiver.'),'Look at the red pass inside. Can a yellow arrive first?'),
      second:clip([
        'A1 A3:77,22 H9:69,35 H10:56,27 H7:57,14',
        'A4 H9:70,40 A3:76,19',
        'A1 H9:76,35 H10:62,30 A2:61,5 A6:58,30',
        'A3 A3:74,20 H9:72,26 H7:62,14 A8:55,24 H6:49,32 A6:58,33 H10:59,30',
        'A2 A2:61,6 H7:61,11 H10:59,31 H2:41,10 A11:45,8 A6:57,34 A8:55,22'
      ],shirt(0,'Which yellow has been drawn toward red #6 and away from the inside lane?','H10','Red #6 moves close to the press. Yellow #10 follows him and leaves #8 available. A sprint from #7 alone no longer traps the fullback.'),'Which yellow is in a different position when red receive wide?'),
      last:clip([
        'A1 A3:77,22 H9:69,35 H10:56,27 H7:57,14',
        'A4 H9:70,40 A3:76,19',
        'A1 H9:76,35 H10:62,30 A2:61,5 A6:58,30',
        'A3 A3:74,20 H9:72,26 H7:62,14 A8:55,24 H6:49,32 A6:58,33 H10:59,30',
        'A2 A2:61,6 H7:61,11 H10:59,31 H2:41,10 A11:45,8 A6:57,34 A8:55,22',
        'A8 A8:52,22 H10:57,28 H6:48,30'
      ],next([52,22],'A8 H7 H10','The familiar pass wide is a false signal to press. With #10 occupied, #8 can receive facing forward. Yellow should delay until the inside is covered.',[45,8],'The fullback can pass down the line, but the central option opens both sides.'),'Can the player who intercepted in possession one still reach the same pass?'),
      response:clip([
        'A1 A3:77,22 H9:69,35 H10:56,27 H7:57,14',
        'A4 H9:70,40 A3:76,19',
        'A1 H9:76,35 H10:62,30 A2:61,5 A6:58,30',
        'A3 A3:74,20 H9:72,26 H7:62,14 A8:55,24 H6:51,32 A6:58,33 H10:59,27',
        'A2 A2:61,6 H7:61,11 H10:58,20 H2:35,21 A11:45,8 A6:57,34 A8:55,22 H6:54,32',
        'A11 A11:38,6 H2:36,15'
      ],next([38,6],'A11 H2 H10','Yellow #6 takes the extra player, so #10 can protect the inside again. Now #2 is too deep and narrow to intercept a pass down the line.',[74,20],'A reset invites pressure from #9. The open winger is already past the press.'),'If the inside is blocked again, compare the two players down the line.'),
      live:'Track three identical passes to a fullback. For each one, ask whether the winger had cover inside and behind before committing to the press.'
    }
  ].map(match=>series(match)));

  // Short prompts ask for evidence that can be found on the pitch without
  // revealing the move, the numbers involved or the intended conclusion.
  const questions=[
    ['Mark the red midfield line.','Which red makes the first move toward the receiver?'],
    ['Where has yellow created an advantage in numbers?','Which yellow is still free on the other side?'],
    ['Which yellow run makes a turnover more dangerous?','Reposition the highlighted player to protect against a break.'],
    ['Mark the deepest yellow outfield line.','Restore the highlighted defender to support the challenge.'],
    ['Which red has left the biggest gap behind him?','Reposition the highlighted defender to protect the line.'],
    ['Mark the first yellow line of pressure.','Who changes direction to rush the ball?'],
    ['Which yellow collects the loose ball behind the challenge?','Move the highlighted player to protect against a break.'],
    ['Mark all the yellow outlets ahead of midfield.','Which red defender has gambled by joining the attack?'],
    ['Mark the deepest yellow outfield line.','Which yellow has moved into a new lane since the restart?'],
    ['Which red blocks the pass into yellow #10?','Which yellow offers a new angle between the lines?'],
    ['Which yellow draws the nearest fullback out?','Which yellow makes a new run beyond the ball?'],
    ['Which yellow is responsible for the far side?','Adjust the highlighted defender to cover the next danger.'],
    ['Mark the deepest yellow outfield line.','Move the highlighted defender to protect against a long pass.'],
    ['Which red gets the first contact?','Where is yellow best placed to win the loose ball?'],
    ['Which red arrives behind the first wave?','Move the highlighted defender to cut out the next pass.'],
    ['Mark the deepest red outfield line.','Which red brings the ball through the press?']
  ];
  const forecastPrompt='Where will the next touch be? Mark a reception or interception.';
  function variant(match,run=0){
    const game=match.cuts&&run%2?series(match,true):match;
    const mirror=game.cuts?[1,2].includes(run%4):run%2;
    if(!mirror)return game;
    const flip=p=>p&&[p[0],68-p[1]];
    const tasks=game.tasks.map(t=>({...t,from:flip(t.from),to:flip(t.to),other:flip(t.other),
      prompt:t.prompt.replace(/\btop\b/g,'bottom')}));
    return {...game,mirror:true,tasks};
  }
  function assistance(mode,stats,game){
    if(mode==='on')return 'guided';
    if(mode==='off'||game.cuts)return 'analyze';
    const solved=stats?.analysis?.filter(r=>r.best>=2/3).length||0;
    return solved>=4?'analyze':solved?'recognize':'guided';
  }

  const STEP = 2.4;
  const pad = n => String(n).padStart(2,'0');
  const clock = seconds => pad(Math.floor(seconds / 60))+':'+pad(Math.floor(seconds % 60));
  const code = i => 'analysis-'+pad(i+1);
  const distance = (p,q) => Math.hypot(p[0]-q[0],p[1]-q[1]);
  const clamp = (n,hi) => Math.max(0,Math.min(hi,n));
  const name = id => (id[0]==='H'?'Yellow ':'Red ')+'#'+id.slice(1);

  function build(game) {
    const cuts=game.cuts||[0];
    const frames=cuts.flatMap((from,i)=>buildClip(game,game.beats.slice(from,cuts[i+1])));
    if(game.mirror){
      for(const {players} of frames)for(const [id,[x,y]] of Object.entries(players))players[id]=[x,68-y];
    }
    return frames;
  }
  function buildClip(game,beats) {
    const starting={...shirts('H',game.home),...shirts('A',game.away)};
    const frames=beats.map(beat=>{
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
        <div class="ma-cuts" hidden></div>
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
    let level,hints,notes,clips,attempt;
    const segment=()=>game.cuts?game.cuts.findLastIndex(begin=>pos>=begin):0;
    const review=()=>phase==='review'||phase==='summary';
    const question=()=>phase==='question';
    const onMoment=()=>Math.abs(pos-reading.at)<.02&&!playing;
    const jump=()=>window.scrollTo({top:0,behavior:'instant'});
    // Store only the choices. Recompute grades and feedback from the local
    // match on restore, without submitting anything to the progress log.
    const storage='touchline-analysis-v1';
    let saved={};
    try{
      const data=JSON.parse(localStorage.getItem(storage));
      if(data&&typeof data==='object'&&!Array.isArray(data))saved=data;
    }catch{}
    function checkpoint(){
      if(results.length===game.tasks.length)return;
      saved[code(index)]={
        phase,pos,pick:[...pick],point,level,hints,notes,attempt,
        answers:results.map(item=>({point:item.point,pick:[...item.pick]}))
      };
      saved.last=index;
      persist();
    }
    function persist(){
      try{localStorage.setItem(storage,JSON.stringify(saved))}catch{}
    }
    function track(){
      api.track?.({index,phase:taskIndex+1});
      checkpoint();
    }
    function restore(data){
      if(!data||!Number.isFinite(data.pos)||!Array.isArray(data.answers)||data.answers.length>=game.tasks.length)return false;
      const choice=item=>{
        const shirts=new Set(Array.isArray(item?.pick)?item.pick.filter(id=>typeof id==='string'&&Object.hasOwn(frames[0].players,id)):[]);
        const pin=item?.point;
        return {pick:shirts,point:Array.isArray(pin)&&pin.length===2&&pin.every(Number.isFinite)?pin:null};
      };
      if(Object.hasOwn(levels,data.level))level=data.level;
      else level='guided'; // Unfinished matches played before help levels.
      hints=hints.map((_,i)=>!!data.hints?.[i]);
      notes=notes.map((_,i)=>typeof data.notes?.[i]==='string'?data.notes[i].slice(0,220):'');
      const answers=[];
      for(const item of data.answers){
        const task=game.tasks[answers.length],answer=choice(item);
        if(['line','shirt'].includes(task.type)?!answer.pick.size:!answer.point)return false;
        answers.push(judge(task,answer.pick,answer.point));
      }
      results=answers;
      total=results.reduce((sum,r)=>sum+r.score,0);
      if(data.phase==='review'&&results.length){
        taskIndex=results.length-1;
        reveal(taskIndex);
        seek(data.pos);
        track();
      }else if(data.phase==='watch'&&game.cuts&&results.length){
        watch(results.length);seek(data.pos);checkpoint();
      }else if(data.phase==='question'||results.length)ask(results.length,choice(data),data.pos);
      else {seek(data.pos);track()}
      return true;
    }
    const pauseWhenHidden=()=>{if(document.hidden)checkpoint()};
    document.addEventListener('visibilitychange',pauseWhenHidden);
    window.addEventListener('pagehide',checkpoint);
    function options(){
      chooser.replaceChildren();
      const sets=['Single sequence','Three possessions'].map(label=>{
        const group=document.createElement('optgroup');
        group.label=label;chooser.append(group);
        return group;
      });
      games.forEach((g,n)=>{
        const done=api.previous(code(n));
        sets[g.cuts?1:0].append(new Option('Match '+pad(n+1)+(saved[code(n)]?' •':done?' ✓':''),n));
      });
      chooser.value=index;
    }
    function begin(n){
      if(game)checkpoint();
      index=n;
      attempt=saved[code(n)]?.attempt??api.previous(code(n))?.plays??0;
      game=variant(games[n],attempt);
      level=assistance(api.assistance,api.stats?.(),game);
      hints=game.tasks.map(()=>false);notes=game.tasks.map(()=>'');
      frames=build(game);
      clips=game.cuts?.map((start,i)=>frames.slice(start,game.cuts[i+1]));
      const cuts=$('.ma-cuts');
      cuts.hidden=!clips;
      cuts.replaceChildren();
      game.cuts?.forEach((start,i)=>{
        const button=document.createElement('button');
        button.textContent='Play '+(i+1);
        button.setAttribute('aria-label','Replay possession '+(i+1));
        button.onclick=()=>seek(start,true);
        cuts.append(button);
      });
      const [mins,secs]=game.start.split(':').map(Number);
      offset=mins*60+secs;
      total=0;results=[];report=null;taskIndex=0;reading=game.tasks[0];
      phase='watch';pick=new Set();point=cursor=dragging=null;
      ceiling=game.cuts?reading.at:game.tasks.at(-1).at;
      $('.ma-score strong').textContent=game.score.join(' : ');
      field.classList.remove('ma-active');
      options();resetOverlay();
      field.setAttribute('aria-label','Match analysis pitch');
      if(!restore(saved[code(n)])){seek(0);track()}
      jump();
    }
    const levels={guided:'Guided',recognize:'Recognize',analyze:'Analyze'};
    function watchPanel(){
      const cut=game.cuts?.[taskIndex]||0;
      const started=playing||pos>cut;
      const seconds=Math.round((ceiling-cut)*STEP);
      const skip=taskIndex?'Skip to the read':'Skip to the first read';
      const heading=game.cuts?['What is the plan?','What changed?','How will they adapt?'][taskIndex]:'Read the game';
      const instructions=game.cuts?
        ['Compare three possessions from the same match. Predict the next touch, then watch for a response.',
         'Watch the same situation a few minutes later. Which player is doing something different?',
         'Test your first idea against this new shape. Is the same option still open?'][taskIndex]:
        'Yellow attack right. Red attack left. Follow one team away from the ball. What are they trying to do?';
      panel.innerHTML=`
        <div class="ma-label">${game.cuts?'Possession '+(taskIndex+1)+' of 3':'Watch'} · ${seconds}s <span>${index+1} / ${games.length}</span></div>
        <h2>${heading}</h2>
        <p>${instructions}</p>
        <button class="primary ma-watch">${playing?skip:icon('play')+(started&&pos<ceiling?' Resume':game.cuts?' Watch possession '+(taskIndex+1):' Watch the match')}</button>
        ${started&&!playing?'<button class="ma-clue">'+skip+'</button>':''}
        ${taskIndex?'':`<label class="ma-level">This match<select aria-label="Help for this match">${Object.entries(levels).map(([v,label])=>`<option value="${v}"${v===level?' selected':''}>${label}</option>`).join('')}</select></label>`}
        <div class="ma-note" id="ma-instructions">${level==='guided'?'Detailed prompts point out what to watch.':level==='recognize'?'Shorter prompts. Ask for a hint if you need one.':'Make three reads on your own. Explanations follow in the report.'} ${game.cuts?'Yellow attack right. Red attack left.':'You can pause or replay.'}</div>`;
      $('.ma-watch').onclick=()=>playing||pos>=ceiling?ask(taskIndex):toggle();
      if(started&&!playing)$('.ma-clue').onclick=()=>ask(taskIndex);
      if(!taskIndex)$('.ma-level select').onchange=e=>{level=e.target.value;checkpoint();watchPanel()};
    }
    function watch(n){
      phase='watch';taskIndex=n;reading=game.tasks[n];
      ceiling=reading.at;pick=new Set();point=cursor=dragging=null;
      field.setAttribute('aria-label','Match analysis pitch');
      resetOverlay();seek(game.cuts[n],!matchMedia('(prefers-reduced-motion: reduce)').matches);
      jump();track();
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
      if(pos>=ceiling)seek(review()?Math.max(0,reading.at-2):game.cuts?.[taskIndex]||0,true);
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
          if(phase==='watch')ask(taskIndex);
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
      const part=segment(),start=game.cuts?.[part]??0;
      const now=clock(offset+part*154+(pos-start)*STEP);
      if(clips)for(const [i,b] of Array.from($('.ma-cuts').children).entries()){
        b.disabled=game.cuts[i]>ceiling;
        if(b.getAttribute('aria-current')!==String(i===part))b.setAttribute('aria-current',String(i===part));
      }
      if($('time').textContent!==now)$('time').textContent=now;
      slider.value=pos;
      slider.style.setProperty('--played',pos/ceiling*100+'%');
      $('.ma-time').textContent=clock(pos*STEP);
      const stop=onMoment(),task=reading;
      const pausedOnKey=!playing&&Math.abs(pos-ceiling)<.02;
      // Hold the last frame at a cut. Interpolating through the restart
      // would show players teleporting and the ball crossing the entire field.
      let sequence=clips?clips[part]:frames,time=Math.min(pos-start,sequence.length-1);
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
    // A hypothesis is for reflection, never a keyword test. Keep it on this
    // device only while a match is unfinished and render it as plain text.
    const noteLabels=['What are they trying to do?','','Would you change your plan?'];
    function noteField(n){
      if(n===1||level==='guided'&&!game.cuts)return '';
      return `<details class="ma-theory"${notes[n]?' open':''}>
        <summary>${n?'Revise my plan':'Note my theory'} · optional</summary>
        <label>${noteLabels[n]}<textarea rows="2" maxlength="220" placeholder="${n?'My response would be…':'I think they want to…'}"></textarea></label>
        <div>Compare in the report. Private, unscored and cleared when you leave the finished match.</div>
      </details>`;
    }
    function ask(n,choice={},at){
      taskIndex=n;reading=game.tasks[n];phase='question';
      pick=choice.pick||new Set();point=choice.point||null;cursor=dragging=null;keyboardIndex=-1;
      ceiling=reading.at;
      field.classList.add('ma-active');
      const {type}=reading;
      const guided=level==='guided'||hints[n];
      const direct=game.cuts&&type==='forecast'?reading.question+' '+forecastPrompt:reading.prompt;
      const short=type==='forecast'?forecastPrompt:reading.question||questions[index][n];
      const heading=guided?action[type]:level==='recognize'?{...action,zone:'Mark the space'}[type]:
        ['What is the plan?',game.cuts?'What changed?':'Find the evidence','What comes next?'][n];
      panel.innerHTML=`
        <div class="ma-label">${game.cuts?'Possession':'Read'} ${n+1} of 3 · ${hints[n]?'Hint used':levels[level]} <span>${total} / 6 points</span></div>
        <h2>${heading}</h2>
        <p class="ma-prompt">${guided?direct:short}</p>
        <div class="ma-entry" id="ma-instructions"></div>
        <button class="ma-check primary"></button>
        <div class="ma-mini">
          <button class="ma-clue">${icon('replay')} Replay${game.cuts?'':' lead-up'}</button>
          ${guided?'':'<button class="ma-hint">Hint</button>'}
          <button class="ma-clear">Clear</button>
        </div>
        ${noteField(n)}`;
      const note=$('.ma-theory textarea');
      if(note){
        note.value=notes[n];
        note.oninput=()=>{notes[n]=note.value;checkpoint()};
      }
      $('.ma-clue').onclick=()=>seek(game.cuts?.[n]??Math.max(0,reading.at-2),true);
      if(!guided)$('.ma-hint').onclick=()=>{hints[n]=true;ask(n,{pick,point})};
      $('.ma-clear').onclick=()=>ask(n);
      $('.ma-check').onclick=()=>onMoment()?submit():seek(reading.at);
      if(type==='shirt'||type==='line')field.setAttribute('aria-label','Select shirts. Use arrow keys to cycle players and Space to choose.');
      else field.setAttribute('aria-label','Select position. Use arrow keys to adjust.');
      pickLabel();seek(at??ceiling);jump();track();
    }
    function pickLabel(){
      $('.ma-entry').textContent=pick.size?[...pick].map(name).join(' · '):point?(reading.type==='fix'?'Shirt moved. ':'Position marked. ')+'Tap to adjust.':hint[reading.type];
    }
    function select(id){
      if(!id)return;
      if(pick.has(id))pick.delete(id);
      else {if(reading.type==='shirt')pick.clear();pick.add(id)}
      cursor=null;pickLabel();render();checkpoint();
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
    field.onpointerup=field.onpointercancel=field.onlostpointercapture=()=>{
      if(dragging!==null)checkpoint();
      dragging=null;
    };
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
    function judge(task,pick,point){
      const score=grade(task,pick,point);
      const alt=point&&task.other&&distance(task.other,point)<Math.min(distance(task.to,point),7.5);
      const result=score===2?'Good read':alt?'Viable alternative':score?'Close':'Missed this one';
      return {point,pick,score,result,alt};
    }
    function submit(){
      if(!question()||results.length!==taskIndex)return;
      const answer=judge(reading,pick,point);
      const score=answer.score;
      total+=score;
      results.push(answer);
      TouchUI.chime(score===2?'correct':score?'close':'miss');
      if(taskIndex===2){
        delete saved[code(index)];
        delete saved.last;
        persist();
        const assisted=level!=='analyze'||hints.some(Boolean);
        const unaidedScore=results.reduce((sum,r,i)=>sum+(hints[i]||level!=='analyze'?0:r.score),0);
        report=api.complete({id:code(index),score:total,max:6,title:game.title,
          assisted,independent:!assisted,extended:!!game.cuts,unaidedScore});
        options();
      }
      reveal(taskIndex);
      checkpoint();
    }
    function reveal(i){
      const phaseBefore=phase;phase='review';reading=game.tasks[i];
      const item=results[i];point=item.point;pick=item.pick;
      const forecast=reading.type==='forecast';
      field.classList.remove('ma-active');
      ceiling=reading.at+(forecast?1:0);
      const complete=results.length===game.tasks.length;
      const current=!complete||phaseBefore==='question';
      const held=level==='analyze'&&!complete;
      const desc=pick.size?(item.score===2?'You found '+reading.targets.map(name).join(', ')+'.':'You chose '+[...pick].map(name).join(', ')+'. Look for '+reading.targets.map(name).join(', ')+'.'):
        reading.type==='fix'?'Blue marks your position. Green shows the suggested cover.':'Blue marks your read. Green shows the example.';
      panel.innerHTML=`
        <div class="ma-label">Read ${i+1} of 3 <span>${hints[i]?'Hint used':held?'Analyze':action[reading.type]}</span></div>
        <h2 class="ma-earned-${item.score}">${item.result} · ${item.score}/2</h2>
        <p>${held?'Keep your theory in mind. Compare it with the full explanation after the third read.':(item.alt?reading.reason+' ':'')+reading.why}</p>
        <button class="ma-next primary">${!current?'Back to report':i===2?'View match report':game.cuts?'Next possession':'Next read'} ${icon('arrow')}</button>
        <button class="ma-clue">${icon('replay')} Replay the evidence</button>
        <div class="ma-note" id="ma-instructions">${desc}</div>`;
      $('.ma-clue').onclick=()=>seek(Math.max(0,reading.at-2),true);
      $('.ma-next').onclick=()=>{
        if(!current||i===2)summary();
        else if(game.cuts)watch(i+1);
        else ask(i+1);
      };
      resetOverlay();seek(forecast&&!matchMedia('(prefers-reduced-motion: reduce)').matches?reading.at:ceiling,forecast);jump();
    }
    function summary(){
      phase='summary';
      reading=game.tasks.at(-1);
      ceiling=reading.at+1;point=results.at(-1).point;pick=results.at(-1).pick;
      resetOverlay();seek(ceiling);
      const next=games.map((_,i)=>(i+index+1)%games.length).find(i=>!api.previous(code(i)))??(index+1)%games.length;
      const finished=games.filter((g,i)=>api.previous(code(i))).length;
      panel.innerHTML=`
        <div class="ma-label">Match report <span>${total} / 6 points${report?.earned?' · +'+report.earned+' XP':''}</span></div>
        <h2>${game.title}</h2>
        <div class="ma-summary-help">${level==='analyze'&&!hints.some(Boolean)?'Independent read':levels[level]+(hints.some(Boolean)?' · Used hints':' · With prompts')}</div>
        <div class="ma-comparison"></div>
        <div class="ma-label">Watch it live</div>
        <p id="ma-instructions">${game.live}</p>
        <button class="ma-next primary">Next match ${icon('arrow')}</button>
        <div class="ma-mini"><button class="ma-retry">${icon('replay')} ${game.cuts?'Try a variation':'Retry'}</button><button class="ma-another">Next match ${icon('arrow')}</button></div>
        <div class="ma-recaps">
          <div class="ma-label">Review your decisions</div>
          ${game.tasks.map((t,i)=>`<button><span>${action[t.type]}</span><b class="ma-earned-${results[i].score}">${results[i].score}/2</b>${icon('chevron')}</button>`).join('')}
        </div>
        <small>${report?.rankUp?'Promoted to '+report.rankUp+' · ':''}${finished} of ${games.length} matches reviewed</small>`;
      const comparison=$('.ma-comparison');
      for(const [i,label] of [[0,'Your first read'],[2,'Your revised plan']]){
        if(!notes[i].trim())continue;
        const title=document.createElement('strong'),note=document.createElement('p');
        title.textContent=label;
        note.textContent=notes[i];
        comparison.append(title,note);
      }
      if(level==='analyze'||game.cuts||notes.some(Boolean)){
        const title=document.createElement('strong'),explanation=document.createElement('p');
        title.textContent=game.cuts?'What changed':'The tactical idea';
        explanation.textContent=game.tasks.map(t=>t.why).join(' ');
        comparison.append(title,explanation);
      }
      const another=()=>begin(next);
      if(!api.next?.($('.ma-next'))){
        $('.ma-next').onclick=another;
        $('.ma-another').remove();
      }else $('.ma-another').onclick=another;
      $('.ma-retry').onclick=()=>begin(index);
      panel.querySelectorAll('.ma-recaps button').forEach((b,i)=>b.onclick=()=>reveal(i));
      jump();
    }
    chooser.onchange=()=>begin(+chooser.value);
    const chosen=games.findIndex((_,i)=>code(i)===api.segment);
    const fresh=games.findIndex((_,i)=>!api.previous(code(i)));
    const recent=Number.isInteger(saved.last)&&games[saved.last]?saved.last:Math.max(0,fresh);
    begin(chosen>=0?chosen:recent);
    raf=slot(tick);
    return ()=>{
      checkpoint();
      document.removeEventListener('visibilitychange',pauseWhenHidden);
      window.removeEventListener('pagehide',checkpoint);
      cancelAnimationFrame(raf);camera.dispose();
    };
  }
  return {open,games,build,grade,variant,assistance};
})();
