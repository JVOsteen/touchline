(() => {
  'use strict';

  const lawPages = {
    3: 'the-players',
    7: 'the-duration-of-the-match',
    8: 'the-start-and-restart-of-play',
    9: 'the-ball-in-and-out-of-play',
    10: 'determining-the-outcome-of-a-match',
    11: 'offside',
    12: 'fouls-and-misconduct',
    13: 'free-kicks',
    14: 'the-penalty-kick',
    15: 'the-throw-in',
    16: 'the-goal-kick',
    17: 'the-corner-kick'
  };

  function rule(difficulty, { id, title, topic, brief, objective, hint, options, answer, headline, summary, reads, takeaway, law }) {
    const choices = options.map(([label, detail, feedback], index) => ({
      id: 'choice-' + (index + 1), label, detail, feedback
    }));
    return {
      id: 'rules-' + id, title, topic, difficulty, brief, objective, hint,
      format: 'quiz', category: 'Laws & Game Knowledge',
      minutes: difficulty === 'Advanced' ? 2 : 1,
      options: choices, answer: choices[answer].id,
      lesson: {
        headline, summary, reads: reads.map(([title, body]) => ({ title, body })), takeaway,
        source: {
          title: 'IFAB · Law ' + law + ' of the Laws of the Game',
          url: 'https://www.theifab.com/laws/latest/' + lawPages[law] + '/'
        }
      }
    };
  }

  const beginner = [
    {
      id: 'ball-over-the-line', title: 'Has it gone out?', topic: 'Ball in and out',
      brief: 'You chase the ball toward the touchline. For a moment most of it hangs over the outside edge, but part of the ball is still directly above the white line.',
      objective: 'What should you do?', hint: 'Think about the entire ball from a view straight above the line.',
      options: [
        ['Stop for a throw-in', 'Treat the ball as out.', 'Part of the ball is still above the touchline. The side that last touched it matters once the whole ball has crossed.'],
        ['Keep playing', 'Turn and put the ball back into space.', 'The ball has yet to cross the outside edge completely, so play continues.'],
        ['Wait for a dropped ball', 'Let the referee restart.', 'A ball partly over the line is still in play, and nothing in the situation calls for a dropped ball.']
      ],
      answer: 1, headline: 'Judge the whole ball',
      summary: 'The line counts as part of the playing area. The ball is out only once its entire shape has crossed the outer edge, in the air or on the ground.',
      reads: [
        ['Look above the line', 'The patch of grass a ball touches can be outside even though its curved side still overhangs the line. A view from directly above reveals the overlap.'],
        ['Keep the same test in the air', 'A chip can go fully over the line before landing back inside. It was already out at the instant it cleared the line.']
      ],
      takeaway: 'Play to the whistle while there is still overlap with the line.', law: 9
    },
    {
      id: 'last-touch-goal-line', title: 'Find the last touch', topic: 'Corner kicks',
      brief: 'Your team shoots from the edge of the area. The defending goalkeeper fingertips it wide of the post, and the entire ball rolls over the goal line.',
      objective: 'How does play restart?', hint: 'The ball went wide after touching someone on the defending team.',
      options: [
        ['Goal kick', 'The defending team restarts.', 'A goal kick would fit if the attacker had touched it last. The goalkeeper got the final touch.'],
        ['Throw-in', 'Take the restart by the sideline.', 'The ball went beyond the goal line, which calls for a different kind of restart.'],
        ['Corner kick', 'Your attacking team restarts.', 'The defending goalkeeper touched it last before it crossed the goal line outside the goal.']
      ],
      answer: 2, headline: 'A save can give up a corner',
      summary: 'When the ball goes over the defending team’s goal line without a goal, the last touch decides who gets the restart. A defender’s final touch gives the attacking team a corner.',
      reads: [
        ['Count any final touch', 'A fingertip save and a full clearance both count. In this case the contact changed the restart even though the striker supplied almost all the pace.'],
        ['Pick the nearby corner', 'Take the corner from the corner area nearest the part of the goal line where the ball went out.']
      ],
      takeaway: 'On a ball that goes wide, look for a late touch by the keeper or a defender.', law: 17
    },
    {
      id: 'legal-throw-in', title: 'Make the throw count', topic: 'Throw-ins',
      brief: 'The referee gives your team a throw-in. A teammate shows for the ball a few steps up the touchline.',
      objective: 'Which delivery is legal?', hint: 'Check the position of both feet at the instant you deliver the ball.',
      options: [
        ['Throw with both feet down', 'Face the field, touch the line or ground outside it with each foot, and throw from behind and over your head with both hands.', 'Both feet and the delivery meet the conditions for a legal throw.'],
        ['Step completely onto the field', 'Keep your back foot outside and plant your front foot entirely inside the field.', 'Each foot needs some contact with the line or with the ground outside it when you release the ball.'],
        ['Lift your back foot to reach', 'Use both hands and deliver from over your head as your back foot leaves the ground.', 'The lifted foot has no contact with the line or the ground outside when the ball is delivered.']
      ],
      answer: 0, headline: 'Set both feet before delivery',
      summary: 'At delivery, each foot must touch the line or the ground outside it. Face the field and use both hands to move the ball from behind your head and over it.',
      reads: [
        ['Use the marked spot', 'Restart where the ball left the field. The position of the receiver does not move the starting point of the throw.'],
        ['The line is available', 'A foot on the line can be legal. Your two feet can be in different positions as long as each has qualifying ground contact.']
      ],
      takeaway: 'Plant your feet, then use the movement of both arms to control the delivery.', law: 15
    },
    {
      id: 'time-the-run', title: 'Time your run', topic: 'Offside timing',
      brief: 'You are in the opposing half. At the instant your teammate first strikes a through pass, your scoring body parts are level with the second-last opponent. By the time you reach the ball, you are clear of the defense.',
      objective: 'How should the assistant judge your run?', hint: 'Freeze the picture when the pass starts.',
      options: [
        ['Offside at the reception', 'Judge where you were when you controlled the ball.', 'The offside position is assessed when your teammate plays the pass. A later lead over the defense does not change the earlier position.'],
        ['Onside at the pass', 'Use your position when your teammate struck it.', 'You were level when the pass started, which is enough to stay onside.'],
        ['Offside behind the goalkeeper', 'Use the goalkeeper alone as the offside line.', 'The reference is the second-last opponent and the ball. The goalkeeper is counted like any other opponent.']
      ],
      answer: 1, headline: 'Freeze the frame at contact',
      summary: 'The runner is onside because they are level with the second-last opponent when the teammate plays the ball. Their pace can take them clear once the ball is on its way.',
      reads: [
        ['Stay level until the pass', 'Judge the feet, body and head that can legally score. Arms can be ignored for this comparison.'],
        ['Read two references', 'In the opposing half, a player is in an offside position only if closer to the goal line than both the ball and the second-last opponent.']
      ],
      takeaway: 'Time your first sprint to the passer’s contact with the ball.', law: 11
    },
    {
      id: 'direct-free-kick', title: 'Can you shoot?', topic: 'Direct free kicks',
      brief: 'An opponent trips your attacker a step outside the penalty area. The referee awards a direct free kick and signals for your team to take it.',
      objective: 'Which scoring option is available?', hint: 'The word “direct” changes what the kicker can do.',
      options: [
        ['A teammate has to touch it', 'Start with a short pass before any shot.', 'A short pass is allowed, but a direct free kick can also be scored from the first kick.'],
        ['Only a header can count', 'Lift the ball in for someone in the box.', 'A header is one option from a cross. The law also lets the kicker score without a touch from anyone else.'],
        ['Shoot straight at goal', 'Try to score with the first kick.', 'A properly taken direct free kick that enters the opponents’ goal can count immediately.']
      ],
      answer: 2, headline: 'Direct means the first kick can score',
      summary: 'A direct free kick can go straight into the opponents’ goal. The attacking team can also pass or cross if a teammate has a better chance.',
      reads: [
        ['Use the location of the foul', 'In this case the trip took place outside the penalty area. A similar foul by a defender inside their own area would lead to a penalty kick.'],
        ['Know the signal for the other kind', 'With an indirect free kick the referee raises an arm, and another player must touch the ball before a goal can count.']
      ],
      takeaway: 'Check whether the free kick is direct before choosing a shot or a pass.', law: 13
    },
    {
      id: 'keeper-outside', title: 'Which side of the box?', topic: 'Goalkeeper handling',
      brief: 'The goalkeeper’s feet stay in the penalty area as they reach out and catch the ball. The entire ball and the hand-to-ball contact are just outside the area. The attacker is far away.',
      objective: 'What is the restart for the handling?', hint: 'The place where the hand touches the ball matters more than the goalkeeper’s stance.',
      options: [
        ['Direct free kick outside the area', 'Mark the spot where the goalkeeper caught it.', 'Outside their penalty area, the goalkeeper is subject to the same handball law as other players.'],
        ['Continue play', 'Use the goalkeeper’s feet as the reference.', 'The keeper’s feet can stay inside while the actual handling happens outside. The contact decides the location.'],
        ['Penalty kick', 'Treat any handling by the goalkeeper as a foul in the box.', 'The handling was outside the penalty area, so there is no penalty kick.']
      ],
      answer: 0, headline: 'Judge where the handling happens',
      summary: 'The point of contact between hand and ball was outside the penalty area. Deliberately catching the ball there is a direct free-kick offence.',
      reads: [
        ['The line belongs to the area', 'The penalty-area line is part of the area. This ball was completely beyond the line, which makes the call clear.'],
        ['Separate the restart and the card', 'The restart follows the location and type of offence. Discipline depends on circumstances such as whether it denied a promising attack or an obvious scoring chance.']
      ],
      takeaway: 'Watch the ball and hand, even if the keeper still has both feet inside the box.', law: 12
    },
    {
      id: 'stoppage-time-board', title: 'Read the added time', topic: 'The match clock',
      brief: 'The fourth official displays four added minutes. In the second of those minutes, play stops again for a player to receive treatment.',
      objective: 'What does the four on the board mean?', hint: 'The referee is still accounting for time after the board goes up.',
      options: [
        ['Exactly four minutes', 'The final whistle has a fixed deadline.', 'The board gives a minimum. Additional delay during added time can push the final whistle later.'],
        ['At least four minutes', 'The referee can add time for the new delay.', 'The figure is the minimum added time. The referee can increase it for time lost afterward.'],
        ['Up to four minutes', 'The referee can reduce it when play resumes.', 'The referee can increase the announced figure, while the announced minimum stays in place.']
      ],
      answer: 1, headline: 'The board announces a minimum',
      summary: 'The referee decides how much time to add for time lost, and the fourth official displays the minimum. A stoppage after the board is shown can extend the half.',
      reads: [
        ['Watch for what takes time', 'Substitutions, injuries, deliberate delay, goal celebrations and video reviews can all affect the amount added.'],
        ['Play to the final whistle', 'The stadium clock shows elapsed time. The referee keeps the official allowance and decides when the half ends.']
      ],
      takeaway: 'Treat the displayed number as the earliest end of the half.', law: 7
    },
    {
      id: 'short-goal-kick', title: 'Receive inside the box', topic: 'Goal kicks',
      brief: 'Your goalkeeper takes a goal kick by passing it a few yards to you. You are a defender inside your own penalty area. The ball clearly moves and the opponents were outside the area at the kick.',
      objective: 'When can you play it?', hint: 'Look at what happened to the ball when your goalkeeper kicked it.',
      options: [
        ['After it crosses the penalty-area line', 'Let it roll outside the box before receiving.', 'The ball is already in play once kicked and clearly moving. A teammate can receive inside the area.'],
        ['After an opponent touches it', 'Let a visiting player make the first contact.', 'No opposition touch is needed. The kick itself has put the ball in play.'],
        ['As soon as it clearly moves', 'Receive the short pass inside your own area.', 'A teammate may receive inside the penalty area once the goal kick has been taken.']
      ],
      answer: 2, headline: 'The kick puts the ball in play',
      summary: 'On a goal kick the ball is in play when it is kicked and clearly moves. Your defender can use that short receiving position inside the penalty area.',
      reads: [
        ['Separate teams at the restart', 'The opponents normally stay outside the area until the kick puts the ball in play. The kicking team can already have a receiving player inside.'],
        ['Use the first touch well', 'Once the ball moves, the opponents can close down. Face the pitch and choose a passing option before the goalkeeper starts the kick.']
      ],
      takeaway: 'Scan before receiving a short goal kick because the press can start as soon as the ball moves.', law: 16
    },
    {
      id: 'backward-kickoff', title: 'Start by going back', topic: 'Kick-offs',
      brief: 'The referee signals for kickoff. The ball is still on the center mark, and both teams are in their proper places. Your holding midfielder shows just behind you.',
      objective: 'Can you kick straight back to that teammate?', hint: 'The ball must move clearly. Consider whether the law sets a direction.',
      options: [
        ['Yes, kick it backward', 'Play directly to the midfielder in your half.', 'A kickoff may go backward if the stationary ball is kicked and clearly moves after the signal.'],
        ['Only after a forward touch', 'Nudge it into the other half first.', 'A forward touch is unnecessary. If you touch it again yourself before another player does, that would be a separate offence.'],
        ['Only if the referee signals twice', 'Ask for a second whistle to change direction.', 'The normal kickoff signal already allows a legally taken kick in any direction.']
      ],
      answer: 0, headline: 'A kickoff can travel either way',
      summary: 'The ball can travel directly backward on a kickoff. The normal positioning and signal still apply, and the ball must clearly move from the kick.',
      reads: [
        ['Set the starting positions', 'Everyone other than the kicker starts in their own half. Opponents must be the required distance from the ball until it comes into play.'],
        ['Make the first pass useful', 'A backwards kickoff can bring a player facing the field into possession, giving your team a set of forward passing angles.']
      ],
      takeaway: 'A forward pass is a tactical choice at kickoff. A safe pass back is legal too.', law: 8
    }
  ];

  const intermediate = [
    {
      id: 'backpass-under-pressure', title: 'Hands or feet?', topic: 'The back-pass law',
      brief: 'Your defender deliberately kicks the ball back to you in your penalty area. You are the goalkeeper. No opponent touches it, and you have enough time to play it with your feet.',
      objective: 'Which response protects possession without an offence?', hint: 'The ball was intentionally kicked to the goalkeeper by a teammate.',
      options: [
        ['Pick the ball up', 'Use your hands as soon as the pass arrives.', 'Handling this deliberate kick from a teammate would give the opponents an indirect free kick.'],
        ['Control it with your feet', 'Take a touch and pick out your next pass.', 'The handling restriction still lets the goalkeeper play this pass with their feet.'],
        ['Trap it, then pick it up', 'Put a foot on it before taking it in your hands.', 'An ordinary controlling touch does not remove the handling restriction.']
      ],
      answer: 1, headline: 'A deliberate pass back calls for feet',
      summary: 'A goalkeeper in their area generally cannot handle the ball when a teammate has deliberately kicked it to them. In this situation the goalkeeper can receive and distribute it with their feet.',
      reads: [
        ['Notice the teammate’s intent', 'An accidental deflection is a different situation. Here it was a deliberate pass to the goalkeeper, so the restriction applies.'],
        ['Know the restart', 'Picking it up in this scenario leads to an indirect free kick for the opposition. A genuine attempt to kick the ball into play that goes wrong can fall under a separate exception.']
      ],
      takeaway: 'When the pass back is deliberate and you can reach it, prepare your first touch with your feet.', law: 12
    },
    {
      id: 'offside-line-of-sight', title: 'The shot through traffic', topic: 'Offside interference',
      brief: 'A teammate shoots from distance. Your striker was in an offside position when the shot was taken and never touches it. The striker stands directly in the goalkeeper’s line of sight, clearly preventing the keeper from seeing the shot.',
      objective: 'What should the referee call?', hint: 'A player can interfere with an opponent without touching the ball.',
      options: [
        ['Goal because the striker did not touch it', 'Judge only contact with the shot.', 'Offside can involve interference with an opponent. Blocking the keeper’s view is the decisive action here.'],
        ['Goal because the shot came from distance', 'Allow the strike regardless of the player’s impact.', 'The distance the shot traveled does not cancel offside interference by a player who was in an offside position.'],
        ['Offside and an indirect free kick', 'Penalize the obstruction of the goalkeeper’s view.', 'The striker interfered with the goalkeeper from an offside position by clearly obstructing the view.']
      ],
      answer: 2, headline: 'An offside player can affect the keeper',
      summary: 'The striker became involved by obstructing the goalkeeper’s vision from an offside position. The ball can enter the goal untouched by the striker and the offence still applies.',
      reads: [
        ['Start at the teammate’s shot', 'First establish whether the striker was in an offside position when the shot began. Then evaluate what the striker did as it traveled.'],
        ['Look for a clear effect', 'A player standing in the area is not interfering solely by being present. The prompt states that the goalkeeper was clearly blocked from seeing the ball.']
      ],
      takeaway: 'On a screened shot, ask whether the player affected the goalkeeper’s ability to play the ball.', law: 11
    },
    {
      id: 'direct-from-throw', title: 'Run beyond the line', topic: 'Offside exceptions',
      brief: 'Your team has a throw-in deep in the opposing half. You are closer to their goal line than the ball and the second-last opponent, and you receive the throw before anyone else touches it.',
      objective: 'Can you receive it in that position?', hint: 'Some restarts have a special exception when you receive directly.',
      options: [
        ['Yes, directly from the throw-in', 'Keep the run and receive the throw.', 'Receiving directly from a throw-in cannot itself lead to an offside offence.'],
        ['No, you were beyond the second-last opponent', 'Retreat to the defender before the throw.', 'That position would matter for an ordinary pass. Direct receipt from a throw-in is an exception.'],
        ['Only if you stay behind the ball', 'Hold your run until the ball is thrown.', 'Staying behind the ball is unnecessary when you are the direct receiver from a throw-in.']
      ],
      answer: 0, headline: 'A direct throw-in can reach beyond the defense',
      summary: 'There is no offside offence for receiving directly from a throw-in. A later pass by a teammate brings the usual offside assessment back into play.',
      reads: [
        ['Track the first receiver', 'The key is that no one touched the throw before you. Once another teammate plays it on, the next receiver’s position at that touch may matter.'],
        ['Remember the other direct restarts', 'The same exception applies when a player receives directly from a goal kick or a corner kick.']
      ],
      takeaway: 'A legal throw can find a player behind the defensive line without an offside call.', law: 11
    },
    {
      id: 'untouched-indirect-shot', title: 'The raised arm', topic: 'Indirect free kicks',
      brief: 'The referee raises an arm for your team’s indirect free kick. Your kicker shoots and the ball goes straight into the opponents’ goal without touching anyone else.',
      objective: 'What is the restart?', hint: 'The shot hit the net, but the free kick was indirect.',
      options: [
        ['Kickoff after a goal', 'Count the shot because it went in.', 'The indirect kick requires another player to touch the ball before it can directly produce a goal.'],
        ['Goal kick for the opposition', 'Restart because no other player got a touch.', 'A properly signaled indirect free kick entering the opposing goal untouched leads to a goal kick.'],
        ['Retake the free kick', 'Give the kicker another chance to find a teammate.', 'The referee correctly signaled the kick as indirect. A retake is not the remedy when that kick enters the opposing goal untouched.']
      ],
      answer: 1, headline: 'Arrange the second touch',
      summary: 'A goal cannot be awarded from an indirect free kick that enters the opponents’ goal before another player touches it. The opponents take a goal kick.',
      reads: [
        ['Read the referee’s signal', 'A raised arm identifies the kick as indirect. The arm tells the attacking team to plan another player’s touch before trying to score.'],
        ['Use a simple setup', 'A short touch that clearly moves the ball can set up the shot. The second player can then strike it toward goal.']
      ],
      takeaway: 'When the referee’s arm goes up, agree on who takes the first touch and who shoots.', law: 13
    },
    {
      id: 'keeper-holding-clock', title: 'Eight seconds in hand', topic: 'Goalkeeper time limit',
      brief: 'A goalkeeper catches a routine cross and holds it with both hands for more than eight seconds. The referee has shown the final five seconds with a raised hand.',
      objective: 'Under the 2026/27 laws, how does play restart?', hint: 'The current sanction gives the other team a wide restart near goal.',
      options: [
        ['Indirect free kick in the area', 'Restart from the keeper’s position.', 'The 2026/27 sanction for this time limit is a corner. Other handling offences by a keeper inside the area can lead to indirect free kicks.'],
        ['Dropped ball for the attacker', 'Let an attacker resume with a free touch.', 'The time violation has a specified restart. It does not lead to a dropped ball.'],
        ['Corner kick for the opposition', 'Take it from the side nearest the keeper.', 'A corner is awarded when the goalkeeper exceeds the eight-second hand-control limit.']
      ],
      answer: 2, headline: 'Holding too long gives up a corner',
      summary: 'Under the 2026/27 laws, a goalkeeper who keeps hand or arm control for more than eight seconds gives the opponents a corner. The referee visibly counts the last five seconds.',
      reads: [
        ['Know when control begins', 'The count starts when the referee judges that the goalkeeper controls the ball with the hands or arms. On this catch, that point is clear.'],
        ['Locate the restart', 'The corner is taken on the side nearest the goalkeeper’s position when penalized.']
      ],
      takeaway: 'As the keeper, scan for a release during the visual count so you can move the ball before the limit.', law: 12
    },
    {
      id: 'penalty-post-rebound', title: 'Wait for the rebound touch', topic: 'Penalty kicks',
      brief: 'During regular play you take a penalty and hit the post. The ball bounces straight back to you without touching the goalkeeper or any other player.',
      objective: 'Can you score from that rebound yourself?', hint: 'A post is part of the goal equipment. Consider what the ball has to touch.',
      options: [
        ['No, wait for another player’s touch', 'Let a teammate take the rebound first.', 'A post is not another player. A deliberate second kick by you would give away an indirect free kick.'],
        ['Yes, because the post reset play', 'Shoot as soon as the ball bounces back.', 'The goalpost kept the ball in play but did not meet the requirement for another player’s touch.'],
        ['Only after you step out of the penalty area', 'Leave the box and come back for the ball.', 'Your position cannot reset the second-touch restriction. Only a touch from another player can do that.']
      ],
      answer: 0, headline: 'The post keeps play alive',
      summary: 'The ball can remain in play after striking the post, but the kicker must wait for another player to touch it before playing it again.',
      reads: [
        ['Compare a save', 'A rebound from the goalkeeper includes a touch from another player. Subject to any other offence, the kicker could play that rebound.'],
        ['Remember the attacking runners', 'During ordinary match play, teammates who entered legally can follow up a live rebound. A shootout kick follows different completion rules.']
      ],
      takeaway: 'Follow the rebound with your eyes before you follow it with your foot.', law: 14
    },
    {
      id: 'referee-ricochet', title: 'The pass hits the referee', topic: 'Ball in and out',
      brief: 'Your midfielder’s pass hits the referee near the center circle and stays on the pitch. The ricochet gives the ball to the opposition, who did not have possession before it struck the referee.',
      objective: 'What must the referee do?', hint: 'Ask whether contact with the official changed possession.',
      options: [
        ['Keep play going', 'Treat the referee like the goalpost.', 'Contact with the referee can allow play to continue, but the change of possession triggers a stoppage here.'],
        ['Give the opposition a free kick', 'Penalize the team whose pass hit the official.', 'An accidental pass into the referee is not a free-kick offence.'],
        ['Stop for a dropped ball', 'Restart because the ricochet changes which team has possession.', 'When the ball stays on the field and contact with the referee changes possession, play stops for a dropped ball.']
      ],
      answer: 2, headline: 'A referee’s touch can require a restart',
      summary: 'The contact caused a change of possession, so the referee stops play. The restart is a dropped ball rather than a foul against the team that passed.',
      reads: [
        ['Watch what the touch causes', 'A referee’s touch that leaves normal possession unchanged can be played through. A change of possession, a new promising attack or a ball going directly into goal from the contact requires a stoppage.'],
        ['Return to the contact point', 'When a referee’s touch triggers the dropped ball outside the penalty area, the location is where the ball hit the official.']
      ],
      takeaway: 'A touch off the referee matters when it changes the situation in a way listed in Law 9.', law: 9
    },
    {
      id: 'keeper-penalty-foot', title: 'Watch the keeper’s feet', topic: 'Penalty kicks',
      brief: 'A goalkeeper saves a penalty. At the exact moment the kick is taken, one foot is just forward of the goal line and part of the other foot is in line with it. Everyone else follows the procedure.',
      objective: 'How should the referee treat the save?', hint: 'The law gives the goalkeeper some freedom to move one foot.',
      options: [
        ['Allow the save', 'Check the part of the back foot in line with the goal line.', 'Part of at least one foot remained in line with the goal line at the kick, so the keeper met that requirement.'],
        ['Retake because one foot was forward', 'Require both feet to be exactly on the line.', 'The goalkeeper needs only part of one foot touching, in line with or behind the goal line at the kick.'],
        ['Award a goal', 'Count the shot because the keeper stepped forward.', 'The keeper followed the foot-position rule. Even an illegal save would ordinarily lead to a retake rather than a goal award.']
      ],
      answer: 0, headline: 'One qualifying foot is enough',
      summary: 'At the moment the penalty is kicked, part of at least one goalkeeper foot must touch the line, be in line with it or be behind it. The trailing foot satisfied the rule on this save.',
      reads: [
        ['Freeze the kick', 'The keeper can take a forward step immediately afterward. Judge the feet at the instant the taker kicks the ball.'],
        ['Tie a retake to an offence', 'If the keeper is illegally forward and prevents the ball from going in, the penalty is retaken. Here there was no foot-position offence.']
      ],
      takeaway: 'Track the trailing foot at the kicker’s contact, especially if the keeper steps into the dive.', law: 14
    },
    {
      id: 'quick-free-kick-risk', title: 'Take the quick restart?', topic: 'Free-kick timing',
      brief: 'Your team wins a free kick near midfield. You take it quickly and an opponent four yards away, who did not try to block the taking of the kick, intercepts the pass after it is in play.',
      objective: 'What happens to the interception?', hint: 'Distinguish an interception from deliberately preventing a restart.',
      options: [
        ['Retake because the opponent was too close', 'Apply the usual spacing despite the quick kick.', 'By choosing the quick kick before the opponent could retreat, your team took the risk of an interception.'],
        ['Play continues', 'Accept the risk of restarting quickly.', 'The opponent may intercept under these circumstances after the ball comes into play.'],
        ['Automatic caution for the opponent', 'Treat the nearby interception as deliberate delay.', 'The opponent did not deliberately prevent the kick from being taken, so there is no caution on the facts given.']
      ],
      answer: 1, headline: 'Speed comes with a risk',
      summary: 'A player who chooses to take a quick free kick can lose the ball to a nearby opponent. Here the opponent intercepted the ball after the restart without deliberately stopping the kick itself.',
      reads: [
        ['Check the available lane', 'A quick restart is useful when an open teammate can exploit a defense that is recovering. The nearby opponent makes this particular passing lane risky.'],
        ['Separate interception from obstruction', 'An opponent who deliberately prevents the quick kick can be cautioned for delaying the restart. An ordinary interception once the ball is live is different.']
      ],
      takeaway: 'Choose the quick kick when the available pass justifies giving up the chance to set the required distance.', law: 13
    },
    {
      id: 'reckless-midfield-challenge', title: 'Judge the challenge', topic: 'Fouls and cards',
      brief: 'In midfield, a player charges into an opponent after losing control. The referee judges that the player disregarded the danger, but the challenge did not use excessive force or endanger the opponent’s safety. It did not stop a promising attack.',
      objective: 'Which decision matches this reckless challenge?', hint: 'Match the discipline to the referee’s judgment of the challenge.',
      options: [
        ['Direct free kick and no card', 'Treat it as a careless challenge.', 'Carelessness alone can bring a free kick without a card. The prompt describes recklessness, which requires a caution.'],
        ['Direct free kick and red card', 'Treat the foul as serious foul play.', 'The referee did not judge excessive force or danger to the opponent’s safety. The challenge meets the caution threshold given here.'],
        ['Direct free kick and yellow card', 'Caution the player for a reckless challenge.', 'The contact foul gives a direct free kick, and recklessness calls for a caution.']
      ],
      answer: 2, headline: 'Reckless means a caution',
      summary: 'A reckless challenge shows disregard for the danger to an opponent. The referee gives the direct free kick for the physical foul and cautions the player.',
      reads: [
        ['Recognize three levels', 'Carelessness usually brings no card for the challenge itself. Recklessness brings yellow, and a challenge using excessive force or endangering an opponent’s safety brings red.'],
        ['Consider additional consequences', 'A foul can also have consequences for stopping an attack or denying a clear scoring chance. The midfield setup here removes those factors.']
      ],
      takeaway: 'When judging discipline, separate the danger of the challenge from what it did to the attack.', law: 12
    }
  ];

  const advanced = [
    {
      id: 'deliberate-clearance', title: 'The defender’s miskick', topic: 'Offside and deliberate play',
      brief: 'An attacker is in an offside position when their teammate sends a slow, visible pass. A defender has time to move toward it and tries a controlled clearance, but miscues it to the attacker. The ball was headed wide of goal.',
      objective: 'Is the attacker penalized for receiving this ball?', hint: 'The defender had time to coordinate an intentional play. A miskick can still be deliberate.',
      options: [
        ['No, play continues', 'Treat the defender’s clearance attempt as deliberate play.', 'The defender had the opportunity to play the ball with control. The poor result does not turn an ordinary deliberate play into a deflection.'],
        ['Yes, every miss preserves offside', 'Treat the poor contact as an automatic deflection.', 'What matters is whether the defender could deliberately play the ball, not how well the clearance traveled.'],
        ['Yes, any ball from a teammate stays offside', 'Ignore the defender’s action.', 'A deliberate play by an opponent can change the offside decision. This was an ordinary clearance, not a save.']
      ],
      answer: 0, headline: 'A deliberate play can change the decision',
      summary: 'The defender had time and opportunity to make an intentional clearance. Even though the execution was poor, the attacker is not penalized for gaining an advantage from that ordinary deliberate play.',
      reads: [
        ['Read the control cues', 'Look for time to see the ball, a predictable path and a chance to coordinate a movement. A point-blank ricochet can lack those cues.'],
        ['Separate saves from clearances', 'A deliberate save does not cancel offside. This pass was going wide rather than heading into or very close to goal.']
      ],
      takeaway: 'Judge the defender’s opportunity and action before judging the quality of the contact.', law: 11
    },
    {
      id: 'deliberate-save', title: 'The save that comes back', topic: 'Offside and saves',
      brief: 'Your striker is in an offside position when a teammate shoots. The goalkeeper deliberately parries the goal-bound shot, and the striker reaches the rebound and scores.',
      objective: 'Does the goal stand?', hint: 'A touch that stops a ball going into goal is a specific offside exception.',
      options: [
        ['Yes, because the keeper meant to touch it', 'Treat any deliberate contact as a reset.', 'Offside has a specific exception for deliberate saves. The goalkeeper’s intentional parry does not clear the striker’s original position.'],
        ['No, the rebound is offside', 'Apply the deliberate-save exception.', 'The striker gained an advantage from their offside position after a deliberate save and played the rebound.'],
        ['Yes, because the shot became a new pass', 'Start a new offside check at the parry.', 'The relevant moment was the original shot. A save does not create a new offside check that puts the striker onside.']
      ],
      answer: 1, headline: 'A save keeps the earlier offside picture',
      summary: 'The original shot placed the striker in an offside position. When the striker played the rebound from a deliberate save, that position became an offside offence.',
      reads: [
        ['Identify the save', 'The keeper acted to stop a ball headed for the goal. That kind of deliberate contact is treated differently from an ordinary attempt to control or clear a pass.'],
        ['Wait for active involvement', 'The striker was in an offside position as the shot began. Playing the rebound is the action that makes it an offence.']
      ],
      takeaway: 'Hold a rebound run from an onside position when a teammate shoots.', law: 11
    },
    {
      id: 'denied-chance-ball-challenge', title: 'Penalty and which card?', topic: 'Denying an obvious chance',
      brief: 'A striker has the ball, is heading directly toward goal close to it, and has only the keeper to beat. Inside the penalty area, a defender genuinely challenges for the ball but carelessly trips the striker. The referee judges the chance obvious.',
      objective: 'What does the defender receive along with the penalty?', hint: 'The referee gave a penalty and the defender was genuinely challenging for the ball.',
      options: [
        ['No card', 'The penalty replaces discipline altogether.', 'The challenge denied an obvious goal-scoring opportunity, so a caution still applies here.'],
        ['Red card', 'Every denial of an obvious chance requires dismissal.', 'A genuine challenge for the ball that leads to a penalty can reduce the sanction to a caution when no separate red-card offence was committed.'],
        ['Yellow card', 'Caution the defender for the denial.', 'This combination of a genuine ball challenge and a penalty kick calls for a caution.']
      ],
      answer: 2, headline: 'The nature of the foul affects the card',
      summary: 'The referee restores a scoring opportunity with the penalty and cautions the defender because the careless foul came from a genuine challenge for the ball.',
      reads: [
        ['Read what made the chance obvious', 'Distance to goal, direction, control of the ball and the location and number of defenders all matter. The striker was close, in control and moving toward goal with no covering defender.'],
        ['Compare a shirt pull', 'A hold or pull that denies the same chance typically still brings a red card. A challenge that independently warrants red, such as serious foul play, also leads to dismissal.']
      ],
      takeaway: 'For a penalty and a denied chance, ask how the defender committed the foul before deciding the card.', law: 12
    },
    {
      id: 'accidental-double-touch', title: 'The penalty taker slips', topic: 'Penalty double touch',
      brief: 'During a match under the 2026/27 laws, the penalty taker’s planted foot slips. The kick accidentally clips that foot immediately after striking the ball, and the ball goes into the goal. No other offences occur.',
      objective: 'How does the referee restart?', hint: 'Accidental immediate contact has a specific rule when the ball goes in.',
      options: [
        ['Retake the penalty', 'Apply the rule for an accidental immediate double touch that goes in.', 'The 2026/27 laws call for a retake when this accidental immediate double touch produces a goal.'],
        ['Award the goal', 'Allow it because the second contact was accidental.', 'Accident changes the remedy, but the goal itself does not count from this kick.'],
        ['Indirect free kick for the defenders', 'Treat every second touch the same way.', 'An indirect free kick applies to the accidental double touch if this in-match penalty does not score, and can apply to a deliberate second play. This kick did score accidentally, so it is retaken.']
      ],
      answer: 0, headline: 'An accidental double touch can mean a retake',
      summary: 'The 2026/27 law distinguishes an accidental second contact directly linked to the kick from deliberately playing a rebound. An accidental immediate double touch that enters the goal results in a retake.',
      reads: [
        ['Check how the contact happened', 'The ball accidentally touched the planted foot immediately after the shot. The taker made no separate attempt to play it again.'],
        ['Check whether it went in', 'For an in-match penalty in this same accidental situation, a miss instead gives the defenders an indirect free kick.']
      ],
      takeaway: 'For an apparent slip on a penalty, look at the timing of both contacts and whether the ball entered the goal.', law: 14
    },
    {
      id: 'throw-in-countdown', title: 'The five-second throw', topic: 'Restart delays',
      brief: 'In a match using the 2026/27 laws, your team unfairly delays a throw-in. The referee whistles, signals for the throw and visibly counts down five seconds. The ball is still out of play at the end.',
      objective: 'Who takes the restart now?', hint: 'A throw that exceeds the referee’s countdown changes which team takes it.',
      options: [
        ['Your team keeps the throw and gets a warning', 'Let the original thrower take it now.', 'The countdown has expired. The prescribed restart passes to the opposing team.'],
        ['The opponents take the throw', 'Use the same touchline location.', 'The delayed throw is awarded to the opponents from the original spot.'],
        ['The opponents get a free kick', 'Switch to a kick from the sideline.', 'The sanction changes which team takes the throw-in. The restart stays a throw-in.']
      ],
      answer: 1, headline: 'An expired throw-in countdown flips possession',
      summary: 'The 2026/27 laws allow the referee to start a visible countdown when a team unfairly delays a throw. If the ball is still out of play at the end, the opposition takes the throw from the same spot.',
      reads: [
        ['Notice the referee’s signal', 'The five seconds begin with the referee’s intervention and visual countdown. This is a response to unfair delay rather than an automatic count on every throw.'],
        ['Separate the card decision', 'The original thrower is cautioned only if they then excessively delay the opposing team’s restart. The change of possession is the specified consequence here.']
      ],
      takeaway: 'When the referee begins the visible countdown, put the ball back in play before it ends.', law: 15
    },
    {
      id: 'dropped-ball-likely-possession', title: 'Whose dropped ball?', topic: 'Dropped-ball possession',
      brief: 'Your team miscues a pass outside both penalty areas. It is rolling slowly straight to an unchallenged opponent when the referee stops play for a serious injury. The referee could clearly tell the opponent would have gathered the ball.',
      objective: 'Who receives the dropped ball under the 2026/27 laws?', hint: 'Use the likely next possession before falling back on the last touch.',
      options: [
        ['Your team, because you touched it last', 'Use last touch in every stoppage.', 'Last touch is a fallback when the likely possession is unclear. Here the referee could determine that the opponent would have gathered it.'],
        ['Both teams contest the drop', 'Bring two players in to challenge.', 'A dropped ball is given to one player, with the other players kept the required distance away until it comes into play.'],
        ['One player from the opposing team', 'Restore the possession the opponent was about to gain.', 'Outside the penalty area, the referee awards it to the team that would have gained or retained possession when that can be determined.']
      ],
      answer: 2, headline: 'Restore the possession that would have followed',
      summary: 'The 2026/27 dropped-ball rule looks first at who would have kept or won the ball outside the penalty area. The opponent was clearly about to gather it, so that team gets the drop.',
      reads: [
        ['Use last touch when the future is unclear', 'If the ball were heading into a genuine contest and the referee could not judge which team would have possession, the referee would use the last touch.'],
        ['Mark where play stopped', 'In this ordinary stoppage the referee drops the ball where it was when play stopped. A stoppage caused by contact with a match official uses the point of contact.']
      ],
      takeaway: 'Ask who would have had the ball if play had continued.', law: 8
    },
    {
      id: 'penalty-encroachment-impact', title: 'Early run on a penalty', topic: 'Penalty encroachment',
      brief: 'An attacking teammate enters the penalty area before the kick. The early run has no effect on the goalkeeper. The kick goes directly into the goal, and the encroaching teammate never plays or challenges for the ball.',
      objective: 'What is the correct decision?', hint: 'Look for how the early run affected the play.',
      options: [
        ['Award the goal', 'The attacking encroachment had no penalizable impact.', 'The teammate did not clearly impact the goalkeeper or become involved in a scoring play after entering early.'],
        ['Retake the kick', 'Penalize any early step into the area.', 'A teammate’s early entry is penalized only when it meets a specified impact condition. None is met here.'],
        ['Give an indirect free kick', 'Treat the early run as a beneficiary of the goal.', 'The player did not affect the goalkeeper, play the ball or challenge for it. There is no penalized encroachment to trigger a change of restart.']
      ],
      answer: 0, headline: 'Encroachment turns on impact',
      summary: 'The attacking teammate entered early, but the current law requires a clear impact on the goalkeeper or qualifying involvement in the next play. This teammate did neither, so the goal stands.',
      reads: [
        ['Watch the goalkeeper', 'An early run can clearly distract or otherwise affect the goalkeeper. The scenario specifies that the run had no such effect.'],
        ['Watch the rebound too', 'If the early runner plays or challenges for a rebound and then scores, attempts to score or creates a chance, the referee can penalize the encroachment.']
      ],
      takeaway: 'When a player enters early, watch their effect on the kick or what they do with a rebound.', law: 14
    },
    {
      id: 'holding-continues-inside', title: 'The shirt pull crosses the line', topic: 'Location of a foul',
      brief: 'A fullback begins holding an attacker’s shirt just outside the penalty area. The attacker keeps moving and the same hold continues inside the area. The ball stays in play.',
      objective: 'Where is the holding punished?', hint: 'This offence continues across the boundary. Follow it to where it is still happening.',
      options: [
        ['Direct free kick just outside', 'Use only where the hold began.', 'The hold continued inside the area, which means a penalty is awarded even though the grip started outside.'],
        ['Penalty kick', 'Penalize the ongoing hold inside the area.', 'A defender who starts holding outside and continues holding inside gives away a penalty.'],
        ['Dropped ball where the attacker stops', 'Restart without a foul because it spans two areas.', 'The defender committed a direct free-kick offence that continued into their own area. It has a penalty-kick restart.']
      ],
      answer: 1, headline: 'A continuing hold can become a penalty',
      summary: 'The defender was still committing the holding offence inside their own penalty area. The referee awards a penalty kick.',
      reads: [
        ['Separate a hold from a single contact', 'A foul that happened and ended outside would stay outside even if the attacker fell inside afterward. Here the defender’s grip itself continued.'],
        ['Read the actual boundary', 'The line is part of the area, so a continuing hold on it is already within the penalty area.']
      ],
      takeaway: 'Track where the defender is still holding rather than using the place where the attacker falls.', law: 12
    },
    {
      id: 'late-substitution-entry', title: 'The substitute has to wait', topic: 'Substitution timing',
      brief: 'A competition is applying the IFAB 2026/27 timed-substitution protocol. After the substitution board goes up, the outgoing player leaves after 14 seconds without a safety issue. The referee restarts play before the replacement enters.',
      objective: 'When can the substitute enter?', hint: 'The rule combines time elapsed after the restart with a stoppage and permission.',
      options: [
        ['As soon as the outgoing player is off', 'Enter while the ball is moving.', 'Because the time limit was exceeded, the substitute must wait. The referee’s permission and an eligible stoppage are required.'],
        ['At the next stoppage even if only 15 seconds pass', 'Enter on the first dead ball.', 'An early stoppage is not enough. The one-minute period after play restarts must elapse first.'],
        ['At the first stoppage after one minute', 'Wait a minute from the restart, then enter with permission.', 'The substitute can enter with the referee’s permission at the first stoppage after a minute has elapsed following the restart.']
      ],
      answer: 2, headline: 'A delayed exit can leave a temporary gap',
      summary: 'Under the 2026/27 protocol, the outgoing player is expected to leave within ten seconds. When the limit is exceeded in this scenario, the substitute’s entry waits for a minute of elapsed time from the restart and then a stoppage.',
      reads: [
        ['Count from the restart', 'The waiting minute begins when play resumes. The substitute stays outside until the first stoppage after that window and the referee allows entry.'],
        ['Keep the original substitution', 'The team cannot cancel the substitution or switch to a different replacement because of the wait.']
      ],
      takeaway: 'Leave efficiently when substituted so the replacement can arrive promptly.', law: 3
    },
    {
      id: 'shootout-equal-numbers', title: 'Even the shootout numbers', topic: 'Penalty shootouts',
      brief: 'A knockout match goes to a penalty shootout. Your team finishes with eleven eligible players on the field, and the opposition finishes with ten after a red card.',
      objective: 'What happens before the shootout starts?', hint: 'The teams must enter the sequence with equal pools of eligible players.',
      options: [
        ['Your team excludes one player', 'Tell the referee who will take no part in the shootout.', 'The team with more eligible players has to reduce its number to match the opponent.'],
        ['The opposition can add the sent-off player', 'Bring both teams back to eleven.', 'A player who was sent off cannot be restored to the shootout pool. The larger team must reduce its number.'],
        ['Both teams keep their existing numbers', 'Use the unequal groups exactly as they ended the match.', 'The law requires the larger group to reduce to the same number of players before the kicks.']
      ],
      answer: 0, headline: 'The shootout starts with equal groups',
      summary: 'The team with eleven must reduce to ten eligible players and identify the excluded player to the referee. The sent-off opponent stays ineligible.',
      reads: [
        ['Check eligibility at the final whistle', 'The eligible group generally comes from players on the field or temporarily off it at the end, subject to the goalkeeper replacement provisions.'],
        ['Rotate through the eligible group', 'Each eligible player must take a kick before anyone on that team takes a second kick. Equalizing the groups gives both teams the same first rotation size.']
      ],
      takeaway: 'Before a shootout, check the eligible groups rather than simply counting the names on each roster.', law: 10
    },
    {
      id: 'accidental-touch-and-goal', title: 'Arm touch before the finish', topic: 'Handball and scoring',
      brief: 'A low cross accidentally brushes a striker’s forearm, which is tucked naturally against the body. The striker immediately volleys the ball into the opponents’ goal. There is no other offence.',
      objective: 'Should the referee award the goal?', hint: 'The scorer is the same player whose arm the ball hit directly before the shot.',
      options: [
        ['Yes, because the arm was in a natural position', 'Apply the ordinary position test alone.', 'An accidental touch with a natural arm can be legal in other situations. The scorer’s immediate finish brings a specific rule into play.'],
        ['No, restart with a direct free kick', 'Disallow the goal because the same player scored immediately after the arm touch.', 'The scorer cannot score immediately after their own hand or arm contact, even when the contact was accidental.'],
        ['No, restart with a penalty', 'Treat disallowing the goal as a penalty offence.', 'The penalty area belongs to the opposing team. The attacking player’s handling offence leads to a direct free kick for the defenders.']
      ],
      answer: 1, headline: 'Immediate scoring has its own handball rule',
      summary: 'The goal is disallowed because the scorer put the ball in immediately after their own arm contact. On these facts the defending team receives a direct free kick.',
      reads: [
        ['Identify the player who scored', 'This automatic condition applies to the player whose own arm touched the ball immediately before the goal. A teammate’s accidental touch is assessed under the ordinary handball criteria.'],
        ['Use the body boundary', 'The forearm clearly counts as the arm. For a higher point of contact the law uses the bottom of the armpit to mark the upper boundary of the arm.']
      ],
      takeaway: 'On a goal review, identify whose arm touched the ball and whether that player scored immediately afterward.', law: 12
    }
  ];

  window.TOUCHLINE_PUZZLES.push(
    ...beginner.map(item => rule('Beginner', item)),
    ...intermediate.map(item => rule('Intermediate', item)),
    ...advanced.map(item => rule('Advanced', item))
  );
})();
