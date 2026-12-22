# Ronda 32 hub

One static page with every Ronda 32 game. It is meant to be the Main Mini App of `@ronda32games_bot` and the studio home page.

- Inside Telegram a card opens the game's Mini App; in a browser it opens the web version.
- Channel tags travel to the game: `t.me/ronda32games_bot?startapp=tgapp` or `/?from=reddit` reach it as `hub-tgapp` / `hub-reddit`. Use letters, digits and `-`, up to 20 characters.
- To add a game: add a card to `site/index.html`, a 640×360 image to `site/img/`, and update the list in `test/hub.test.js`.
- `tools/sum32-card.html` is the source of `site/img/sum32.jpg`.

Test with `npm test`. There is no build step: `site/` is published as is.
