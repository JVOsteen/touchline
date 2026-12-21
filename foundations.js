// Original teaching sequences. Each freeze has two continuations.
// Shirt codes are positions on a normalized 100 by 68 pitch, with yellow going right.
window.foundationsExtra=(()=>{
  const refs={
    "half": "https://learning.coachesvoice.com/cv/half-spaces-football-tactics-explained/",
    "spare": "https://learning.coachesvoice.com/cv/overloads-football-tactics-explained-guardiola-liverpool-messi/",
    "third": "https://learning.coachesvoice.com/cv/third-man-runs-football-tactics-explained-gasperini-guardiola/",
    "angles": "https://www.fifatrainingcentre.com/en/game/tournaments/olympic-football-tournament/2024/men/usa-methodical-build-up.php",
    "width": "https://www.fifatrainingcentre.com/en/game/game-insights/using-wide-areas.php",
    "between": "https://www.fifatrainingcentre.com/en/game/tournaments/u20fwwc/group-stage-review/receiving-between-lines.php",
    "block": "https://www.fifatrainingcentre.com/en/fwc2022/technical-and-tactical-analysis/controlling-the-game-without-the-ball--the-mid-block-and-compactness.php",
    "cut": "https://www.fifatrainingcentre.com/en/game/tournaments/2023-u20-fwc/defending-cut-back-crosses.php",
    "morocco": "https://www.fifatrainingcentre.com/en/game/game-analysis/world-class-tactics/morocco--control-without-possession.php",
    "press": "https://www.fifatrainingcentre.com/en/game/tournaments/fcwc/2025/team-analyses/increased-use-of-high-press-and-pressing-strategies.php",
    "counter": "https://www.fifatrainingcentre.com/en/game/game-analysis/transition-to-attacking/the-counter-attack.php",
    "ahly": "https://www.fifatrainingcentre.com/en/game/game-insights/al-ahlys-counter-attack.php",
    "regain": "https://www.fifatrainingcentre.com/en/game/game-analysis/transition-to-defending/regaining-possession-high-up-the-pitch.php",
    "delay": "https://www.fifatrainingcentre.com/en/practice/elite-sessions/transition-to-defending/defensive-transitions.php",
    "corner": "https://www.fifatrainingcentre.com/en/practice/elite-sessions/clubs-and-academies/german-academies/schalke-counter-attacking-from-a-corner.php"
};
  const formation=(yellow,red)=>Object.fromEntries([yellow,red].flatMap((row,k)=>
    row.split(' ').map((xy,i)=>[(k?'A':'H')+(i+1),xy.split(',').map(Number)])));
  const attack=formation('8,34 51,9 47,58 34,23 33,43 49,33 69,9 61,22 79,34 61,45 70,60',
                         '96,34 82,56 82,13 82,27 83,41 68,32 65,52 67,42 48,28 55,38 65,16');
  const build=formation('6,34 23,6 24,62 17,21 16,47 29,32 46,9 42,23 54,34 39,48 46,60',
                        '95,34 65,56 66,12 68,28 67,44 48,36 39,55 45,44 28,24 30,40 38,14');
  const block=formation('6,34 24,13 24,54 22,27 22,42 35,29 36,16 35,41 52,29 52,40 35,53',
                        '95,34 52,60 51,8 69,25 70,46 54,35 31,61 48,49 28,35 45,23 32,7');
  const box=formation('4,34 13,17 11,50 10,29 9,39 20,25 25,11 22,43 46,32 32,35 25,54',
                      '94,34 40,59 41,7 57,23 56,44 41,35 18,60 29,46 16,34 27,22 21,9');
  const changes=s=>Object.fromEntries(s?s.split(' ').map(atom=>{
    const [shirt,x,y]=atom.split(',');
    return [shirt,[Number(x),Number(y)]];
  }):[]);
  const frame=(ball,positions='')=>({ball,move:changes(positions)});
  function scene(title,topic,phase,ref,example,base,ball,setup,build,finish,alternate,
                 focus,question,why,adjustment,secondQuestion,trade,watch){
    const start={...base,...changes(setup)};
    const answer=finish[0].move[finish[0].ball];
    const url=refs[ref],source=url.includes('coachesvoice')?'The Coaches’ Voice':'FIFA Training Centre';
    return {title,topic,phase,source,url,example,start,ball,build,finish,alternate,answer,
            focus,question,why,adjustment,secondQuestion,trade,watch};
  }
  const b='Build-up',f='Final third',d='Out of possession',t='Transition';
  return [
    // Read space
    scene('The widest shirt','Width stretches a narrow block',f,'width',
      'FIFA’s wide play analysis pairs the winger’s position with the fullback’s response. A wide player can create an opening before touching the ball.',
      attack,'H5','H7,65,12 A3,81,20',[
        frame('H6','H6,51,37 A10,56,40 A6,66,36 H7,68,8'),
        frame('H4','H4,41,24 A9,49,32 H7,72,5 A11,65,21'),
        frame('H2','H2,56,13 A3,80,21 A11,63,19 H7,76,4 H8,62,26')
      ],[frame('H7','H7,82,5 A3,82,16 H9,81,34'),frame('H7','H7,89,9 A3,85,14 H9,87,30')],
      [frame('H2','A3,79,8 A11,63,14 A4,83,23 H8,66,24'),frame('H8','H8,72,22 A11,66,15 H9,81,36')],
      'Look at yellow #7 near the touchline. Does red #3 stay close to the center backs or go out to meet the winger?',
      'Where can yellow get beyond the first defender without passing through the crowd?',
      'Red #3 stays narrow to protect the middle. Yellow #7 keeps the pitch wide enough to receive outside both #3 and #11. Coming closer to the ball would let #11 guard two players at once.',
      'Red #3 gets out early and #11 presses the ball',
      'Which space has opened inside the two wide defenders?',
      'When #3 moves out, the gap back to #4 grows. Yellow #8 can receive in that gap. The winger has changed the play without receiving a pass.',
      'Pause as a fullback gets the ball. Compare the distance from the opposing fullback to the winger and to the nearest center back. Which gap grew?'),
    scene('A seam appears','The half-space between wing and center',f,'half',
      'The Coaches’ Voice describes the inside channels in a five-lane attack. Guardiola’s teams have occupied those lanes with several different positions.',
      attack,'H6','H7,74,4 A3,80,9 H10,62,37',[
        frame('H8','H8,58,21 A11,63,14 H10,70,40'),
        frame('H6','H6,55,30 A8,66,40 A6,66,28 H9,79,31'),
        frame('H8','H8,63,18 H7,77,5 A11,64,10 A4,82,26 H10,71,34')
      ],[frame('H10','H10,75,21 A6,69,30 A4,81,25'),frame('H9','H9,86,30 A4,79,23')],
      [frame('H8','A4,76,21 A6,70,27 A5,82,33 H9,78,36'),frame('H11','H11,78,62 A2,81,51')],
      'Imagine five strips running from goal to goal. Watch the strip between yellow #7 on the wing and #9 in the center.',
      'Where could a midfielder receive between the fullback and center back?',
      'This inside strip is a half-space. Yellow #7 occupies #3 outside and #9 keeps #4 near the middle. Yellow #10 enters between them with a view of goal and the wing.',
      'Red #4 steps into the seam and the defense slides across',
      'Where can a diagonal switch find a winger beyond the shift?',
      'Red #2 has narrowed to help #5. The long pass to #11 now has time to land. A slow series of short passes could let #2 get back out.',
      'Find the winger, then look one lane inside. Count how often another player arrives there just as the fullback moves out.'),
    scene('Behind their backs','Receiving between two lines',f,'between',
      'At the 2022 U-20 Women’s World Cup, FIFA highlighted Japan’s ability to receive between opposition units, including the movement of Maika Hamano.',
      attack,'H2','H10,58,42 A8,65,44 A6,66,28',[
        frame('H4','H4,43,22 A9,51,26 H8,60,18'),
        frame('H6','H6,54,34 A6,62,30 A8,64,44 H10,65,38'),
        frame('H6','H6,59,35 A6,62,27 A8,62,43 H10,70,39 A5,84,40')
      ],[frame('H10','H10,74,34 H9,80,28 A4,83,27'),frame('H10','H10,78,37 A5,82,41')],
      [frame('H6','A5,75,36 A4,81,32 A8,62,39 A2,81,53 H11,72,59'),frame('H11','H11,79,57 A2,82,51')],
      'Follow yellow #10 as the two red midfielders move toward the ball. Check how far the red back line follows.',
      'Where can yellow receive beyond midfield with room to turn?',
      'The midfielders step forward while the defenders hold. Yellow #10 slips behind the midfield line and stops short of the defenders. That separation gives #10 a second to turn.',
      'Red #5 steps out and #2 narrows to cover',
      'Where could yellow play around the defender who stepped out?',
      'Red #5 closes the central pocket, but #2 is now doing some of #5’s job. A diagonal pass to yellow #11 makes that cover run costly.',
      'At the moment of reception, ask whether the player can turn. A pass through a line matters much less if the receiver is immediately forced back.'),
    scene('Two against one','An overlap creates a choice',f,'spare',
      'The Coaches’ Voice uses the winger and overlapping fullback to explain why a supporting run can be as valuable as the pass itself.',
      attack,'H5','H3,53,61 H11,68,58 A7,62,47',[
        frame('H3','H3,57,60 A7,60,52 H11,70,56'),
        frame('H11','H11,72,55 A2,80,53 H3,64,64 A7,63,55'),
        frame('H11','H11,75,50 A2,80,51 H3,73,64 H10,65,46')
      ],[frame('H3','H3,85,61 A2,81,54 A7,69,57'),frame('H3','H3,91,55 A5,86,43 H9,87,35')],
      [frame('H11','A2,79,60 A7,68,56 H10,70,42 A8,65,38'),frame('H10','H10,77,42 A5,83,39 H11,78,51')],
      'Watch yellow #3 run past #11 on the outside. Red #2 is the only defender close enough to stop either player immediately.',
      'Red #2 follows the dribble inside. Where should the release go?',
      'An overlap takes a teammate around the outside of the ball carrier. Here #11 draws #2 away from the line and #3 runs into the space before #7 can recover.',
      'Red #2 turns early to cover the outside runner',
      'Where can a supporting midfielder now receive inside the winger?',
      'With the fullback pulled wide, #11 can connect with #10 inside. The threat of the overlap has created a route toward goal even though #3 never gets the ball.',
      'When two teammates run down one wing, check who the opposing fullback ends up facing. That tells you which half of the two-on-one is free.'),
    // Beat pressure
    scene('Step out of sight','Escaping a cover shadow',b,'angles',
      'FIFA’s analysis of the USA against New Zealand at the Paris Olympics shows how expanding the team’s shape created different passing angles.',
      build,'H1','H6,36,27 A9,28,25',[
        frame('H5','H5,14,46 A10,27,43'),frame('H1','A10,23,44 H6,35,27 A9,26,25'),
        frame('H4','H4,16,19 A9,24,22 H6,34,32 H2,27,5')
      ],[frame('H6','H6,33,36 A9,21,23'),frame('H10','H10,44,50 A8,47,45')],
      [frame('H4','A9,24,28 A10,28,37 H2,32,6 A11,41,17'),frame('H2','H2,37,7 A11,41,14')],
      'Draw a line from yellow #4 through red #9. The space hidden behind the presser is called the cover shadow.',
      'Where can a central teammate step sideways to get out of that shadow?',
      'Yellow #6 moves across the back of #9. The forward can still press #4 but can no longer intercept the diagonal to #6. Moving straight toward the ball would leave #6 hidden.',
      'Red #9 curves the approach to screen the new angle',
      'Which route is now visible around the outside of the press?',
      'Red #9 protects the center by approaching from inside. That leaves the pass to #2 open, although the touchline will limit #2’s next choice.',
      'Ignore the player running at the ball for a moment. Who disappears behind that run from the passer’s point of view?'),
    scene('Different heights','Staggering the midfield pair',b,'between',
      'FIFA’s study of receiving between units at the U-20 Women’s World Cup looks at what happens when a midfielder gets beyond the first line of pressure.',
      build,'H4','H6,33,31 H8,33,41 A6,47,30',[
        frame('H1','H4,17,17 A9,26,22 H8,35,42'),
        frame('H5','H5,19,49 A10,28,45 H6,27,36 H8,40,39'),
        frame('H6','H6,29,34 A10,29,41 A9,24,27 H8,41,37 A6,49,28')
      ],[frame('H8','H8,44,35 A8,46,43 H10,43,51'),frame('H9','H9,57,37 A5,63,44')],
      [frame('H6','A8,44,39 A6,44,30 H2,30,7 A11,39,20'),frame('H2','H2,36,8 A11,40,16')],
      'Yellow #6 comes closer to the defenders as #8 moves beyond the forwards. Watch the distance between the two midfielders.',
      'Where can the deeper midfielder find the higher one facing the next line?',
      'The two midfielders are staggered, one close and one high. The pass to #6 draws the forwards together. Receiving a line farther up lets #8 turn and play to #9.',
      'Red’s midfield stays close to the higher receiver',
      'Which wide player can receive a diagonal to the side opposite the first pass out?',
      'Two red midfielders converge around #8. The lower position of #6 still offers time to switch toward #2. Both midfielders coming short would have invited the whole press forward.',
      'When a team uses two holding midfielders, watch whether both come toward the same pass. Look for one checking short as the other edges beyond the forwards.'),
    scene('Take the free ground','Carrying to commit a presser',b,'third',
      'The Coaches’ Voice shows how advancing with the ball can force a defender to move before a combination through the vacated space.',
      build,'H3','H4,19,22 A9,36,29 A11,41,10 H8,41,21',[
        frame('H5','H5,20,44 A10,29,41'),frame('H4','H4,22,23 H6,32,36 A9,37,30'),
        frame('H4','H4,31,22 A9,35,25 H8,43,19 A11,41,8')
      ],[frame('H8','H8,47,17 A9,34,23'),frame('H7','H7,59,7 A3,63,13')],
      [frame('H4','A9,38,21 A11,42,15 H6,35,33 A10,30,45'),frame('H6','H6,43,37 A6,51,31')],
      'A center back is walking the ball into midfield. Look for the moment red #9 has to decide between pressing and guarding a pass.',
      'Where can #4 pass behind the forward who finally steps out?',
      'Yellow #4 uses the empty ground first. When #9 steps forward and inside, #8 can receive beyond the presser. An immediate pass would have given #9 time to slide across.',
      'Red #9 holds the passing lane and the winger narrows',
      'Which central support player now has room on the other side of #9?',
      'Red keep #8 covered but give #4 time to face inward. Yellow #6 slides across into the open diagonal. If #4 carries much farther, the space for that pass will shrink.',
      'Watch a center back carry beyond the usual defensive line. Name the opponent who breaks formation first, then find the player that opponent left.'),
    scene('Under the flight','Building for the second ball',b,'regain',
      'FIFA’s work on regaining possession emphasizes how positions taken before a turnover affect the contest immediately afterward.',
      build,'H4','H9,61,35 H8,46,25 H10,46,46 A4,66,32 A6,49,31',[
        frame('H1','A9,21,24 A10,22,43 H8,50,28 H10,49,45'),
        frame('H1','H1,9,33 A9,17,27 A10,19,39 H9,63,36 H8,54,26 H10,54,44'),
        frame('H9','H9,65,35 A4,67,33 H8,57,26 H10,57,44 A6,55,32 A8,53,41')
      ],[frame('H8','H8,61,24 A6,57,32'),frame('H7','H7,62,11 A3,66,15')],
      [frame('H9','A6,60,27 A8,55,35 H10,59,46'),frame('H10','H10,62,48 A5,68,40')],
      'The keeper goes long. Look past the aerial contest and compare the two midfielders arriving underneath yellow #9.',
      'Red #8 is covering the nearer side of #10. Where can #9 knock the ball toward support on the other side?',
      'Yellow #8 has run forward before the ball drops. That makes a short knockdown useful even with a defender tight to #9. Winning the first contact means little without support close enough for the second.',
      'Red #6 tracks #8 while #8 in red moves centrally',
      'Where is the other supporting run now clear of the contest?',
      'Yellow #10 delays and arrives outside the red midfield pair. #9 can now send the ball away from the pressure instead of trying to turn into #4.',
      'When the keeper looks long, count the shirts within a short pass of the target before the ball lands. Which team prepared for the bounce?'),
    // Defend as a unit
    scene('The invitation','Steering a mid-block toward the line',d,'morocco',
      'Morocco’s 2022 World Cup midfield often denied central progression and encouraged passes toward the flank, as FIFA’s tournament analysis explains.',
      block,'A5','H10,53,39 H9,52,25',[
        frame('A6','A6,58,36 H10,54,39 H9,53,28'),
        frame('A4','A4,64,23 H9,55,26 H7,39,18 H6,38,30'),
        frame('A4','A4,61,23 H9,56,25 H10,52,35 H7,41,20 A3,52,6 A10,44,26')
      ],[frame('A3','A3,47,6 H7,42,15'),frame('A3','A3,44,9 H7,40,12 H2,30,12')],
      [frame('A4','H7,46,10 H9,55,21 H6,37,32 A10,45,24'),frame('A10','A10,43,29 H6,38,31')],
      'Yellow are defending the middle third. Follow the two forwards and the midfielder nearest the ball as red circulate.',
      'Where are yellow inviting red to play while the central lanes stay closed?',
      'The two yellow forwards block the middle without chasing the center backs. Yellow #7 starts narrow and moves out as the ball travels to red #3. The touchline cuts down the receiver’s choices.',
      'Yellow #7 jumps out before the pass and #9 follows',
      'Where can red now find a teammate behind the early jump?',
      'The early jump closes the flank but leaves a diagonal to #10. A compact block needs a teammate to protect the space a presser leaves behind.',
      'Watch the first pass a defense allows on three possessions. If the same wide pass repeatedly triggers a coordinated sprint, the apparent gap may be deliberate.'),
    scene('A step behind','Pressure and cover',d,'block',
      'FIFA’s Qatar 2022 analysis shows Morocco pressing when France tried to break through its midfield block. The defenders behind the press made those jumps possible.',
      block,'A6','A10,44,24 A9,29,31',[
        frame('A3','A3,46,9 H7,37,14 H6,34,26'),
        frame('A10','A10,40,25 H6,35,26 H4,25,30'),
        frame('A10','A10,37,24 H6,33,24 H4,27,28 H5,25,40 A9,31,31 A11,31,9')
      ],[frame('H4','H4,30,27 A9,32,32 H6,33,23'),frame('H8','H8,36,38 A10,34,28')],
      [frame('A10','H4,31,22 H6,33,25 H5,22,42 H7,39,17 A8,44,44'),frame('A8','A8,34,43 H8,38,37')],
      'Yellow #6 presses red #10. Which yellow defender is behind that challenge and slightly inside it?',
      'Red try to slip a pass toward #9. Where can yellow cut it out?',
      'The first player applies pressure. The second supplies cover. Yellow #4 stays deeper than #6 and can intercept the pass that beats the first challenge.',
      'Yellow #4 charges into the same challenge as #6',
      'Red switch away from both players. Where can the far midfielder receive?',
      'Two defenders facing the same opponent leave less cover behind them. Red #8 moves beyond yellow #8 on the far side before the line can recover.',
      'As one defender steps out, locate the next defender behind them. Could that player stop the next pass if the first defender is beaten?'),
    scene('The far fullback','Tucking in on the weak side',d,'cut',
      'FIFA’s U-20 World Cup study of defending deliveries shows why several defenders must divide the goalmouth and the space behind the first challenge.',
      box,'A6','A7,18,51 A11,18,8 H3,13,51',[
        frame('A3','A3,29,5 H2,15,13 H3,12,47 A7,16,49'),
        frame('A11','A11,13,7 H2,12,14 H4,9,25 H3,10,46 A7,13,46'),
        frame('A11','A11,7,12 H2,10,15 H4,7,26 H5,8,35 H3,9,43 A7,11,47 A9,13,31')
      ],[frame('H3','H3,6,40 A7,9,44 H5,7,34'),frame('H8','H8,20,49 A8,26,46')],
      [frame('A11','H3,12,56 A7,10,43 A10,22,24 H6,17,30 H5,7,42 H4,9,33'),frame('A10','A10,16,21 H4,10,31')],
      'Follow yellow #3 on the side away from the ball. The weak side is the side the attack has temporarily left alone.',
      'A deep cross is coming. Where can the far fullback meet it before red #7?',
      'Yellow #3 leaves the touchline to protect the far post. The center backs can now defend the first runners without also having to reach the last one.',
      'The far fullback stays wide and both center backs slide across to cover',
      'Which runner can take a shorter pass behind the sliding defense?',
      'Yellow #5 has taken over the far post from #3, pulling #4 across too. Red #10 can now attack the space the defenders left near the front of the box.',
      'Watch the fullback on the edge of the TV picture. As the attack reaches the byline, does that player follow a runner inside or stay near the wing?'),
    scene('Time to look up','Dropping when pressure disappears',d,'block',
      'FIFA’s report on compactness at Qatar 2022 examines both the distance between team lines and the depth opponents can attack behind a block.',
      block,'A4','A9,29,32 A7,35,57 H3,23,52',[
        frame('A6','A6,54,33 H9,50,30 H10,51,41'),
        frame('A5','A5,62,44 A7,31,56 A9,27,31 H10,53,38'),
        frame('A8','A8,46,50 H11,37,57 H8,37,39 H3,19,50 H5,19,42 H4,19,29 H2,21,15')
      ],[frame('H3','H3,14,51 A7,20,55 H5,16,44'),frame('H5','H5,15,38 A9,21,32')],
      [frame('A8','H3,26,53 H5,24,41 H4,24,30 H2,25,14 A7,29,55 A9,26,32'),frame('A9','A9,12,32 H4,20,27')],
      'Red #8 receives with time and space. Compare the first steps of the yellow back four with the runs of red #7 and #9.',
      'Red try the channel behind the fullback. Where can yellow arrive first?',
      'When nobody can hurry the passer, yellow drop together. #3 gains a head start and meets the ball before #7. Dropping also creates room for a shorter pass in front.',
      'The line steps forward while the passer remains free',
      'Red #9 times a central run from in front of the defenders. Where can the pass land?',
      'A high line shortens the distance to midfield but needs pressure on the pass. Red #9 starts onside and accelerates while the defenders are still stepping up.',
      'Check whether the passer can look up. Then watch for all four defenders to step or drop together. A different decision by one player changes the entire line.'),
    scene('Guard the first gap','Defending the near-post corridor',d,'cut',
      'FIFA highlighted Brazil keeper Mycael’s starting position and cooperation with his defenders against cutbacks at the 2023 U-20 World Cup.',
      box,'A8','A7,20,58 H3,14,54 A9,15,39 A10,21,28',[
        frame('A2','A2,31,62 H11,28,56 H8,21,46'),
        frame('A7','A7,12,59 H3,11,53 H5,9,42 A9,12,38'),
        frame('A7','A7,6,53 H3,9,51 H5,7,42 H1,3,37 A9,10,36 H4,8,29')
      ],[frame('H5','H5,6,39 A9,9,35 H1,3,36'),frame('H2','H2,19,19 A11,30,10')],
      [frame('A7','H5,10,36 H3,8,48 H1,3,34 A9,14,36 A10,18,27 H6,23,24'),frame('A10','A10,17,25 H4,9,28')],
      'Watch the yellow keeper and #5. One must protect the goal while the other cuts off the low ball across it.',
      'Where should the first defender intercept the low delivery?',
      'Yellow #5 blocks the path across the six-yard area. The keeper can stay set behind that screen. Both going to the ball would leave the middle dependent on a single challenge.',
      'Yellow #5 follows the striker and #3 closes the low lane',
      'The winger pulls the ball back beyond the defenders. Where can the late midfielder arrive?',
      'The low ball across goal is covered, but #10 is free beyond the attention of the defenders facing their own goal. Tracking the striker alone is insufficient.',
      'On a byline entry, pause before the cross. Identify who protects the post, who blocks the pass across goal and who checks the arriving midfielder.'),
    scene('The second wave','Tracking the cutback runner',d,'cut',
      'FIFA’s analysis of cutbacks in the 2023 U-20 World Cup treats covering different angles of delivery as a coordinated task for the defending team.',
      box,'A3','A11,18,6 A8,30,40 A10,26,27 H8,26,43',[
        frame('A11','A11,14,8 H2,14,14 A10,20,23 H6,21,29'),
        frame('A11','A11,8,11 H2,11,13 A8,24,39 H8,22,43 H4,9,26'),
        frame('A11','A11,5,15 H2,8,17 A8,19,38 H8,17,41 H5,9,36 A9,12,31')
      ],[frame('H8','H8,15,37 A8,18,38 H5,8,35'),frame('H10','H10,32,31 A6,38,34')],
      [frame('A11','H8,10,42 H5,7,38 H6,10,27 A8,20,38 H4,6,25 A10,20,23'),frame('A10','A10,18,21 H8,11,42')],
      'Leave the nearest defender out of your scan. Watch the race between the two number eights arriving from midfield.',
      'Where can the recovering yellow midfielder step across the cutback?',
      'Yellow #8 stops short of the back line and gets between the ball and the late arrival. The defenders already protect the goalmouth. This second line protects the pass backward.',
      'Yellow #8 retreats all the way alongside the defenders',
      'Where can a second red midfielder receive a short pass back toward the near corner of the box?',
      'All the defenders end up at the same depth. A short backward pass takes most of them out of the play and gives red #10 a view of goal. Red #8 stays deeper to collect a clearance.',
      'After a cutback chance, rewind to when the winger entered the box. Which midfielder saw the late runner, and which watched only the ball?'),
    // React to turnovers
    scene('Before the recovery','The first pass out of a low block',t,'ahly',
      'FIFA’s analysis of Al Ahly shows how the roles players hold while defending deep can prepare a counter before the team wins the ball.',
      box,'A3','H9,48,31 H7,29,10 A11,20,15 A3,37,7',[
        frame('A11','A11,17,16 H2,13,18 H7,32,12 A3,32,6'),
        frame('A10','A10,23,23 H6,20,26 H9,48,27 A4,56,26'),
        frame('H6','H6,23,26 A10,21,21 H7,38,11 A3,29,7 H9,47,30')
      ],[frame('H7','H7,50,9 A3,34,8 A4,55,21'),frame('H7','H7,61,13 A4,58,18 H9,54,30')],
      [frame('H6','A3,43,9 A4,54,18 A6,39,30 H9,49,34'),frame('H9','H9,49,38 A5,55,43')],
      'As yellow defend, find the red fullback who is ahead of the ball. Watch the space behind that player as yellow recover it.',
      'Where can the first forward pass release a runner outside?',
      'Yellow #7 has already started moving as #6 wins the duel. Red #3 is still on the wrong side of the ball. Playing early makes the recovery distance count.',
      'Red #3 holds back and the center back slides across',
      'With the outside run covered, where can the high striker receive to feet?',
      'The wide counter is gone. Yellow #9 offers an outlet between the two center backs and can wait for support rather than sprint into a covered channel.',
      'Before a turnover, identify one player who could receive the first forward pass. See whether the team looks for that player more than once.'),
    scene('Run away from help','Splitting defenders on a break',t,'counter',
      'FIFA’s analysis of counterattacks describes breaking quickly from opponents’ advanced positions and using the space left during their recovery.',
      block,'A8','H9,54,28 H11,40,53 A5,63,44 A4,65,27 A2,48,62',[
        frame('A6','A6,48,37 H10,52,41 H8,41,39 H11,44,54'),
        frame('H8','H8,46,39 A6,49,35 H9,57,30 H11,50,56'),
        frame('H10','H10,57,41 A5,65,41 A4,65,30 H9,62,25 H11,59,57')
      ],[frame('H11','H11,72,58 A5,68,47 H9,66,27'),frame('H9','H9,80,33 A4,74,28 A5,74,46')],
      [frame('H10','A5,65,54 A4,67,37 H9,63,23 H11,63,58'),frame('H9','H9,76,22 A4,70,33')],
      'Yellow break three against two. Look at the space between #9 and #11 and the first defender who moves toward the carrier.',
      'If both defenders stay near the middle, where is the wider runner heading?',
      'Yellow #11 runs away from the ball, stretching the last pair. #10 can pass beyond the defender and give the wide player time to look back inside.',
      'Red #5 tracks the wide run while #4 protects the carrier’s route',
      'Which runner can attack the opposite side of the remaining center back?',
      'Red #4 cannot cover both the dribble and #9’s run. The early diagonal releases #9 before the trailing midfielders can get back into the play.',
      'On a three-against-two break, watch the runners first. Do they force the last defenders apart or run down the same corridor?'),
    scene('Slow the break','Delay until the recovery run arrives',t,'delay',
      'In a FIFA training session, Abdallah Idrissi works on how to recover team shape when possession is lost while building from the back.',
      build,'H3','H5,24,41 H4,23,29 H8,40,27 H6,37,36 A10,35,46 A9,31,30 A7,41,60',[
        frame('H10','H10,37,51 A10,34,47 A7,36,58 H3,30,63'),
        frame('A10','A10,34,49 H10,38,52 H5,26,44 H6,34,39'),
        frame('A10','A10,29,48 H5,22,42 A9,27,31 H4,21,28 A7,31,57 H6,31,39')
      ],[frame('A7','A7,23,58 H5,19,46 H6,26,41'),frame('A7','A7,16,54 H5,14,48 H6,22,45 H3,22,60')],
      [frame('A10','H5,26,52 H4,19,27 A9,24,34 H6,32,39'),frame('A9','A9,15,38 H4,15,30')],
      'Yellow lose the ball. #5 retreats on an angle, keeping the center protected while #6 sprints back.',
      'Where is red being steered as the defender buys time?',
      'Yellow #5 protects the shortest path to goal. Red can advance to #7 outside, but the extra pass gives #6 time to recover and protect the inside route.',
      'Yellow #5 tries to win the ball on the outside',
      'Where can red find a central runner behind the challenge?',
      'Red #9 bends into the space #5 left. Yellow #4 is too far across to cover and #6 has not recovered. A challenge only helps if the ball or the space behind it is secured.',
      'Watch the first defender after a loss. Count the recovering shirts between ball and goal when that defender first engages and again two seconds later.'),
    scene('Wait for the step','Fixing the last defender on a counter',t,'spare',
      'The Coaches’ Voice explains why two attackers can use the same supporting run either to receive or to draw a defender away from the ball.',
      block,'A10','A5,64,39 A4,50,20 A2,46,60 A3,42,8 H9,53,31 H10,52,46',[
        frame('H6','H6,40,26 A10,44,23 H9,56,31 H10,56,49'),
        frame('H9','H9,60,32 H10,59,48 A5,67,40 A4,51,24'),
        frame('H9','H9,68,34 H10,68,50 A5,73,36 A4,57,24')
      ],[frame('H10','H10,81,50 A5,75,37 H9,73,34'),frame('H10','H10,88,43 A1,91,38 A5,81,38')],
      [frame('H10','A5,73,47 H10,69,50 A4,60,24 H9,71,34'),frame('H9','H9,81,31 A5,76,43 A1,91,34')],
      'Yellow have two attackers against one covering defender. Watch when red #5 finally turns toward a runner.',
      'The defender steps toward the ball. Where can the second attacker receive beyond that step?',
      'By carrying first, #9 makes #5 choose. #10 stays level until the pass and then accelerates outside. Passing earlier would have let the defender simply shift across.',
      'Yellow pass early and red #5 moves across to challenge the receiver',
      'Where can a first-time return pass release the original ball carrier?',
      'The early pass lets #5 get across to #10. A quick return uses that shift to release #9 centrally before #4 recovers. An extra touch would cost #10 that passing window.',
      'During a two-on-one, focus on the covering defender’s hips. Which way did the defender turn just before the attacker chose to pass or carry?'),
    scene('On the clearance','Building a counter from a defensive corner','Set pieces','corner',
      'FIFA’s Schalke academy feature looks at preparing the goalkeeper for a counterattack immediately after a corner.',
      box,'A11','A11,1,2 A9,8,32 A4,12,27 A5,14,40 A2,45,48 A3,39,14 H6,14,24 H10,21,33 H9,45,34 H7,25,16',[
        frame('A11','A4,9,24 A9,7,35 H4,10,28 A5,11,42 H7,26,17'),
        frame('H1','H1,6,30 H7,30,12 A3,34,17 H9,46,31 A6,36,30'),
        frame('H1','H1,12,31 H7,37,10 A3,32,19 A2,51,43 H9,49,34 H11,34,55')
      ],[frame('H7','H7,50,9 A3,39,16 H9,50,35'),frame('H7','H7,62,14 A2,56,39 H9,56,33')],
      [frame('H1','A3,44,12 A2,47,31 A6,40,25 H11,39,54'),frame('H11','H11,49,57 A7,28,60')],
      'The yellow keeper claims the corner. Scan the two red players left back and the runners moving toward opposite touchlines.',
      'Which side can the keeper release beyond the player who moved toward the clearance?',
      'Red #3 advances to compete for a loose ball. A clean catch changes the problem immediately. Yellow #7 is already running beyond #3 when the keeper looks up.',
      'Red #3 drops early and #2 moves inside to mark the striker',
      'Which runner is free outside the revised cover?',
      'Yellow #11 exits the far side while #2 stays near #9. The keeper can reach the free wing directly, but waiting for more teammates would also let red recover.',
      'At the next corner, find the two deepest outfield players on the attacking team. Which one steps up if the delivery falls short? Who covers if the keeper catches it?'),
    scene('Four minutes left','Choosing security or speed after a regain','Game management','regain',
      'FIFA’s analysis of high regains stresses the importance of defensive balance before possession changes. The two scorelines here test how that balance affects the first pass.',
      attack,'H8','H3,48,57 H2,65,8 A9,42,27 A10,51,44 H6,53,37 H10,61,43',[
        frame('A6','A6,65,30 H8,60,27 H9,75,32 H7,72,8'),
        frame('A8','A8,60,41 H10,57,44 A10,46,42 A9,43,26'),
        frame('H10','H10,58,42 A8,62,41 H6,51,34 H3,44,58 H11,73,58 A2,80,54')
      ],[frame('H3','H3,41,57 A10,45,45 H6,50,37'),frame('H5','H5,31,45 H2,54,11 H6,45,36')],
      [frame('H10','H11,75,58 H9,78,33 H3,50,57 A2,77,48 A5,81,40'),frame('H11','H11,86,60 A2,80,54')],
      'Yellow lead by one in the 86th minute. A regain has left both red forwards high. Find the teammate who can secure the ball outside their reach.',
      'Where can yellow recycle on the near flank and give the advanced fullback time to get back?',
      'Yellow #3 is outside the red forwards and behind the press. The return to #5 gives #2 time to recover. Losing an ambitious forward pass would leave two isolated center backs against two forwards.',
      'Replay the regain with yellow a goal down and red #2 moving inside',
      'Which run can yellow now reward before the fullback recovers?',
      'The open lane beyond #2 makes an early pass to #11 worth the risk when time is short. Yellow #3 is still available for cover, but a turnover now leaves more ground to defend.',
      'Compare the first pass after regains before and after a goal. Track how many teammates go ahead of the ball and how many stay close enough to stop a counter.')
  ];
})();
