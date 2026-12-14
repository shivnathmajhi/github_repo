# London Beer Flood (1814) - 26 s English short - Ricks-clips project
Voice: public/daniel/voice.wav (leveled by gain only, 26.08 s, timing untouched). Story: src/videos/04_beerflood/. New kit: src/engine/kits/london/.
Quality gates: PASS (0 hard failures). Sound effects already mixed: out/audio_mix_b4.wav (12 cues at 30 % of the voice level).

## Render (about 15 s/frame on 1 CPU; use more cores to go much faster)
    npm install
    export VIDEO=04_beerflood        (Windows cmd: set VIDEO=04_beerflood)
    npx remotion render src/index.ts Video out/beerflood_silent.mp4 --timeout=300000 --concurrency=2
    ffmpeg -i out/beerflood_silent.mp4 -i out/audio_mix_b4.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/beerflood.mp4
