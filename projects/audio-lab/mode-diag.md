---
layout: post
title: "Audio Lab Guide: DIAG"
description: >-
  DIAG test-disc checkup mode in s16n Audio Lab: recording test LPs and CDs to FLAC, detecting bands, analyzing results, and exporting PDF reports.
image: /assets/images/turntable-audio/howto-diag-results.png
permalink: /projects/audio-lab/guide/diag/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · **DIAG** · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

DIAG is free (PDF export needs Pro). It turns a test LP or test CD into a repeatable checkup of your turntable or CD/DAC chain.

## Workflow

1. **Record** — pick **LP** or **CD**, choose the test disc, enter your gear tags, and play the side or disc. Audio Lab captures it to FLAC with a live 20 Hz–50 kHz log spectrum and a side-length spectrograph.
2. **Detect** — locate each band on the recording from the disc's track profile.
3. **Analyze** — measure every band and fill in the summary tiles and plain-English diagnosis. You can combine multiple sides or discs into one analysis.
4. **Report** — export a PDF report with gear tags, summary tiles, sweep plots, and per-band results (Pro).

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-diag-sweep.webm' | relative_url }}"></video>

![Audio Lab DIAG summary tiles and diagnosis combining Ortofon Test Record and The Ultimate Analogue Test LP](/assets/images/turntable-audio/howto-diag-results.png){: .center-image }

## Built-in test discs

- Test LPs — *The Ultimate Analogue Test LP*, *Ortofon Test Record*, and *Realistic 50-1001* (HiFi/Stereo Review Model 211).
- Test CDs — *Sound Check* (Alan Parsons and Stephen Court, Mobile Fidelity Sound Lab SPCD 15) and [s16n DIAG Reference CD]({{ '/projects/audio-lab/guide/diag-cd/' | relative_url }}).

## What DIAG measures

- Summary tiles — speed, wow &amp; flutter, THD, crosstalk, channel balance, tonearm and ultrasonic resonance, IMD (VTA), anti-skate, frequency response (graded to 20 kHz, ultrasonic reported separately), azimuth / HF channel matching, and rumble.
- Files — recordings, analyses, and PDF reports are saved under `Documents/AudioLab/LP/` and `Documents/AudioLab/CD/`.

## Used for

- [Turntable and phono stage]({{ '/projects/audio-lab/guide/turntable/' | relative_url }})
- [DAC and CD player]({{ '/projects/audio-lab/guide/dac/' | relative_url }})
