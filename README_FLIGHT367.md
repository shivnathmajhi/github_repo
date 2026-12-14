# Flight 367 (Vesna Vulovic) - Ricks-clips project

Voice: public/viraj/voice.wav (leveled by gain only, 75.076 s, untouched timing). Story: src/videos/03_devotional/. New kit: src/engine/kits/flight/.
Quality gates: PASS (0 hard failures). Sound effects are already mixed: out/audio_mix.wav (26 cues at 30 % of the voice level).

## Render (about 10 s/frame on 1 CPU; use more cores to go much faster)
    npm install
    export VIDEO=03_devotional
    npx remotion render src/index.ts Video out/flight367_silent.mp4 --concurrency=4 --gl=angle
    ffmpeg -i out/flight367_silent.mp4 -i out/audio_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/flight367.mp4

If Remotion cannot download its browser, pass --browser-executable=<path to chrome / chromium headless shell>.
Re-run the gates after any change:  npx tsx --tsconfig src/videos/03_devotional/tsconfig.json src/engine/check/gates.ts

## Captions to double-check by ear (Whisper was unsure; edit source/phrases.tsv, then re-run align_phrases.py + timeline.py)
- second "33000" (31.76-33.14 s) - may be "33,330"
- "plane hawa mein" (34.84-35.73 s)
- "Vesna ko bacha liya" (56.9-58.36 s)
- "aaj bhi unke naam bina parachute ke sabse" (63.27-66.10 s)
