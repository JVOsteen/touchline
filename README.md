# Touchline

[Play Touchline](https://touchline-tactics-puzzles.osteenjv.chatgpt.site)

Touchline is an untimed soccer tactics and rules puzzle game. Read a match situation, pick a move or a referee's decision, and unlock a short lesson explaining the clues and what to watch for in a real match.

The lineup contains 110 puzzles, from switching play and defending corners to pressing, counterattacks, and the Laws of the Game. Filter by topic or difficulty to find a puzzle. Progress is saved in your browser, and the game works offline after its first visit.

## Run locally

Start a static server from this directory with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The game uses plain HTML, CSS, and JavaScript, with no build step. The puzzle collections live in `puzzles.js` and the four `pack-*.js` files. If you change the app or puzzle files, bump the cache version in `sw.js` so returning browsers get the update.

The included Barlow Condensed, DM Sans, and IBM Plex Mono fonts come with their SIL Open Font License notices in [the fonts directory](fonts/).
