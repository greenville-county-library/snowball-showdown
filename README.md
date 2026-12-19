# Snowball Showdown

A pixel-art holiday snowball game from the GCLS IT Unit. It runs in the browser with no build step and no dependencies.

## Play

Open `index.html` in a browser, or serve the folder with any static file server:

```sh
npx serve .
# or
python -m http.server
```

It works with GitHub Pages too: turn on Pages for the `main` branch, root folder.

## Controls

| Action | Input |
| --- | --- |
| Aim / throw | Mouse or touch |
| Start / confirm | Space or Enter |
| Pause | P or Esc |
| Mute | M |
| Open the Christmas card (home screen) | C, or hit the envelope link |
| Close the card | Esc, the X button, or click outside it |

Your best score is kept in the browser's `localStorage`.

## Files

- `index.html`: page shell and canvas
- `style.css`: page and Christmas card styles
- `game.js`: all game code
- `sprites/`: the 23×28 team sprites, plus Santa, the bug and the snow blower (PNG)
- `sprites/props/`: the clickable props: snowman, hat, laptop (and cracked), tree, presents, wreath (PNG)
- `fonts/`: Press Start 2P (WOFF2), used for headings
- `images/christmas-card.webp`: the Christmas card shown from the home screen
- `images/christmas-card.png`: the same card, offered by the card's download button
- `images/gcls-logo.svg`: the Greenville County Library System logo on the home screen, with each letter and icon piece as its own shape so a snowball can knock them down

## Credits

Headings use the [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) font by CodeMan38, under the SIL Open Font License 1.1.
