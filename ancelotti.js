(() => {
  const references = {
    tree: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/4-3-2-1-formation-football-tactics/"],
    career: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/carlo-ancelotti-real-madrid/"],
    diamond: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/big-data-carlo-ancelotti-real-madrid-jude-bellingham/"],
    milan: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/0254-0d7ba0a5ca0e-6cb64bf6356a-1000--rampant-milan-reach-athens-final/"],
    athens: ["UEFA Technical Report", "https://www.uefa.com/newsfiles/614019.pdf#page=6"],
    chelsea: ["Chelsea FC", "https://www.chelseafc.com/en/news/article/when-an-august-victory-at-the-cottage-set-the-tone-for-a-triumphant"],
    cup: ["Chelsea FC", "https://www.chelseafc.com/en/news/article/fa-cup-final-memories-double-delight"],
    city22: ["UEFA", "https://www.uefa.com/news/0275-151c0b511a6f-24fc28103a2e-1000--how-madrid-press-for-success/"],
    city24: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/028c-1aaee213a636-7afb308e0250-1000--how-madrid-nullified-man-city/"],
    city23: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/0281-17fb7f414843-b10ca02822bb-1000--in-the-zone-real-madrid-1-1-man-city-performance-analysis/"],
    screen: ["Coaches’ Voice", "https://learning.coachesvoice.com/cv/4-1-4-1-formation-football-tactics-explained/"],
    dortmund: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/028e-1b0b8f0dfe11-7221a1d0c10b-1000--in-the-zone-how-madrid-turned-the-tide-on-dortmund/"],
    dortmund24: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/0292-1c2cd5f6ab0c-56d8f44fa287-1000--champions-league-performance-insights-real-madrid-s-second/"],
    alHilal: ["FIFA Training Centre", "https://www.fifatrainingcentre.com/en/game/tournaments/fifa-club-world-cup-2022/al-hilal-and-real-madrid-bid-for-world-champion-honours.php"],
    joselu: ["UEFA", "https://www.uefa.com/uefachampionsleague/news/028d-1ad79abc3529-95537ff37e0b-1000--report-joselu-double-takes-real-madrid-to-wembley/"],
    lisbon: ["UEFA Technical Report", "https://www.uefa.com/MultimediaFiles/Download/uefaorg/General/02/13/86/55/2138655_DOWNLOAD.pdf#page=9"],
    napoli: ["UEFA Technical Report", "https://www.uefa.com/MultimediaFiles/Download/Publications/uefaorg/General/02/61/96/23/2619623_DOWNLOAD.pdf#page=25"]
  };

  function team(prefix, positions) {
    return Object.fromEntries(positions.map((xy, i) => [prefix + (i + 1), xy]));
  }

  function shape(home, away) {
    return { ...team("H", home), ...team("A", away) };
  }

  const tree = shape(
    [[7,34],[36,8],[38,60],[26,20],[26,46],[39,34],[49,19],[50,48],[72,34],[63,25],[64,45]],
    [[95,34],[75,11],[76,57],[79,26],[79,44],[60,35],[55,51],[55,20],[35,26],[36,43],[49,10]]
  );
  const wide = shape(
    [[8,34],[63,8],[59,60],[45,22],[46,45],[59,34],[78,6],[68,23],[84,33],[72,43],[77,62]],
    [[96,34],[85,14],[86,54],[89,25],[89,43],[76,33],[74,51],[75,20],[56,25],[64,42],[69,12]]
  );
  const block = shape(
    [[6,34],[20,13],[20,55],[16,25],[16,43],[28,34],[33,9],[29,22],[48,34],[31,45],[33,60]],
    [[94,34],[45,7],[47,59],[60,24],[60,45],[43,32],[28,6],[38,22],[23,36],[40,47],[28,63]]
  );
  const press = shape(
    [[8,34],[62,12],[63,55],[54,24],[54,45],[63,35],[76,9],[69,24],[81,34],[70,45],[77,57]],
    [[96,34],[85,8],[86,60],[89,23],[90,45],[80,26],[67,5],[75,19],[63,43],[77,41],[70,63]]
  );
  const middle = shape(
    [[7,34],[41,8],[40,60],[33,20],[34,44],[46,33],[62,7],[55,23],[69,33],[56,44],[62,61]],
    [[94,34],[75,13],[77,54],[79,25],[80,44],[63,32],[58,52],[62,21],[44,22],[49,42],[54,12]]
  );
  const corner = shape(
    [[8,34],[75,11],[66,58],[84,29],[85,48],[72,34],[98,3],[77,25],[90,24],[88,36],[87,53]],
    [[97,34],[93,15],[94,53],[95,28],[94,42],[85,38],[88,12],[86,21],[69,24],[78,45],[80,56]]
  );

  function positions(tokens) {
    return Object.fromEntries(tokens.filter(Boolean).map((token) => {
      const [id, x, y] = token.split(",");
      return [id, [Number(x), Number(y)]];
    }));
  }

  function frames(lines) {
    return lines.map((line) => {
      const [ball, ...changes] = line.split(" ");
      return { ball, move: positions(changes) };
    });
  }

  function clip(title, topic, phase, shape, initial, path, first, adjusted, copy) {
    const [ball, ...startingChanges] = initial.split(" ");
    const [focus, question, secondQuestion, why, adjustment, trade, watch, example, reference] = copy;
    const start = { ...shape, ...positions(startingChanges) };
    const build = frames(path);
    const finish = frames(first);
    const alternate = frames(adjusted);
    const freeze = Object.assign({}, start, ...build.map((step) => step.move));
    const answer = finish[0].move[finish[0].ball] || freeze[finish[0].ball];
    const [source, url] = references[reference];
    return { title, topic, phase, side: "H", focus, question, secondQuestion, start, ball, build, finish, alternate, answer, why, adjustment, trade, watch, example, source, url };
  }

  window.ancelotti = [
    // Level 1
    clip("The deepest pass", "Deep-lying playmaker", "Build-up", tree, "H4",
      ["H5 H5,27,47 A10,31,43", "H4 H4,28,19 H6,41,34 A9,32,22", "H6 H6,42,35 H10,65,24 A6,60,34"],
      ["H10 H10,66,25 A8,56,23 A4,80,26", "H9 H9,75,33 H10,70,25 A6,62,34"],
      ["H6 A8,60,27 A6,63,33 H2,43,7", "H2 H2,47,7 A11,51,14 H7,51,20"],
      [
        "Track yellow #7 and #10 as the deepest midfielder receives.",
        "Where can yellow receive behind red’s midfield?",
        "Once red screens the inside lane, where can yellow receive outside the screen?",
        "Yellow #7 draws red #8 toward the ball side while #10 stays behind that midfielder. Yellow #6 can pass directly into the resulting pocket.",
        "Screen the pocket",
        "Red #8 steps into the inside passing lane. That leaves yellow #2 outside the midfield line for an easier pass.",
        "Find the deep passer and then look ahead of the ball. A repeatable clue is a higher receiver waiting behind a midfielder who is moving toward the passer.",
        "Ancelotti built Milan’s midfield around Andrea Pirlo as the central pivot beneath Clarence Seedorf and Kaká.",
        "tree"
      ]),
    clip("A different depth", "One ten checks while the other runs", "Final third", tree,
      "H8 H7,54,17 H10,65,24 H11,67,43 H9,75,34 A4,82,25 A5,83,44",
      ["H6 H6,46,34 H10,63,23 H11,69,43", "H7 H7,57,17 H10,61,24 H9,77,34 A8,56,23", "H7 H7,59,16 H10,64,25 H11,73,43 A6,64,34 A5,84,44"],
      ["H11 H11,85,39 H9,83,32 A5,86,46 A4,84,26", "H11 H11,90,37 H10,71,27 A1,95,35"],
      ["H7 A5,84,40 A6,70,35 H11,77,44", "H10 H10,67,26 A8,58,22 H2,47,8"],
      [
        "Watch yellow #10 and #11 while the striker stays high.",
        "Where can the next ball meet a runner beyond the midfield?",
        "With the depth run covered, where can yellow find an inside receiver at a shorter distance?",
        "Yellow #10 checks toward #7 and red’s midfield follows the ball side. Yellow #11 accelerates beyond the midfield while #9 holds the central defenders.",
        "Drop a defender with the runner",
        "Red #5 guards the space for #11 and red #6 shifts back to help. Yellow #10 now has room for a shorter reception in front of that cover.",
        "Freeze your attention on the two attacking midfielders. In a 4-3-2-1, one coming toward the ball can be the cue for the other to go.",
        "In Milan’s 2007 semifinal second leg against Manchester United, Seedorf headed a long pass back into Kaká’s path for the opening goal.",
        "milan"
      ]),
    clip("Room on the edge", "Fullback supplies width to a diamond", "Build-up", tree,
      "H4 H2,45,6 H7,50,22 H8,52,46 H10,63,34 H11,68,47",
      ["H6 H6,43,34 H2,51,6 A11,49,12", "H7 H7,55,22 H2,57,6 A8,58,25 A2,76,14", "H6 H6,47,34 H2,60,7 H10,65,34 A11,53,17"],
      ["H2 H2,69,7 A2,76,13 H7,59,21", "H2 H2,76,6 H10,69,32 A2,80,14"],
      ["H6 A11,57,9 A2,76,10 H2,63,6 H8,56,45", "H8 H8,59,44 A7,57,52 H3,45,60"],
      [
        "Track yellow #2 while the midfielders stay close to one another.",
        "Where can yellow advance outside the red midfield?",
        "Once red widens a midfielder, where can yellow receive on the other side of the diamond?",
        "Yellow’s narrow midfield draws red #11 inward. Yellow #2 supplies width outside that shift and receives with room to take the next touch forward.",
        "Send the winger out early",
        "Red #11 moves to close the fullback before the pass. Yellow #8 now offers an inside route on the other side, with red’s press spread wider.",
        "Look for who is holding the touchline when all four midfielders gather centrally. A fullback arriving outside the red winger is a dependable diamond cue.",
        "Ancelotti used a diamond at Chelsea, with John Obi Mikel balancing attacking midfielders and two forwards.",
        "diamond"
      ]),
    clip("From the flank", "Winger cuts in while the striker pins", "Final third", wide,
      "H8 H7,76,7 H2,65,7 H9,85,34 A2,84,13",
      ["H6 H7,78,7 H2,69,7 A11,70,13", "H8 H7,81,8 H9,86,34 A6,78,34 A8,76,22", "H7 H7,82,10 H2,77,5 H9,87,34 A2,87,12 A4,91,25"],
      ["H7 H7,87,20 A2,88,11 H9,89,34", "H9 H9,92,36 H7,89,23 A5,94,43"],
      ["H7 A2,89,18 A8,81,24 H2,82,5", "H2 H2,95,6 A2,91,17 H9,89,35"],
      [
        "Watch yellow #9 and the defender nearest the near post as #7 faces the fullback.",
        "Where can the ball carrier advance if the fullback leaves an inside shoulder exposed?",
        "With the fullback guarding the inside, where can yellow advance outside them?",
        "Yellow #9 keeps red #4 close to the goal. Yellow #7 can cut across the face of red #2 without running directly into a second defender.",
        "Close the inside shoulder",
        "Red #2 stays goal-side and red #8 offers support. The adjustment leaves yellow #2 free to take the pass around the outside.",
        "Watch the center back before watching the dribble. If a forward repeatedly occupies that defender, the winger is being given a clearer one-on-one.",
        "Coaches’ Voice identified Vinícius Júnior cutting in from the left as an important source of shots and chances for Ancelotti’s Madrid.",
        "career"
      ]),
    clip("One goes out", "Fullback presses high on the wide pass", "Out of possession", press,
      "A1 H2,69,12 H7,79,13 A2,89,7 A7,71,6",
      ["A4 H9,83,31 H2,71,12 A4,91,23", "A1 H7,81,14 H2,73,12 A2,88,7", "A2 H7,83,13 H2,76,10 A2,89,7 A7,73,5"],
      ["H2 H2,81,7 H7,84,15 A7,75,4", "H7 H7,88,14 H2,84,7 A4,93,22"],
      ["A4 A4,92,24 H2,79,9 H9,86,31 A5,90,47", "A5 A5,88,48 H11,81,57 H10,75,44"],
      [
        "Watch yellow #2 and #7 when red look to build along the touchline.",
        "Where can yellow meet the ball if red tries the next pass down the line?",
        "With red playing back instead, where is the first receiver on the other side available?",
        "Yellow #7 closes red’s inside option and #2 leaves the back line to get ahead of the wide receiver. The fullback can intercept if red follows the available path down the line.",
        "Recycle across the center backs",
        "Red retreat before the fullback arrives and go across the other center back. That is the space the yellow press left while committing players to the wide trap.",
        "Follow the fullback rather than the nearest forward. The tell is a defender stepping repeatedly once the ball is played wide.",
        "UEFA highlighted Dani Carvajal and Ferland Mendy pushing high to pressure Manchester City’s fullbacks in Madrid’s 2022 comeback.",
        "city22"
      ]),
    clip("Leave a runner", "Counter outlet from a low block", "Transition", block,
      "A6 H11,42,61 A3,46,58 H9,46,32",
      ["A8 H8,28,22 H11,45,62 A8,35,22 A6,41,32", "A7 H2,22,12 H7,31,9 A7,26,5 H11,48,63", "H2 H2,24,11 H11,51,63 A3,48,56 A7,27,5"],
      ["H11 H11,61,61 H9,54,32 A3,52,55", "H9 H9,65,36 H11,65,57 A5,65,45"],
      ["H2 A3,57,60 H11,54,64 H10,36,45", "H10 H10,40,44 H9,53,33 A6,43,31"],
      [
        "Look at yellow #11 while the rest of yellow shifts to defend the other flank.",
        "Where can yellow release an outlet beyond the nearest red players?",
        "Once the fullback covers the long route, where can yellow connect with a nearer player facing forward?",
        "Yellow #11 stays outside the defensive crowd and turns upfield as #2 regains. The first pass can cross the pitch faster than red’s midfield can recover.",
        "Guard the diagonal outlet",
        "Red #3 recovers toward the winger’s path instead of crowding the ball. Yellow can use #10 underneath and keep the first pass on the ground.",
        "Before the regain, look beyond the tackle for a player who is already wide and facing the other goal. Their early position distinguishes an outlet from a clearance.",
        "UEFA noted Madrid’s willingness to play longer to pace in behind against Manchester City in the 2024 quarterfinal.",
        "city24"
      ]),
    clip("Guard the space", "Narrow midfield screen", "Out of possession", block,
      "A4 H6,27,33 H8,28,22 A8,36,21",
      ["A6 H6,29,32 H8,30,22 A6,42,32 A10,37,46", "A8 H2,21,14 H8,29,24 A8,36,22 A9,23,34", "A6 H6,29,34 H8,28,24 A6,40,32 A9,22,34"],
      ["H6 H6,30,32 A9,23,35 H9,51,34", "H9 H9,55,34 H6,34,32 A4,61,24"],
      ["A8 A8,36,20 A7,28,5 H8,28,24 H2,20,14", "A7 A7,23,6 H7,31,9 H2,20,13"],
      [
        "Track yellow #6 and #8 when red’s passes cross the middle.",
        "Where can yellow intercept a pass intended for the central striker?",
        "After red moves the ball away from the narrow screen, where can their next pass land?",
        "Yellow #6 and #8 protect the space in front of the center backs from different angles. Yellow #6 can step across the striker’s passing lane while the defense stays intact.",
        "Move the ball around the screen",
        "Red avoid the inside pass and play through their wider midfielder. Yellow’s narrow shape protects the center and leaves the first wide reception available.",
        "Ignore the possession percentage and watch the distances between yellow’s midfielders. A compact screen makes central passes risky even when red circulates freely.",
        "UEFA observed Madrid defending narrow and deep against Manchester City in the first leg of the 2023 semifinal.",
        "city23"
      ]),
    clip("Between the zones", "Attacking a central corner seam", "Set pieces", corner,
      "H7 H4,83,30 H9,88,23 H8,76,24",
      ["H7 H9,90,23 H4,84,29 A8,87,20", "H7 H9,91,22 H4,85,31 A4,95,27 H2,86,10", "H7 H4,87,30 H9,92,22 A8,87,21 H8,77,24"],
      ["H4 H4,92,33 A4,96,27 H9,94,22", "H4 H4,94,34 A1,98,35 A5,95,43"],
      ["H2 H2,92,8 A4,93,31 A8,88,25 A7,88,14 H8,78,24", "H8 H8,76,22 H2,93,10"],
      [
        "Watch yellow #4 as the first runner takes a defender toward the near side.",
        "Where should the corner meet the later runner?",
        "Once red fills the space between the central defenders, where can yellow receive after the short pass?",
        "Yellow #9 occupies the near defender while #4 attacks the seam between central stations. A run into the gap gives #4 momentum against defenders waiting to jump.",
        "Close the central seam",
        "Red narrow the central markers and the first delivery is harder to win. Yellow play short and find #8 outside the area before crossing from a different angle.",
        "Look for the head of the eventual target before the ball is struck. A player approaching a gap from deep can beat a defender already standing there.",
        "Luka Modrić’s stoppage-time corner found Sergio Ramos in the center for Madrid’s equalizer in the 2014 final.",
        "lisbon"
      ]),
    // Level 2
    clip("Three behind them", "Asymmetric back three in possession", "Build-up", tree,
      "H5 H2,32,10 H3,44,63 H4,24,20 H5,25,43 H8,49,50 A9,33,25 A10,33,44",
      ["H4 H4,25,23 H2,27,12 H3,47,63 A9,31,28", "H5 H5,27,45 H2,25,13 H3,49,62 A10,31,40", "H4 H4,28,23 H2,27,15 H3,52,62 A9,34,31 A11,44,11"],
      ["H2 H2,32,13 H7,50,18 A11,46,12", "H7 H7,54,18 H2,38,12 A8,55,23"],
      ["H4 A11,34,13 A9,36,24 H3,52,63 H5,30,46", "H3 H3,55,63 A7,54,55 H8,52,48"],
      [
        "Track both yellow fullbacks while the red front two press the center backs.",
        "Where can the third player in yellow’s first line pick up the next pass?",
        "Now red’s winger jumps to that player. Where can yellow’s longer pass reach an advanced outlet?",
        "Yellow #2 stays level with the center backs while #3 goes high. Two red forwards can cover two passes, but the tucked fullback gives yellow a third option.",
        "Add the winger to the first press",
        "Red #11 closes the spare defender early. Yellow can use the space above the press to reach #3 on the opposite side.",
        "Compare both fullbacks before the ball goes forward. A repeated three-player first line with the other fullback high signals asymmetry.",
        "Coaches’ Voice describes Ancelotti’s Everton using a back three in build-up even when the team’s wider shape resembled a 4-4-2.",
        "career"
      ]),
    clip("After the set", "Late midfielder off a center-forward layoff", "Final third", wide,
      "H5 H8,66,29 H10,73,41 H9,84,36 H7,78,7 A6,78,31",
      ["H6 H6,62,34 H8,70,30 H9,85,37", "H10 H10,76,42 H8,73,29 A6,78,32 A5,90,43", "H9 H9,83,36 H8,78,28 A4,89,27 A6,81,32"],
      ["H8 H8,86,28 H9,85,37 A4,91,24", "H8 H8,90,29 A1,97,33 A6,83,33"],
      ["H9 A4,88,28 A6,83,27 H8,79,30 H7,83,7", "H7 H7,89,8 A2,89,15 H2,72,8"],
      [
        "Watch yellow #8 while #9 shows to receive with a defender behind.",
        "Where can the next touch meet a player running toward goal?",
        "With a midfielder tracking the late run, where can the striker redirect play?",
        "Yellow #9 protects the ball with their back to goal. Yellow #8 arrives late enough to receive the layoff in stride instead of waiting within a defender’s reach.",
        "Track the late midfielder",
        "Red #6 stays with #8 through the layoff. The striker can instead pass outside to yellow #7 before red’s winger recovers.",
        "Track the midfielder behind the striker before the first pass arrives. A forward defending the ball can give that midfielder time to begin the run.",
        "Chelsea’s club history notes that Frank Lampard added runs from deep when Ancelotti moved toward a front three with Didier Drogba central.",
        "chelsea"
      ]),
    clip("Either side of six", "Protect a deep playmaker on turnover", "Transition", tree,
      "H6 H7,47,25 H8,46,44 H10,63,24 A8,56,22 A6,56,34 A11,55,9",
      ["H10 H6,43,33 H7,49,24 H8,49,46 A8,56,23", "A8 H10,60,25 H7,51,24 H8,49,44 A8,54,25", "A6 H6,43,35 H7,49,25 H8,51,45 A6,55,33 A10,38,44"],
      ["H7 H7,50,27 H6,44,36 A8,55,22 A6,57,33", "H6 H6,46,35 H7,53,27 H8,54,46"],
      ["A6 A11,49,8 H7,48,28 H8,52,45 H2,40,9", "A11 A11,45,7 H2,42,12 H4,28,20"],
      [
        "After yellow loses the ball, track the two players either side of yellow #6.",
        "Where can yellow regain before the pass reaches the organizing midfielder’s side of the pitch?",
        "With the central recovery guarded, where can red release a runner around the outside?",
        "Yellow #7 steps to the next pass while #8 stays level on the other side of #6. The playmaker keeps a central position from which yellow can build again.",
        "Release away from the two shuttlers",
        "Red #6 leaves the crowded center and plays diagonally out to #11. The central protection buys yellow time, while the fullback now has to defend a wider race.",
        "Notice whether the side midfielders sprint back toward the passer or protect lanes around the deepest midfielder. Which player stays central tells you whose distribution the side is trying to preserve.",
        "At Milan, Gennaro Gattuso and Massimo Ambrosini flanked Andrea Pirlo, helping with pressing, duels, and central defensive protection.",
        "tree"
      ]),
    clip("The pulled marker", "Striker links play to release a winger", "Final third", wide,
      "H4 H9,86,35 H7,79,7 H8,68,25 A4,88,25 A5,90,41",
      ["H6 H9,84,34 H7,81,9 A4,88,24", "H8 H8,72,24 H9,81,35 H7,82,10 A4,84,30", "H9 H9,78,34 H7,84,10 H10,75,46 A4,82,29 A2,87,16 A6,75,38"],
      ["H7 H7,93,17 H9,81,34 A4,86,28 A2,88,22", "H7 H7,95,19 H10,83,41 A1,98,31"],
      ["H9 A4,88,24 A2,90,13 H7,85,8 H10,76,43", "H10 H10,77,43 A6,74,31 H11,81,61"],
      [
        "Track yellow #9 and the near center back as the ball approaches midfield.",
        "Where can the next pass release a runner behind the defender who stepped out?",
        "With the defender returning to the line, where can yellow find another forward-facing receiver?",
        "Yellow #9 drops, bringing red #4 forward, and yellow #7 attacks the space that opens inside the fullback. The central striker becomes the passer for the run.",
        "Return the center back to the line",
        "Red #4 restores depth and #2 covers the wide run. Yellow #9 can now set #10 in front of that deeper defensive line.",
        "Find the striker at the moment of the first pass, then locate the winger’s next movement. A coordinated run begins when the striker drops, before the layoff.",
        "Coaches’ Voice describes the 4-3-3 Ancelotti favored in his first two seasons back at Madrid, with Karim Benzema central and fast wide forwards.",
        "diamond"
      ]),
    clip("Outside the pair", "Wide advance from a 4-4-2", "Final third", middle,
      "H6 H7,62,7 H11,64,60 H10,67,43 H9,70,30 H8,54,45 A6,64,32",
      ["H8 H8,53,47 H3,45,62 H10,69,42 A7,59,53", "H10 H10,70,43 H11,68,62 A5,81,45 A6,66,36", "H8 H8,61,46 H9,72,32 H11,71,62 A7,63,51 A3,77,54"],
      ["H11 H11,81,63 H10,77,43 A3,80,55 H3,51,62", "H10 H10,87,44 H11,89,61 A5,88,38"],
      ["H8 A7,67,57 A3,80,61 H11,74,61 H9,74,31", "H9 H9,78,33 A6,67,35 A4,82,24"],
      [
        "Watch yellow #11’s position while yellow’s two forwards occupy the center.",
        "Where can yellow receive around the outside of red’s midfielder?",
        "With two defenders closing the flank, where can yellow play directly from midfield?",
        "Yellow #10 checks short and both red center backs remain concerned with the two forwards. That keeps the fullback from getting early help against yellow #11.",
        "Shift the far midfielder and fullback together",
        "Red #7 and #3 protect the touchline route, so #8 can pass into #9 across the vacated diagonal. The wide shift costs red a body in the center.",
        "Watch the second striker during a switch. A 4-4-2 can occupy both center backs while a wide midfielder receives without extra pressure arriving.",
        "Ancelotti reorganized Napoli into a more attacking 4-4-2 after inheriting a team that had played in a 4-3-3 under Maurizio Sarri.",
        "career"
      ]),
    clip("The spare link", "A ten receives behind a matched double pivot", "Build-up", middle,
      "H4 H8,47,24 H6,46,40 H10,61,39 H9,72,33 A6,66,33 A10,50,43 A8,53,20",
      ["H8 H8,47,23 A8,51,20 H10,62,40", "H4 H4,36,20 A9,43,23 A8,50,21 A10,48,44", "H6 H6,48,39 H10,65,42 A8,51,21 A10,52,45 A6,65,32"],
      ["H10 H10,68,41 H9,74,32 A5,82,45", "H11 H11,76,62 H10,72,41 A3,80,54"],
      ["H6 A6,62,39 A5,79,43 H10,67,38 H7,65,6", "H7 H7,73,7 A2,77,14 H2,46,8"],
      [
        "Track yellow #10 while the red midfielders close the two deeper passers.",
        "Where can yellow receive beyond both markers with a teammate already ahead?",
        "Once red’s holder covers the ten, where can yellow release a wide player?",
        "Red match yellow #6 and #8 in the first midfield line. Yellow #10 waits beyond that pressure and can turn once #6 opens a new passing angle.",
        "Stay with the ten",
        "Red #6 follows the advanced receiver and removes the central turn. The far winger is then isolated with more room to receive outside the holder’s cover.",
        "Count the receivers on each side of the press. A ten is the spare player only if they stay in a different line from the double pivot.",
        "At Paris Saint-Germain, Ancelotti used Javier Pastore as the ten in a 4-2-3-1 with two players providing wider outlets.",
        "diamond"
      ]),
    clip("The open wing", "Pass out of a flank combination to isolate", "Final third", wide,
      "H2 H7,75,9 H8,68,18 H11,79,63 A7,73,50 A11,70,12",
      ["H7 H7,78,9 H2,68,8 H10,77,44 A11,73,13 A8,76,20", "H8 H8,71,19 H7,79,8 H10,78,44 A7,72,44 A6,76,29", "H6 H6,64,33 H11,80,63 A7,72,38 A10,66,43"],
      ["H11 H11,84,63 A3,88,55 H10,76,44", "H11 H11,90,63 H9,89,34 A3,91,56"],
      ["H6 A7,77,55 H11,82,62 H10,78,43 A6,76,28", "H10 H10,79,41 A5,91,43 H9,87,34"],
      [
        "Watch yellow #11 and red #7 while three yellow players combine on the opposite flank.",
        "Where can the next pass create a one-on-one before red’s midfield gets across?",
        "With red sending help to their fullback, where can yellow receive in the lane the midfielder left?",
        "The combination draws red #7 toward the ball and yellow #11 keeps the opposite touchline. The switch creates a duel before red can restore the second layer.",
        "Send the far midfielder back outside",
        "Red #7 protects their fullback from the one-on-one. Yellow #10 is now free to take a pass through the inside lane that the midfielder left.",
        "During short passes on one flank, check the other winger and the nearest covering midfielder. Watch for the switch the instant that cover comes inside.",
        "UEFA highlighted Madrid combining on the right and then switching to release Vinícius Júnior against Manchester City in 2022.",
        "city22"
      ]),
    clip("The one behind", "Single screen behind a line of four", "Out of possession", block,
      "A8 H6,24,34 H7,32,13 H8,33,25 H10,34,44 H11,33,57 A9,21,35",
      ["A6 H6,25,33 H8,33,24 H10,35,44 A6,42,33", "A10 H6,24,35 H10,33,45 A10,39,46 A9,21,34", "A6 H6,25,34 H8,31,23 H10,33,43 A6,40,33 A9,21,34"],
      ["H6 H6,29,33 H9,53,34 A9,21,35", "H9 H9,56,34 H6,33,32 A4,60,24"],
      ["A10 A10,39,48 A9,19,34 A11,26,63 H10,32,45", "A11 A11,23,63 H3,20,53 A3,41,60"],
      [
        "Track yellow #6 when the four midfielders ahead of them slide across.",
        "Where can the player behind the midfield intercept the next central pass?",
        "Once red recycles outside the screen, where can the next pass reach a wide receiver?",
        "Yellow #6 sits deeper than the shifting midfield four. When red pass between those midfielders, #6 is still available to intercept in front of the center backs.",
        "Go around the screen",
        "Red use #10 as the extra pass and turn the block toward the touchline. Yellow’s central cover remains intact while the fullback has to close a reception outside it.",
        "Look for the midfielder who stays behind the shifting line rather than joining every pressure. Their distance from the back four tells you which passes they are there to stop.",
        "Coaches’ Voice notes that Ancelotti’s Madrid could defend in a 4-1-4-1 with a single screen ahead of the back four.",
        "screen"
      ]),
    // Level 3
    clip("Both forwards sink", "Compact 4-4-2 against a double pivot", "Out of possession", block,
      "A4 H9,49,29 H10,48,40 H6,29,34 H8,29,24 A8,37,21 A10,38,45 A6,45,35 A2,50,8",
      ["A6 H9,44,30 H10,44,41 A6,48,36 H8,31,24", "A5 H9,43,30 H10,44,41 H6,30,34 A10,36,45 A8,35,21", "A6 H9,42,29 H10,43,41 A6,47,35 A8,34,23 H8,29,26"],
      ["H8 H8,36,26 H6,30,34 A8,32,22 A6,48,35", "H9 H9,48,28 H8,40,26 A4,58,24"],
      ["A5 A5,56,46 A3,43,62 H11,31,57 A10,38,44", "A3 A3,39,62 H11,32,58 H3,21,54"],
      [
        "Watch the two yellow forwards when red’s deeper midfielders get on the ball.",
        "Where can yellow block the inside pass behind the first yellow line?",
        "If red spread the ball beyond both yellow forwards, where can the next receiver get free?",
        "Yellow #9 and #10 sink toward the two red pivots. Their depth gives yellow #8 enough time to step onto the next pass without opening a gap behind midfield.",
        "Use the wide defender beyond the block",
        "Red work around the two forwards and send the ball outside yellow’s narrow lines. The outside reception is free but the route into the middle still needs another pass.",
        "When a team builds with two pivots, count how many forwards drop toward them. That choice often explains why center backs have time to pass wide.",
        "UEFA observed Madrid’s front two dropping toward Rodri and Manuel Akanji when City built with a double pivot in April 2024.",
        "city24"
      ]),
    clip("Read the deepest shirt", "Attack the high line from an onside channel", "Build-up", middle,
      "H5 H11,66,59 H9,67,34 H10,58,45 A3,75,56 A4,72,26 A5,72,43 A1,93,34",
      ["H4 H4,36,20 A9,41,22 H11,68,60", "H8 H8,53,23 H11,70,59 A3,76,56 A5,73,44", "H6 H6,50,30 H11,73,60 H9,69,34 A3,77,55 A5,73,43"],
      ["H11 H11,87,55 H9,78,33 A3,82,52 A5,82,40", "H9 H9,88,34 H11,94,56 A1,97,36 A4,87,24"],
      ["H6 A3,83,57 A4,82,25 A5,84,42 H10,62,46", "H10 H10,66,44 A7,59,50 H11,77,62"],
      [
        "Track the deepest red outfielder as yellow #11 sets the timing of a run.",
        "Where can yellow lead the next runner beyond the red line?",
        "After red collectively drop, where does yellow have a safer forward receiver?",
        "Yellow #11 stays level with the deeper fullback until #6 can pass. That defender keeps the runner onside and the other defenders cannot cover the wide channel in time.",
        "Drop the back four together",
        "Red remove the runway and keep the wide defender connected to the line. Yellow can now reach #10 facing forward in the gap that opened ahead of the retreat.",
        "Check the defender farthest from the ball before judging a run offside. A deeper fullback can change a passer’s choice even when the center backs look well aligned.",
        "UEFA identified Kyle Walker’s deeper position as the reason Vinícius Júnior was onside in the move for Rodrygo’s goal at City in 2024.",
        "city24"
      ]),
    clip("Look past the marker", "Bypass a man-marked playmaker via the side midfielder", "Build-up", tree,
      "H4 H6,41,34 H7,46,19 H10,58,27 A9,43,30 A8,53,22 A11,48,9",
      ["H5 H5,28,46 H6,42,36 A9,45,32", "H4 H4,28,20 H6,39,35 H7,47,20 A9,42,31", "H4 H4,32,20 H7,51,17 H10,60,28 H6,40,33 A9,44,32 A8,55,21"],
      ["H7 H7,54,16 H10,62,25 A11,50,11 A8,57,22", "H10 H10,65,28 H7,57,17 A6,62,35"],
      ["H4 A8,54,15 A9,44,31 H3,46,61 H11,64,46", "H3 H3,50,62 A7,55,54 H8,51,48"],
      [
        "Follow red #9 whenever yellow #6 moves for the ball, then check yellow #7.",
        "Where can the center back progress without playing into the marked midfielder?",
        "If red shut the side outlet along with the playmaker, where can yellow receive farther from the press?",
        "Red #9 follows yellow #6 and keeps their usual route closed. Yellow #7 moves away from the marked player and becomes an outside link into #10.",
        "Squeeze the side midfielder",
        "Red #8 blocks yellow #7 as well as the original mark on #6. The far fullback now has more space to receive a switch.",
        "If the deep playmaker keeps moving and a marker matches every step, look for who inherits the passing job. That player usually arrives from a different lane.",
        "UEFA’s 2007 final report noted how Liverpool’s compact block limited time for both Andrea Pirlo and Kaká.",
        "athens"
      ]),
    clip("Through the pair", "Screen the pivot with staggered forwards", "Out of possession", press,
      "A1 H9,85,31 H10,82,39 A6,80,29 A10,74,39 A5,91,44",
      ["A4 H9,86,29 H10,82,38 A4,91,23 A6,83,30", "A5 H9,87,31 H10,85,40 A5,92,44 A10,75,39", "A5 H9,86,31 H10,85,39 A6,81,28 H8,72,25 H11,80,56"],
      ["H10 H10,84,35 A6,80,27 H9,88,29", "H9 H9,93,31 H10,88,37 A4,94,23"],
      ["A1 A4,91,24 A6,85,27 H9,88,32 H10,87,41 A3,89,62", "A3 A3,84,62 H11,81,56 H3,70,55"],
      [
        "Track yellow #10’s angle as #9 closes the center backs one at a time.",
        "Where can yellow win the next pass attempted through the two forwards?",
        "If red decline that pass and use the goalkeeper, where can they receive outside both forwards?",
        "Yellow #9 presses from an angle while #10 stays a few steps deeper, screening the pass to red #6. The second forward can then attack the lane if red try it anyway.",
        "Use the keeper to change the angle",
        "Red create a new starting angle for the pass and reach the far fullback. The yellow forwards stayed narrow to protect the pivot, so the farther outlet is difficult to reach.",
        "Look beyond the running forward for the angle of the second. A front two are screening when one runs and the other stays in the path to the pivot.",
        "UEFA’s 2018/19 Europa League report noted that Ancelotti’s Napoli defended in a compact zonal shape and also used a 4-4-1-1 with Insigne supporting Milik.",
        "napoli"
      ]),
    clip("Two around the target", "Bracket a central aerial forward", "Out of possession", block,
      "A10 A11,18,63 A3,37,59 A9,19,35 H4,16,27 H5,15,43 H6,29,36",
      ["A3 H5,14,42 A9,18,35 A3,33,60 H11,28,59", "A11 H4,14,27 H5,13,41 A11,15,59 H6,26,39", "A11 A11,10,57 A9,17,33 H4,13,27 H5,14,40 H6,25,40"],
      ["H5 H5,15,37 H4,12,27 A9,18,32 H1,5,34", "H6 H6,29,39 H5,16,39 A10,37,47"],
      ["A11 H5,12,38 H4,13,27 H10,34,40 A10,30,46 H6,23,39", "A10 A10,26,49 H6,22,41 H3,18,54"],
      [
        "Track both center backs as the red striker sets up for a cross.",
        "Where does yellow have cover to win the cross aimed at the striker?",
        "Now red choose a shorter delivery. Where can their trailing player arrive behind the defenders?",
        "Yellow #5 gets to the striker’s ball side while #4 stays goal-side to cover. The two defenders can contest the cross without leaving the striker a free header.",
        "Deliver behind the two defenders",
        "Red abandon the direct aerial duel and find #10 behind the first runners. Bracketing the striker costs yellow a defender at the drop point of a cutback.",
        "Watch whether the center backs line up on one side of the striker or surround the receiving lane. The second position often explains which defender can attack the ball.",
        "Against Manchester City in 2023, UEFA highlighted Madrid’s defenders staying close to Erling Haaland as Antonio Rüdiger headed away a Kevin De Bruyne cross.",
        "city23"
      ]),
    clip("The space left back", "Immediate pressure with an exposed advanced flank", "Transition", wide,
      "H7 H2,76,9 H8,72,23 H6,61,32 A2,88,13 A11,72,15 A8,77,25",
      ["H2 H2,80,8 H7,83,7 A2,89,12 H8,73,24", "H7 H7,86,9 H2,82,7 A2,90,13 H8,76,23 A8,79,27", "A2 A2,89,14 H7,85,9 H2,82,7 H8,77,22 A8,80,27"],
      ["H8 H8,82,19 H7,87,8 A2,88,15 A8,81,27", "H9 H9,90,34 H8,85,22 A4,92,25"],
      ["A4 A4,92,24 A11,70,13 A2,87,15 H2,80,7 H8,79,23", "A11 A11,66,10 H2,74,8 H4,50,22"],
      [
        "Watch yellow #8 and the advanced yellow fullback the instant possession changes.",
        "Where can yellow’s nearest inside player win the pass intended to escape the press?",
        "Once red use a support pass to avoid the inside trap, where is the next forward outlet?",
        "Yellow #8 closes the inside lane before red can turn, while #7 keeps pressure on the ball. A quick regain hides the space yellow #2 left behind.",
        "Play back before escaping wide",
        "Red’s support pass buys time to see over the first press. The next diagonal finds red #11 behind the fullback who had joined yellow’s attack.",
        "At a turnover, look first for the fullback’s starting depth. If the inside press fails, the space behind an advanced fullback is one of the first places to inspect.",
        "FIFA noted Madrid’s high pressing after losses and the space opponents could attack behind an advancing Eduardo Camavinga at the 2022 Club World Cup.",
        "alHilal"
      ]),
    clip("Hold the other flank", "Stretch a low 4-5-1 with a front three", "Final third", wide,
      "H4 H7,81,7 H11,82,62 H9,87,33 A6,80,34 A10,73,39 A7,77,52",
      ["H6 H6,65,33 H2,67,7 H9,88,33 A8,77,23", "H8 H8,72,23 H7,84,6 A2,87,15 A7,78,50", "H10 H10,74,40 H11,83,62 A5,92,43 A3,89,54 A10,76,35"],
      ["H11 H11,89,61 A3,92,55 H9,90,34", "H9 H9,93,35 H11,94,60 A5,96,43"],
      ["H10 A3,90,60 A7,84,56 H11,84,63 H7,85,6 H8,74,24", "H8 H8,79,25 H9,88,34 A8,79,20"],
      [
        "Watch yellow’s opposite winger as the front three spread across red’s back line.",
        "Where can yellow play outside the midfield five before they can shift?",
        "With red’s wide midfielder doubling that flank, where can yellow receive in the gap inside?",
        "Yellow #9 pins the center backs while each winger keeps one fullback occupied. The midfield five cannot shift quickly enough to deny the first far-side pass.",
        "Double up on the far winger",
        "Red send a midfielder across to help the fullback. Yellow can now find #8 behind the stretched midfield line, with #9 still keeping the defender deep.",
        "In the wide replay before the first cross, check if all three attackers hold separate lanes even while the ball moves through midfield.",
        "In the 2010 FA Cup final, Chelsea used Anelka, Kalou and Drogba ahead of a midfield three against Portsmouth’s counterattacking 4-5-1.",
        "cup"
      ]),
    clip("An outside pin", "Use the wide forward to free a central striker in a diamond", "Final third", wide,
      "H6 H7,72,17 H9,82,36 H10,73,32 H11,78,51 A4,87,24 A5,89,41 A6,78,36",
      ["H8 H7,74,14 H10,75,32 H9,84,36 A2,84,14", "H7 H7,78,13 H10,77,33 A2,83,15 A4,87,25 A6,78,39", "H10 H10,77,34 H7,82,9 H9,85,36 A2,85,15 A4,88,24 A5,90,42 A6,78,40"],
      ["H9 H9,92,34 H7,85,8 A4,92,25 A5,94,43", "H9 H9,94,33 A1,98,38 H11,85,49"],
      ["H10 A5,89,34 A4,90,25 H7,83,9 H11,79,53", "H7 H7,90,7 A2,87,14 H9,85,40"],
      [
        "Track yellow #7’s movement away from #9 and watch the defender who follows.",
        "Where can the ten send the striker as the opposing fullback moves away?",
        "Once red put a center back in the striker’s channel, where can yellow play next to stretch the defense?",
        "Yellow #7 separates from #9 and pulls red #2 wide. Yellow #10 can pass between defenders before they reconnect with the center of the line.",
        "Tuck the center back into the striker’s path",
        "Red #5 protects the striker’s lane, making a straight through ball risky. The movement leaves the wide forward available farther outside red’s cover.",
        "When the team lists two strikers, watch their separation in possession. One may make the decisive contribution by removing a defender from the other.",
        "After Karim Benzema left in 2023, Ancelotti used a 4-3-1-2 with Jude Bellingham as the ten and Vinícius Júnior starting as a forward.",
        "diamond"
      ]),
    // Level 4
    clip("Close enough to help", "Move the wide midfielder inside to protect turnovers", "Game management", wide,
      "H5 H7,78,7 H8,64,28 H10,67,42 H6,60,35 A6,77,35 A10,70,42 A9,55,26",
      ["H7 H7,83,7 H8,67,30 H10,67,46 H2,65,8", "H8 H8,71,30 H10,69,46 H6,63,35 A10,72,42", "A10 H10,69,46 H8,71,31 H6,65,34 A10,74,43 H7,85,7"],
      ["H6 H6,67,37 H10,70,46 H8,72,30 A10,75,44", "H7 H7,88,8 H6,71,36 A2,88,15"],
      ["A6 A6,75,34 A11,64,12 H6,67,35 H8,71,30", "A11 A11,61,10 H2,63,7 H4,49,22"],
      [
        "The game is level at the break. Track how close yellow #8 stays to #6 as their winger keeps the touchline.",
        "Where can yellow collect red’s first pass on the turnover after the shape change?",
        "With red pulling the first recovery inside, where can they find a counter outlet?",
        "Yellow #8 stays inside near #6 while #7 supplies width. That gives #6 a teammate close enough to pressure red #10 and protect the first central pass.",
        "Bounce through midfield and escape wide",
        "Red use a nearby pass to bring yellow’s midfield together. Red #11 can then run outside the cover, behind the fullback who still has a long recovery.",
        "Compare the same possession phase before and after halftime. The tell is one player moving closer to the center whenever their winger stays wide, including before losses.",
        "Ancelotti moved Federico Valverde inside and kept Rodrygo wide in the second half of the 2024 final against Dortmund to improve Madrid’s balance.",
        "dortmund"
      ]),
    clip("The next contact", "Use a substitute striker to attack rebounds", "Game management", wide,
      "H8 H9,86,34 H10,75,43 H11,81,62 A4,90,27 A5,91,42 A1,97,34",
      ["H11 H11,85,62 H9,88,34 A3,88,56", "H8 H8,75,26 H9,89,34 H11,88,62 A4,91,26", "H10 H10,83,43 H9,91,33 A1,97,35 A5,93,43 H7,83,6"],
      ["H9 H9,94,32 A1,98,36 H10,85,43 A4,92,25", "H9 H9,96,32 A5,94,42 H11,91,60"],
      ["H8 H8,79,25 A4,93,28 A5,94,37 H9,91,34 H11,89,63", "H11 H11,95,59 A3,93,53 H9,92,34"],
      [
        "Yellow need a goal late. Watch the new striker’s movement when a teammate gets sight of goal.",
        "Where should yellow expect the next attacking contact if the effort is spilled?",
        "With red protecting the keeper against a rebound, where can a new pass reach space outside that protection?",
        "Yellow #9 keeps running toward the keeper as #10 sets to strike. The substitute has the shorter route to a spill while the center backs turn toward their own goal.",
        "Protect the keeper’s second action",
        "Red bring the nearest defenders into the path of the striker. Yellow recycle and deliver from the outside, where the deeper cover has left a reception free.",
        "Check whether the new striker waits until after a shot or moves as the shooter prepares. The latter is a clear sign the striker is there to occupy the keeper’s zone.",
        "Substitute Joselu equalized against Bayern in the 2024 semifinal after Manuel Neuer spilled a shot, then added the winner.",
        "joselu"
      ]),
    clip("Start from the outside", "Raise the pressure after falling two behind", "Game management", press,
      "A4 H7,80,12 H9,83,31 H10,77,36 H11,79,56 A6,83,26 A10,78,41",
      ["A1 H9,86,31 H10,80,37 H7,83,12 A4,91,22", "A5 H9,89,33 H10,82,38 H11,84,55 A5,92,45", "A5 H10,85,38 H11,87,54 H8,74,25 A10,79,42 A3,88,61"],
      ["H11 H11,90,51 H10,87,40 A5,94,44 A3,86,61", "H9 H9,94,33 H11,92,50 A1,98,34"],
      ["A4 A4,92,22 A6,87,29 H10,88,40 H7,85,12 H9,89,33", "A8 A8,76,21 H8,72,26 A6,84,28"],
      [
        "Yellow start the second half two down. Track the wide pressers when the ten moves alongside the striker.",
        "Where can yellow win the pass red attempts after being pushed toward the outside?",
        "When red escape by recycling across the box, where can they receive just beyond the pressure?",
        "Yellow #10 joins #9 so red’s center backs cannot both advance. Yellow #11 can then jump toward the outside outlet from a higher starting position.",
        "Recycle across the last line",
        "Red use the far center back to avoid the crowded touchline and find #8 inside that flank. Yellow have pushed an extra player high, so the midfield needs to cover more ground.",
        "At the restart after halftime, compare the ten’s position to the striker when the keeper has possession. A second front presser changes how quickly the wide players can go.",
        "In Madrid’s 5–2 comeback over Dortmund in October 2024, UEFA noted Bellingham stepping alongside Kylian Mbappé to form a defensive 4-4-2.",
        "dortmund24"
      ]),
    clip("Do not concede the exit", "Manage a slim knockout lead with a forward outlet", "Game management", block,
      "A2 H9,48,28 H11,32,60 H6,26,34 A8,39,21 A9,22,34 A4,57,23",
      ["A7 H2,20,13 H7,29,10 A7,24,6 H9,49,29", "A8 A8,36,21 H8,28,22 H6,26,32 H9,51,29", "H8 H8,28,21 A8,34,22 H9,54,29 H11,35,60 A9,22,34"],
      ["H9 H9,61,28 H8,31,24 A8,35,20 A4,58,22 H6,27,33", "H9 H9,65,23 H7,40,9 A4,61,20"],
      ["H8 A4,62,25 A6,43,29 H9,55,27 H5,17,43 H1,7,35", "H1 H1,8,37 H5,19,44 A9,24,34"],
      [
        "Yellow lead by one late away. Track the forward who stays high and yellow #6’s distance from the center backs.",
        "Where can yellow take the ball out of the first red recovery line after winning it?",
        "With red protecting the advanced outlet, where can yellow send a safer pass?",
        "Yellow #9 stays far enough upfield to threaten a first pass after the regain. The deeper midfield keeps its shape while #9 can hold the ball and draw defenders away.",
        "Keep a center back near the outlet",
        "Red #4 drops and reduces #9’s room to control. Yellow can recycle through #1 instead, keeping the ball away from the dense side where it was won.",
        "During a late defensive spell, look at the one player the defending team refuses to bring back. When the pass reaches that outlet, notice if midfield support can arrive without emptying the middle.",
        "Madrid defended from a compact shape at Manchester City in 2024 and kept a threat in behind through their quicker forwards.",
        "city24"
      ]),
    clip("Change the front line", "Move from two inside forwards to a front three", "Game management", wide,
      "H5 H7,74,17 H11,74,51 H9,85,34 H8,65,27 H10,71,43 A7,76,47 A6,77,34",
      ["H4 H7,77,13 H11,77,56 A11,72,13 H3,61,60", "H6 H7,79,9 H11,79,60 H9,87,34 A2,85,15 A3,87,55", "H8 H8,71,26 H11,82,62 H7,83,7 H9,87,34 A8,77,23 A6,78,35"],
      ["H7 H7,90,8 A2,89,15 H10,77,44 H9,91,34", "H10 H10,88,42 H7,94,11 A5,94,46 A1,98,32"],
      ["H8 A2,89,10 A11,83,13 H7,84,6 H10,75,42 H11,83,62", "H10 H10,81,43 H9,90,33 A6,81,34"],
      [
        "Yellow are chasing a late goal. Watch the two forwards who started inside as yellow pass across midfield.",
        "Where can yellow receive beyond the lineup red used to guard the narrow front?",
        "With red doubling the new wide threat, where does the switch in roles create an inside reception?",
        "Yellow #7 and #11 move out of the inside lanes and #9 stays central. Yellow #8 can release #7 outside the defense before red’s midfield can lengthen its shift.",
        "Double the first wide outlet",
        "Red commit a midfielder and fullback to #7. Yellow #10 can now run through a midfield pocket while the two other forwards hold the back line.",
        "Judge the shape by where the inside forwards go before the next pass. If they stay wide through circulation, the coach has changed the front line’s starting positions.",
        "Chelsea’s club history describes Ancelotti moving from a narrower shape to a 4-3-3 with Nicolas Anelka moving wide and Didier Drogba central.",
        "chelsea"
      ]),
    clip("One more layer", "Protect the exhausted fullback against a fresh winger", "Game management", block,
      "A6 H2,18,15 H7,31,10 H8,27,23 H6,26,34 A2,40,8 A7,26,6 A8,39,20",
      ["A8 H8,26,21 H2,17,14 A8,36,20 A7,24,5", "A7 H7,29,10 H8,24,19 H2,16,14 A7,22,7 A2,34,7", "A7 H8,22,20 H2,16,15 H7,26,9 A7,20,8 A2,30,7"],
      ["H8 H8,21,17 H2,15,14 A7,20,9 A8,34,22", "H6 H6,29,33 H8,24,18 A6,41,31"],
      ["A8 A8,33,22 A7,22,7 H8,21,18 H7,27,10 A10,38,47", "A10 A10,33,46 H6,27,35 H10,30,43"],
      [
        "Yellow lead in extra time. Track the midfielder who helps the tiring fullback deal with red’s fresh winger.",
        "Where can yellow’s second defender meet the next touch if the winger drives inside?",
        "Once red use a bounce pass instead of dribbling, where can their next receiver exploit the extra cover out wide?",
        "Yellow #8 drops into the inside lane rather than asking the tiring #2 to defend both routes. The second defender can take the ball if the winger cuts toward them.",
        "Use a bounce pass inside",
        "Red pass back through #8 and send the ball to a player on the opposite side of yellow’s shifted cover. Helping the fullback protects the duel but leaves a farther pocket in midfield.",
        "After a fresh winger comes on, watch whether the defending team starts helping before the winger receives. An earlier second defender changes both the duel and the far side.",
        "FIFA’s Club World Cup analysis noted the space an opponent could exploit when Madrid’s left-sided fullback advanced and its midfield cover was stretched.",
        "alHilal"
      ]),
    clip("Arrive from outside", "Near-post corner attack by a smaller runner", "Set pieces", corner,
      "H7 H2,83,19 H9,88,25 H4,85,31 H8,77,25 A2,93,13 A8,88,21",
      ["H7 H9,90,24 H4,86,30 H2,86,16 A8,90,20", "H7 H9,91,26 H2,88,17 A4,95,30 A8,91,20", "H7 H2,89,16 H9,91,27 H4,87,31 A2,94,13 A8,91,21"],
      ["H2 H2,94,19 H9,93,28 A2,96,13 A8,91,24", "H2 H2,95,20 A1,98,32 H4,89,33"],
      ["H7 A2,94,19 A8,91,23 H2,87,15 H8,79,28", "H8 H8,78,30 A6,84,37 H4,87,32"],
      [
        "With the final still level, track which yellow runner starts outside the largest group before the corner.",
        "Where should the delivery meet the smaller player before the markers can turn?",
        "Once red set two defenders near the first contact, where can yellow receive to attack the second phase?",
        "Yellow #9 occupies the central defenders and #2 attacks the delivery from outside their sight. Taking the first contact early gives the smaller runner a chance to beat players waiting deeper.",
        "Place two defenders at the near delivery point",
        "Red cover both the early jump and the central runner before the kick. Yellow can use #8 at the edge where red have taken away a body to add near-post cover.",
        "Do not choose the tallest player automatically. Watch who can arrive ahead of the defenders before they turn and who has made that route usable.",
        "Dani Carvajal headed in Toni Kroos’s corner to open the scoring for Ancelotti’s Madrid in the 2024 Champions League final.",
        "dortmund"
      ]),
    clip("Keep the tie intact", "Use a spare defender to resist a late press", "Game management", tree,
      "H5 H2,30,8 H3,37,63 H4,20,20 H5,20,47 H6,36,34 H8,45,48 A9,29,25 A10,29,43 A11,37,12 A7,37,55",
      ["H1 H1,8,36 H4,19,19 H5,20,49 A9,26,25 A10,26,44", "H4 H4,21,17 H2,29,7 A11,34,11 A9,25,24 H6,35,34", "H1 H1,10,35 H5,23,50 H4,21,18 A9,23,23 A10,23,43 H3,39,63"],
      ["H5 H5,25,51 H3,44,63 A10,24,44 H6,38,35", "H3 H3,49,62 H5,29,50 A7,41,54"],
      ["H1 A10,22,48 A7,38,56 H5,25,51 H7,51,19 H9,68,33", "H7 H7,59,17 H9,71,33 A8,57,25 H6,37,34"],
      [
        "Yellow lead the tie late. Watch yellow #6 and the farther center back as red commit four to the press.",
        "Where can yellow use the pass back to move red’s press without losing their cover?",
        "With red now screening the farther center back and the flank ahead, where can yellow deliver beyond the pressure?",
        "Yellow #6 stays central to guard a turnover while the keeper changes the point of attack. Red’s near forwards have already moved, and yellow #5 can receive with a pass to the fullback available.",
        "Close the far center back and wide outlet",
        "Red’s second presser jumps across and their winger blocks the next short pass. Yellow #1 can play over them toward #7, with #6 still guarding the middle.",
        "Watch the deepest midfielder during a pressured backpass late in a tie. If the rest of the team changes the route while that player stays put, the next pass is managing the turnover risk.",
        "UEFA highlighted Madrid’s willingness to go longer under pressure in the 2024 return leg against City, where they took a 12th-minute lead.",
        "city24"
      ])
  ];
})();
