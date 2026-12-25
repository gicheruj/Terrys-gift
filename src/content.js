

export const signature = '' // e.g. 'From Sam'. Leave empty for no signature.

// THE PLAYLIST
// Put your files in src/assets/audio/ named song-1.mp3, song-2.mp3, song-3.mp3
// (.m4a, .ogg and .wav work too). Then change the titles and artists below.
// A slot with no file yet plays the bundled Silent Night.
const files = import.meta.glob('./assets/audio/song-*.{mp3,m4a,ogg,wav}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const slot = (n, details) => {
  const url = Object.entries(files).find(([path]) => path.includes(`/song-${n}.`))?.[1]
  return url
    ? { ...details, url }
    : { ...details, url: songUrl, title: 'Silent Night', artist: 'Music box version · Franz Gruber, 1818' }
}

export const songs = [
  slot(1, { title: 'Jingle Bells', artist: 'By Santa😂😂' }),
  slot(2, { title: 'Its beginning to look a lot like Christmas', artist: 'By Michael Buble' }),
  slot(3, {
    title: 'Orekelewa',
    artist: 'By Abefe',
    note: `Hii si ya Christmas, ni venye its currently my favourite...😅`,
  }),
]

export const letter = [
  'Merry Christmas! 🎄❤️',
  'Well, since I have your attention... 😂',
  'I just wanted to wish you a really lovely Christmas. I hope today brings you plenty of laughter, good food, beautiful moments and all the little things that make you happy.',
  'You\'re genuinely a lovely person to have crossed paths with, and honestly, I wouldn\'t mind a little more of this getting-to-know-you adventure. 😊',
  'Anyway, let me not overdo it now. 😂',
  'Have yourself a beautiful Christmas! ❤️',
]

export const secret =
  'Just in case nobody has told you today, you\'re appreciated. Keep being you. ✨'

// The six baubles on the tree
export const ornaments = [
  { x: 150, y: 96, color: '#c9434a', wish: 'A wish for snacks that never run out 🍪' },
  { x: 119, y: 157, color: '#e2c27a', wish: 'A wish for a gloriously long nap 😴' },
  { x: 184, y: 172, color: '#f3e9d2', wish: 'A wish for the kind of laugh that hurts your cheeks 😂' },
  { x: 100, y: 236, color: '#7fb4c9', wish: 'A wish for cosy socks and warm drinks ☕' },
  { x: 160, y: 251, color: '#c9434a', wish: 'A wish for good news in the new year 🌟' },
  { x: 213, y: 262, color: '#e2c27a', wish: 'A wish for plans that actually work out 🎯' },
]
