(() => {
  const markers = (side, points) => Object.fromEntries(points.map((point, i) => [side + (i + 1), point]));
  const field = (yellow, red) => ({ ...markers('H', yellow), ...markers('A', red) });

  const shapes = {
    mid: field(
      [[7,34],[26,8],[26,60],[22,23],[22,45],[38,28],[45,13],[38,41],[56,30],[54,44],[45,55]],
      [[95,34],[75,58],[73,11],[76,25],[77,43],[62,34],[59,57],[65,46],[47,35],[61,21],[57,8]]
    ),
    low: field(
      [[5,34],[13,13],[13,56],[14,24],[14,43],[24,25],[22,11],[24,42],[38,30],[34,44],[25,57]],
      [[93,34],[47,58],[47,10],[56,24],[56,45],[44,33],[25,63],[36,39],[20,34],[34,23],[24,6]]
    ),
    high: field(
      [[8,34],[65,8],[63,61],[50,22],[50,45],[64,35],[77,9],[74,25],[87,32],[80,46],[83,59]],
      [[96,34],[87,56],[84,14],[90,26],[90,42],[78,34],[76,57],[78,47],[64,28],[78,20],[74,11]]
    ),
    direct: field(
      [[7,34],[22,8],[22,59],[19,24],[19,44],[30,32],[39,10],[35,23],[54,34],[44,44],[42,58]],
      [[96,34],[69,55],[68,13],[72,25],[72,44],[53,29],[44,62],[48,40],[33,35],[41,24],[42,7]]
    ),
    counter: field(
      [[7,34],[30,8],[30,59],[27,23],[26,45],[41,29],[55,10],[46,21],[58,34],[48,43],[54,61]],
      [[94,34],[55,54],[56,15],[71,25],[72,43],[51,32],[41,62],[46,38],[32,34],[47,26],[42,8]]
    ),
    corner: field(
      [[7,34],[64,9],[64,58],[78,22],[76,45],[70,34],[97,4],[82,21],[87,30],[81,49],[89,58]],
      [[97,34],[89,56],[87,12],[92,25],[92,44],[86,36],[78,61],[83,40],[64,37],[87,26],[79,13]]
    ),
    wing: field(
      [[8,34],[47,8],[45,61],[32,19],[28,34],[35,48],[58,10],[46,29],[65,34],[52,44],[61,59]],
      [[94,34],[73,57],[72,13],[75,26],[78,43],[58,29],[52,55],[61,42],[39,36],[43,23],[52,15]]
    )
  };

  const sources = {
    classic: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/16/11/83/2161183_DOWNLOAD.pdf#page=32'],
    double: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/27/33/33/2273333_DOWNLOAD.pdf#page=33'],
    lisbon: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/13/86/55/2138655_DOWNLOAD.pdf#page=10'],
    counterReport: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/40/05/13/2400513_DOWNLOAD.pdf#page=30'],
    munich: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/022d-0e9438fe7342-f58ee9eb8583-1000--determined-atletico-hold-firm-to-oust-bayern/'],
    marseille: ['UEFA Technical Report', 'https://www.uefa.com/MultimediaFiles/Download/Publications/uefaorg/General/02/56/86/70/2568670_DOWNLOAD.pdf#page=11'],
    psv: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/0233-0e95bab7f874-fe21fab97a5b-1000--simeone-u-turn-pays-dividends-for-atletico/'],
    coach: ["Coaches’ Voice", 'https://learning.coachesvoice.com/atletico-madrid-diego-simeone-la-liga-real-madrid/'],
    anfield: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/025b-0ee802907580-c9c77f445752-1000--liverpool-2-3-atletico-aet-agg-2-4-llorente-double-sinks-ho/'],
    title: ['Atlético de Madrid', 'https://en.atleticodemadrid.com/noticias/atleti-wins-laliga-title-in-valladolid'],
    milan: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/0212-0e88d22f528d-d7d53d2863c2-1000--atletico-hit-milan-with-late-sucker-punch/'],
    dortmund: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/028c-1a9f3fcd31ab-260c627f347d-1000--atletico-de-madrid-2-1-dortmund-hosts-earn-narrow-first-leg/'],
    modernShape: ['UEFA', 'https://www.uefa.com/uefachampionsleague/news/0288-19b1a932170d-2ad29e93fd75-1000--champions-league-round-of-16-meet-the-teams/?n=%40'],
    dortmundChange: ['UEFA Performance Insights', 'https://www.uefa.com/uefachampionsleague/news/028c-1ab88d1dbff7-a3a7970115ff-1000--insights-in-game-management/'],
    inter: ['UEFA Technical Observers', 'https://www.uefa.com/uefachampionsleague/news/028a-1a3c5b285f71-0324ce81b993-1000--in-the-zone-inter-1-0-atletico-performance-analysis/'],
    interBlock: ['UEFA Performance Insights', 'https://www.uefa.com/uefachampionsleague/news/028a-1a3ff4bbce0b-2e94fa110758-1000--champions-league-performance-insights-inter-s-effective-/'],
    madrid: ['UEFA Performance Insights', 'https://www.uefa.com/uefachampionsleague/news/0297-1d4cff4faf46-df5ce08baebd-1000--champions-league-performance-insights-how-clever-atletico/'],
    madridChange: ['UEFA Performance Insights', 'https://www.uefa.com/uefachampionsleague/news/0297-1d39046c4c04-74191199b557-1000--champions-league-performance-insights-how-control-was-the-g/'],
    leverkusen: ['UEFA Technical Observers', 'https://www.uefa.com/uefachampionsleague/news/0295-1ce01a3f97f5-a8b443f7fbf3-1000--in-the-zone-how-atleti-bent-leverkusen-duel-to-their-will/']
  };

  const f = (ball, move = {}) => ({ move, ball });
  function clip(data) {
    const { shape, setup, ref, ...story } = data;
    const start = { ...shapes[shape], ...setup };
    const freeze = Object.assign({}, start, ...story.build.map(frame => frame.move));
    const first = story.finish[0];
    const answer = first.move[first.ball] ?? freeze[first.ball];
    const [source, url] = sources[ref];
    return { ...story, start, answer, source, url };
  }

  window.simeone = [
    // Level 1. Recognize one off-ball cue.
    {
      title: 'Four steps inside', topic: 'Narrow wide midfielder in a 4-4-2', phase: 'Out of possession', side: 'A',
      shape: 'mid', setup: { H4:[41,22], H6:[47,29], H2:[49,7], A11:[60,14], A9:[51,34], H9:[58,37] }, ball: 'H5',
      focus: 'Track red #11 while yellow pass back toward the center.',
      question: 'Where can red cut out the pass toward yellow’s inside midfielder?',
      build: [
        f('H4',{H4:[42,23], A11:[59,18], A10:[61,26]}),
        f('H2',{H2:[51,8], A11:[55,17], H6:[50,29]}),
        f('H4',{H4:[45,22], A11:[54,22], H6:[58,29], A10:[63,25]})
      ],
      finish: [
        f('A11',{A11:[52,26], H6:[58,30], A9:[51,35]}),
        f('A9',{A9:[47,36], H8:[41,43]})
      ],
      alternate: [
        f('H4',{A11:[55,13], A10:[63,24], H3:[30,60]}),
        f('H6',{H6:[65,38], A6:[63,34], H10:[56,43]})
      ],
      secondQuestion: 'Where can yellow receive through the block if the wide midfielder stays with the fullback?',
      why: 'Red #11 narrows off the fullback when the ball goes back inside. That movement puts a second body on the route to #6 without pulling red’s own center out of its shape.',
      adjustment: 'Hold the wide midfielder outside',
      trade: 'Red can close a return to #2 earlier. They lose the extra body inside, and yellow #6 can receive in front of the back four.',
      watch: 'As the ball moves back to a center back, watch whether the nearest wide midfielder follows the ball inside or stays on the touchline.',
      example: 'UEFA’s 2014/15 profile highlighted Atlético’s 4-4-2 with two screening midfielders and a compact block.',
      ref: 'double'
    },
    {
      title: 'The next stride', topic: 'Forward release into a fullback’s vacated channel', phase: 'Transition', side: 'H',
      shape: 'counter', setup: { H9:[59,38], A4:[67,25], A5:[67,42], A2:[48,53], H11:[58,61] }, ball: 'A8',
      focus: 'Watch yellow #11 stay outside the nearest center back as the ball turns over.',
      question: 'Where can yellow find their first forward reception after winning it?',
      build: [
        f('A6',{A6:[50,33], A2:[46,55], H11:[59,60]}),
        f('H6',{H6:[44,30], A6:[49,33], H11:[61,59]}),
        f('H6',{H6:[48,30], H11:[63,59], H9:[61,38], A5:[68,41]})
      ],
      finish: [
        f('H11',{H11:[72,57], A5:[69,45], A2:[52,55]}),
        f('H9',{H9:[74,38], A4:[71,28]})
      ],
      alternate: [
        f('H6',{A5:[65,52], A4:[67,33], H7:[57,11]}),
        f('H7',{H7:[64,10], A3:[60,15], H9:[63,35]})
      ],
      secondQuestion: 'Where can yellow play if the covering center back runs out toward the first outlet?',
      why: 'Yellow #11 starts outside red #5 while the fullback #2 is still recovering. The first pass attacks the space before the two defenders can exchange jobs.',
      adjustment: 'Slide the nearest center back wide',
      trade: 'Red #5 can get to #11 sooner. The shift turns red’s back line toward that flank and leaves yellow #7 as a separate target.',
      watch: 'Track the first runner at a turnover and check whether the opposing fullback is ahead of the ball. A winger already outside the center back often gets the first pass.',
      example: 'UEFA’s 2015/16 profile identified quick counterattacks as a major source of Atlético’s penetration.',
      ref: 'counterReport'
    },
    {
      title: 'Around the outside', topic: 'Overlap behind a narrow midfielder', phase: 'Final third', side: 'H',
      shape: 'high', setup: { H2:[69,6], H7:[78,15], A3:[85,16], A11:[76,7], H9:[87,33], H10:[77,50], A10:[77,23] }, ball: 'H4',
      focus: 'Watch yellow #2 when the wide midfielder pulls red’s fullback toward the center.',
      question: 'Where can the next forward pass reach a free player on the outside?',
      build: [
        f('H6',{H6:[65,34], H7:[77,17], H2:[71,6], A11:[77,11]}),
        f('H7',{H7:[80,20], H2:[76,6], A3:[85,20]}),
        f('H7',{H7:[82,22], H2:[81,6], A3:[86,19], A11:[78,11]})
      ],
      finish: [
        f('H2',{H2:[89,7], A3:[87,15], A11:[83,10]}),
        f('H9',{H9:[92,31], A4:[91,26]})
      ],
      alternate: [
        f('H7',{A3:[86,9], A11:[82,14], H8:[75,27], H10:[80,43]}),
        f('H8',{H8:[78,29], A6:[80,35], H9:[88,31]})
      ],
      secondQuestion: 'Where can yellow reconnect if the fullback protects the overlap early?',
      why: 'Yellow #7 receives inside and asks the fullback to follow. #2 times the overlap to start from behind the ball and use the width #7 has just opened.',
      adjustment: 'Keep the fullback outside',
      trade: 'Red #3 can race the overlap and stop a clear cross. That leaves yellow #8 a passing lane infield as #7 returns the ball.',
      watch: 'At the first inward touch, check whether the fullback is already accelerating outside. A genuine overlap begins while the defender is still occupied inside.',
      example: 'Atlético’s 2014 Champions League final performance relied on Juanfran and Filipe Luís to supply width from fullback.',
      ref: 'lisbon'
    },
    {
      title: 'One clear lane', topic: 'Center-back near-post run on a corner', phase: 'Set pieces', side: 'H',
      shape: 'corner', setup: { H4:[85,23], H8:[81,17], H9:[87,33], A3:[87,10], A10:[89,27], H11:[93,60] }, ball: 'H7',
      focus: 'Track yellow #4 while #9 draws the central defenders’ attention.',
      question: 'Where is the first aerial contact most likely to happen?',
      build: [
        f('H7',{H4:[87,22], H9:[88,33], A4:[93,25]}),
        f('H7',{H4:[88,20], H9:[89,34], A6:[86,37]}),
        f('H7',{H4:[90,19], H9:[90,34], A10:[89,29], A3:[88,11]})
      ],
      finish: [
        f('H4',{H4:[94,19], A4:[93,24], H9:[91,34]}),
        f('H10',{H10:[88,47], A5:[92,45]})
      ],
      alternate: [
        f('H7',{A4:[95,18], A10:[91,25], H6:[73,33], H4:[90,19]}),
        f('H6',{H6:[77,33], A8:[83,40], H9:[90,33]})
      ],
      secondQuestion: 'Where can the delivery go if red add a defender in the first aerial lane?',
      why: 'Yellow #9 occupies the central group while #4 changes pace to reach the front of the delivery. The first contact comes from a runner arriving into the lane rather than a player starting in it.',
      adjustment: 'Place a spare defender at the near post',
      trade: 'Red #4 can challenge the first header sooner. Yellow can preserve the attack by delivering to #6 away from the tightly defended box.',
      watch: 'Look for the player who takes two steps away from goal before darting toward the first post. That change of pace often creates more separation than a static matchup.',
      example: 'UEFA’s 2013/14 Atlético profile identified the center backs’ aerial ability as a major set-piece threat.',
      ref: 'classic'
    },
    {
      title: 'Stay underneath', topic: 'Central support behind an aerial outlet', phase: 'Build-up', side: 'H',
      shape: 'direct', setup: { H9:[48,29], H8:[40,33], A6:[54,26], A4:[58,30], H7:[42,12], H10:[44,48] }, ball: 'H4',
      focus: 'Follow yellow #8 as the striker moves toward a direct ball.',
      question: 'Where can yellow secure the first knockdown?',
      build: [
        f('H5',{H5:[20,44], A9:[32,39], H8:[41,35]}),
        f('H4',{H4:[23,23], H9:[51,30], H8:[42,36]}),
        f('H9',{H9:[55,31], A4:[59,30], H8:[47,36], A8:[49,41]})
      ],
      finish: [
        f('H8',{H8:[51,35], H9:[55,30], A8:[50,42]}),
        f('H10',{H10:[51,48], A7:[47,58]})
      ],
      alternate: [
        f('H9',{A8:[50,36], H8:[47,39], H7:[44,11]}),
        f('H7',{H7:[51,12], A3:[62,15]})
      ],
      secondQuestion: 'Where can the striker direct the ball if red challenge the central landing zone?',
      why: 'Yellow #8 follows the long pass into a second line below #9. That starting angle makes the downward header useful even when the striker cannot turn.',
      adjustment: 'Move a midfielder under the first header',
      trade: 'Red #8 can contest the center before #8 settles. The movement opens a route for the striker to redirect the ball toward yellow #7 outside.',
      watch: 'Pause when the first player jumps. A planned second ball has a supporting player moving before the aerial contact.',
      example: 'UEFA’s 2013/14 review identified Diego Costa as an important outlet in Atlético’s direct vertical play.',
      ref: 'classic'
    },
    {
      title: 'Between the shoulders', topic: 'Returning the ball to a mobile second striker', phase: 'Final third', side: 'H',
      shape: 'high', setup: { H10:[81,37], H9:[87,30], H8:[73,27], A6:[78,33], A5:[91,43] }, ball: 'H5',
      focus: 'Watch yellow #10 move again as soon as they give up the ball.',
      question: 'Where can the supporting attacker receive the return?',
      build: [
        f('H6',{H6:[65,34], H10:[77,36], A6:[79,33]}),
        f('H10',{H10:[75,34], H8:[72,25], A6:[80,34]}),
        f('H8',{H8:[75,24], H10:[81,31], H9:[88,35], A6:[77,33]})
      ],
      finish: [
        f('H10',{H10:[86,29], H9:[89,35], A4:[90,25]}),
        f('H9',{H9:[91,35], A5:[92,43]})
      ],
      alternate: [
        f('H8',{A6:[81,28], A4:[88,28], H7:[80,7], H10:[82,33]}),
        f('H7',{H7:[84,8], A3:[85,15]})
      ],
      secondQuestion: 'Where can yellow progress if red follow the supporting striker’s return run?',
      why: 'Yellow #10 plays off #8 and moves as the defender turns to the ball. The short return reaches a different angle while #9 keeps the center backs occupied.',
      adjustment: 'Follow the second movement',
      trade: 'Red #6 can stop the return pass through the seam. Their deeper movement opens an outside pass to #7 before the fullback arrives.',
      watch: 'Follow the player who just gave away the ball. When that player changes direction early, the first pass often sets up the second one.',
      example: 'At the 2018 Europa League final, Antoine Griezmann played inside to Koke and moved for his return before scoring Atlético’s second against Marseille.',
      ref: 'marseille'
    },
    {
      title: 'The far check', topic: 'Weak-side midfielder filling behind the fullback', phase: 'Out of possession', side: 'H',
      shape: 'low', setup: { H11:[19,53], H3:[15,50], A7:[22,61], A11:[17,7], A9:[20,34] }, ball: 'A3',
      focus: 'Watch yellow #11 as the cross comes from the other side.',
      question: 'Where will yellow make contact if red cross beyond the central defenders?',
      build: [
        f('A11',{A11:[17,7], H2:[15,12], H11:[18,53]}),
        f('A11',{A11:[13,7], H4:[12,24], H11:[16,53], A7:[20,61]}),
        f('A11',{A11:[11,8], H2:[13,13], H11:[13,53], A7:[16,61], A9:[18,35]})
      ],
      finish: [
        f('H11',{H11:[12,57], A7:[16,59], H3:[13,50]}),
        f('H8',{H8:[27,43], H9:[40,32]})
      ],
      alternate: [
        f('A11',{A9:[16,36], A10:[27,22], H11:[13,54], H4:[11,26]}),
        f('A10',{A10:[24,24], H6:[22,27], H2:[13,14]})
      ],
      secondQuestion: 'Where can red keep the attack if they avoid the cross to the covered far post?',
      why: 'Yellow #11 recovers outside the far center back while the ball is still on the other side. That lets the fullback defend inside and gives yellow another player to meet the cross.',
      adjustment: 'Set the ball back to the edge',
      trade: 'Red avoid contesting a deep delivery against an extra defender. The return pass finds #10 farther from goal and gives yellow time to push out.',
      watch: 'At a cross, check whether the far midfielder has dropped behind the fullback or stays high for a break. Their depth changes which defender can protect the far post.',
      example: 'UEFA’s 2025 Real Madrid analysis showed exceptionally short distances among Atlético’s winger, central midfielder and fullback in the low block.',
      ref: 'madrid'
    },
    {
      title: 'One comes back', topic: 'Second striker dropping into a 4-4-1-1', phase: 'Out of possession', side: 'H',
      shape: 'low', setup: { H9:[43,30], H10:[36,31], A6:[42,35], A4:[52,24], A10:[36,22] }, ball: 'A5',
      focus: 'Track yellow #10 between the striker and the midfield line.',
      question: 'Where will yellow stop the pass into the red pivot?',
      build: [
        f('A4',{A4:[51,26], H10:[36,32], H9:[44,30]}),
        f('A5',{A5:[53,42], H10:[36,35], A6:[42,34]}),
        f('A4',{A4:[49,26], H10:[39,32], A6:[41,35], H9:[44,27]})
      ],
      finish: [
        f('H10',{H10:[43,32], A6:[40,36], H8:[26,41]}),
        f('H9',{H9:[53,27], A4:[49,23]})
      ],
      alternate: [
        f('A4',{A6:[46,36], A3:[44,10], H10:[39,33], H7:[24,12]}),
        f('A3',{A3:[40,9], H2:[15,13], H7:[26,12]})
      ],
      secondQuestion: 'Where can red bypass the pressure if their pivot stays behind the dropping forward?',
      why: 'Yellow #10 leaves the front pair to make the pivot’s route difficult. Red can circulate behind that movement, but when they try the pass inside, #10 is already in position to intercept.',
      adjustment: 'Move around the dropping forward',
      trade: 'Red keep the pivot deeper and can play outside the central cover. The wide starting position gives yellow more time to shift before facing goal.',
      watch: 'Look for a second striker dropping into the route to the opposition pivot each time the opponent recycles across their back line.',
      example: 'UEFA’s 2018 Europa League report praised Griezmann’s work dropping into midfield in Atlético’s 4-4-2 or 4-4-1-1 shape.',
      ref: 'marseille'
    },
    // Level 2. Read the jobs of two players or units together.
    {
      title: 'Step out together', topic: 'Wingback pressing with outside center-back cover', phase: 'Out of possession', side: 'A',
      shape: 'direct', setup: { H2:[28,8], H7:[43,13], H4:[22,22], A11:[41,9], A3:[56,16], A10:[36,23], H8:[38,28], H6:[33,40] }, ball: 'H5',
      focus: 'Track red #11 and the outside center back behind them as yellow move the ball wide.',
      question: 'Where can the wingback pounce on the first pass into the flank?',
      build: [
        f('H1',{H1:[9,34], A9:[29,33], A11:[39,10]}),
        f('H4',{H4:[23,22], A11:[35,10], A3:[51,16], H7:[42,14]}),
        f('H4',{H2:[29,7], A11:[33,12], A3:[47,15], A10:[33,25]})
      ],
      finish: [
        f('A11',{A11:[30,8], H2:[27,7], A3:[45,15], H7:[42,15]}),
        f('A10',{A10:[30,23], H6:[33,35]})
      ],
      alternate: [
        f('H4',{A11:[36,11], A3:[54,18], A10:[34,26], H5:[22,45]}),
        f('H5',{H5:[24,47], H3:[26,60], A9:[28,39]})
      ],
      secondQuestion: 'Where can yellow circulate if the wingback pauses because their center back stays deeper?',
      why: 'Red #11 can leave their slot because #3 steps across behind them and takes the higher winger. The outside trap is safe enough to attempt once each of those jobs is accounted for.',
      adjustment: 'Hold the outside center back deeper',
      trade: 'Red #3 protects space behind the press and #11 becomes more cautious about leaving. Yellow can keep their free center back in play and change sides.',
      watch: 'When a wingback steps, track the outside center back a beat earlier. That defender has to turn toward the run the wingback can no longer cover.',
      example: 'Atlético used a high 5-3-2 press against Dortmund in 2024. It led to a first-leg regain and Rodrigo De Paul’s opening goal.',
      ref: 'dortmund'
    },
    {
      title: 'Behind the runner', topic: 'Staggered cover when one midfielder breaks forward', phase: 'Transition', side: 'H',
      shape: 'high', setup: { H6:[61,31], H8:[65,42], H10:[73,41], A9:[57,35], A8:[70,47], A7:[65,59] }, ball: 'H6',
      focus: 'Watch yellow #6 and #8 as #10 runs ahead of the ball.',
      question: 'Where will yellow interrupt the first pass into the striker after losing possession?',
      build: [
        f('H8',{H8:[66,42], H10:[77,41], H6:[61,33]}),
        f('H10',{H10:[81,40], A8:[74,43], H8:[67,43]}),
        f('A8',{A8:[75,43], H10:[81,39], H6:[62,37], A9:[57,34]})
      ],
      finish: [
        f('H6',{H6:[64,37], H8:[67,45], A9:[57,33]}),
        f('H2',{H2:[66,9], A11:[71,13]})
      ],
      alternate: [
        f('A8',{A7:[66,59], H8:[66,42], H6:[62,37]}),
        f('A7',{A7:[61,61], H3:[59,57], H5:[49,46]})
      ],
      secondQuestion: 'Where can red play around the midfield cover if the direct pass stays blocked?',
      why: 'Yellow #8 stays near the possible turnover while #6 holds a deeper angle to red’s striker. They can pressure the ball and stop the pass without both being taken out together.',
      adjustment: 'Counter beyond the outside midfielder',
      trade: 'Red #7 can receive around the two screening players. That route runs closer to the line and allows yellow’s far defender time to recover.',
      watch: 'Look for the midfielder who stays deeper when another attacks the box. If they keep a diagonal relationship, one can usually meet the first forward pass.',
      example: 'Coaches’ Voice describes how midfielders such as Gabi, Koke and Saúl protected Atlético’s attacking pressure by covering when teammates advanced.',
      ref: 'coach'
    },
    {
      title: 'A poor return', topic: 'Two-forward cover shadows on a backpass', phase: 'Out of possession', side: 'A',
      shape: 'direct', setup: { H1:[12,31], H4:[23,19], H5:[24,44], A9:[29,28], A10:[31,44], A8:[39,36] }, ball: 'H2',
      focus: 'Follow red #9 and #10 between the ball and the two center backs.',
      question: 'Where can red cut out the keeper’s short pass following the return?',
      build: [
        f('H4',{H4:[22,20], A9:[26,25], A10:[29,41]}),
        f('H1',{H1:[12,32], A9:[21,27], A10:[27,37], H5:[23,45]}),
        f('H1',{H1:[13,32], A9:[19,23], A10:[23,40], H6:[28,32], A8:[35,34]})
      ],
      finish: [
        f('A10',{A10:[20,39], H5:[24,46], A9:[18,24]}),
        f('A8',{A8:[29,35], H6:[25,31]})
      ],
      alternate: [
        f('H1',{A9:[17,26], A10:[20,35], A8:[31,35], H11:[43,59]}),
        f('H11',{H11:[48,62], A2:[64,56], H3:[27,60]})
      ],
      secondQuestion: 'Where can the keeper play beyond both forwards if they step toward the backpass together?',
      why: 'Red #9 bends toward the keeper while taking away the pass back to #4. Red #10 then narrows the other short exit and can intercept when the first presser forces the decision.',
      adjustment: 'Close the keeper with both forwards',
      trade: 'Red can hurry a short decision and make both center backs hard to reach. They leave the flank less protected against a keeper who can play over the first line.',
      watch: 'On a backpass, trace the angle of both strikers’ runs before either reaches the keeper. Their cover shadows explain which short option is being offered.',
      example: 'Against Marseille in 2018, Atlético’s first goal came after the French side lost possession trying to play out.',
      ref: 'marseille'
    },
    {
      title: 'Far across the pitch', topic: 'Far wingback width after a ball-side overload', phase: 'Build-up', side: 'H',
      shape: 'wing', setup: { H2:[51,7], H3:[49,62], H7:[59,12], H8:[49,26], A11:[49,14], A7:[57,51], H10:[55,39] }, ball: 'H5',
      focus: 'Track yellow #3 while the near wingback and midfielder exchange passes.',
      question: 'Where can yellow receive outside the block once red have shifted?',
      build: [
        f('H4',{H4:[36,19], H2:[51,8], A11:[46,13], A7:[55,48]}),
        f('H2',{H2:[53,7], H8:[50,26], A11:[48,12], A7:[54,45]}),
        f('H4',{H4:[41,19], H3:[53,62], A10:[47,22], A7:[52,43], H6:[39,48]})
      ],
      finish: [
        f('H3',{H3:[58,63], A7:[54,48], A2:[70,55]}),
        f('H11',{H11:[67,59], A2:[70,53]})
      ],
      alternate: [
        f('H4',{A7:[56,56], A2:[72,58], A10:[48,23], H8:[49,29]}),
        f('H8',{H8:[52,33], A6:[57,28], H9:[65,36]})
      ],
      secondQuestion: 'Where can yellow pass when red keep the far midfielder by the wingback?',
      why: 'Yellow #3 keeps width while the ball-side overload narrows the far midfielder’s position. The return changes the passing angle and lets #4 send the ball outside the recovering block.',
      adjustment: 'Leave the far midfielder wider',
      trade: 'Red #7 can close #3 while the switch travels. Keeping that player wide gives yellow #8 room on their inside shoulder.',
      watch: 'Before the switch, look at the far wingback’s feet. A player already on the line gains time while the defenders are still shifting.',
      example: 'UEFA noted Atlético’s high-roaming wingbacks as a feature of their 5-3-2 during the 2023/24 Champions League.',
      ref: 'modernShape'
    },
    {
      title: 'The space behind', topic: 'Cutback defense through a midfielder’s recovery angle', phase: 'Out of possession', side: 'H',
      shape: 'low', setup: { H2:[13,14], H6:[20,23], H4:[13,26], A11:[16,8], A10:[26,20], A9:[19,35] }, ball: 'A10',
      focus: 'Watch yellow #6 as the back line retreats toward its own goal.',
      question: 'Where can yellow intercept the backward pass from the goal line?',
      build: [
        f('A11',{A11:[14,8], H2:[14,12], H6:[21,22], H4:[13,27]}),
        f('A11',{A11:[10,7], H2:[12,13], H6:[20,21], A10:[23,23]}),
        f('A11',{A11:[7,8], H2:[10,13], H4:[12,26], H6:[19,19], A10:[22,25]})
      ],
      finish: [
        f('H6',{H6:[17,19], A10:[22,24], H4:[12,27]}),
        f('H9',{H9:[33,29], A6:[44,33]})
      ],
      alternate: [
        f('A11',{A7:[20,61], H3:[14,53], H6:[18,20], A9:[18,34]}),
        f('A7',{A7:[15,57], H3:[12,53], H5:[13,42]})
      ],
      secondQuestion: 'Where can red deliver if the space behind the nearest runners is covered?',
      why: 'Yellow’s center backs defend the runners closer to goal, while #6 stops short to see the passer and the late arrival. The midfielder is able to step into the backward lane before #10 turns.',
      adjustment: 'Cross beyond the compact group',
      trade: 'Red can avoid the cutback screen by sending the ball beyond it. The longer delivery takes time and asks #7 to deal with a defender already moving across.',
      watch: 'When a winger reaches the goal line, locate the defender moving away from goal instead of following the crowd. That player is often protecting the cutback.',
      example: 'UEFA’s account of Atlético’s 2025 low block against Real Madrid shows how the midfield stayed close enough to cover behind and beside the defenders.',
      ref: 'madrid'
    },
    {
      title: 'The open shoulder', topic: 'Wingback as the third player outside a vertical combination', phase: 'Final third', side: 'H',
      shape: 'high', setup: { H2:[73,6], H7:[78,16], H8:[72,27], H9:[86,32], A3:[84,15], A10:[79,23], H10:[77,50] }, ball: 'H6',
      focus: 'Follow yellow #2 as the two advanced players exchange a short pass.',
      question: 'Where can yellow release a player once the defenders follow the combination inside?',
      build: [
        f('H8',{H8:[75,27], H2:[75,6], A10:[78,24]}),
        f('H9',{H9:[84,32], H7:[79,21], H2:[77,7], A3:[83,16]}),
        f('H7',{H7:[80,21], H2:[81,7], H9:[87,34], A3:[84,17], A10:[80,26]})
      ],
      finish: [
        f('H2',{H2:[88,8], H7:[82,22], A3:[85,15]}),
        f('H9',{H9:[92,34], A5:[91,42]})
      ],
      alternate: [
        f('H7',{A3:[86,9], A10:[83,24], H10:[81,45], H2:[82,7]}),
        f('H10',{H10:[83,44], A8:[81,49], H11:[84,57]})
      ],
      secondQuestion: 'Where can yellow find a spare player if red cover the wide release and follow the inside support?',
      why: 'The two yellow attackers make red look inside and attract a cover player toward the short combination. #2 starts from a separate lane and receives the ball while the fullback is still turning.',
      adjustment: 'Protect the wingback’s run',
      trade: 'Red #3 can remove the immediate crossing option. Red’s concentration near that side leaves yellow #10 a receiving angle across the nearest midfielder.',
      watch: 'Watch the furthest forward player who is outside the short passing triangle. The combination may be designed to buy that player a running start.',
      example: 'In Atlético’s 2024 home leg against Dortmund, Antoine Griezmann released wingback Samuel Lino for the second goal.',
      ref: 'dortmund'
    },
    {
      title: 'Send it back in', topic: 'Recycling the cleared set piece', phase: 'Set pieces', side: 'H',
      shape: 'corner', setup: { H2:[73,9], H4:[87,24], A10:[84,26], H5:[85,43], H9:[89,34], H11:[84,56], H8:[79,20] }, ball: 'H7',
      focus: 'Watch yellow #2 hold a wider position while the first corner is cleared.',
      question: 'Where can the second delivery find a runner before red reset their line?',
      build: [
        f('H7',{H4:[89,23], H5:[86,44], H2:[74,9]}),
        f('A4',{A4:[92,24], H4:[89,19], H8:[80,20]}),
        f('H2',{H2:[76,10], H5:[87,46], H9:[90,34], A5:[90,45], A3:[85,13]})
      ],
      finish: [
        f('H5',{H5:[93,47], A5:[91,43], H9:[90,34]}),
        f('H11',{H11:[91,56], A2:[89,59]})
      ],
      alternate: [
        f('H2',{A5:[91,46], A2:[89,51], H6:[73,32], H5:[87,45]}),
        f('H6',{H6:[77,33], A8:[82,41], H10:[79,49]})
      ],
      secondQuestion: 'Where can yellow sustain the attack if the defenders hold depth after the clearance?',
      why: 'Yellow #2 keeps the clearance in play while #5 leaves a marker who is stepping out. The second delivery can find #5 before red have set their shape for another aerial duel.',
      adjustment: 'Leave the center backs deeper',
      trade: 'Red have bodies in position for the next cross. Yellow can still receive in front of that deeper line through #6 and change the delivery angle.',
      watch: 'After a cleared corner, follow the far center back’s reaction. If the defense steps out together, the second runner can change direction against that movement.',
      example: 'Diego Godín scored in the 2014 final after Atlético recovered a cleared corner and Juanfran returned the ball into the box.',
      ref: 'lisbon'
    },
    {
      title: 'The halfway step', topic: 'Turning a front two with a dropping midfielder', phase: 'Build-up', side: 'H',
      shape: 'wing', setup: { H5:[25,34], H4:[29,20], H6:[34,48], H8:[43,29], H2:[49,7], A9:[37,34], A10:[41,23] }, ball: 'H6',
      focus: 'Watch yellow #8 step toward the ball while the defender the striker follows moves wider.',
      question: 'Where can the next pass land beyond the first two pressers?',
      build: [
        f('H5',{H5:[27,35], A9:[35,35], H8:[41,29]}),
        f('H4',{H4:[32,19], A10:[38,23], H8:[40,32]}),
        f('H4',{H4:[34,19], A10:[38,25], H8:[44,33], A9:[32,37], H2:[50,7]})
      ],
      finish: [
        f('H8',{H8:[48,32], A10:[39,26], A6:[56,30]}),
        f('H10',{H10:[57,43], A8:[60,40]})
      ],
      alternate: [
        f('H4',{A10:[44,29], A11:[51,15], H2:[51,7], H8:[43,33]}),
        f('H2',{H2:[56,7], H7:[60,13], A3:[69,13]})
      ],
      secondQuestion: 'Where can the center back pass if a forward stays on the central receiver’s shoulder?',
      why: 'The first press follows yellow’s wider center back, but #8 changes the height of the next target. That keeps the two red forwards from screening the same inside lane from both sides.',
      adjustment: 'Keep the second forward near the receiver',
      trade: 'Red #10 can prevent #8 receiving inside. That leaves one presser for the center back and a pass outside to #2.',
      watch: 'Look for a receiver changing height only after the first defender commits. If they move too early, the pressing pair can pass them on.',
      example: 'UEFA’s 2025 Madrid derby analysis showed Atlético moving the ball patiently when Madrid’s midfielders were kept back for central control.',
      ref: 'madridChange'
    },
    // Level 3. Read an opponent-specific counter plan.
    {
      title: 'The hurried outlet', topic: 'Pressing the keeper’s next pass', phase: 'Transition', side: 'H',
      shape: 'high', setup: { H9:[88,33], H10:[80,40], H7:[82,11], H8:[75,25], A6:[76,35], A7:[67,61] }, ball: 'H7',
      focus: 'Watch yellow #9 and #10 when red manage to get the ball back to the goalkeeper.',
      question: 'Where can yellow regain if the keeper tries to find the pivot under pressure?',
      build: [
        f('A3',{A3:[86,14], H7:[83,10], H9:[89,33]}),
        f('A4',{A4:[91,24], H9:[93,31], H10:[81,39], A6:[76,34]}),
        f('A1',{A1:[95,34], H9:[91,30], H10:[83,39], A6:[76,36], H8:[76,25]})
      ],
      finish: [
        f('H10',{H10:[83,36], A6:[78,38], H9:[92,30]}),
        f('H8',{H8:[81,26], A4:[91,23]})
      ],
      alternate: [
        f('A1',{A7:[66,61], H2:[65,8], H10:[83,40], H11:[82,59]}),
        f('A7',{A7:[62,63], H3:[60,58], H5:[49,47]})
      ],
      secondQuestion: 'Where can the keeper play if the short central lane remains under pressure?',
      why: 'Yellow #9 closes from the side and makes the short return harder. #10 approaches the lane to #6 rather than joining the chase, so yellow can attack the hurried ball.',
      adjustment: 'Play beyond the press from the keeper',
      trade: 'Red can carry the ball over the group waiting for a short mistake. The recipient has to control a longer delivery close to the line while yellow’s deeper players recover.',
      watch: 'After a backpass, follow the second presser’s line. The player who stops short of the keeper may be the one positioned to collect the next ball.',
      example: 'In extra time at Anfield in 2020, a poor clearance from Adrián led to Atlético’s first Marcos Llorente goal after João Félix laid the ball off.',
      ref: 'anfield'
    },
    {
      title: 'Through the first gap', topic: 'Direct counter through an advanced midfield', phase: 'Transition', side: 'H',
      shape: 'counter', setup: { H9:[54,34], H10:[45,43], H6:[40,30], A6:[46,35], A4:[66,25], A5:[68,45], A2:[52,57] }, ball: 'A8',
      focus: 'Track yellow #9 stay near the center while both red midfielders advance.',
      question: 'Where can yellow play a pass through the first gap after the regain?',
      build: [
        f('A6',{A6:[44,34], A8:[41,41], H10:[45,46], H9:[55,34]}),
        f('H6',{H6:[42,31], A6:[47,35], H10:[46,43], H9:[56,34]}),
        f('H6',{H6:[44,28], H9:[58,35], A6:[46,40], A4:[67,26], A5:[67,45]})
      ],
      finish: [
        f('H9',{H9:[63,35], A4:[65,27], A5:[67,43], H10:[50,43]}),
        f('H10',{H10:[61,49], A2:[55,54], H9:[68,34]})
      ],
      alternate: [
        f('H6',{A6:[52,32], A5:[66,43], H7:[56,10], H9:[58,35]}),
        f('H7',{H7:[64,10], A3:[59,14], H10:[52,42]})
      ],
      secondQuestion: 'Where can yellow go early if red’s pivot protects the direct route into the striker?',
      why: 'Yellow #9 stays between the center backs while the midfielders ahead of the regain are turning. The first pass beats the gap before a deeper defender can get close enough to stop the turn.',
      adjustment: 'Have the pivot recover straight through the middle',
      trade: 'Red can make the direct reception dangerous and relieve the center backs. That recovery route cannot also protect the wide lane to yellow #7.',
      watch: 'Look at how many opponents the first pass can remove between the turnover and the striker’s first touch.',
      example: 'Griezmann’s second-half goal at Bayern in 2016 was Atlético’s decisive counterattacking strike in the semifinal.',
      ref: 'munich'
    },
    {
      title: 'Divide the defender', topic: 'A low fullback and high winger pinning a 5-3-2 wingback', phase: 'Out of possession', side: 'A',
      shape: 'wing', setup: { H2:[35,7], H7:[47,8], H4:[29,20], H8:[40,29], A11:[43,12], A3:[56,14], A10:[39,24] }, ball: 'H1',
      focus: 'Watch red #11 try to cover the low fullback and the winger beyond them.',
      question: 'Where can yellow receive on the outside before red resolve the two targets?',
      build: [
        f('H4',{H4:[31,21], H2:[34,8], A11:[42,12], H7:[48,9]}),
        f('H2',{H2:[35,8], H7:[50,7], A11:[41,13], A3:[55,14]}),
        f('H4',{H4:[35,20], A11:[42,14], A3:[54,16], H7:[52,7], H8:[43,29]})
      ],
      finish: [
        f('H7',{H7:[59,8], A3:[56,15], A11:[47,11]}),
        f('H2',{H2:[43,8], H7:[60,9]})
      ],
      alternate: [
        f('H4',{A11:[40,15], A10:[42,26], A3:[55,13], H8:[43,31]}),
        f('H8',{H8:[47,34], A6:[55,30], H9:[65,37]})
      ],
      secondQuestion: 'Where can yellow receive if red stay connected to the high winger and screen the low fullback?',
      why: 'Yellow split the jobs of one wingback with two players at different depths. A quick pass over the first matchup puts the winger on the ball before the outside center back can close.',
      adjustment: 'Keep the wingback between both wide options',
      trade: 'Red can guard the outside route and give the center back more time. That consumes a player near the line, so yellow can receive in the channel between the tracker and the midfield.',
      watch: 'Check the wingback’s head before the pass. Repeated looks between a low fullback and a high winger reveal the dilemma before the defender moves.',
      example: 'Dortmund’s 4+1 buildup in 2024 gave Atlético’s wingbacks competing short and deep threats and helped pin them in a flat five.',
      ref: 'dortmundChange'
    },
    {
      title: 'One defender goes', topic: 'Using a spare center back to break a matched press', phase: 'Build-up', side: 'H',
      shape: 'wing', setup: { H5:[24,34], H4:[28,19], H6:[31,48], H8:[40,32], A10:[37,23], A9:[35,35], A11:[45,14] }, ball: 'H6',
      focus: 'Watch yellow #4 move forward when the striker turns toward the center back in possession.',
      question: 'Where can yellow receive beyond the first presser without exposing the central pivot?',
      build: [
        f('H5',{H5:[26,34], A9:[33,35], H4:[31,19]}),
        f('H1',{H1:[11,34], A9:[29,33], H4:[34,19], A10:[36,25]}),
        f('H5',{H5:[28,34], A9:[33,35], H4:[38,18], A10:[38,26], H2:[49,8]})
      ],
      finish: [
        f('H4',{H4:[44,17], A10:[41,25], A11:[47,14], H2:[51,8]}),
        f('H7',{H7:[61,11], A3:[70,14]})
      ],
      alternate: [
        f('H5',{A10:[43,19], A9:[33,35], H6:[33,47], H3:[40,62]}),
        f('H3',{H3:[44,63], H6:[36,48], A7:[49,54]})
      ],
      secondQuestion: 'Where can yellow progress if the second forward follows the stepping center back?',
      why: 'Yellow #4 advances after the first striker commits to #5, and #2 occupies the wide defender. That creates a short pass into higher territory without asking the pivot to turn against a tight marker.',
      adjustment: 'Follow the center back’s movement',
      trade: 'The second forward can pressure #4 before the pass arrives. Yellow can use the spare defender on the other side to find their far wingback.',
      watch: 'Track the defender who leaves the first line during circulation. A genuine advance gives the team a new player beyond pressure rather than another sideways outlet.',
      example: 'UEFA’s 2024 first-leg analysis examined the opposing pressing shapes and man-oriented pressure in Inter’s game against Atlético.',
      ref: 'interBlock'
    },
    {
      title: 'Recover the middle', topic: 'Wingback recovery from a beaten high block', phase: 'Transition', side: 'H',
      shape: 'low', setup: { H2:[34,12], H4:[21,23], H6:[37,26], H8:[33,43], A11:[26,7], A10:[39,21], A9:[28,34], H10:[36,47] }, ball: 'H6',
      focus: 'Watch yellow #2’s first two steps when the ball is lost above the other defenders.',
      question: 'Where can yellow interrupt the next inside pass while the back line retreats?',
      build: [
        f('A10',{A10:[37,21], H2:[31,13], H4:[20,23], A9:[26,33]}),
        f('A11',{A11:[23,8], H2:[26,15], H4:[18,24], A9:[24,34]}),
        f('A11',{A11:[19,8], H2:[21,17], H4:[16,24], A10:[31,23], H6:[27,26]})
      ],
      finish: [
        f('H2',{H2:[20,20], A9:[23,34], H4:[16,26]}),
        f('H6',{H6:[26,28], H8:[29,44]})
      ],
      alternate: [
        f('A11',{A11:[16,7], H2:[19,18], A7:[23,60], H3:[14,56]}),
        f('A7',{A7:[17,58], H3:[13,55], H5:[14,44]})
      ],
      secondQuestion: 'Where is the next delivery if red avoid the inside route and attack across the retreating line?',
      why: 'Yellow #2 recovers diagonally into the inside lane rather than following the winger all the way to the line. That preserves a defender between the ball and the central runner as #4 retreats.',
      adjustment: 'Cross across the recovering block',
      trade: 'Red avoid playing into the recovery run. The cross gives yellow more time to organize and asks the far winger to contest a less direct delivery.',
      watch: 'Watch where the first recovering defender points their run. A run toward goal-side space can stop a pass even if the winger is never tackled.',
      example: 'UEFA’s Inter–Atlético analysis highlighted Nahuel Molina’s recovery run as Atlético switched from a high block to deep defense after a turnover.',
      ref: 'inter'
    },
    {
      title: 'Stay two apart', topic: 'Two midfielders screening different central receivers', phase: 'Out of possession', side: 'H',
      shape: 'low', setup: { H6:[27,24], H8:[28,41], H10:[35,44], A10:[34,22], A8:[36,39], A9:[18,34], A7:[26,62] }, ball: 'A5',
      focus: 'Follow both yellow central midfielders as the opponents use two players between the lines.',
      question: 'Where can yellow take the first pass toward the far inside midfielder?',
      build: [
        f('A6',{A6:[42,33], H6:[29,25], H8:[29,40], A10:[33,21]}),
        f('A10',{A10:[34,23], H6:[29,23], H8:[29,43]}),
        f('A6',{A6:[40,34], A8:[31,40], H8:[33,44], H6:[29,26], H10:[35,47]})
      ],
      finish: [
        f('H8',{H8:[34,38], A8:[30,42], H6:[27,26]}),
        f('H11',{H11:[31,57], A7:[25,62]})
      ],
      alternate: [
        f('A6',{A8:[34,39], A3:[41,11], H8:[32,42], A10:[32,22]}),
        f('A3',{A3:[38,11], H7:[25,13], H2:[14,12]})
      ],
      secondQuestion: 'Where can red receive if both yellow midfielders stay connected to the inside options?',
      why: 'Yellow #6 deals with the first inside threat and #8 remains available on the far side instead of joining that pressure. When the ball comes back across, #8 can step in without leaving both receivers free.',
      adjustment: 'Go around both screens',
      trade: 'Red play outside the pair and avoid a crowded reception. The wide pass is farther from goal and gives the fullback an angle to delay.',
      watch: 'Watch which midfielder holds their ground when the other steps. The team’s coverage depends on their relative position, even if the ball stays on the first side.',
      example: 'UEFA’s 2014/15 report identified Atlético’s pair of screening midfielders as a defining feature of Simeone’s 4-4-2.',
      ref: 'double'
    },
    {
      title: 'The other lane', topic: 'Underlapping outside center back against a pinned low block', phase: 'Final third', side: 'H',
      shape: 'high', setup: { H4:[67,19], H2:[82,7], H7:[77,15], H8:[73,29], H9:[88,33], A11:[77,10], A3:[86,15], H10:[77,50], A10:[81,24] }, ball: 'H5',
      focus: 'Track yellow #4 as the wingback stays wide enough to occupy the opposing fullback.',
      question: 'Where can yellow release the deeper runner inside the wide defender?',
      build: [
        f('H6',{H6:[66,35], H4:[70,20], H2:[82,7]}),
        f('H7',{H7:[78,18], H4:[74,20], A11:[79,12], A3:[85,13]}),
        f('H7',{H7:[79,18], H4:[81,22], A3:[85,12], A10:[80,28], H2:[84,7]})
      ],
      finish: [
        f('H4',{H4:[89,22], H2:[86,8], A4:[91,29], A3:[87,14]}),
        f('H9',{H9:[92,34], A5:[91,42]})
      ],
      alternate: [
        f('H7',{A3:[88,20], A4:[91,28], H2:[85,7], H11:[83,60]}),
        f('H2',{H2:[91,6], H4:[84,23], A11:[83,13]})
      ],
      secondQuestion: 'Where can yellow attack if the red fullback follows the inside run?',
      why: 'The wingback takes the fullback’s attention wide, and the center back can move through the gap behind the midfielder. Yellow #7 slips the ball inside the defender’s shoulder to reward that run.',
      adjustment: 'Follow the center back’s underlap',
      trade: 'The defender can cut the route into #4 and keep the center back connected to the middle. #2 is now the outside outlet for a pass in front of the touchline.',
      watch: 'If the wingback never leaves the line, watch the player starting 10 or 15 meters behind them. An unexpected underlap often comes from that deeper place.',
      example: 'Coaches’ Voice describes Simeone’s willingness to change responsibilities within Atlético’s back-three and wingback structures as his side evolved.',
      ref: 'coach'
    },
    {
      title: 'Beyond the marker', topic: 'A late near-side run on a wide free kick', phase: 'Set pieces', side: 'H',
      shape: 'corner', setup: { H7:[71,8], H4:[81,25], H5:[85,45], H8:[79,18], H9:[87,31], H11:[94,62], A3:[85,13], A11:[77,11] }, ball: 'H7',
      focus: 'Watch yellow #4 approach the defensive line after the other targets begin moving.',
      question: 'Where can the late runner win first contact from the wide delivery?',
      build: [
        f('H7',{H4:[83,24], H8:[82,17], H5:[86,46]}),
        f('H7',{H4:[85,22], H9:[88,32], A4:[92,26], A3:[85,15]}),
        f('H7',{H4:[88,22], H9:[88,34], H5:[88,46], A10:[89,28]})
      ],
      finish: [
        f('H4',{H4:[93,21], A4:[92,25], H9:[91,34]}),
        f('H5',{H5:[93,47], A5:[91,44]})
      ],
      alternate: [
        f('H7',{A4:[93,20], A10:[90,25], H11:[87,61], H6:[69,34]}),
        f('H11',{H11:[92,60], A2:[89,56]})
      ],
      secondQuestion: 'Where can the delivery land if the first defender shifts onto the late runner?',
      why: 'Yellow #4 delays their run until the nearest defender is looking at the original targets. Starting level and moving at the delivery creates a front contact before the marker can adjust.',
      adjustment: 'Start the spare defender in the late runner’s lane',
      trade: 'Red tighten the route into #4 and force the delivery away from the first target. Yellow can still find the far side with the defender now committed near the first group.',
      watch: 'Watch the relative timing of the runs. A late arrival should begin moving when the others have already taken their first steps.',
      example: 'Diego Costa’s late header at Milan in 2014 came from a corner. UEFA’s season report counted set plays among Atlético’s main goalscoring threats.',
      ref: 'milan'
    },
    // Level 4. Read the coach’s priorities in the score and time context.
    {
      title: 'An extra defender', topic: 'A back five freeing the wingback to engage early', phase: 'Game management', side: 'H',
      shape: 'low', setup: { H2:[17,11], H4:[15,21], H5:[13,37], H6:[14,49], H3:[16,58], H7:[27,15], A10:[30,20], A11:[26,6] }, ball: 'A4',
      focus: 'With yellow protecting a narrow scoreline, track the outside center back as the wingback steps again.',
      question: 'Where can yellow make the first defensive contact once the wingback has support?',
      build: [
        f('A3',{A3:[35,10], H2:[18,12], H4:[17,22], A11:[25,6]}),
        f('A10',{A10:[29,20], H2:[19,12], H4:[16,23], A11:[23,7]}),
        f('A10',{A10:[27,21], H2:[21,12], H4:[16,22], H5:[13,37], A11:[22,7]})
      ],
      finish: [
        f('H2',{H2:[23,10], A11:[21,6], H4:[17,20], H5:[13,36]}),
        f('H7',{H7:[32,15], A3:[34,10]})
      ],
      alternate: [
        f('A10',{A6:[36,33], A7:[26,61], H2:[20,11], H3:[17,58]}),
        f('A7',{A7:[24,62], H3:[17,57], H6:[14,48]})
      ],
      secondQuestion: 'Where can red play if the wingback is already in position to meet the next pass?',
      why: 'The extra center back guards the space inside #2, so the wingback can step before the winger takes their first touch. Yellow can attack that pass without leaving the line’s central jobs uncovered.',
      adjustment: 'Skip the immediate wide pass',
      trade: 'Red can go across the retreating block instead of losing the short ball. The longer delivery also gives yellow’s far wingback time to engage with cover behind them.',
      watch: 'After a defensive substitution, count the players the wingback leaves behind before they jump. An extra defender can make the wide press more aggressive.',
      example: 'In 2025 against Real Madrid, Robin Le Normand’s introduction helped Simeone shift Atlético from a 4-4-2 to a 5-4-1 and gave their wide defenders more cover.',
      ref: 'madridChange'
    },
    {
      title: 'After the break', topic: 'A fresh inside forward when chasing the equalizer', phase: 'Game management', side: 'H',
      shape: 'high', setup: { H9:[86,34], H10:[76,39], H8:[70,25], H11:[84,61], A6:[79,32], A8:[78,45] }, ball: 'H5',
      focus: 'Yellow trail by one and have added a fresh #10. Watch the forward check to the blind side of red’s pivot.',
      question: 'Where can yellow find the fresh player between the lines before the defense settles?',
      build: [
        f('H6',{H6:[66,34], H10:[76,40], H9:[86,34]}),
        f('H8',{H8:[73,25], H10:[78,40], A6:[78,31], A8:[79,46]}),
        f('H8',{H8:[74,27], H10:[80,39], A6:[79,32], H9:[88,34], H11:[85,61]})
      ],
      finish: [
        f('H10',{H10:[84,37], A8:[81,44], H9:[89,32]}),
        f('H9',{H9:[92,33], A4:[91,26]})
      ],
      alternate: [
        f('H8',{A6:[82,35], A8:[84,44], H10:[80,39], H11:[86,61]}),
        f('H11',{H11:[90,59], A2:[88,54], H3:[67,61]})
      ],
      secondQuestion: 'Where can yellow play if red’s midfield drops to close the new player’s pocket?',
      why: 'Yellow #10 starts out of the pivot’s sight while #9 holds the back line in place. The substitute can receive in that gap without asking the team to commit both fullbacks.',
      adjustment: 'Drop an extra midfielder into the pocket',
      trade: 'Red #6 and #8 can squeeze the fresh forward from both sides. The deeper central shape gives yellow an opportunity to reach #11 beyond the nearest wide midfielder.',
      watch: 'After a substitution, look for which player begins to receive on the pivot’s blind side. A new player can change the angle of attack even when the overall formation looks familiar.',
      example: 'Trailing Valladolid on the final day in 2021, Atlético equalized through Ángel Correa and introduced João Félix and Renan Lodi before Luis Suárez scored the winner.',
      ref: 'title'
    },
    {
      title: 'One more runner', topic: 'Fresh forward pairing for an extra-time counter', phase: 'Game management', side: 'H',
      shape: 'counter', setup: { H9:[52,35], H10:[50,48], H8:[43,22], A4:[61,25], A5:[63,41], A2:[50,56], A10:[46,28] }, ball: 'A8',
      focus: 'In extra time, watch the two fresh yellow forwards move at different speeds when the defenders retreat.',
      question: 'Where can the deeper runner receive while the nearer forward holds the first center back?',
      build: [
        f('H6',{H6:[43,30], H9:[54,34], H10:[53,49], A8:[46,40]}),
        f('H8',{H8:[46,24], H9:[57,33], H10:[56,49], A5:[65,42]}),
        f('H8',{H8:[49,24], H10:[61,49], H9:[60,32], A4:[63,26], A5:[66,43]})
      ],
      finish: [
        f('H10',{H10:[67,49], H9:[64,32], A5:[67,42]}),
        f('H9',{H9:[72,34], A4:[67,26]})
      ],
      alternate: [
        f('H8',{A5:[64,51], A4:[65,31], H11:[57,63], H7:[54,9]}),
        f('H7',{H7:[63,10], A3:[60,15], H9:[61,33]})
      ],
      secondQuestion: 'Where can yellow direct the counter if the covering defender drops with the fresh runner?',
      why: 'Yellow #9 briefly holds the front of the break and makes red’s nearest center back hesitate. The deeper #10 can then arrive with speed outside the second defender instead of receiving from a static position.',
      adjustment: 'Drop early with the deeper runner',
      trade: 'Red #5 can make the pass into #10 harder and preserve their defensive line. That commitment limits cover on the opposite side, where yellow #7 is free.',
      watch: 'In extra time, compare the fresh forward’s speed to the recovering defenders before the pass is played. The sharper sprint may matter more than who starts closer to goal.',
      example: 'Substitutes Marcos Llorente and Álvaro Morata helped Atlético turn the 2020 Anfield tie in extra time, with Llorente setting Morata clear for the last goal.',
      ref: 'anfield'
    },
    {
      title: 'Make it quieter', topic: 'Secure possession to protect a narrow advantage', phase: 'Game management', side: 'H',
      shape: 'wing', setup: { H5:[25,34], H6:[32,47], H4:[29,20], H8:[43,31], A9:[37,36], A10:[41,23], H2:[46,7] }, ball: 'H4',
      focus: 'Yellow lead late. Watch the fresh #6 offer a short pass beneath the first wave of pressure.',
      question: 'Where can yellow keep the ball while preserving several players behind it?',
      build: [
        f('H2',{H2:[44,8], A11:[48,14], H6:[33,48]}),
        f('H4',{H4:[31,20], A10:[39,23], A9:[35,35]}),
        f('H5',{H5:[27,34], H6:[33,48], A9:[33,35], H3:[42,62]})
      ],
      finish: [
        f('H6',{H6:[36,49], A9:[33,37], H5:[27,33]}),
        f('H3',{H3:[45,62], A7:[51,53]})
      ],
      alternate: [
        f('H5',{A9:[33,38], A7:[39,50], H2:[45,7], H6:[35,48]}),
        f('H4',{H4:[34,19], A10:[38,23], H2:[47,7]})
      ],
      secondQuestion: 'Where can yellow recycle if red commit a wide player to the fresh midfielder?',
      why: 'Yellow #6 arrives underneath and to the side of pressure instead of chasing the next attack. The short connection keeps both center backs behind the ball while the clock and the score favor security.',
      adjustment: 'Close the short outlet earlier',
      trade: 'Red can reduce the time #6 has to receive and turn. They still leave yellow an opposite center back available for the safer pass.',
      watch: 'Notice where the fresh midfielder offers after every sideways pass. If they repeatedly stay close and below the ball, the coach may be managing transition risk.',
      example: 'After Suárez put Atlético ahead at Valladolid in 2021, Simeone replaced Marcos Llorente with Geoffrey Kondogbia and later introduced Héctor Herrera for Correa.',
      ref: 'title'
    },
    {
      title: 'Raise the first line', topic: 'An aggressive 5-3-2 press while chasing a deficit', phase: 'Game management', side: 'A',
      shape: 'direct', setup: { H5:[23,45], H4:[24,20], H6:[30,32], A9:[30,28], A10:[33,42], A8:[39,35], A11:[43,10], H7:[41,15] }, ball: 'H1',
      focus: 'Red need a goal. Track the second striker as the ball returns to the side they have chosen to press.',
      question: 'Where can red regain while committing the midfield behind the two forwards?',
      build: [
        f('H5',{H5:[23,46], A10:[29,43], A8:[36,36], A9:[28,30]}),
        f('H1',{H1:[10,33], A9:[23,28], A10:[26,40], A11:[38,11]}),
        f('H4',{H4:[23,21], A9:[26,24], A10:[27,39], A8:[32,35], H6:[30,31]})
      ],
      finish: [
        f('A8',{A8:[28,28], H6:[30,33], A9:[25,23]}),
        f('A10',{A10:[21,39], H5:[21,45]})
      ],
      alternate: [
        f('H4',{A8:[34,29], A11:[35,13], H3:[26,60], H11:[45,59]}),
        f('H11',{H11:[49,61], A2:[63,54], H3:[30,62]})
      ],
      secondQuestion: 'Where can yellow go if red commit their midfield to stopping a short return?',
      why: 'The two red forwards push the short buildup toward one center back and #8 joins to win the inside pass. Red accept the space beyond their midfield because the match state rewards winning the ball high.',
      adjustment: 'Clear across the high press',
      trade: 'Yellow can bypass the overload rather than risk another short pass. The long ball has to land accurately enough for #11 to keep it before cover arrives.',
      watch: 'When a team is chasing, check whether their midfield advances with the front pair after a backpass. That change in distance marks a higher-risk press.',
      example: 'Atlético won the ball high to open the scoring at home against Dortmund in April 2024, before Dortmund changed their buildup to handle the press.',
      ref: 'dortmund'
    },
    {
      title: 'Turn back and run', topic: 'Attacking again immediately after a late recovery', phase: 'Game management', side: 'H',
      shape: 'counter', setup: { H9:[60,33], H10:[55,44], H6:[44,29], H2:[36,9], A6:[50,33], A8:[44,40], A11:[32,11], A4:[69,27] }, ball: 'H10',
      focus: 'Yellow need another goal late. Watch #9 hold an outlet while the nearest teammate sprints back.',
      question: 'Where can yellow reach the striker after cutting off red’s counter?',
      build: [
        f('A8',{A8:[43,41], H6:[41,31], H2:[35,14], H9:[60,33]}),
        f('A11',{A11:[31,10], H2:[29,15], H6:[38,26], H9:[59,34]}),
        f('H6',{H6:[36,23], H2:[30,14], H9:[61,34], A6:[46,31], H10:[52,44]})
      ],
      finish: [
        f('H9',{H9:[66,32], A4:[68,27], H10:[57,43]}),
        f('H10',{H10:[66,47], A5:[71,44]})
      ],
      alternate: [
        f('H6',{A6:[49,30], A4:[66,30], H7:[56,9], H11:[55,62]}),
        f('H7',{H7:[63,8], A3:[59,15], H9:[62,33]})
      ],
      secondQuestion: 'Where is yellow’s next outlet if red collapse around the striker instead of recovering wide?',
      why: 'Yellow #2 and #6 make it possible to stop the break without sending the striker back to the ball. When #6 wins the inside pass, #9 is already available to turn the recovery into a new attack.',
      adjustment: 'Collapse onto the first striker outlet',
      trade: 'Red’s recovering players can reduce the time #9 has to turn. Compressing the middle leaves a pass toward #7 before the red fullback catches up.',
      watch: 'After a late turnover, see if one forward stays usable while everyone else recovers. That player can keep a team chasing a goal dangerous even after losing it.',
      example: 'UEFA’s 2025 Leverkusen analysis traced a sequence in which Atlético raced back to stop a counter, attacked again and scored through Julián Álvarez.',
      ref: 'leverkusen'
    },
    {
      title: 'A safe second contact', topic: 'Defending a late corner while keeping an outlet', phase: 'Set pieces', side: 'H',
      shape: 'low', setup: { A7:[3,63], A9:[10,45], A8:[21,50], A10:[26,23], H11:[21,57], H9:[33,33], H8:[21,40], H5:[13,43] }, ball: 'A7',
      focus: 'With yellow leading in added time, follow #11 outside the aerial crowd when the first ball is cleared.',
      question: 'Where can yellow keep possession rather than send the ball straight back to the corner taker?',
      build: [
        f('A7',{A9:[10,46], H5:[13,43], H8:[20,39], H11:[22,57]}),
        f('A9',{A9:[9,43], H5:[12,41], H11:[24,57], A8:[20,48]}),
        f('H5',{H5:[12,40], A9:[10,44], H11:[25,58], H9:[34,34]})
      ],
      finish: [
        f('H11',{H11:[28,57], A8:[23,49], H5:[13,41]}),
        f('H9',{H9:[37,34], A6:[43,34]})
      ],
      alternate: [
        f('H5',{A8:[26,53], A2:[36,57], H7:[24,12], H4:[15,23]}),
        f('H7',{H7:[29,12], A10:[27,22], H6:[24,27]})
      ],
      secondQuestion: 'Where can yellow send the clearance if red close the outlet on the side of the corner?',
      why: 'Yellow #11 starts outside the group contesting the header and gives the defender something to aim at. Finding that player lets yellow use possession to take time and pressure away from their goal.',
      adjustment: 'Put two players around the near outlet',
      trade: 'Red can fight for the first controlled touch near the corner side. The extra players leave the opposite outlet available if yellow can direct the ball across.',
      watch: 'After a late corner, count how many defenders stay around the ball after the first header. A wide outlet gives them a way out besides another clearance.',
      example: 'Atlético’s 2014 final also showed the risk of repeated late deliveries, as Sergio Ramos equalized from a stoppage-time corner for Real Madrid.',
      ref: 'lisbon'
    },
    {
      title: 'Back in pairs', topic: 'Returning to a two-midfielder base to control the finish', phase: 'Game management', side: 'H',
      shape: 'mid', setup: { H6:[40,29], H8:[39,40], H9:[57,34], H10:[53,48], A9:[48,36], A8:[54,42], A6:[60,32] }, ball: 'A4',
      focus: 'With yellow one up in the 79th minute, watch the two central midfielders share pressure after the shape change.',
      question: 'Where can yellow recover possession without moving both midfielders forward?',
      build: [
        f('A6',{A6:[59,32], H6:[43,29], H8:[39,41], H9:[56,34]}),
        f('A8',{A8:[52,42], H6:[44,30], H8:[42,40], H10:[48,48]}),
        f('A8',{A8:[49,42], H8:[44,42], H6:[43,33], A9:[40,36], H10:[48,48]})
      ],
      finish: [
        f('H8',{H8:[46,40], A9:[41,36], H6:[43,33], H9:[58,35]}),
        f('H10',{H10:[55,49], A7:[57,56]})
      ],
      alternate: [
        f('A8',{A11:[51,9], H6:[44,32], H8:[43,42], A10:[55,24]}),
        f('A11',{A11:[45,8], H7:[42,13], H2:[28,9]})
      ],
      secondQuestion: 'Where can red play if the two midfielders preserve their central spacing?',
      why: 'Yellow #6 stays between the next receiver and the goal while #8 closes the pass. The restored pair allows a regain without opening the middle, and #10 can give the team a safe next action.',
      adjustment: 'Switch outside the restored pair',
      trade: 'Red avoid a central tackle by finding #11 in a separate lane. The wider reception lets yellow’s block move together and keeps red farther from goal.',
      watch: 'When a coach restores a two-player base, look for who presses and who stays in cover. The change matters if that split starts happening consistently.',
      example: 'Simeone restored a 4-4-2 against PSV in 2016. Tiago partnered Gabi and also played the pass for Antoine Griezmann’s second goal.',
      ref: 'psv'
    }
  ].map(clip);
})();
