// Film Room practice history uses the same stable clip IDs as course.js.
// A score from an immediate retry can improve XP, but cannot prove recall.
window.Training = (() => {
  const key = 'touchline-training-v1';
  const course = Course.path('all');
  const intervals = [1, 3, 7, 14, 30];
  const areas = [
    { name: 'Creating space', phase: 'Final third', cue: 'Watch who moves a defender before the pass.' },
    { name: 'Beating pressure', phase: 'Build-up', cue: 'Find the teammate beyond the first wave of pressure.' },
    { name: 'Pressing', cue: 'Find the moment to close down and the pass a teammate can block.' },
    { name: 'Defensive shape', phase: 'Out of possession', cue: 'Who covers the gap when a defender steps out?' },
    { name: 'Transitions', phase: 'Transition', cue: 'Follow the first two movements after possession changes.' },
    { name: 'Set pieces', phase: 'Set pieces', cue: 'Watch the run that separates two defenders.' },
    { name: 'Game management', phase: 'Game management', cue: 'Read the score and clock before choosing how much to risk.' }
  ];
  // Pressing and defensive cover appear in several phases of play.
  const pressing = new Set([1, 4, 10, 28, 30, 36, 37, 57, 59, 69, 77, 78, 116,
    128, 134, 141, 154, 160, 178, 182, 192]);
  const cover = new Set([7, 39, 40, 60, 82, 83, 157, 159, 167, 170, 185, 191]);
  const byPhase = new Map(areas.map(a => [a.phase, a.name]));
  const skill = index => pressing.has(index) ? 'Pressing' : cover.has(index) ? 'Defensive shape'
    : byPhase.get(Course.clips[index].phase);
  for (const area of areas) area.clips = course.filter(c => skill(c.index) === area.name);

  // Solves, skills, confirmations, advanced solves, independent reads, analysis wins, managed matches.
  const ranks = [
    ['Academy Analyst', [0, 0, 0, 0]],
    ['Match Analyst', [2, 1, 0, 0]],
    ['Assistant Coach', [6, 3, 0, 0]],
    ['First Team Coach', [14, 4, 2, 1, 1, 1]],
    ['Head Coach', [30, 5, 8, 5, 2, 2, 1]],
    ['Tactical Master', [56, areas.length, 20, 14, 4, 4, 2]]
  ];
  const goals = ['Solved clips', 'Skills covered', 'Confirmed clips', 'Advanced solves', 'Independent reads', 'Analysis wins', 'Manager grades ≥70%'];
  const sum = pair => Number(!!pair[0]) + Number(!!pair[1]);
  const validPair = pair => Array.isArray(pair) && pair.length === 2;
  const positive = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
  const day = () => {
    const now = new Date();
    // Number local calendar days without assuming all days have 24 hours.
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
  };
  // 31 is coprime to the 224-clip course. Cycle once through every scenario.
  const daily = (today = day()) => course[(today * 31) % course.length];
  let progress = { log: {}, sessions: {}, lastDay: 0, streak: 0, bestStreak: 0 };
  let persistent = true;
  let play;
  let dialog;

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(progress));
      persistent = true;
    } catch {
      persistent = false;
    }
  }

  function init(data, onPlay) {
    play = onPlay;
    let stored;
    try { stored = JSON.parse(localStorage.getItem(key)); } catch {}
    const today = day();
    progress = {
      log: {},
      sessions: stored?.sessions && typeof stored.sessions === 'object' ? stored.sessions : {},
      lastDay: positive(stored?.lastDay),
      streak: positive(stored?.streak),
      bestStreak: positive(stored?.bestStreak)
    };
    for (const { index } of course) {
      const saved = stored?.log?.[index];
      if (validPair(saved?.best) && Number.isInteger(saved.due) && Number.isInteger(saved.lastDay)
          && [saved.high, saved.latest, saved.level].every(n => [0, 1, 2].includes(n))
          && Number.isInteger(saved.interval) && saved.interval >= 0 && saved.interval < intervals.length) {
        progress.log[index] = saved;
        continue;
      }
      const best = data.best?.[index];
      if (!validPair(best)) continue;
      // Older versions saved best hits independently. Only the latest run
      // is proof of a 2/2. Keep all known hits and offer a fresh review.
      const latest = data.latest?.[index];
      const known = validPair(latest) ? sum(latest) : Math.min(1, sum(best));
      progress.log[index] = {
        best: best.slice(), high: Math.max(known, Number(sum(best) > 0)), latest: known,
        first: null, level: 0, interval: 0, due: today, lastDay: 0
      };
    }
    // Keep ranks earned before the added match assessments.
    if (!Number.isInteger(stored?.earnedTier)) {
      const prior = stats().counts;
      progress.earnedTier = ranks.filter(([,targets])=>targets.slice(0,4).every((n,i)=>prior[i]>=n)).length-1;
    } else progress.earnedTier = Math.min(ranks.length-1, Math.max(0,stored.earnedTier));
    save();
  }

  const history = index => progress.log[index];
  const stars = index => history(index) ? 1 + history(index).high : 0;
  const isDue = (index, today = day()) => history(index)?.due <= today;
  const earnedFor = item => item ? 5 + 10 * sum(item.best) : 0;
  const advanced = c => c.level >= 3;

  function profile(area) {
    let solved = 0, confirmed = 0, completed = 0, hits = 0, unaided = 0;
    for (const { index } of area.clips) {
      const item = history(index);
      if (!item) continue;
      completed++;
      if(item.unaided) unaided++;
      hits += item.latest;
      if (item.level >= 1) solved++;
      if (item.level >= 2) confirmed++;
    }
    const target = Math.min(10,area.clips.length);
    const mastery = Math.floor(40 * (Math.min(target,solved) + Math.min(target,confirmed)) / target
      + 20 * Math.min(1,unaided / Math.min(3,target)));
    return { ...area, solved, confirmed, mastery, completed, hits, unaided };
  }

  function stats() {
    const today = day();
    const skills = areas.map(profile);
    const studied = course.filter(c => history(c.index));
    const solved = studied.filter(c => history(c.index).level >= 1);
    const sessions = Object.entries(progress.sessions);
    const attempts = prefix => sessions.filter(([id])=>id.startsWith(prefix+'-')).map(([,r])=>r);
    const analysis = attempts('analysis'), manager = attempts('manager'), build = attempts('build');
    const independent = analysis.filter(item=>item.first >= 2/3).length +
      solved.filter(c=>history(c.index).independent).length;
    const counts = [
      solved.length,
      skills.filter(s => s.solved).length,
      solved.filter(c => history(c.index).level === 2).length,
      solved.filter(advanced).length,
      independent, analysis.filter(r=>r.best>=2/3).length, manager.filter(r=>r.best>=.7).length
    ];
    const tier = Math.max(progress.earnedTier || 0, ranks.filter(([, targets]) => targets.every((n,i)=>counts[i]>=n)).length-1);
    return {
      analysis, manager, build, completed: studied.length,
      xp: studied.reduce((total, c) => total + earnedFor(history(c.index)), 0) + sessions.reduce((n,[,r])=>n+r.xp,0),
      stars: studied.reduce((total, c) => total + stars(c.index), 0),
      due: studied.filter(c => isDue(c.index, today)).length,
      dailyDone: history(daily(today).index)?.lastDay === today,
      streak: today - progress.lastDay <= 1 ? progress.streak : 0,
      bestStreak: progress.bestStreak,
      firstReads: studied.filter(c => history(c.index).first === 2).length,
      reviews: counts[2],
      rank: ranks[tier][0], nextRank: ranks[tier + 1]?.[0] || '',
      skills, tier, counts, persistent
    };
  }

  // Call once when both predictions have been made. Practice before a due
  // date never gives a second chance at mastery on the same day.
  const previous = id => progress.sessions[id] || null;
  function streak(today) {
    if (progress.lastDay === today) return;
    progress.streak = progress.lastDay === today-1 ? progress.streak+1 : 1;
    progress.bestStreak = Math.max(progress.bestStreak,progress.streak);
    progress.lastDay = today;
  }
  function complete({id,score,max,title}) {
    if (!/^(analysis|manager|build)-[a-z0-9-]+$/i.test(id) || !(max>0) || !Number.isFinite(score)) return;
    const before=stats(), old=previous(id), fraction=Math.min(1,Math.max(0,score/max));
    const best=Math.max(old?.best||0,fraction), xp=5+Math.round(best*20);
    progress.sessions[id]={title,score,max,best,xp,first:old?.first??fraction,plays:(old?.plays||0)+1};
    streak(day());
    const after=stats();
    progress.earnedTier=after.tier;
    save();
    return {earned:xp-(old?.xp||0),rankUp:after.tier>before.tier?after.rank:null};
  }

  function record(index, results, {blind=false}={}) {
    const today = day();
    const before = stats();
    const old = history(index);
    const correct = sum(results);
    const item = {
      best: results.map((hit, i) => Number(!!(hit || old?.best[i]))),
      first: old ? old.first : correct,
      unaided: !!old?.unaided || (blind && correct===2 && (!old || isDue(index,today))),
      independent: !!old?.independent || (blind && correct===2 && advanced(Course.clips[index]) &&
        (!old || (isDue(index,today) && today-old.lastDay>=7))),
      high: Math.max(correct, old?.high || 0), latest: correct, lastDay: today,
      level: old?.level || 0, interval: old?.interval || 0, due: old?.due || today
    };
    if (correct < 2) {
      item.interval = 0;
      item.due = today + 1;
    } else if (!old || isDue(index, today)) {
      if (item.level) item.interval = Math.min(item.interval + 1, intervals.length - 1);
      item.level = Math.min(2, item.level + 1);
      item.due = today + intervals[item.interval];
    }
    progress.log[index] = item;
    streak(today);
    const after = stats();
    progress.earnedTier=after.tier;
    save();
    const name = skill(index);
    const masteryOf = summary => summary.skills.find(s => s.name === name).mastery;
    return {
      ...after, stars: 1 + correct, bestStars: stars(index), earned: after.xp - before.xp,
      rankUp: after.tier > before.tier ? after.rank : null,
      skill: name, mastery: masteryOf(after), skillGain: masteryOf(after) - masteryOf(before),
      dailyEarned: after.dailyDone && !before.dailyDone
    };
  }

  function recommendation(pool = course) {
    const today = day();
    const due = pool.filter(c => isDue(c.index, today));
    const priority = (a, b) => {
      const x = history(a.index), y = history(b.index);
      return x.latest - y.latest || x.due - y.due || x.lastDay - y.lastDay;
    };
    if (due.length) return due.sort(priority)[0];
    const fresh = pool.filter(c => !history(c.index));
    if (!fresh.length) return pool.slice().sort(priority)[0];
    // Prefer another example of a weak skill, at a similar difficulty.
    // Do not skip into advanced work just because an early attempt missed.
    const weak = areas.map(profile).filter(a => a.hits < 2 * a.completed)
      .sort((a, b) => a.hits / a.completed - b.hits / b.completed);
    for (const area of weak) {
      const next = fresh.find(c => skill(c.index) === area.name && c.level <= fresh[0].level + 1);
      if (next) return next;
    }
    return fresh[0];
  }

  function showProgress() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'trainingProgress';
      dialog.setAttribute('aria-labelledby', 'trainingTitle');
      document.body.append(dialog);
      dialog.addEventListener('click', e => {
        const r = dialog.getBoundingClientRect();
        if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
      });
    }
    const s = stats();
    const { icon } = TouchUI;
    const suggestion = recommendation();
    const chosen = s.skills.find(area => area.name === skill(suggestion.index));
    const start = clip => {
      dialog.close();
      play(clip.index, isDue(clip.index));
    };
    const nextGoals = s.nextRank ? ranks[s.tier + 1][1] : [];
    const goalList = nextGoals.map((goal, i) => {
      if (!goal) return '';
      const reached = s.counts[i] >= goal;
      return '<li>' + goals[i] + '<b>' + (reached ? icon('tick') : '') + s.counts[i] + '/' + goal + '</b></li>';
    }).join('');
    const prompt = s.due ? s.due + (s.due === 1 ? ' review due' : ' reviews due')
      : s.completed === course.length ? 'Extra practice' : 'Try next';
    // Only app-owned strings and numeric counts enter the template.
    dialog.innerHTML = `
      <div class="bar">
        <h2 id="trainingTitle">My progress</h2>
        <button type="button" aria-label="Close progress" autofocus>${icon('close')}</button>
      </div>
      <div class="tp-body">
        <div class="tp-profile">
          <div class="tp-rank">
            <span aria-hidden="true">${icon('star')}</span>
            <div><small>Touchline · Rank ${s.tier + 1} of ${ranks.length}</small><strong>${s.rank}</strong></div>
          </div>
          <div class="tp-stats">
            <div><b>${s.completed}</b>Clips</div>
            <div><b>${s.xp}</b>XP</div>
            <div><b>${s.stars}</b>Stars</div>
            <div><b>${s.streak}</b>Day streak</div>
          </div>
          <details>
            <summary>${s.nextRank ? 'Reach ' + s.nextRank : 'Top rank reached'}</summary>
            ${goalList ? '<ul>' + goalList + '</ul>' : ''}
            <p>Get both predictions right on a first attempt or a scheduled review to solve a clip. Do it again on a later review to confirm it.</p>
            <p>Advanced solves come from levels 3 and 4. Independent reads come from scoring 4/6 in a new Match Analysis or 2/2 without hints in an advanced clip you have never completed or are due to review after at least seven days.</p>
            <p>Score at least 4/6 in Match Analysis. In Manager earn 70% of the coaching points, regardless of the final score. Previously earned ranks carry over.</p>
            <ol>${ranks.map(([name], i) => '<li' + (i === s.tier ? ' aria-current="step"' : '') + '>' + name + '</li>').join('')}</ol>
          </details>
        </div>
        <div class="tp-matches">
          <button data-session="analysis">Match Analysis<b>${s.analysis.length} played · ${s.counts[5]} won</b></button>
          <button data-session="manager">Manager<b>${s.manager.length} played · ${s.counts[6]} at 70%+</b></button>
          <button data-session="build">Build an attack<b>${s.build.length} played</b></button>
          <button data-session="blind">Blind challenge<b>${s.counts[4]} independent reads</b></button>
        </div>
        <button class="tp-next">
          <span><small>${prompt} · ${s.due?'No hints':suggestion.coach?.short || 'Foundations'}</small>
            <b>${chosen.name}</b>
            <span>${s.due ? 'Read a mirrored play without the opening hint.' : chosen.cue}</span>
          </span>
          <i>${icon('play')}</i>
        </button>
        <h3>Film Room skills</h3>
        <p>Choose a skill to train. Each bar combines different clips solved, later confirmations and successful reads without hints.</p>
        <div class="tp-skills"></div>
        <details>
          <summary>How scoring and reviews work</summary>
          <p>Earn 5 XP for finishing a clip the first time. Each prediction earns 10 XP once, when you get it right on the first try. Finish both predictions to collect your XP.</p>
          <p>You get one star for finishing and one for each prediction you get right on the first try in that run. Your best star count for each clip is saved.</p>
          <p>A full bar takes ten different solves, ten confirmations on later reviews and three no-hint solves on new or due clips. These are game milestones.</p>
          <p>Each new match or passing challenge earns 5 XP plus up to 20 XP for your best score. Improving it adds only the difference.</p>
          <p>Review tomorrow. Each successful review extends the next gap to 3, 7, 14 and then 30 days. Miss a prediction and the clip returns tomorrow. You keep the credit you earned.</p>
          <p>Finish a match, passing challenge or Film Room lesson each day to build a streak. Your longest streak is ${s.bestStreak} ${s.bestStreak === 1 ? 'day' : 'days'}.</p>
          ${course.some(c => history(c.index)?.first === null) ? '<p>Earlier clips keep their XP and known stars. Scheduled reviews let you earn mastery for them.</p>' : ''}
        </details>
        <p class="tp-save">${s.persistent ? 'Film Room progress is saved in this browser.' : 'Storage unavailable. Progress lasts only for this session.'}</p>
      </div>`;
    dialog.querySelector('.bar button').onclick = () => dialog.close();
    for(const button of dialog.querySelectorAll('[data-session]')) button.onclick=()=>{
      const mode=button.dataset.session;
      dialog.close();
      if(mode!=='blind')return Studio.open(mode);
      const pool=course.filter(advanced);
      const fresh=pool.filter(c=>!history(c.index));
      const due=pool.filter(c=>isDue(c.index)&&day()-history(c.index).lastDay>=7&&!history(c.index).independent);
      const candidates=fresh.length?fresh:due.length?due:pool;
      play(candidates[Math.floor(Math.random()*candidates.length)].index,true);
    };
    dialog.querySelector('.tp-next').onclick = () => start(suggestion);
    const list = dialog.querySelector('.tp-skills');
    for (const area of s.skills) {
      const button = document.createElement('button');
      button.setAttribute('aria-label', 'Practice ' + area.name + ', ' + area.mastery + '% mastery');
      button.innerHTML = `
        <span>
          <span class="tp-label">${area.name} <b>${area.mastery}%</b></span>
          <span class="tp-track"><span style="width:${area.mastery}%"></span></span>
          <span class="tp-foot">${area.completed} of ${area.clips.length} played · ${area.solved} solved · ${area.confirmed} confirmed · ${area.unaided} unaided</span>
        </span>
        ${icon('chevron')}`;
      button.onclick = () => start(recommendation(area.clips));
      list.append(button);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { init, stats, skill, daily, recommendation, record, stars, isDue, showProgress, previous, complete };
})();
