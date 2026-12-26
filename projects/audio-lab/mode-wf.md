---
layout: post
title: "Audio Lab Guide: Wow & Flutter"
description: >-
  Wow and flutter meter in s16n Audio Lab: DIN, JIS, NAB, CCIR, AES 2σ, carriers, and 33⅓ / 45 RPM eccentricity notch.
image: /assets/images/turntable-audio/howto-wf-turntable.png
permalink: /projects/audio-lab/guide/wf/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · **W&amp;F** · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

W&amp;F needs Pro. It demodulates a steady test tone on **channel A** and plots the wobble alongside weighted W&amp;F, wow, flutter, peak hold, carrier lock, and speed error.

![Audio Lab W&F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

## Controls

- Standard — **DIN, JIS, NAB, CCIR, AES 2σ, Unweighted**.
- Carrier — **Auto, 3150, 3000, 1000 Hz**.
- Eccentricity — **Off, 33⅓, 45 RPM** (notches out once-per-revolution off-center record hole wander; keep **Off** for tape).
- Range % FS — **Auto, 0.1%, 0.3%, 1%, 3%**.
- Coupling and Notch — disabled in W&amp;F.

## Used for

- [Check turntable wow and flutter]({{ '/projects/audio-lab/guide/turntable/#check-turntable-wow-and-flutter' | relative_url }})
- [Check tape wow and flutter]({{ '/projects/audio-lab/guide/cassette/#check-tape-wow-and-flutter' | relative_url }})
