(() => {
  const sources = {
    coach: ["Coaches’ Voice", "https://learning.coachesvoice.com/coach-watch-pep-guardiola-manchester-city-barcelona-bayern-munich/"],
    wembley: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/barcelona-3-manchester-united-1-2011-classic-matches/"],
    final: ["UEFA Performance Analysis", "https://www.uefa.com/uefachampionsleague/news/0282-183fa8a707c0-4056c043e3d1-1000--in-the-zone-city-s-winning-formula/"],
    cityBayern: ["UEFA Performance Analysis", "https://www.uefa.com/uefachampionsleague/news/0280-17c6b1ac9a53-0dc7fbd642da-1000--in-the-zone-man-city-3-0-bayern-performance-analysis/"],
    madrid23: ["UEFA Performance Analysis", "https://www.uefa.com/uefachampionsleague/news/0281-180d619da997-c0a9d363f3eb-1000--analysis-city-overwhelm-madrid/"],
    madrid24: ["UEFA Performance Analysis", "https://www.uefa.com/uefachampionsleague/news/028c-1ab88d1dbff7-a3a7970115ff-1000--insights-in-game-management/"],
    wydad: ["FIFA Training Centre", "https://www.fifatrainingcentre.com/en/game/tournaments/fcwc/2025/team-analyses/emerging-positioning-of-the-inverted-full-back.php"],
    juventus: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/022b-0e93b6141bf9-69b53a0d9037-1000--how-bayern-fought-back-against-juventus/"],
    schalke: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/024e-0e9973596c70-e46a7e6b0cf8-1000--schalke-2-3-manchester-city-champions-league-at-a-glance/"],
    corner: ["Manchester City", "https://www.mancity.com/news/mens/liverpool-manchester-city-match-report-202324-63845673"],
    neuer: ["UEFA Technical Observers", "https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/27/33/33/2273333_DOWNLOAD.pdf#page=14"],
    shortCorner: ["UEFA Technical Observers", "https://www.uefa.com/MultimediaFiles/Download/Publications/uefaorg/General/02/56/86/48/2568648_DOWNLOAD.pdf#page=28"],
    arsenal: ["Manchester City", "https://www.mancity.com/news/mens/manchester-city-v-arsenal-match-report-22-september-63862614"],
    bayern: ["UEFA Technical Observers", "https://www.uefa.com/uefachampionsleague/news/0231-0e94e1cc6fe3-a241227ed77b-1000--champions-league-technical-report-1-how-4-3-3-overtook-4-/"],
    report23: ["UEFA Technical Observers", "https://editorial.uefa.com/resources/0282-185d226d2e4a-000e3c8aa053-1000/ucl_technical_report_part_one_2022-23.pdf#page=6"],
    report19: ["UEFA Technical Observers", "https://www.uefa.com/MultimediaFiles/Download/Publications/uefaorg/General/02/61/96/22/2619622_DOWNLOAD.pdf#page=17"],
  };

  // Each row is ordered by shirt number. Scenarios change positions from these five base shapes.
  const shapes = {
    deep: [
      [[7,34],[25,57],[17,20],[17,47],[26,9],[32,33],[59,62],[44,22],[66,34],[44,44],[59,6]],
      [[94,34],[72,12],[75,27],[75,42],[72,57],[51,33],[40,53],[49,46],[27,33],[47,21],[39,14]]
    ],
    middle: [
      [[10,34],[40,58],[30,20],[31,46],[40,9],[48,33],[71,63],[59,22],[77,34],[60,45],[71,5]],
      [[95,34],[83,13],[86,27],[86,41],[83,55],[66,33],[62,51],[69,45],[45,35],[68,22],[62,14]]
    ],
    high: [
      [[12,34],[58,53],[49,20],[50,43],[58,14],[62,34],[83,64],[72,23],[85,34],[73,46],[83,5]],
      [[96,34],[89,12],[91,28],[91,40],[89,56],[76,34],[78,54],[81,44],[59,37],[81,23],[78,13]]
    ],
    press: [
      [[10,34],[43,57],[37,23],[38,45],[43,10],[55,34],[72,55],[65,24],[76,34],[65,44],[72,13]],
      [[94,34],[74,10],[81,22],[83,44],[74,58],[68,34],[50,58],[55,44],[39,34],[54,23],[50,10]]
    ],
    recover: [
      [[8,34],[46,56],[37,24],[39,44],[47,10],[55,34],[77,61],[66,21],[81,34],[68,46],[77,6]],
      [[95,34],[87,12],[88,26],[88,41],[87,56],[66,33],[57,53],[69,48],[46,35],[69,22],[57,13]]
    ]
  };

  function lineup(shape, changes) {
    const players = {};
    shapes[shape].forEach((team, side) => {
      team.forEach((point, index) => {
        players[(side === 0 ? "H" : "A") + (index + 1)] = point;
      });
    });
    return { ...players, ...changes };
  }

  function drill({ title, topic, phase, focus, question, secondQuestion, setup, build, finish, alternate, why, adjustment, trade, watch, reference, example }) {
    const [shape, ball, changes] = setup;
    const start = lineup(shape, changes);
    const steps = entries => entries.map(([holder, move]) => ({ move, ball: holder }));
    const freeze = Object.assign({}, start, ...build.map(([, move]) => move));
    const [receiver, opening] = finish[0];
    const answer = opening[receiver] ?? freeze[receiver];
    const [source, url] = sources[reference];
    return {
      title, topic, phase, side: "H", focus, question, secondQuestion, start, ball,
      build: steps(build), finish: steps(finish), alternate: steps(alternate),
      answer, why, adjustment, trade, watch, example, source, url
    };
  }

  const scenarios = [
    {
      title: "Stay out there", topic: "Width pins the fullback", phase: "Final third",
      focus: "Watch yellow #11 hold the touchline as red #2 decides how far inside to follow the ball.",
      question: "Where can yellow play beyond the midfield line?", secondQuestion: "The fullback steps inside. Where is the pass now?",
      setup: ["middle","H3",{ H8:[64,20], H11:[74,5], A2:[79,11], A10:[61,22], A3:[83,28] }],
      build: [["H6",{H3:[32,21],H6:[49,31],A9:[45,31],A10:[59,23]}],["H3",{A7:[60,49],A10:[57,24],H8:[65,19],H11:[75,5]}],["H3",{H3:[39,20],A10:[53,23],A2:[79,10],H8:[67,18]}]],
      finish: [["H8",{H8:[69,20],A10:[56,25],A3:[80,27]}],["H9",{H9:[79,33],H8:[72,20],A3:[77,24],A4:[84,41]}]],
      alternate: [["H3",{A2:[72,17],A10:[57,25],H11:[75,5]}],["H11",{H11:[79,6],A2:[76,14],A11:[66,12]}]],
      why: "Yellow #11 holds the fullback #2 near the touchline. That leaves #8 free on the defender’s inside shoulder after red #10 steps toward the ball.",
      adjustment: "Have the fullback step inside",
      trade: "Red #2 closes the pocket for #8. The cost is a pass outside to #11, who is already facing upfield.",
      watch: "When the ball is recycled, keep an eye on the winger nearest the ball. Width has done its job if a teammate can receive inside even though the winger never touches it.",
      reference: "report23",
      example: "UEFA’s 2022/23 technical report highlighted City’s full width and the way Kevin De Bruyne and İlkay Gündoğan occupied the half-spaces."
    },
    {
      title: "The empty shirt", topic: "False nine and a run beyond", phase: "Final third",
      focus: "Watch red #3 as yellow #9 moves toward the ball, and keep yellow #7 in view.",
      question: "Where can yellow receive as the center back holds his line?", secondQuestion: "The center back follows the striker. Where does yellow go next?",
      setup: ["middle","H4",{H9:[77,31],H7:[72,54],A3:[83,28],A4:[83,41],A8:[63,43],A6:[64,32],A10:[68,18]}],
      build: [["H6",{H6:[47,34],H9:[73,32],A9:[43,35],A6:[64,29]}],["H10",{H10:[60,47],H9:[69,33],A8:[63,45],A3:[82,27]}],["H10",{H9:[67,33],H7:[75,49],A4:[83,42],A8:[64,49]}]],
      finish: [["H9",{H9:[69,34],A6:[63,30],A3:[80,27]}],["H8",{H8:[71,23],H9:[72,34],A6:[65,29],A3:[78,26]}]],
      alternate: [["H10",{A3:[73,32],A4:[82,47],H7:[77,46]}],["H7",{H7:[86,36],A4:[85,48],A3:[77,30]}]],
      why: "Yellow #9 drops into midfield while red #3 holds the defensive line. Yellow #10 can find #9 in front of the center backs, where he can turn.",
      adjustment: "Follow the dropping striker",
      trade: "Red #3 steps up to remove the turn. Yellow #7 holds his run until the pass, then attacks the central gap #3 has left behind.",
      watch: "As the striker comes short, look upfield for the winger taking off and the center back choosing whether to follow. A striker merely receiving to feet will not produce that same paired movement.",
      reference: "wembley",
      example: "In the 2011 Champions League final, Lionel Messi dropped into midfield while Barcelona teammates made forward runs into the spaces his movement opened."
    },
    {
      title: "Leave the lane", topic: "Inverting the fullback", phase: "Build-up",
      focus: "Follow yellow #5 and #11 when possession moves between the center backs.",
      question: "Where can yellow reach a spare player inside the first press?", secondQuestion: "The pressing winger follows the fullback. Where does yellow play?",
      setup: ["deep","H4",{H5:[24,11],H11:[46,5],H8:[49,19],A11:[34,13],A10:[42,21],A2:[65,13]}],
      build: [["H3",{H3:[19,19],H5:[27,15],A9:[24,26],A11:[33,12]}],["H4",{H5:[32,21],H6:[35,34],H11:[47,5],A11:[34,14],A9:[25,33]}],["H3",{H3:[21,20],H5:[37,24],A9:[27,26],A10:[44,25],A11:[36,13]}]],
      finish: [["H5",{H5:[39,25],A10:[43,29],H8:[48,21]}],["H8",{H8:[53,18],H5:[43,25],A2:[64,15]}]],
      alternate: [["H3",{A11:[35,22],A10:[44,25],H11:[48,5],H5:[39,26]}],["H11",{H11:[52,6],A2:[61,11],A11:[40,17]}]],
      why: "Yellow #5 leaves the flank to join #6 inside, and #11 keeps the outside lane occupied. Red #11 holds his original width, giving #3 a pass to the inverted fullback.",
      adjustment: "Track the fullback into midfield",
      trade: "Red #11 moves inside to block access to #5. The movement frees the outside route to yellow #11, whose width preserved that pass.",
      watch: "Watch the fullback when a center back has time. If the winger stays wide while the fullback repeatedly becomes a central passing option, you are seeing planned inversion.",
      reference: "coach",
      example: "At Bayern, Guardiola used Philipp Lahm in central positions from fullback while Franck Ribéry and Arjen Robben could stay available outside."
    },
    {
      title: "Around the corner", topic: "Third-player layoff", phase: "Build-up",
      focus: "Watch yellow #8 change angle as red #6 closes the pass into yellow #10.",
      question: "Where can yellow redirect the ball to someone facing forward?", secondQuestion: "Red screen the layoff. Where is the release after recycling?",
      setup: ["middle","H3",{H3:[36,21],H8:[54,24],H10:[61,36],A9:[43,33],A6:[68,34],A10:[61,19],H11:[68,6]}],
      build: [["H6",{H6:[46,32],H8:[52,29],A9:[43,36],A6:[65,34]}],["H3",{H3:[39,21],H10:[57,36],H8:[53,26],A6:[62,36],A10:[61,19]}],["H10",{H10:[56,36],H8:[51,24],A6:[60,35],A9:[44,37]}]],
      finish: [["H8",{H8:[52,25],H10:[57,36],A6:[61,36]}],["H11",{H11:[72,7],H8:[57,23],A10:[60,21],A2:[79,12]}]],
      alternate: [["H3",{A10:[53,29],A6:[59,36],H5:[44,8],H3:[42,19]}],["H5",{H5:[48,7],A11:[59,14],H11:[70,6]}]],
      why: "Yellow #10 draws red #6 toward his back and lays the ball into #8’s forward view. The short diagonal lets #8 play the next pass before red #6 can turn around.",
      adjustment: "Step into the return lane",
      trade: "Red #10 jumps toward the layoff to #8. Yellow recycle through #3 and find #5 in the outside lane red #10 has moved away from.",
      watch: "Follow the player arriving to receive a layoff rather than the player closest to the ball. The useful cue is the third player facing forward before the first receiver makes contact.",
      reference: "wembley",
      example: "Against Manchester United in 2011, Barcelona used forward passes to draw a midfielder out and third-player runs to attack the space that opened."
    },
    {
      title: "The far shoulder", topic: "Overload to isolate", phase: "Final third",
      focus: "Keep yellow #7 and his nearest defender in view while the ball stays on the opposite side.",
      question: "Where can yellow create a one-on-one with the next pass?", secondQuestion: "The far-side winger stays wide. Where does that leave space?",
      setup: ["high","H11",{H11:[77,9],H7:[81,63],H8:[70,22],H5:[65,12],H6:[60,29],H10:[73,39],A7:[76,48],A5:[87,53]}],
      build: [["H8",{H8:[72,19],A10:[77,20],A11:[72,13],A7:[74,46],H5:[64,11]}],["H5",{H5:[66,11],A6:[72,26],A7:[72,43],A5:[86,49]}],["H6",{H6:[64,30],A5:[85,47],A7:[73,42],H7:[83,63]}]],
      finish: [["H7",{H7:[84,62],A5:[86,53],A7:[75,48]}],["H7",{H7:[88,57],A5:[89,51],H10:[79,39]}]],
      alternate: [["H6",{A7:[76,55],A5:[87,56],A6:[73,27],H10:[73,42]}],["H10",{H10:[78,43],A8:[83,45],A7:[78,53]}]],
      why: "The short passes cluster red around #5 and #8. Yellow #7 keeps his width beyond the shifting winger and receives the switch with only the far fullback close enough to engage.",
      adjustment: "Leave the far winger outside",
      trade: "Red #7 stays wide enough to double up as the switch travels. That leaves #10 room to receive inside him before red can rebuild the midfield line.",
      watch: "On repeated short passes to one side, see whether the weak-side winger stays outside the last defender. A long switch matters because of the duel it creates when the ball arrives.",
      reference: "coach",
      example: "Guardiola used central overloads at Bayern to help create isolated wide duels for Ribéry and Robben."
    },
    {
      title: "Wait at the edge", topic: "Delayed arrival for a cutback", phase: "Final third",
      focus: "Track yellow #10 behind the first wave as yellow #7 approaches the byline.",
      question: "Where does the backward pass find a player with time to shoot?", secondQuestion: "Red’s pivot tracks the late run. Where can the ball go instead?",
      setup: ["high","H4",{H7:[82,60],H10:[73,47],H8:[76,23],H9:[87,36],A4:[90,42],A5:[88,55],A6:[76,35],A10:[78,17]}],
      build: [["H10",{H10:[76,50],H7:[86,60],A8:[79,47],A5:[90,54]}],["H7",{H7:[91,61],H9:[89,40],A4:[91,44],H10:[77,44],A8:[82,46]}],["H7",{H7:[96,58],H10:[81,40],A4:[94,45],A5:[93,55],A6:[84,32],H8:[82,26]}]],
      finish: [["H10",{H10:[84,39],A6:[86,33],A8:[85,45]}],["H10",{H10:[87,38],A4:[93,41],A1:[96,37]}]],
      alternate: [["H7",{A6:[84,41],H10:[80,40],H8:[86,24],A3:[93,28]}],["H8",{H8:[93,22],A2:[88,16],A3:[94,27],A1:[96,31]}]],
      why: "Yellow #9 takes two defenders toward their own goal as #7 reaches the byline. Yellow #10 arrives behind them facing goal, giving #7 a backward pass and #10 room to strike.",
      adjustment: "Keep the pivot with the late runner",
      trade: "Red #6 backs out of the crowd to keep #10 covered. Yellow #7 can lift the delivery across the box to #8, who arrives on the far side.",
      watch: "When the camera follows the winger to the byline, glance back toward the penalty mark. The late runner often moves after the striker commits the defenders.",
      reference: "final",
      example: "In the 2023 Champions League final, Bernardo Silva’s delivery from the right led to Rodri arriving to finish from behind the first wave."
    },
    {
      title: "A pass backward", topic: "Backpass as a high-press trigger", phase: "Out of possession",
      focus: "Watch yellow #9 approach on an arc as #10 closes the red pivot’s lane.",
      question: "Where will yellow win the ball after the backward pass?", secondQuestion: "The keeper looks beyond the press. Where can red land the pass?",
      setup: ["press","A6",{ H9:[77,33],H10:[70,40],H11:[75,15],A3:[85,22],A6:[70,32],A1:[95,34],A9:[37,34] }],
      build: [["A3",{A3:[86,22],H11:[80,17],H10:[72,39],H9:[81,31]}],["A1",{A1:[94,34],H9:[85,32],A6:[73,31],H10:[77,36]}],["A1",{H9:[88,30],H10:[79,33],H11:[84,19],A4:[85,43]}]],
      finish: [["H9",{H9:[91,33],A1:[95,36],H7:[79,48]}],["H7",{H7:[85,46],A4:[87,43],H9:[92,33]}]],
      alternate: [["A1",{A1:[95,38],H9:[90,32],A9:[39,32],H3:[41,23],A8:[51,44]}],["A9",{A9:[34,30],H3:[39,27],H4:[40,44],A8:[47,42]}]],
      why: "Yellow #9 jumps on the backpass and curves toward the goalkeeper’s short outlet. Yellow #10 screens the pivot, leaving #9 close enough to take the hesitant next touch.",
      adjustment: "Prepare to clear with the first touch",
      trade: "The red keeper steps across the ball to play early rather than wait for #9. Red can clear toward #9 over the press, though yellow still have two defenders close to the landing area.",
      watch: "A backpass alone does not make a press. Look for the moment the nearest forward accelerates and teammates take away different exits at the same time.",
      reference: "madrid23",
      example: "In City’s 4–0 win over Real Madrid in 2023, UEFA highlighted their willingness to leave three defenders against three to commit more players high."
    },
    {
      title: "Before they reset", topic: "Quick short corner to change the delivery", phase: "Set pieces",
      focus: "Watch the two yellow players near the ball and the first red marker turning out of the box.",
      question: "Where will yellow receive to deliver from a new angle?", secondQuestion: "Red send both markers toward the corner. Where is the release?",
      setup: ["high","H11",{H11:[98,3],H7:[88,9],H8:[80,19],H6:[68,31],H9:[92,32],H10:[87,44],A2:[92,13],A11:[87,20],A3:[94,26],A4:[94,40],A5:[92,53]}],
      build: [["H11",{H7:[89,10],H8:[82,17],A2:[92,14],H9:[93,33]}],["H11",{H7:[90,8],A11:[87,17],H8:[84,20],A3:[95,27]}],["H11",{H7:[91,9],A2:[92,15],A11:[87,18],H9:[92,30]}]],
      finish: [["H7",{H7:[93,7],A2:[93,12],H8:[84,18]}],["H9",{H9:[95,29],A3:[94,25],H7:[94,9],A2:[95,13]}]],
      alternate: [["H7",{A2:[94,8],A11:[90,14],H7:[90,8],H8:[83,20],H10:[87,43]}],["H8",{H8:[85,26],A6:[80,36],A11:[88,16],H9:[91,31]}]],
      why: "Yellow #7 is close enough to take the corner short before the box resets. The short pass turns red #2 toward the touchline and opens a new delivery angle for #7.",
      adjustment: "Send a second defender to the corner",
      trade: "Red #11 joins #2 to pin yellow against the line. Yellow #8 stays available outside that pressure and can receive the return pass facing the box.",
      watch: "Before a corner look at how many defenders leave the box. If one goes, a second attacker can change the delivery angle. If two go, look for a third receiver left free.",
      reference: "corner",
      example: "A quick routine against Liverpool in 2024 left John Stones free to score at the near post, an example of City targeting a specific opening at a restart."
    },
    {
      title: "Before they turn", topic: "Counterpress the receiver’s first touch", phase: "Transition",
      focus: "Watch yellow #8 and #10 stay within reach of the red player receiving the loose ball.",
      question: "Where can yellow recover possession before the red player can face upfield?", secondQuestion: "Red use a first-touch outlet. Where will the ball escape?",
      setup: ["recover","H8",{ H8:[65,22],H10:[70,30],H6:[59,33],A10:[70,23],A6:[65,34],A9:[46,35],A11:[54,12] }],
      build: [["H10",{H10:[72,31],H8:[67,23],A10:[70,26],A6:[67,35]}],["A10",{A10:[70,22],H8:[66,24],H10:[72,29],A11:[53,13]}],["A10",{H8:[67,21],H10:[70,28],H6:[62,31],A9:[48,34]}]],
      finish: [["H8",{H8:[70,21],A10:[72,25],H10:[70,29]}],["H6",{H6:[64,30],A6:[68,35],H8:[71,20]}]],
      alternate: [["A10",{A10:[71,19],H10:[69,27],A11:[55,13],H8:[68,23]}],["A11",{A11:[49,12],H5:[54,9],A10:[70,19],A9:[43,34]}]],
      why: "Yellow #8 presses the loose touch while #10 takes the central exit and #6 protects the space behind. Red #10 has to control before turning, giving #8 time to win it.",
      adjustment: "Release the ball first time",
      trade: "Red #10 opens up before the ball arrives and releases #11 without a turn. That escapes the immediate pressure but sends the next attack toward the touchline, where #5 can recover.",
      watch: "Look for the second and third yellow shirts at the moment of the loss. An organized counterpress covers passes as well as chasing the player closest to the ball.",
      reference: "wembley",
      example: "Barcelona’s counterpress helped create David Villa’s goal in the 2011 final after Sergio Busquets recovered possession near United’s goal."
    },
    {
      title: "Behind the attack", topic: "The spare defender in rest defense", phase: "Transition",
      focus: "Watch yellow #3 stay deeper than #2 and #6 as the attack moves to the flank.",
      question: "Where can yellow meet the first counter pass?", secondQuestion: "Red turn away from the open channel. Where does the outlet go?",
      setup: ["recover","H10",{H2:[59,54],H4:[48,42],H3:[43,25],H6:[58,30],A9:[49,33],A11:[58,10],A7:[58,60],A8:[68,43]}],
      build: [["H7",{H7:[82,60],H10:[73,49],A8:[70,42],H6:[60,33]}],["A8",{A8:[72,44],H2:[61,53],H6:[62,31],A11:[54,12]}],["A8",{A8:[69,43],A11:[52,13],H3:[45,23],A9:[47,33],H4:[48,42]}]],
      finish: [["H3",{H3:[49,15],A11:[50,11],H4:[45,43],A9:[44,33]}],["H6",{H6:[60,29],H3:[49,17],A8:[64,40]}]],
      alternate: [["A8",{A8:[68,48],H3:[49,16],A9:[47,34],H4:[48,44]}],["A9",{A9:[51,36],A8:[66,49],H4:[47,42],H6:[59,31]}]],
      why: "Yellow #3 stays goal-side of the far winger while #2 and #6 support the attack. The stagger means #3 can meet the diagonal counter pass before it reaches red #11.",
      adjustment: "Use the striker’s feet",
      trade: "Red #8 declines the long diagonal once yellow #3 drops. The ball can reach #9 centrally, but he has to receive with #4 behind him and #6 recovering in front.",
      watch: "Before a cross or final pass, count how many defenders remain behind the ball and how deep their far-side player is. That position is easiest to see before the turnover.",
      reference: "report23",
      example: "UEFA’s report on City’s 2022/23 European campaign noted how strong one-on-one center backs supported their 3-2-5 attacking shape."
    },
    {
      title: "A defender steps", topic: "Center back joins the pivot", phase: "Build-up",
      focus: "Watch yellow #4 leave the back line and see how many red players are available to follow.",
      question: "Where does yellow gain an extra receiver behind the pressing line?", secondQuestion: "The red midfielder follows the defender. Where is the next pocket?",
      setup: ["deep","H1",{ H2:[25,52],H4:[20,41],H6:[36,27],H10:[50,43],A6:[48,34],A9:[29,28],A10:[34,37] }],
      build: [["H3",{H3:[19,20],H4:[25,40],A9:[26,24],A10:[31,39]}],["H2",{H2:[28,52],H4:[32,40],H6:[36,27],A9:[28,27],A10:[33,44],A6:[47,34]}],["H2",{H2:[30,53],H4:[38,39],A10:[35,47],A6:[49,33],H10:[52,44]}]],
      finish: [["H4",{H4:[41,38],A6:[46,34],A10:[35,45]}],["H8",{H8:[51,23],H4:[43,37],A6:[45,33],A10:[38,43]}]],
      alternate: [["H2",{A6:[43,41],H4:[39,37],A10:[36,48],H10:[53,44]}],["H10",{H10:[57,44],A8:[49,48],A4:[69,43]}]],
      why: "Yellow #4 steps in beside #6 while #2 stays behind the ball. Red #10 goes toward the ball carrier and can no longer reach #4 before the pass.",
      adjustment: "Send a midfielder with the stepping defender",
      trade: "Red #6 drops onto yellow #4’s receiving angle. Yellow #10 can come into the pocket beyond that midfielder for a more direct pass.",
      watch: "Look for a center back stepping out as a teammate balances the back line. A defender simply carrying forward does not repeatedly leave a recognizable second pivot behind the attack.",
      reference: "cityBayern",
      example: "Against Bayern in 2023, City used John Stones as a midfielder in possession, sometimes higher than Rodri as Rodri dropped to help build."
    },
    {
      title: "Two doors", topic: "Both fullbacks invert to overload midfield", phase: "Build-up",
      focus: "Track both yellow fullbacks rather than only the one closest to the ball.",
      question: "Where does the moving press leave a spare interior player?", secondQuestion: "The far midfielder holds the inside lane. Where is yellow’s spare player now?",
      setup: ["deep","H4",{H2:[26,56],H5:[27,11],H6:[35,34],H8:[51,21],H10:[51,43],H7:[56,62],H11:[57,6],A8:[44,44],A10:[43,23],A11:[40,15]}],
      build: [["H3",{H3:[19,20],H2:[30,50],H5:[32,18],A9:[25,27],A11:[36,18]}],["H6",{H2:[36,46],H5:[39,22],A10:[41,26],A8:[43,39],A11:[38,16]}],["H5",{H5:[41,21],H2:[41,45],A10:[45,25],A8:[43,36],H6:[35,33]}]],
      finish: [["H2",{H2:[44,46],A8:[45,38],H7:[58,63]}],["H7",{H7:[62,60],H2:[48,47],A5:[69,56],A7:[49,53]}]],
      alternate: [["H5",{A8:[44,43],A10:[44,25],H2:[40,46],H11:[58,5],A11:[40,17]}],["H11",{H11:[62,6],A2:[68,12],H8:[49,24]}]],
      why: "Yellow #5 attracts the near midfielder when he receives inside. With red #8 also pulled toward the ball, yellow #2 is available on the other side of #6.",
      adjustment: "Hold the far interior lane",
      trade: "Red #8 keeps yellow #2 in range and removes the central switch. Yellow #11 stays on the line while red narrow, so #5 can now pass outside.",
      watch: "Check whether both fullbacks narrow around the same holding midfielder while both wingers stay wide. That changes the opponent’s midfield assignments even when the ball stays on one side.",
      reference: "wydad",
      example: "At the 2025 Club World Cup, both City fullbacks moved inside to give Wydad’s midfield more players to track and open passing lanes."
    },
    {
      title: "A longer look", topic: "Goalkeeper bypassing two pressing lines", phase: "Build-up",
      focus: "Watch red #6 step up and yellow #9 check toward the ball before the goalkeeper looks long.",
      question: "Where can yellow receive over both pressing lines without running behind the defense?", secondQuestion: "The center backs squeeze the striker. Where does that movement leave an outlet?",
      setup: ["deep","H3",{H9:[62,32],H8:[50,23],H10:[46,44],H11:[58,6],A3:[70,26],A4:[70,42],A6:[45,34],A8:[48,40],A9:[25,30],A10:[37,24]}],
      build: [["H1",{H1:[8,31],A9:[22,29],H9:[58,32],A6:[42,33]}],["H4",{H4:[21,47],A7:[32,49],A9:[20,35],A8:[44,40],H9:[57,33]}],["H1",{H1:[10,35],A9:[19,36],A6:[39,33],A10:[34,24],A3:[68,26],A4:[69,42],H9:[55,33]}]],
      finish: [["H9",{H9:[56,34],A6:[43,34],A3:[64,27],A4:[64,43]}],["H10",{H10:[56,46],H9:[57,34],A8:[49,47],A4:[65,39]}]],
      alternate: [["H1",{A3:[60,26],A4:[63,38],A2:[68,17],A11:[47,14],H11:[60,7],H9:[55,32]}],["H11",{H11:[66,7],A2:[68,14],A11:[55,13],H8:[53,22]}]],
      why: "The red midfield steps toward yellow’s short outlets and leaves space in front of its center backs. Yellow #9 checks into that gap and can set a runner instead of contesting a pass with his back on the last line.",
      adjustment: "Squeeze the central target",
      trade: "Red #3 and #4 come forward to make the reception harder for #9. Their fullback moves inside to cover the gap, leaving #11 available in the wide channel.",
      watch: "Read the two spaces a goalkeeper can target separately. A ball into the striker’s feet is different from a long pass beyond the back line.",
      reference: "coach",
      example: "Coaches’ Voice identified Guardiola’s accurate long-passing goalkeepers as the secondary threat that made opponents think twice about advancing their press."
    },
    {
      title: "Between the markers", topic: "Underlap after a wide draw", phase: "Final third",
      focus: "Track yellow #8 running inside the winger as red #2 decides who to take.",
      question: "Where can yellow reach the byline inside the fullback?", secondQuestion: "The fullback passes the runner on. Where does yellow send the next ball?",
      setup: ["high","H6",{H11:[78,6],H8:[73,23],H9:[86,33],A2:[87,12],A3:[89,27],A10:[78,26]}],
      build: [["H5",{H5:[65,13],H11:[79,6],A11:[74,15],A2:[85,12]}],["H11",{H11:[82,7],H8:[77,21],A2:[86,10],A3:[90,27]}],["H11",{H11:[85,9],H8:[81,19],A2:[89,10],A3:[91,29],H9:[87,34]}]],
      finish: [["H8",{H8:[92,19],A2:[91,11],A3:[94,25],H9:[89,35]}],["H9",{H9:[90,33],H8:[94,20],A4:[93,42]}]],
      alternate: [["H11",{A2:[88,14],A3:[86,21],A10:[82,26],H10:[76,45]}],["H10",{H10:[81,46],H6:[67,32],A8:[82,42],A6:[77,33]}]],
      why: "The wide player #11 keeps red #2 looking outside. Yellow #8 runs between that fullback and red #3, who is occupied by #9, to receive toward the byline.",
      adjustment: "Pass the runner to the center back",
      trade: "Red #3 leaves his central position to cover the underlap while red #2 stays out. Yellow can send the cutback earlier toward #10, away from the extra traffic near the winger.",
      watch: "Look for the runner crossing inside the winger’s lane after the fullback stops his feet. If the runner goes outside the winger, you are watching an overlap instead.",
      reference: "madrid23",
      example: "Against Madrid in 2023, City’s first goal came after Bernardo Silva moved behind defenders drawn out by patient possession and Kevin De Bruyne found him."
    },
    {
      title: "Watch the back post", topic: "Far-side arrival against a narrow block", phase: "Final third",
      focus: "Watch yellow #7 drift behind red #5 as the opposite winger prepares to deliver.",
      question: "Where can an early cross reach a runner the back line cannot see?", secondQuestion: "The far defender checks his shoulder. Where is the early delivery now?",
      setup: ["high","H5",{H11:[77,6],H7:[78,58],H9:[85,33],H8:[76,23],A5:[87,49],A4:[89,40],A2:[87,14],A8:[81,49]}],
      build: [["H8",{H8:[76,24],H11:[81,6],A10:[79,27],H7:[81,56]}],["H11",{H11:[84,8],A2:[87,12],A5:[88,46],H7:[84,56]}],["H11",{H11:[86,9],H9:[88,33],H7:[87,55],A4:[91,37],A5:[91,47]}]],
      finish: [["H7",{H7:[93,49],A5:[95,46],H9:[90,34]}],["H10",{H10:[84,40],H7:[94,51],A4:[94,39]}]],
      alternate: [["H11",{A5:[91,54],A4:[91,42],H8:[83,21],A2:[91,13]}],["H8",{H8:[92,22],A3:[94,28],A2:[93,13],H9:[87,35]}]],
      why: "Yellow #9 makes the center backs hold the middle while #7 advances on red #5’s blind side. The early cross reaches #7 before the fullback can turn and pick him up.",
      adjustment: "Have the far fullback keep the runner in view",
      trade: "Red #5 drops wider and takes away the far-side space. Red #4 slides to help, leaving a shorter delivery for yellow #8’s near-post run.",
      watch: "Watch the far-side wide player before the cross leaves the foot. A late, diagonal arrival behind the fullback is much harder to see than a winger already standing at the post.",
      reference: "juventus",
      example: "Guardiola asked Bayern to use the wings while chasing Juventus in 2016, and headers from crosses brought them back into the tie."
    },
    {
      title: "Out through here", topic: "Steering build-up into a wide trap", phase: "Out of possession",
      focus: "Watch yellow #9 screen red #6 while yellow #7 closes from the inside.",
      question: "Where can yellow take the ball as the red fullback looks up?", secondQuestion: "Red use the keeper as the spare player. Where will their next pass go?",
      setup: ["press","A4",{A5:[78,59],A4:[84,46],H7:[69,51],H2:[58,56],H9:[75,36],A7:[56,58],A6:[70,34]}],
      build: [["A1",{H9:[80,38],H7:[72,48],A4:[85,46],A5:[80,58]}],["A4",{H9:[82,38],H7:[74,50],H2:[61,57],A5:[82,59],A7:[61,63]}],["A5",{H7:[78,53],H9:[82,37],H10:[71,39],A5:[82,59],H2:[65,57]}]],
      finish: [["H7",{H7:[81,56],A5:[84,60],H2:[68,58],A4:[85,46]}],["H10",{H10:[79,44],H7:[81,56],A6:[73,34]}]],
      alternate: [["A1",{A1:[94,37],H7:[81,56],H9:[87,36],A2:[78,9],H11:[73,14]}],["A2",{A2:[76,8],H11:[72,12],A3:[83,21]}]],
      why: "Yellow #9 takes away the pass into the pivot while #7 approaches the fullback from inside. Yellow #2 stays close to the winger down the line, leaving the ball carrier boxed in.",
      adjustment: "Switch via the goalkeeper before the trap closes",
      trade: "Red #5 returns the ball promptly while yellow is moving toward him. That frees the far fullback #2, though the longer switch gives yellow time to shuffle over.",
      watch: "A wide trap is visible before the tackle. Check whether the presser runs from inside out and a second yellow shirt is already in position to take the line pass.",
      reference: "cityBayern",
      example: "In City’s 3–0 win over Bayern in 2023, UEFA broke down how their adjusted press restricted Upamecano’s passing routes before Grealish forced a turnover."
    },
    {
      title: "The safety net", topic: "Rest defense with a sweeping keeper", phase: "Transition",
      focus: "Track yellow #1 and #3 while the midfield and fullbacks move forward.",
      question: "Where can yellow intercept a straight long ball over the first recovery line?", secondQuestion: "Red send the runner outside the center back. Where does that change the landing?",
      setup: ["recover","H8",{H1:[21,33],H3:[38,23],H4:[41,45],H2:[57,55],H5:[54,9],A9:[43,31],A11:[52,12],A7:[57,60],A8:[73,43],A6:[64,34]}],
      build: [["H10",{H10:[72,48],H2:[61,54],H6:[58,33],A6:[66,35]}],["A6",{A6:[68,33],H1:[24,33],H3:[40,24],A9:[41,34],A11:[49,14]}],["A6",{H1:[27,32],H3:[41,25],H4:[43,44],A9:[39,34],A11:[45,13]}]],
      finish: [["H1",{H1:[33,33],A9:[37,34],H3:[36,25],A6:[64,32]}],["H4",{H4:[40,47],H1:[31,34],H2:[54,55]}]],
      alternate: [["A6",{A11:[40,10],A9:[40,31],H1:[28,32],H3:[38,22]}],["A11",{A11:[32,10],H3:[33,18],H5:[44,11],H1:[30,28]}]],
      why: "Yellow #1 starts high enough to sweep behind #3 and #4 before red #9 can reach the straight pass. The center backs can stay close to the attacking team because of that extra cover.",
      adjustment: "Clip the pass into the outside channel",
      trade: "Red send #11 wider to keep his run beyond the goalkeeper’s best angle. That can beat the first recovery line but takes the next attack away from goal while #3 runs across.",
      watch: "When the ball is at one end, the wide camera sometimes shows the goalkeeper near the edge of the defensive third. Check whether his depth changes when a passer has time to hit a long ball.",
      reference: "neuer",
      example: "UEFA’s 2014/15 technical review identified Manuel Neuer’s range outside the area as a reason Guardiola’s Bayern could hold a high defensive line against Barcelona."
    },
    {
      title: "The center back jumps", topic: "Play behind a jumping outside center back", phase: "Final third",
      focus: "Watch red #5 leave the back five as yellow #10 offers in the inside channel.",
      question: "Where can yellow receive beyond the defender who steps forward?", secondQuestion: "The center back decides to hold. Where can yellow receive and turn?",
      setup: ["middle","H4",{H4:[47,42],H6:[54,32],H7:[70,61],H10:[65,45],A5:[81,50],A7:[69,54],A4:[84,37],A6:[59,35],A8:[68,44]}],
      build: [["H6",{H6:[54,34],A6:[59,34],H10:[66,47],A5:[79,49]}],["H4",{H4:[51,43],A8:[64,42],A5:[76,46],H7:[73,59]}],["H4",{H4:[55,43],H10:[66,45],A5:[72,47],A7:[68,55],H7:[75,57]}]],
      finish: [["H7",{H7:[84,52],A5:[75,46],A4:[82,38],A7:[74,55]}],["H9",{H9:[86,35],H7:[86,50],A4:[85,40]}]],
      alternate: [["H4",{A5:[79,49],A8:[63,39],A6:[60,32],H10:[68,44]}],["H10",{H10:[68,41],A5:[77,46],A8:[64,40]}]],
      why: "Red #5 rushes out of the back five to mark #10. Yellow #7 is already on his outside shoulder and enters the vacated lane as #4 plays beyond the jump.",
      adjustment: "Keep the outside center back in line",
      trade: "Red #5 stays deeper to see #7’s run. Yellow #10 receives between the lines with room to turn while the midfielders remain occupied.",
      watch: "When the opposition play five at the back, track the outside center back rather than the wingback. If the center back keeps leaving his line to meet a midfielder, the lane behind him becomes the next question.",
      reference: "final",
      example: "Inter’s Matteo Darmian and Alessandro Bastoni jumped out to close City’s inside pockets in the 2023 Champions League final."
    },
    {
      title: "One striker moves", topic: "Pulling apart a 4-4-2 press", phase: "Build-up",
      focus: "Watch the two red strikers as yellow #3 carries and the two high midfielders pin the red midfielders.",
      question: "Where can yellow receive through the gap between the strikers?", secondQuestion: "Both strikers hold the screening line. Where can yellow carry into space?",
      setup: ["deep","H4",{H3:[23,19],H4:[21,48],H2:[30,56],H5:[24,8],H6:[38,32],H8:[53,23],H10:[51,44],A9:[35,24],A10:[36,41],A6:[49,28],A8:[49,42],A11:[46,13]}],
      build: [["H2",{H2:[32,55],A10:[36,46],A9:[34,25],H10:[53,45]}],["H3",{H3:[24,21],A9:[32,24],A10:[35,43],H8:[54,23]}],["H3",{H3:[29,21],A9:[30,26],A10:[37,44],H6:[41,33],A6:[50,27]}]],
      finish: [["H6",{H6:[43,33],A9:[32,28],A10:[38,41],H10:[55,44]}],["H10",{H10:[56,42],H6:[47,34],A8:[51,43]}]],
      alternate: [["H3",{A9:[39,25],A10:[39,38],H3:[31,19],H5:[32,8]}],["H5",{H5:[41,8],A11:[46,14],A9:[42,22]}]],
      why: "Yellow #3’s carry makes red #9 leave the screening line. The two advanced yellow midfielders hold their markers, so #6 can receive before a midfielder comes forward.",
      adjustment: "Keep the strikers level and screening",
      trade: "Red keep a compact front two between the ball and #6. That gives yellow #5 a deeper outside lane to move into without immediate pressure.",
      watch: "Against a front two, follow the striker who leaves the pivot to press a defender. Then check whether the deeper red midfielder can jump or is being pinned by a player behind him.",
      reference: "madrid24",
      example: "Against Madrid in 2024, City drew a striker toward their back three to release either Rodri or Manuel Akanji beyond the first pressure."
    },
    {
      title: "The pass that follows", topic: "Protect the second ball behind a high press", phase: "Out of possession",
      focus: "Watch yellow #6 leave the immediate press and anticipate where a defender’s header will land.",
      question: "Where can yellow contest the long kick and head it toward their supporting midfield?", secondQuestion: "The striker peels outside the center back. Where will red direct the long pass?",
      setup: ["press","A3",{H3:[45,25],H4:[43,43],H6:[54,34],H2:[47,55],A9:[44,29],A8:[57,42],A3:[85,22],A11:[55,11]}],
      build: [["A1",{A1:[93,33],H9:[81,32],H11:[77,17],A9:[45,28]}],["A3",{H11:[80,18],A3:[86,23],H6:[53,29],A8:[55,41]}],["A1",{H9:[87,33],A9:[46,28],H3:[43,26],H6:[50,33]}]],
      finish: [["H3",{H3:[46,25],A9:[44,28],H6:[49,35],A8:[50,42]}],["H6",{H6:[48,34],H3:[45,24],A8:[52,41]}]],
      alternate: [["A1",{A9:[46,33],A11:[50,10],H3:[44,27],H5:[46,13]}],["A11",{A11:[39,10],H5:[42,14],H3:[40,25]}]],
      why: "The high press forces a long kick and yellow #3 is positioned to beat red #9 to it. Yellow #6 is already stepping toward the expected second ball rather than joining the same aerial challenge.",
      adjustment: "Target a runner outside the aerial duel",
      trade: "Red #11 starts wider than the center back’s cover and gives the keeper a different target. The pass can avoid #3’s aerial advantage, but yellow #5 can press from the inside.",
      watch: "When the keeper goes long, keep the camera’s central players in mind. The press is only complete if a separate yellow shirt anticipates the second ball beyond the first duel.",
      reference: "madrid23",
      example: "UEFA’s analysis of City’s 4–0 win over Madrid highlighted the high press and the courage needed to defend the direct threat with three defenders."
    },
    {
      title: "Outside the screen", topic: "Keep fullback width against a narrow three", phase: "Build-up",
      focus: "Watch yellow #2 stay outside the midfield three as yellow #10 drops into their sight line.",
      question: "Where can yellow play outside the compact press and still face forward?", secondQuestion: "Their far midfielder tracks the fullback. Where can yellow play through?",
      setup: ["middle","H3",{H2:[43,62],H4:[35,45],H10:[54,45],H7:[68,61],A7:[58,53],A8:[61,42],A6:[64,32],A9:[45,30],A11:[59,16]}],
      build: [["H6",{H6:[46,36],H10:[54,43],A8:[59,43],A7:[58,51]}],["H3",{H3:[34,21],H10:[53,42],A6:[60,34],A7:[56,50]}],["H4",{H4:[41,43],H2:[49,62],A7:[57,49],A8:[60,41]}]],
      finish: [["H2",{H2:[54,62],A7:[61,53],H7:[72,61]}],["H7",{H7:[72,62],H2:[60,60],A5:[80,54],A7:[65,54]}]],
      alternate: [["H4",{A7:[52,57],A8:[59,45],H2:[50,63],H10:[56,39]}],["H10",{H10:[61,38],A6:[64,29],H9:[76,35]}]],
      why: "Yellow #10 drops just inside red #7 to keep the wide midfielder narrow. Yellow #2 preserves a pass outside that midfielder and can progress without receiving back to goal.",
      adjustment: "Let the midfielder release to the fullback",
      trade: "Red #7 sprints outside to close #2 before he can advance. Yellow #10 moves into the seam red #7 has left and can now receive centrally.",
      watch: "Some Guardiola fullbacks stay outside deliberately. Look for the gap between the outer midfielder and touchline to tell when width is the answer to a narrow press.",
      reference: "wembley",
      example: "When United narrowed to close Barcelona’s midfield in the 2011 final, Barcelona also targeted the wider spaces available to Dani Alves and Eric Abidal."
    },
    {
      title: "Who takes the ten", topic: "Pin a lone pivot to free a dropping winger", phase: "Final third",
      focus: "Watch yellow #10 stay on the pivot’s far shoulder while #11 moves short from the last line.",
      question: "Where can yellow receive behind the first four midfielders?", secondQuestion: "The pivot jumps onto the winger. Where can yellow reach next?",
      setup: ["middle","H6",{H11:[75,10],H10:[73,33],H8:[58,19],H5:[46,9],A6:[70,33],A10:[60,22],A11:[59,13],A2:[80,15]}],
      build: [["H3",{H3:[38,21],H11:[72,13],A2:[80,15],A10:[58,22],H10:[74,34]}],["H5",{H5:[49,9],H11:[68,17],A11:[55,14],A6:[69,32]}],["H5",{H5:[53,10],H11:[66,20],H10:[74,34],A10:[57,26],A6:[70,31]}]],
      finish: [["H11",{H11:[66,18],A10:[60,26],A2:[77,15],H8:[61,23]}],["H9",{H9:[78,31],H11:[70,19],A3:[82,28]}]],
      alternate: [["H5",{A6:[65,23],A10:[60,25],H10:[75,37],H8:[59,22]}],["H10",{H10:[75,35],A6:[66,27],A4:[80,41],H9:[79,32]}]],
      why: "Yellow #10 stays beyond red #6 and keeps the lone pivot looking inward. Yellow #11 drops from the outside into the space the midfield four cannot reach without breaking their line.",
      adjustment: "Send the lone pivot out to the receiver",
      trade: "Red #6 steps toward #11 before he can turn. The yellow #10 has a direct lane into the space the pivot has vacated.",
      watch: "Follow where the lone pivot looks when a wide forward drops inside. The high player on the opposite shoulder often decides whether the pivot can follow.",
      reference: "bayern",
      example: "UEFA highlighted Guardiola’s different uses of Thomas Müller at Bayern, including as a wide attacker against Arsenal and as a player behind Robert Lewandowski."
    },
    {
      title: "Make the block wait", topic: "Mid-block press with one exit deliberately open", phase: "Out of possession",
      focus: "Watch yellow #9 and #10 stay central while red carry the ball in the back line.",
      question: "Where is yellow ready to win the pass that their shape has invited?", secondQuestion: "Red refuse the inside pass and lift the ball wide. Where does it land?",
      setup: ["press","A4",{H9:[65,28],H10:[66,40],H7:[62,54],H11:[62,13],H6:[53,34],A4:[79,44],A6:[70,34],A8:[59,42],A5:[71,60]}],
      build: [["A3",{A3:[78,22],H9:[66,28],H10:[66,41],H8:[61,24]}],["A4",{A4:[76,45],H9:[67,31],H10:[68,40],H7:[63,54],A6:[70,35]}],["A4",{A4:[73,45],A8:[58,42],H10:[67,39],H6:[55,36],H7:[64,54]}]],
      finish: [["H6",{H6:[61,40],A8:[59,45],H10:[66,42],A4:[71,45]}],["H11",{H11:[66,15],H6:[64,39],H8:[63,23]}]],
      alternate: [["A4",{A4:[75,49],A5:[68,61],H7:[66,54],H2:[47,57],A7:[50,61]}],["A7",{A7:[45,61],H2:[45,57],H7:[60,55],H4:[39,47]}]],
      why: "Yellow #9 and #10 remove the pivot, letting red #4 carry without chasing him. Yellow #6 reads the pass toward red #8 and steps out only once the ball is committed.",
      adjustment: "Kick over the midfield block",
      trade: "Red choose a lifted pass over the space yellow #6 controls. Red #7 receives near the line, but yellow #2 can engage with cover behind rather than defending an open central turn.",
      watch: "A waiting block moves when the pass is committed. Check whether the center forwards stay connected while a midfield player prepares to step into the exit.",
      reference: "final",
      example: "In the 2023 final, City often screened Inter’s holding midfielder centrally and chose moments for their wingers to engage rather than continually pressing the ball."
    },
    {
      title: "Change the second pass", topic: "Play up, back and through a man-marking midfield", phase: "Build-up",
      focus: "Keep yellow #8 and #10 in view as red #6 follows the striker toward the ball.",
      question: "Where can yellow receive the layoff with a clean view through the press?", secondQuestion: "Red jump onto the layoff receiver. Where is the ball sent after the reset?",
      setup: ["middle","H3",{H3:[39,22],H9:[72,33],H8:[56,27],H10:[66,48],H6:[48,36],A6:[64,30],A9:[45,32],A10:[59,20],A8:[66,43]}],
      build: [["H4",{H4:[38,46],H9:[67,34],A6:[66,29],A8:[65,42]}],["H6",{H6:[49,35],H9:[62,33],H8:[55,24],A6:[66,28],A9:[44,32]}],["H9",{H9:[60,32],H8:[55,24],H10:[67,43],A6:[64,33],A8:[65,41]}]],
      finish: [["H8",{H8:[57,25],A6:[63,37],H10:[68,45]}],["H10",{H10:[74,44],A8:[68,42],A4:[80,41],H9:[66,32]}]],
      alternate: [["H6",{A10:[57,27],A6:[63,34],H6:[47,36],H7:[72,62]}],["H7",{H7:[76,62],A7:[67,55],A5:[81,55],H2:[46,57]}]],
      why: "Yellow #9 drops against his marker and sets #8 at an angle. Yellow #8 is facing goal and can see #10 running behind red #8, so the same move can break two lines.",
      adjustment: "Jump onto the supporting midfielder",
      trade: "Red #10 moves to take away the third player before he can turn. Yellow #6 offers a safe return and can then release #7 toward the far corner.",
      watch: "Count the roles rather than the passes. A forward pass draws the marker, a backward pass finds a player facing goal, and a runner times the final pass.",
      reference: "wembley",
      example: "Coaches’ Voice identified forward and return passes as a repeated way Barcelona pulled Manchester United’s midfielders out of position in the 2011 final."
    },
    {
      title: "One goal ahead", topic: "Retain the lead by changing the point of possession", phase: "Game management",
      focus: "With yellow a goal up in the 84th minute, watch the far fullback stay available while two players remain behind the ball.",
      question: "Where can yellow keep the ball after drawing the late press to one touchline?", secondQuestion: "Red refuse to chase across with their far winger. Where is the safer pass now?",
      setup: ["middle","H7",{H7:[65,60],H2:[54,57],H4:[44,47],H3:[37,24],H5:[46,10],H6:[50,30],A7:[69,55],A8:[63,46],A10:[57,24],A11:[56,15],A9:[51,37]}],
      build: [["H2",{H2:[53,59],A7:[61,57],A8:[61,50],A9:[52,41],H5:[46,9]}],["H4",{H4:[44,47],A9:[51,43],A11:[54,24],A10:[58,30]}],["H3",{H3:[40,26],A9:[47,38],A11:[53,23],H5:[49,8],H6:[52,32]}]],
      finish: [["H5",{H5:[52,8],A11:[53,19],H3:[42,25],H4:[46,44]}],["H11",{H11:[69,6],H5:[56,10],H6:[54,30]}]],
      alternate: [["H3",{A11:[51,12],A10:[58,25],H5:[48,8],H6:[50,34],A9:[48,43]}],["H6",{H6:[51,35],H3:[42,26],A9:[49,43],H4:[45,47]}]],
      why: "Yellow recycle out of the crowded flank before the tackle can come. Red #11 narrows with the press, so #5 can keep possession away from the pressure with #3 and #4 still behind it.",
      adjustment: "Leave the far winger wide",
      trade: "Red #11 holds close to #5 and takes away the easy switch. That makes #6 the safe central return option while the first presser is still recovering.",
      watch: "Late with a lead, distinguish a switch to a free teammate from a risky ball forced into the next attack. Count who remains behind the pass when possession reaches the far side.",
      reference: "report23",
      example: "UEFA’s 2022/23 report described City using full width and patient circulation while waiting for openings."
    },
    {
      title: "New legs outside", topic: "Substitute winger against a tiring fullback", phase: "Game management",
      focus: "Yellow are behind and #11 has just come on. Watch the defender’s hips and the near striker’s starting spot.",
      question: "Where should yellow find the fresh player to create a crossing chance quickly?", secondQuestion: "Red send a second defender outside. Where can yellow reach the extra attacker?",
      setup: ["high","H10",{H5:[65,10],H11:[77,5],H8:[75,21],H9:[86,34],H7:[82,62],A2:[88,15],A11:[78,16],A3:[90,28],A4:[90,41],A10:[80,30]}],
      build: [["H6",{H6:[65,34],H11:[79,5],A2:[88,15],A11:[78,20]}],["H5",{H5:[72,10],H11:[82,5],A2:[88,17],A11:[80,19]}],["H5",{H5:[75,11],H11:[84,5],A2:[89,15],H9:[88,33],H8:[78,22]}]],
      finish: [["H11",{H11:[87,6],A2:[89,12],H9:[89,33],H10:[80,47]}],["H9",{H9:[94,31],H11:[93,9],A3:[95,27],A4:[93,38]}]],
      alternate: [["H5",{A11:[85,9],A2:[90,12],H8:[81,22],H9:[89,33]}],["H8",{H8:[84,26],A3:[87,31],H10:[79,46],A6:[77,35]}]],
      why: "Yellow #11 receives outside a fullback whose hips are facing the crowded middle. With #9 already occupying the center backs, the fresh winger has a chance to deliver before the defense resets.",
      adjustment: "Double the wide runner early",
      trade: "Red #11 joins his fullback to remove the one-on-one. That pulls another player out of the middle and opens a shorter link to yellow #8 for a different delivery angle.",
      watch: "After a winger comes on, check whether teammates immediately look for him before the block can double up. A change of personnel matters if the team also changes how quickly it gets him the ball.",
      reference: "juventus",
      example: "Kingsley Coman came on for Bayern against Juventus in 2016, supplied the cross for Thomas Müller’s late equalizer and scored in extra time."
    },
    {
      title: "A different receiver", topic: "Substitution changes the receiving skill", phase: "Game management",
      focus: "Yellow have introduced a dribbler at #10. Watch red #6’s angle and how #9 pins the center back.",
      question: "Where can the substitute receive and turn away from the pivot?", secondQuestion: "Red narrow a second marker onto the substitute. Where can yellow use the space he has drawn?",
      setup: ["middle","H5",{H5:[45,10],H3:[39,21],H6:[53,32],H10:[69,44],H9:[80,33],H7:[76,62],A6:[65,33],A8:[68,48],A4:[84,42],A7:[67,54]}],
      build: [["H3",{H3:[43,22],H10:[66,43],A6:[64,34],A8:[67,47]}],["H6",{H6:[56,32],H10:[65,42],A6:[62,34],H9:[81,34]}],["H6",{H6:[59,31],H10:[66,42],A6:[62,34],A8:[70,47],H7:[77,62]}]],
      finish: [["H10",{H10:[67,43],A6:[65,37],A4:[83,40],H9:[82,35]}],["H10",{H10:[74,39],A6:[67,38],A8:[71,46],A4:[81,43]}]],
      alternate: [["H6",{A8:[72,41],A6:[66,39],H10:[68,43],H7:[78,62]}],["H7",{H7:[82,61],A7:[72,53],A5:[85,54],H2:[47,58]}]],
      why: "Yellow #9 occupies red #4, making it harder for the center back to follow the substitute. Yellow #10 can receive behind red #6’s outside shoulder and take a touch across him.",
      adjustment: "Bring the second midfielder inside",
      trade: "Red #8 closes the turn as #6 puts pressure on the ball side. The extra attention leaves yellow #7 available on the wing, with red’s nearest midfielder now inside.",
      watch: "Ask what the substitute can do from the same spot. A dribbler might turn and carry from a position where another player would play straight back.",
      reference: "final",
      example: "Phil Foden replaced Kevin De Bruyne in the 2023 final, and UEFA highlighted Foden’s receiving on the turn and carrying through Inter’s block."
    },
    {
      title: "The last crossing lane", topic: "Close out with a compact 4-4-2", phase: "Game management",
      focus: "Yellow lead with five minutes left. Watch the near winger recover while #6 keeps the central distance short.",
      question: "Where can yellow win the cross with their line connected?", secondQuestion: "Red decline the cross and pull back early. Where are they trying to receive?",
      setup: ["press","A4",{H2:[27,55],H3:[20,25],H4:[22,42],H5:[26,13],H6:[34,35],H7:[36,55],H8:[37,25],H10:[34,41],H11:[38,13],H9:[47,31],A5:[52,60],A7:[44,59],A9:[22,34],A8:[40,47]}],
      build: [["A5",{A5:[47,59],H7:[33,54],H2:[25,53],A7:[40,61]}],["A7",{A7:[35,61],H7:[30,55],A9:[20,35],H4:[20,44]}],["A7",{A7:[29,60],H7:[27,54],H2:[24,54],H4:[18,42],H6:[30,36]}]],
      finish: [["H4",{H4:[17,41],A9:[19,36],H3:[19,23],H2:[22,52]}],["H6",{H6:[31,34],H4:[17,40],A8:[35,45]}]],
      alternate: [["A7",{A7:[28,61],A8:[35,47],H7:[28,54],H6:[28,35]}],["A8",{A8:[33,46],H10:[34,42],H4:[18,43],A9:[20,34]}]],
      why: "Yellow #7 recovers so #2 can face the winger without leaving the back four isolated. Yellow #4 holds his central position and gets to the cross as #6 protects the space outside him.",
      adjustment: "Pull the ball back before reaching the byline",
      trade: "Red #7 chooses the backward pass before yellow’s line can win the cross. Red #8 can meet it but sees yellow #10 closing from midfield and #4 still protecting the goal.",
      watch: "With a lead, look at the space between the two banks when the winger returns. If the center back is moving wider than the fullback, the block may already have been pulled apart.",
      reference: "report23",
      example: "UEFA logged City switching from a 3-2-5 in possession to a 4-4-2 out of possession in the 2023 Champions League final."
    },
    {
      title: "The next loose ball", topic: "Late box occupation by a substitute defender", phase: "Game management",
      focus: "Yellow trail late. Watch #4 arrive from behind the ball as two red center backs track yellow #9.",
      question: "Where can yellow get to the loose ball before the block steps out?", secondQuestion: "Red bring a midfielder back onto the late runner. Where can yellow play the next pass?",
      setup: ["high","H7",{H7:[88,61],H4:[71,42],H9:[88,33],H10:[80,46],H8:[77,22],H6:[65,35],A3:[92,29],A4:[92,41],A6:[80,37],A8:[84,46],A5:[91,54],A10:[79,29]}],
      build: [["H10",{H10:[85,48],H4:[77,41],A8:[87,43],H9:[90,33]}],["H7",{H7:[94,57],H4:[83,39],A4:[93,40],A5:[94,53]}],["H10",{H10:[89,46],H4:[86,39],A4:[94,40],A3:[94,28],H8:[82,24]}]],
      finish: [["H4",{H4:[91,38],H9:[93,32],A4:[94,43],A6:[84,37]}],["H4",{H4:[94,37],A1:[97,37],A4:[95,43]}]],
      alternate: [["H10",{A6:[89,40],H4:[86,33],A3:[93,27],H8:[83,22]}],["H8",{H8:[88,21],A2:[89,13],A3:[93,25],H11:[85,7]}]],
      why: "Yellow #4 arrives from behind the defensive midfielders while red’s center backs watch #9. He reaches the spilled ball before the defenders can stop their retreat and step back toward it.",
      adjustment: "Assign a midfielder to the late arrival",
      trade: "Red #6 follows #4 back into the box, closing the space for a rebound. As the block packs that side, #8 is left free in the far inside channel.",
      watch: "Late in a match, identify who has been added to the box and when they arrive. A defender starting ten yards behind the striker is harder to assign than another player already standing beside him.",
      reference: "arsenal",
      example: "Substitute John Stones scored deep in stoppage time in City’s 2–2 draw with Arsenal in 2024 after Arsenal had protected their box for much of the second half."
    },
    {
      title: "Keep the corner", topic: "Manage a late corner with a spare deep player", phase: "Set pieces",
      focus: "Yellow lead late. Count the players holding positions behind #11 rather than only those crowded near goal.",
      question: "Where can yellow keep possession after the first short pass draws pressure?", secondQuestion: "Red add a press on the return lane. Where is the safe outlet away from the corner?",
      setup: ["high","H11",{H11:[98,4],H5:[89,10],H8:[80,15],H6:[72,28],H3:[58,24],H4:[61,46],H2:[65,59],A2:[92,14],A11:[83,19],A9:[66,33],A7:[70,52]}],
      build: [["H5",{H5:[91,8],A2:[94,12],H11:[92,5],H8:[81,16]}],["H11",{H11:[93,4],A2:[96,10],A11:[88,17],H8:[82,15],H6:[73,29]}],["H11",{H5:[91,9],A2:[95,9],A11:[88,15],H8:[83,17],H3:[60,25]}]],
      finish: [["H8",{H8:[85,17],A11:[89,13],H5:[91,7],H6:[74,29]}],["H5",{H5:[89,7],H8:[87,15],A11:[89,18]}]],
      alternate: [["H5",{A2:[94,9],A11:[86,16],A10:[80,24],H5:[91,8],H6:[73,28]}],["H6",{H6:[74,30],A10:[80,27],A9:[67,34],H4:[64,46]}]],
      why: "Yellow #8 sits at a different depth from #5 and can take the short outlet as the closest red player commits. Keeping #6 and two defenders behind the ball limits exposure if red do win it.",
      adjustment: "Jump together onto both short options",
      trade: "Red #11 closes #8 while the fullback jumps toward the return to #5. Yellow can recycle farther back to #6 where the team already has cover and room to keep the ball.",
      watch: "Look away from the corner flag when a team leads late. The useful question is whether they leave a player free to recycle and others in range of the opposition’s outlets.",
      reference: "shortCorner",
      example: "UEFA’s 2017/18 report explained how City could maintain pressure with short corners and cited their early goal from a changed delivery angle at Feyenoord."
    },
    {
      title: "One pass left", topic: "Late direct release when the opponent overcommits", phase: "Game management",
      focus: "It is level in the final minute. Watch yellow #7 stay level with the fullback as red chase the backpass.",
      question: "Where can the goalkeeper put a runner through while both center backs have stepped?", secondQuestion: "Red hold a spare defender behind the line. Where is the more secure forward pass?",
      setup: ["deep","H4",{H4:[16,46],H3:[16,21],H7:[60,54],H9:[56,32],H10:[45,45],A9:[23,35],A10:[27,24],A4:[64,43],A5:[66,55],A8:[46,50],A3:[64,28],A1:[87,33]}],
      build: [["H3",{A9:[22,33],A10:[22,25],H9:[54,31],A3:[60,29],H7:[60,54]}],["H4",{H4:[17,47],A9:[21,42],A10:[24,26],A4:[61,44],A5:[65,55]}],["H1",{H1:[9,35],A9:[17,41],A10:[20,26],H7:[62,54],A5:[64,58],A4:[60,42],A3:[59,29]}]],
      finish: [["H7",{H7:[74,56],A5:[69,61],A4:[67,45],A1:[85,36],H9:[61,33]}],["H7",{H7:[81,53],A5:[75,58],A4:[73,43],A1:[88,36]}]],
      alternate: [["H1",{A4:[69,45],A5:[68,57],H10:[53,44],H7:[63,56],A8:[43,49]}],["H10",{H10:[56,43],A4:[67,43],A8:[47,46],H9:[57,33]}]],
      why: "Red step high onto the backpass and the last defenders have little cover behind. Yellow #7 begins onside and the goalkeeper can reach his forward run while he is moving faster than his marker.",
      adjustment: "Keep central cover behind the high fullback",
      trade: "Red #4 drops into the channel to see the long pass and the runner. Instead of forcing a race, yellow can find #10 between the lines and keep a defender behind the ball.",
      watch: "Late in a game, inspect the defending team’s last line before assuming the backpass means they will play short. A keeper who looks up early can spot an opportunity before the camera pans.",
      reference: "schalke",
      example: "Ederson’s long pass found Raheem Sterling for City’s late winner at Schalke in 2019 even though City were down to ten men."
    },
    {
      title: "Stay out of reach", topic: "Abandon the counterpress when the first exit is clean", phase: "Game management",
      focus: "Yellow can settle for a draw with two minutes left. Watch whether #6 and #2 can reach the next receiver after the turnover.",
      question: "Where should yellow regain position to cut out the quieter but more dangerous pass?", secondQuestion: "Red recycle and the ball carrier slows. Where can yellow now press safely?",
      setup: ["recover","H10",{H2:[62,57],H3:[39,26],H4:[42,45],H5:[53,7],H6:[58,34],H10:[71,47],A8:[66,43],A6:[65,33],A9:[49,35],A7:[57,55],A11:[54,13]}],
      build: [["H7",{H7:[81,62],H10:[73,48],A8:[68,44],H2:[64,56]}],["A8",{A8:[68,40],A6:[63,31],A9:[47,36],H6:[56,34]}],["A6",{A6:[61,33],A9:[46,36],H6:[54,35],H3:[42,28],H4:[44,45],A7:[52,54]}]],
      finish: [["H3",{H3:[47,33],A9:[44,36],H6:[53,36],H4:[43,45]}],["H4",{H4:[43,46],H3:[45,33],A9:[43,35],H2:[58,55]}]],
      alternate: [["A8",{A8:[67,42],A6:[62,34],H10:[70,46],H2:[58,53],H6:[57,35]}],["H10",{H10:[68,44],A8:[65,41],H2:[56,53],H6:[59,34]}]],
      why: "Red have already escaped the first press and #6 cannot arrive cleanly. Yellow #3 retreats into the direct route to red #9 and wins the pass while #4 protects the space beyond.",
      adjustment: "Recycle to keep the ball instead of forcing the counter",
      trade: "Red play back to #8 to avoid the central interception, but his loose first touch slows the move. Yellow #10 is now close enough to press with #6 and #2 protecting the exits.",
      watch: "The instant a clean forward pass beats the first press, look for yellow’s next collective step. A retreat together protects the goal better than several players continuing an individual chase.",
      reference: "report19",
      example: "At Schalke in 2019, UEFA recorded Guardiola changing the midfield structure after City temporarily lost control, then adjusting again after Nicolás Otamendi was sent off."
    },
  ];
  window.guardiola = scenarios.map(drill);
})();
