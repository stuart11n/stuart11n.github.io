---
layout: post
title: "Audio Lab Guide: Report"
description: >-
  Report mode in s16n Audio Lab: recording test LPs and CDs to FLAC, detecting bands, analyzing results, and a Lab run that writes a PDF of the analyzer tests.
image: /assets/images/turntable-audio/howto-diag-results.png
permalink: /projects/audio-lab/guide/diag/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · **Report** · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

Open **Report**. Pick **LP**, **CD**, or **Lab**. LP and CD checkup are free. PDF export and Lab need Pro, same as the generator.

## LP and CD

1. **Record** — pick **LP** or **CD**, choose the test disc, enter your gear tags and any notes, and play the side or disc. Audio Lab captures it to FLAC with a live 20 Hz–50 kHz log spectrum and a side-length spectrograph.
2. **Detect** — locate each band on the recording from the disc's track profile.
3. **Analyze** — measure every band and fill in the summary tiles and plain-English diagnosis. You can combine multiple sides or discs into one analysis.
4. **PDF** — the PDF chip on a History analysis writes the report (Pro). Audio Lab opens the file when it is ready.

## Lab

Pick **Lab** next to **LP** and **CD**. Enter the DUT and any notes. **Start** plays the generator through multitone, THD and THD+N, SMPTE and CCIF IMD, crosstalk both ways, dynamic range, and a 20 Hz–20 kHz sweep. The input is measured after each stimulus, then a PDF is written under `Documents/AudioLab/AWG/reports`. **PDF** opens the latest report in that folder. **Stop** ends a run early.

**RIAA** is off until you turn it on. With it on, the run also steps RIAA and RIAA+IEC. Wow and flutter stays on its own mode, because that reading needs a carrier from the deck or the record.

Level, weighting, and the multitone clock come from the current Analyzer settings.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-diag-sweep.webm' | relative_url }}"></video>

![Audio Lab Report summary tiles and diagnosis combining Ortofon Test Record and The Ultimate Analogue Test LP](/assets/images/turntable-audio/howto-diag-results.png){: .center-image }

## Built-in test discs

- Test LPs — *The Ultimate Analogue Test LP*, *Ortofon Test Record*, and *Realistic 50-1001* (HiFi/Stereo Review Model 211).
- Test CDs — *Sound Check* (Alan Parsons and Stephen Court, Mobile Fidelity Sound Lab SPCD 15) and [s16n DIAG Reference CD]({{ '/projects/audio-lab/guide/diag-cd/' | relative_url }}).

## What an LP or CD checkup measures

- LP tiles — speed, wow &amp; flutter, THD, crosstalk, channel balance, tonearm and ultrasonic resonance, IMD (VTA), anti-skate, frequency response (graded to 20 kHz, ultrasonic reported separately), azimuth / HF channel matching, and rumble.
- CD tiles — clock accuracy (shown as Speed), THD, IMD, crosstalk, channel balance, frequency response, and noise floor on a digital-silence track.
- Files — recordings, analyses, and PDF reports are saved under `Documents/AudioLab/LP/` and `Documents/AudioLab/CD/`. Lab reports go under `Documents/AudioLab/AWG/reports`.

## Used for

- [Turntable and phono stage]({{ '/projects/audio-lab/guide/turntable/' | relative_url }})
- [DAC and CD player]({{ '/projects/audio-lab/guide/dac/' | relative_url }})
