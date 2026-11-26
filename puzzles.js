window.TOUCHLINE_PUZZLES = [
  {
    id: "switch-play",
    title: "Play around the press",
    topic: "Build-up play",
    category: "Attacking",
    difficulty: "Beginner",
    minutes: 1,
    brief: "Your #4 has the ball. The opposition has shifted toward the top touchline, crowding the nearby options.",
    objective: "Which pass takes you away from pressure and opens a route forward?",
    players: [
      { id: "h4", side: "home", number: 4, x: 28, y: 28, role: "Center back" },
      { id: "h2", side: "home", number: 2, x: 55, y: 15, role: "Wide fullback" },
      { id: "h6", side: "home", number: 6, x: 56, y: 51, role: "Central midfielder" },
      { id: "h5", side: "home", number: 5, x: 33, y: 75, role: "Other center back" },
      { id: "h11", side: "home", number: 11, x: 67, y: 83, role: "Far-side winger" },
      { id: "a9", side: "away", number: 9, x: 40, y: 21, role: "Pressing forward" },
      { id: "a7", side: "away", number: 7, x: 66, y: 27, role: "Wide presser" },
      { id: "a10", side: "away", number: 10, x: 45, y: 42, role: "Central presser" },
      { id: "a8", side: "away", number: 8, x: 69, y: 47, role: "Covering midfielder" }
    ],
    ball: "h4",
    options: [
      {
        id: "wide-fullback",
        label: "Pass out wide to #2",
        detail: "Find the fullback near the top touchline.",
        from: "h4", to: "h2", kind: "pass",
        feedback: "Their #9 is already in the passing lane, and their #7 is close enough to press #2 if the pass gets through."
      },
      {
        id: "other-center-back",
        label: "Pass across to #5",
        detail: "Find the other center back on the far side.",
        from: "h4", to: "h5", kind: "pass",
        feedback: "#5 can receive away from the press and has a clear route toward #11."
      },
      {
        id: "central-midfield",
        label: "Pass inside to #6",
        detail: "Find the midfielder between the lines.",
        from: "h4", to: "h6", kind: "pass",
        feedback: "Their #10 is close to the line of the pass. Even if #6 receives it, their #8 can close down the next touch."
      }
    ],
    answer: "other-center-back",
    hint: "Scan the bottom half of the pitch. Who can receive with room to look up?",
    lesson: {
      headline: "Switch the play",
      summary: "Your pass to #5 starts a switch of play, which means moving the ball from the crowded side of the pitch to the open side. #5 has time to take a touch and can pass forward to #11 before the opposition slides over.",
      reads: [
        { title: "Read where the press moved", body: "The opponents have narrowed the gaps around #4, #2 and #6. That makes nearby passes harder and leaves more space on the other side." },
        { title: "Use the player who can turn", body: "#5 is a safe link to the far side. The pass travels mostly sideways, but it gives #5 a better angle to play forward." },
        { title: "Keep the far side wide", body: "#11 stays near the bottom touchline, giving #5 a forward outlet. If #11 had drifted inside, the same switch would offer less room to advance." }
      ],
      takeaway: "When the press crowds one side, look for a teammate who can receive across the pitch and play forward on the next touch.",
      source: {
        title: "FIFA Training Centre · Learning to switch the play",
        url: "https://www.fifatrainingcentre.com/en/practice/elite-sessions/in-possession/switching--play.php"
      }
    }
  },
  {
    id: "third-player",
    title: "Find the third player",
    topic: "Combination play",
    category: "Attacking",
    difficulty: "Beginner",
    minutes: 1,
    brief: "#6 has just passed into #9, whose back is to goal. A defender steps up behind the striker as #8 moves into space.",
    objective: "Who should #9 find with the next pass?",
    players: [
      { id: "h6", side: "home", number: 6, x: 31, y: 64, role: "Deep midfielder" },
      { id: "h9", side: "home", number: 9, x: 61, y: 46, role: "Striker" },
      { id: "h8", side: "home", number: 8, x: 49, y: 23, role: "Supporting midfielder" },
      { id: "h11", side: "home", number: 11, x: 73, y: 78, role: "Wide forward" },
      { id: "a4", side: "away", number: 4, x: 73, y: 43, role: "Center back stepping up" },
      { id: "a6", side: "away", number: 6, x: 44, y: 54, role: "Recovering midfielder" },
      { id: "a2", side: "away", number: 2, x: 84, y: 72, role: "Fullback marking #11" }
    ],
    ball: "h9",
    options: [
      {
        id: "return",
        label: "Return the ball to #6",
        detail: "Send the pass back to where it came from.",
        from: "h9", to: "h6", kind: "pass",
        feedback: "The recovering midfielder has stepped into the return lane since #6's first pass."
      },
      {
        id: "forward",
        label: "Play wide to #11",
        detail: "Try to release the winger on the bottom side.",
        from: "h9", to: "h11", kind: "pass",
        feedback: "The fullback is already goal-side of #11. #9 would also need to turn under pressure to play that ball."
      },
      {
        id: "layoff",
        label: "Lay it off to #8",
        detail: "Find the midfielder arriving from the top side.",
        from: "h9", to: "h8", kind: "pass",
        feedback: "#8 can meet the short pass facing forward while their center back is still occupied by #9."
      }
    ],
    answer: "layoff",
    hint: "Who can meet a quick pass already facing the goal?",
    lesson: {
      headline: "The third-player combination",
      summary: "#6 plays into #9, then #9 lays the ball off to #8, the third player in the move. The layoff is a short pass that uses #9's position to bring a teammate into play.",
      reads: [
        { title: "Draw a defender out", body: "When #9 drops to receive, the center back follows. That defender is occupied and has less time to react to #8." },
        { title: "Move while the ball travels", body: "#8 moves to offer a new passing angle as the first pass arrives. That lets #9 redirect the ball quickly before the defense can adjust." },
        { title: "Receive facing forward", body: "#9 has a defender behind them. #8 can see the goal and the players ahead, so the same ball can reach a teammate better placed to attack." }
      ],
      takeaway: "When a teammate has to receive with their back to goal, look for a third player who can meet the layoff facing forward.",
      source: {
        title: "FIFA Training Centre · Third-player combinations",
        url: "https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/third-player-combinations.php"
      }
    }
  },
  {
    id: "cutback",
    title: "Pull it back",
    topic: "Chance creation",
    category: "Attacking",
    difficulty: "Intermediate",
    minutes: 1,
    brief: "Your winger #7 gets near the goal line. The defenders have retreated toward their goal, and #8 is arriving behind the crowd.",
    objective: "Which delivery creates the clearest first-time shot?",
    players: [
      { id: "h7", side: "home", number: 7, x: 94, y: 18, role: "Winger near the goal line" },
      { id: "h9", side: "home", number: 9, x: 88, y: 36, role: "Near-post runner" },
      { id: "h8", side: "home", number: 8, x: 74, y: 53, role: "Late central runner" },
      { id: "h11", side: "home", number: 11, x: 84, y: 72, role: "Far-post runner" },
      { id: "a2", side: "away", number: 2, x: 76, y: 18, role: "Recovering fullback" },
      { id: "a5", side: "away", number: 5, x: 85, y: 52, role: "Near-post defender" },
      { id: "a1", side: "away", number: 1, x: 96, y: 52, role: "Goalkeeper" },
      { id: "a4", side: "away", number: 4, x: 95, y: 73, role: "Far-post defender" }
    ],
    ball: "h7",
    options: [
      {
        id: "cutback",
        label: "Cut it back to #8",
        detail: "Play a low pass back toward the middle.",
        from: "h7", to: "h8", kind: "pass",
        feedback: "#8 can strike the ball immediately from the space the defenders left behind them."
      },
      {
        id: "near-post",
        label: "Find #9 at the near post",
        detail: "Drive the ball toward the closest runner.",
        from: "h7", to: "h9", kind: "pass",
        feedback: "#9 has a tight shooting angle, and the nearest defender is already set to close down that shot."
      },
      {
        id: "far-post",
        label: "Cross to #11 at the far post",
        detail: "Send the ball across the face of goal.",
        from: "h7", to: "h11", kind: "pass",
        feedback: "That path goes past the goalkeeper and a defender is already tracking #11."
      }
    ],
    answer: "cutback",
    hint: "Look farther from the goal line than the defenders are standing.",
    lesson: {
      headline: "Find the late runner with a cutback",
      summary: "A cutback sends the ball diagonally backward from near the goal line. Here the defenders have gone deep to cover the close runners, so the pass finds #8 in front of them with a better shooting angle.",
      reads: [
        { title: "Watch what the runners attract", body: "#9 and #11 threaten the two posts. Their runs pull defenders closer to goal and leave the central space open for a teammate arriving later." },
        { title: "Match the pass to the runner", body: "A firm pass on the ground can meet #8's stride. Playing it too far ahead carries the ball back into the crowd, where it is easier to intercept." },
        { title: "Use the first touch to shoot", body: "A first-time strike takes advantage of the moment before the defenders can turn and close the gap. If the pass or body position calls for control first, #8 can take a touch." }
      ],
      takeaway: "Near the goal line, glance back toward the center for a runner arriving as the defense drops.",
      source: {
        title: "UEFA · Champions League goals analysis",
        url: "https://www.uefa.com/uefachampionsleague/news/0296-1d000360407d-802d53438db6-1000--champions-league-goals-analysis-of-the-league-phase/"
      }
    }
  },
  {
    id: "press-trigger",
    title: "Press on the heavy touch",
    topic: "Defending",
    category: "Defending",
    defending: true,
    direction: "left",
    difficulty: "Intermediate",
    minutes: 1,
    brief: "The opponent's #3 takes a heavy touch near the top touchline. Your striker #9 is close, and your #8 is already covering the pass into midfield.",
    objective: "Where should #9 move to disrupt the opponent's next touch?",
    players: [
      { id: "h9", side: "home", number: 9, x: 61, y: 31, role: "Nearest presser" },
      { id: "h8", side: "home", number: 8, x: 45, y: 55, role: "Covering midfielder" },
      { id: "h7", side: "home", number: 7, x: 63, y: 74, role: "Covering winger" },
      { id: "a3", side: "away", number: 3, x: 74, y: 16, role: "Center back with the loose ball" },
      { id: "a6", side: "away", number: 6, x: 56, y: 52, role: "Midfield outlet" },
      { id: "a1", side: "away", number: 1, x: 93, y: 49, role: "Goalkeeper" },
      { id: "a4", side: "away", number: 4, x: 81, y: 73, role: "Other center back" }
    ],
    ball: "a3",
    context: { label: "Heavy touch", x: 86, y: 12 },
    options: [
      {
        id: "goalkeeper",
        label: "Move toward their #1",
        detail: "Try to take away the pass back to the goalkeeper.",
        from: "h9", to: "a1", kind: "run",
        feedback: "The goalkeeper is farther away. Chasing that outlet gives #3 valuable time to recover the ball and look forward."
      },
      {
        id: "outlet",
        label: "Mark their #6",
        detail: "Add another player to the midfield coverage.",
        from: "h9", to: "a6", kind: "run",
        feedback: "Your #8 is covering the midfield pass already. Adding another marker leaves the ball carrier free to settle the ball."
      },
      {
        id: "press",
        label: "Close down their #3",
        detail: "Run toward the center back from the inside.",
        from: "h9", to: "a3", kind: "run",
        feedback: "The loose ball is an opportunity to press. Approaching from the inside makes it harder for #3 to play through the middle."
      }
    ],
    answer: "press",
    hint: "The loose touch creates a brief window. Who can #9 reach before it closes?",
    lesson: {
      headline: "Recognize a pressing trigger",
      summary: "A pressing trigger is a cue that tells a defender when to close down. The heavy touch puts the ball briefly out of #3's control. #9 is close enough to use that moment while #8 protects the central outlet.",
      reads: [
        { title: "Check the timing", body: "#9 closes the distance while #3 is trying to regain control. If #3 had the ball comfortably, #9 would have less chance of forcing a rushed decision." },
        { title: "Press from the inside", body: "The inside approach steers #3 toward the touchline, reducing the available directions. #9 should slow down on arrival to react if #3 recovers the ball." },
        { title: "Count on cover", body: "#8 stays between the outlet and the middle. With a teammate covering the pass, #9 can pressure the ball without opening a simple route through the team." }
      ],
      takeaway: "A heavy touch can cue a press when you are close enough to arrive quickly and teammates can cover the obvious outlets.",
      source: {
        title: "England Football Learning · Press, tackle, and cover",
        url: "https://learn.englandfootball.com/sessions/resources/2024/Session-programme-press-tackle-and-cover"
      }
    }
  },
  {
    id: "counter-attack",
    title: "Break into space",
    topic: "Attacking transition",
    category: "Transitions",
    difficulty: "Intermediate",
    minutes: 1,
    brief: "#6 intercepts the ball in midfield. The opponents' #2 is still upfield, and their recovering midfielders are closing the center.",
    objective: "Which first pass makes the most of the space before the defense resets?",
    players: [
      { id: "h6", side: "home", number: 6, x: 40, y: 52, role: "Midfielder who won the ball" },
      { id: "h11", side: "home", number: 11, x: 64, y: 20, role: "Wide forward on the run" },
      { id: "h9", side: "home", number: 9, x: 65, y: 47, role: "Central striker" },
      { id: "h4", side: "home", number: 4, x: 24, y: 65, role: "Supporting center back" },
      { id: "a2", side: "away", number: 2, x: 38, y: 23, role: "Fullback caught upfield" },
      { id: "a6", side: "away", number: 6, x: 53, y: 50, role: "Recovering central midfielder" },
      { id: "a8", side: "away", number: 8, x: 48, y: 71, role: "Recovering midfielder" },
      { id: "a4", side: "away", number: 4, x: 78, y: 48, role: "Deep center back" },
      { id: "a3", side: "away", number: 3, x: 70, y: 76, role: "Recovering fullback" }
    ],
    ball: "h6",
    options: [
      {
        id: "direct-central",
        label: "Play straight to #9",
        detail: "Try the shortest forward route through the center.",
        from: "h6", to: "h9", kind: "pass",
        feedback: "Their recovering #6 is in that passing lane, and the center back can step up to #9 if it gets through."
      },
      {
        id: "wide-space",
        label: "Release #11 out wide",
        detail: "Find the winger running into the top channel.",
        from: "h6", to: "h11", kind: "pass",
        feedback: "That diagonal finds #11 in the area the fullback left open and keeps the counter moving."
      },
      {
        id: "reset",
        label: "Recycle back to #4",
        detail: "Choose the short pass to keep possession.",
        from: "h6", to: "h4", kind: "pass",
        feedback: "This is a reasonable reset under heavier pressure. Here it gives the fullback time to recover and close the open channel."
      }
    ],
    answer: "wide-space",
    hint: "Look behind the opponent whose team had just been attacking up the top touchline.",
    lesson: {
      headline: "Attack before the defense resets",
      summary: "An attacking transition is the moment after winning the ball. Your diagonal pass turns this one into a counterattack by releasing #11 before the fullback can get between the winger and goal.",
      reads: [
        { title: "Scan for a player caught upfield", body: "Their #2 had pushed up to support the previous attack. When your team intercepted, the space behind #2 became available for a short time." },
        { title: "Play into the run", body: "#11 is already moving upfield in a clear channel. A well-weighted pass into their path lets them keep moving and forces the center back to react." },
        { title: "Support the break", body: "#9 can run through the middle as #11 moves forward. That gives #11 a central option and forces the center back to decide whether to step wide or stay inside." }
      ],
      takeaway: "On a turnover, look up early for a forward lane a defender has vacated and a teammate can reach.",
      source: {
        title: "FIFA Training Centre · Counter-attacking",
        url: "https://www.fifatrainingcentre.com/en/practice/elite-sessions/transition-to-attacking/counter-attacking.php"
      }
    }
  }
];
