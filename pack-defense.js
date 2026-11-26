'use strict';

(() => {
  const training = 'https://www.fifatrainingcentre.com/en/';
  const sources = {
    individual: source('1v1 defending and collective foundations', 'practice/talent-coach-programme/zonal-defending/zonal-defending-1.php'),
    groups: source('Developing defensive coordination in small groups', 'practice/talent-coach-programme/zonal-defending/developing-defensive-coordination-in-small-groups.php'),
    collective: source('Zonal defending methodology', 'practice/talent-coach-programme/zonal-defending/from-principles-to-practice-using-a-progressive-methodology.php'),
    block: source('Keeping the centre compact in a 4-4-2 mid-press', 'practice/elite-sessions/out-of-possession/keeping-the-centre-compact-in-a-4-4-2-mid-press.php'),
    cross: source('Defending the penalty area', 'environment/fifa-goalkeeper-training/sessions/goalkeeping-fundamentals-defending-the-penalty-area.php'),
    four: source('Defending with a back four', 'practice/elite-sessions/out-of-possession/defending-with-a-back-four.php'),
    screen: source('Preventing progression through central areas', 'practice/talent-coach-programme/sessions/preventing-progression-through-central-areas.php'),
    highPress: source('High press', 'game/game-analysis/out-of-possession/high-press.php'),
    counter: source('The counter-attack', 'game/game-analysis/transition-to-attacking/the-counter-attack.php'),
    loss: source('Defensive transitions', 'practice/elite-sessions/transition-to-defending/defensive-transitions.php'),
    counterpress: source('Preparing and executing counter-pressing', 'practice/elite-sessions/transition-to-defending/preparing-and-executing-counter-pressing.php'),
    regain: source('Regaining possession high up the pitch', 'practice/elite-sessions/transition-to-defending/regaining-possession-high-up-the-pitch.php'),
    escape: source('Passing the press', 'game/game-analysis/transition-to-attacking/passing-the-press.php'),
    forward: source('Transition into attack', 'practice/elite-sessions/transition-to-attacking/transition-into-attack.php'),
    overload: source('Creating and exploiting overloads', 'practice/training-perspectives/outplaying-the-opponent-with-michael-beale/michael-beale-outplaying-overloads.php'),
    restAttack: source('France’s rest attack', 'game/game-analysis/world-class-tactics/france-rest-attack-enhances-counter-attacking-efficiency.php'),
    depth: source('Defending the space against a direct pass', 'game/tournaments/fu20wc/2025/morocco-1-4-3-3-build-up-v-spain-1-4-2-2-high-press.php'),
    blindside: source('Using channel runs', 'game/tournaments/fu17wc/2025/part-2-using-channel-runs-to-disrupt-defences-and-score.php'),
    secondBall: source('Winning first and second balls', 'game/tournaments/fcwc/2025/team-analyses/tsg-roundtable-analysing-solutions-against-teams-that-press-high.php'),
    keeperDepth: source('Goalkeeper positioning in defensive transition', 'game/individual-qualities/goalkeeping/goalkeeper-positioning-in-transition-from-attack-to-defence.php')
  };

  function source(title, path) {
    return { title: 'FIFA Training Centre · ' + title, url: training + path };
  }

  function player(side, number, x, y, role) {
    return { id: side[0] + number, side, number, x, y, role };
  }
  const home = (...args) => player('home', ...args);
  const away = (...args) => player('away', ...args);
  const read = (title, body) => ({ title, body });
  const choice = (id, label, detail, feedback) => ({ id, label, detail, feedback });
  const move = (kind, from, to, ...copy) => ({ ...choice(...copy), from, to, kind });

  function puzzle(data) {
    const category = data.id.startsWith('defend-') ? 'Defending' : 'Transitions';
    const minutes = data.difficulty === 'Advanced' ? 2 : 1;
    const format = data.players ? 'board' : 'quiz';
    return { category, minutes, format, ...data };
  }

  window.TOUCHLINE_PUZZLES.push(...[
    {
      id: 'defend-close-the-winger',
      title: 'Meet the winger',
      topic: 'First defender',
      difficulty: 'Beginner',
      direction: 'left', defending: true,
      brief: 'Their #7 receives by the top touchline. Your fullback #2 is close and #4 is already covering the route inside.',
      objective: 'Where should #2 move to slow the next action?',
      players: [
        home(2, 37, 24, 'Nearest fullback'), home(4, 28, 48, 'Inside cover'), home(5, 27, 73, 'Far-side center back'),
        away(7, 55, 14, 'Ball carrier near the line'), away(10, 58, 52, 'Central support'), away(11, 62, 79, 'Far winger')
      ],
      ball: 'a7',
      options: [
        move('run', 'h2', 'a10', 'follow-ten', 'Close their #10', 'Move infield toward the central support.', 'Their #7 can now advance along the outside before #4 can move across.'),
        move('run', 'h2', 'a7', 'close-seven', 'Close their #7', 'Approach from inside and slow before tackling range.', '#2 can limit the winger’s time and keep the inside route screened.'),
        move('run', 'h2', 'a11', 'cross-field', 'Move toward their #11', 'Cross the pitch to pick up the far winger.', 'Their #11 is far from the ball. The winger in possession has a free first action.')
      ],
      answer: 'close-seven',
      hint: 'Your center back already covers inside. Who can disturb the player with the ball?',
      lesson: {
        headline: 'Pressure with inside cover',
        summary: 'The first defender is the teammate who engages the ball carrier. Here that is #2. With #4 covering inside, #2 can close the distance and use the touchline to limit the winger’s options.',
        reads: [
          read('Control the approach', 'An inside-to-out approach puts #2 between the ball and the center. Shorter final steps help #2 stay balanced if the winger tries a change of direction.'),
          read('Trust the cover', '#4 stays behind and inside the press. That gives #2 a teammate to deal with an inside pass or dribble if the first challenge is bypassed.')
        ],
        takeaway: 'Watch the first defender’s angle and the second defender’s starting position together.',
        source: sources.groups
      }
    },
    {
      id: 'defend-force-the-line',
      title: 'Show the touchline',
      topic: '1v1 body position',
      difficulty: 'Beginner',
      defending: true,
      brief: 'A winger squares you up near the corner of your box. The center is open and your nearest cover is on the outside.',
      objective: 'How should you face the winger?',
      options: [
        choice('stand-square', 'Square up directly', 'Keep your feet level and wait for the dribble.', 'A balanced stance helps, but standing square gives the winger similar access to the center and the line.'),
        choice('invite-inside', 'Offer the path inside', 'Stand closer to the touchline to block it.', 'The winger can drive across the box toward better shooting and passing angles.'),
        choice('protect-inside', 'Guard inside and show wide', 'Stay slightly side-on with the central route covered.', 'The winger’s easiest progress leads toward the line and your outside help.')
      ],
      answer: 'protect-inside',
      hint: 'Which direction gives the winger a clearer route toward the middle of the goal?',
      lesson: {
        headline: 'Use your stance to choose the route',
        summary: 'A side-on stance helps you turn and run if the winger accelerates. By taking away the inside lane, you leave the winger an option that leads away from the central shooting area and toward help.',
        reads: [
          read('Get close under control', 'Slow down over the final steps so your weight stays under you. Charging past the winger’s first touch makes it easier to cut inside.'),
          read('Read where your help is', 'Showing wide works in this snapshot because the center is exposed and cover is outside. The best direction can change when the cover changes.')
        ],
        takeaway: 'A 1v1 defender can make an attacker’s easiest choice less dangerous.',
        source: sources.individual
      }
    },
    {
      id: 'defend-protect-far-post',
      title: 'Spot the far-post runner',
      topic: 'Defending crosses',
      difficulty: 'Beginner',
      direction: 'left', defending: true,
      brief: 'Their #7 has room to cross from the top side. Your #4 is already with their near-post #9 and their #10 is outside the box.',
      objective: 'Which runner should your far-side fullback #3 pick up?',
      players: [
        home(3, 20, 73, 'Far-side fullback'), home(4, 14, 32, 'Near-post cover'), home(1, 7, 51, 'Goalkeeper'),
        away(7, 19, 13, 'Crosser'), away(9, 24, 41, 'Near-post runner'),
        away(11, 32, 81, 'Far-post runner'), away(10, 44, 55, 'Support outside the box')
      ],
      ball: 'a7',
      options: [
        move('run', 'h3', 'a11', 'far-runner', 'Pick up their #11', 'Keep a position between the far runner and your goal.', '#3 can see the runner and be first to a cross falling at the far post.'),
        move('run', 'h3', 'a9', 'near-runner', 'Join #4 near their #9', 'Add another defender at the near post.', '#4 already has the near runner and #11 would be free beyond both defenders.'),
        move('run', 'h3', 'a10', 'edge-runner', 'Step toward their #10', 'Leave the box to cover the player outside.', 'The shot threat from a cross to #11 is more immediate than #10 outside the box.')
      ],
      answer: 'far-runner',
      hint: 'Who would be left on their own if the cross flies over the near-post players?',
      lesson: {
        headline: 'Check behind you before the cross',
        summary: '#3 has the far-post job because #4 is occupied with the near runner. By checking the space behind them and keeping #11 in view, #3 can defend a cross that travels beyond the first group.',
        reads: [
          read('Find the runner early', 'As the winger looks up, #3 has a moment to check over their shoulder. Seeing #11 before the cross makes it easier to adjust while still tracking the ball.'),
          read('Respect the first defender’s job', 'A second defender at the near post would protect ground #4 already covers. Keeping players across the goal protects against crosses of different lengths.')
        ],
        takeaway: 'On a wide delivery, watch whether the far-side defender checks both the ball and the runner.',
        source: sources.four
      }
    },
    {
      id: 'defend-cover-behind',
      title: 'Back up the press',
      topic: 'Second defender',
      difficulty: 'Beginner',
      defending: true,
      brief: 'Your #2 steps out to slow a winger. The winger has a teammate ready to combine just inside.',
      objective: 'Where should the next defender support #2?',
      options: [
        choice('side-by-side', 'Join #2 shoulder to shoulder', 'Put two defenders directly in front of the ball.', 'One inside pass can get behind both defenders when they stand on the same line.'),
        choice('diagonal-cover', 'Drop behind and inside #2', 'Stay near enough to intervene on a pass or dribble.', 'That angle protects the inside pass and leaves you close enough to help if #2 is beaten.'),
        choice('follow-touchline', 'Drop behind #2 by the line', 'Protect against the winger continuing straight down the flank.', 'That would cover an outside dribble while leaving the nearby inside combination open.')
      ],
      answer: 'diagonal-cover',
      hint: 'If a short pass beats #2, where will the next attacker be?',
      lesson: {
        headline: 'Give the press a second line',
        summary: 'The second defender stays a little deeper and nearer the middle. That position covers what #2 cannot cover while pressing, so one pass or dribble has a harder time taking both defenders out.',
        reads: [
          read('Angle matters as much as distance', 'Being close to #2 helps only if you can reach the next threat. A diagonal position closes the inside route while leaving room to step toward the ball.'),
          read('Keep moving with the press', 'If #2 is forced wider, the covering player adjusts too. Holding the original spot can open a gap as the ball and first defender move.')
        ],
        takeaway: 'Look for a staggered pair instead of two defenders pressing from the same line.',
        source: sources.groups
      }
    },
    {
      id: 'defend-tuck-in',
      title: 'Slide with the block',
      topic: 'Compactness',
      difficulty: 'Beginner',
      defending: true,
      brief: 'The other team move the ball to the top side. Your teammates close down that side, and you are the far-side wide midfielder.',
      objective: 'What should you protect while the ball stays there?',
      options: [
        choice('tuck-middle', 'Tuck toward the middle', 'Slide across far enough to close the next central gap.', 'This keeps the lines connected while the long diagonal to your side still takes time to travel.'),
        choice('stay-wide', 'Stay on your touchline', 'Wait beside the far winger.', 'That leaves a gap between you and your central midfielders that is easier to find with a short pass.'),
        choice('join-press', 'Sprint all the way to the ball', 'Join the player who is already pressing.', 'Going that far removes the team’s balance in the middle and makes a switch harder to defend.')
      ],
      answer: 'tuck-middle',
      hint: 'What can the ball carrier find fastest, a short central pass or a long switch?',
      lesson: {
        headline: 'Shrink the gaps together',
        summary: 'Compactness means keeping useful distances between teammates and lines. The far-side player slides inward so the team can close several short central lanes at once.',
        reads: [
          read('Move with the ball', 'The players near the ball engage first. The far-side players shift to support them, avoiding a large gap in the middle that a quick pass could exploit.'),
          read('Stay ready for the switch', 'Tucking in gives up some space by the far touchline. A longer pass toward that space gives the block time to shift back the other way.')
        ],
        takeaway: 'Watch the winger farthest from the ball when a compact team shuffles across.',
        source: sources.block
      }
    },
    {
      id: 'transition-keeper-release',
      title: 'Release the open flank',
      topic: 'Goalkeeper distribution',
      difficulty: 'Beginner',
      brief: 'Your goalkeeper catches a cross from the top side. Their players are still upfield, and your lower winger is already turning up the touchline.',
      objective: 'Who should receive a quick release?',
      players: [
        home(1, 10, 52, 'Goalkeeper in possession'), home(2, 33, 17, 'Fullback in traffic'),
        home(6, 38, 54, 'Marked midfielder'), home(11, 47, 82, 'Open wide outlet'),
        away(7, 38, 32, 'Recovering winger'), away(9, 26, 53, 'Striker near the central lane'),
        away(4, 68, 42, 'Deepest defender shown')
      ],
      ball: 'h1',
      options: [
        move('pass', 'h1', 'h2', 'top-side', 'Send it to #2', 'Start on the side the cross came from.', 'Their #7 is positioned to close #2 as the ball arrives.'),
        move('pass', 'h1', 'h6', 'central', 'Roll it to #6', 'Try to find the shorter central outlet.', 'Their #9 is between the goalkeeper and #6, so the short route is risky.'),
        move('pass', 'h1', 'h11', 'far-flank', 'Release #11 wide', 'Deliver into the open lower channel.', '#11 can turn upfield while the players from the cross are still recovering.')
      ],
      answer: 'far-flank',
      hint: 'Which outlet can move forward before an opponent reaches them?',
      lesson: {
        headline: 'Look out early after the catch',
        summary: 'A goalkeeper’s clean catch can start an attacking transition. Here the opponents have committed to the cross, and the opposite winger offers a clear release away from the crowd.',
        reads: [
          read('Scan before rushing', 'The goalkeeper compares the first routes out. The short central pass has a striker in its path, while #11 has a clear side channel.'),
          read('Meet the receiver’s movement', 'A release into #11’s path preserves the time gained by playing early. Sending it behind #11 asks the winger to stop while opponents recover.')
        ],
        takeaway: 'After a save or catch, look for the first teammate who can receive facing upfield.',
        source: sources.counter
      }
    },
    {
      id: 'transition-delay-with-cover-coming',
      title: 'Buy a teammate time',
      topic: 'Delaying the counter',
      difficulty: 'Beginner',
      defending: true,
      brief: 'A turnover leaves you as the only defender ahead of two attackers. A teammate is sprinting back and can arrive if you slow them down.',
      objective: 'What is your priority before help arrives?',
      options: [
        choice('commit-early', 'Charge in for the tackle', 'Try to end the move before the second attacker is used.', 'The ball carrier has the ball under control and can pass behind your challenge.'),
        choice('mark-pass', 'Follow the runner immediately', 'Leave the ball carrier to take away the wide pass.', 'That gives the ball carrier a direct route into the middle before your help arrives.'),
        choice('delay', 'Retreat under control', 'Protect the central lane while staying close enough to influence the ball.', 'The carrier must slow or go wider, giving your teammate time to get goal-side.')
      ],
      answer: 'delay',
      hint: 'You are one player down for a few seconds. What changes if you can use those seconds?',
      lesson: {
        headline: 'Turn an outnumbered moment into a contest',
        summary: 'Delaying keeps an outnumbered defender in the play. You can retreat while keeping the ball and the most dangerous passing lane in view, making the attack take longer to develop.',
        reads: [
          read('Leave less room through the center', 'The central lane is the quickest route to goal here. Your angle can invite a wider touch while keeping you close enough to act if the ball gets loose.'),
          read('Wait for the balance to change', 'Once your teammate arrives, one player can take the ball and the other can cover the runner. The same tackle attempt has less risk with that support.')
        ],
        takeaway: 'When a defender is temporarily outnumbered, slowing the attack can be the best first win.',
        source: sources.collective
      }
    },
    {
      id: 'transition-stop-the-first-pass',
      title: 'Close the first outlet',
      topic: 'Immediate counterpress',
      difficulty: 'Beginner',
      direction: 'left', defending: true,
      brief: 'A short pass is intercepted near the top corner of their box. Your #8 is close to their #4, and teammates already cover the two short outlets.',
      objective: 'Who should #8 close immediately?',
      players: [
        home(8, 70, 24, 'Closest to the interception'), home(9, 73, 50, 'Covering central outlet'),
        home(11, 67, 75, 'Covering far-side outlet'), away(4, 83, 23, 'New ball carrier'),
        away(6, 89, 52, 'Central escape outlet'), away(3, 83, 76, 'Far-side outlet')
      ],
      ball: 'a4',
      options: [
        move('run', 'h8', 'a4', 'force-first-touch', 'Press their #4', 'Close the player who just intercepted.', '#8 can hurry the first decision while both short outlets are covered.'),
        move('run', 'h8', 'a6', 'double-central', 'Double up on their #6', 'Add pressure to the central outlet.', 'Your #9 covers that pass already, and doubling it gives their #4 time to look up.'),
        move('run', 'h8', 'a3', 'double-far', 'Pick up their #3', 'Run across to the other side.', '#8 would travel away from the turnover while the receiver in possession can carry forward.')
      ],
      answer: 'force-first-touch',
      hint: 'Your teammates have already reduced the passing choices. Which player still has time to act?',
      lesson: {
        headline: 'Make the first decision hard',
        summary: 'Counterpressing means applying pressure right after losing the ball. #8 is close enough to act before #4 settles, and teammates already manage the nearby escape routes.',
        reads: [
          read('The gap is small enough', 'Because #8 starts close, the run can influence #4’s next touch. A longer sprint would give the new ball carrier time to pick a pass.'),
          read('The other jobs are covered', '#9 and #11 keep the press connected by dealing with the next receivers. #8 can focus on shaping what the ball carrier can play.')
        ],
        takeaway: 'A quick press has more influence when teammates are already positioned to cover the next pass.',
        source: sources.counterpress
      }
    },
    {
      id: 'transition-secure-the-regain',
      title: 'Keep the ball you won',
      topic: 'Securing possession',
      difficulty: 'Beginner',
      brief: 'You intercept near your own box with your back to the attacking goal. Two opponents rush toward you and your center back is free behind.',
      objective: 'Which first action is safest and keeps the next attack possible?',
      options: [
        choice('turn', 'Turn into the two pressers', 'Try to face forward before passing.', 'Turning takes an extra action and brings the ball into the space both pressers are closing.'),
        choice('lay-back', 'Lay it back to the free center back', 'Use the teammate who can already see upfield.', 'The center back can receive facing forward while the two pressers are moving toward you.'),
        choice('hook-forward', 'Hook it forward without looking', 'Send the ball over the press into midfield.', 'You have no known target and risk giving the ball straight back near your box.')
      ],
      answer: 'lay-back',
      hint: 'Who sees the next forward pass before the pressers can turn?',
      lesson: {
        headline: 'A short reset can start the attack',
        summary: 'The interception is only useful if your team can keep or exploit it. A quick pass to a free center back moves the ball away from the pressers and gives your team a better view of what is open.',
        reads: [
          read('Use the pressure’s momentum', 'Both opponents are closing toward you. A layoff moves the ball away from that momentum before they can turn and react.'),
          read('Hand off the forward decision', 'The center back has a better view of the whole pitch and can choose a forward pass or keep possession depending on what opens.')
        ],
        takeaway: 'After a regain, look for a first pass that improves the next player’s view and options.',
        source: sources.escape
      }
    },
    {
      id: 'defend-screen-the-ten',
      title: 'Take away the inside pass',
      topic: 'Mid-block screening',
      difficulty: 'Intermediate',
      direction: 'left', defending: true,
      brief: 'Their center back #4 has time. Your forward is already containing that player without tackling, and their #10 is showing in front of your back line.',
      objective: 'Where should your #6 shift to protect the block?',
      players: [
        home(6, 46, 59, 'Central screen'), home(9, 69, 37, 'Containing forward'), home(4, 27, 49, 'Center back'),
        away(4, 83, 35, 'Ball-carrying center back'), away(10, 48, 41, 'Central receiver'),
        away(2, 62, 16, 'Top fullback'), away(11, 61, 81, 'Far winger')
      ],
      ball: 'a4',
      options: [
        move('run', 'h6', 'a2', 'track-two', 'Move out toward their #2', 'Cover a possible pass wide before it is played.', 'That leaves the short pass into #10 clear while the fullback does not have the ball.'),
        move('run', 'h6', 'a10', 'screen-ten', 'Slide into the lane to #10', 'Get between their #4 and #10 without following #10 deep.', '#6 closes the direct route through the block and keeps the back line protected.'),
        move('run', 'h6', 'a11', 'track-eleven', 'Shift toward their #11', 'Anticipate the far-side diagonal.', 'That diagonal is longer and wider. Moving now opens the quicker entry into #10.')
      ],
      answer: 'screen-ten',
      hint: 'Which receiver would be facing your back line immediately after one pass?',
      lesson: {
        headline: 'Screen the route into the pocket',
        summary: 'Screening means using a position to block a passing line. #6 moves into the lane to #10 so the center back has to pass around the block or try a riskier delivery over it.',
        reads: [
          read('Protect the gap between lines', 'Their #10 is showing between your midfield and back line. If they receive and turn, your defenders have to step out while runners can attack the space behind them.'),
          read('Keep the forward connected', 'Your #9 is already affecting the ball carrier. If #6 also runs straight at #4, the forward press can be beaten with one central pass.')
        ],
        takeaway: 'A deeper midfielder can support a press by blocking its most dangerous exit.',
        source: sources.screen
      }
    },
    {
      id: 'defend-handoff-striker',
      title: 'Pass on the dropping striker',
      topic: 'Zonal handoff',
      difficulty: 'Intermediate',
      defending: true,
      brief: 'Their striker drops into midfield as a winger starts a run into the space behind you. Your #6 is close to the dropping striker and calls that they have it.',
      objective: 'What should you do as the center back?',
      options: [
        choice('follow-drop', 'Follow the striker into midfield', 'Stay touch-tight to the dropping player.', 'Your #6 already covers that movement, and both of you would be ahead of the winger’s run.'),
        choice('step-up', 'Step up alone for offside', 'Ask the runner to time their run against you.', 'The rest of the line may still be deeper and keep the winger onside.'),
        choice('hand-over', 'Pass the striker on and hold depth', 'Hear #6’s call and turn your attention to the winger’s run.', 'This keeps someone with the dropping player and someone protecting the space behind.')
      ],
      answer: 'hand-over',
      hint: 'Your midfielder has confirmed one job. Which threat still needs a defender?',
      lesson: {
        headline: 'Hand off one threat to keep the other covered',
        summary: 'A zonal handoff is an agreed transfer of responsibility between defenders. Here #6 can handle the dropping striker, which lets the center back protect depth against the winger.',
        reads: [
          read('Wait for a clear handoff', 'The center back can stop following once #6 is close enough and has acknowledged the player. An assumed handoff can leave the striker free to turn.'),
          read('Read the space the striker vacates', 'A dropping run can pull a defender away so a teammate can run through the gap. The winger’s movement tells you which space to defend next.')
        ],
        takeaway: 'When a striker drops, check for both a teammate who can take over and a runner moving behind.',
        source: sources.four
      }
    },
    {
      id: 'defend-block-the-pullback',
      title: 'Find the late runner',
      topic: 'Cutback defense',
      difficulty: 'Intermediate',
      direction: 'left', defending: true,
      brief: 'Their #7 has reached the goal line. Your #2 is closing the ball and #4 is already with the near-post runner. Their #10 is arriving behind the crowd.',
      objective: 'Which threat should your midfielder #6 pick up?',
      players: [
        home(6, 36, 68, 'Recovering midfielder'), home(2, 13, 27, 'Defender at the ball'),
        home(4, 13, 43, 'Near-post cover'), home(5, 16, 76, 'Deep far-side cover'),
        away(7, 8, 13, 'Ball near goal line'), away(9, 23, 35, 'Near-post runner'),
        away(11, 29, 82, 'Far-post runner'), away(10, 35, 49, 'Late central runner')
      ],
      ball: 'a7',
      options: [
        move('run', 'h6', 'a9', 'near-post', 'Drop on their #9', 'Join #4 at the near post.', '#4 already covers that run. Another defender there leaves the late player free.'),
        move('run', 'h6', 'a10', 'cutback-runner', 'Meet their #10', 'Protect the square of space behind the first runners.', '#6 can challenge the central receiver if #7 pulls the ball back.'),
        move('run', 'h6', 'a11', 'far-post', 'Follow their #11', 'Add a second defender at the far post.', '#5 is already near that side, and #10 would have a central first-time shot.')
      ],
      answer: 'cutback-runner',
      hint: 'Who can receive farther from the goal line than your deepest defenders are standing?',
      lesson: {
        headline: 'Defend the pass behind the crowd',
        summary: 'A cutback is a pass pulled away from the goal line toward a teammate. The two posts already have coverage in this snapshot, so #6 can take responsibility for the late central run.',
        reads: [
          read('Separate the duties', '#2 pressures the delivery, #4 and #5 cover deeper targets, and #6 checks the player arriving behind them. That spreads defenders across three different threats.'),
          read('Watch the receiver and the passer', '#6 needs to stay near #10 without losing sight of #7. A player who only sees the ball can miss the runner, and a player who only sees the runner can miss the pass.')
        ],
        takeaway: 'As the back line retreats toward goal, look for the recovering midfielder covering the pullback.',
        source: sources.cross
      }
    },
    {
      id: 'defend-slide-to-overlap',
      title: 'Cover the overlap',
      topic: 'Wide defensive support',
      difficulty: 'Intermediate',
      direction: 'left', defending: true,
      brief: 'Your fullback #2 has the ball-carrying winger in front of them. Their #3 sprints outside the winger as your #7 gets back into the play.',
      objective: 'Who should your recovering #7 track?',
      players: [
        home(7, 48, 26, 'Recovering winger'), home(2, 36, 33, 'Defender of the ball'),
        home(4, 27, 56, 'Central cover'), away(11, 50, 42, 'Ball-carrying winger'),
        away(3, 56, 13, 'Overlapping fullback'), away(10, 56, 72, 'Central support')
      ],
      ball: 'a11',
      options: [
        move('run', 'h7', 'a3', 'track-overlap', 'Track their #3', 'Recover toward the outside runner.', '#2 can stay with the ball while #7 closes the new wide passing option.'),
        move('run', 'h7', 'a11', 'double-ball', 'Double their #11', 'Close the winger with #2.', 'The overlap is available as soon as the winger plays around two defenders.'),
        move('run', 'h7', 'a10', 'recover-inside', 'Track their #10', 'Run across to the central support player.', 'Your #4 provides inside cover and tracking #10 leaves the immediate overlap free.')
      ],
      answer: 'track-overlap',
      hint: 'Your fullback already handles the ball. What new route has the second attacker created?',
      lesson: {
        headline: 'Make the wide 2v1 a 2v2',
        summary: 'An overlap is a run outside the teammate with the ball. By tracking their #3, your #7 gives #2 the freedom to stay with the ball carrier instead of having to defend two routes alone.',
        reads: [
          read('Keep jobs clear', '#2 faces their #11 and stays prepared for an inside dribble. #7 can track the runner without drawing the fullback away from the ball.'),
          read('Recover toward your goal side', 'Getting between #3 and the goal makes the pass into the overlap harder to turn into a free cross.')
        ],
        takeaway: 'When a player overlaps, check whether the defending winger comes back to share the two threats.',
        source: sources.groups
      }
    },
    {
      id: 'transition-pass-through-before-shape',
      title: 'Break the recovering line',
      topic: 'First forward pass',
      difficulty: 'Intermediate',
      brief: 'Your #6 wins a loose ball in midfield. Two opponents are recovering on different sides, and your #10 is already beyond them facing forward.',
      objective: 'Which pass attacks the gap before it closes?',
      players: [
        home(6, 36, 49, 'Midfielder in possession'), home(4, 19, 69, 'Safe center-back outlet'),
        home(10, 62, 49, 'Forward-facing midfielder'), home(11, 58, 80, 'Marked wide outlet'),
        away(8, 51, 28, 'Top recovering midfielder'), away(6, 46, 66, 'Lower recovering midfielder'),
        away(2, 68, 83, 'Cover at the touchline'), away(4, 79, 38, 'Deeper center back')
      ],
      ball: 'h6',
      options: [
        move('pass', 'h6', 'h4', 'reset-back', 'Reset with #4', 'Keep the ball with the center back.', 'That is a safe pass, but #10’s forward-facing window may close as the opponents recover.'),
        move('pass', 'h6', 'h11', 'wide-marked', 'Find #11 wide', 'Take the ball toward the touchline.', 'Their #2 is ready to engage #11, while #10 has a clearer route forward.'),
        move('pass', 'h6', 'h10', 'split-line', 'Split the gap to #10', 'Pass between the recovering opponents.', '#10 can receive facing upfield beyond two opponents who are still getting back.')
      ],
      answer: 'split-line',
      hint: 'The quickest route forward also needs an open pass and a receiver who can use it.',
      lesson: {
        headline: 'Use the opening before the lines reform',
        summary: 'A line-breaking pass takes opponents out of the immediate play. Here the two recovering midfielders have separated, and #10 can receive between and beyond them before they close the gap.',
        reads: [
          read('Find both ends of the pass', 'There is daylight between the two opponents, and there is a receiver ready to move forward at the other end. Both cues make the central pass playable.'),
          read('Compare the timing', 'A reset can protect possession when the gap is closed. In this snapshot the early forward pass uses a window that may last only until the recovering midfielders reconnect.')
        ],
        takeaway: 'On a regain, check for a clear passing line and a forward-facing receiver beyond it.',
        source: sources.forward
      }
    },
    {
      id: 'transition-rest-defense-screen',
      title: 'Stay connected behind the attack',
      topic: 'Rest defense',
      difficulty: 'Intermediate',
      brief: 'Your team has the ball near their box and both fullbacks are high. Their striker waits alone in the middle, with open grass behind your center backs.',
      objective: 'Where should your holding midfielder position before a possible turnover?',
      options: [
        choice('attack-box', 'Join the front line inside the box', 'Add a late arrival for the next cross.', 'That adds another attacker but leaves the opponent’s direct pass into the striker unscreened.'),
        choice('screen-escape', 'Stay between the ball and their striker', 'Give the attack support while screening the main outlet.', 'This makes the first counter pass harder and keeps your center backs connected to the midfield.'),
        choice('drop-flat', 'Stand level with your center backs', 'Add a third body to the deepest line.', 'There would be another defender deep, but the striker could still receive comfortably in front of all three.')
      ],
      answer: 'screen-escape',
      hint: 'What can you block now that may be much harder to reach once the ball is lost?',
      lesson: {
        headline: 'Defend the next action while you attack',
        summary: 'Rest defense is the arrangement of players behind or around the attack to manage a turnover. A holding midfielder between the ball and the outlet can limit the first central pass before the center backs have to engage.',
        reads: [
          read('Position for the likely exit', 'Their lone striker is the easiest direct target if the ball turns over. Screening that pass lowers the chance that the striker can receive, turn and run at an exposed line.'),
          read('Stagger the support', 'The holding midfielder ahead of the two center backs gives the team a screen and a deeper layer. On one flat line, the three defenders leave the same pocket open.')
        ],
        takeaway: 'Notice where the players behind an attack stand before a possible loss of possession.',
        source: sources.regain
      }
    },
    {
      id: 'defend-step-as-pass-travels',
      title: 'Arrive with the pass',
      topic: 'Pressing a closed receiver',
      difficulty: 'Intermediate',
      direction: 'left', defending: true,
      brief: 'Their #4 has started a pass toward #6, whose hips face back toward their own goal. Your #8 is close to #6, and your #5 covers behind.',
      objective: 'Where should #8 move while the pass travels?',
      players: [
        home(8, 54, 55, 'Midfielder close to the receiver'), home(5, 40, 56, 'Cover behind'),
        home(11, 61, 20, 'Wide cover'), away(4, 85, 44, 'Center back playing the pass'),
        away(6, 65, 53, 'Receiver facing own goal'), away(2, 74, 15, 'Uninvolved wide outlet'),
        away(8, 57, 83, 'Lower outlet')
      ],
      ball: 'a4',
      options: [
        move('run', 'h8', 'a6', 'arrive-at-six', 'Step toward their #6', 'Close space before the receiver can turn.', '#8 can arrive as #6 receives while #5 protects the space behind.'),
        move('run', 'h8', 'a2', 'jump-outside', 'Jump to their #2', 'Try to cover the top-side outlet early.', 'The ball travels centrally, so #6 can turn before either central defender arrives.'),
        move('run', 'h8', 'a8', 'follow-lower', 'Track their #8', 'Guard the possible next pass on the far side.', 'That pass becomes more dangerous if #6 has time to turn and pick it. The immediate action is still at #6.')
      ],
      answer: 'arrive-at-six',
      hint: 'The receiver’s first touch will point away from your goal. Can you affect the second touch?',
      lesson: {
        headline: 'Use the ball’s travel time',
        summary: 'The pass creates a pressing window. Their #6 is receiving with a closed body position, so arriving during the pass can keep them facing backward and reduce the chance of a clean turn.',
        reads: [
          read('Move early and arrive balanced', '#8 can travel while #4’s pass is moving. Arriving under control keeps #8 ready for a layoff or change of direction instead of rushing past the receiver.'),
          read('Check the space behind the step', '#5 covers behind #8. With that cover, the cost of stepping out is lower if #6 can find a quick pass around the pressure.')
        ],
        takeaway: 'A receiver facing backward can be a cue to step when you can arrive quickly and have cover.',
        source: sources.individual
      }
    },
    {
      id: 'transition-pass-after-commitment',
      title: 'Release after the defender steps',
      topic: 'Timing the 2v1',
      difficulty: 'Intermediate',
      brief: 'Your #8 carries on the break and the nearest defender has just stepped across toward the ball. #7 is outside that defender and #9 is tracked by the deeper center back.',
      objective: 'Which pass uses the gap made by the defender’s step?',
      players: [
        home(8, 56, 49, 'Ball carrier drawing pressure'), home(7, 69, 20, 'Open runner'),
        home(9, 79, 54, 'Tracked striker'), home(6, 40, 72, 'Support behind the ball'),
        away(4, 66, 42, 'Defender stepping to the ball'), away(5, 88, 63, 'Deeper cover on #9')
      ],
      ball: 'h8',
      options: [
        move('pass', 'h8', 'h9', 'direct-to-nine', 'Pass into #9', 'Look for the most advanced option in the center.', 'The stepping defender is close to this passing lane and the deeper defender is ready to contest #9.'),
        move('pass', 'h8', 'h7', 'release-seven', 'Release #7 outside', 'Play into the run as the defender turns toward you.', 'The defender has committed inward, so #7 can receive outside their reach.'),
        move('pass', 'h8', 'h6', 'back-to-six', 'Play back to #6', 'Keep possession with the supporting midfielder.', 'The reset is available, but the outside lane gives an immediate forward advantage before the defender can recover.')
      ],
      answer: 'release-seven',
      hint: 'Which space did the defender give up by stepping toward #8?',
      lesson: {
        headline: 'Read the defender’s commitment',
        summary: 'In a 2v1, the defender has to account for the player with the ball and the supporting runner. #8’s dribble has already made that defender step. The release is useful now because the defender has shifted away from #7.',
        reads: [
          read('Keep a separate lane', '#7 stays wide enough that the same defender cannot tackle #8 and cover the pass. A runner too close to the carrier makes both jobs easier for the defender.'),
          read('Play before the second defender adjusts', 'The deeper defender is occupied by #9. Sending #7 early lets the winger use that moment while the other defender is still turning.')
        ],
        takeaway: 'Watch the defender’s first committed step to judge when a passing option has opened.',
        source: sources.overload
      }
    },
    {
      id: 'transition-abandon-isolated-press',
      title: 'Call off the lone chase',
      topic: 'Press or recover',
      difficulty: 'Intermediate',
      defending: true,
      brief: 'You lose the ball high up. Their receiver has turned to face upfield, your nearest forward is too far to affect the next pass, and two opponents are free in the center.',
      objective: 'How should the midfield react first?',
      options: [
        choice('send-all', 'Join a sprint to the ball', 'Ask both midfielders to chase behind the forward.', 'The receiver can release the ball before pressure arrives and take all three pursuers out of the play.'),
        choice('one-mark', 'Attach to one central receiver', 'Follow that player wherever they move.', 'The second central receiver still offers a forward pass and the team’s shape depends on one matchup.'),
        choice('drop-compact', 'Recover inside as a unit', 'Close the two central routes and get goal-side.', 'This delays the break and rebuilds support for the next defender who can engage.')
      ],
      answer: 'drop-compact',
      hint: 'Which players can affect the very next pass from where they stand now?',
      lesson: {
        headline: 'Recover together when the press cannot arrive',
        summary: 'The faced-up receiver can pass before a distant forward can challenge. The midfield’s best immediate influence is to close the central paths and give the team time to rebuild its defensive shape.',
        reads: [
          read('Check the time to pressure', 'An immediate press works when it can reach or steer the carrier. Once the carrier has turned and options are open, more chasing can leave those lanes even clearer.'),
          read('Rebuild the next press', 'Recovering inside puts players closer together. That lets the first defender step again when a pass slows play and teammates are in position to cover.')
        ],
        takeaway: 'Judge counterpressing by access to the ball and cover of its exits, not by the turnover alone.',
        source: sources.counterpress
      }
    },
    {
      id: 'transition-run-to-stretch',
      title: 'Make room for the carrier',
      topic: 'Supporting a break',
      difficulty: 'Intermediate',
      brief: 'Your teammate breaks forward with the ball. You are alongside them and one center back is backing away. The outside lane is clear, and another teammate provides support behind.',
      objective: 'Which off-ball run gives the defender the hardest decision?',
      options: [
        choice('stay-beside', 'Run close beside the carrier', 'Make a short pass easy throughout the break.', 'One defender can retreat down the same lane while watching both of you.'),
        choice('split-wide', 'Sprint into the open outside lane', 'Stay visible ahead and at a separate angle.', 'The defender must now guard the carrier’s lane and a meaningful pass to you.'),
        choice('drop-behind', 'Drop into the support role', 'Create a second safe pass behind the ball.', 'That duplicates the support already there and leaves only one threat running at the center back.')
      ],
      answer: 'split-wide',
      hint: 'How could your run make it harder for a single defender to see and cover both threats?',
      lesson: {
        headline: 'Stretch a retreating defender',
        summary: 'A run in another lane can help the counter even if the runner never receives. With separate threats, the defender must choose how much ground to give the ball carrier and how close to stay to a possible pass.',
        reads: [
          read('Stay far enough apart to create an angle', 'The outside run changes the geometry. If the defender slides outside, the carrier has more central room. If the defender stays in, the pass is open.'),
          read('Keep a usable connection', 'The run should stay within a playable passing distance and be available onside. Running too early or too far can remove the decision you were trying to create.')
        ],
        takeaway: 'During a counter, look for an off-ball run that opens a second lane and a choice for the defender.',
        source: sources.counter
      }
    },
    {
      id: 'defend-spring-the-sided-trap',
      title: 'Spring the wide trap',
      topic: 'Coordinated high press',
      difficulty: 'Advanced',
      direction: 'left', defending: true,
      brief: 'Their #2 receives near the top touchline. Your #9 cuts the pass back to #4, and your #8 has their holding midfielder in view. This wide pass is your team’s trigger.',
      objective: 'Which movement completes the trap before #2 can turn?',
      players: [
        home(11, 61, 26, 'Winger ready to jump'), home(9, 85, 31, 'Blocking the return pass'),
        home(8, 68, 50, 'Screening the holding midfielder'), away(2, 80, 14, 'Receiver at touchline'),
        away(4, 93, 49, 'Blocked return option'), away(6, 65, 68, 'Screened central option'),
        away(3, 87, 81, 'Far-side fullback')
      ],
      ball: 'a2',
      options: [
        move('run', 'h9', 'a4', 'abandon-lane', 'Send #9 straight toward their #4', 'Stand directly beside the return option.', 'Moving too far toward #4 takes #9 away from the lane and gives #2 time for a short forward pass.'),
        move('run', 'h8', 'a6', 'follow-pivot', 'Send #8 deep toward their #6', 'Follow the holding midfielder instead of screening the pass.', 'This leaves the ball carrier free and pulls #8 away from the central lane they already control.'),
        move('run', 'h11', 'a2', 'jump-with-support', 'Send #11 to their #2', 'Approach from inside as #9 and #8 hold their lanes.', '#11 presses the ball, the inside and return routes stay covered, and the line limits the outside escape.')
      ],
      answer: 'jump-with-support',
      hint: 'Two teammates have exit routes covered. Which player can close the receiver without undoing that work?',
      lesson: {
        headline: 'Close the ball once the exits are covered',
        summary: 'A pressing trap invites a pass into a predictable area, then compresses the available time and options. The touchline is useful here because #9 and #8 already affect the two short exits.',
        reads: [
          read('Share the trigger', '#11 can move while the pass is arriving because #9 and #8 know to hold their responsibilities. The same wide sprint, without those assignments, would leave an easy way out.'),
          read('Use the angle of the jump', 'An inside approach protects against a turn into midfield. A return pass that slips around the screen or a direct ball over the trap still has to be defended by the next line.')
        ],
        takeaway: 'Look for the teammates closing passes before judging whether a wide press is coordinated.',
        source: sources.highPress
      }
    },
    {
      id: 'defend-curve-the-run',
      title: 'Press two options with one run',
      topic: 'Cover shadow',
      difficulty: 'Advanced',
      defending: true,
      brief: 'As the striker, you are the only player close enough to press a center back. Their holding midfielder is directly behind your likely approach, and your winger is ready to close the pass toward the line.',
      objective: 'Which route supports the team’s plan to send play wide?',
      options: [
        choice('shortest-route', 'Sprint straight at the center back', 'Take the shortest route even if it comes from the outside.', 'The ball carrier can play inside if your sprint takes you out of the passing lane to the holding midfielder.'),
        choice('curve-inside', 'Arc the run through the inside lane', 'Pressure the ball with the holding midfielder behind your approach.', 'You can hurry the center back while making the pass into midfield difficult.'),
        choice('mark-pivot', 'Stay tight to the holding midfielder', 'Prevent the inside pass by staying with that player.', 'The center back would have time to carry forward or choose a diagonal before your winger could close it.')
      ],
      answer: 'curve-inside',
      hint: 'Imagine a line from the ball to the midfielder. What happens if your run stays in that line?',
      lesson: {
        headline: 'Keep the receiver in your cover shadow',
        summary: 'A cover shadow is the passing space behind a pressing player that the ball carrier cannot easily play through. An angled run can affect the ball and screen the central midfielder in the same movement.',
        reads: [
          read('Change the angle, not just the speed', 'The shortest sprint may approach from the wrong side and open the central pass. Bending through the inside lane keeps the midfielder screened as the gap to the ball closes.'),
          read('Expect the pass you leave open', 'Your winger is ready to step if the ball goes wide. The press can guide the play because the next defender is prepared for the available option.')
        ],
        takeaway: 'When a striker bends a press, see which receiver stays hidden behind their route.',
        source: sources.screen
      }
    },
    {
      id: 'defend-drop-together',
      title: 'Read the unpressured passer',
      topic: 'Defensive line depth',
      difficulty: 'Advanced',
      defending: true,
      brief: 'Your line is near halfway. The opponent with the ball has time to look up, opens their hips for a long pass, and a fast forward starts onside.',
      objective: 'What should the back line do together at this cue?',
      options: [
        choice('hold-line', 'Hold the high line', 'Wait in place until you see the direction of the pass.', 'The passer has time to deliver in behind and the runner gets a head start while you wait.'),
        choice('solo-drop', 'Drop only the nearest center back', 'Let the rest of the line stay high.', 'The deeper defender can keep multiple runners onside while leaving that defender isolated.'),
        choice('coordinated-drop', 'Drop together and open to run', 'Protect the space behind while keeping the line connected.', 'A coordinated drop reduces the runway for the forward and keeps cover available if the pass comes.')
      ],
      answer: 'coordinated-drop',
      hint: 'Can the passer strike the ball in behind before anyone reaches them?',
      lesson: {
        headline: 'Adjust depth to the pressure on the ball',
        summary: 'The unpressured passer can choose the timing and height of a delivery. Dropping as a unit gives the back line a chance to defend the space the forward is trying to run into.',
        reads: [
          read('Read the passer and runner together', 'The player with the ball can look up while the forward starts from an onside position. Those cues make the space behind the line the urgent threat.'),
          read('Keep the line connected', 'One player dropping alone changes the offside line and can unlock extra runs. A shared call helps the defenders move together and still cover each other.')
        ],
        takeaway: 'A high line can squeeze play when the ball is pressured. Check what changes when the passer is free.',
        source: sources.depth
      }
    },
    {
      id: 'defend-track-blindside-channel',
      title: 'Find the runner behind your shoulder',
      topic: 'Blindside channel run',
      difficulty: 'Advanced',
      direction: 'left', defending: true,
      brief: 'Their #10 has time to pass. Your #4 steps with the dropping #9 as their #11 starts behind your #3’s inside shoulder. Your #6 has their #8 covered.',
      objective: 'What should #3 turn to track?',
      players: [
        home(3, 31, 75, 'Fullback on the far side'), home(4, 45, 43, 'Center back following #9'),
        home(6, 46, 23, 'Midfielder covering support'), away(10, 72, 46, 'Ball carrier facing forward'),
        away(9, 55, 40, 'Dropping striker'), away(11, 40, 63, 'Runner attacking the seam'),
        away(8, 61, 20, 'Marked support option')
      ],
      ball: 'a10',
      options: [
        move('run', 'h3', 'a11', 'track-inside-shoulder', 'Track their #11 inside', 'Open up and protect the seam between fullback and center back.', '#3 takes the run that can enter the space behind the stepping center back.'),
        move('run', 'h3', 'a9', 'follow-striker', 'Follow their #9 too', 'Help the center back challenge the dropping striker.', '#4 has already stepped to that player. Doubling up opens the seam for #11.'),
        move('run', 'h3', 'a8', 'chase-midfielder', 'Shift toward their #8', 'Try to prevent the upper-side support pass.', '#6 already covers that threat, and #11 is running toward the space nearest your goal.')
      ],
      answer: 'track-inside-shoulder',
      hint: 'Who is moving toward the space your center back has just left?',
      lesson: {
        headline: 'Defend the space opened by the first run',
        summary: '#9’s movement draws the center back forward. #11 starts outside #3’s direct view and can attack the seam between defenders while everyone looks at the dropping striker.',
        reads: [
          read('Scan at the trigger', 'As #4 steps out and the passer looks up, #3 can check the inside shoulder. That shows the second run before the ball leaves #10’s foot.'),
          read('Open the body for the race', 'Turning to see the carrier and the runner helps #3 protect goal-side space. Following the dropping player would take both defenders away from the lane.')
        ],
        takeaway: 'When one attacker comes short, look for another running through the space that defender leaves.',
        source: sources.blindside
      }
    },
    {
      id: 'defend-stop-the-wall-return',
      title: 'Protect the pass after the pass',
      topic: 'Defending a one-two',
      difficulty: 'Advanced',
      defending: true,
      brief: 'Their winger plays inside to a striker and immediately runs past your fullback. The center back has stepped to the striker, who can return the ball first-time.',
      objective: 'What should the fullback protect now?',
      options: [
        choice('block-return', 'Turn and track the winger’s continuation', 'Protect the lane for the return pass behind you.', 'This covers the second action while the center back handles the first receiver.'),
        choice('press-wall', 'Join the center back on the striker', 'Try to win the ball with two defenders.', 'The striker only needs one touch to find the winger running behind both defenders.'),
        choice('hold-offside', 'Stay in place to catch the winger offside', 'Trust your own position to set the line.', 'The opponent’s depth is judged against the whole line at the return pass. Your position alone may leave the runner onside.')
      ],
      answer: 'block-return',
      hint: 'Which attacker changes their threat after releasing the ball?',
      lesson: {
        headline: 'The passer can become the next runner',
        summary: 'A one-two uses a quick return from a teammate to bypass a defender. Once the fullback sees the winger continue, the dangerous lane is the one behind them where the return can arrive.',
        reads: [
          read('See the second action early', 'The return pass can be first-time. Turning with the winger starts the recovery before the striker reaches the ball.'),
          read('Coordinate pressure and cover', 'The center back can hurry the striker while the fullback takes the run. If both close the striker, the return pass beats both jobs at once.')
        ],
        takeaway: 'When a player passes and accelerates immediately, follow what the run is trying to open.',
        source: sources.groups
      }
    },
    {
      id: 'defend-shift-with-the-switch',
      title: 'Hand over the switch',
      topic: 'Weak-side adjustment',
      difficulty: 'Advanced',
      defending: true,
      brief: 'A diagonal leaves the far side and flies toward a winger beside your touchline. Your fullback is the closest defender. You start inside as the winger’s teammate underlaps toward the box.',
      objective: 'What is your best supporting move while the ball travels?',
      options: [
        choice('race-out', 'Race alongside the fullback to the winger', 'Try to shut down the first touch with two players.', 'The underlap can take both defenders out once the winger redirects the ball inside.'),
        choice('keep-inside-cover', 'Shift across behind and inside the fullback', 'Cover the underlapping lane and stay close enough to help.', 'The fullback can pressure the first touch while you protect the route into the box.'),
        choice('stay-in-old-block', 'Hold your original position', 'Keep the old side of the block connected.', 'The switch changes where your team needs support. Staying still lets the underlap reach the box before you engage.')
      ],
      answer: 'keep-inside-cover',
      hint: 'Your fullback can reach the receiver first. What second threat will that movement uncover?',
      lesson: {
        headline: 'Shift the cover with the pressure',
        summary: 'A long switch changes the side of the press. The fullback attacks the ball’s new side, and the supporting player moves with them to protect the lane behind and inside.',
        reads: [
          read('Travel while the ball is in the air', 'A diagonal gives defenders time to adjust. Moving while it travels lets the fullback and cover arrive in useful positions before the winger can combine.'),
          read('Share the first and second threats', 'The winger is the first receiver. The underlap is an inside run that can become the next option. Different defenders can handle those threats without chasing the same ball.')
        ],
        takeaway: 'On a switch, watch who crosses to the receiver and who rebuilds the inside cover.',
        source: sources.block
      }
    },
    {
      id: 'transition-recover-central-lane',
      title: 'Sprint back through the middle',
      topic: 'Defensive recovery angle',
      difficulty: 'Advanced',
      direction: 'left', defending: true,
      brief: 'You lose the ball with several players high. Your #2 contains the new carrier near the top line, and both center backs have been pulled outward. Their #9 breaks toward the open middle.',
      objective: 'Where should your recovering #6 go first?',
      players: [
        home(6, 61, 70, 'Recovering holding midfielder'), home(2, 49, 23, 'Containing the ball'),
        home(4, 30, 22, 'Top-side center back'), home(5, 27, 76, 'Far-side center back'),
        away(7, 63, 15, 'Ball carrier after turnover'), away(9, 42, 49, 'Uncovered central runner'),
        away(11, 48, 86, 'Far winger')
      ],
      ball: 'a7',
      options: [
        move('run', 'h6', 'a7', 'chase-carrier', 'Run across to their #7', 'Help #2 chase the ball on the top side.', 'The long cross-field run is unlikely to arrive before #7 can find the uncovered striker.'),
        move('run', 'h6', 'a11', 'follow-far-wing', 'Pick up their #11', 'Protect against a long switch to the far winger.', 'Your deepest far defender is already available. The open central route is shorter and more direct.'),
        move('run', 'h6', 'a9', 'recover-through-center', 'Recover goal-side of their #9', 'Cut the central route before the pass or carry reaches it.', '#6 reconnects the center backs and makes the quickest path to goal harder.')
      ],
      answer: 'recover-through-center',
      hint: 'The carrier is being slowed. Which route could still bypass both center backs with one action?',
      lesson: {
        headline: 'Recover toward the dangerous space',
        summary: 'A recovery run is useful when it protects the space the attack can reach next. Here #2 already influences the ball, so #6 can use the time to get between the central striker and goal.',
        reads: [
          read('Use the time your teammate buys', '#2 makes a direct sprint up the touchline harder. Running to support #2 duplicates pressure, while recovering centrally puts a defender in the open route.'),
          read('Connect the deepest defenders', 'The center backs are too wide to cover the same direct pass. #6 can occupy the gap until the defenders narrow and the team has stronger cover.')
        ],
        takeaway: 'During a recovery, check whether your teammates need more pressure or someone protecting the next lane.',
        source: sources.loss
      }
    },
    {
      id: 'transition-win-the-second-contact',
      title: 'Read where the header will fall',
      topic: 'Second-ball coverage',
      difficulty: 'Advanced',
      direction: 'left', defending: true,
      brief: 'The opponents escape your high press with a long ball. Your #4 is already under the first aerial duel. Their #8 waits for a knockdown inside, while your #5 covers the space behind #4.',
      objective: 'Which player should your #6 cover before the first contact?',
      players: [
        home(6, 43, 71, 'Midfielder covering the second action'), home(4, 40, 42, 'Challenging for first contact'),
        home(5, 24, 49, 'Cover behind the duel'), away(1, 91, 49, 'Goalkeeper playing long'),
        away(9, 50, 35, 'Contesting the header'), away(8, 54, 57, 'Waiting for a central knockdown'),
        away(11, 60, 82, 'Wide outlet')
      ],
      ball: 'a1',
      options: [
        move('run', 'h6', 'a9', 'double-aerial', 'Join the duel with their #9', 'Go under the same header as #4.', 'Both players can be stranded at the first contact if it falls to the waiting midfielder.'),
        move('run', 'h6', 'a8', 'cover-the-bounce', 'Close the space to their #8', 'Take an inside position ready for the knockdown.', 'This lets #4 contest the header and gives your team a player at the most likely second contact.'),
        move('run', 'h6', 'a11', 'fan-out', 'Follow their #11 wide', 'Be first to a possible wide deflection.', 'That moves away from the midfielder who is already set for the direct knockdown.')
      ],
      answer: 'cover-the-bounce',
      hint: '#4 can attack the first ball. What happens if neither player controls it cleanly?',
      lesson: {
        headline: 'Defend the second ball as a separate job',
        summary: 'The second ball is the loose or redirected ball after the first challenge. Your #4 attacks the header and #5 protects depth. #6 can position for the next contact instead of duplicating either job.',
        reads: [
          read('Watch the support around a direct ball', 'Their #9 may try to cushion the header toward #8. That support position matters as much as the flight of the original kick.'),
          read('Stay ready to switch possession', 'If #6 wins the loose ball, a simple outlet can take the team from defending a direct pass to building its own attack while opponents are still near the duel.')
        ],
        takeaway: 'On a long ball, watch the first challenger and the players moving where the loose ball might fall.',
        source: sources.secondBall
      }
    },
    {
      id: 'transition-keeper-manage-depth',
      title: 'Reset the keeper’s depth',
      topic: 'Goalkeeper in defensive transition',
      difficulty: 'Advanced',
      defending: true,
      brief: 'Your keeper starts high behind the back line. A turnover frees an opponent facing goal with time to shoot long, while your two center backs have the striker covered.',
      objective: 'What adjustment best protects the immediate threat?',
      options: [
        choice('step-further', 'Sprint farther out', 'Try to intercept a pass before it reaches the striker.', 'The opponent can shoot before the keeper arrives, and the defenders already give the team cover on the striker.'),
        choice('adjust-depth', 'Retreat into a set shot-defending position', 'Reduce the space behind and stay available for a through ball.', 'The keeper protects the exposed goal while remaining connected to the defenders.'),
        choice('goal-line', 'Drop immediately onto the goal line', 'Give up all depth behind the back line.', 'That protects against a long shot, but it gives away more ground than needed if the next action becomes a through pass.')
      ],
      answer: 'adjust-depth',
      hint: 'What can the ball carrier do directly while the defenders have the pass target managed?',
      lesson: {
        headline: 'Reassess the space behind the keeper',
        summary: 'A high starting position helps a goalkeeper sweep passes behind defenders. When the carrier can shoot directly and the striker is covered, the keeper can adjust toward goal and get balanced for the shot.',
        reads: [
          read('Read how much control the defenders have', 'The two center backs have the striker covered, so the goalkeeper can give more attention to the ball itself. If an attacker breaks free, the decision may change.'),
          read('Set before the strike', 'Retreating while the opponent prepares the next action gives the keeper time to get their feet under them. Running backward at the moment of contact makes a change of direction harder.')
        ],
        takeaway: 'The keeper’s depth changes with pressure on the ball, available runners and the space behind the line.',
        source: sources.keeperDepth
      }
    },
    {
      id: 'transition-bounce-out-of-the-cage',
      title: 'Escape with the first layoff',
      topic: 'Breaking a counterpress',
      difficulty: 'Advanced',
      brief: 'Your #10 intercepts facing their own goal. Two opponents close from the top and center. Your #8 has dropped diagonally below the press and can see #11 beyond it.',
      objective: 'Which first pass increases the chance of a clean exit?',
      players: [
        home(10, 52, 46, 'Intercepting midfielder'), home(8, 43, 74, 'Open diagonal support'),
        home(11, 69, 86, 'Forward outlet beyond the pressure'), home(9, 73, 36, 'Striker behind the press'),
        away(6, 59, 31, 'Upper presser'), away(8, 62, 45, 'Central presser'),
        away(4, 82, 28, 'Deeper center back')
      ],
      ball: 'h10',
      options: [
        move('pass', 'h10', 'h11', 'force-the-final-pass', 'Turn and try to find #11 directly', 'Attempt the exit without using support.', 'The final outlet is good, but the turn exposes the ball to both pressers first.'),
        move('pass', 'h10', 'h9', 'carry-into-lane', 'Force a pass into #9', 'Try to thread the ball through their closing players.', 'The pressers occupy the inside lanes and their deeper defender is ready for #9.'),
        move('pass', 'h10', 'h8', 'bounce-to-eight', 'Lay the ball off to #8', 'Use the open angle below and behind the ball.', '#8 can receive facing forward and find #11 while the press is still chasing #10.')
      ],
      answer: 'bounce-to-eight',
      hint: 'Who can see both the pressure and the forward outlet without turning?',
      lesson: {
        headline: 'Change who faces the game',
        summary: 'The regain draws two opponents toward a player who is facing backward. A quick layoff moves the ball to #8 where the press is thinner and the receiver can see the forward outlet.',
        reads: [
          read('Make the support diagonal', 'Dropping below and behind the ball gives #8 a visible angle for one touch. Standing directly behind #10 would make it easier for the same presser to remove both options.'),
          read('Use the free player’s view', '#11 is useful on the second pass because #8 can play it without turning into the closing players. The short layoff buys time to use an option that already existed.')
        ],
        takeaway: 'A quick pass away from a turnover can beat the counterpress by changing the receiver’s angle of view.',
        source: sources.escape
      }
    },
    {
      id: 'transition-leave-an-outlet',
      title: 'Keep a runner for the regain',
      topic: 'Rest attack',
      difficulty: 'Advanced',
      brief: 'Your team defend deep late in a match. You are the fastest forward. Their far fullback has advanced, your midfielder already covers the deepest passing lane, and your team wants a counter outlet if they regain.',
      objective: 'Where can you help the next attack without undoing the block?',
      options: [
        choice('balance-outlet', 'Hold an outlet near the vacated flank', 'Stay close enough to connect, then threaten the space behind the fullback.', 'Your team keeps defensive coverage and has a real first target if possession turns over.'),
        choice('drop-next-to-six', 'Drop directly beside your holding midfielder', 'Add another player to the same central screening lane.', 'That covers an area a teammate already manages and leaves the regain with nobody upfield to release.'),
        choice('stay-high-center', 'Wait high between both center backs', 'Ask for a direct clearance into your feet.', 'Both center backs can contest a central pass and your team has a clearer channel outside them.')
      ],
      answer: 'balance-outlet',
      hint: 'Which defender has already left a space your teammates can reach after winning the ball?',
      lesson: {
        headline: 'Prepare the counter before the regain',
        summary: 'Rest attack is how a defending team preserves a useful outlet while it is out of possession. Your forward can stay available for the first pass into the flank the other team has left open.',
        reads: [
          read('Keep the defensive job accounted for', 'An advanced outlet is viable because the deeper passing lane is already covered. Leaving a necessary defensive lane open would change the balance of the decision.'),
          read('Give the first pass a destination', 'A teammate winning the ball under pressure can play into a known channel. The forward’s starting position lets them use that space before the opposing fullback recovers.')
        ],
        takeaway: 'Watch where a counter-attacking forward stands before their team wins the ball.',
        source: sources.restAttack
      }
    }
  ].map(puzzle));
})();
