# Touchline

[Play Touchline](https://jvosteen.github.io/touchline/)

Touchline trains you to read a match from the touchline. Watch how a team creates a free player, sets a pressing trap, or protects itself against a counterattack. Make a prediction on the pitch and test it against a different coaching decision.

## Film Room

Start with 12 short 11v11 clips and 24 predictions. Follow the off-ball movement and tap the space you expect the play to reach when the clip freezes. Replay the sequence at half speed, inspect the movement trails, and compare the two plans from the same starting position.

Each clip is an original animated illustration. The accompanying analysis links to a real example from UEFA or the FIFA Training Centre. A score measures how close your prediction was to the scripted play. There may be several sensible options on a real pitch.

Use **Clips** to try a blind read with the pitch mirrored and the opening cue hidden. During a real match, open **Match notes** and record repeated triggers, player movements, and adjustments. Your notes stay in your browser.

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

Open [localhost:8000](http://localhost:8000). The game uses plain HTML, CSS, and JavaScript, with no build step. Film Room sequences live in `build-up.js`, `without-ball.js`, and `final-third.js`. The Matchday scenarios live in `fixtures.js`, the match rules in `engine.js`, and the Academy collections live in `puzzles.js` and the four `pack-*.js` files. If you change the app or puzzle files, bump the cache version in `sw.js` so returning browsers get the update.

Run `node test-matchday.cjs` to check a winning line for each match and key failure cases.

The included Barlow Condensed, DM Sans, and IBM Plex Mono fonts come with their SIL Open Font License notices in [the fonts directory](fonts/).
