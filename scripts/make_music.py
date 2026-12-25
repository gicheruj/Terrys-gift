"""Renders the bundled music: 'Silent Night' (F. X. Gruber, 1818, public domain)
as an original music-box arrangement. Needs numpy and ffmpeg.
Run from the project root: python3 scripts/make_music.py"""
import subprocess, wave, tempfile, os
import numpy as np

SR, BEAT = 44100, 0.62
N = dict(C2=36,F2=41,G2=43,C3=48,D3=50,E3=52,F3=53,G3=55,A3=57,B3=59,C4=60,
         D4=62,E4=64,F4=65,G4=67,A4=69,B4=71,C5=72,D5=74,E5=76,F5=77,G5=79)

# (note, beats); every group of three beats is one bar
MELODY = """G4 1.5 A4 .5 G4 1 E4 3  G4 1.5 A4 .5 G4 1 E4 3
D5 2 D5 1 B4 3  C5 2 C5 1 G4 3
A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3
A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3
D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3
C5 1.5 G4 .5 E4 1 G4 1.5 F4 .5 D4 1 C4 6""".split()
CHORDS = "C C C C G G C C F F C C F F C C G G C C C G C C".split()
VOICES = dict(C=("C3","E3","G3"), F=("F3","A3","C4"), G=("G3","B3","D4"))
BASS = dict(C="C2", F="F2", G="G2")

intro = 6 * BEAT
total = intro + 72 * BEAT + 4
out = np.zeros(int(total * SR))

def tone(name, start, gain, decay, partials):
    f = 440 * 2 ** ((N[name] - 69) / 12)
    t = np.arange(int(min(decay * 4, total - start) * SR)) / SR
    y = sum(a * np.sin(2*np.pi*f*m*t) * np.exp(-t * (1 + 0.8*(m-1)) / decay) for m, a in partials)
    y *= np.minimum(1, t / 0.006) * np.minimum(1, (t[-1] - t) / 0.05)
    i = int(start * SR)
    out[i:i+len(y)] += gain * y

BELL = [(1,1),(2,.35),(3.01,.12),(4.2,.05)]
SOFT = [(1,1),(2,.15)]

def accompany(chord, start):
    tone(BASS[chord], start, .16, 1.6, SOFT)
    for k, n in enumerate(VOICES[chord]):
        tone(n, start + k*BEAT, .10, 1.1, SOFT)

accompany("C", 0); accompany("C", 3*BEAT)
for i, c in enumerate(CHORDS):
    accompany(c, intro + i*3*BEAT)
at = intro
for name, beats in zip(MELODY[::2], MELODY[1::2]):
    tone(name, at, .34, 1.3, BELL)
    at += float(beats) * BEAT
assert abs(at - intro - 72*BEAT) < 1e-6, (at - intro) / BEAT

# gentle room echo
for delay, g in ((.11,.22),(.23,.14),(.37,.08)):
    d = int(delay*SR); out[d:] += g * out[:-d].copy()
fade = int(2.5*SR); out[-fade:] *= np.linspace(1, 0, fade)
out *= 0.85 / np.abs(out).max()

with tempfile.TemporaryDirectory() as tmp:
    wav = os.path.join(tmp, "a.wav")
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((out * 32767).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",wav,"-b:a","96k",
                    "src/assets/audio/silent-night.mp3"], check=True)
print(f"{total:.1f}s written")
