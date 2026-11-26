(() => {
  const routines = 'https://www.fifatrainingcentre.com/en/game/game-analysis/set-plays/set-play-routines/';
  const sources = {
    throw: ['FIFA Training Centre · Attacking throw-ins', 'https://www.fifatrainingcentre.com/en/game/tournaments/fu17wwcfu17wwc/2026/throw-ins-generating-attempts-at-goal-in-the-attacking-half.php'],
    short: ['FIFA Training Centre · Short-corner decisions', routines + 'short-corners-structure-and-decision-making-in-chelseas-set-plays.php'],
    flick: ['UEFA · Europa League goals analysis', 'https://www.uefa.com/uefaeuropaleague/news/02a2-1ff0badb01a3-482445d15b0e-1000--europa-league-goals-analysis-of-the-league-phase/'],
    cover: ['FIFA Training Centre · Ways to defend corners', 'https://www.fifatrainingcentre.com/en/game/game-analysis/set-plays/corners/defending-corners-zonal-or-player-to-player.php'],
    long: ['FIFA Training Centre · Long-range free kicks', routines + 'direct-free-kicks-overcoming-long-distances.php'],
    close: ['FIFA Training Centre · Short-range free kicks', routines + 'direct-free-kicks-fine-margins-at-short-distance.php'],
    kickoff: ['FIFA Training Centre · Attacking space from kick-offs', routines + 'kick-offs-entice-pressure-to-attack-space-in-behind.php'],
    wide: ['FIFA Training Centre · Wide free kicks and the far post', routines + 'wide-free-kicks-blocking-the-last-defender-in-the-line.php'],
    outlet: ['FIFA Training Centre · Outlets from defensive corners', routines + 'defensive-corners-exploiting-attacking-outlets.php'],
    penalty: ['FIFA Training Centre · Penalty-kick decisions', routines + 'messi-penalties-at-the-fifa-world-cup-2022-seven-steps-to-immortality.php']
  };

  const home = (number, x, y, role) => ({ id: 'h' + number, side: 'home', number, x, y, role });
  const away = (number, x, y, role) => ({ id: 'a' + number, side: 'away', number, x, y, role });

  const board = (ball, players, direction = 'right') => ({ ball, players, direction });
  const pass = (from, to, label, detail, feedback) => ({ from, to, kind: 'pass', label, detail, feedback });
  const choice = (label, detail, feedback) => ({ label, detail, feedback });

  function add({ id, title, difficulty, topic, brief, objective, field, options, correct, hint, headline, summary, reads, takeaway, reference }) {
    const [sourceTitle, url] = sources[reference];
    window.TOUCHLINE_PUZZLES.push({
      id: 'set-' + id, title, topic, difficulty, category: 'Set Pieces',
      minutes: difficulty === 'Advanced' ? 2 : 1, brief, objective,
      ...(field ?? { format: 'quiz' }),
      options: options.map((option, index) => ({ ...option, id: 'move-' + (index + 1) })),
      answer: 'move-' + correct, hint,
      lesson: { headline, summary, reads: reads.map(([title, body]) => ({ title, body })), takeaway, source: { title: sourceTitle, url } }
    });
  }

  [
    {
      id: 'safe-throw', title: 'Keep the throw-in', difficulty: 'Beginner', topic: 'Throw-ins',
      brief: '#2 is taking a throw-in in your own half. #7 is being followed down the line, while #4 has room to control a shorter throw.',
      objective: 'Which first ball gives your team the most secure possession?',
      field: board('h2', [home(2, 30, 9, 'Thrower'), home(4, 18, 37, 'Open center back'), home(7, 52, 14, 'Marked winger'), home(8, 49, 48, 'Central midfielder'), away(3, 63, 17, 'Tracking defender'), away(9, 39, 29, 'Pressing forward'), away(6, 59, 59, 'Midfield marker')]),
      options: [
        pass('h2', 'h7', 'Throw down the line to #7', 'Go as far forward as you can.', 'The defender is close enough to contest the first touch and pin #7 against the line.'),
        pass('h2', 'h4', 'Throw to the open #4', 'Use the short option behind the ball.', '#4 has space to control the ball and choose a next pass.'),
        pass('h2', 'h8', 'Throw inside to #8', 'Try to reach the central midfielder.', 'The forward is close to the line of the throw, and a second opponent can pressure #8 on arrival.')
      ],
      correct: 2, hint: 'Look for the receiver who has time for a first touch.',
      headline: 'The first touch comes first', summary: 'The short backward throw finds #4 in space. With fewer opponents around the receiver, one teammate can control the ball and move play away from the touchline.',
      reads: [['Read the receiver', 'A clear lane only gets the ball there. The receiver also needs room to bring it down.'], ['Reconnect after releasing', 'Once the ball is in play, #2 can step back onto the field and offer #4 another passing angle.']],
      takeaway: 'At a deep throw-in, look at the receiver’s next touch before asking how far forward you can throw.', reference: 'throw'
    },
    {
      id: 'short-corner', title: 'Use the free player', difficulty: 'Beginner', topic: 'Attacking corners',
      brief: 'The defenders have packed the box. Your #8 has stepped out as a short option, and nobody has followed.',
      objective: 'Which delivery keeps the ball and gives you a new crossing angle?',
      field: board('h7', [home(7, 93, 10, 'Corner taker'), home(8, 73, 18, 'Free short option'), home(9, 87, 39, 'Near-post runner'), home(5, 85, 73, 'Far-post runner'), away(3, 91, 24, 'Near-post guard'), away(1, 94, 50, 'Goalkeeper'), away(4, 94, 62, 'Far-side marker'), away(6, 72, 49, 'Penalty-spot cover')]),
      options: [
        pass('h7', 'h8', 'Take it short to #8', 'Bring the free teammate into play.', '#8 can receive facing the box and change the angle of the next ball.'),
        pass('h7', 'h9', 'Drive it toward #9', 'Play early to the front post.', 'The near-post guard already has the angle to reach that delivery first.'),
        pass('h7', 'h5', 'Float it across to #5', 'Try the runner on the opposite side.', 'The far-side marker has enough time to line up a challenge on a floating ball.')
      ],
      correct: 1, hint: 'You have an extra player outside the packed defensive shape.',
      headline: 'Move the delivery point', summary: 'Taking the corner short gets #8 on the ball before a defender can close. The next delivery can start from a different angle against a defense that had set up for the corner flag.',
      reads: [['Make a defender decide', 'If someone steps out, their starting space may open for a runner. If everyone stays, #8 has room to choose the delivery.'], ['Give the receiver an angle', '#8 can face the box from the pass and judge pressure before crossing.']],
      takeaway: 'When the box is crowded and a short teammate is free, change where the cross comes from.', reference: 'short'
    },
    {
      id: 'front-post-run', title: 'Reach the first runner', difficulty: 'Beginner', topic: 'Attacking corners',
      brief: 'Your #9 has a head start toward the near post. The goalkeeper and defenders are set across the middle and far side.',
      objective: 'Who has the best chance to make the first attacking contact?',
      field: board('h7', [home(7, 94, 10, 'Corner taker'), home(9, 86, 28, 'Near-post runner'), home(4, 82, 51, 'Central runner'), home(11, 87, 81, 'Far-post runner'), away(1, 95, 52, 'Goalkeeper'), away(5, 91, 65, 'Far-post defender'), away(6, 72, 59, 'Central defender')]),
      options: [
        pass('h7', 'h11', 'Float it toward #11', 'Target the far-post runner.', 'The far-side defender can meet the ball before #11 if it hangs in the air.'),
        pass('h7', 'h4', 'Deliver toward #4', 'Send it through the middle.', 'The central delivery brings the goalkeeper within reach and has a defender nearby.'),
        pass('h7', 'h9', 'Play early to #9', 'Hit the channel in front of the near post.', '#9 can move onto the ball before the defenders can cross over.')
      ],
      correct: 3, hint: 'Which runner can reach the ball before the defense can shift?',
      headline: 'Attack the first available space', summary: '#9’s early near-post movement opens the shortest delivery. A first contact there can direct the ball toward goal or send it across for a second runner.',
      reads: [['Read the start of the run', 'An early step makes it harder for a defender already set in the center to get to the front space.'], ['Leave a second target', 'A teammate in a deeper lane can react if #9 redirects the ball across the goalmouth.']],
      takeaway: 'Watch who wins the first touch on a corner and who is ready for the second.', reference: 'flick'
    },
    {
      id: 'long-kick-pass', title: 'Play the long free kick', difficulty: 'Beginner', topic: 'Free kicks',
      brief: 'You have a direct free kick 36 yards from goal. Your kicker struggles for accuracy from this distance, and a wide teammate can receive unmarked with space to advance.',
      objective: 'How can you keep the attack alive?',
      options: [
        choice('Shoot with full power', 'Try to beat the keeper immediately.', 'Power alone does not solve the distance or your kicker’s accuracy from here.'),
        choice('Pass into the free wide space', 'Give the winger time to move the attack closer.', 'The winger can take a touch and choose a useful angle for the next action.'),
        choice('Float the ball down the middle', 'Ask one striker to contest two tall defenders.', 'The defense already controls that first contact and can aim its clearance.')
      ],
      correct: 2, hint: 'Consider where you can deliver accurately with the players on the field.',
      headline: 'Pick a route that fits the kicker', summary: 'A direct free kick permits a shot, but the available range and player skill matter. Passing to the winger trades a difficult long shot for a controlled attack from a better position.',
      reads: [['Measure the distance', 'Long-range attempts need enough pace and control to trouble a goalkeeper who can watch the flight.'], ['Use the player in space', 'The winger can receive, carry the ball closer, and judge whether to cross or combine.']],
      takeaway: 'Before committing to a long free-kick shot, compare it with the positions your team can reach in one accurate pass.', reference: 'long'
    },
    {
      id: 'stay-with-runner', title: 'Track your corner mark', difficulty: 'Beginner', topic: 'Defending corners',
      brief: 'You are assigned to the opponent’s #9 at a corner. A teammate is covering the near-post space. #9 suddenly changes direction and runs behind you.',
      objective: 'What should you do within your team’s marking plan?',
      options: [
        choice('Follow #9 and see the cross', 'Turn to stay between the runner and goal.', 'You maintain the assigned matchup and can still see where the ball is going.'),
        choice('Sprint to the near-post zone', 'Join the teammate already guarding that space.', 'You duplicate the zone coverage and leave the runner free behind you.'),
        choice('Wait where you started', 'Watch the ball and keep your exact spot.', 'That leaves #9 untracked even though your role is to follow that player.')
      ],
      correct: 1, hint: 'Which defender is responsible for the moving player in this setup?',
      headline: 'Track the player you are assigned', summary: 'In player-to-player marking, your starting spot follows the opponent’s position. Staying close to #9 while seeing the ball helps you contest the delivery, and your teammate can keep their near-post role.',
      reads: [['See ball and runner', 'A slightly open stance makes it easier to check the cross without losing sight of #9.'], ['Trust the other role', 'Your teammate is already responsible for the near-post space. Follow the runner and avoid two players doing the same job.']],
      takeaway: 'On a defensive corner, check whether your assignment is a player or a space.', reference: 'cover'
    },
    {
      id: 'second-ball', title: 'Meet the second ball', difficulty: 'Intermediate', topic: 'Defending corners',
      brief: 'A defender heads the corner away from goal. Your #6 collects it near the edge as opponents close. #2 is free outside the crowd and available for a short pass.',
      objective: 'Which pass moves the second ball away from pressure without giving it back?',
      field: board('h6', [home(6, 27, 57, 'Player collecting the clearance'), home(2, 34, 82, 'Open wide outlet'), home(10, 47, 46, 'Marked central outlet'), home(1, 10, 47, 'Goalkeeper'), away(7, 29, 38, 'Closing attacker'), away(8, 39, 54, 'Central interceptor'), away(9, 19, 67, 'Forward near goal')]),
      options: [
        pass('h6', 'h10', 'Force the central pass to #10', 'Play straight through the recovering attackers.', '#8 can step into the lane before #10 can help.'),
        pass('h6', 'h1', 'Play it back toward #1', 'Return it toward the crowded goalmouth.', 'The forward can pressure the return toward your own goal.'),
        pass('h6', 'h2', 'Find #2 outside the crowd', 'Use the free wide outlet.', '#2 can control the ball away from the players who reacted to the clearance.')
      ],
      correct: 3, hint: 'The dangerous first ball is clear. Look for the free player outside the cluster.',
      headline: 'A clearance can become possession', summary: 'The second ball is the next contest after the first header or clearance. #6 gives the team control by finding #2 outside the crowd rather than sending possession back into it.',
      reads: [['Stay alert after first contact', 'The defense is still vulnerable while the attack can recover a loose clearance and put it back into the box.'], ['Keep the new angle', 'A short pass away from the pressure gives the recipient a chance to protect the ball or play upfield.']],
      takeaway: 'When watching corners, follow where the first clearance lands and who is prepared to play it next.', reference: 'outlet'
    },
    {
      id: 'throw-open-body', title: 'Find the player facing in', difficulty: 'Intermediate', topic: 'Throw-ins',
      brief: 'At an attacking throw-in, #7 and #9 are facing the thrower with defenders tight to them. #8 peels diagonally away and is already facing the center.',
      objective: 'Who is positioned to move the attack inside on the next touch?',
      field: board('h2', [home(2, 60, 9, 'Thrower'), home(7, 75, 17, 'Marked wide player'), home(9, 73, 47, 'Marked striker'), home(8, 51, 34, 'Midfielder facing inside'), away(3, 85, 26, 'Wide defender'), away(5, 83, 45, 'Tracking center back'), away(6, 63, 61, 'Central cover')]),
      options: [
        pass('h2', 'h9', 'Throw high to #9', 'Let the striker hold off the defender.', '#9 can shield the ball, but the defender prevents the turn needed to move inside.'),
        pass('h2', 'h8', 'Find #8 at the diagonal angle', 'Aim for the player already facing inside.', '#8 can direct the first touch toward the center and play away from pressure.'),
        pass('h2', 'h7', 'Throw straight to #7', 'Keep the exchange near the line.', '#7 can return it, but their stance and the defender make the next touch inside harder.')
      ],
      correct: 2, hint: 'Body position changes which direction a receiver can play next.',
      headline: 'Throw to open shoulders', summary: '#8’s diagonal movement creates a passing line and allows the first touch toward the middle. #7 and #9 would have to turn through immediate pressure to do the same.',
      reads: [['Watch the angle before release', 'A diagonal option gives the thrower a different lane from the two tightly marked targets.'], ['Use the direction of the first touch', '#8’s stance lets the next action go away from the line and opens more of the field.']],
      takeaway: 'A good throw-in option can control the ball and see where to send it next.', reference: 'throw'
    },
    {
      id: 'kickoff-space', title: 'Read the kick-off press', difficulty: 'Intermediate', topic: 'Kick-offs',
      brief: 'Just after kick-off, #6 receives a return pass while three opponents step toward midfield. #11 starts an onside run into the open bottom channel and #6 has time to look up.',
      objective: 'Which pass uses the space the press has left?',
      field: board('h6', [home(6, 38, 50, 'Deep distributor'), home(11, 62, 81, 'Runner attacking the open channel'), home(9, 60, 44, 'Central forward'), home(2, 33, 19, 'Right back'), away(7, 52, 17, 'Stepping forward'), away(8, 49, 52, 'Stepping midfielder'), away(4, 73, 56, 'Cover defender'), away(6, 64, 28, 'Near-side midfielder')]),
      options: [
        pass('h6', 'h11', 'Lead #11 into the channel', 'Use the space behind the stepping midfielders.', 'The bottom lane is open while opponents press the ball and protect the center.'),
        pass('h6', 'h9', 'Drill it into #9’s feet', 'Try to pass through the center of the press.', 'Their #8 is already near that passing line, and #9 would receive with cover behind.'),
        pass('h6', 'h2', 'Return the ball to #2', 'Keep it on the near side.', '#2 may retain it, but the near side has less space and the forward window can close.')
      ],
      correct: 1, hint: 'Look behind the opponents who have committed to stepping forward.',
      headline: 'Use the space created by pressure', summary: 'The short exchange invites opponents to step. Their movement opens a channel for #11 to run into while #6 still has time to deliver.',
      reads: [['Invite a specific movement', 'A short first action can bring the midfield forward and increase its distance from the defenders behind it.'], ['Send ball and runner together', 'Passing early lets #11 run onto the ball while the defenders are still turning.']],
      takeaway: 'On a kick-off, watch whether the short exchange is meant to move the defense before a longer pass.', reference: 'kickoff'
    },
    {
      id: 'keeper-side', title: 'Read the wall and keeper', difficulty: 'Intermediate', topic: 'Free kicks',
      brief: 'From 19 yards, the wall guards the near side and the keeper leans that way before the strike. Your kicker can hit a controlled low shot through the open lane to the far side.',
      objective: 'Which finish uses the lane that is actually open?',
      options: [
        choice('Shoot directly into the wall', 'Trust raw power to create a rebound.', 'The wall is across that lane and the rebound could favor either team.'),
        choice('Lift it high over the near side', 'Try to dip it sharply from close range.', 'This requires a steep rise and fall, and the keeper is already leaning toward that side.'),
        choice('Drive it low to the far side', 'Use the open lane before the keeper recovers.', 'A controlled low strike avoids the wall and asks the keeper to push off against their movement.')
      ],
      correct: 3, hint: 'Read what the wall covers and which side the keeper has already started toward.',
      headline: 'Use the opening that exists', summary: 'A short free kick gives the goalkeeper limited reaction time, especially after shifting their weight. Here the open lane lets the kicker use a low, accurate strike with no need to climb over the wall.',
      reads: [['Read the two obstacles', 'The wall takes away one part of goal. The goalkeeper’s stance changes how quickly the other part can be covered.'], ['Match height to distance', 'A close shot over the wall needs to drop quickly. An open ground route makes the simpler strike available.']],
      takeaway: 'When a free kick is close, compare the actual shooting lanes with the keeper’s first movement.', reference: 'close'
    },
    {
      id: 'protect-the-lead', title: 'Close out from the corner', difficulty: 'Intermediate', topic: 'Game management',
      brief: 'Your team leads by one late in the match. Two teammates are free by the corner and an opponent has stayed high waiting for a clearance.',
      objective: 'Which plan best balances keeping the ball and covering a turnover?',
      options: [
        choice('Play short and keep two behind the ball', 'Give the taker support and keep cover.', 'The nearby players can retain possession while the deeper pair stays between the outlet and goal.'),
        choice('Send both covering players into the box', 'Maximize the number of targets for a cross.', 'A clean clearance could release the high opponent with no direct cover.'),
        choice('Cross early to the near post', 'Risk a contested header while the short players wait.', 'With no clear advantage at the first contact, a contested cross adds avoidable turnover risk.')
      ],
      correct: 1, hint: 'Compare the likely value of a goal with the danger of losing the ball in this scoreline.',
      headline: 'The score changes the corner', summary: 'A short corner gives your team a chance to keep the ball. Leaving cover behind the play matters just as much because the opponent already has a runner positioned to counter.',
      reads: [['Use the free nearby support', 'The short pass gives the receiver a simple outlet instead of asking them to win a contested ball.'], ['Plan for the clearance', 'The players behind the ball can cover a direct release or collect a clearance while the short combination continues.']],
      takeaway: 'In the last minutes, read the score and both teams’ counterattacking positions before deciding how to take a corner.', reference: 'outlet'
    },
    {
      id: 'wide-free-kick', title: 'Find the late far-post run', difficulty: 'Advanced', topic: 'Wide free kicks',
      brief: 'Your #7 has a wide free kick. The defense has stepped toward the ball as a unit. #5 starts level with the defensive line and is arriving at the far post as the kick is taken.',
      objective: 'Which delivery reaches a runner the defenders have to turn to see?',
      field: board('h7', [home(7, 66, 13, 'Wide free-kick taker'), home(9, 74, 31, 'Near-side runner'), home(4, 72, 52, 'Central runner'), home(5, 83, 85, 'Late far-post runner'), away(3, 81, 18, 'Near-side defender'), away(6, 85, 39, 'First central defender'), away(4, 83, 61, 'Last far-side defender'), away(1, 94, 51, 'Goalkeeper')]),
      options: [
        pass('h7', 'h9', 'Feed #9 on the near side', 'Put the ball in front of the first defender.', 'The first defender can see both ball and runner and can step across.'),
        pass('h7', 'h5', 'Send the ball to #5', 'Drop it beyond the far end of the line.', 'The late runner attacks a space on the outside shoulder of the last defender.'),
        pass('h7', 'h4', 'Drive it to #4 in the center', 'Take the shortest route into the crowd.', 'The central defender starts between #4 and goal and is set to attack that delivery.')
      ],
      correct: 2, hint: 'Which runner starts outside the ball-side defender’s view?',
      headline: 'Make the last defender turn', summary: 'A late run beyond the last defender can arrive out of their direct view while they watch the kick. The far-post delivery makes that defender turn and adjust their body before contesting it.',
      reads: [['Stay level until the kick', 'The run succeeds only if #5 times the start from an onside position. Once the kick is taken, the runner can accelerate beyond the line.'], ['Deliver away from the keeper', 'The ball should reach the runner beyond the crowd without drifting close enough for the goalkeeper to claim it.']],
      takeaway: 'On wide free kicks, watch the runner and the last defender at the instant the ball is played.', reference: 'wide'
    },
    {
      id: 'zonal-overload', title: 'Protect the seam at a corner', difficulty: 'Advanced', topic: 'Defending corners',
      brief: 'You defend corners with zonal guards and two assigned markers. Three attackers start together near the far post, then two run into the gap between your central and far-post zones.',
      objective: 'How should the spare marker respond while the zonal guards keep their jobs?',
      options: [
        choice('Pull both zonal guards into the group', 'Follow the runners beyond their regular spaces.', 'That opens the central delivery zone and leaves the group able to separate the guards.'),
        choice('Stand by the kicker', 'Build pressure on the next short pass.', 'That helps against a short corner, but the attackers have committed to the gap between the zones.'),
        choice('Track a runner through the gap', 'Help the zone defenders keep a clear path to the ball.', 'An assigned marker can contest one run while the guards remain positioned to defend the delivery.')
      ],
      correct: 3, hint: 'Use the spare player to reduce the overload while leaving the central zone protected.',
      headline: 'Use two roles against a single overload', summary: 'In a hybrid corner defense, the spare marker can follow one incoming runner while the guards continue to defend their zones. That keeps the line of coverage intact and gives both guards a chance to read the ball.',
      reads: [['Identify the seam', 'The space between two zones can make it unclear which player should attack the delivery. A moving opponent benefits from that hesitation.'], ['Keep the roles complementary', 'The marker follows the run and the guards attack the ball in their areas. Both jobs matter when two opponents arrive together.']],
      takeaway: 'When a corner puts several runners into one seam, look for how the defense assigns the runners without weakening the zones.', reference: 'cover'
    },
    {
      id: 'defensive-corner-outlet', title: 'Release the spare outlet', difficulty: 'Advanced', topic: 'Corner counterattacks',
      brief: 'Your #4 wins the second ball after an opponent’s corner. #8 is tight to the original crowd, #2 is watched down the near line, and #11 is dropping into empty space on the far side.',
      objective: 'Which first pass can turn the clearance into a controlled counterattack?',
      field: board('h4', [home(4, 22, 53, 'Clearance collector'), home(8, 36, 42, 'Central outlet under pressure'), home(2, 34, 16, 'Marked near-side option'), home(11, 51, 81, 'Dropping far-side outlet'), away(7, 43, 25, 'Wide covering player'), away(9, 28, 29, 'Pressing attacker'), away(6, 45, 55, 'Central cover'), away(4, 65, 40, 'Covering defender')]),
      options: [
        pass('h4', 'h11', 'Release #11 on the far side', 'Pass to the unmarked outlet as they check back.', '#11 can collect away from the corner crowd and turn into the time created by the clearance.'),
        pass('h4', 'h8', 'Find #8 through the center', 'Play through the players chasing the clearance.', 'The central pass invites a challenge that could put the ball back near goal.'),
        pass('h4', 'h2', 'Force the near-side pass to #2', 'Look for the outlet close to the corner.', 'The defender can close #2 toward the line and trap the next touch.')
      ],
      correct: 1, hint: 'The second ball is secure for a moment. Which outlet can receive and pivot before the opposition resets?',
      headline: 'Turn out of the corner pressure', summary: '#11 receives outside the crowd while the opposition still has players close to your goal. That preserves control and gives the team a chance to advance before they recover.',
      reads: [['Earn the first pass', '#4 must be balanced enough to find #11 accurately. If the defender is about to win it back, ensuring the ball travels away from goal takes priority.'], ['Use the far outlet’s movement', '#11 checks back to receive with space, then can face upfield. A run straight away might make the first pass harder to complete.']],
      takeaway: 'After a defensive corner, watch for the first confident pass to an outlet away from the contested area.', reference: 'outlet'
    },
    {
      id: 'return-at-corner', title: 'Create a second crossing angle', difficulty: 'Advanced', topic: 'Attacking corners',
      brief: '#7 has already taken a short corner to #8. Two defenders jump toward #8. #7 has moved along the touchline and is onside, free and ready for a return pass.',
      objective: 'Which pass uses the defenders’ movement to create a clean delivery?',
      field: board('h8', [home(8, 71, 22, 'Receiver of the short corner'), home(7, 80, 8, 'Free taker available for return'), home(10, 67, 50, 'Closely watched edge player'), home(9, 90, 58, 'Target in the crowd'), away(3, 81, 30, 'First defender pressing #8'), away(6, 71, 38, 'Second defender pressing #8'), away(4, 79, 68, 'Box defender'), away(1, 95, 47, 'Goalkeeper')]),
      options: [
        pass('h8', 'h9', 'Force it into #9', 'Play through the pair pressing the ball.', 'The pressing defenders are in or close to that lane before the pass can reach the striker.'),
        pass('h8', 'h7', 'Play it back to #7', 'Use the wide return before the two defenders recover.', '#7 gets the next touch outside their press and has a better chance to deliver cleanly.'),
        pass('h8', 'h10', 'Pass to #10 at the edge', 'Move the ball inside along the press.', 'The second defender is already closing that inside lane and can contest the pass.')
      ],
      correct: 2, hint: 'Both pressers reacted to the first pass. Where did their attention come from?',
      headline: 'Make the press change direction', summary: 'The first pass pulled two defenders toward #8. Returning it to #7 makes them turn, and the taker can deliver from a cleaner lane while the box has less support.',
      reads: [['Read the press after the restart', 'Once two defenders commit to the receiver, their previous positions and the direction they are facing both matter.'], ['Time the supporting move', '#7 repositions before the press arrives and remains onside for the return. A late move may leave #8 with no release.']],
      takeaway: 'A short corner often depends on the second pass and how the defenders react to the first.', reference: 'short'
    },
    {
      id: 'penalty-plan', title: 'Commit to the penalty plan', difficulty: 'Advanced', topic: 'Penalties',
      brief: 'Your practiced penalty routine is to pick a corner before the run-up, aiming firmly within the post. The keeper stays balanced until your final stride. Your first target is still open.',
      objective: 'Which choice best fits this kicker’s practiced routine?',
      options: [
        choice('Use the chosen side and finish', 'Keep the strike you have already committed to.', 'The keeper has offered no early cue to justify sacrificing a clean, practiced strike.'),
        choice('Change sides on the final stride', 'Try to guess where the keeper might dive.', 'There is no early movement to read, and a late change can compromise contact and placement.'),
        choice('Try a late chip down the middle', 'Assume the keeper will leave the center.', 'This keeper has stayed central and balanced, making an improvised chip easier to save.')
      ],
      correct: 1, hint: 'A keeper who remains balanced has given you little information until very late.',
      headline: 'Know what triggers a change', summary: 'Some kickers cue off early goalkeeper movement, while others prioritize a preselected strike. This situation suits the planned finish because the keeper has stayed balanced and the target remains available.',
      reads: [['Use the routine you can execute', 'A practiced run-up and target simplify the final contact. A late change demands a skill the setup has not given this kicker.'], ['Avoid reading a cue that is absent', 'Stillness does not reliably reveal which way the keeper will dive. Let the quality of the chosen strike carry the decision.']],
      takeaway: 'When watching a penalty, distinguish a taker waiting for a keeper’s movement from a taker executing a preselected shot.', reference: 'penalty'
    }
  ].forEach(add);
})();
