---
layout: post
title: "Audio Lab Guide: X-Y Scope"
description: >-
  X-Y Lissajous mode and Phase Aid in s16n Audio Lab for azimuth alignment and inter-channel phase checks.
image: /assets/images/turntable-audio/howto-controls-xy.png
permalink: /projects/audio-lab/guide/xy/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · **X-Y** · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

X-Y plots channel **A** on X against channel **B** on Y (Lissajous). Identical in-phase signals draw a tight 45° line; phase skew opens it into an ellipse or circle.

![Audio Lab X-Y with Time / div, Y, Phase Aid, and X = A / Y = B](/assets/images/turntable-audio/howto-controls-xy.png){: .center-image }

## Controls

- Knobs — **Time / div** (window length) and **Y (V)** (independent of Y-T).
- Phase Aid — replaces cursors in X-Y; draws a chord through the figure, green when in phase and red past ~20°.
- Persist — independent phosphor persistence (**Off, Lo, Hi**, custom 1–5).
- Interpolation — Off, Sin(x)/x, Oversample.

## Used for

- [Align tape-head azimuth]({{ '/projects/audio-lab/guide/cassette/#align-tape-head-azimuth' | relative_url }}) — tightening the 8–15 kHz ellipse to a 45° line
- [Channel B sample trim]({{ '/projects/audio-lab/guide/hardware/#input-sample-trim' | relative_url }}) — fixing 1-sample skew on USB ADCs like the UCA202/UCA222
