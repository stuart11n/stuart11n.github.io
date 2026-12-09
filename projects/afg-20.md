---
layout: post
title: Phosphor AFG-20
subtitle: "A two-channel function generator in the browser, from 0.1 Hz to 20 kHz."
description: >-
  Run a two-channel function generator in the browser with waveforms from sine through to a shape you draw, from 0.1 Hz to 20 kHz, through your speakers or headphones.
image: /assets/images/turntable-audio/afg.jpg
permalink: /projects/afg-20/
homepage: true
homepage_order: 123
tags:
  - project
  - audio
  - software
card_desc: "Browser-based two-channel tone generator, 0.1 Hz to 20 kHz."
---

Phosphor AFG-20 gives you two channels of tone in the browser, with a layout inspired by a bench function generator. Audio plays through your speakers or headphones across a 0.1 Hz to 20 kHz range.

Each channel has controls for frequency, amplitude, offset, phase, and waveform. You can run both channels together, couple frequency or amplitude between them, invert one channel, copy CH1 into CH2, and align phase. Open Arb edit to draw a custom wave, then enable OUT.

<div class="cta-row">
  <a class="btn btn--primary" href="https://afg.s16n.com/" target="_blank" rel="noopener noreferrer">Open AFG-20</a>
  {% include bmc-button.html %}
</div>

![Phosphor AFG-20 dual-channel audio arbitrary waveform generator](/assets/images/turntable-audio/afg.jpg){: .center-image .small-image }

### Waveforms

Built-in shapes include sine, square, triangle, ramps, pulse, white and pink noise, DC, sinc, exponential rise and fall, Gaussian, ECG, and a 1024-point arbitrary waveform you draw yourself.

### Operating modes

- **Continuous.** A steady tone at a set frequency from 0.1 Hz to 20 kHz.
- **Modulation.** AM, FM, PM, PWM, and FSK.
- **Sweep.** Linear or logarithmic sweeps.
- **Burst.** N-cycle bursts or gated output.

### Display

A CRT-style scope supports Y-T and X-Y (Lissajous) views, plus a live dBfs meter.

### Output

Route stereo L/R, CH1 only, CH2 only, or a mix. Master gain, mute, and a limiter help protect speakers. You can export the current setup as WAV.

### Memory

Eight setup slots are stored in the browser.