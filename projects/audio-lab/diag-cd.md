---
layout: post
title: "s16n DIAG Reference CD"
description: >-
  Custom 14-track Red Book reference CD for s16n Audio Lab Report mode. Track list, signal specs, and burning notes.
image: /assets/images/turntable-audio/howto-diag-results.png
permalink: /projects/audio-lab/guide/diag-cd/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [DAC and CD player]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · **s16n DIAG Reference CD**

The **s16n DIAG Reference CD** is a 14-track Red Book audio CD built for Audio Lab's [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) CD checkup. General-purpose test CDs run an hour or more and spend most of that time on third-octave spot tones, pink noise, and music tracks that Report doesn't grade. This disc trims the run down to **3 minutes 56 seconds** while feeding every headline tile Report measures.

*Download link (WAVs + CUE sheet) coming soon.*

## Track list

![Audio Lab Report CD with the s16n DIAG Reference CD selected](/assets/images/turntable-audio/howto-report-cd.png){: .center-image }

Total runtime: **3 min 56 s** (236 s). Each signal track opens with 2 s of digital silence, so Report can see where one track ends and the next begins, and uses 8 ms raised-cosine fades. Times below are the signal length after that silence.

| # | Signal | Level | Time | What Report reads |
|---|---|---|---|---|
| 1 | 1 kHz both | −14 dBFS | 10 s | Reference level, channel balance, phase, THD, speed |
| 2 | 1 kHz left only | −14 dBFS | 6 s | Crosstalk (R in L), channel ID |
| 3 | 1 kHz right only | −14 dBFS | 6 s | Crosstalk (L in R), channel ID |
| 4 | 1 kHz both | −40 dBFS | 8 s | Low-level linearity, noise-floor THD |
| 5 | 20 Hz both | −20 dBFS | 8 s | Bottom-edge frequency-response anchor |
| 6 | 100 Hz both | −14 dBFS | 8 s | Low-frequency THD, speed |
| 7 | 10 kHz both | −14 dBFS | 8 s | High-frequency THD, speed |
| 8 | HF channel matching (8–10 kHz band noise, both) | −20 dBFS RMS | 12 s | High-frequency L/R channel matching |
| 9 | Log sweep 20 Hz–21 kHz, left only | −20 dBFS | 45 s | Left frequency response, broadband crosstalk |
| 10 | Log sweep 20 Hz–21 kHz, right only | −20 dBFS | 45 s | Right frequency response, broadband crosstalk |
| 11 | 3150 Hz both | −14 dBFS | 30 s | Wow &amp; flutter (DIN, WRMS), speed / clock accuracy |
| 12 | IEC IMD 60 Hz + 4 kHz (4:1), both | −14 dBFS / −26 dBFS | 10 s | IEC intermodulation distortion |
| 13 | 1 kHz vertical (out-of-phase), both | −20 dBFS | 6 s | Phase error, mono cancellation |
| 14 | Digital silence | digital black | 8 s | Noise floor / rumble vs. track 1 |

## Format and burning notes

- Red Book PCM — 44.1 kHz, 16-bit stereo, generated directly at 44.1 kHz with TPDF dither on tracks 1–13 and pure all-zero digital silence on track 14.
- Separate L/R sweeps — Report tracks the louder channel on a sweep, so separate left and right sweeps give per-channel frequency response and broadband crosstalk in one pass.
- Burn DAO with 0-frame gaps — use the included `.cue` sheet in Disc-At-Once mode with no added pregaps so the track lengths match Report's built-in profile.
- Capture at 96 kHz — if your USB ADC supports 96 kHz, use it so the ADC's anti-alias filter doesn't roll off near 20 kHz on tracks 9 and 10.
