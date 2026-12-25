import Button from '../components/Button.jsx'
import { songs } from '../content.js'

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function Art() {
  return (
    <svg className="art" viewBox="0 0 200 200" role="img" aria-label="A snowy night with a little lit cabin">
      <rect width="200" height="200" fill="#12344a" />
      <circle cx="148" cy="48" r="24" fill="#f6e7b8" />
      <circle cx="139" cy="42" r="22" fill="#12344a" />
      {[[22,30],[60,52],[90,22],[38,82],[118,74],[180,96],[76,96]].map(([x, y], i) => (
        <circle key={i} className="bulb" cx={x} cy={y} r="1.8" fill="#fff6d8" style={{ animationDelay: `${-i * 0.5}s` }} />
      ))}
      <path d="M0 140Q50 112 110 138T200 128V200H0Z" fill="#cfdde0" />
      <path d="M22 148 38 96 54 148ZM160 144 174 100 188 144Z" fill="#1d5c40" />
      <rect x="84" y="126" width="48" height="36" fill="#a8343a" />
      <path d="M76 130 108 100 140 130Z" fill="#f6eedc" />
      <rect x="92" y="138" width="13" height="13" fill="#ffd98a" />
      <rect x="114" y="140" width="11" height="22" fill="#4a2a1a" />
      <path d="M0 170Q60 150 120 170T200 164V200H0Z" fill="#f4f7f2" />
    </svg>
  )
}

export default function Music({ next, audio }) {
  const { index, playing, time, duration, error, toggle, seek, skip } = audio
  const song = songs[index]
  // While you're editing (npm run dev), an empty note shows a reminder. The live site hides it.
  const note = 'note' in song && (song.note.trim() || (import.meta.env.DEV && 'Your note will appear here. Add it in src/content.js.'))
  return (
    <section className="stack">
      <h1 className="title">A few songs for you</h1>
      <div className={`player ${playing ? 'is-playing' : ''}`}>
        <Art />
        <div className="eq" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ animationDuration: `${0.7 + ((i * 7) % 9) / 10}s`, animationDelay: `${-((i * 5) % 11) / 10}s` }} />
          ))}
        </div>
        <p className="count">Song {index + 1} of {songs.length}</p>
        <h2>{song.title}</h2>
        <p className="artist">{song.artist}</p>
        <input type="range" min="0" max={duration || 1} step="0.1" value={time}
          onChange={(e) => seek(Number(e.target.value))} aria-label="Song progress"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          style={{ '--p': `${duration ? (time / duration) * 100 : 0}%` }} />
        <div className="times"><span>{clock(time)}</span><span>{clock(duration)}</span></div>
        <div className="controls">
          <button type="button" className="skip" onClick={() => skip(-1)} aria-label="Previous song">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h3v12H6zM19 6v12l-9-6z" /></svg>
          </button>
          <button type="button" className="play" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l11 7-11 7z'} />
            </svg>
          </button>
          <button type="button" className="skip" onClick={() => skip(1)} aria-label="Next song">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6h3v12h-3zM5 6l9 6-9 6z" /></svg>
          </button>
        </div>
        <p className="hint" role="status">
          {error ? 'The song could not play. Check your connection and press play again.' : playing ? 'Press pause any time.' : 'Press play when you’re ready. Turn your sound up.'}
        </p>
      </div>
      {note && <p className="song-note" aria-live="polite">{note}</p>}
      <Button onClick={next}>And finally... ✨</Button>
    </section>
  )
}
