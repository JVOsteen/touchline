(() => {
  const fifa = "https://www.fifatrainingcentre.com/en";
  const sources = {
    goalkeeper: ["FIFA Training Centre · Goalkeeper build-up", fifa + "/practice/elite-sessions/goalkeeper/goalkeepersbuildup.php"],
    press: ["FIFA Training Centre · Solutions against a high press", fifa + "/game/tournaments/fcwc/2025/team-analyses/tsg-roundtable-analysing-solutions-against-teams-that-press-high.php"],
    receiving: ["FIFA Training Centre · Passing and receiving", fifa + "/practice/elite-sessions/in-possession/john-peacock-passing-and-receiving.php"],
    halfTurn: ["FIFA Training Centre · Receiving on the half-turn", fifa + "/practice/talent-coach-programme/build-and-progress/passing-circuit-midfielders-receiving-on-the-half-turn.php"],
    lines: ["FIFA Training Centre · Breaking lines", fifa + "/practice/elite-sessions/in-possession/breaking-lines.php"],
    overload: ["FIFA Training Centre · Creating and exploiting overloads", fifa + "/practice/training-perspectives/outplaying-the-opponent-with-michael-beale/michael-beale-outplaying-overloads.php"],
    wide: ["FIFA Training Centre · Attacking in wide areas", fifa + "/practice/elite-sessions/in-possession/gygax-attacking-in-wide-areas.php"],
    movement: ["FIFA Training Centre · Movement to receive", fifa + "/resources-tools/football-language/in-possession/movement-to-receive/index.php"],
    behind: ["FIFA Training Centre · Passes behind the defensive line", fifa + "/game/tournaments/fu20wc/2025/goalscoring-after-receiving-behind-the-oppositions-defensive-line.php"],
    rotation: ["UEFA · How Bayern combine creativity with control", "https://www.uefa.com/uefachampionsleague/news/02a4-205b4169a19f-11b0c9d67f18-1000--champions-league-performance-insights-how-bayern-combine-cre/"],
    offside: ["IFAB · Law 11, offside", "https://www.theifab.com/laws/latest/offside/"],
    crossing: ["UEFA · The art of wing play", "https://www.uefa.com/uefachampionsleague/news/029d-1ed6577d678b-a8e995ccd337-1000--champions-league-performance-insights-the-art-of-wing-play/"],
    sweep: ["FIFA Training Centre · Goalkeeper height and the defensive line", fifa + "/fwc2022/technical-and-tactical-analysis/goalkeeper-height-and-connection-with-the-defensive-line.php"],
    rest: ["FIFA Training Centre · Rest defence", fifa + "/game/tournaments/olympic-football-tournament/moft/rest-defence.php"],
    central: ["FIFA Training Centre · Developing central midfielders", fifa + "/practice/talent-coach-programme/position-specific-training/game-phases-developing-central-midfielders.php"],
    falseNine: ["FIFA Training Centre · Spain generating speed in attack", fifa + "/game/tournaments/olympic-football-tournament/2024/men/spain-generating-speed-in-attack.php"],
    inverted: ["FIFA Training Centre · Inverted full-back positioning", fifa + "/game/tournaments/fcwc/2025/team-analyses/emerging-positioning-of-the-inverted-full-back.php"],
    boxRuns: ["FIFA Training Centre · Movement of center forwards", fifa + "/game/tournaments/2023-u20-fwc/centre-forwards-heading-attacks.php"],
    secondBall: ["UEFA · How Real Madrid countered Paris FC’s defensive strategy", "https://www.uefa.com/womenschampionsleague/news/029f-1f33fa83b83c-de9601e071fe-1000--women-s-champions-league-performance-insights-how-real-m/"],
    third: ["FIFA Training Centre · Third-player combinations", fifa + "/game/game-analysis/in-possession/third-player-combinations.php"],
    switch: ["FIFA Training Centre · Switch of play", fifa + "/game/game-analysis/in-possession/switch-of-play.php"],
    finish: ["UEFA · Champions League goals analysis", "https://www.uefa.com/uefachampionsleague/news/0296-1d000360407d-802d53438db6-1000--champions-league-goals-analysis-of-the-league-phase/"]
  };

  function lesson(headline, summary, reads, takeaway, source) {
    const [title, url] = sources[source];
    return {
      headline, summary,
      reads: reads.map(([heading, body]) => ({ title: heading, body })),
      takeaway,
      source: { title, url }
    };
  }

  function team(side, rows) {
    const prefix = side === "home" ? "h" : "a";
    return rows.map(([number, x, y, role]) => ({ id: prefix + number, side, number, x, y, role }));
  }

  function entry(id, title, topic, difficulty, brief, objective, hint, options, answer, coaching, field) {
    return {
      id: "attack-" + id,
      title, topic, difficulty, brief, objective, hint, options, answer,
      category: "Attacking",
      minutes: difficulty === "Advanced" ? 2 : 1,
      lesson: coaching,
      ...field
    };
  }

  function board(id, title, topic, difficulty, brief, objective, hint, from, home, away, choices, answer, coaching) {
    const ball = "h" + from;
    const options = choices.map(([number, label, detail, feedback]) => ({
      id: "play-" + number, label, detail, feedback, from: ball, to: "h" + number, kind: "pass"
    }));
    return entry(id, title, topic, difficulty, brief, objective, hint, options, "play-" + answer, coaching, {
      players: [...team("home", home), ...team("away", away)],
      ball
    });
  }

  function quiz(id, title, topic, difficulty, brief, objective, hint, choices, answer, coaching) {
    const options = choices.map(([label, detail, feedback], index) => ({ id: "choice-" + index, label, detail, feedback }));
    return entry(id, title, topic, difficulty, brief, objective, hint, options, "choice-" + answer, coaching, { format: "quiz" });
  }

  window.TOUCHLINE_PUZZLES.push(
    board("keeper-outlet", "Give the keeper a touch", "Build-up play", "Beginner",
      "#4 is receiving near the top touchline. Two opponents close off the passes ahead. The keeper has stepped away from goal to offer support.",
      "Which pass keeps possession and gives you a new angle?",
      "You can use the keeper's feet as you would any teammate's.", 4,
      [[4, 24, 29, "Center back"], [1, 10, 54, "Supporting goalkeeper"], [2, 48, 16, "Wide back"], [6, 47, 52, "Holding midfielder"], [5, 28, 80, "Far center back"]],
      [[9, 36, 23, "Winger blocking the wide pass"], [10, 36, 43, "Forward blocking the inside pass"]],
      [
        [2, "Play up the line to #2", "Choose the wide defender ahead.", "#9 is already across the passing lane. A turnover here would leave #4 behind the ball."],
        [1, "Return it to #1", "Use the keeper's feet.", "The diagonal backward pass avoids both pressers. The keeper can look up and find #5 on the next pass."],
        [6, "Pass inside to #6", "Try to enter midfield directly.", "#10 is nearly on that passing line and can step in front of #6."]
      ], 1,
      lesson("Use the keeper as an extra player", "Your keeper gives the back line a passing option behind the press. Here the ball moves away from the trapping touchline, and the keeper can access the far center back.",
        [["Open the angle", "The goalkeeper moves off the line so #4 can see a clear target at a diagonal."], ["Prepare the second pass", "The keeper should scan for #5 before receiving, then take a touch that keeps the far-side pass available."]],
        "When two exits are screened, look behind the ball to see whether the keeper can restart the move.", "goalkeeper")),

    board("between-units", "Find the pocket", "Breaking lines", "Beginner",
      "#5 has space to pick a pass. The opponent's midfielders are spread apart and #10 shows between their midfield and defense with an open stance.",
      "Who can receive beyond the midfielders and face goal?",
      "A pocket is the space between two lines of opponents.", 5,
      [[5, 31, 48, "Center back"], [6, 38, 76, "Midfielder in front of the block"], [10, 62, 48, "Attacking midfielder in the pocket"], [9, 79, 62, "Marked center forward"]],
      [[8, 49, 66, "Central midfielder"], [10, 51, 29, "Other central midfielder"], [4, 77, 43, "Center back"], [5, 89, 67, "Marking center back"]],
      [
        [9, "Go straight to #9", "Play directly to the high striker.", "#9 has a marker on the goal side and would receive with limited room to turn."],
        [6, "Feed the deeper #6", "Take the straightforward support pass.", "#6 offers a safe pass, but the opposing midfielders would still be between #6 and goal."],
        [10, "Pass through to #10", "Use the gap between the two midfielders.", "#10 can receive beyond their midfield with enough room to open up toward goal."]
      ], 10,
      lesson("Receive between the lines", "The useful gap is between the opponent's midfield and defense. #10 appears there while the lane through midfield is open and can receive in a position to see the next pass.",
        [["Check the route", "Being free beyond an opponent matters only if the ball can reach you. Here #5 can pass between the two midfielders."], ["Check the receiver", "An open stance lets #10 watch the ball and see the deeper defenders before deciding whether to turn."]],
        "Look for both an open passing lane and a receiver who can use the space beyond it.", "lines")),

    board("diagonal-support", "Make an angle", "Support play", "Beginner",
      "#2 is near the bottom touchline. Their winger screens #7 straight up the line. #8 has stepped diagonally inside, and #4 is free behind.",
      "Which pass takes #2 away from the line and keeps the move going forward?",
      "Trace a diagonal from the ball through the inside lane.", 2,
      [[2, 32, 82, "Fullback on the touchline"], [8, 53, 59, "Midfielder offering diagonal support"], [7, 63, 85, "Winger in the same lane"], [4, 19, 51, "Center back behind play"]],
      [[11, 47, 84, "Winger screening the line"], [6, 58, 37, "Holding midfielder"]],
      [
        [8, "Find #8 inside", "Use the midfielder's diagonal angle.", "#8 receives in a different lane and can see play on both sides."],
        [7, "Pass straight to #7", "Try to reach the winger in the same channel.", "Their winger can step across this straight pass before it reaches #7."],
        [4, "Go back to #4", "Keep possession with the center back.", "#4 is free. The pass through #8 is open here and would advance the attack sooner."]
      ], 8,
      lesson("Give the ball holder a diagonal", "By stepping inside, #8 changes the angle of the pass. That gets the ball away from the touchline and avoids the defender screening the straight route.",
        [["Avoid lining up", "When two teammates stand in the same lane, a defender between them can cover them with one position."], ["Show side-on", "From the inside angle, #8 can receive across the body and keep both the winger and the center in view."]],
        "If a straight pass is screened, move diagonally until you can see the ball holder.", "receiving")),

    board("commit-and-pass", "Make the defender choose", "Overloads", "Beginner",
      "#10 carries into a two-against-one. The last defender steps directly toward #10. #11 has kept a separate route into the box and remains onside.",
      "Which pass uses the defender's decision before they can recover?",
      "Who benefits when the defender leaves their covering position?", 10,
      [[10, 72, 47, "Ball carrier"], [11, 79, 22, "Runner beyond the defender's reach"], [8, 60, 66, "Trailing midfielder"], [7, 69, 85, "Far winger"]],
      [[4, 83, 43, "Defender closing the ball"], [1, 94, 51, "Goalkeeper"], [3, 80, 75, "Far-side defender"]],
      [
        [8, "Reset to #8", "Give the trailing midfielder the ball.", "The reset keeps the ball but also gives the nearest defender time to regain their covering position."],
        [7, "Cross-field pass to #7", "Look for the distant winger.", "#7 is far from this opening and their defender is already in a position to recover toward them."],
        [11, "Release #11 now", "Play into the path of the runner.", "The defender has stepped to #10, so #11 can attack the space the defender just left."]
      ], 11,
      lesson("Commit one defender with two attackers", "A two-against-one gives the defender two jobs at once. Once they close the ball, the supporting runner has a window to receive before they can turn.",
        [["Carry with purpose", "Moving toward goal forces a decision. Passing before the defender commits can let them shift and cover both players."], ["Keep separate lanes", "#11 stays apart from #10 so one defender cannot challenge both attackers from the same spot."]],
        "When the defender commits to the ball, release the runner while their space is open.", "overload")),

    board("outside-overlap", "Use the outside runner", "Wide combinations", "Beginner",
      "#7 has dribbled inward from the top touchline and the opposing fullback has followed. Your #2 runs around the outside into the space that opened.",
      "Which pass lets the attack get behind the fullback?",
      "An overlap goes outside the player with the ball.", 7,
      [[7, 65, 40, "Winger moving inside"], [2, 75, 15, "Overlapping fullback"], [9, 83, 51, "Center forward"], [8, 52, 59, "Supporting midfielder"]],
      [[3, 75, 35, "Fullback following the winger"], [4, 88, 65, "Central defender"], [1, 94, 47, "Goalkeeper"]],
      [
        [2, "Play into #2's path", "Release the fullback around the outside.", "The fullback has a clear lane because the defender followed #7 inward."],
        [9, "Pass into #9's feet", "Look straight toward the center forward.", "#9 would receive with a defender nearby while the winger's overlap is available immediately."],
        [8, "Recycle through #8", "Keep the ball with the supporting midfielder.", "The ball is secure, but the outside run is already past the defender's inside shoulder."]
      ], 2,
      lesson("Use the overlap when the outside opens", "#7's movement pulls the opponent toward the middle. #2 runs around #7's outside shoulder and can reach the space first.",
        [["Separate the two threats", "One player is inside and one is outside. If both stay wide, the defender can protect the same route against both."], ["Pass ahead of the run", "A well-weighted pass lets #2 stay in stride. A pass behind the runner would let the defender get back."]],
        "When the wide defender follows your winger inside, check for a runner going around the outside.", "wide")),

    board("far-back-post", "Reach the spare runner", "Crossing", "Beginner",
      "#7 has time to cross. Two defenders have closed around #9 in the middle, while #11 arrives unmarked at the far post. The keeper is set toward the near side.",
      "Which target has the clearest chance from a cross?",
      "Look beyond the area where the defenders have gathered.", 7,
      [[7, 77, 13, "Wide crosser"], [9, 86, 47, "Marked striker"], [11, 87, 74, "Far-post runner"], [8, 67, 35, "Supporting midfielder"]],
      [[3, 84, 28, "Near-side defender"], [4, 75, 50, "Central defender"], [5, 95, 58, "Second central defender"], [1, 96, 38, "Goalkeeper"]],
      [
        [9, "Cross toward #9", "Target the striker in the crowded center.", "#9 would have to reach the ball through two defenders, with the goalkeeper well positioned for a ball near them."],
        [11, "Lift it to #11", "Cross beyond the central defenders.", "#11 can attack the far-side delivery with room to see and meet the ball."],
        [8, "Roll the ball back to #8", "Restart with the deeper midfielder.", "#8 can keep the attack alive, but the unmarked runner has the clearer immediate chance."]
      ], 11,
      lesson("Cross to the spare player", "The central defenders and goalkeeper are positioned for a ball toward #9. A cross that clears those defenders and stays inside #11's reach makes use of the spare player.",
        [["Watch the keeper", "The keeper's near-side starting position makes the far side harder to cover if the delivery goes beyond their reach."], ["Arrive as it comes", "The far-side runner can gain an advantage by arriving with momentum after the defenders turn toward the ball."]],
        "Before crossing, look for separation between a runner and their nearest marker.", "crossing")),

    quiz("first-touch-space", "Open up on the first touch", "Receiving", "Beginner",
      "You're about to receive in midfield. A shoulder check shows the closest opponent approaching from your left and open space ahead to your right.",
      "Where should your first touch take you?",
      "Your scan tells you where you can go after the ball arrives.",
      [
        ["Ahead and right", "Open your hips and take the ball into the space.", "This touch moves away from the presser and lets you see forward."],
        ["Back to the passer", "Return it before the opponent gets close.", "A return pass is available if the pressure is tighter. Here you have already scanned an open forward route."],
        ["Left across your body", "Take the ball toward the approaching opponent.", "The opponent is already moving into that space and can challenge your next touch."]
      ], 0,
      lesson("Let the scan shape your first touch", "Looking over your shoulder early tells you which side is free. A half-turn, with your hips partly open, lets you receive while looking toward the next action.",
        [["Scan before the pass arrives", "You need time to use what you see. A late look after contact can leave you stationary while pressure arrives."], ["Choose a controllable distance", "The first touch should move you clear of the defender and remain close enough to play again."]],
        "Scan early, then direct your first touch into the side with room.", "halfTurn")),

    quiz("one-two-next-step", "Pass and go", "Combination play", "Beginner",
      "You play a short pass inside to a teammate facing you. Your marker turns their head toward the ball and the lane behind their outside shoulder opens.",
      "What should you do immediately to make the return pass possible?",
      "The defender's attention just followed your pass.",
      [
        ["Hold your starting position", "Stay where your teammate saw you before receiving.", "The return pass would bring you back into the same matchup, with the defender between you and goal."],
        ["Drop alongside the passer", "Create a safe option on the same line.", "That can secure possession, but it leaves the exposed space untouched."],
        ["Run beyond your marker", "Accelerate into the lane behind their shoulder.", "Your teammate can send the return pass through the gap while the defender is looking at the ball."]
      ], 2,
      lesson("Move as soon as the pass leaves", "A one-two is a pass, an immediate run and a return pass. Your first pass shifts the defender's attention just long enough for the run to change the picture.",
        [["Run outside their view", "Moving behind the defender's shoulder makes it harder for them to see you and the ball simultaneously."], ["Give the return a lane", "The receiver can play into your stride if your run gives them an angle that goes past the defender."]],
        "When a short pass shifts your marker's attention, decide whether a quick run can open the return lane.", "overload")),

    quiz("stay-level", "Hold the line for a beat", "Runs in behind", "Beginner",
      "The goalkeeper is the deepest opponent. You are level with the second-last opponent, ahead of the ball, and your teammate still needs one touch before passing.",
      "How do you attack the space behind the defenders and stay onside?",
      "The offside position is judged when the teammate plays the ball.",
      [
        ["Sprint straight ahead now", "Get behind the line before your passer takes the extra touch.", "If you are still beyond the ball and the second-last opponent when the pass is played, receiving it would be an offside offense."],
        ["Stay level, then accelerate", "Time the forward break to the passer's kick.", "Being level when the ball is played keeps you onside. You can accelerate behind the line as the pass travels."],
        ["Wait for the ball to reach you", "Remain stationary until the pass comes to your feet.", "This could keep you onside, but it gives up the space behind the defense that the pass could reach."]
      ], 1,
      lesson("Time the run to the kick", "Offside position depends on where you are when your teammate plays the ball. A player level with the second-last opponent is onside for that decision.",
        [["Read the passer's touch", "If your teammate still needs to control the ball, keep level or move laterally so you are ready to accelerate when they release it."], ["Build momentum sideways", "Running along the line can keep you moving while you wait. Turn toward goal as the pass is played."]],
        "Use the passer's kick as your cue to break beyond the second-last opponent.", "offside")),

    board("inside-underlap", "Release the inside runner", "Wide combinations", "Intermediate",
      "#11 holds the bottom touchline. The opponent's fullback moves out to challenge, and their center back stays tight to #9. #8 is making a run between them.",
      "Which pass uses the gap that opened between the two defenders?",
      "An underlap goes inside the player with the ball.", 11,
      [[11, 67, 83, "Winger on the touchline"], [8, 76, 62, "Underlapping runner"], [9, 85, 38, "Center forward pinning the center back"], [3, 54, 76, "Fullback behind play"]],
      [[2, 80, 85, "Fullback stepping wide"], [4, 92, 51, "Center back occupied by #9"], [1, 96, 67, "Goalkeeper"]],
      [
        [9, "Force the pass into #9", "Try the striker under central pressure.", "#9 is occupied with the center back. The wider gap that defender is leaving is available to #8."],
        [3, "Go back to #3", "Use the safe pass behind the ball.", "#3 can retain possession. Taking another pass would allow the two defenders to close the inside gap."],
        [8, "Slip it in to #8", "Play into the runner's inside path.", "#8 is entering the space created by the fullback leaving and the center back holding."]
      ], 8,
      lesson("Use the underlap when the defender goes wide", "The winger holds the width long enough to draw the fullback outward. The supporting midfielder runs inside the winger into the gap between fullback and center back.",
        [["Read both defenders", "The fullback must actually step outward, and the center back must have a reason to stay central. Both cues make the route viable."], ["Keep the run onside", "#8 starts on the near side of the defensive line and can attack beyond it as #11 plays the pass."]],
        "When a wide defender steps out and the center back stays occupied, check for the run between them.", "rotation")),

    board("first-press-line", "Skip the first press", "Build-up play", "Intermediate",
      "The opposition's front line has rushed both center backs. Your keeper is open and can hit a firm ground pass to #6 between the pressers. #8 is marked by their nearest midfielder.",
      "Which pass breaks the first pressing line while keeping the ball under control?",
      "Look for the teammate beyond the press who has time for the first touch.", 1,
      [[1, 12, 48, "Goalkeeper with the ball"], [4, 23, 18, "Near center back under pressure"], [6, 47, 49, "Holding midfielder available beyond the press"], [8, 53, 77, "Marked midfielder"]],
      [[9, 32, 29, "Presser on #4"], [11, 32, 65, "Presser covering the far center back"], [6, 64, 74, "Midfielder marking #8"], [8, 67, 40, "Deeper midfielder"]],
      [
        [6, "Pass through to #6", "Thread the ground pass between the forwards.", "#6 can take the ball on the far side of the first press before the deeper midfielder arrives."],
        [4, "Play short to #4", "Start with the nearest center back.", "The presser is already closing #4 toward the sideline. Playing into that pressure would require another difficult escape."],
        [8, "Aim directly for #8", "Use the receiver farther upfield.", "#8 is closely marked and the pass travels toward the second presser's side of the lane."]
      ], 6,
      lesson("Play through while the lane is open", "The front players have spread themselves to pressure the short options. The keeper can use the gap they left to reach a midfielder on the other side.",
        [["Check the central receiver", "#6 has enough separation to receive forward. A central pass would be more dangerous if a midfielder could intercept or tackle immediately."], ["Weight the pass firmly", "A pass that travels quickly limits the recovering time of the front players and allows #6 to keep their momentum."]],
        "If the short outlets attract the press, scan beyond them for a free player through the center.", "press")),

    board("cross-before-set", "Cross before they set", "Crossing", "Intermediate",
      "#2 has room outside the top of the box. Two defenders are running back toward goal. #9 is still onside and sprinting into the gap they have left in front of the keeper.",
      "Which delivery uses the space while the defenders are still turning?",
      "You can deliver ahead of the runner before reaching the goal line.", 2,
      [[2, 66, 19, "Fullback in the crossing channel"], [9, 76, 48, "Central runner timing the break"], [7, 78, 12, "Winger close to the same lane"], [8, 56, 49, "Midfield support"]],
      [[3, 83, 30, "Fullback sprinting back"], [4, 84, 61, "Center back retreating"], [1, 96, 49, "Keeper holding deep"]],
      [
        [7, "Feed #7 down the line", "Wait for a delivery closer to the goal line.", "#7 can carry farther but the defenders may be facing play and set by the time they cross."],
        [9, "Cross early for #9", "Lead the runner into the gap ahead.", "#9 can meet the ball in the gap as the defenders are still recovering toward their own goal."],
        [8, "Recycle through #8", "Move the ball away from the crossing channel.", "The reset preserves the ball, but the gap that makes this delivery useful will shrink during the next pass."]
      ], 9,
      lesson("Match the cross to the defenders' recovery", "An early delivery can find a runner behind the retreating line. Here the goalkeeper is still deep and #9 can arrive first in the space between defenders and keeper.",
        [["See the final line", "Defenders running toward their own goal have less time to watch the forward's movement and meet the flight of the ball."], ["Lead the runner within reach", "The delivery needs enough pace to arrive before the defenders can adjust, with enough separation from the keeper."]],
        "If the runner is moving and the gap is reachable, check the cross before taking another touch down the line.", "crossing")),

    board("sweeper-feet", "Use feet against a high keeper", "Runs in behind", "Intermediate",
      "Their back line is advanced. The opposing keeper is also high and moving toward the space behind them. #10 checks short side-on, while #9 and #11 wait on the last defender.",
      "Which pass progresses the attack without sending it into the keeper's reach?",
      "The high line and the high keeper are two different cues.", 6,
      [[6, 51, 51, "Ball-playing midfielder"], [10, 63, 28, "Attacking midfielder checking short"], [9, 74, 46, "Forward alongside the defensive line"], [11, 74, 84, "Wide forward on the last line"]],
      [[4, 78, 31, "Center back holding high"], [5, 79, 67, "Other center back"], [1, 89, 51, "Goalkeeper moving up"]],
      [
        [9, "Thread it behind for #9", "Run the ball into the central space beyond the line.", "The keeper is high and already moving into this lane. They can reach the ball before the forward."],
        [11, "Send #11 in behind", "Lead the wide runner toward the end line.", "This pass needs extra distance and time. The covering defender is nearby, and the keeper has an advanced start."],
        [10, "Play into #10's feet", "Use the player who has checked off the line.", "#10 can receive facing play and carry or combine without contesting a loose ball with the keeper."]
      ], 10,
      lesson("Read the keeper as well as the back line", "An advanced defensive line can leave space behind, but a high keeper may control the most direct route into it. The short pass allows #10 to keep the attack moving.",
        [["Judge who arrives first", "A through ball has value when a runner can win it. A keeper already moving toward the space changes that race."], ["Move the back line again", "#10's short reception can entice a defender to step out, creating a different lane for the next forward pass."]],
        "Check the keeper's starting position before choosing how much space to attack with a through ball.", "sweep")),

    board("clip-first-wave", "Lift it over the first wave", "Build-up play", "Intermediate",
      "Two forwards screen the short outlets to #4 and #6. #8 is free in the wide channel, and the opposing fullback has stayed deeper to watch your winger.",
      "Where can the keeper clip a pass so the receiver has time to control it?",
      "Find space beyond the first press and short of the deeper defender.", 1,
      [[1, 11, 50, "Goalkeeper on the ball"], [4, 34, 24, "Screened center back"], [6, 38, 58, "Screened midfielder"], [8, 53, 19, "Wide midfielder beyond the press"], [7, 76, 14, "Winger keeping the fullback deep"]],
      [[9, 25, 37, "Forward cutting off #4"], [10, 26, 55, "Forward cutting off #6"], [3, 71, 36, "Fullback guarding the high winger"]],
      [
        [8, "Clip a pass to #8", "Drop the ball in the wide gap beyond the first line.", "#8 has room to control before the deeper fullback can close all the way across."],
        [4, "Pass short to #4", "Use the nearer center back.", "#9 is in the ground passing lane and ready to attack the shorter ball."],
        [6, "Roll it into #6", "Try the short route into midfield.", "#10 is already between the ball and #6."]
      ], 8,
      lesson("Play over a press when the landing zone is free", "The first press controls passing lanes along the ground. A clipped pass can go over those players and land in a wide area beyond them with space for the receiver.",
        [["Locate the next defender", "The deeper fullback is concerned with the high winger and has farther to travel toward #8."], ["Air time changes the race", "A ball that hangs gives defenders time to recover. A pass that drops toward #8 promptly improves the control opportunity."]],
        "For a lifted pass, evaluate the landing area and the receiver's time on arrival.", "press")),

    board("pinned-center-back", "Play through the space a striker holds", "Positional play", "Intermediate",
      "#9 stays high between the central defenders instead of showing for the ball. As the nearest center back stays with #9, #10 finds space ahead of midfield.",
      "Which pass uses the space created by #9 staying high?",
      "The player occupying a defender may be helping someone else receive.", 8,
      [[8, 49, 41, "Midfielder in possession"], [10, 67, 28, "Attacking midfielder in the open pocket"], [9, 85, 49, "Striker holding both center backs' attention"], [7, 61, 76, "Wide player close to a marker"]],
      [[6, 57, 54, "Midfielder screening the central lane"], [4, 82, 32, "Center back staying deep"], [5, 87, 65, "Other center back"], [3, 72, 75, "Wide defender"]],
      [
        [7, "Play wide to #7", "Look for the winger in the lower channel.", "The winger offers width, but the fullback is positioned to pressure their first touch."],
        [10, "Pass to #10's front foot", "Find the free pocket before a defender can step out.", "#10 receives in front of the last line while #9 occupies the center backs."],
        [9, "Force it directly to #9", "Use your striker with a defender on each side.", "Their midfielder is close to the passing lane and #9 is being covered from both sides."]
      ], 10,
      lesson("A striker can help without touching the ball", "#9 pins the center backs by remaining a threat behind them. That makes it harder for either to step into midfield, so #10 can receive in the pocket.",
        [["Hold the defender's attention", "The striker's position is useful because the defenders have to respect a pass in behind if they advance."], ["Separate the heights", "#10 stays at a different depth from #9. If both dropped to the same level, a center back could step forward with less risk."]],
        "When a teammate holds the last line, look for the player free in front of it.", "movement")),

    quiz("carry-if-closed", "Carry when the defender holds", "Overloads", "Intermediate",
      "You and a teammate attack one defender. The defender keeps their distance from you, turning to block the pass to your teammate. The center stays open for several yards.",
      "How do you advance the attack on the next touch?",
      "This defender has chosen to protect the pass.",
      [
        ["Slip it to your teammate", "Try to squeeze the ball through the covered lane.", "The defender is already moving with the pass in mind and could intercept."],
        ["Carry straight toward goal", "Use the space until the defender has to react.", "Carrying puts the defender under pressure to step out. If they do, the pass may open."],
        ["Move outward toward your teammate", "Dribble over to their supporting lane.", "Moving into the same lane lets one defender cover both of you more easily."]
      ], 1,
      lesson("Carry when the defender covers the pass", "In a two-against-one, the ball carrier is a scoring threat too. Keeping the ball forces the defender to decide whether they can keep tracking the supporting runner.",
        [["Stay on a threatening route", "Move toward goal so a defender who keeps backing off gives away a better shot."], ["Keep two options alive", "Your support player stays in a separate lane. If the defender switches to the ball, you can pass into that player's path."]],
        "Use the route the defender is giving you, and keep scanning for their next decision.", "overload")),

    quiz("first-time-finish", "Finish before the block arrives", "Finishing", "Intermediate",
      "A low cross rolls toward your open foot near the middle of the box. The keeper is moving across goal, and the nearest defender can reach you if you take an extra touch.",
      "Which decision makes use of the goal that is open now?",
      "The pass arrives at a usable pace and your body is already set.",
      [
        ["Control it and turn first", "Take an extra touch to be certain of possession.", "That extra touch gives the defender time to block the lane and the keeper time to set."],
        ["Guide it to the winger", "Return the ball to the player who crossed.", "The winger has a tighter angle. Your position and the timing of the delivery give you the better chance."],
        ["Shoot with your first touch", "Guide the rolling ball toward the open side.", "Finishing now uses the moving keeper's position and the gap that is about to close."]
      ], 2,
      lesson("Use the first touch when it is ready", "The cross already has pace and arrives at a useful angle. A controlled first-time finish gets the ball away while the defenders and keeper are still moving.",
        [["Assess the delivery", "A bouncing ball or awkward body position might call for control. Here the ball rolls to the foot you can use."], ["Place the finish", "The cross supplies momentum. Aim through the free part of goal rather than using extra swing to generate pace."]],
        "Take the shot early when the pass, your stance, and the closing pressure all favor it.", "finish")),

    quiz("double-movement", "Leave the space, then attack it", "Movement in the box", "Intermediate",
      "The winger is preparing to cross. You are a striker next to a center back who keeps following your first step toward the near post. A gap is available centrally behind them.",
      "How can you create the separation to receive the cross?",
      "Use the defender's habit of following your first movement.",
      [
        ["Show near, then peel back", "Take a convincing step near and change direction into the gap.", "The first step pulls the center back toward the line of the near post, and the change of direction gives you separation."],
        ["Sprint straight at the near post", "Commit to the run they have been tracking.", "That movement gives the marker the same signal as before, so they can stay alongside you."],
        ["Wait in the gap from the start", "Stand where you hope to receive the ball.", "A stationary target makes it easier for the center back to stand between you and the cross."]
      ], 0,
      lesson("Use a double movement", "The first movement makes the defender adjust their feet and body. The second movement attacks the space the defender has just left.",
        [["Sell the first step", "The defender should believe the run is a genuine threat. A small change of pace can encourage them to follow."], ["Time the change to the crosser", "Peel away as the winger looks up to deliver, while your marker is still moving in the opposite direction."]],
        "When a defender tracks your first move, change direction into the space your move created.", "boxRuns")),

    quiz("reset-under-pressure", "Set it back under tight pressure", "Support play", "Intermediate",
      "#6 receives with their back to goal. They checked both shoulders and felt a midfielder close tightly. #4 has a clear angle to receive a return and can see the far side.",
      "How should #6 use the first touch?",
      "Who is already facing the space you want to use next?",
      [
        ["Try to turn through contact", "Roll across the marker toward goal.", "The marker is close and prepared for the turn. Losing the ball here would expose the defense."],
        ["Set it back to #4", "Use a short return while shielding the ball.", "#4 can play facing the field and use the far side before #6's marker can get back."],
        ["Push it square along midfield", "Pass across your body to the far half.", "With a player directly on your back and your body facing the wrong way, you have a poor view of that pass."]
      ], 1,
      lesson("Pass back to play forward safely", "The useful attribute here is sight of the pitch. #6 draws a midfielder tight and passes back to #4, who can see and exploit the space left by that pressure.",
        [["Check how tight the marker is", "A shoulder check tells #6 whether there is room to turn or whether a short set is safer."], ["Set to the useful side", "A pass to the correct foot helps #4 face the new route promptly while their opponent is still stepping to #6."]],
        "When a tight marker prevents your turn, use the facing player who can make the next pass.", "halfTurn")),

    quiz("draw-the-second-presser", "Draw the second presser", "Build-up play", "Advanced",
      "Your keeper is unpressured. One opposing forward screens the holding midfielder and another is deciding whether to leave your far center back. The keeper has a controlled ball and the return lane is open.",
      "Which read determines the right moment to release the far center back?",
      "The keeper's patience has value only while the ball stays under control.",
      [
        ["Pass before the forward moves", "Send the ball while the opponent is still close to the receiver.", "The forward can press along with the pass because they have yet to leave the receiver's side."],
        ["Wait until the keeper is being tackled", "Draw every possible opponent before releasing it.", "That timing risks losing the ball or letting the pressing run close the far-side lane."],
        ["Release once they commit inward", "Pass as the forward leaves the center back and while the lane is open.", "The forward has moved away from your target and cannot cover the pass without first changing direction."]
      ], 2,
      lesson("Invite pressure without losing the release", "The keeper can move the opponent by staying on the ball briefly. The trigger is the forward's movement off the center back while the passing angle remains safe.",
        [["Read feet and momentum", "A player who has turned their hips and accelerated toward the goalkeeper needs time to reverse direction."], ["Keep an exit behind the press", "Your receiving center back stays available at an angle. If that lane closes, the keeper needs a different outlet immediately."]],
        "Hold only while there is an open exit, then release as the presser's momentum takes them away from the receiver.", "press")),

    quiz("false-nine-held-line", "Read the defender who stays", "Positional play", "Advanced",
      "Your striker drops away from goal as planned. The center back refuses to follow and protects the space behind. The nearest midfielder is still outside the striker's receiving lane.",
      "How should the ball carrier exploit the center back's decision?",
      "The space behind the defender stayed protected. What space became free instead?",
      [
        ["Pass to the dropping striker", "Let them receive between midfield and defense.", "The center back has ceded the pocket. The striker can turn or combine before a midfielder gets across."],
        ["Play over the center back", "Use the same pre-planned run in behind immediately.", "The defender held the line specifically to cover this space and is ready to turn with the runner."],
        ["Ask the striker to run straight back", "Remove the offer between the lines.", "Dropping was useful here because it made the striker available in an open space."]
      ], 0,
      lesson("A dropping striker creates a dilemma", "If the center back follows the striker, a runner can attack the gap behind. If the center back stays, as here, the striker may be available in front.",
        [["Read the reaction first", "The same coordinated movement can produce a different pass. Check where the defender actually went."], ["Keep a separate threat high", "A wide forward holding their height gives the center back a reason to stay deep and gives the dropping striker more time to turn."]],
        "Use the open side of the defender's choice after the striker drops.", "falseNine")),

    quiz("up-back-through", "Go up, back, then through", "Combination play", "Advanced",
      "A presser screens the direct pass from your #6 to the running #8. #9 can receive upfield with their back to goal, and #10 is free to meet a short layoff from #9 facing play.",
      "Which route finds #8 without forcing the screened direct pass?",
      "Shift the starting point of the final pass.",
      [
        ["#6 hits #8 straight away", "Try to play through the press before it can move.", "The presser is already placed to cut out this specific lane. Faster execution does not change the angle."],
        ["#6 finds #9, who sets #10", "Let #10 play through to #8 from their new angle.", "The set moves the ball to a player who can see #8 and play beyond the original screen."],
        ["#6 plays #9 and waits for a turn", "Ask #9 to carry through the line before releasing #8.", "#9 is marked from behind. Taking time to turn would let the defender challenge and the lane close."]
      ], 1,
      lesson("Use a layoff to change the final pass angle", "The first pass takes play upfield. The set travels back into the path of a forward-facing teammate, who can pass through from an angle the original ball holder did not have.",
        [["Move beyond the original screen", "The presser can block #6's lane to #8 from their first position. A pass from #10 changes where the ball has to travel."], ["Time the runner to the set", "#8 should be ready as #10 receives. That is the moment the through pass becomes available."]],
        "When the runner is screened from the ball holder, check if a layoff can move the final pass to an open angle.", "third")),

    board("third-attacker-free", "Find the third threat", "Overloads", "Advanced",
      "#10 drives centrally in a three-against-two. One defender closes #10 and their partner steps across to deal with #7 near the top side. #11 is level with the defensive line at the bottom.",
      "Which pass attacks before the covering defender can change direction again?",
      "See where both defenders have committed before choosing a runner.", 10,
      [[10, 69, 49, "Central ball carrier"], [7, 77, 22, "Near-side attacker drawing cover"], [11, 78, 76, "Far-side runner"], [8, 57, 66, "Trailing support"]],
      [[4, 80, 44, "Defender stepping to the ball"], [5, 89, 24, "Covering defender moving toward #7"], [1, 96, 51, "Goalkeeper"]],
      [
        [11, "Slip it across to #11", "Lead the far-side runner past the shifting defenders.", "Both opponents have committed away from #11. The diagonal pass gives that runner the open route."],
        [7, "Pass to #7 on the near side", "Play earlier to the runner who was open first.", "The covering defender has already moved across. That initial advantage is gone."],
        [8, "Set it back to #8", "Keep the ball with the trailing midfielder.", "This keeps possession but gives both defenders time to recover toward goal."]
      ], 11,
      lesson("Update the read when the second defender moves", "The first step toward the ball opened a passing option. The second defender's move changed which option was free. #11 takes advantage of both defenders leaning to the same side.",
        [["Track the cover defender", "The defender not directly facing you determines whether the nearer runner can receive cleanly."], ["Hold width on the far side", "#11 stays far enough away that the covering defender cannot switch immediately from #7 to #11."]],
        "When cover takes the first runner, scan across to the next teammate before recycling.", "overload")),

    quiz("rest-defence-while-attacking", "Support the attack and guard the exit", "Rest defense", "Advanced",
      "Your left back pushes high, your winger has the ball and you are the right back. Two opposing forwards stay central near halfway. Your holding midfielder and center backs are the only players behind the attack.",
      "Where can you position yourself to offer support and protect against the counter?",
      "Think about how the opponent would escape if they won the ball now.",
      [
        ["Overlap the far winger at full speed", "Add another player on the opponent's back line.", "That adds attacking depth but leaves both flanks advanced and a large central transition gap for your remaining players."],
        ["Stand on the wide touchline", "Prepare for a direct switch at maximum width.", "The switch is possible, but the central route to the two forwards stays easier to access on a turnover."],
        ["Tuck inside behind the attack", "Stay connected to the holding midfielder and center backs.", "You offer a nearby recycling pass and help cover the central route to their forwards."]
      ], 2,
      lesson("Organize rest defense during possession", "Rest defense is the shape behind the attack that prepares for a turnover. A tucked-in fullback keeps passing support close and strengthens the first response if the ball is lost.",
        [["See where the outlets wait", "Both opposing forwards are central. Staying connected inside lets you intercept or delay a pass toward them."], ["Keep an attacking use", "The inside position still gives your winger a safe pass back into midfield, where the team can change the point of attack."]],
        "When the opposite fullback goes, position for both the next attacking pass and the opponent's first counter pass.", "rest")),

    board("overload-to-isolate", "Trade the crowd for a one-on-one", "Positional play", "Advanced",
      "Your top-side combination has pulled both midfielders and a fullback across. #10 has turned out of the crowd. At the bottom, #11 is one-on-one with their fullback, with no second defender close enough to help.",
      "Which pass creates the intended matchup before their midfield can recover?",
      "Your overload has changed the far-side defender's cover.", 10,
      [[10, 60, 36, "Midfielder able to switch"], [7, 77, 15, "Near winger"], [9, 82, 44, "Center forward"], [11, 76, 82, "Far winger against one defender"]],
      [[2, 89, 21, "Fullback drawn across"], [6, 64, 18, "Ball-side midfielder"], [8, 72, 32, "Recovering midfielder"], [3, 89, 76, "Isolated far-side fullback"], [1, 96, 48, "Goalkeeper"]],
      [
        [7, "Continue with #7", "Play another pass in the original overload.", "The opponent now has cover around #7. One more pass there would extend the crowded part of the attack."],
        [11, "Switch directly to #11", "Find the winger before the second defender can cross over.", "#11 can attack their fullback one-on-one because the nearest midfielder is still on the other side."],
        [9, "Pass in to #9", "Use the striker to hold possession.", "The central pass might hold the ball but gives the midfield more time to provide far-side cover."]
      ], 11,
      lesson("Overload one side to isolate the other", "The first combination draws opponents toward a cluster. The switch uses the space on the far side to give a strong dribbler an isolated defender.",
        [["Confirm the cover has moved", "The target is a one-on-one, not simply a free pass wide. Here the far-side fullback's usual midfield helper is still across the pitch."], ["Play at the new tempo", "The combination can build patiently, but once #10 can see the switch, the pass must arrive before support recovers."]],
        "Judge a switch by the matchup it creates when the ball arrives.", "switch")),

    quiz("square-behind-the-ball", "Square it behind the ball", "Finishing", "Advanced",
      "You reach the box from a tight angle with the keeper closing your shot. A teammate is arriving centrally, level with or behind the ball. A second teammate is ahead of the ball and beyond both the keeper and the last outfield defender.",
      "Which pass gives the best legal shot at the open goal?",
      "Check the two runners against the ball and the second-last opponent.",
      [
        ["Roll across to the trailing runner", "Play square or slightly back into the central path.", "The receiver is level with or behind the ball when it is played, and the keeper is committed away from their shot."],
        ["Slip it to the higher runner", "Play forward to the attacker beyond both opponents.", "That attacker is beyond both the ball and the second-last opponent. Playing the pass would result in offside if they touch it."],
        ["Shoot at the closed near post", "Try to beat the keeper from the narrow angle.", "The keeper has closed your angle while leaving the center available to the trailing player."]
      ], 0,
      lesson("Use the trailing runner when the keeper commits", "A square pass can take the goalkeeper out of the play if they have rushed toward the ball. In this setup the trailing runner can receive with a clearer angle and is onside relative to the ball.",
        [["Keep sight of the ball line", "A teammate level with or behind the ball is onside for that pass, even if the goalkeeper has come out past them."], ["Use the keeper's momentum", "Deliver while the keeper is still closing you. The trailing runner can hit the ball before the keeper can recover across goal."]],
        "In a two-against-the-keeper, time the square pass to their commitment and check where the receiver is relative to the ball.", "offside")),

    quiz("stagger-two-pivots", "Put the pivots on different lines", "Positional play", "Advanced",
      "Two holding midfielders initially stand level in front of the same opposing forward line. One opposing forward can see both, and your center back cannot see a clean route into midfield.",
      "How should the two midfielders adjust to create a forward passing route?",
      "Think about changing height and angle at the same time.",
      [
        ["Move sideways together", "Shift along the same horizontal line.", "Their midfielder can slide across with both of you. The two receiving points still occupy the same depth."],
        ["Drop together beside the center back", "Provide extra short options at the deepest level.", "The back line gains support but now lacks a teammate beyond the first press."],
        ["Have one drop and one move higher", "Stagger your depths and offer diagonal angles.", "The drop can draw a presser while the higher pivot gives the center back or receiving pivot a pass beyond them."]
      ], 2,
      lesson("Stagger the two midfielders", "Different heights create a short outlet and an option beyond pressure. The midfielders' sideways separation then gives the ball holder more than one angle.",
        [["Give each player a different job", "The lower midfielder can help secure the pass. The higher midfielder can receive after the first line has moved or been bypassed."], ["Change as the ball moves", "If the lower player receives and can advance, the higher player opens the next angle rather than drifting down onto the same line."]],
        "Two pivots are harder to screen when they offer different heights and angles.", "central")),

    quiz("invert-when-width-covered", "Invert into the offered lane", "Positional play", "Advanced",
      "The opponent's winger jumps outward to screen your usual pass to the fullback. Your own winger is already keeping width high, and the holding midfielder is on the opposite side of the press.",
      "Where can your fullback move to create another build-up connection?",
      "Who is already filling the touchline role in this phase?",
      [
        ["Hold the touchline below your winger", "Stay available for the same wide pass.", "The opposing winger is already screening that route, and both teammates now occupy the same outside lane."],
        ["Move inside beyond the presser", "Offer a midfield angle while the winger keeps width.", "The fullback can receive from a new angle and provide an additional central passing option."],
        ["Go high into the winger's space", "Make both wide players attack the same last-line lane.", "This compresses the two teammates and leaves the center back without the needed link underneath."]
      ], 1,
      lesson("Let the fullback invert while the winger holds width", "An inverted fullback moves into a central or inside lane in possession. That movement can offer a pass behind a wide presser without making the whole team narrow.",
        [["Share the width responsibility", "The winger stays outside, which leaves room for the fullback to receive inside and forces the opponent to cover two directions."], ["Offer at a different depth", "Taking up space inside is helpful when it creates a clear lane beyond the presser and a pass from the fullback to a facing teammate."]],
        "An inside fullback is useful when another player holds width and the movement creates a fresh passing angle.", "inverted")),

    quiz("second-ball-support", "Set up for the second ball", "Direct play", "Advanced",
      "Their high press takes away the keeper's short exits. Your striker can contest a long pass in the top channel. You are the nearest midfielder and their defense is likely to head a contested ball back toward midfield.",
      "Where should you position before the long pass lands?",
      "The tackle may come on the next ball after the aerial duel.",
      [
        ["Beneath the contest, facing forward", "Close the gap behind the striker and anticipate the drop.", "You can act on a knockdown or a shallow defensive header while the striker engages the aerial marker."],
        ["Stand directly under the striker", "Join the same aerial duel from the same spot.", "Two players at the landing point leaves no teammate covering a ball that drops back toward midfield."],
        ["Sprint past the striker alone", "Expect the first touch to send the ball in behind.", "A flick on could reward that run, but the likely shallow clearance would leave your side with no immediate support."]
      ], 0,
      lesson("Prepare the next contest before the long ball lands", "The first aerial touch may be a clearance or a knockdown. A midfielder positioned underneath the contest keeps the attacking team connected and improves the chance of collecting the loose ball.",
        [["Read the likely direction", "If the defender can head forward, anticipate a drop toward midfield and adjust as they prepare to jump."], ["Keep more than one depth", "One player contests, another supports underneath and a separate runner can threaten behind if the ball is flicked on."]],
        "When playing direct, organize who contests the first ball and who is positioned to recover the second.", "secondBall")),

    quiz("diagonal-against-straight-line", "Cross the run with the pass", "Runs in behind", "Advanced",
      "The opponent's back line is compact. Their fullback faces your winger near the bottom touchline, while the nearest center back watches your striker. Your attacking midfielder is onside and begins a diagonal run into the seam between them.",
      "What delivery makes best use of the runner's change of angle?",
      "Combine a pass from the current lane with a run from a different one.",
      [
        ["Pass to the winger's feet", "Continue outside the fullback on the same side.", "The fullback is balanced toward this option. It would leave the space behind their inside shoulder unused."],
        ["Feed the striker straight to feet", "Use a vertical pass into the central defender's view.", "The center back is ready to challenge the striker and can see this pass in front of them."],
        ["Slide it through the seam", "Play forward into the path of the diagonal runner.", "The runner moves across the defenders' attention and meets the ball in the gap between their roles."]
      ], 2,
      lesson("Pair a forward pass with a diagonal run", "A diagonal run can move from one defender's view into a space the other is reluctant to leave. A pass through that seam reaches the runner where neither defender is already set.",
        [["Move across their shoulders", "The fullback is oriented wide and the center back is oriented centrally. The diagonal pulls the receiver between their lines of sight."], ["Use the pass while onside", "Release just as the runner breaks. A delay can make them offside or allow one defender to take over marking them."]],
        "When defenders are looking in different directions, use a timed diagonal run through the gap between them.", "behind"))
  );
})();
