(() => {
  const positions = (side, pairs) => Object.fromEntries(pairs.map((point, index) => [side + (index + 1), point]));
  const shape = (yellow, red) => ({ ...positions('H', yellow), ...positions('A', red) });

  const fields = {
    middle: shape(
      [[6,34],[29,7],[27,61],[23,23],[25,44],[37,34],[50,9],[46,25],[63,35],[48,46],[51,60]],
      [[95,34],[74,59],[73,9],[77,25],[78,43],[63,33],[55,56],[59,44],[43,34],[55,23],[55,12]]
    ),
    deep: shape(
      [[7,34],[21,10],[20,58],[18,24],[18,43],[27,31],[34,12],[31,22],[49,34],[33,43],[34,55]],
      [[96,34],[68,53],[68,15],[74,25],[74,43],[52,30],[43,60],[47,43],[33,34],[39,25],[43,8]]
    ),
    break: shape(
      [[7,34],[32,11],[31,57],[26,24],[26,43],[43,30],[57,7],[46,20],[58,33],[51,44],[56,61]],
      [[95,34],[59,53],[61,15],[72,27],[73,43],[53,31],[41,57],[48,40],[35,35],[47,21],[41,8]]
    ),
    attack: shape(
      [[9,34],[57,8],[61,59],[46,22],[46,44],[58,34],[73,7],[67,24],[85,35],[73,46],[82,61]],
      [[96,34],[83,58],[82,13],[87,27],[87,43],[78,33],[74,55],[76,46],[66,37],[74,25],[76,15]]
    ),
    box: shape(
      [[5,34],[13,14],[13,54],[14,26],[14,42],[24,25],[23,10],[24,41],[39,35],[30,32],[24,58]],
      [[94,34],[47,57],[47,10],[55,26],[56,43],[42,34],[23,62],[33,42],[20,34],[32,23],[22,6]]
    ),
    restart: shape(
      [[8,34],[64,10],[62,60],[73,27],[77,44],[67,33],[96,3],[78,17],[87,33],[77,52],[89,58]],
      [[97,34],[87,60],[87,10],[92,27],[91,43],[84,37],[80,58],[78,40],[64,38],[82,25],[79,10]]
    ),
    flank: shape(
      [[7,34],[39,6],[31,61],[25,21],[27,46],[41,32],[59,9],[48,20],[67,34],[48,45],[63,61]],
      [[94,34],[73,59],[64,14],[73,26],[75,45],[55,28],[53,54],[61,43],[37,36],[43,24],[46,13]]
    )
  };

  const sources = {
    porto: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/019d-0e6ae5999141-82ce41064ec4-1000/'],
    inter: ["Coaches’ Voice", 'https://learning.coachesvoice.com/cv/jose-mourinho-inter-milan-barcelona-pep-guardiola/'],
    interFinal: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/TechnicalReport/competitions/UCL/01/54/80/62/1548062_DOWNLOAD.pdf#page=7'],
    style: ["Coaches’ Voice", 'https://learning.coachesvoice.com/cv/jose-mourinho-roma/'],
    spurs: ["Coaches’ Voice", 'https://learning.coachesvoice.com/tactical-analysis-tottenham-2-arsenal-0/'],
    spursPress: ["Coaches’ Voice", 'https://learning.coachesvoice.com/tottenham-2-arsenal-1-tactical-analysis/'],
    spursSwitch: ["Coaches’ Voice", 'https://learning.coachesvoice.com/tactical-analysis-tottenham-0-chelsea-2/'],
    ajax: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/49/98/08/2499808_DOWNLOAD.pdf#page=10'],
    unitedFinal: ['UEFA', 'https://www.uefa.com/uefaeuropaleague/news/0250-0c5117a4c425-9136199d2703-1000--manchester-united-beat-ajax-to-claim-europa-league-title/'],
    drogba: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/01a8-0ea7a9492e47-ac0e1e9d41b5-1000--drogba-stands-tall-for-chelsea/'],
    terry: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/025a-0eaa179bb2a7-6ca1db77ca14-1000--chelsea-heroics-delight-mourinho/'],
    madrid: ['Real Madrid annual report', 'https://www.realmadrid.com/StaticFiles/RealMadrid/img/pdf/AnnualReport2011_web_021211.pdf#page=6'],
    roma: ['UEFA', 'https://www.uefa.com/news/0275-153b4c3b58ce-9dd2bc95bfd0-1000--highlights-report-roma-win-europa-conference-league/'],
    romaTeam: ['UEFA', 'https://www.uefa.com/news/0272-148692fa0a08-b95ab7bc5187-1000--final-roma-vs-feyenoord/'],
    romaChase: ['UEFA', 'https://www.uefa.com/uefaeuropaleague/news/0280-17d349eb09d5-59bd68dc29cc-1000--highlights-report-roma-through-in-extra-time/'],
    paris: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/0214-0e8a0642f3f5-49f3268cf118-1000/']
  };
  const frame = (ball, move = {}) => ({ move, ball });

  function clip(data) {
    const { field, setup, reference, ...story } = data;
    const start = { ...fields[field], ...setup };
    const freeze = Object.assign({}, start, ...story.build.map(item => item.move));
    const next = story.finish[0];
    const answer = next.move[next.ball] ?? freeze[next.ball];
    const [source, url] = sources[reference];
    return { ...story, start, answer, source, url };
  }

  window.mourinho = [
    // Level 1. Read one movement before the ball is played.
    {
      title: 'Turn and look', topic: 'Release behind an advanced fullback', phase: 'Transition', side: 'H',
      field: 'break', setup: { H7:[55,7], A3:[48,15], H6:[40,29], A10:[43,24] }, ball: 'A8',
      focus: 'Track yellow #7 while the red fullback is still ahead of the ball.',
      question: 'Where can yellow release a runner with their first pass after the regain?',
      build: [
        frame('A10',{A8:[46,42], A3:[45,13], H7:[56,8]}),
        frame('H6',{A10:[42,24], H6:[42,28], H7:[59,8]}),
        frame('H6',{H6:[44,29], H7:[62,8], H9:[64,33], A4:[73,25]})
      ],
      finish: [
        frame('H7',{H7:[69,10], A4:[71,20], A3:[54,13]}),
        frame('H9',{H9:[77,31], A5:[75,40]})
      ],
      alternate: [
        frame('H6',{A4:[65,15], A5:[70,39], H10:[53,50]}),
        frame('H10',{H10:[61,52], H11:[64,60], A2:[63,51]})
      ],
      secondQuestion: 'Where will yellow send the first pass if a center back covers the winger’s run?',
      why: 'Yellow #7 stays outside red #4 while #3 is caught upfield. That gives #6 a first-time pass into the channel before the center back can get across.',
      adjustment: 'Send a center back across',
      trade: 'Red #4 takes away the immediate pass into #7. The move shifts red’s cover toward that flank, and yellow #10 can receive on the far side.',
      watch: 'At the regain, locate the opposing fullback before following the ball. A winger already moving into that player’s space can turn one pass into an attack.',
      example: 'In Tottenham’s 2–0 win over Arsenal in December 2020, Son Heung-min and Steven Bergwijn threatened the space behind Arsenal’s advancing fullbacks on the break.',
      reference: 'spurs'
    },
    {
      title: 'In front of them', topic: 'Holding-midfielder screen', phase: 'Out of possession', side: 'H',
      field: 'box', setup: { H6:[27,30], H8:[25,39], A10:[33,25], A7:[29,62], A9:[19,35], H9:[36,34] }, ball: 'A5',
      focus: 'Watch yellow #6 while the two center backs hold their depth.',
      question: 'Where can yellow cut out the next pass toward the striker?',
      build: [
        frame('A6',{A5:[52,43], A6:[42,35], H6:[28,31]}),
        frame('A10',{A10:[35,27], A9:[21,35], H6:[28,30]}),
        frame('A10',{A10:[34,29], A9:[19,35], H6:[26,34], H4:[14,25], H5:[14,43]})
      ],
      finish: [
        frame('H6',{H6:[25,33], A9:[20,36], A10:[32,30]}),
        frame('H11',{H11:[27,57], H8:[25,41]})
      ],
      alternate: [
        frame('A6',{A6:[40,36], A10:[33,30], A7:[25,61], H6:[27,33]}),
        frame('A7',{A7:[23,62], H3:[17,54], A2:[43,58]})
      ],
      secondQuestion: 'Where will red play after recycling away from the screened lane?',
      why: 'Yellow #6 stays in the passing lane and lets #4 and #5 hold their line. With the striker on the other side of that screen, #6 can meet the pass before either center back needs to step.',
      adjustment: 'Recycle away from the screen',
      trade: 'Red #6 resets the play and can reach #7 outside the screen. Turning the attack wide gives yellow’s back line time to shift without breaking its shape.',
      watch: 'Look for the holding midfielder moving laterally with the ball and the center backs preserving their spacing. That usually signals a screen rather than a defender following the striker.',
      example: 'In the 2017 Europa League final against Ajax, Ander Herrera sat in front of Manchester United’s back four as part of the midfield that protected the lead.',
      reference: 'unitedFinal'
    },
    {
      title: 'The next touch', topic: 'Aerial target and third-player support', phase: 'Build-up', side: 'H',
      field: 'deep', setup: { H9:[54,32], H8:[43,38], H11:[41,58], A4:[61,33], A9:[29,32], H6:[24,28], A6:[50,28], A7:[46,61] }, ball: 'H4',
      focus: 'Follow yellow #8 as #9 prepares to contest a long ball.',
      question: 'Where is the first knockdown most likely to fall?',
      build: [
        frame('H5',{H5:[20,43], A9:[26,36], H8:[44,37]}),
        frame('H1',{H1:[9,33], A10:[31,25], H9:[55,32]}),
        frame('H9',{H9:[55,33], A4:[59,34], H8:[49,39], A8:[47,46], H7:[43,13]})
      ],
      finish: [
        frame('H8',{H8:[53,41], H9:[55,31], A4:[59,32], A8:[49,46]}),
        frame('H7',{H7:[54,14], H2:[32,10], A3:[61,16]})
      ],
      alternate: [
        frame('H9',{A8:[50,40], H8:[49,37], H11:[48,56]}),
        frame('H11',{H11:[52,60], A2:[61,55]})
      ],
      secondQuestion: 'Where can the target player direct the second ball if red cover the inside support?',
      why: 'Yellow #9 occupies the center back and #8 runs beyond the red midfielder before the aerial duel ends. A short knockdown finds #8 facing forward instead of leaving #9 to turn under pressure.',
      adjustment: 'Send a midfielder under the duel',
      trade: 'Red #8 arrives in the inside landing zone and makes the knockdown to yellow #8 risky. The same move leaves #11 free to collect a ball directed toward the touchline.',
      watch: 'Watch who moves before the target forward jumps. The next receiver should already be running toward the probable landing zone.',
      example: 'UEFA’s account of Chelsea’s 4–2 win over Bayern in April 2005 highlighted Didier Drogba’s flicks and Chelsea’s reactions to the second ball.',
      reference: 'drogba'
    },
    {
      title: 'Room to arrive', topic: 'Late midfielder beyond the first run', phase: 'Final third', side: 'H',
      field: 'attack', setup: { H7:[80,8], H8:[68,30], H9:[85,27], H10:[73,50], A6:[77,36], A4:[89,30], H11:[80,61] }, ball: 'H6',
      focus: 'Track yellow #8 as the striker moves toward the near post.',
      question: 'Where can the winger find a clean first-time attempt?',
      build: [
        frame('H2',{H2:[65,8], H7:[82,9], A11:[71,14]}),
        frame('H7',{H7:[86,9], H9:[88,27], A4:[91,30], H8:[72,32]}),
        frame('H7',{H7:[92,10], H9:[92,25], A4:[91,27], A6:[81,37], H8:[76,33]})
      ],
      finish: [
        frame('H8',{H8:[80,34], A6:[84,37], A5:[89,41], H9:[92,24]}),
        frame('H10',{H10:[84,47], A8:[80,47]})
      ],
      alternate: [
        frame('H7',{A6:[79,34], A5:[88,40], H11:[81,62]}),
        frame('H11',{H11:[88,55], A2:[84,56], H9:[90,25]})
      ],
      secondQuestion: 'Where can yellow deliver if a midfielder waits in front of the cutback lane?',
      why: 'Yellow #9 draws #4 toward the first post, and #8 arrives after the defender has turned toward goal. The cutback reaches the trailing midfielder with room to strike.',
      adjustment: 'Hold a midfielder outside the crowd',
      trade: 'Red #6 can meet a low pass into #8 and lets the center backs stay deep. Yellow #7 still has a diagonal delivery to #11 because the defender guarding width has not made it inside.',
      watch: 'Compare the timing of the two runs. A late arrival should still be moving toward the ball when the near-post runner is already across the defender.',
      example: 'Mourinho’s first Chelsea side used Didier Drogba as a focal point and gave deeper runners a route into the attack, as documented by Coaches’ Voice.',
      reference: 'style'
    },
    {
      title: 'One stays connected', topic: 'Asymmetric fullback support', phase: 'Build-up', side: 'H',
      field: 'flank', setup: { H2:[48,8], H3:[34,56], H6:[39,31], H8:[47,26], A11:[48,15] }, ball: 'H5',
      focus: 'Watch yellow #3 when #2 takes a higher position.',
      question: 'Where is yellow’s safest pass away from the jammed flank?',
      build: [
        frame('H4',{H4:[28,21], H2:[51,7], A10:[39,24]}),
        frame('H2',{H2:[51,8], A11:[46,12], H3:[35,55], A3:[60,14]}),
        frame('H4',{H4:[31,22], A11:[40,14], A10:[39,26], H3:[36,54]})
      ],
      finish: [
        frame('H3',{H3:[39,55], H5:[30,44], H6:[42,34], A7:[53,51]}),
        frame('H11',{H11:[69,61], A2:[73,55]})
      ],
      alternate: [
        frame('H4',{A7:[45,51], A8:[52,39], H6:[42,32]}),
        frame('H6',{H6:[45,34], H8:[49,25], H3:[37,55]})
      ],
      secondQuestion: 'Where can yellow play if red jump toward the deeper fullback?',
      why: 'Yellow #2 has moved high and drawn the press to that side. The opposite fullback stays connected, giving #4 a second exit without asking both backs to advance.',
      adjustment: 'Press the deeper fullback early',
      trade: 'Red #7 can arrive before #3 turns upfield. Leaving the inside shoulder early opens a passing line to yellow #6.',
      watch: 'Follow both fullbacks through a switch. A planned asymmetry repeats even when there is room for the deeper one to sprint forward.',
      example: 'At Tottenham, Mourinho’s double pivot gave fullbacks such as Sergio Reguilón and Serge Aurier protection when they advanced to provide width.',
      reference: 'style'
    },
    {
      title: 'The way back', topic: 'Trap the backward pass', phase: 'Out of possession', side: 'A',
      field: 'deep', setup: { H3:[26,60], H11:[39,60], H5:[19,45], A7:[39,55], A9:[31,35], A10:[34,43], H10:[39,46] }, ball: 'H1',
      focus: 'Follow red #9 and #7 as yellow use the near fullback.',
      question: 'Where will red spring the trap when yellow try to go back inside?',
      build: [
        frame('H5',{H5:[21,45], A9:[28,40], A10:[32,44]}),
        frame('H3',{H3:[28,59], A7:[34,56], H11:[42,61]}),
        frame('H3',{A7:[32,57], A9:[25,50], A10:[32,47], H5:[20,46], H6:[28,31]})
      ],
      finish: [
        frame('A9',{A9:[23,51], H5:[19,45], A7:[30,59]}),
        frame('A10',{A10:[31,45], H6:[26,33]})
      ],
      alternate: [
        frame('H3',{A9:[26,46], A7:[36,56], A10:[30,40], H11:[43,61]}),
        frame('H11',{H11:[48,62], A2:[64,55]})
      ],
      secondQuestion: 'Where can yellow progress if red keep the inside screen instead of closing the line?',
      why: 'Red #7 closes the fullback from ahead and bends the next pass back toward #5. The striker leaves the center late enough to arrive in that return lane.',
      adjustment: 'Keep the press narrow',
      trade: 'Red #9 and #10 stay connected with the midfield and make the return inside less tempting. That leaves a forward pass along the touchline to yellow #11.',
      watch: 'Watch the striker while a fullback receives facing home. A planned trap becomes clear when the striker leaves the middle at the same point on repeated passes.',
      example: 'In his Coaches’ Voice masterclass, Mourinho discusses how Inter restricted Barcelona’s central play in the first leg of their 2010 Champions League semifinal.',
      reference: 'inter'
    },
    {
      title: 'Two roads forward', topic: 'Split forwards on the break', phase: 'Transition', side: 'H',
      field: 'break', setup: { H9:[54,31], H10:[55,44], H11:[50,60], A4:[68,25], A5:[68,43], A6:[49,33], A10:[43,24] }, ball: 'A6',
      focus: 'Watch yellow #9 and #10 separate when #8 turns.',
      question: 'Where can yellow find the forward who escapes the nearest center back?',
      build: [
        frame('A8',{A8:[47,40], H8:[47,25], H6:[45,33]}),
        frame('H8',{H8:[49,26], H9:[57,24], H10:[59,49], A6:[51,34], H11:[56,61]}),
        frame('H8',{H8:[52,25], H9:[61,22], H10:[64,48], A4:[66,24], A5:[68,40], H11:[62,61]})
      ],
      finish: [
        frame('H10',{H10:[71,49], A5:[68,42], H9:[64,20]}),
        frame('H11',{H11:[72,61], A2:[64,57]})
      ],
      alternate: [
        frame('H8',{A5:[66,47], A4:[68,31], H9:[62,20], H7:[60,7]}),
        frame('H9',{H9:[70,19], A3:[64,16], H10:[63,51]})
      ],
      secondQuestion: 'Which forward receives if the covering center back follows the first runner into the far channel?',
      why: 'Yellow #9 gives the first center back an outside problem while #10 runs into the opposite channel. Splitting the line gives #8 a pass outside the shoulder of the defender remaining in the center.',
      adjustment: 'Turn the covering center back toward #10',
      trade: 'Red #5 can shut the wider ball into #10. Red #4 has to close the center behind them, giving #9 a route into the other channel.',
      watch: 'At the turnover, see if the two forwards separate before the carrier takes their second touch. That step tells you which defenders have to make a choice.',
      example: 'Porto’s 2004 Champions League final win over Monaco featured quick breakaways that brought a second attacker into the move before the defense recovered.',
      reference: 'porto'
    },
    {
      title: 'After the first header', topic: 'Attacking-corner second contact', phase: 'Set pieces', side: 'H',
      field: 'restart', setup: { H9:[88,28], H4:[80,35], H10:[83,50], A5:[91,45], H11:[93,59] }, ball: 'H7',
      focus: 'Watch yellow #10 while the first runner attacks the delivery.',
      question: 'Where is the useful second contact after the first header?',
      build: [
        frame('H7',{H9:[86,26], H4:[83,34], H10:[82,49], A4:[91,28]}),
        frame('H7',{H9:[90,25], H4:[86,34], H10:[85,48], A4:[92,26], A5:[90,43]}),
        frame('H9',{H9:[93,24], H10:[88,48], A1:[96,32], A5:[90,40]})
      ],
      finish: [
        frame('H10',{H10:[93,46], H9:[94,25], A5:[91,40]}),
        frame('H10',{H10:[94,43], A1:[96,37]})
      ],
      alternate: [
        frame('H9',{A5:[93,45], H10:[89,49], H6:[73,34]}),
        frame('H6',{H6:[78,35], A8:[81,41], A6:[84,38]})
      ],
      secondQuestion: 'Where should the next ball go when red drop a defender onto the far-post runner?',
      why: 'Yellow #9 reaches the near-post delivery as #10 stays clear of the first crowd. The header across goal finds the runner behind the defender who turned toward the ball.',
      adjustment: 'Guard the far-post contact',
      trade: 'Red #5 tracks the runner and leaves less room to attack the flick. Yellow now have a spare player at the edge, where #6 can keep the chance alive.',
      watch: 'Watch the far side before the initial header. A planned second contact has a runner arriving from outside the cluster, rather than several players already underneath the ball.',
      example: 'Henrikh Mkhitaryan scored Manchester United’s second against Ajax in the 2017 Europa League final by reacting to a second touch from a corner.',
      reference: 'unitedFinal'
    },
    // Level 2. Follow connected roles across lines.
    {
      title: 'Three against two', topic: 'Two-forward press against a back three', phase: 'Out of possession', side: 'A',
      field: 'deep', setup: { H6:[31,35], H2:[31,9], H4:[24,21], H5:[24,46], A8:[39,37], A9:[36,23], A10:[37,43] }, ball: 'H1',
      focus: 'Follow red #9 and #10 together while three yellow defenders circulate.',
      question: 'Where can red regain if the near center back tries to play through midfield?',
      build: [
        frame('H5',{H5:[24,48], A10:[31,45], A9:[33,29]}),
        frame('H1',{H1:[11,35], A9:[31,26], A10:[29,43], A8:[36,37]}),
        frame('H4',{H4:[28,23], A9:[32,26], A10:[28,40], A8:[35,35], H6:[36,38]})
      ],
      finish: [
        frame('A8',{A8:[34,34], H6:[37,39], A9:[30,25]}),
        frame('A7',{A7:[38,54], H3:[23,56]})
      ],
      alternate: [
        frame('H1',{A9:[26,25], A10:[26,29], H5:[26,48], H1:[12,35]}),
        frame('H5',{H5:[27,49], A7:[37,53], H3:[28,59]})
      ],
      secondQuestion: 'Where can yellow get out once both forwards move toward the same center back?',
      why: 'Red #10 screens the return across the three while #9 angles toward the near center back. The midfielder behind them can then step into the forced pass to yellow #6.',
      adjustment: 'Send both forwards to the ball',
      trade: 'Doubling the center back pressures the first touch. It lifts the screen on the far side, allowing yellow to go around the press through their goalkeeper.',
      watch: 'Count how many defenders the two forwards really have to cover. When the second forward consistently shadows the spare center back, the attack may have only one viable side.',
      example: 'Against Arsenal in July 2020, Harry Kane and Son narrowed the passing options among three center backs by denying the switch when the ball went wide.',
      reference: 'spursPress'
    },
    {
      title: 'When it turns', topic: 'Staggered double-pivot rest defense', phase: 'Transition', side: 'H',
      field: 'attack', setup: { H2:[54,12], H3:[72,61], H6:[58,32], H8:[61,44], A9:[56,36], A11:[61,13], H10:[72,47], A2:[86,55] }, ball: 'H10',
      focus: 'Track yellow #6 and #8 while the fullback joins the attack.',
      question: 'Where can the deeper yellow midfielder intercept the counter’s first pass?',
      build: [
        frame('H3',{H3:[76,60], H10:[73,49], H8:[63,43], A8:[74,47]}),
        frame('H11',{H11:[83,60], H6:[59,31], H8:[65,43], A2:[84,55]}),
        frame('A8',{A8:[75,48], H11:[82,60], H8:[66,44], H6:[58,33], A9:[52,36]})
      ],
      finish: [
        frame('H8',{H8:[65,42], H6:[56,32], A9:[51,36], H3:[73,59]}),
        frame('H2',{H2:[56,12], A11:[60,15]})
      ],
      alternate: [
        frame('A8',{A11:[63,14], A9:[50,33], H6:[56,34], H8:[66,44]}),
        frame('A11',{A11:[60,15], H2:[53,15], H4:[47,22]})
      ],
      secondQuestion: 'Where can red bypass both midfielders if the direct lane around the first screen stays closed?',
      why: 'Yellow #8 stays below the ball and reaches the pass line while #6 guards the space in front of the center backs. With the midfielders staggered, they can work on two different threats.',
      adjustment: 'Break outside the pivots',
      trade: 'Red can avoid the central lane by finding #11 toward the other flank. The switch leaves a wider receiving angle and gives yellow #2 time to get between #11 and goal.',
      watch: 'Look behind the front line before the turnover. Two staggered midfielders can screen and cover in different directions, while a flat pair can both be removed by one pass.',
      example: 'At Tottenham, Mourinho used a double pivot to provide defensive cover when a fullback advanced to supply width.',
      reference: 'style'
    },
    {
      title: 'The spare defender', topic: 'Wide center back carrying around a press', phase: 'Build-up', side: 'H',
      field: 'flank', setup: { H2:[47,8], H4:[35,21], H5:[27,34], H3:[33,50], H8:[48,30], A11:[48,15], A10:[44,27] }, ball: 'H5',
      focus: 'Watch yellow #2 stay high while the defender on that side receives.',
      question: 'Where can yellow get beyond the first presser without passing through the pivot?',
      build: [
        frame('H3',{H3:[35,49], A9:[37,42], H5:[29,34]}),
        frame('H5',{H4:[36,19], A10:[42,27], H2:[49,8]}),
        frame('H4',{H4:[38,20], A11:[47,13], A10:[44,27], H8:[49,25], H7:[62,9]})
      ],
      finish: [
        frame('H8',{H4:[50,18], H8:[55,25], A11:[48,11], A10:[46,28]}),
        frame('H7',{H7:[67,15], A6:[53,30], A4:[72,25]})
      ],
      alternate: [
        frame('H4',{A11:[42,16], A10:[44,28], H2:[51,7]}),
        frame('H2',{H2:[55,7], H7:[64,10], A3:[62,15]})
      ],
      secondQuestion: 'Where can yellow go if the winger leaves the high wingback and charges the carrying defender?',
      why: 'Yellow #2 pins red #11 near the line, keeping the first presser outside the carrying lane. Yellow #4 can step beyond the first line and deliver from a better angle to #8.',
      adjustment: 'Release the red winger onto the carrier',
      trade: 'Red #11 can prevent #4 carrying higher. The direct approach releases #2 and leaves the pass outside #11’s run available.',
      watch: 'Look for a center back gaining ground while the wingback holds width. The dribble is often the consequence of a defender choosing two jobs and only being able to do one.',
      example: 'UEFA’s profile of Mourinho’s 2022 Roma describes a three-center-back structure designed to help its advanced players find space.',
      reference: 'romaTeam'
    },
    {
      title: 'Between two jobs', topic: 'Early diagonal to a runner between defenders', phase: 'Final third', side: 'H',
      field: 'attack', setup: { H4:[59,19], H7:[77,8], H9:[84,37], H10:[78,23], A4:[86,29], A3:[81,14], A2:[86,56] }, ball: 'H5',
      focus: 'Follow yellow #9 as the second forward moves across the line.',
      question: 'Where will yellow receive the diagonal behind the defender who steps toward the wing?',
      build: [
        frame('H6',{H6:[61,35], H7:[78,8], A3:[81,13]}),
        frame('H4',{H4:[61,20], H9:[86,36], A4:[87,30], H10:[79,23]}),
        frame('H4',{A3:[79,13], H7:[80,7], H10:[82,22], H9:[86,37], A5:[87,43]})
      ],
      finish: [
        frame('H10',{H10:[88,21], A3:[83,14], A4:[87,31]}),
        frame('H9',{H9:[90,36], A5:[88,41]})
      ],
      alternate: [
        frame('H4',{A3:[86,19], A4:[88,30], H7:[81,8], H11:[84,61]}),
        frame('H7',{H7:[86,4], A3:[87,18]})
      ],
      secondQuestion: 'Where can yellow find width when both defenders protect the channel behind them?',
      why: 'Yellow #7 holds the fullback’s eyes near the line while #9 occupies the center back. The second forward can then run through their seam as #4 prepares the diagonal.',
      adjustment: 'Hold the fullback closer to the center back',
      trade: 'Red #3 can protect #10’s run without asking #4 to leave the striker. The wider starting position of #7 becomes a safe outlet outside both.',
      watch: 'See whether the deeper passer lifts their head as the second forward checks the shoulder of the fullback. That scan signals a ball into the seam rather than a circulation pass.',
      example: 'Nicolò Zaniolo’s goal against Feyenoord gave Mourinho’s Roma the 2022 Conference League title. UEFA’s team profile notes the value of finding Zaniolo and Lorenzo Pellegrini in space.',
      reference: 'romaTeam'
    },
    {
      title: 'The long recovery', topic: 'Winger folding into the last line', phase: 'Out of possession', side: 'A',
      field: 'attack', setup: { H2:[69,7], H7:[78,13], A11:[74,16], A3:[83,19], H9:[84,31], H11:[87,62], H10:[71,48] }, ball: 'H6',
      focus: 'Watch red #11 as yellow #2 runs outside the winger.',
      question: 'Where will red first stop the overlapping pass after #11 recovers?',
      build: [
        frame('H7',{H7:[79,14], H2:[76,6], A11:[79,11]}),
        frame('H7',{H2:[81,6], A11:[82,9], A3:[84,18], H9:[86,31]}),
        frame('H7',{H7:[81,15], H2:[83,6], A11:[86,8], A3:[84,20], H9:[86,32]})
      ],
      finish: [
        frame('A11',{A11:[85,7], H2:[82,6], A3:[85,19], A4:[88,28]}),
        frame('A6',{A6:[76,34], H8:[70,26]})
      ],
      alternate: [
        frame('H7',{A11:[75,16], A3:[85,21], H2:[84,6], H8:[76,25], H10:[77,44]}),
        frame('H2',{H2:[88,7], A3:[86,15], H8:[83,26]}),
        frame('H8',{H8:[91,27], A4:[90,32], A1:[96,33]})
      ],
      secondQuestion: 'Where can yellow finish the move if the winger stays higher and the fullback has to chase the overlap?',
      why: 'Red #11 recovers toward the overlapping runner instead of crowding yellow #7. The fullback can stay connected to the center backs while #11 meets the pass on the outside.',
      adjustment: 'Leave the winger available for a counter',
      trade: 'Red #11 can become a forward outlet if the ball is won. With no second defender on that side, yellow #2 gets beyond the fullback and finds #8 running inside.',
      watch: 'See whether the wide forward ends level with the back line as a fullback overlaps. That recovery protects the relationship between center back and fullback.',
      example: 'UEFA’s report on Inter’s 2010 final against Bayern noted Samuel Eto’o’s frequent work in midfield, including duels that were unusual for an out-and-out striker.',
      reference: 'interFinal'
    },
    {
      title: 'Beyond the wave', topic: 'Direct build-up onto a midfield target', phase: 'Build-up', side: 'H',
      field: 'deep', setup: { H1:[11,34], H9:[58,35], H8:[54,24], H11:[57,61], A4:[64,31], A9:[25,33], A6:[45,30], H6:[29,30], A10:[36,34] }, ball: 'H4',
      focus: 'Track yellow #8 as both red midfielders move toward the out ball.',
      question: 'Where can yellow land the first ball over the press?',
      build: [
        frame('H5',{H5:[20,46], A9:[23,40], A10:[29,43], H8:[55,26]}),
        frame('H4',{H4:[18,23], A10:[24,32], A6:[36,28], H8:[55,25], H7:[43,12]}),
        frame('H1',{H1:[12,33], A9:[20,37], A10:[23,30], A8:[40,40], H8:[56,23], H7:[49,12]})
      ],
      finish: [
        frame('H8',{H8:[60,23], H9:[61,36], A4:[63,31], A3:[64,14]}),
        frame('H7',{H7:[55,11], A11:[45,9]})
      ],
      alternate: [
        frame('H1',{A4:[57,25], A6:[42,28], H8:[55,25], H11:[60,60]}),
        frame('H11',{H11:[64,61], A2:[65,53], H3:[34,59]})
      ],
      secondQuestion: 'Where should the long ball land if a defender steps ahead of the midfield target?',
      why: 'The deep passes draw red’s midfield forward while yellow #8 stays high enough to receive beyond it. Yellow’s keeper can now bypass the press with one angled ball.',
      adjustment: 'Send a center back into the aerial duel',
      trade: 'Red #4 can challenge the target earlier by stepping out. That leaves less cover alongside red #2, opening a wider landing zone for yellow #11.',
      watch: 'When a goalkeeper shapes long, check whether the target started in midfield or simply stayed high as a striker. An advanced midfielder can create a different aerial matchup.',
      example: 'UEFA’s 2017 Europa League final report records Manchester United directing an early long ball toward Marouane Fellaini to bypass Ajax’s pressing game.',
      reference: 'ajax'
    },
    {
      title: 'Face the goal', topic: 'Striker layoff into a forward-facing runner', phase: 'Transition', side: 'H',
      field: 'middle', setup: { H9:[62,32], H10:[52,42], H7:[56,9], A4:[68,30], A6:[55,31], A11:[52,13] }, ball: 'A8',
      focus: 'Watch yellow #10 accelerate as the striker checks toward the ball.',
      question: 'Where can yellow play first time without asking #9 to turn?',
      build: [
        frame('H6',{H6:[42,32], A8:[54,43], H10:[56,46]}),
        frame('H9',{H9:[57,31], A4:[63,30], H10:[59,40], H11:[57,58]}),
        frame('H9',{H9:[57,32], A4:[61,30], H10:[62,42], A5:[73,45], H7:[61,8], H11:[62,58]})
      ],
      finish: [
        frame('H10',{H10:[67,41], A5:[72,45], A4:[63,31]}),
        frame('H11',{H11:[72,58], A2:[74,55]})
      ],
      alternate: [
        frame('H9',{A5:[65,41], A4:[65,29], H7:[60,11], H10:[62,41]}),
        frame('H7',{H7:[66,9], A3:[70,15]})
      ],
      secondQuestion: 'Where can the striker redirect the ball if a center back protects the layoff runner?',
      why: 'Yellow #9 checks short and fixes the nearest center back with their back to goal. The delivery to #10 moves the next action onto a runner who is already facing forward.',
      adjustment: 'Drop a defender onto the runner',
      trade: 'Red #5 can block the central layoff while #4 stays close to #9. The deeper cover has shifted centrally, opening a pass wide to #7.',
      watch: 'Track the runner before the striker touches the ball. A planned layoff has the third player moving early enough to receive on the front foot.',
      example: 'UEFA illustrated an Inter goal against Bayern in the 2010 final as a swift combination involving the direct outlet and supporting players.',
      reference: 'interFinal'
    },
    {
      title: 'The far shoulder', topic: 'Weak-side runner against a narrow defense', phase: 'Final third', side: 'H',
      field: 'attack', setup: { H7:[78,9], H9:[86,31], H11:[82,59], H10:[72,41], A2:[85,53], A3:[81,13] }, ball: 'H6',
      focus: 'Watch yellow #11 while the defenders turn toward the flank.',
      question: 'Where can the first cross reach a runner outside the defender’s field of view?',
      build: [
        frame('H2',{H2:[65,8], H7:[81,9], A11:[72,13]}),
        frame('H7',{H7:[83,10], H9:[87,28], A4:[90,30], H11:[85,58]}),
        frame('H7',{H7:[86,12], H9:[90,27], A2:[87,51], H11:[87,57], H10:[78,39]})
      ],
      finish: [
        frame('H11',{H11:[93,50], A2:[89,52], A5:[90,42], A1:[95,33]}),
        frame('H10',{H10:[84,38], A6:[82,33]})
      ],
      alternate: [
        frame('H7',{A2:[92,52], A5:[90,42], H10:[77,40], H11:[88,56]}),
        frame('H10',{H10:[80,37], A6:[80,32], H9:[90,26]})
      ],
      secondQuestion: 'Where can the crosser look once the far-side defender drops into the runner’s path?',
      why: 'The early run from #9 fixes the central defender and attracts the keeper’s attention. Yellow #11 accelerates from the far defender’s blind side so the cross can travel beyond the first group.',
      adjustment: 'Drop the far fullback earlier',
      trade: 'Red #2 gets between #11 and goal and can now defend the cross. Yellow #10 can offer a lower delivery behind the bodies moving toward goal.',
      watch: 'Follow the far defender’s head just before a cross. The dangerous runner arrives from behind the shoulder while that defender is still looking at the passer.',
      example: 'Cristiano Ronaldo’s extra-time header in Mourinho’s 2011 Copa del Rey final win followed a flank combination involving Marcelo and Ángel Di María.',
      reference: 'madrid'
    },
    // Level 3. Read the counter plan chosen for a specific opponent.
    {
      title: 'Who owns the pocket', topic: 'Passing a dropping playmaker between lines', phase: 'Out of possession', side: 'A',
      field: 'attack', setup: { H6:[66,34], H10:[76,33], H9:[86,37], A6:[78,38], A4:[86,29], A8:[71,45], A9:[63,41], A2:[86,57] }, ball: 'H4',
      focus: 'Follow red #6 and #4 as the yellow playmaker comes toward midfield.',
      question: 'Where are red set to receive the intercepted pass to the dropping playmaker?',
      build: [
        frame('H6',{H6:[66,34], H10:[74,33], A6:[75,36], A4:[86,30]}),
        frame('H5',{H5:[55,47], H10:[72,34], A8:[69,45], A6:[73,38], H9:[86,38]}),
        frame('H6',{H6:[64,34], H10:[73,34], A6:[78,38], A4:[85,28], H7:[78,8]})
      ],
      finish: [
        frame('A6',{A6:[71,34], H10:[75,35], A4:[85,29], A8:[68,43]}),
        frame('A7',{A7:[67,57], H3:[60,58]})
      ],
      alternate: [
        frame('H6',{A4:[74,31], A6:[71,39], H9:[86,36], H10:[72,33]}),
        frame('H9',{H9:[90,35], A5:[88,45], A4:[77,32]})
      ],
      secondQuestion: 'Where can yellow play if the center back follows the playmaker into midfield?',
      why: 'Red #6 takes responsibility for the dropping #10 while the center back stays on the line. That keeps red connected and lets #6 step in as the ball leaves the passer.',
      adjustment: 'Have the center back follow the drop',
      trade: 'Red #4 can get tighter to #10 before the pass. It leaves a runway on the other side of #4 for yellow #9 to attack.',
      watch: 'When a playmaker comes short, count how many defenders move with them. A handoff is visible when one midfielder closes and the center back immediately checks the runner behind.',
      example: 'In his account of Inter’s 2010 semifinal first leg against Barcelona, Mourinho explains how his team planned around Lionel Messi’s movement into central space.',
      reference: 'inter'
    },
    {
      title: 'The open hip', topic: 'Wingback release after a center-back exchange', phase: 'Build-up', side: 'H',
      field: 'flank', setup: { H4:[33,19], H5:[28,33], H3:[35,51], H2:[50,7], A9:[35,30], A11:[46,16], A10:[47,27] }, ball: 'H3',
      focus: 'Follow red #11 as yellow exchange the ball across three center backs.',
      question: 'Where can yellow receive outside the press after the near center back opens up?',
      build: [
        frame('H5',{H5:[30,34], A9:[36,34], A10:[42,28]}),
        frame('H4',{H4:[36,20], A11:[43,17], H2:[51,7]}),
        frame('H4',{H4:[38,19], A11:[43,21], H8:[47,28], H2:[53,7], A3:[65,14]})
      ],
      finish: [
        frame('H2',{H2:[58,7], A11:[45,17], A3:[65,12], H7:[63,19]}),
        frame('H7',{H7:[66,17], A3:[65,13], A4:[71,25]})
      ],
      alternate: [
        frame('H4',{A11:[49,12], A10:[44,29], H8:[46,25], H2:[54,7]}),
        frame('H8',{H8:[49,29], A6:[56,32], H7:[61,18]})
      ],
      secondQuestion: 'Where can yellow receive if red refuse to leave their wingback exposed?',
      why: 'The center-back exchange pulls the first presser sideways and leaves the red winger deciding when to jump. Yellow #4 can use their open body position to find #2 outside that jump.',
      adjustment: 'Keep the wide presser with the wingback',
      trade: 'Red #11 stays in reach of #2 and makes the diagonal look unsafe. That frees the inside receiver once #10 is occupied by the central pivot.',
      watch: 'Look for the receiving center back opening their hips before the return pass arrives. That preparation can reveal an early switch to the high wingback.',
      example: 'Mourinho’s Roma regularly used three center backs and wingbacks in their run to the 2022 Conference League title.',
      reference: 'romaTeam'
    },
    {
      title: 'Across the handoff', topic: 'Back-five cover against an underlap', phase: 'Out of possession', side: 'H',
      field: 'box', setup: { H2:[16,13], H6:[24,24], H4:[15,24], H8:[24,43], A11:[26,7], A10:[28,20], A9:[20,35], A6:[45,34] }, ball: 'A3',
      focus: 'Track yellow #2, #4 and #6 once the red midfielder runs inside the winger.',
      question: 'Where is yellow set to cut out the underlapping pass?',
      build: [
        frame('A11',{A11:[23,8], A10:[26,19], H2:[18,13], H6:[24,21]}),
        frame('A11',{A11:[19,7], A10:[22,19], H2:[16,12], H4:[15,22], H6:[23,21]}),
        frame('A11',{A11:[16,7], A10:[17,18], H2:[14,11], H4:[14,23], H6:[22,23], A7:[20,62]})
      ],
      finish: [
        frame('H4',{H4:[15,18], A10:[17,21], H2:[13,11], H6:[21,24]}),
        frame('H8',{H8:[26,43], A8:[33,42]})
      ],
      alternate: [
        frame('A11',{A11:[14,8], A10:[19,20], H2:[15,11], H4:[14,23], A7:[18,59]}),
        frame('A7',{A7:[13,56], H3:[14,51], H5:[14,43]})
      ],
      secondQuestion: 'Where can red deliver if the inside runner checks their run and the winger has time to cross?',
      why: 'Yellow #2 closes the winger while #6 stays inside to discourage the pullback. Yellow #4 can then step into the underlap lane because the other defenders have preserved cover.',
      adjustment: 'Delay the underlap and cross early',
      trade: 'Red #10 keeps the defender’s eyes on the inside route. Leaving the ball wide gives the winger time to deliver beyond the first zone to #7.',
      watch: 'When you see a wingback step out, identify which adjacent center back moves with them. Good handoffs separate the ball, inside channel and far post into different jobs.',
      example: 'Roma fell into a compact shape late in the 2022 Conference League final and retained the lead against Feyenoord’s pressure.',
      reference: 'roma'
    },
    {
      title: 'The second delivery', topic: 'Short corner into a different crossing angle', phase: 'Set pieces', side: 'H',
      field: 'restart', setup: { H7:[97,5], H8:[91,13], H4:[86,31], H10:[76,45], A11:[87,12], H9:[90,36], H5:[73,42], H11:[93,59], A3:[83,12] }, ball: 'H7',
      focus: 'Watch yellow #10 while two defenders leave the box to deal with the short corner.',
      question: 'Where can the short receiver find an unmarked target behind the first crowd?',
      build: [
        frame('H7',{H8:[93,13], A11:[90,11], H4:[87,31]}),
        frame('H8',{H8:[92,15], A11:[90,13], A10:[88,22], H10:[81,45]}),
        frame('H8',{H8:[89,17], A11:[92,12], A10:[86,22], H4:[87,30], H10:[83,45]})
      ],
      finish: [
        frame('H10',{H10:[88,48], A5:[91,43], H9:[89,32], A1:[95,34]}),
        frame('H4',{H4:[93,31], A4:[92,27]})
      ],
      alternate: [
        frame('H8',{A6:[86,43], A11:[89,15], H6:[72,26], H7:[94,8]}),
        frame('H6',{H6:[76,25], A8:[79,38], H4:[88,31]})
      ],
      secondQuestion: 'Where can yellow reset the delivery if red keep a defender near the late runner?',
      why: 'Yellow #8 brings two defenders closer to the corner and moves the delivery away from the goal line. The diagonal can now find #10 beyond the group that shifted toward the first ball.',
      adjustment: 'Keep a defender in the far receiving pocket',
      trade: 'Red #10 guards the cutback receiver and forces yellow to play away from goal. Returning to #6 gives yellow a new delivery angle while the box resets.',
      watch: 'Look at who leaves the edge as the short corner is played. The useful second delivery usually exploits the job vacated by the second defender to go out.',
      example: 'John Terry’s late header from a corner settled Chelsea’s 2005 tie against Barcelona and prompted Mourinho to use his planned substitution for defense.',
      reference: 'terry'
    },
    {
      title: 'An extra passer', topic: 'Goalkeeper as the switch against man-oriented pressure', phase: 'Build-up', side: 'H',
      field: 'deep', setup: { H1:[12,34], H3:[26,59], H4:[28,22], H5:[26,45], A9:[25,35], A7:[34,56], A10:[32,24], H8:[34,17], H11:[38,61] }, ball: 'H4',
      focus: 'Watch which red player has to leave their mark when the keeper receives.',
      question: 'Where can yellow receive once the keeper has drawn the nearest forward?',
      build: [
        frame('H5',{H5:[24,47], A7:[33,54], A9:[24,41]}),
        frame('H4',{H4:[25,22], A10:[31,24], A9:[24,35]}),
        frame('H1',{H1:[12,34], A9:[19,37], A10:[27,25], A7:[33,50], H3:[27,60]})
      ],
      finish: [
        frame('H3',{H3:[31,61], A7:[34,53], H11:[39,58]}),
        frame('H11',{H11:[44,60], A2:[64,53]})
      ],
      alternate: [
        frame('H1',{A9:[20,34], A7:[27,56], A10:[31,22], H6:[27,31]}),
        frame('H6',{H6:[34,27], A6:[48,29], H8:[41,23]})
      ],
      secondQuestion: 'Where can the keeper play if red’s wide forward commits to the fullback before the delivery?',
      why: 'Yellow use the goalkeeper to draw the only red forward who can reach the switch. That frees #3 outside the direct man-oriented assignments.',
      adjustment: 'Commit the wide forward to the outlet',
      trade: 'Red #7 closes the free fullback earlier. That leaves an inside ball to #6 if the keeper can play beyond the first presser.',
      watch: 'Once the goalkeeper has the ball, find the player who left a matchup to press. The newly vacant assignment is more revealing than the original shape.',
      example: 'Against Ajax’s pressure in 2017, Mourinho chose to send Manchester United’s build-up beyond the pressing zone rather than make each short matchup a contest.',
      reference: 'ajax'
    },
    {
      title: 'Inside the defender', topic: 'Diagonal winger run after a forward drags a marker', phase: 'Transition', side: 'H',
      field: 'break', setup: { H9:[61,26], H7:[55,8], H10:[51,33], A4:[66,26], A3:[53,13], A10:[43,22], A6:[51,28] }, ball: 'A8',
      focus: 'Track yellow #7 and the center back who follows #9 toward the flank.',
      question: 'Where can yellow release the winger once the center back follows the striker out?',
      build: [
        frame('H8',{H8:[48,22], H9:[61,21], A4:[67,25], H7:[57,11]}),
        frame('H10',{H10:[54,32], H9:[63,18], A4:[65,21], H7:[59,14]}),
        frame('H10',{H10:[56,33], H9:[64,16], A4:[66,18], H7:[62,22], A5:[72,43]})
      ],
      finish: [
        frame('H7',{H7:[71,27], A4:[68,20], A5:[72,40], H9:[67,14]}),
        frame('H9',{H9:[76,16], A3:[65,13]})
      ],
      alternate: [
        frame('H10',{A4:[68,28], A3:[60,15], H7:[62,23], H11:[61,60]}),
        frame('H11',{H11:[69,61], A5:[71,43], H3:[45,57]})
      ],
      secondQuestion: 'Where is the outlet if red pass the striker on and keep the center back in the channel?',
      why: 'Yellow #9 draws red #4 toward the flank while #7 runs across that defender’s blind side. The pass into the inside channel takes advantage of the two opposing runs.',
      adjustment: 'Hand the striker to the fullback',
      trade: 'Red #4 can stay in the inside channel and protect #7’s run. The red line remains narrow and yellow #11 can receive the early switch.',
      watch: 'Follow the center back rather than the striker. The attacking cue is the marker’s first step outward and the winger starting inside it.',
      example: 'Mourinho’s Spurs used Harry Kane’s movement and runners such as Son to attack the space behind Arsenal’s advancing defenders in their December 2020 derby.',
      reference: 'spurs'
    },
    {
      title: 'Left out of view', topic: 'Diagonal switch against ball-side compression', phase: 'Out of possession', side: 'A',
      field: 'flank', setup: { H11:[62,62], A7:[57,54], A2:[71,57], A8:[54,37], H10:[49,40] }, ball: 'H4',
      focus: 'Track the far red wide midfielder as the ball-side group moves out.',
      question: 'Where can yellow receive before the defense gets back across?',
      build: [
        frame('H2',{H2:[43,8], A11:[45,13], A7:[55,45], A8:[51,35]}),
        frame('H7',{H7:[53,9], A11:[49,12], A6:[50,25], A7:[50,43]}),
        frame('H2',{H2:[45,9], A7:[49,38], A2:[68,51], H11:[62,62], H10:[50,42]})
      ],
      finish: [
        frame('H11',{H11:[66,62], A7:[52,47], A2:[68,54], H3:[38,61]}),
        frame('H10',{H10:[63,43], A8:[56,37]})
      ],
      alternate: [
        frame('H2',{A7:[52,53], A2:[69,58], A8:[52,34], H10:[52,43]}),
        frame('H10',{H10:[57,43], A6:[50,28], H11:[65,62]})
      ],
      secondQuestion: 'Where can yellow receive if the far wide midfielder holds their flank?',
      why: 'The press pulls red #7 inward before the ball leaves yellow’s near flank. A fast diagonal reaches #11 on the far touchline before the wide midfielder can close the gap.',
      adjustment: 'Leave the far wide midfielder available',
      trade: 'Red #7 can arrive with a switch and help the fullback. The larger distance to red #8 gives yellow #10 a pass inside the wide defender.',
      watch: 'When a team presses wide, check where the far winger is standing before the switch. If the wide defender cannot get there while the ball travels, the block has shifted too aggressively.',
      example: 'Chelsea drew Mourinho’s Tottenham wide in December 2019 and then used diagonal passes to find space on the opposite side.',
      reference: 'spursSwitch'
    },
    {
      title: 'The loose rebound', topic: 'Protect the second ball before counterpressing', phase: 'Transition', side: 'H',
      field: 'middle', setup: { H9:[69,31], H10:[61,44], H8:[56,31], H6:[49,36], A4:[72,34], A6:[63,36], A7:[56,15], A8:[56,45], A11:[50,14] }, ball: 'H5',
      focus: 'Watch yellow #6 and #8 move under the long ball without joining the aerial duel.',
      question: 'Where can yellow collect the first clearance after the defender wins the header?',
      build: [
        frame('H4',{H4:[27,24], H6:[50,35], H8:[57,30], A6:[62,37]}),
        frame('H9',{H9:[70,31], A4:[73,34], H8:[59,29], H6:[52,35]}),
        frame('A4',{A4:[72,34], H9:[68,30], H8:[62,29], H6:[55,36], A7:[59,16]})
      ],
      finish: [
        frame('H8',{H8:[64,32], A6:[63,39], H6:[55,35]}),
        frame('H10',{H10:[67,47], H9:[72,30]})
      ],
      alternate: [
        frame('A4',{A7:[61,14], A6:[65,37], H8:[63,31], H6:[55,35]}),
        frame('A7',{A7:[59,14], H7:[56,8], H2:[40,10]})
      ],
      secondQuestion: 'Where can the defender direct the clearance if the yellow midfielders have sealed the center?',
      why: 'Yellow #8 arrives between the duel and red’s short outlet while #6 stays deeper. This lets the team collect the rebound without putting both midfielders past the ball.',
      adjustment: 'Direct the clearance away from the crowd',
      trade: 'Red can avoid the two yellow midfielders by finding #7 outside. That trades a direct counter through the middle for a wider reception with the touchline close.',
      watch: 'At a long ball, look for two support lines beneath it before the first jump. If both midfielders end up under the same header, there is no spare player to secure the clearance.',
      example: 'The UEFA technical report noted that Mourinho’s United profited from long deliveries to Fellaini and the pressure those balls put on Ajax’s next action.',
      reference: 'ajax'
    },
    // Level 4. Choose the available risk for the score, clock, and opposition.
    {
      title: 'Four minutes left', topic: 'Protect the six-yard box while leading', phase: 'Game management', side: 'H',
      field: 'box', setup: { H1:[6,34], H2:[12,17], H5:[11,43], H3:[13,53], H8:[22,41], A7:[15,61], A9:[18,37], A6:[44,33] }, ball: 'A6',
      focus: 'With yellow one up in the 86th minute, track #5 and #8 as red move both forwards into the box.',
      question: 'Where can yellow make the first defensive contact if red try to force the cross?',
      build: [
        frame('A8',{A8:[30,46], H8:[22,42], H5:[11,42]}),
        frame('A7',{A7:[14,60], H3:[13,52], A9:[14,39], A11:[17,15]}),
        frame('A7',{A7:[10,61], H3:[12,54], H5:[10,41], H8:[21,42], A9:[14,38]})
      ],
      finish: [
        frame('H5',{H5:[10,37], A9:[15,38], H1:[5,34], H4:[12,25]}),
        frame('H2',{H2:[17,17], A11:[20,15]})
      ],
      alternate: [
        frame('A7',{A8:[28,48], H8:[21,40], H5:[10,41], A9:[13,38]}),
        frame('A8',{A8:[24,47], H8:[22,40], H3:[14,54]})
      ],
      secondQuestion: 'Where can red keep the attack alive by turning down the cross?',
      why: 'Yellow #5 stays between the runner and goal while #8 screens the pullback. The deeper line protects the most dangerous contact and leaves yellow a defender free to clear.',
      adjustment: 'Recycle to the edge',
      trade: 'Red #8 can keep possession beyond the crowded box. That costs the chance to cross before yellow reset, and the extra touch gives yellow’s midfield time to step.',
      watch: 'Look for whether the leader is conceding the first delivery or the first contact. A deep block can look passive while still controlling where the cross will land.',
      example: 'Mourinho’s Roma defended deeper as Feyenoord pushed late for an equalizer in the 2022 Conference League final.',
      reference: 'roma'
    },
    {
      title: 'An extra forward', topic: 'Three-forward overload when chasing a goal', phase: 'Game management', side: 'H',
      field: 'attack', setup: { H7:[78,7], H9:[86,29], H10:[83,37], H11:[87,57], H6:[65,34], A5:[88,44], A2:[84,54], A9:[66,40], A4:[88,24] }, ball: 'H4',
      focus: 'With yellow needing one goal late, watch the extra forward #10 join the two attackers already in the box.',
      question: 'Where can the wide delivery find the attacker freed by the extra center-forward threat?',
      build: [
        frame('H6',{H6:[65,34], H10:[84,36], A6:[79,34]}),
        frame('H2',{H2:[71,8], H9:[88,28], H10:[86,36], A5:[89,42]}),
        frame('H7',{H7:[86,10], H9:[90,27], H10:[89,37], A4:[93,26], A5:[91,39], H11:[89,56]})
      ],
      finish: [
        frame('H11',{H11:[94,52], A2:[89,58], H10:[91,37], A1:[96,35]}),
        frame('H10',{H10:[93,39], A5:[92,44]})
      ],
      alternate: [
        frame('H7',{A2:[92,52], A5:[91,43], A4:[93,26], H6:[76,34], H8:[67,25]}),
        frame('H6',{H6:[80,32], A6:[84,36], H10:[89,40]})
      ],
      secondQuestion: 'Where can yellow keep the chance alive if red mark all three forwards deeper?',
      why: 'Yellow #9 and the extra #10 commit separate center backs, with #11 attacking beyond them. The three-forward risk buys an extra target at a time when a sideways reset alone cannot change the score.',
      adjustment: 'Drop the far fullback into a third marking job',
      trade: 'Red #2 gets to #11 earlier and the box becomes harder to hit directly. The price is less pressure on yellow #6, who can receive in front of the line while #8 protects behind.',
      watch: 'After a late attacking substitution, count the forward occupations and who supports underneath. A real overload has separate targets and someone prepared for the next clearance.',
      example: 'Mourinho said Chelsea used three forwards while searching for the goal that knocked out Paris Saint-Germain in 2014. Substitute Demba Ba supplied that goal.',
      reference: 'paris'
    },
    {
      title: 'The last crossing window', topic: 'Selective overlap in extra time', phase: 'Game management', side: 'H',
      field: 'attack', setup: { H2:[69,9], H7:[77,19], H9:[84,32], H11:[85,58], A3:[82,15], A4:[88,29], H6:[62,35], A11:[74,12], H10:[72,43], A2:[82,54] }, ball: 'H4',
      focus: 'With the score level in extra time, track which fullback remains behind the ball when yellow #7 checks short.',
      question: 'Where can yellow find their first clean receiving angle without sending both fullbacks forward?',
      build: [
        frame('H6',{H6:[64,34], H3:[60,57], H2:[72,8]}),
        frame('H7',{H7:[76,15], A3:[79,16], H2:[77,7], H9:[87,32]}),
        frame('H7',{H7:[77,15], H2:[81,7], A3:[80,17], H3:[59,57], A6:[75,33]})
      ],
      finish: [
        frame('H2',{H2:[88,7], A3:[82,13], H9:[87,32], H6:[63,34]}),
        frame('H9',{H9:[94,32], A4:[92,28], A1:[97,34]})
      ],
      alternate: [
        frame('H7',{A3:[87,10], A6:[80,24], H2:[82,7], H6:[65,35]}),
        frame('H6',{H6:[68,37], H3:[59,57], H7:[79,15]})
      ],
      secondQuestion: 'Where can yellow reset if the red fullback starts tracking the overlap before it arrives?',
      why: 'Yellow #7 draws the defender off the line and #2 runs outside on the next touch. With #3 holding, yellow can attack a brief crossing window while preserving a route to recover on the other side.',
      adjustment: 'Track the overlap before it starts',
      trade: 'Red #3 can arrive in the crossing position, and the midfielder covers #7 inside. A square pass to #6 lets yellow retain the ball and wait for another chance.',
      watch: 'In extra time, look for a fullback’s rare high run after several conservative possessions. If the opposite fullback holds, the attack can be selective without leaving both channels exposed.',
      example: 'Mourinho’s Real Madrid won the 2011 Copa del Rey final in extra time after a flank combination led to Cristiano Ronaldo’s header.',
      reference: 'madrid'
    },
    {
      title: 'A different late job', topic: 'Fresh link player against a missing pivot', phase: 'Game management', side: 'H',
      field: 'break', setup: { H10:[44,38], H9:[57,34], H7:[51,9], H11:[50,59], A6:[44,33], A9:[32,34], H6:[40,31], A10:[44,23] }, ball: 'A8',
      focus: 'Yellow lead after 70 minutes. Watch the fresh #10 as red send a midfielder forward to join their striker.',
      question: 'Where can yellow play their first forward pass through the space red have vacated?',
      build: [
        frame('A9',{A9:[28,35], A6:[37,36], H10:[46,37], H6:[41,32]}),
        frame('H5',{H5:[30,41], A8:[43,42], A6:[36,37], H10:[50,37]}),
        frame('H6',{H6:[43,33], H10:[53,37], H9:[60,33], A4:[71,27], A5:[72,43]})
      ],
      finish: [
        frame('H10',{H10:[58,34], H9:[65,32], A6:[41,36], A5:[69,41]}),
        frame('H7',{H7:[66,12], A3:[63,15]})
      ],
      alternate: [
        frame('H6',{A6:[50,34], A8:[45,46], H10:[53,38], H11:[54,59]}),
        frame('H11',{H11:[60,60], A2:[65,53], H3:[39,57]})
      ],
      secondQuestion: 'Where can yellow break if red keep a midfielder between the ball and the fresh attacker?',
      why: 'Red send a midfielder beyond the ball and leave #10 room to turn on the counter. Yellow keep a fresh passer available to exploit that space instead of relying on the striker to race two center backs alone.',
      adjustment: 'Keep a midfielder under the attack',
      trade: 'Red #6 can disrupt the immediate pass into #10. That makes red’s pursuit of an equalizer less dense and sends the yellow break toward #11 outside.',
      watch: 'After an opponent adds a forward, see who now protects against the first pass after losing the ball. The leading side may only need one fresh player to use that gap.',
      example: 'In the 2004 final, Monaco introduced Shabani Nonda while trailing, and Mourinho’s substitute Dmitri Alenichev contributed to Porto’s two later counterattacking goals.',
      reference: 'porto'
    },
    {
      title: 'After the goal', topic: 'Late defensive substitution and near-post cover', phase: 'Game management', side: 'H',
      field: 'box', setup: { H4:[12,24], H5:[12,32], H3:[12,51], H6:[20,24], A11:[25,8], A10:[29,22], A9:[19,34], A6:[44,34], H7:[22,13] }, ball: 'A3',
      focus: 'After yellow take the lead, watch the fresh #5 fill the middle as the first center back moves toward the ball.',
      question: 'Where can the wide center back contest the first delivery without leaving the central runner free?',
      build: [
        frame('A11',{A11:[24,8], H2:[17,12], H4:[14,24], H5:[12,33]}),
        frame('A11',{A11:[17,6], H2:[14,11], H4:[13,21], H5:[12,31], A9:[17,34]}),
        frame('A11',{A11:[13,7], H4:[10,21], H5:[11,32], H6:[20,24], A10:[25,19], A9:[14,35]})
      ],
      finish: [
        frame('H4',{H4:[9,20], H5:[11,33], A9:[15,35], H2:[11,12]}),
        frame('H7',{H7:[27,10], A3:[43,12]})
      ],
      alternate: [
        frame('A11',{A10:[28,22], H6:[19,23], H4:[10,21], H5:[11,31]}),
        frame('A10',{A10:[27,23], H6:[21,22], A6:[42,34]})
      ],
      secondQuestion: 'Where can red receive if the winger cuts the ball back before it reaches the packed box?',
      why: 'Yellow #5 protects the striker centrally, allowing #4 to attack the near-post lane. The defensive substitution changes who can step without creating a central vacancy.',
      adjustment: 'Set the ball back to the edge',
      trade: 'Red #10 can receive outside the added defender rather than crossing through that player’s zone. Yellow still have time to push up because the pass travels away from goal.',
      watch: 'After a late defensive change, look for a newly free player in the center of the last line. That spare should make an adjacent defender more willing to leave the line.',
      example: 'Mourinho said he moved Robert Huth into defense after John Terry’s 2005 goal against Barcelona, having been about to use Huth as a forward.',
      reference: 'terry'
    },
    {
      title: 'The press at eighty', topic: 'A high regain after an attacking substitution', phase: 'Game management', side: 'H',
      field: 'attack', setup: { H8:[75,23], H7:[83,9], H9:[88,34], H10:[79,37], A4:[88,25], A6:[80,30], A11:[69,56], A10:[72,28], A2:[86,58] }, ball: 'A1',
      focus: 'Yellow need a goal late. Track the fresh #7 and the midfielder behind the first presser as red set up a short exit.',
      question: 'Where is yellow’s second presser positioned to recover a forced short pass?',
      build: [
        frame('A5',{A5:[88,44], H9:[90,37], H10:[81,42], H8:[75,24]}),
        frame('A1',{A1:[94,34], H9:[92,36], H7:[85,11], H8:[76,24]}),
        frame('A4',{A4:[86,26], H7:[84,16], H9:[89,35], H8:[78,24], A6:[78,34]})
      ],
      finish: [
        frame('H8',{H8:[81,27], H7:[86,19], A6:[78,34], H10:[81,39]}),
        frame('H10',{H10:[85,39], H9:[90,34], A5:[89,45]})
      ],
      alternate: [
        frame('A1',{A1:[95,34], H9:[90,36], A11:[69,58], H3:[62,56]}),
        frame('A11',{A11:[65,60], H3:[61,54], H6:[57,39]})
      ],
      secondQuestion: 'Where can red escape once the keeper offers a way out of the pressure?',
      why: 'Yellow #7 takes the center back’s outside option while #9 screens the return across goal. Yellow #8 steps into the forced inside pass, accepting that the team must protect a longer ball behind them.',
      adjustment: 'Use the keeper and go long',
      trade: 'Red can bypass several high pressers and give #11 a chance to face forward. The longer delivery takes time and gives yellow’s deeper players one chance to turn and recover.',
      watch: 'After an attacking substitution, see whether the new forward initiates a press or merely waits upfield. A deliberate late gamble has midfield support close enough to win the next pass.',
      example: 'Roma applied greater first-half pressure while chasing the first-leg deficit against Feyenoord in 2023, then used attacking substitutes as the match went to extra time.',
      reference: 'romaChase'
    },
    {
      title: 'Guard the aggregate', topic: 'Closing a central overload from a compact block', phase: 'Game management', side: 'A',
      field: 'attack', setup: { H11:[88,59], H9:[88,34], H10:[83,45], H8:[76,27], A5:[90,40], A4:[91,28], A2:[91,52], A6:[80,35], A10:[71,25] }, ball: 'H5',
      focus: 'Red lead on aggregate in the 89th minute. Watch red #5 and #2 as yellow add another runner between the lines.',
      question: 'Where does the spare defender meet the cross after the first runner has been handed off?',
      build: [
        frame('H3',{H3:[69,60], H10:[83,45], A2:[88,53], A6:[80,37]}),
        frame('H11',{H11:[89,58], H9:[90,32], A4:[92,27], A2:[89,52]}),
        frame('H11',{H11:[93,56], H10:[87,43], A5:[90,39], A2:[91,49], H8:[78,26]})
      ],
      finish: [
        frame('A5',{A5:[88,37], H10:[87,43], A2:[89,49], H9:[91,32]}),
        frame('A6',{A6:[79,34], H8:[77,26]})
      ],
      alternate: [
        frame('H11',{A2:[91,50], A5:[90,39], H8:[76,25], H10:[87,44]}),
        frame('H8',{H8:[78,23], A6:[82,34], H7:[81,8]})
      ],
      secondQuestion: 'Where can yellow receive if they keep the ball outside the back line instead of crossing immediately?',
      why: 'Red #2 takes the additional near-side runner and leaves #5 free in the center. Protecting the first contact matters more than chasing the crosser with two players in this score state.',
      adjustment: 'Pull the ball away from the box',
      trade: 'Yellow keep possession and give their far midfielder a cleaner look from outside the crowd. The diagonal also gives red time to expand a few steps and preserve cover in front of goal.',
      watch: 'Look for the defender who stays between the two central threats as the other players shift. That spare player is a better clue to control than the defending team’s possession total.',
      example: 'UEFA’s report on Mourinho’s Inter describes a side comfortable without possession and quick to regain its defensive block after losing the ball.',
      reference: 'interFinal'
    },
    {
      title: 'Get the ball out', topic: 'Defensive-corner escape with the lead', phase: 'Set pieces', side: 'H',
      field: 'box', setup: { H11:[26,59], H7:[30,11], H5:[14,45], H6:[23,41], H9:[30,34], A7:[4,64], A9:[11,43], A8:[23,50], A3:[32,18], H8:[27,45], H10:[32,29] }, ball: 'A7',
      focus: 'With yellow protecting a lead, watch #11 and #7 stay available on opposite sides of the corner crowd.',
      question: 'Where can yellow get the first controlled contact beyond the immediate aerial duel?',
      build: [
        frame('A7',{H5:[13,44], H6:[20,44], A9:[11,42], A8:[22,49]}),
        frame('H5',{H5:[12,42], A9:[10,44], H11:[25,58], H7:[31,11]}),
        frame('H5',{H5:[13,43], A8:[21,46], H6:[19,41], H11:[25,58], H9:[32,34]})
      ],
      finish: [
        frame('H11',{H11:[29,59], A8:[23,48], A2:[41,55], H5:[14,42]}),
        frame('H9',{H9:[40,33], A4:[48,27]})
      ],
      alternate: [
        frame('H5',{A8:[26,54], A2:[34,56], H11:[26,60], H7:[31,14]}),
        frame('H7',{H7:[35,15], A3:[31,20], H6:[22,38]})
      ],
      secondQuestion: 'Which outlet remains if red surround the player on the side of the corner?',
      why: 'Yellow #5 uses the header to find #11 outside the area where red have numbers. Holding the wide outlet beforehand turns a clearance into a first touch yellow can keep.',
      adjustment: 'Keep two red players ready for the short clearance',
      trade: 'Red can arrive near #11 and prevent an easy exit down that flank. Moving both players over leaves the far outlet for #7 if the first defender can direct the header across the pitch.',
      watch: 'When a leading team defend a corner, check whether they retain a real outlet or merely leave someone upfield. A usable outlet is in the path of a controlled clearance and has a second option after receiving.',
      example: 'Mourinho’s Inter spent long periods without the ball in the 2010 final but remained able to move quickly into attack against Bayern.',
      reference: 'interFinal'
    }
  ].map(clip);
})();
