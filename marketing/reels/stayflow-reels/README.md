# Stayflow Instagram reels

## Reel 01 — From scattered records to one clear system

- Format: 1080 × 1920, 30 fps, 30 seconds
- Audience: PG, hostel, co-living and apartment owners
- Hook: “Still managing your PG with Excel, notebooks & WhatsApp?”
- CTA: Book a free 15-minute demo

Render with:

    npm run render:reel01

Create the cover image with:

    npm run still:reel01

The exported reels include the low-volume track **Close Up** by Michael Ramir C.
under the Mixkit Stock Music Free License. See `MUSIC-LICENSE.md` for the source
and license record.

## Animated template 01 — One clear flow

This second 30-second format is built entirely as motion graphics. Floating
record cards merge into the Stayflow dashboard, followed by animated audience,
workflow and outcome scenes.

Render with:

    npm run render:animated01

Create its cover with:

    npm run still:animated01

## Reel 02 — Who Stayflow is for

The second campaign topic introduces Stayflow to PG owners, hostel operators,
co-living teams and apartment managers.

    npm run render:reel02
    npm run still:reel02

All scene changes use overlapping 12-frame crossfades. This avoids transparent
or abrupt dark-to-light boundary frames that can look like flicker on phones.

## Building 01 — Which beds are free?

A 32 to 34-second 3D reel with an English voice-over. The camera pulls back from one
bed to the whole building, and beds slide out to show what is free and what is due.

    npm run render:building01
    npm run still:building01

- 3D scene, camera and text: `src/building/`
- Voice, music and sound effects: `public/building-01/soundtrack.wav`
- Word timings that drive the text: `src/building/timing.json`
- Voice: Qwen3-TTS 1.7B VoiceDesign (Apache 2.0), run on this PC from
  `%LOCALAPPDATA%\stayflow-voice` (`try.py` holds the voice descriptions).
  Takes used: `woman-warm-2` and `man-calm-1`. Music: see `MUSIC-LICENSE.md`.
- To switch voice, copy `soundtrack-female.wav` or `soundtrack-male.wav` over
  `soundtrack.wav`, and the matching `timing-*.json` over `timing.json`. The
  animation follows the timing file by itself.
- Finished reels go in `../ready-to-upload/`, one folder for each reel.
