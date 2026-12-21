# Touchline

[Play Touchline](https://jvosteen.github.io/touchline/) · [Open the Film Room library](https://jvosteen.github.io/touchline/#library)

Touchline trains you to read a match from the touchline. Predict where the next pass will go, see what opened the space and test what happens when one team changes its plan.

## Film Room

There are **224 illustrated 11v11 scenarios and 448 predictions**. The full course starts with 32 tactical foundations, then alternates between six managers at each difficulty. Pick a single coach to go through their four levels in order.

### [Foundations](https://jvosteen.github.io/touchline/#foundations)

| Chapter | Clips | Question for a live match |
| --- | ---: | --- |
| [Read space](https://jvosteen.github.io/touchline/#foundations-1) | 8 | Whose position frees a teammate who might receive the next pass? |
| [Beat pressure](https://jvosteen.github.io/touchline/#foundations-9) | 8 | Which passing angle removes the first presser? |
| [Defend together](https://jvosteen.github.io/touchline/#foundations-17) | 8 | Who covers the gap behind a teammate who steps out? |
| [Read turnovers](https://jvosteen.github.io/touchline/#foundations-25) | 8 | Who can attack immediately and who protects the counter? |

### Coach paths

| Coach | Clips | What to look for |
| --- | ---: | --- |
| [Pep Guardiola](https://jvosteen.github.io/touchline/#guardiola) | 32 | Track the spare player when the press commits. |
| [José Mourinho](https://jvosteen.github.io/touchline/#mourinho) | 32 | Identify the passing route a block leaves open and the outlet for a counter. |
| [Sir Alex Ferguson](https://jvosteen.github.io/touchline/#ferguson) | 32 | Watch for a run that begins when a passer gets time to look up. |
| [Jürgen Klopp](https://jvosteen.github.io/touchline/#klopp) | 32 | Watch the second and third players supporting a press and the space left behind them. |
| [Carlo Ancelotti](https://jvosteen.github.io/touchline/#ancelotti) | 32 | Follow which teammate takes over a role when the shape changes. |
| [Diego Simeone](https://jvosteen.github.io/touchline/#simeone) | 32 | See who closes the wing and how the rest of the block protects the center. |

Each path starts with eight clips on individual cues, then progresses through combinations, opponent adjustments and game management. The illustrations are original teaching examples. Each explanation links to a real match, coach interview or tactical analysis. The same idea can occur under different managers.

### Study a clip

1. Use **Lens** (the pitch icon) to shade the two inside channels, mark the thirds or count both teams within 15 meters of the ball on the model pitch. Use **Track** to follow up to three shirts.
2. At the freeze, tap the spot you expect the ball to reach. Watch the outcome and use **Freeze play** to compare your prediction with the decisive moment.
3. Test the adjustment from the same position. Compare both plans and use the source link to explore the pattern.
4. Use the **Field guide** in Foundations or a manager’s **Coach guide** to choose a question for your next live match. Record what you saw in **Match notes**.

Your score measures proximity to the scripted outcome. Other options can be tactically sound. In **Library**, filter by phase, level, coach or completion. **Review misses** finds clips where your last attempt missed at least one prediction. **Blind read** mirrors a clip and hides the opening cue.

## Academy

The [Academy](https://jvosteen.github.io/touchline/academy.html) contains 110 exercises covering attack, defense, transitions, set pieces and the Laws of the Game. There are 43 interactive board puzzles and 67 text exercises.

Progress stays in your browser on this device. Add the game to your phone’s home screen for quick access. Once the first visit has finished loading and caching, both modes work offline.

## Run locally

Start a static server from this directory with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The game uses plain HTML, CSS, and JavaScript, with no build step. The course in `course.js` keeps saved clip IDs independent of lesson order. The original exercises in `build-up.js`, `without-ball.js` and `final-third.js` are interleaved with `foundations.js`. Each coach has a file named after them. When changing the app, bump the cache version in `sw.js` so returning browsers receive fresh files.

Run `node test-film.cjs` to check all 224 sequences, the prediction targets, the four Foundations chapters and the six coaching paths.
