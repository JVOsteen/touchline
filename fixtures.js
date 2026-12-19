// Positions are measured from the halfway line to the goal, on a 100 by 70 board.
// The first player in possession starts the move. Defensive phases attack the same goal.
window.fixtures = [
  {
    title: 'Break the block', minute: 78, score: [1, 1], opponent: 'Northport', passes: 3, runs: 2,
    team: [[8,25,41],[11,48,13],[9,71,30],[7,69,57],[6,19,61],[10,49,48]],
    rivals: [[5,78,17],[4,81,43],[3,57,31],[6,40,24],[2,66,40]],
    intro: 'Northport have packed the middle. You need one goal to win it.',
    hint: 'Look toward the bottom touchline. Get the ball to #7, then look inside for a finish.',
    concept: 'Stretch a compact defense',
    lesson: 'Defenders who stay close together can pick off central passes. A wide player forces the nearest defender to decide whether to follow the ball or protect the middle.',
    watch: 'As the wide pass travels, look back at the striker. Has a defender left a gap for the next pass?',
    study: 'attack-overload-to-isolate'
  },
  {
    title: 'Beat the press', minute: 14, score: [0,0], opponent: 'Kingsgate', passes: 3, runs: 2, style: 'press',
    team: [[4,12,18],[6,34,29],[2,35,10],[5,18,57],[11,69,53],[9,78,30]],
    rivals: [[9,23,15],[7,31,23],[10,43,36],[3,73,12],[4,83,43]],
    intro: 'Kingsgate are hunting in a pack. Escape their press before the gap closes.',
    hint: 'Use #5 to switch the ball out of the trap. Find #11 on the far flank. Bring #9 back into space for the next pass.',
    concept: 'Change the point of attack',
    lesson: 'A press invests several players in one area. Moving sideways or even backward can put those same players on the wrong side of the ball.',
    watch: 'Scan across the pitch before receiving. A second pass played early can beat a whole line of pressure.',
    study: 'switch-play'
  },
  {
    title: 'The late runner', minute: 86, score: [2,2], opponent: 'Eastfield', passes: 2, runs: 2,
    team: [[7,92,11],[9,87,36],[11,85,56],[8,55,41],[6,43,17]],
    rivals: [[2,78,13],[5,91,28],[3,90,49],[6,59,57],[4,82,42]],
    intro: 'The cross is covered. Bring a midfielder into the space behind the first wave.',
    hint: 'Drag #8 toward the top of the penalty area, around the white arc. Cut the ball back into their path.',
    concept: 'Arrive behind the defense',
    lesson: 'As a winger reaches the byline, defenders tend to face their own goal. A midfielder arriving behind them can see the ball and the goal at the same time.',
    watch: 'Look for a runner who slows down as the defenders sprint back. The space often opens just outside the crowd.',
    study: 'cutback'
  },
  {
    title: 'Protect the lead', minute: 89, score: [1,0], opponent: 'Southbank', defend: true, runs: 2,
    team: [[2,59,14],[6,53,41],[5,85,45],[3,82,60],[8,34,29]],
    rivals: [[7,82,13],[9,80,32],[11,73,55],[10,47,25]],
    threat: [9,11],
    intro: 'Southbank are about to cross. Cover both red forwards, then let the attack play out.',
    hint: 'Move #2 into the crossing lane toward #9. #5 can guard the pass toward #11. Watch the dashed routes.',
    concept: 'Protect the middle first',
    lesson: 'When the winger has room to cross, the closest defender can screen the first pass. The covering defender must still account for a second runner.',
    watch: 'Check over the far shoulder of the deepest defender. The runner they cannot see is often the most dangerous.',
    study: 'defend-protect-far-post'
  },
  {
    title: 'One touch ahead', minute: 36, score: [0,1], opponent: 'Westbridge', passes: 3, runs: 2, style: 'press',
    team: [[6,20,37],[9,56,40],[8,60,18],[7,42,61],[11,78,29]],
    rivals: [[8,41,32],[5,64,42],[3,78,56],[4,84,39],[7,52,13]],
    intro: 'The direct pass to the winger is screened. Use a teammate to change the angle.',
    hint: 'Find #9 between the lines. See if their next pass can reach #11 at an angle the first ball could not.',
    concept: 'Connect through a third player',
    lesson: 'A teammate with their back to goal can still create a forward attack. The layoff changes the passing angle while a third player moves past the first defender.',
    watch: 'Before the pass into the striker, see who is already moving to receive the next pass.',
    study: 'third-player'
  },
  {
    title: 'Win it back', minute: 53, score: [0,0], opponent: 'Ironhill', defend: true, pressable: true, runs: 1,
    team: [[8,43,29],[5,65,48],[4,83,39],[2,38,55],[7,27,11]],
    rivals: [[6,61,23],[9,85,26],[11,81,57],[8,40,42]],
    threat: [9,11],
    intro: 'A heavy touch has exposed their midfielder. One player can shut down the entire attack.',
    hint: 'Both threats begin at #6. Get your #8 within the small pressing circle around the ball.',
    concept: 'Press at the source',
    lesson: 'When a poor touch gives the nearest player time to arrive, closing the ball can deny several passes at once. Cover behind the press makes the decision safer.',
    watch: 'Watch the distance between the receiver and the ball. Press while they are taking an extra touch to regain control.',
    study: 'press-trigger'
  },
  {
    title: 'Hit the channel', minute: 64, score: [1,1], opponent: 'Northport', passes: 2, runs: 1, style: 'recover',
    team: [[8,28,39],[7,51,56],[9,59,33],[11,46,13],[5,12,23]],
    rivals: [[10,16,51],[2,37,24],[6,49,37],[4,72,24],[3,70,42]],
    intro: 'You just won the ball. Send a runner into the open channel before the back line recovers.',
    hint: 'Make a forward run with #7 along the lower flank. Keep level with the deepest red defender until the pass.',
    concept: 'Exploit the recovery window',
    lesson: 'When a team loses the ball, the spaces on either side of its center backs can be exposed. A wide forward can attack that gap before a fullback recovers.',
    watch: 'When possession changes, check the fullbacks first. A high fullback leaves a long recovery run.',
    study: 'counter-attack'
  },
  {
    title: 'Short and sharp', minute: 81, score: [0,0], opponent: 'Eastfield', passes: 3, runs: 2,
    team: [[11,96,7],[10,72,13],[9,86,33],[5,80,56],[8,53,32]],
    rivals: [[4,92,24],[6,86,45],[2,79,27],[8,72,56],[3,90,58]],
    intro: 'The box is crowded for your corner. Change the angle of the delivery.',
    hint: 'Use #10 as a short option. The left edge of the penalty arc is a useful place to bring #8.',
    concept: 'Move the crossing point',
    lesson: 'A short corner can draw a defender away from the area they were guarding. The second pass can now find a different lane into the box.',
    watch: 'Count how many opponents follow the short pass. That number changes which areas the next cross can reach.',
    study: 'set-short-corner'
  },
  {
    title: 'Cover the cutback', minute: 84, score: [2,1], opponent: 'Westbridge', defend: true, runs: 2,
    team: [[3,70,57],[4,88,34],[6,51,37],[8,50,15],[2,78,12]],
    rivals: [[11,94,56],[9,85,40],[8,69,31],[7,67,14],[4,31,48]],
    threat: [9,8,7],
    intro: 'A winger has reached your byline. Guard the center and the late run at the edge.',
    hint: 'Your #4 can block the near striker. The two longer lanes are close together near the winger. Try covering both with #3.',
    concept: 'Defend a backward pass',
    lesson: 'Defenders who retreat all the way to their own goal can leave a free shot behind them. One defender can screen the delivery while a midfielder checks the trailing runner.',
    watch: 'Listen for the center back handing off a runner. Someone must still be able to see the late arrival.',
    study: 'defend-block-the-pullback'
  },
  {
    title: 'Drag them out', minute: 72, score: [1,2], opponent: 'Kingsgate', passes: 3, runs: 2, style: 'mark',
    team: [[10,34,34],[9,70,36],[8,53,57],[7,48,12],[11,72,16]],
    rivals: [[4,77,37],[3,78,18],[7,47,45],[5,82,57],[8,59,22]],
    intro: 'Kingsgate track your forwards tightly. Use one run to open space for someone else.',
    hint: 'Drag #9 down the pitch to pull #4 away from the middle. Bring #8 in toward the arc for the final ball.',
    concept: 'Use a decoy run',
    lesson: 'A closely marked player can open a lane by moving away from it. The second runner must arrive before a covering defender can close the gap.',
    watch: 'Watch the marker during an off-ball run. If they follow, the important space may be behind the runner.',
    study: 'attack-false-nine-held-line'
  },
  {
    title: 'Last line', minute: 90, score: [1,0], opponent: 'Ironhill', defend: true, runs: 2,
    team: [[5,64,18],[3,75,59],[2,48,47],[8,32,33],[4,85,39]],
    rivals: [[10,54,29],[9,81,24],[7,81,48],[11,66,60],[6,36,14]],
    threat: [9,7,11],
    intro: 'Three runners are breaking through. Anticipate the first pass to save the match.',
    hint: 'Bring #5 across the ball carrier. Or use #5 to screen the top two lanes and #3 to guard the wide runner.',
    concept: 'Delay when outnumbered',
    lesson: 'Retreating straight toward the ball can leave both channels open. Angle the first recovery run to restrict the passer and let cover arrive behind it.',
    watch: 'Look for the recovering defender who can cut off two options with one run.',
    study: 'transition-delay-with-cover-coming'
  },
  {
    title: 'The cup final', minute: 90, score: [2,2], opponent: 'Northport', passes: 3, runs: 2, style: 'mark',
    team: [[6,18,41],[10,46,36],[11,51,14],[9,69,32],[7,57,56],[8,35,62]],
    rivals: [[8,33,36],[10,49,49],[5,77,32],[3,69,16],[4,78,52],[2,59,27]],
    intro: 'Last attack of the final. Their markers follow runners. Pull the line apart and find the finish.',
    hint: 'Try #8 to get around the first presser. Draw a marker out wide with #7 and send a second runner through the gap.',
    concept: 'Make the next opening',
    lesson: 'The first pass changes where the pressure comes from. A decoy run then creates an opening, and a second player can attack before defenders exchange assignments.',
    watch: 'Follow a pair of attackers through the same sequence. The player who never touches the ball may be the one who creates the chance.',
    study: 'attack-inside-underlap'
  }
];
