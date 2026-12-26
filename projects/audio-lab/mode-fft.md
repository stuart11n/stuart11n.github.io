---
layout: post
title: "Audio Lab Guide: FFT"
description: >-
  FFT spectrum analyzer mode in s16n Audio Lab: magnitude scales, Pink EQ, log/linear frequency, averaging, color grade, peak labels, and zoom.
image: /assets/images/turntable-audio/howto-controls-fft.png
permalink: /projects/audio-lab/guide/fft/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · **FFT** · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [TEST]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

FFT shows the live frequency spectrum of channels A and B, up to half the open sample rate.

![Audio Lab FFT with Magnitude dB, Log X, Average Off, Max freq and dB range](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

## Controls

- Magnitude — **Linear**, **dB**, or **Pink EQ** (+3 dB/oct so pink noise reads flat).
- X axis — **Log** (20 Hz–max) or **Linear** (0–max).
- Knobs — **Max freq** (down to 100 Hz for rumble/hum work) and **dB range** (40–120 dB) or linear scale.
- FFT size — **2k, 8k** (free), **16k, 32k, 64k, 128k, 256k, 512k, 1M** (Pro). Shared with Spectrograph.
- Average — Off, Low, High.
- Interpolation — Off, Sin(x)/x, Oversample.
- Color grade — DPX-style density fill (hides the live stroke; separate from Persist).
- Peak labels — **Off, A, B**. Each label shows the peak frequency and its dB level.
- Zoom and cursors — scroll to zoom, drag a box to zoom (when cursors are off), double-click or **Reset** for full span. Draggable frequency cursors read out in **Measure**.

## Used for

- [Turntable rumble and 60 Hz hum]({{ '/projects/audio-lab/guide/turntable/#check-rumble-and-hum' | relative_url }}) — 100 Hz linear span at 32k/64k
- [Turntable anti-skate]({{ '/projects/audio-lab/guide/turntable/#set-turntable-anti-skate' | relative_url }}) — spotting asymmetric harmonics on A vs. B
- [Cassette azimuth confirmation]({{ '/projects/audio-lab/guide/cassette/#align-tape-head-azimuth' | relative_url }}) and [Amplifier noise floor]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
