// Film Room exercises are illustrative. The scoreboards describe these
// scenarios, not the historical matches in the optional reading.
window.FilmReads = (() => {
  // Stable course ID: [minute, yellow goals, red goals, situational detail].
  const situations = {
    84: [84,2,1,'Yellow lead'],
    85: [86,1,0,'Yellow lead'],
    86: [81,1,2,'Fresh yellow #10'],
    87: [73,0,1,'Fresh yellow #11'],
    88: [85,1,2,'Yellow need a goal'],
    89: [88,2,1,'Two minutes left'],
    90: [66,1,1,'Fresh yellow #10'],
    91: [106,1,1,'Extra time'],
    92: [84,0,1,'Yellow need a goal'],
    93: [85,1,0,'Five minutes left'],
    94: [72,2,1,'Fresh yellow #10'],
    95: [89,1,2,'Yellow need a goal'],
    96: [87,0,1,'Yellow need a goal'],
    97: [78,2,1,'Fresh yellow #5'],
    98: [84,1,1,'Yellow away'],
    99: [88,1,0,'Yellow lead'],
    100: [83,0,1,'Fresh yellow #7'],
    101: [83,1,1,'Yellow lead tie 3–2'],
    102: [90,1,1,'Final minute'],
    103: [89,0,0,'Red lead tie 2–1'],
    104: [82,1,0,'Red added a striker'],
    105: [88,1,1,'Draw suits yellow'],
    106: [87,2,1,'Yellow lead'],
    107: [86,1,2,'Yellow need a goal'],
    127: [86,1,0,'Four minutes left'],
    176: [46,0,0,'Fresh yellow #11'],
    200: [76,0,1,'Fresh yellow #8'],
    201: [46,1,1,'After halftime'],
    202: [77,1,0,'Yellow lead'],
    203: [65,2,1,'High tempo so far'],
    204: [82,1,2,'New yellow striker'],
    205: [76,0,1,'Fresh yellow #10'],
    206: [87,2,1,'Yellow lead'],
    207: [47,0,2,'After halftime'],
    208: [114,1,1,'Extra time'],
    209: [83,1,1,'Level late'],
    210: [84,1,0,'Yellow away'],
    211: [86,2,1,'Fresh yellow #6'],
    212: [88,1,1,'Yellow need a win'],
    213: [79,0,1,'Yellow need a goal'],
    214: [81,1,0,'Red need a goal'],
    215: [69,1,1,'Second half'],
    216: [116,2,1,'Extra time'],
    217: [86,1,2,'Yellow need a goal'],
    218: [112,0,0,'Draw suits yellow'],
    219: [78,1,1,'Cup final'],
    220: ['90+3',1,0,'Added time'],
    221: [87,1,1,'Red lead tie 3–2'],
    222: [85,1,1,'Yellow lead tie 2–1'],
    223: [79,1,0,'Yellow lead']
  };
  function situation(clip, alternate) {
    const i = clip.index;
    // Foundations 32 is a counterfactual. The exact same turnover happens
    // with a different score, so comparing replays must switch scores too.
    const [minute, yellow, red, context] = i === 127 && alternate
      ? [86,0,1,'Four minutes left']
      : situations[i] || [5 + (17 * i) % 69,0,0,'Level'];
    const margin = [101,222,105].includes(i) ? 1 : [103,212,221].includes(i) ? -1 : yellow - red;
    return {minute:minute+'′', yellow, red, context, margin};
  }

  // No team name, system, pressing direction or suggested receiver in the
  // blind question. Five longer branches ask about a later touch.
  function question(clip, alternate) {
    if (alternate) {
      switch (clip.index) {
        case 1: case 7: return 'Mark where the next receiver takes the ball after the first touch.';
        case 4: case 49: return 'Look two passes ahead. Where will the second pass end?';
      }
    } else if (clip.index === 1) {
      return 'Look two touches ahead. Where will the second touch happen?';
    }
    return 'Where will the next touch be? It could be a pass, a carry or an interception.';
  }

  const distance = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const shirt = id => (id[0] === 'H' ? 'Yellow #' : 'Red #') + id.slice(1);
  const direction = team => team === 'H' ? 1 : -1;
  const nearest = (list, at) => list.reduce((a,b) => distance(b[1],at) < distance(a[1],at) ? b : a);
  function lane(point, from, to) {
    const dx = to[0]-from[0], dy = to[1]-from[1];
    const t = ((point[0]-from[0])*dx + (point[1]-from[1])*dy) / (dx*dx + dy*dy || 1);
    return t > .08 && t < .93 ? distance(point,[from[0]+t*dx,from[1]+t*dy]) : Infinity;
  }

  // Evaluate a proposed route on the frozen board. The exact prediction
  // and an alternative are distinct achievements. These checks look for
  // concrete evidence of another route, never a second guessed outcome.
  function assess(clip, alternate, frame, pin, target, guided=false) {
    const gap = distance(pin,target);
    if (gap <= 8.25) return {status:'correct', title:'Excellent read'};
    const near = gap < 15;
    const option = message => ({status:'option', title:'A viable alternative', message});
    const risk = message => ({status:near?'close':'miss', title:near?'Almost there':'Risky choice', message});
    const poor = message => ({status:near?'close':'miss', title:near?'Almost there':'Poor angle', message});
    if (guided) return risk('Track the highlighted players.');
    const {ball,players} = frame;
    const from = players[ball];
    const index = clip.index;
    const touch = alternate ? clip.alternate.at(-1).ball : clip.finish[index === 1 ? 1 : 0].ball;
    const team = touch[0], dir = direction(team);
    const allies = Object.entries(players).filter(([id]) => id[0] === team);
    const rivals = Object.entries(players).filter(([id]) => id[0] !== team);
    const [runner,at] = nearest(allies,pin);
    const [,opp] = nearest(rivals,pin);
    const chasing = situation(clip,alternate).margin * dir < 0;
    const goalSide = (pos,of) => (of[0]-pos[0])*dir > 2;
    const cover = allies.filter(([id,pos]) => id !== runner && id.slice(1) !== '1' && goalSide(pos,at));
    if (team !== ball[0]) {
      // Who could step between the ball and an actual opposing receiver?
      if (distance(at,pin) > 12)
        return poor(shirt(runner)+' is the nearest teammate but would have a long recovery. Look for a player closer to the action.');
      if (clip.phase === 'Set pieces')
        return risk('Check the likely landing point and which player can meet the second ball first.');
      if (distance(from,pin) < 5)
        return risk('Pressing the carrier leaves space behind. Look for the teammate covering the first pass.');
      const outlet = rivals.find(([id,p]) =>
        id !== ball && id.slice(1) !== '1' && lane(pin,from,p) <= 2 &&
        distance(p,pin) >= 3 && distance(p,pin) < 11 && distance(from,p) <= 30 &&
        goalSide(p,from));
      if (!outlet)
        return risk('This spot does not screen a direct forward pass to a nearby opponent. Follow the next passing lane.');
      const support = cover.some(([,p]) => distance(p,at) <= 18);
      if (!support)
        return risk(shirt(runner)+' could step toward this lane, but has little close cover behind if beaten.');
      if (distance(at,pin) <= 4 && distance(opp,pin) > 3 && runner !== touch && runner.slice(1) !== '1')
        return option(shirt(runner)+' could screen the pass to '+shirt(outlet[0])+' with cover behind. The replay follows a different contest.');
      return risk('The lane to '+shirt(outlet[0])+' is worth defending. Check whether '+shirt(runner)+' can arrive before the pass.');
    }
    // Off-ball runs, aerial contacts and multi-pass moves cannot be rated as
    // simple passes to feet. Preserve the location feedback in these cases.
    if (touch === ball || alternate && [1,4,7,49].includes(index) || clip.phase === 'Set pieces')
      return risk('Read the run as well as the starting position. Where can the next touch happen before the marker arrives?');
    if (distance(pin,at) > 6)
      return poor(shirt(runner)+' is closest to your pin. Watch whether their run actually takes them there.');
    if (runner === ball)
      return risk('That is close to the ball carrier. Follow the movement of the other players.');
    if (runner === touch)
      return risk('You found the right player. Follow the run and lead them to the next touch.');
    const ahead = (at[0]-from[0])*dir;
    if (ahead > 0 && (at[0]-50)*dir > 0 && rivals.filter(([,p]) => (p[0]-at[0])*dir >= 0).length < 2)
      return poor(shirt(runner)+' is beyond the second-last opponent and the ball. They need to get back onside before a direct pass.');
    const pressure = nearest(rivals,at);
    const buffer = distance(at,pressure[1]);
    if (buffer < 4)
      return risk(shirt(pressure[0])+' is tight to '+shirt(runner)+'. A pass to feet would invite an immediate challenge.');
    const blocker = rivals.find(([,p]) => lane(p,from,at) <= 2.5);
    if (blocker)
      return risk(shirt(blocker[0])+' can challenge a ground pass to '+shirt(runner)+'. Check the angle or look for a different route.');
    if (distance(from,at) > 32)
      return risk('A longer ball to '+shirt(runner)+' gives defenders more time to recover. Watch the nearest marker.');
    if (chasing && ahead < 3)
      return risk('A reset toward '+shirt(runner)+' could keep the ball, but time matters. Look for a quicker way forward.');
    const secure = cover.length >= 2 && buffer > 6;
    const forward = ahead >= 5;
    const switchPlay = Math.abs(at[1]-from[1]) > 15 && ahead >= -4;
    const protect = situation(clip,alternate).margin * dir > 0;
    if (distance(pin,at) <= 4 && distance(from,at) >= 7 && secure && (forward || switchPlay || protect)) {
      const value = forward ? 'gain ground' : switchPlay ? 'change the point of attack' : 'protect the result';
      return option('An open lane to '+shirt(runner)+' could '+value+'. There is space to receive and cover behind. Compare the route in the replay.');
    }
    if (cover.length < 2 && ahead > 0)
      return risk('A forward pass to '+shirt(runner)+' would leave little cover behind the receiver if possession changes.');
    return risk(shirt(runner)+' is near your pin. Compare the passing angle, pressure and space ahead with the replay.');
  }
  // Keep all pass endpoints and the scoring target in the same coordinate system.
  // Repeat reads change flank, depth and spacing without changing who is onside.
  function variant(clip,run){
    const sign=run%2===0?-1:1;
    const depth=[0,3,-3,2][run%4];
    const width=[0,-2,2,0][run%4];
    const movePoint=([x,y])=>[
      x+depth*(1-Math.abs(x-50)/50),
      34+sign*(y-34)+width*(1-Math.abs(y-34)/34)
    ];
    const shape=players=>Object.fromEntries(Object.entries(players).map(([id,p])=>[id,movePoint(p)]));
    const steps=series=>series.map(step=>({...step,move:shape(step.move)}));
    return {...clip,start:shape(clip.start),answer:movePoint(clip.answer),
      build:steps(clip.build),finish:steps(clip.finish),alternate:steps(clip.alternate)};
  }
  return {situation, question, assess, variant};
})();
