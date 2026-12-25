# A little Christmas surprise 🎄

A five-screen interactive Christmas gift: welcome and gift box, typed letter, music player, tree with surprises, and a finale.
Built with React, Vite, Framer Motion and plain CSS. No backend, keys or environment variables.

## Run it
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # open the address it prints
    npm run build     # production build in dist/
    npm run preview   # serve that build

## Deploy to Vercel
**Without Git (quickest):** in this folder run `npx vercel`, sign in, accept the defaults, then run `npx vercel --prod`.

**With GitHub:** push this folder to a repository, then in Vercel choose Add New > Project, import it and press Deploy.
Vercel detects Vite (`vercel.json` also states it). If `package.json` is not at the top of your repository, set Root Directory to the folder that holds it.

Open the production link in a private window before you send it, to check they can see it without signing in.

## Personalise it
Edit `src/content.js`:
- `signature`: your name under the letter (empty by default)
- `letter`, `secret`: the messages
- `ornaments`: the wish behind each bauble
- `songs`: the playlist and the note for song three

The welcome and finale lines are in `src/screens/Welcome.jsx` and `Finale.jsx`.

## Music
The player has three slots with previous and next buttons. Add your files to `src/assets/audio/` as
`song-1.mp3`, `song-2.mp3` and `song-3.mp3` (lowercase names; `.m4a`, `.ogg` and `.wav` also work).
Set each `title` and `artist` in `src/content.js`. Use music you are allowed to publish.

The note for the third song is the `note` field in the same file. Leave it empty to hide it.

Until a slot has a file, it plays the bundled music box *Silent Night* (public domain, made by `scripts/make_music.py`).
Keep `silent-night.mp3` in the folder. Restart `npm run dev` if a newly added song doesn't show, and redeploy to update the live site.

Music never autoplays. After you press play, it moves through the songs and stops after the third.

## Structure
    src/
      App.jsx           screen flow and transitions
      content.js        your text
      screens/          Welcome, Letter, Music, Surprises, Finale
      components/       snow, lights, sparkles, gift, tree, typewriter, confetti, audio
      styles/index.css  colours, layout, animations
      assets/audio/

Reduced-motion settings are respected: snow and decorations hold still and the letter appears at once.
Fonts (Fraunces and Caveat) are bundled with the build. Emoji look slightly different on each device.
