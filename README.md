# Mike's Fanclub

Live website for the **Mike's Fanclub** Discord server, built for fans of Mike the mouse and the Ratbellion.

Live site: https://mikefanonly.github.io/mikes-fanclub/
Discord invite: https://discord.gg/zrxMbvxw4N

## What's On Here

- **Live Cheese Leaderboard:** Pulls server XP, levels, and role milestones straight from Supabase so it stays synced with our Richard Rat bot.
- **Rank Card Studio:** Log in with Discord to tweak your `/rank` card layout, colors, foil sweep, runner rat, or custom background image (with extra unlocks for Golden Cheddar boosters).
- **Rat Duel & XP Calculator:** Compare two members side by side or check how much XP you need for your next role.
- **Cheesian Angel Sanctuary (`angel.js` / `angel.css`):** Toggle the wing button in the top bar to check Mike's live HP, mood, seasonal/festival weather, interactive 3D Mike canvas, and the Angel Helpers board.
- **Hidden Mini-Game:** Feed Mike enough cheese on the homepage and see what happens.

## How It's Built

- Plain HTML, CSS, and Vanilla JS hosted on GitHub Pages (no heavy frontend framework).
- Live leaderboard, rank card settings, and game stats stored in Supabase.
- Discord OAuth login and animated GIF card rendering handled through a separate Vercel backend so bot tokens and secrets never touch this repo.

## Credits & Resources

- **Mike (OC):** Created by `@Pixelmouse`.
- **Site & Custom Server Bots:** Built by `@thenomaxolotl`.
- **Background Music:** All tracks in the site radio are by **TheFatRat** (*Elegy*, *Epic*, *Kawaii Side Of Life*, *P.S.*, *Prelude*, *Prelude VIP*, *Genius* with Shiah Maisel, and *Envelope*). Check out TheFatRat's music at https://www.thefatrat.com/ and https://www.youtube.com/@TheFatRat. We do not claim ownership of any track.
- **Emojis & Sprites:** The rat and cheese emojis used across the leaderboard and tabs were collected from public Discord emoji websites and belong to their respective creators.

## License & Disclaimer

The code I wrote for this website is under the [MIT License](./LICENSE). That license only applies to the code here, not to third-party music, emojis, or character art.

Not affiliated with or endorsed by Discord Inc.
