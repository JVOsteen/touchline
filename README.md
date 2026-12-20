# Touchline

[Play Touchline](https://jvosteen.github.io/touchline/)

Touchline trains you to read a match from the touchline. Watch how a team creates a free player, sets a pressing trap, or protects itself against a counterattack. Make a prediction on the pitch and test it against a different coaching decision.

## Film Room

Film Room has **108 illustrated 11v11 scenarios and 216 predictions**. The first 12 teach the core patterns. Then study each coach in turn or follow one manager through all four levels.

| Coach | Scenarios | What to look for |
| --- | ---: | --- |
| [Pep Guardiola](https://jvosteen.github.io/touchline/#guardiola) | 32 | Count the pressers and find the player the defense cannot cover. |
| [José Mourinho](https://jvosteen.github.io/touchline/#mourinho) | 32 | Spot the passing lane a block leaves open and the outlet for a counter. |
| [Sir Alex Ferguson](https://jvosteen.github.io/touchline/#ferguson) | 32 | Notice when a free passer triggers a run or changes who provides width. |

Each path starts with eight clips about individual cues, then progresses through combinations, opposition adjustments and game management. The three managers adapted their tactics over time. Treat each example as one possible solution to a match problem.

### Study a clip

1. Select **Track** and tap up to three shirts. Choose **Done**, then replay the move to follow them away from the ball.
2. At the freeze, tap the spot you expect the ball to reach. Watch the outcome and use **Freeze play** to compare your prediction with the decisive moment.
3. Test the adjustment and make a second prediction from the changed shape. Compare both plans and read the linked match report, interview or tactical analysis.
4. Use the **Coach guide** to choose a question for your next live match. Record what you saw in **Match notes**.

Each animation is an original illustration. The score measures proximity to the scripted outcome. Other options can be tactically sound. In **Library**, filter by phase, level, coach or completion. **Review misses** shows the clips where your last attempt missed at least one prediction. **Blind read** mirrors a clip from your selection and hides the opening cue.

## Matchday

Manage Riverside through 12 short soccer challenges. Beat the press, drag a marker out of position, or protect a one-goal lead in the final minute. Time pauses while you think.

* Tap a yellow teammate to pass. Drag a player without the ball into space, or choose **Run** and tap a player and a destination.
* Use **Shoot** for the best available corner, or tap a side of the goal to aim.
* When defending, move players across the passing routes. Choose **Play attack** to test your shape.
* Use **Show hint** to read the passing lanes. After a move ends, pause the replay and step through it to see how the opposition reacted.

Each match awards up to three stars. Win the challenge, avoid hints, and finish without a missed chance or turnover to collect all three. Replay a fixture to improve your best score.

## Academy

The Academy contains 110 exercises covering attack, defense, transitions, set pieces, and the Laws of the Game. There are 43 interactive board puzzles and 67 text exercises. Each match links to a related lesson.

Progress stays in your browser on this device. Add the game to your phone’s home screen for quick access. Once the first visit has finished loading and caching, all three modes work offline.

## Run locally

Start a static server from this directory with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The game uses plain HTML, CSS, and JavaScript, with no build step. The Film Room course in `course.js` combines the foundation clips in `build-up.js`, `without-ball.js` and `final-third.js` with `guardiola.js`, `mourinho.js` and `ferguson.js`. The Matchday scenarios live in `fixtures.js`, the match rules in `engine.js`, and the Academy collections live in `puzzles.js` and the four `pack-*.js` files. If you change the app or puzzle files, bump the cache version in `sw.js` so returning browsers get the update.

Run `node test-film.cjs` to validate the lineups, prediction targets and progression in all 108 scenarios. Run `node test-matchday.cjs` to check a winning line for each match and key failure cases.

The included Barlow Condensed, DM Sans, and IBM Plex Mono fonts come with their SIL Open Font License notices in [the fonts directory](fonts/).
