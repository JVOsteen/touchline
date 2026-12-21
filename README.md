<h1 align="center">
  <img src="touchline-180.png" width="68" alt=""><br>
  Touchline
</h1>

<p align="center">
  <strong>Read the game before the pass is played.</strong><br>
  A soccer tactics game about the runs, decisions and adjustments that create space.
</p>

<p align="center">
  <strong><a href="https://jvosteen.github.io/touchline/">Play Touchline</a></strong> &nbsp; · &nbsp;
  <a href="https://jvosteen.github.io/touchline/#foundations-1">Start Foundations</a> &nbsp; · &nbsp;
  <a href="https://jvosteen.github.io/touchline/#library">Browse Film Room</a> &nbsp; · &nbsp;
  <a href="https://jvosteen.github.io/touchline/academy.html">Open Academy</a>
</p>

[![Film Room paused on a Guardiola exercise. Yellow 11 holds the touchline, red 2 faces a decision and a blue prediction pin sits just inside yellow 8.](docs/screenshots/film-room.webp)](https://jvosteen.github.io/touchline/#guardiola-1)

**Can a winger create a chance without touching the ball?** Watch yellow #11 at the top of the pitch. If red #2 follows the winger, where can yellow play next? What changes if the defender stays inside?

[Try this position in Film Room](https://jvosteen.github.io/touchline/#guardiola-1)

## How to play

In Film Room, you predict a move, see one team adjust and predict again. That’s **224 scenarios and 448 predictions** across the full course.

1. **Watch the move.** Follow one player away from the ball as the 11v11 sequence unfolds. Use **Track** to follow up to three players. Choose **Lens** and **Five lanes** to shade the spaces just inside the wings.
2. **Pin your prediction.** When play freezes, read the question and tap or click the spot on the pitch. Choose **Play out my prediction** to see the move unfold.
3. **Check your read.** Select **Freeze play** to compare your blue pin with the green outcome. Read the explanation to see which movement opened or closed the space.
4. **Test the adjustment.** One team changes its plan. Make a second prediction, then choose **Compare both plans** to see what that change gained and what it gave up.

Your score measures how close your pin came to the outcome shown. A different pass can still be a good tactical choice.

<details>
<summary><strong>Reveal both outcomes from the Guardiola example</strong></summary>

| Original plan | Adjusted plan |
| :--- | :--- |
| ![The first pass finds yellow 8 inside the fullback.](docs/screenshots/original-plan.webp) | ![The adjusted pass reaches yellow 11 on the wing.](docs/screenshots/adjusted-plan.webp) |
| Red #2 stays wide with #11. Yellow #8 receives just inside the defender. | Red #2 steps inside to close down #8. Now #11 can receive wide and face upfield. |

In both moves the winger holds the same position. The fullback’s choice changes the pass. Look for that defender first the next time you see a winger waiting on the touchline.

</details>

## What you’ll learn

### Foundations

Start with **32 scenarios** in four chapters. Each link opens the first of eight exercises.

| Chapter | What to watch in a match |
| --- | --- |
| [Read space](https://jvosteen.github.io/touchline/#foundations-1) | Which run draws a defender away from a teammate? |
| [Beat pressure](https://jvosteen.github.io/touchline/#foundations-9) | Who can receive beyond the first line of pressure and turn forward? |
| [Defend together](https://jvosteen.github.io/touchline/#foundations-17) | When one defender steps out, who covers the gap? |
| [Read turnovers](https://jvosteen.github.io/touchline/#foundations-25) | At the instant possession changes, who can break forward and who can delay the counter? |

### Six coaching paths

Each coach has **32 scenarios** across four levels. You’ll learn to spot one cue, connect several runs, anticipate a response and manage risk as the clock runs down. Choose **Full course** to compare coaches at each level.

| Coach | Tactical focus | A question to take into your next match |
| --- | --- | --- |
| [Pep Guardiola](https://jvosteen.github.io/touchline/#guardiola) | Positional play | When a forward jumps to press, who becomes free behind them? |
| [José Mourinho](https://jvosteen.github.io/touchline/#mourinho) | Defensive shape and counters | Before the ball is won, which forward is already available for the first pass out? |
| [Sir Alex Ferguson](https://jvosteen.github.io/touchline/#ferguson) | Width and changes of pace | As the passer looks up, who starts a run on the far side? |
| [Jürgen Klopp](https://jvosteen.github.io/touchline/#klopp) | Coordinated pressing | When one player attacks a loose touch, which teammates cut off the escape passes? |
| [Carlo Ancelotti](https://jvosteen.github.io/touchline/#ancelotti) | Rotations and balance | When a midfielder drifts wide, who takes over in the center? |
| [Diego Simeone](https://jvosteen.github.io/touchline/#simeone) | Compact defending | As the nearest players close down the wing, how far does the opposite winger tuck in? |

The clips are original tactical illustrations. Each debrief links to a match analysis, coaching interview or other source so you can explore the idea in context.

### Try it during a live match

Pick one team and watch its next three goal kicks. Count how many opponents press the first pass. Before the keeper plays, name the teammate you expect to be free. If the press changes on the next restart, does the same pass still work?

Use **Match notes** to record what repeated and how the opponent responded. Back in the [Library](https://jvosteen.github.io/touchline/#library), choose **Review misses** to revisit difficult reads or **Blind read** to try a mirrored clip without the opening hints.

## Academy

[Play around the press](https://jvosteen.github.io/touchline/academy.html#switch-play) puts you in possession as yellow #4. The opposition has crowded one side. Which teammate has time to receive and look forward?

[![Academy tactics board with a proposed pass from yellow 4 to 5, a Check move button and a searchable puzzle list.](docs/screenshots/academy.webp)](https://jvosteen.github.io/touchline/academy.html#switch-play)

Choose a ringed teammate and select **Check move**. If the pass is risky, the feedback explains why and you can try again. Solve the puzzle to read the lesson.

The [Academy](https://jvosteen.github.io/touchline/academy.html) has **110 exercises** (43 board puzzles and 67 text challenges) covering attack, defense, transitions, set pieces and the Laws of the Game. Filter by topic or difficulty to practice one skill at a time.

## Play on your phone

Open [Touchline](https://jvosteen.github.io/touchline/) in your browser and add it to your home screen. Once the first visit finishes downloading the game, Film Room and Academy work offline. Progress and notes stay in that browser on that device. No account is required.

## Run locally

Touchline uses plain HTML, CSS and JavaScript. From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). No build step is required.

<details>
<summary><strong>Course files and testing</strong></summary>

[course.js](course.js) keeps saved clip IDs independent of lesson order. Foundations combines [build-up.js](build-up.js), [without-ball.js](without-ball.js), [final-third.js](final-third.js) and [foundations.js](foundations.js). Each coach has a separate file, such as [klopp.js](klopp.js).

Run the course checks with Node.js to validate all 224 sequences, prediction targets, four Foundations chapters and six coaching paths.

```sh
node test-film.cjs
```

When changing cached game files, increment the cache version in [sw.js](sw.js) so returning players receive the update.

</details>
