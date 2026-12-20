(() => {
  const sources = {
    coach: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/rene-meulensteen-alex-ferguson-tactics/"],
    arsenal: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/01d9-0e72227e4426-5f39dc7f3886-1000--ronaldo-leads-ruthless-united-to-rome/"],
    tech: ["UEFA Technical Report", "https://www.uefa.com/MultimediaFiles/Download/Publications/uefa/UEFAMedia/88/42/23/884223_DOWNLOAD.pdf#page=82"],
    rome: ["UEFA Technical Report", "https://www.uefa.com/MultimediaFiles/Download/Publications/uefa/UEFAMedia/88/42/23/884223_DOWNLOAD.pdf#page=7"],
    tech10: ["UEFA Technical Report", "https://www.uefa.com/MultimediaFiles/Download/TechnicalReport/competitions/UCL/01/54/80/62/1548062_DOWNLOAD.pdf#page=82"],
    aberdeen: ["UEFA", "https://www.uefa.com/uefaeuropaleague/news/0191-0e6aad82d08b-0abd4c588720-1000--hewitt-s-glory-in-gothenburg/?lang=en"],
    bayern: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/0161-0e6a261d85bb-05dbbb7741b5-1000--united-super-subs-floor-bayern-at-the-death/"],
    milan: ["Manchester United", "https://www.manutd.com/en/mutv/videos/detail/when-ji-sung-park-man-marked-andrea-pirlo-ac-milan-v-man-utd"],
    inter: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/01d7-0e710cce1a34-a8d1d88ebd83-1000--holders-united-head-through-to-quarter-finals/"],
    villa: ["Manchester United", "https://www.manutd.com/en/news/utd-podcast-van-persie-recalls-2013-aston-villa-hat-trick"],
    carrick: ["Manchester United", "https://www.manutd.com/en/news/background-on-michael-carrick-man-utd-midfield-maestro"],
    barca: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/01cc-0e6f57e63121-abede49c4b0c-1000--fantastic-united-thrill-ferguson/"],
    chelsea: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/0252-0cdc403104e6-3dbb13e3b784-1000--2007-08-fate-favours-triumphant-united/"],
  };

  function team(prefix, positions) {
    return Object.fromEntries(positions.map((location, index) => [prefix + (index + 1), location]));
  }

  function shape(home, away) {
    return { ...team("H", home), ...team("A", away) };
  }

  const settled = shape(
    [[8,34],[64,8],[58,60],[45,24],[46,45],[59,34],[77,6],[68,23],[84,33],[72,43],[77,61]],
    [[96,34],[84,14],[85,54],[89,25],[89,43],[75,33],[73,51],[75,20],[56,24],[64,43],[69,12]]
  );
  const buildup = shape(
    [[7,34],[30,8],[33,60],[20,22],[21,48],[33,34],[53,7],[42,22],[60,34],[47,44],[55,61]],
    [[96,34],[69,13],[71,55],[74,27],[75,43],[51,32],[42,53],[47,24],[28,29],[32,42],[39,13]]
  );
  const middle = shape(
    [[8,34],[41,9],[43,60],[34,22],[35,45],[46,33],[61,7],[55,24],[69,32],[55,45],[62,60]],
    [[95,34],[76,13],[77,55],[79,26],[80,43],[63,33],[58,51],[61,21],[44,23],[48,44],[53,12]]
  );
  const deep = shape(
    [[6,34],[21,13],[21,55],[16,26],[16,43],[28,32],[34,10],[31,20],[48,34],[32,46],[33,59]],
    [[94,34],[46,9],[47,58],[59,25],[60,45],[43,32],[28,6],[38,22],[23,37],[40,47],[29,62]]
  );
  const press = shape(
    [[8,34],[62,13],[63,54],[55,25],[54,44],[62,34],[76,9],[69,25],[80,34],[70,44],[77,56]],
    [[96,34],[84,9],[86,59],[89,24],[89,43],[80,25],[66,6],[74,20],[63,44],[77,42],[69,62]]
  );
  const corner = shape(
    [[8,34],[72,10],[66,58],[85,29],[85,47],[71,35],[98,3],[76,32],[90,24],[88,37],[86,53]],
    [[97,34],[92,16],[92,52],[94,29],[93,42],[84,38],[89,12],[85,21],[69,23],[77,45],[80,56]]
  );

  function beat(ball, move) {
    return { ball, move };
  }

  function drill({
    title, topic, phase, focus, question, secondQuestion, formation,
    beside, ball, build, finish, alternate, why, adjustment, trade, watch, example, reference
  }) {
    const start = { ...formation, ...beside };
    const freeze = Object.assign({}, start, ...build.map((frame) => frame.move));
    const answer = finish[0].move[finish[0].ball] || freeze[finish[0].ball];
    const [source, url] = sources[reference];
    return {
      title, topic, phase, side: "H", focus, question, secondQuestion,
      start, ball, build, finish, alternate, answer, why, adjustment, trade, watch, example, source, url
    };
  }

  window.ferguson = [
    // Level 1
    drill({
      title: "Two shirts wide", topic: "Inside winger and overlapping fullback", phase: "Final third",
      focus: "Watch yellow #2 as #7 changes their distance from the touchline.",
      question: "Where does the next pass go to get beyond the wide defender?",
      secondQuestion: "With the defender staying outside, where can yellow receive nearer goal?",
      formation: settled, ball: "H6",
      build: [
        beat("H8", { H2:[67,8], H7:[75,10], A8:[73,22] }),
        beat("H7", { H7:[76,16], H2:[72,7], A2:[81,16], A11:[71,11] }),
        beat("H7", { H7:[78,19], H2:[77,6], A2:[83,19], H9:[85,34], A4:[90,26] })
      ],
      finish: [
        beat("H2", { H2:[88,8], A2:[85,16], H9:[88,34] }),
        beat("H9", { H2:[92,11], H9:[92,34], A4:[93,26], A5:[94,43] })
      ],
      alternate: [
        beat("H7", { A2:[86,10], H2:[81,5], A8:[77,26], H9:[86,34] }),
        beat("H9", { H9:[89,34], A4:[92,25], A5:[93,42] })
      ],
      why: "Yellow #7 carries inside and draws red #2 away from the line. Yellow #2 runs around the outside and takes the pass into the space that opened.",
      adjustment: "Hold the outside lane",
      trade: "Red #2 protects the overlap instead of following #7 inside. Yellow #7 can then play toward #9 from a more central passing angle.",
      watch: "When the winger cuts in, check whether the fullback accelerates outside and whether the defender follows the winger. An overlap is useful when that outside lane actually opens.",
      example: "Ferguson’s assistant René Meulensteen described moving wingers into pockets so their fullbacks could run outside them.",
      reference: "coach"
    }),
    drill({
      title: "Time to look", topic: "Depth run when the passer is free", phase: "Build-up",
      focus: "Track yellow #9 and the deeper red center back while the pass rolls across midfield.",
      question: "Where can a runner meet the next ball behind red’s high line?",
      secondQuestion: "Once the back line drops and its midfield follows, where can yellow receive and turn?",
      formation: middle, ball: "H4",
      beside: { H9:[68,34], H10:[60,45], A4:[74,25], A5:[75,42], A1:[92,34] },
      build: [
        beat("H5", { H5:[36,45], A9:[43,22], A10:[43,42] }),
        beat("H6", { H6:[48,32], H9:[69,34], A6:[64,32], H11:[62,63] }),
        beat("H6", { H6:[50,31], H9:[72,34], H10:[64,45], A4:[75,25], A5:[77,41] })
      ],
      finish: [
        beat("H9", { H9:[84,34], A4:[80,27], A5:[81,42], A1:[93,38] }),
        beat("H9", { H9:[89,33], A1:[94,37], A5:[87,42] })
      ],
      alternate: [
        beat("H6", { A4:[83,24], A5:[85,43], A6:[72,35], H9:[76,34], H10:[63,43] }),
        beat("H10", { H10:[64,44], A10:[53,42], A6:[72,33] })
      ],
      why: "Yellow #6 receives without immediate pressure. Yellow #9 stays in line with the defenders long enough to time a run beyond them as #6 plays forward.",
      adjustment: "Drop the back line",
      trade: "The retreat takes depth away and makes the long pass easier to defend. Yellow #10 can take the shorter pass in the space ahead of the retreating defenders.",
      watch: "Read the passer’s head and the defender’s feet together. Repeated runs started only when the passer has time reveal a team instruction.",
      example: "In the 2013 title clincher against Aston Villa, Wayne Rooney’s lofted pass found Robin van Persie running beyond the line for his volley.",
      reference: "villa"
    }),
    drill({
      title: "The far shoulder", topic: "Early cross to the far-side runner", phase: "Final third",
      focus: "Watch yellow #11 relative to red #3 when the opposite flank receives.",
      question: "Where should the next delivery meet the runner before the defenders can reset?",
      secondQuestion: "When the far defender drops with the runner, where is yellow’s next receiving pocket?",
      formation: settled, ball: "H4",
      beside: { H2:[78,10], H7:[69,7], H11:[81,56], A5:[88,39], A3:[89,52] },
      build: [
        beat("H6", { H2:[78,9], H8:[70,23], A11:[68,15] }),
        beat("H8", { H9:[85,32], H11:[82,56], A2:[85,15], A6:[77,33] }),
        beat("H2", { H2:[81,9], H11:[85,56], A3:[88,49], A2:[87,15], H10:[76,44] })
      ],
      finish: [
        beat("H11", { H11:[94,46], H9:[91,29], A3:[89,48], A1:[96,30], A5:[91,38] }),
        beat("H11", { H11:[95,42], A3:[92,48], A1:[98,36], A5:[92,34] })
      ],
      alternate: [
        beat("H2", { A3:[93,50], A5:[93,39], H11:[87,55], H10:[77,43] }),
        beat("H10", { H10:[78,43], A6:[79,34], A3:[95,49] })
      ],
      why: "Yellow #2 delivers before the defense can settle. Yellow #11 arrives beyond red #3 while that defender is still looking across the box at the ball.",
      adjustment: "Drop with the far runner",
      trade: "Red #3 starts deeper and takes away #11’s space. The retreat leaves yellow #10 available for a shorter angled delivery to the edge of the box.",
      watch: "As the wide passer looks up, follow the far winger’s first step. Arriving as the cross comes distinguishes a timed run from waiting in the box.",
      example: "Cristiano Ronaldo headed United in front against Chelsea in the 2008 Champions League final.",
      reference: "chelsea"
    }),
    drill({
      title: "Different depths", topic: "A second striker drops off", phase: "Final third",
      focus: "Track yellow #9 and #10 as the red center backs decide who will follow.",
      question: "Where can yellow find a forward who can turn between the lines?",
      secondQuestion: "With a center back pulled out of line, where can the next pass reach the remaining striker?",
      formation: settled, ball: "H5",
      beside: { H10:[83,43], H8:[66,21], A6:[75,29] },
      build: [
        beat("H6", { H9:[85,32], H10:[81,44], A5:[90,42] }),
        beat("H8", { H8:[70,22], H10:[78,42], A6:[76,30], A8:[76,19] }),
        beat("H6", { H6:[64,33], H10:[73,40], H9:[85,33], A5:[88,43] })
      ],
      finish: [
        beat("H10", { H10:[77,40], H9:[86,30], A6:[78,31] }),
        beat("H7", { H7:[83,8], H10:[79,38], A2:[85,13] })
      ],
      alternate: [
        beat("H6", { A5:[78,44], H10:[73,39], H9:[85,34], A4:[86,24] }),
        beat("H9", { H9:[92,34], A4:[89,25], A5:[81,42], A1:[97,37] })
      ],
      why: "Yellow #9 keeps the back line occupied while #10 drops into the space ahead of it. Since red #5 holds depth, #10 can receive and face goal.",
      adjustment: "Follow the second striker",
      trade: "Red #5 leaves the line to deny #10 the turn. Yellow #9 can now time a run beyond the defender’s original position.",
      watch: "Check whether the two forwards routinely show on different lines. If one comes short, the other should still threaten the space behind.",
      example: "UEFA noted that the introduction of Carlos Tévez as a second striker in the 2009 final let Ryan Giggs drop back into midfield.",
      reference: "rome"
    }),
    drill({
      title: "Against the line", topic: "Touchline pressing trap", phase: "Out of possession",
      focus: "Track yellow #7 and #8 as red sends a pass toward its wide defender.",
      question: "Where can yellow win the next ball if red tries to escape down the flank?",
      secondQuestion: "With the wide route shut, where does red find its next receiver?",
      formation: press, ball: "A4",
      beside: { H7:[77,10], H8:[70,25], H9:[82,31], A2:[88,7], A7:[69,6], A6:[83,25] },
      build: [
        beat("A1", { H9:[83,32], H7:[78,10], H8:[72,23], A4:[90,23] }),
        beat("A4", { H9:[84,30], H7:[80,11], H8:[74,23], A2:[89,7], A8:[72,18] }),
        beat("A2", { H7:[83,10], H8:[77,21], H9:[85,29], A7:[72,6], A6:[83,22] })
      ],
      finish: [
        beat("H7", { H7:[81,7], A7:[74,6], H8:[78,18], A2:[88,8] }),
        beat("H9", { H9:[90,30], H7:[83,9], A4:[93,23] })
      ],
      alternate: [
        beat("A4", { A4:[92,23], H7:[84,9], H9:[86,29], A5:[89,46] }),
        beat("A5", { A5:[87,47], A3:[85,59], H10:[74,46], H9:[89,30] })
      ],
      why: "Yellow #7 closes from inside and yellow #8 blocks the pass into midfield. Red #2 is steered toward the line, where #7 can get to the next ball first.",
      adjustment: "Recycle through the center back",
      trade: "Red #2 goes back early enough to escape the trap. The press is still concentrated on that flank, so red can switch through #5.",
      watch: "Watch the inside outlet as the winger presses. The trap is deliberate when a teammate screens midfield before the wide player starts to close.",
      example: "Meulensteen recalled that Ferguson wanted United to press aggressively in chosen zones as one of several defensive approaches.",
      reference: "coach"
    }),
    drill({
      title: "A way out", topic: "First pass away from the regain", phase: "Transition",
      focus: "Watch yellow #11 and red #3 as red commits players to the other flank.",
      question: "Where can yellow’s first forward pass escape the pressure after this regain?",
      secondQuestion: "With the wide outlet covered, where can yellow build the counter from underneath?",
      formation: deep, ball: "A8",
      beside: { H11:[41,56], H10:[36,46], A3:[43,60], A6:[42,29], H9:[50,35] },
      build: [
        beat("A7", { H2:[24,12], H7:[32,13], A7:[27,7], A2:[41,9] }),
        beat("A8", { H8:[30,20], H6:[28,28], A8:[35,20], H11:[48,58] }),
        beat("H8", { H8:[32,19], H6:[28,29], H11:[51,58], A8:[36,21], A6:[40,29] })
      ],
      finish: [
        beat("H11", { H11:[59,56], A3:[48,58], A5:[60,45], H9:[57,36] }),
        beat("H9", { H9:[67,35], H11:[64,52], A5:[64,43], A4:[63,24] })
      ],
      alternate: [
        beat("H8", { A3:[53,56], A5:[60,50], H10:[37,42], H11:[55,62] }),
        beat("H10", { H10:[39,42], A10:[45,47], H9:[56,35] })
      ],
      why: "Yellow #11 stays wide while red crowds the regain around #8. The diagonal first pass bypasses nearby pressure and releases a runner who is already facing upfield.",
      adjustment: "Protect the wide outlet",
      trade: "Red #3 starts recovering across the winger’s path before the pass leaves. That opens an underneath pass into yellow #10, who can start the counter facing forward.",
      watch: "Scan beyond the tackle for a winger who has already turned upfield. That movement is a better indicator of a planned outlet than a clearance that happens to go wide.",
      example: "UEFA’s 2008/09 observers singled out Ferguson’s United for fast counterattacks launched from deep or midfield.",
      reference: "tech"
    }),
    drill({
      title: "Beyond the crowd", topic: "Trailing receiver at the edge", phase: "Final third",
      focus: "Track yellow #8 while the red midfield turns to follow the forwards.",
      question: "Where can a return pass find a player arriving with a clear view of goal?",
      secondQuestion: "Once the edge is screened, where can yellow receive beyond the defenders inside the box?",
      formation: settled, ball: "H10",
      beside: { H3:[73,60], H11:[82,61], H8:[71,36], A3:[86,54], A6:[78,30], A7:[75,51] },
      build: [
        beat("H3", { H3:[78,61], H11:[85,60], H9:[85,34], A3:[88,55] }),
        beat("H11", { H11:[89,61], H8:[75,35], H9:[88,40], A5:[96,45], A7:[82,51] }),
        beat("H11", { H11:[94,59], H8:[78,37], H9:[92,42], A1:[97,38], A6:[85,32], A3:[89,54] })
      ],
      finish: [
        beat("H8", { H8:[83,37], H10:[77,46], A6:[89,30], A7:[84,52] }),
        beat("H8", { H8:[86,35], A4:[91,26], A6:[92,30] })
      ],
      alternate: [
        beat("H11", { A6:[85,36], H8:[79,37], H7:[89,9], A2:[88,18] }),
        beat("H7", { H7:[94,24], H9:[93,42], A2:[89,17], A4:[97,28], A1:[97,35] })
      ],
      why: "Yellow #9 takes the center backs toward the goal and #8 arrives later at the edge. The backward delivery reaches #8 before the midfield can recover facing out.",
      adjustment: "Station a midfielder at the edge",
      trade: "Red #6 holds the cutback lane near #8 instead of sinking toward the goal. The crosser can lift the ball beyond the crowd for the far runner.",
      watch: "Once the ball nears the byline, follow the midfielder who slows or waits near the edge. A late arrival stays clear of defenders who are occupied by the first runs.",
      example: "Manchester United’s account of Michael Carrick’s partnership with Paul Scholes describes Carrick securing midfield while Scholes probed and made runs forward.",
      reference: "carrick"
    }),
    drill({
      title: "Before contact", topic: "Corner run away from a marker", phase: "Set pieces",
      focus: "Watch yellow #4’s first movement while red #8 checks the near side of the box.",
      question: "Where should the corner meet the player who escapes their marker?",
      secondQuestion: "With the aerial route covered, where is the next clean receiving spot after the short option?",
      formation: corner, ball: "H7",
      build: [
        beat("H7", { H4:[87,29], A8:[87,23], H9:[91,24] }),
        beat("H7", { H4:[86,25], H9:[92,23], A8:[88,20], H8:[76,29] }),
        beat("H7", { H4:[86,31], A8:[89,25], H10:[88,38], H2:[86,9] })
      ],
      finish: [
        beat("H4", { H4:[92,34], A4:[96,27], A8:[90,28], H9:[94,22] }),
        beat("H4", { H4:[94,34], A5:[95,42], A1:[98,36], H10:[90,40] })
      ],
      alternate: [
        beat("H2", { H2:[93,8], A2:[96,16], A8:[90,30], A4:[94,29] }),
        beat("H8", { H8:[77,25], H10:[84,43], A9:[70,23], A6:[84,38] })
      ],
      why: "Yellow #4 feints toward the near area and red #8 follows that first movement. The change of direction separates them and gives #4 a run toward the delivery.",
      adjustment: "Protect the central landing zone",
      trade: "Red’s near defender closes the short option while #8 holds the central landing zone. Yellow use the short pass to open a return toward #8 outside the box.",
      watch: "Find the eventual header before the kick. A first movement away from the landing zone and a sharp second movement toward it distinguish a planned run.",
      example: "Nemanja Vidić escaped Patrick Vieira and headed Ryan Giggs’s corner in against Inter in the 2009 Champions League knockout round.",
      reference: "inter"
    }),
    // Level 2
    drill({
      title: "Then it quickens", topic: "Change of tempo across midfield", phase: "Build-up",
      focus: "Watch when yellow #8 and #11 start moving as the ball goes side to side.",
      question: "Where can yellow find a forward-facing player as red’s midfield shifts?",
      secondQuestion: "When red’s far midfielder holds their depth, where can yellow gain territory outside the block?",
      formation: middle, ball: "H4",
      build: [
        beat("H5", { A9:[42,26], A10:[43,46], H11:[63,63], H8:[56,25] }),
        beat("H6", { H6:[48,34], H8:[58,23], H10:[58,44], A6:[59,34], A7:[55,48], A8:[59,19] }),
        beat("H4", { H4:[40,25], H8:[62,21], H10:[59,45], H11:[64,63], A9:[44,23], A8:[57,18], A10:[47,42] })
      ],
      finish: [
        beat("H8", { H8:[65,24], H7:[67,9], H9:[72,32], A8:[60,18], A6:[62,34] }),
        beat("H7", { H7:[74,9], A2:[78,16], H8:[69,23] })
      ],
      alternate: [
        beat("H5", { A8:[64,24], A6:[61,34], H8:[64,16], H11:[66,63], H5:[41,49] }),
        beat("H11", { H11:[72,63], A7:[60,52], A3:[77,58] })
      ],
      why: "The sideways circulation moves red #8 toward the previous receiving lane. Yellow #8 accelerates behind that shift and meets a firmer forward pass from #4.",
      adjustment: "Hold a midfielder between the lines",
      trade: "Red #8 stays in the pocket that yellow #8 wanted to attack. Yellow #5 can use the width of the far side while that midfielder guards the inside lane.",
      watch: "Listen for the tempo change in the sequence, then look away from the ball. The forward run should begin while the preceding pass still looks like routine circulation.",
      example: "Meulensteen recalled that Ferguson asked his midfielders to establish possession rhythm and then change it when the game opened.",
      reference: "coach"
    }),
    drill({
      title: "The deep point", topic: "A single pivot beneath two eights", phase: "Build-up",
      focus: "Watch yellow #6, #8 and #10 as red’s two forwards trade pressing roles.",
      question: "Where can the spare midfielder receive beyond the two forwards?",
      secondQuestion: "With the forward screening the pivot, where can the next pass reach outside that screen?",
      formation: buildup, ball: "H5",
      beside: { H6:[39,34], H8:[50,22], H10:[52,43], A6:[55,32], A8:[53,20], A10:[32,40] },
      build: [
        beat("H4", { H4:[22,20], H6:[39,31], A9:[27,25], A10:[31,43] }),
        beat("H1", { H1:[9,35], A9:[20,28], A10:[26,44], A8:[55,24], H8:[54,15], H10:[54,45] }),
        beat("H5", { H5:[25,49], H6:[41,34], A9:[23,26], A10:[30,46], A6:[54,33] })
      ],
      finish: [
        beat("H6", { H6:[43,33], H8:[58,16], A10:[32,44], A6:[51,34] }),
        beat("H10", { H10:[57,44], H6:[46,32], A6:[50,30], A5:[72,42] })
      ],
      alternate: [
        beat("H5", { A10:[34,39], A9:[26,26], H3:[36,60], A7:[43,52] }),
        beat("H3", { H3:[39,62], H11:[57,62], A7:[45,54], A10:[37,40] })
      ],
      why: "Yellow #8 and #10 stay beyond red’s midfield and occupy its attention. Beneath them, #6 receives once the two red forwards split to cover the center backs.",
      adjustment: "Screen the single pivot",
      trade: "Red #10 backs off to close the path to yellow #6. That gives #5 time and an angle to reach the fullback outside the press.",
      watch: "Check whether one midfielder consistently stays below the other two. Is the pivot free because the first press splits, or are the center backs just trading unthreatening passes?",
      example: "Against Arsenal in 2009, Ferguson used Michael Carrick as the holder beneath the more advanced Anderson and Darren Fletcher.",
      reference: "rome"
    }),
    drill({
      title: "From behind play", topic: "Wide winger and delayed midfield run", phase: "Final third",
      focus: "Track yellow #8 as yellow #7 holds their distance from the touchline.",
      question: "Where should the winger pass to meet the runner coming from midfield?",
      secondQuestion: "With red’s midfielder following the run, where can yellow find a player facing the field?",
      formation: settled, ball: "H4",
      beside: { H2:[62,15], H8:[64,27], H7:[76,6], A2:[82,13], A8:[75,22] },
      build: [
        beat("H6", { H2:[66,16], H8:[67,24], H7:[77,6], A8:[74,23] }),
        beat("H7", { H7:[80,7], A2:[85,12], A8:[76,26], H8:[72,23], H9:[85,34] }),
        beat("H7", { H7:[83,9], H8:[77,23], A8:[75,27], A2:[88,13], A4:[91,27], H10:[73,44] })
      ],
      finish: [
        beat("H8", { H8:[89,21], H9:[90,34], A2:[90,13], A4:[93,27] }),
        beat("H9", { H9:[93,35], H8:[94,20], A1:[98,32], A5:[94,44] })
      ],
      alternate: [
        beat("H7", { A8:[84,24], H8:[87,21], A2:[88,13], H6:[63,33] }),
        beat("H6", { H6:[66,33], H10:[75,45], A6:[78,33] })
      ],
      why: "Yellow #7 holds width and yellow #2 stays underneath. Red #8 watches the wide pass long enough for yellow #8 to arrive on the inside from deeper midfield.",
      adjustment: "Send the midfielder with the run",
      trade: "Red #8 tracks the runner toward the box and blocks the inside channel. Yellow #6 is free to receive the set-back and change the point of attack.",
      watch: "Count which player runs ahead of the winger. A midfielder coming from depth while the fullback stays connected is a different pattern from a standard overlap.",
      example: "Meulensteen described Ferguson sometimes holding his fullbacks inside to free the winger down the line and send midfielders running from deep.",
      reference: "coach"
    }),
    drill({
      title: "The runner’s effect", topic: "Decoy overlap opens an inside carry", phase: "Final third",
      focus: "Follow red #2’s feet when yellow #2 runs past the winger.",
      question: "Where can the ball carrier go once the fullback turns to follow the runner?",
      secondQuestion: "With red’s fullback holding the inside lane, where is the next forward reception?",
      formation: settled, ball: "H6",
      beside: { H7:[73,12], H2:[63,6], A2:[83,15], A11:[70,15] },
      build: [
        beat("H8", { H8:[70,24], H2:[67,6], H7:[75,13], A11:[71,10] }),
        beat("H7", { H7:[77,14], H2:[74,5], A2:[85,13], A8:[76,24] }),
        beat("H7", { H7:[80,15], H2:[81,5], A2:[87,9], H9:[87,34], A4:[91,27] })
      ],
      finish: [
        beat("H7", { H7:[87,22], H2:[89,5], A2:[92,10], A4:[92,28] }),
        beat("H9", { H9:[92,34], H7:[89,24], A4:[95,27], A5:[94,42] })
      ],
      alternate: [
        beat("H7", { A2:[88,17], A4:[91,28], H2:[85,5], H7:[81,13] }),
        beat("H2", { H2:[92,6], A2:[89,15], H9:[90,33] })
      ],
      why: "Yellow #2’s run takes red #2 toward the line. Yellow #7 uses the inside space with the ball while #9 holds the center back.",
      adjustment: "Pass the runner on",
      trade: "Red #2 stays between the ball and the near post but has no immediate cover for the outside runner. Yellow #7 can now release #2 down that lane.",
      watch: "An overlap can change the defender’s stance without receiving a pass. Watch the defender turn before deciding whether the runner was the target or the decoy.",
      example: "UEFA’s 2008/09 technical report highlighted overlapping fullbacks and variety on the flanks as Ferguson’s United reached the final.",
      reference: "tech"
    }),
    drill({
      title: "The next defender", topic: "Center-back step with cover behind", phase: "Out of possession",
      focus: "Watch yellow #5 when yellow #4 steps toward the red striker.",
      question: "Where can yellow win the next pass as the striker checks short?",
      secondQuestion: "With the striker holding their position, where can red receive a safer pass outside the covered channel?",
      formation: deep, ball: "A6",
      beside: { H4:[18,27], H5:[15,41], H6:[28,29], A9:[23,35], A7:[32,7], A8:[37,22] },
      build: [
        beat("A8", { A8:[35,22], A9:[25,34], H4:[20,27], H5:[16,42] }),
        beat("A10", { A10:[39,45], A9:[26,35], H4:[21,28], H5:[17,40] }),
        beat("A6", { A6:[39,31], A9:[26,34], H4:[22,29], H5:[18,40], H6:[30,26] })
      ],
      finish: [
        beat("H4", { H4:[27,31], A9:[23,35], H5:[19,41], H6:[32,26] }),
        beat("H7", { H7:[42,10], H4:[30,30], A2:[44,14] })
      ],
      alternate: [
        beat("A8", { A9:[21,35], H4:[22,27], H5:[17,42], A8:[35,21], A7:[30,6] }),
        beat("A7", { A7:[27,7], H2:[22,15], H7:[35,12] })
      ],
      why: "Yellow #4 can attack the pass into the striker because #5 stays goal-side as cover. Their stagger lets #4 step without abandoning the space behind them.",
      adjustment: "Pin the cover defender",
      trade: "Red #9 stays high enough to occupy #5 and removes the easy checking pass. Red instead moves the ball outside, where it can receive before the fullback arrives.",
      watch: "When a center back goes early, locate the other one. A deeper, narrower covering position makes a step into midfield more deliberate and less exposed.",
      example: "UEFA identified the Vidić, Ferdinand and Van der Sar triangle as a reliable part of United’s 2008/09 structure.",
      reference: "tech"
    }),
    drill({
      title: "The extra sprint", topic: "Counterattack with a trailing central runner", phase: "Transition",
      focus: "After the ball changes hands, watch what yellow #9 does while yellow #10 has it.",
      question: "Where will the next pass release the counter outside red’s recovering midfield?",
      secondQuestion: "With the flank covered, where can the trailing runner arrive for the next pass?",
      formation: middle, ball: "A10",
      beside: { H9:[61,32], H10:[51,41], H11:[57,59], A6:[62,28], A8:[63,19], A3:[72,54], A5:[75,43] },
      build: [
        beat("A8", { H8:[57,23], A8:[61,20], A10:[47,38], H11:[59,60] }),
        beat("H6", { H6:[50,32], H9:[63,31], A6:[60,27], H10:[54,40] }),
        beat("H10", { H10:[59,39], H11:[65,60], H9:[67,32], A5:[74,42], A3:[74,54] })
      ],
      finish: [
        beat("H11", { H11:[77,62], H9:[77,34], A3:[78,55], A5:[79,45] }),
        beat("H9", { H9:[88,35], H11:[86,60], A4:[89,25], A5:[86,43] })
      ],
      alternate: [
        beat("H10", { A3:[79,62], A5:[80,51], H9:[74,30], H11:[73,56] }),
        beat("H9", { H9:[83,30], H7:[71,8], A4:[86,23], A5:[83,48] })
      ],
      why: "Yellow #11 sprints into a separate wide lane as #10 accelerates with the ball. Yellow #9 leaves after the first outlet develops, so #11 has a central runner when red turns toward the wing.",
      adjustment: "Recover toward the wide outlet",
      trade: "Red #3 cuts off the pass to #11 while #5 provides cover outside. The movement leaves a central lane for yellow #9 to receive directly.",
      watch: "Follow the player who gives up the ball or trails the first carrier. Continuing through the middle after the release is what provides an option at the end of the break.",
      example: "In 2009 against Arsenal, Cristiano Ronaldo began a counter, continued through the middle and arrived to finish after Ji-Sung Park found Wayne Rooney.",
      reference: "arsenal"
    }),
    drill({
      title: "Across the pack", topic: "Corner flick-on with a separate far run", phase: "Set pieces",
      focus: "Track yellow #9 and #11 to see whether they converge on the same part of the box.",
      question: "Where should the corner reach its first yellow contact?",
      secondQuestion: "With red guarding the short flick, where can the deeper cross find a runner directly?",
      formation: corner, ball: "H7",
      beside: { H9:[86,22], H11:[86,47], H5:[79,52], A8:[90,25], A3:[94,52] },
      build: [
        beat("H7", { H9:[87,19], H11:[88,46], A8:[88,24], A3:[94,52] }),
        beat("H7", { H9:[89,19], H11:[88,49], H4:[86,31], A4:[94,28] }),
        beat("H7", { H9:[90,21], H11:[90,50], A8:[86,25], A5:[93,41] })
        ],
      finish: [
        beat("H9", { H9:[94,24], H11:[93,47], A4:[97,29], A8:[89,25] }),
        beat("H11", { H11:[96,43], H9:[95,23], A5:[93,39], A1:[98,34] })
      ],
      alternate: [
        beat("H7", { A4:[94,23], A8:[86,19], A3:[91,45], H5:[84,53], H11:[89,48] }),
        beat("H5", { H5:[94,54], H11:[89,43], A3:[94,46], A5:[94,38] })
      ],
      why: "Yellow #9 attacks the first contact while #11 maintains a separate run beyond the pack. The glance changes the ball’s direction before the far defenders can reset.",
      adjustment: "Double the first contact",
      trade: "Red adds a defender to the near lane and brings the far defender inside to guard the flick. The direct delivery can now travel over them toward #5’s wider run.",
      watch: "At the moment of the kick, identify who can win the first contact and who has stayed outside that duel. Separate runs give the flick a purpose.",
      example: "In the 1999 final, Teddy Sheringham glanced David Beckham’s second stoppage-time corner into Ole Gunnar Solskjær’s path.",
      reference: "bayern"
    }),
    drill({
      title: "The dropping ball", topic: "High press with midfield positioned for the clearance", phase: "Out of possession",
      focus: "Watch yellow #6 while the three nearest yellow shirts close the short exits.",
      question: "Where can yellow collect the ball after the keeper is forced to play long?",
      secondQuestion: "When red shows a short receiver outside the pressure, where does the ball go instead?",
      formation: press, ball: "A4",
      beside: { H6:[61,32], H9:[81,33], A9:[65,43], A6:[81,22], A2:[87,8] },
      build: [
        beat("A1", { H9:[85,34], H7:[81,12], H11:[83,53], A5:[90,44] }),
        beat("A5", { H9:[85,39], H11:[86,51], H6:[63,32], A9:[64,42] }),
        beat("A1", { H9:[89,36], H7:[84,12], H11:[88,54], H8:[73,27], A9:[65,42], A6:[83,23] })
      ],
      finish: [
        beat("H6", { H6:[61,37], A9:[66,40], H10:[68,46], H9:[86,35] }),
        beat("H10", { H10:[71,46], A10:[79,43], H11:[90,53] })
      ],
      alternate: [
        beat("A1", { A2:[90,6], A4:[91,22], H7:[84,14], H8:[77,28], H9:[88,37] }),
        beat("A2", { A2:[91,7], H7:[88,15], H9:[90,39] })
      ],
      why: "Yellow’s front three make the short passes unattractive. Yellow #6 stays close enough to the aerial contest to collect the ball that drops behind it.",
      adjustment: "Widen the fullback for the keeper",
      trade: "Red creates a short outlet beyond the angle of the first presser. That lets the goalkeeper keep possession and postpones the second-ball duel yellow had prepared for.",
      watch: "After the forwards jump, find the deepest midfielder. A team ready for the long ball has someone already positioned underneath the contest.",
      example: "Meulensteen described Ferguson coaching an aggressive high press as well as deeper approaches for games that required them.",
      reference: "coach"
    }),
    // Level 3
    drill({
      title: "Follow the organizer", topic: "Man-mark the deep playmaker", phase: "Out of possession",
      focus: "Track yellow #10 whenever red #6 moves to ask for the ball.",
      question: "Where can yellow intercept when the center back looks for the next outlet?",
      secondQuestion: "After red moves the playmaker closer to its own goal, where can the next receiver escape the marker?",
      formation: press, ball: "A5",
      beside: { H10:[75,33], A6:[80,30], H8:[72,21], A8:[76,15], A4:[91,23] },
      build: [
        beat("A1", { A6:[81,32], H10:[77,36], H9:[84,36] }),
        beat("A4", { A6:[81,28], H10:[77,30], A8:[77,14], H8:[73,20] }),
        beat("A4", { A6:[84,30], H10:[80,33], H8:[76,22], A8:[76,14], H9:[89,32] })
      ],
      finish: [
        beat("H8", { H8:[79,17], A8:[75,13], H9:[88,31], A4:[92,23] }),
        beat("H9", { H9:[91,30], H8:[82,17], A5:[94,42] })
      ],
      alternate: [
        beat("A1", { A6:[91,36], H10:[85,34], H9:[87,25], A5:[90,47], A3:[87,60] }),
        beat("A3", { A3:[84,61], H11:[78,56], H10:[86,35], A6:[92,36] })
      ],
      why: "Yellow #10 follows red #6 across multiple positions and takes away the usual link from defense to midfield. Yellow #8 can read the next pass wide and step into its path.",
      adjustment: "Drop the marked player between the defenders",
      trade: "Red #6 takes their marker toward the keeper and opens a passing angle across the other side. Red can use the far fullback before yellow reshuffles.",
      watch: "Look at the same matchup during two or three passes. A marker who follows the playmaker even away from the ball is a stronger signal than a midfielder briefly occupying the same area.",
      example: "Ferguson used Ji-Sung Park to track Andrea Pirlo when United played AC Milan in 2010.",
      reference: "milan"
    }),
    drill({
      title: "Past the queue", topic: "Direct pass to a striker against matched pressure", phase: "Build-up",
      focus: "Watch yellow #9 as the red front players step onto both center backs.",
      question: "Where can the keeper find a target beyond the short passing options red has taken away?",
      secondQuestion: "Once red backs off to crowd that target, where is the next clean outlet?",
      formation: buildup, ball: "H4",
      beside: { H9:[57,34], H10:[49,43], A4:[62,28], A5:[64,41], H5:[19,51] },
      build: [
        beat("H5", { H5:[20,52], A9:[25,25], A10:[27,47], A11:[36,13] }),
        beat("H4", { H4:[18,22], A9:[22,25], A10:[26,47], H9:[55,34], A4:[61,28] }),
        beat("H1", { H1:[9,35], H9:[53,35], H10:[50,45], A9:[19,27], A10:[23,48], A4:[60,28] })
      ],
      finish: [
        beat("H9", { H9:[55,34], H10:[53,44], A4:[60,29], A6:[49,31] }),
        beat("H10", { H10:[56,44], H9:[58,34], A5:[64,40], A6:[52,31] })
      ],
      alternate: [
        beat("H1", { A9:[25,34], A10:[31,46], A6:[48,37], A4:[59,29], H2:[32,10] }),
        beat("H2", { H2:[35,9], A11:[41,15], H7:[57,7] })
      ],
      why: "The passes across the back draw red’s first line onto the two center backs. Yellow #9 stays available to take the ball with #10 close enough to play the next pass.",
      adjustment: "Drop pressure toward the striker",
      trade: "Red commits more bodies to the striker and the knockdown. The goalkeeper can now take the shorter wide option that the original high press took away.",
      watch: "Watch the players nearest the striker before a long pass. A target with someone ready underneath is a coordinated choice rather than a clearance.",
      example: "UEFA’s 2009/10 report described United building through Edwin van der Sar and varying their short passing and diagonals.",
      reference: "tech10"
    }),
    drill({
      title: "Stay connected", topic: "Hand off an inside-drifting winger", phase: "Out of possession",
      focus: "Track yellow #2 and #6 as red #7 leaves the touchline.",
      question: "Where does yellow have cover to take the ball as the winger attempts to enter the center?",
      secondQuestion: "Once the inside receiver is passed on, where can red still receive beyond the crowded side?",
      formation: deep, ball: "A2",
      beside: { A7:[28,8], H2:[23,14], H6:[28,31], H8:[32,21], A8:[39,24] },
      build: [
        beat("A7", { A7:[27,11], H2:[23,15], H8:[31,21], H6:[29,30] }),
        beat("A8", { A7:[25,18], H2:[22,13], H8:[30,23], A8:[37,22] }),
        beat("A8", { A7:[25,24], H2:[22,15], H6:[29,28], H8:[33,23], A11:[28,60] })
      ],
      finish: [
        beat("H6", { H6:[27,25], A7:[23,23], H2:[21,13], A8:[36,21] }),
        beat("H9", { H9:[52,31], H6:[32,25], H8:[32,16], A6:[43,33] })
      ],
      alternate: [
        beat("A6", { A6:[41,35], A7:[25,24], A11:[27,60], H11:[34,57] }),
        beat("A11", { A11:[24,60], H3:[22,53], H11:[32,59] })
      ],
      why: "Yellow #2 stays in the back line rather than chasing the winger inward. Yellow #6 takes over the central movement while #8 closes the original passer.",
      adjustment: "Move the ball outside the block",
      trade: "Red abandons the crowded inside route and recycles through #6. Yellow’s narrow handoff protects the middle but leaves space for the far winger.",
      watch: "Follow the fullback after a winger cuts inside. When the fullback stays and a midfielder takes over, the defending line is choosing to protect its shape.",
      example: "After the 2008 Barcelona semifinal, Ferguson credited United’s defense with protecting space under sustained pressure.",
      reference: "barca"
    }),
    drill({
      title: "Behind the first run", topic: "Defend the cutback with a second line", phase: "Out of possession",
      focus: "Watch yellow #6 as the center backs follow red runners toward goal.",
      question: "Where can yellow block the cutback once red reaches the byline?",
      secondQuestion: "If the cutback is denied and red delays, where can the near runner receive instead?",
      formation: deep, ball: "A10",
      beside: { A11:[18,60], A9:[21,39], A7:[24,10], H3:[18,54], H5:[15,44], H6:[28,39], H11:[31,60] },
      build: [
        beat("A3", { A3:[34,58], A11:[16,60], H3:[18,53], A9:[20,40] }),
        beat("A11", { A11:[13,57], A9:[17,37], H5:[13,44], H6:[25,40], H11:[27,58] }),
        beat("A11", { A11:[7,54], A9:[14,34], H5:[12,43], H6:[24,40], H3:[13,52], H10:[34,51], A10:[31,45] })
      ],
      finish: [
        beat("H6", { H6:[23,42], A10:[29,43], H5:[11,40], H1:[5,34] }),
        beat("H10", { H10:[35,46], H6:[27,42], A10:[30,39] })
      ],
      alternate: [
        beat("A11", { A11:[7,51], H6:[23,43], H3:[13,54], A9:[13,32], H1:[5,36] }),
        beat("A9", { A9:[10,31], H4:[14,25], H5:[14,45], H1:[5,36] })
      ],
      why: "Yellow’s center backs stay with the close runners while #6 guards the space behind them. The midfielder can intercept the backward delivery red intended for #10.",
      adjustment: "Delay and deliver toward the first post",
      trade: "Red sees yellow #6 staying in the cutback lane and lets #9 move to the near side of goal. The direct ball asks the defenders closer to the goal to react instead.",
      watch: "When play gets to the byline, count how many defenders retreat into the first line. Look for one midfielder holding a different depth where a cutback would land.",
      example: "Ferguson said United concentrated on protecting space as Barcelona chased an equalizer in the 2008 semifinal.",
      reference: "barca"
    }),
    drill({
      title: "A chosen matchup", topic: "Target a far-side aerial mismatch", phase: "Final third",
      focus: "Track red #3 and yellow #11 while yellow combines away from them.",
      question: "Where can the delivery find yellow’s aerial threat against one defender?",
      secondQuestion: "With a second red player helping in the air, where can yellow play into the space that defender left?",
      formation: settled, ball: "H6",
      beside: { H11:[84,58], A3:[89,53], H2:[71,10], H9:[86,31], A5:[91,40] },
      build: [
        beat("H7", { H7:[81,7], H2:[75,10], A2:[85,13], H11:[85,57] }),
        beat("H8", { H8:[74,21], H9:[88,30], A4:[90,25], A6:[78,30], A8:[78,25], H11:[86,55] }),
        beat("H2", { H2:[79,10], H7:[86,7], H11:[88,54], A3:[92,56], A5:[92,40] })
      ],
      finish: [
        beat("H11", { H11:[95,47], A3:[92,52], H9:[93,29], A1:[97,34] }),
        beat("H11", { H11:[96,43], A3:[92,49], A5:[95,38], A1:[99,35] })
      ],
      alternate: [
        beat("H2", { A5:[94,49], A3:[91,56], H11:[89,52], H10:[77,40], A6:[82,29] }),
        beat("H10", { H10:[81,39], H9:[91,29], A5:[93,50], A6:[84,30] })
      ],
      why: "Yellow keep the crosser on one side while #11 arrives against red #3 on the other. The aim is a specific aerial duel rather than a cross into the largest group of players.",
      adjustment: "Give the far defender aerial help",
      trade: "Red #5 goes across so #11 no longer has a single marker to beat. Yellow #10 can receive in the vacated inside channel before the defense can pass the runners on.",
      watch: "Check if the same strong header repeatedly appears against the same defender. Switching who is in the box can reveal the matchup a coach is trying to create.",
      example: "UEFA recorded two headed United goals against Inter in 2009, the second from Cristiano Ronaldo meeting Wayne Rooney’s cross.",
      reference: "inter"
    }),
    drill({
      title: "Wide players first", topic: "Aggressive wide press with a locked central outlet", phase: "Out of possession",
      focus: "Watch yellow #7 and #11 move as the two central forwards position themselves near red’s midfield outlets.",
      question: "Where can yellow win the ball when red tries to play an early pass out to its far fullback?",
      secondQuestion: "If red cancels the wide pass and goes back to the keeper, where can red’s direct ball find a target?",
      formation: press, ball: "A2",
      beside: { H6:[63,32], H7:[78,13], H11:[79,53], H9:[82,31], H10:[76,38], A9:[61,37], A3:[88,60] },
      build: [
        beat("A4", { H7:[83,13], H9:[84,30], H10:[77,34], A6:[81,23] }),
        beat("A1", { H7:[85,14], H9:[88,31], H10:[80,36], H11:[83,52] }),
        beat("A5", { H11:[85,52], H9:[89,34], H10:[83,37], A5:[91,45], A3:[87,60] })
      ],
      finish: [
        beat("H11", { H11:[89,52], A3:[85,60], A5:[94,44], H10:[84,39] }),
        beat("H9", { H9:[94,33], H11:[92,52], A1:[98,35], A4:[93,24] })
      ],
      alternate: [
        beat("A1", { A5:[92,46], H11:[88,54], H9:[90,35], A9:[60,37], H6:[62,31] }),
        beat("A9", { A9:[55,35], H5:[52,44], H6:[59,30], A10:[72,42] })
      ],
      why: "Yellow’s front two congest the center while both wide players are close enough to jump. Yellow #11 is already moving when the pass to red #3 becomes the obvious exit.",
      adjustment: "Skip the pressure from the keeper",
      trade: "Red cancels the pass to the fullback and goes long before the trap closes. The high wide press leaves players farther from the striker’s contest.",
      watch: "As red passes between its center backs, check whether both wide pressers start high or one stays behind. Two high starting positions put greater responsibility on the deeper line.",
      example: "With injuries in 2011, Ferguson used Rafael and Fabio as wide midfielders in an aggressive press that helped beat Arsenal 2–0 in the FA Cup.",
      reference: "coach"
    }),
    drill({
      title: "Do they follow?", topic: "Midfield handoff against a drifting ten", phase: "Out of possession",
      focus: "Track yellow #8 and #6 as red #10 crosses from one side of midfield to the other.",
      question: "Where can yellow step into the next inside pass without pulling a center back out?",
      secondQuestion: "Once red adds width and recycles, where can their next pass escape the screened middle?",
      formation: deep, ball: "A5",
      beside: { A10:[39,41], A6:[45,33], H6:[29,34], H8:[33,24], H9:[51,34], H10:[34,46], A8:[40,19] },
      build: [
        beat("A6", { A10:[36,39], H10:[34,44], H6:[30,34] }),
        beat("A8", { A10:[35,34], H10:[33,43], H8:[34,26], A8:[39,20] }),
        beat("A8", { A10:[36,29], H6:[30,32], H8:[33,24], H4:[17,27], A11:[28,62] })
      ],
      finish: [
        beat("H8", { H8:[37,25], A10:[33,30], H6:[30,33], A8:[41,19] }),
        beat("H9", { H9:[53,34], H8:[42,27], A4:[60,25] })
      ],
      alternate: [
        beat("A6", { A6:[43,35], A11:[25,62], A10:[38,27], H11:[32,58] }),
        beat("A11", { A11:[22,60], H3:[20,52], A3:[38,60] })
      ],
      why: "Yellow #6 holds the middle while #8 takes over red #10 as the attacker enters #8’s side. The handoff lets #8 step across the pass without drawing out a center back.",
      adjustment: "Stretch the block before reentering",
      trade: "Red stop feeding the roaming player into the handoff and move the ball back through midfield. The wide receiver can take the next pass while yellow are still narrow.",
      watch: "Track who marks the roaming player after they cross the center. A clean handoff is visible when the first defender stops and another can attack the next pass.",
      example: "The 2009 technical report described Ferguson changing his central midfield arrangement for the final when Darren Fletcher was unavailable.",
      reference: "rome"
    }),
    drill({
      title: "Behind our attack", topic: "Rest defense against the first counter pass", phase: "Transition",
      focus: "Watch yellow #6 and #3 while teammates commit to the corner.",
      question: "Where can yellow take away the immediate counter pass after red recovers the ball?",
      secondQuestion: "Once the central outlet is covered, where can red release a different runner?",
      formation: corner, ball: "H7",
      beside: { H6:[68,33], H3:[62,55], A9:[65,25], A11:[76,58], A6:[82,39], H8:[77,30] },
      build: [
        beat("H2", { H2:[91,9], A2:[93,15], H4:[89,30], H6:[68,34] }),
        beat("H8", { H8:[80,31], A6:[84,39], H3:[65,55], H6:[69,33], A9:[64,25] }),
        beat("A6", { A6:[83,36], H8:[79,30], H6:[69,31], A9:[62,26], A11:[74,60] })
      ],
      finish: [
        beat("H6", { H6:[69,27], A9:[60,24], H3:[64,52], A6:[81,35] }),
        beat("H8", { H8:[80,28], H6:[72,28], A6:[83,36] })
      ],
      alternate: [
        beat("A6", { A9:[61,24], H6:[67,27], A11:[69,62], H3:[63,51] }),
        beat("A11", { A11:[61,63], H3:[60,54], H6:[65,30] })
      ],
      why: "Yellow #6 stays beneath the attack and between red #6 and the first counter runner. Yellow #3 stays deeper on the far side, giving #6 the cover to attack the central pass.",
      adjustment: "Run wide of the first screen",
      trade: "Red #11 moves away from yellow #6’s central screen. The diagonal outlet is longer but reaches the flank before yellow #3 can get outside.",
      watch: "Just before a corner reaches the box, find the players left at halfway. Their body shape and distances can tell you which first counter pass the team expects.",
      example: "Meulensteen recalled Ferguson coaching players to recover the ball and retain it before launching counters when the team defended in a block.",
      reference: "coach"
    }),
    // Level 4
    drill({
      title: "The fresh runner", topic: "Use a late substitute to change the box runs", phase: "Game management",
      focus: "A goal down late, watch the fresh yellow #10 and the striker #9 as two yellow players combine wide.",
      question: "Where should the next delivery meet the runner arriving away from red’s first marking assignment?",
      secondQuestion: "Once red shifts a second center back to the new runner, where is the next reception available?",
      formation: settled, ball: "H8",
      beside: { H7:[80,6], H2:[74,11], H9:[88,30], H10:[79,48], A2:[87,14], A3:[88,53], A5:[92,41] },
      build: [
        beat("H7", { H7:[84,7], H10:[81,48], H9:[89,29], A2:[89,13] }),
        beat("H2", { H2:[78,14], H7:[88,8], H10:[85,49], A3:[91,56], A8:[79,21] }),
        beat("H7", { H7:[92,11], H9:[91,28], H10:[87,46], A2:[89,16], A4:[95,24], A5:[93,39] })
      ],
      finish: [
        beat("H10", { H10:[94,46], H9:[94,28], A4:[98,26], A5:[92,38], A3:[93,54] }),
        beat("H10", { H10:[95,42], A1:[98,35], A5:[91,36], A3:[95,50] })
      ],
      alternate: [
        beat("H7", { A5:[95,49], A3:[92,55], H10:[88,45], H8:[79,28], A4:[95,24] }),
        beat("H8", { H8:[81,29], H7:[94,12], A8:[80,23], A5:[96,47] })
      ],
      why: "Yellow #9 attacks the first post and leaves a separate lane for the fresh #10. The extra forward arrives at speed after red’s center backs have committed their first steps.",
      adjustment: "Transfer cover to the substitute",
      trade: "Red use a second defender on the new runner. That protects the far channel but reduces pressure on yellow #8 arriving underneath.",
      watch: "After a late attacking substitution, track the runs the player adds before judging the formation. A second box runner changes both the delivery options and which defenders must leave their zone.",
      example: "In extra time of the 1983 Cup Winners’ Cup final, Ferguson’s substitute John Hewitt headed in Mark McGhee’s cross to beat Real Madrid.",
      reference: "aberdeen"
    }),
    drill({
      title: "Count the exits", topic: "Protect a narrow lead with a secure outlet", phase: "Game management",
      focus: "Yellow lead with two minutes left. Track yellow #11 and #6 as red commits another player to press.",
      question: "Where can yellow secure the next pass and make red travel away from goal?",
      secondQuestion: "Once red seals the touchline outlet, where can yellow safely recycle?",
      formation: deep, ball: "H5",
      beside: { H11:[39,61], H3:[25,54], H6:[29,31], H10:[37,50], A3:[46,57], A11:[27,62] },
      build: [
        beat("H1", { H1:[8,35], H5:[17,43], A9:[20,36], A10:[34,44] }),
        beat("H4", { H4:[18,26], H11:[42,63], H6:[28,32], A9:[18,37], A6:[38,30] }),
        beat("H5", { H5:[22,43], H3:[26,54], H11:[44,63], A9:[20,34], A11:[28,58], A10:[32,42] })
      ],
      finish: [
        beat("H11", { H11:[51,63], A3:[44,56], H10:[38,48], H9:[50,33] }),
        beat("H10", { H10:[44,47], H11:[56,63], A3:[48,57] })
      ],
      alternate: [
        beat("H5", { A3:[46,63], A11:[33,54], H11:[43,58], H4:[19,26], A9:[23,32] }),
        beat("H1", { H1:[9,39], H4:[20,24], A9:[21,32] })
      ],
      why: "Yellow #11 offers a pass away from the pressing crowd while #6 keeps the center protected. The receiver can shield the ball near the line and wait for support instead of forcing a counter.",
      adjustment: "Close the touchline outlet",
      trade: "Red push a player outside and put cover in the diagonal lane. Yellow reset through the goalkeeper to retain the ball while keeping their central protection.",
      watch: "When a team is protecting a lead, note whether its first outlet has support before the pass. A pass into a wide player who can hold it makes the opponent run and lets defenders reset.",
      example: "Ferguson said United needed to manage the last 15 minutes against Barcelona in 2008 and praised the way they defended their narrow advantage.",
      reference: "barca"
    }),
    drill({
      title: "Four on the line", topic: "A late 4-2-4 creates a central choice", phase: "Game management",
      focus: "Trailing late, watch the four highest yellow shirts and count how many midfielders stay underneath them.",
      question: "Where can yellow find the gap between defenders occupied by the four high threats?",
      secondQuestion: "If red fills the central gap with an extra player, where can yellow receive outside the crowded line?",
      formation: settled, ball: "H5",
      beside: { H8:[61,23], H10:[80,45], H9:[84,30], H7:[78,7], H11:[81,62], A6:[74,35], A5:[88,43] },
      build: [
        beat("H4", { H7:[81,6], H11:[82,62], H9:[85,31], H10:[82,44], A2:[85,11] }),
        beat("H8", { H8:[65,24], A8:[71,22], A4:[89,27], A5:[90,43], H6:[62,35] }),
        beat("H6", { H6:[66,35], H9:[87,31], H10:[84,42], H7:[84,7], H11:[85,62], A6:[76,33], A3:[91,56] })
      ],
      finish: [
        beat("H10", { H10:[92,38], H9:[92,29], A4:[94,24], A5:[94,46] }),
        beat("H10", { H10:[94,37], H7:[91,12], H11:[92,62], A1:[98,31] })
      ],
      alternate: [
        beat("H8", { H8:[68,26], A6:[88,36], A2:[90,15], H7:[88,6], A5:[91,43] }),
        beat("H7", { H7:[94,7], A2:[92,16], H9:[91,30], H2:[77,12] })
      ],
      why: "Yellow commit four high attackers and leave #6 and #8 underneath. Each center back has a nearby threat, so #10 can split the line when #6 finds the forward angle.",
      adjustment: "Drop a midfielder between the center backs",
      trade: "Red #6 restores protection in the middle, but red’s line becomes narrow and yellow can send the next pass outside. The attacking shape still leaves only two midfielders to deal with a turnover.",
      watch: "Take a count before and after a late substitution. Four players regularly staying on the last line and only two connected underneath identify a real structural gamble.",
      example: "UEFA described Ferguson’s late introduction of Dimitar Berbatov in the 2009 final as effectively shifting United into a 4-2-4.",
      reference: "rome"
    }),
    drill({
      title: "Reset near goal", topic: "Attack a second phase after a corner clearance", phase: "Game management",
      focus: "Yellow need a late goal. Track #6 and #10 after red clears the first corner delivery.",
      question: "Where can yellow meet the clearance to deliver again before red can step out?",
      secondQuestion: "With red now pressing the first contact outside the box, where can yellow restart the attack?",
      formation: corner, ball: "H7",
      beside: { H10:[82,42], H6:[72,33], H8:[77,26], A6:[85,38], A10:[76,47], H4:[87,31] },
      build: [
        beat("H7", { H9:[92,24], H4:[89,30], H10:[81,42], A4:[94,28] }),
        beat("A4", { A4:[94,31], H9:[92,23], H10:[80,42], H6:[75,33] }),
        beat("A4", { A4:[93,31], H6:[78,34], H10:[81,43], A6:[88,40], H11:[88,56] })
      ],
      finish: [
        beat("H6", { H6:[81,34], H10:[84,43], A6:[86,39], A4:[94,30], A3:[95,51] }),
        beat("H11", { H11:[94,50], A3:[97,55], H9:[93,26], A5:[94,40] })
      ],
      alternate: [
        beat("A4", { A6:[83,34], A10:[80,44], H10:[87,44], H6:[76,33], H2:[84,11], H7:[94,6] }),
        beat("H2", { H2:[82,12], A11:[78,54], A7:[86,17], H6:[76,32] })
      ],
      why: "Yellow #6 waits in range of the clearance and #10 stays separate for a second ball. The first recovery lets yellow cross again while red’s box defenders are still facing their goal.",
      adjustment: "Step out to contest the second ball",
      trade: "Red #6 moves higher and can deny yellow an uncontested strike or cross through the middle. The clearance can instead be collected on the flank to restart possession.",
      watch: "After the first contact, keep watching the edge of the area. A planned second phase often has one early runner covering the clearance and another continuing to occupy the defenders inside.",
      example: "Teddy Sheringham’s 1999 equalizer followed a corner, a clearance and a Ryan Giggs shot that reached the substitute.",
      reference: "bayern"
    }),
    drill({
      title: "Escape the second wave", topic: "Retain the outlet under a sustained high press", phase: "Game management",
      focus: "Yellow are level late away from home. Track yellow #10 as red jump first to the keeper and then to the return pass.",
      question: "Where can yellow play through the second press and receive facing forward?",
      secondQuestion: "With red tracking the link player deeper, where can yellow access the flank without opening the center?",
      formation: buildup, ball: "H1",
      beside: { H10:[43,42], H8:[49,19], H2:[30,8], A10:[29,40], A7:[38,52], A6:[49,30] },
      build: [
        beat("H4", { H4:[19,22], A9:[23,27], H10:[42,42], H8:[49,18] }),
        beat("H1", { H1:[9,36], A9:[17,26], A10:[25,38], H10:[40,43], H6:[34,33] }),
        beat("H5", { H5:[23,49], A10:[27,45], A7:[35,51], H10:[44,42], H3:[31,64] })
      ],
      finish: [
        beat("H10", { H10:[44,40], H9:[63,34], A6:[48,31], A7:[36,53] }),
        beat("H11", { H11:[62,59], H10:[49,41], A3:[70,55] })
      ],
      alternate: [
        beat("H5", { A6:[43,36], A7:[36,47], H10:[44,42], H3:[36,65] }),
        beat("H3", { H3:[42,65], H11:[59,61], A7:[40,55], H6:[34,32] })
      ],
      why: "Yellow #10 holds a receiving depth the first presser cannot reach. When red’s second wave jumps toward the keeper and #5, yellow can play one pass beyond both toward #10.",
      adjustment: "Send the holding player with the link",
      trade: "Red’s holder steps through the middle to get close enough to #10 that the direct pass is risky. Yellow use the wider outlet, keeping #6 behind the ball in case possession is lost.",
      watch: "A high press can come in two surges. After the first pass back, check whether the deeper link player waits beyond the second wave or drops into it.",
      example: "UEFA’s 2009 final report noted that Barcelona forced United into long balls and limited their ability to launch their usual counters.",
      reference: "rome"
    }),
    drill({
      title: "The late overload", topic: "Protect an aggregate lead from a flank overload", phase: "Game management",
      focus: "Yellow lead the tie by one. Watch which yellow midfielder helps the fullback and which protects the central receiver.",
      question: "Where can yellow cut out the return pass when red sends another player outside?",
      secondQuestion: "When red keeps its overlapping player back for a reset, where is the next receiver available across the block?",
      formation: deep, ball: "A6",
      beside: { A2:[29,6], A7:[22,12], A8:[34,22], H2:[19,14], H7:[30,11], H8:[29,21], H6:[28,33] },
      build: [
        beat("A8", { A8:[33,22], A7:[21,11], H8:[28,20], H6:[28,32] }),
        beat("A7", { A2:[24,5], H7:[28,9], H2:[17,15], H8:[26,21], A8:[33,24] }),
        beat("A2", { A2:[19,6], A7:[20,12], H7:[24,8], H2:[16,15], H8:[24,21], A8:[31,25], H6:[27,32] })
      ],
      finish: [
        beat("H8", { H8:[25,18], H7:[24,8], H2:[17,13], A7:[20,11], A8:[31,24] }),
        beat("H6", { H6:[30,32], H8:[30,18], A10:[40,46], A6:[42,32] })
      ],
      alternate: [
        beat("A8", { A2:[20,5], A8:[33,24], A10:[41,45], H6:[27,32], H8:[24,18] }),
        beat("A10", { A10:[37,46], A11:[24,61], H11:[30,57], H10:[31,43] })
      ],
      why: "Yellow #8 helps inside the fullback while #6 holds the central line. The arrangement closes red’s return path before the overlap can turn the corner.",
      adjustment: "Keep the overlapping player as support",
      trade: "Red keep enough depth for a safe pass back and can recycle to the far half. Yellow protect the more dangerous central path at the cost of allowing that slower switch.",
      watch: "At a late wide overload, track where the second defender goes and which teammate replaces them inside. A compact team can add wide pressure without letting an unmarked player appear centrally.",
      example: "Ferguson emphasized that United had to protect space while Barcelona chased an equalizer in the final minutes of the 2008 semifinal.",
      reference: "barca"
    }),
    drill({
      title: "The added striker", topic: "Adjust the cover against a late front two", phase: "Game management",
      focus: "Yellow lead late and red have added a second striker. Track yellow #6 and the center back away from the first aerial duel.",
      question: "Where can yellow recover the ball when the direct pass reaches the first contest?",
      secondQuestion: "When red changes from a knockdown to a wide second runner, where can their next pass land?",
      formation: deep, ball: "A5",
      beside: { A9:[22,33], A10:[25,43], A5:[54,43], H4:[17,27], H5:[16,40], H6:[26,35], A11:[27,59] },
      build: [
        beat("A4", { A4:[54,23], A9:[23,31], H4:[18,26], H5:[16,41] }),
        beat("A6", { A6:[42,33], A10:[24,44], H6:[26,38], H5:[15,41] }),
        beat("A5", { A5:[50,43], A9:[23,31], A10:[24,43], H5:[16,38], H6:[26,36] })
      ],
      finish: [
        beat("H6", { H6:[22,37], H4:[20,26], H5:[13,40], A9:[22,31], A10:[26,44] }),
        beat("H7", { H7:[43,12], H6:[26,35], A2:[39,7] })
      ],
      alternate: [
        beat("A5", { A10:[21,48], A11:[24,62], H3:[20,54], H6:[23,37] }),
        beat("A11", { A11:[17,60], H3:[18,53], H5:[15,42], A10:[18,48] })
      ],
      why: "One center back attacks the aerial target and the other stays deeper against the added striker. Yellow #6 collects underneath before the second forward can turn a knockdown into a shot.",
      adjustment: "Run outside the aerial contest",
      trade: "Red send the second striker toward the wide lane instead of waiting for the central knockdown. With yellow #6 still protecting the center, the longer ball can be aimed outside the fullback.",
      watch: "When a coach adds a tall striker, the important response can be the holding midfielder’s position. Check who is covering the second touch while the center backs sort out the two targets.",
      example: "UEFA identified United’s Vidić and Ferdinand partnership and Van der Sar behind them as a reliable defensive triangle in 2008/09.",
      reference: "tech"
    }),
    drill({
      title: "Break their balance", topic: "Late penetration with cover against the counter", phase: "Game management",
      focus: "Yellow need a goal, but red have left two forwards high. Watch yellow #2 and #6 while the two forwards stay near halfway.",
      question: "Where can yellow find a player facing forward without using one of the two players protecting the counter?",
      secondQuestion: "Now red hold their central midfielders closer to that space. Where can the changed route reach the box without losing the cover?",
      formation: settled, ball: "H5",
      beside: { H2:[51,15], H3:[72,58], H4:[45,24], H5:[48,43], H6:[57,34], H8:[69,23], H10:[72,46], A9:[52,26], A10:[55,44] },
      build: [
        beat("H3", { H3:[75,60], H11:[82,61], H10:[74,45], A3:[87,55], A7:[77,51] }),
        beat("H11", { H11:[85,60], H3:[79,61], A3:[89,55], A5:[91,43], A7:[83,52] }),
        beat("H8", { H8:[72,24], H10:[75,42], H11:[88,60], A6:[78,32], A7:[84,52], A9:[51,26], A10:[56,43] })
      ],
      finish: [
        beat("H10", { H10:[82,43], H9:[88,34], A6:[82,33], A5:[91,44] }),
        beat("H9", { H9:[92,34], H10:[86,42], A4:[93,26], A1:[98,39] })
      ],
      alternate: [
        beat("H8", { A6:[84,41], A8:[79,29], H7:[81,7], H10:[79,45], H2:[53,15], H6:[59,35] }),
        beat("H7", { H7:[90,13], A2:[87,18], H9:[92,33], A4:[94,24] })
      ],
      why: "Yellow #2 and #6 keep their positions against the two counter outlets while the opposite fullback goes. The wide exchange stretches red’s cover, and yellow #10 can receive inside without requiring either covering player to move forward.",
      adjustment: "Fill the pocket without chasing the ball",
      trade: "Red stay deep around #10 and keep more bodies in the inside lane. Yellow can attack the far winger’s run through the outside channel while retaining the same protection behind play.",
      watch: "Late in a chase, identify the players who stay back before following the next attack. If a team can switch its final entry without moving those players, the risk is planned rather than improvised.",
      example: "René Meulensteen said Ferguson wanted penetrating attacks tailored to the players on the pitch while retaining clear defensive responsibilities.",
      reference: "coach"
    })
  ];
})();
