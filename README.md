# silentMaestro site

A one-page site with links, decklists and videos. No build step.

- **Change anything:** edit `content.js`. It holds the links, decks, videos and text.
- **Add a deck:** copy the first block inside `decks: [` and paste it above. The newest deck goes first.
- **New set, ban or big event:** add it to `sets`, then use its `id` as the `stage` on your decks and videos.
- **Write a deck post:** fill in `post` inside the deck. Each entry is a heading and its paragraphs.
- **Add an event:** copy a block inside `events: [`.
- **Add a card picture:** put it in `images/` named after the card, such as `elder-dragon.webp`.

## Hosting
The site is served by GitHub Pages from the `main` branch. Edit a file, commit, and it updates in a minute or two.
