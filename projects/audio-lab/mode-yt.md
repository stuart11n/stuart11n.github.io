---
layout: post
title: "Audio Lab Guide: Y-T Scope"
description: >-
  Y-T time-domain oscilloscope mode in s16n Audio Lab: channels, triggers, math, cursors, coupling, notch filter, persist, and Measure.
image: /assets/images/turntable-audio/howto-controls-yt.png
permalink: /projects/audio-lab/guide/yt/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · **Y-T** · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

Right-side tabs: **Control, Measure, Source, Tools**. Y-T is the dual-channel time-domain scope (amplitude vs. time).

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, Measure, and the Y-T panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

## Controls

- Channels — click **A** or **B** to toggle (one must stay on); click the swatch for color.
- Auto scale — fits the plot; turn off to lock A and B to the same V/div.
- Knobs — **Time / div**, **A Y (V)**, **B Y (V)** (padlock locks B to A; Math forces lock), **Trig level** (Rise / Fall / Both, source A or B).
- Math — Off, A+B, A−B, A×B, A÷B.
- Interpolation — Off, Sin(x)/x, Oversample.
- Audio — monitors the input through speakers (off by default).

![Audio Lab Y-T with B Y unlocked from A](/assets/images/turntable-audio/howto-controls-yt-unlock.png){: .center-image }

## Measure and cursors

- Measure — Vpp, RMS, freq, period, duty, THD, peak, mag, span. Tabs: **A, B, Math**, plus Rigol **1 / 2** when SCPI is active.
- Cursors — draggable X (time) and Y (voltage) cursors; **XA / XB / ΔX** and **YA / YB / ΔY** read out in **Measure**.

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

## Coupling, Notch, and Persist

- Coupling — **AC** removes DC offset; **DC** keeps it.
- Notch — **Off, Band-stop** (50 / 60 / 120 Hz presets or manual **Freq**), or **Band-pass**; **Width** sets Q (higher is narrower).
- Persist — accordion (starts closed) with **Off, Lo, Hi**, or custom slots 1–5.

![Audio Lab Notch on Band-stop at 60 Hz with Freq and Width sliders](/assets/images/turntable-audio/howto-controls-notch.png){: .center-image }

## Used for

- [Turntable anti-skate]({{ '/projects/audio-lab/guide/turntable/#set-turntable-anti-skate' | relative_url }}) — watching A/B tracking breakup and per-channel THD
- [Turntable channel balance]({{ '/projects/audio-lab/guide/turntable/#check-turntable-channel-balance' | relative_url }}) and [Cassette channel balance]({{ '/projects/audio-lab/guide/cassette/#check-cassette-channel-balance' | relative_url }}) — comparing A and B RMS with Auto scale off
- [Input calibration]({{ '/projects/audio-lab/guide/hardware/#calibration' | relative_url }}) — trimming hardware input gain to 1.26 Vrms
