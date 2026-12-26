---
layout: post
title: "Audio Lab Guide: Spectrograph"
description: >-
  Spectrograph waterfall mode in s16n Audio Lab: frequency scales, channel modes, Sharp reassignment, and the 45-second scrub strip.
image: /assets/images/turntable-audio/howto-controls-sg.png
permalink: /projects/audio-lab/guide/spectrograph/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · **Spectrograph** · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

Spectrograph needs Pro. It plots a scrolling waterfall (time across, frequency up) at ~25 columns/s (~4.5 s main window), independent of window width and sample rate.

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the 10× scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

## Controls

- Y axis — **Lin, Log, Mel, Bark**.
- Channel — **Mix, A, B, A−B**.
- Sharp — frequency reassignment for thinner, cleaner ridges.
- Knobs — **Max freq** and **dB range** (40–120 dB). FFT size is shared with **FFT**.
- Scrub strip — 10× overview (~45 s history) under the main window. Dragging pauses live scroll; click **Resume** or press **P** to return to live.
- Cursors — draggable frequency cursors read out in **Measure**.
