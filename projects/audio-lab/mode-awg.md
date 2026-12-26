---
layout: post
title: "Audio Lab Guide: AWG"
description: >-
  Dual-channel arbitrary waveform generator (AWG) in s16n Audio Lab: waveforms, modulation, sweep, burst, coupling, and loopback setup.
image: /assets/images/turntable-audio/howto-awg-controls.png
permalink: /projects/audio-lab/guide/awg/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · **AWG** · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

AWG needs Pro. It is a dual-channel generator (~0.1 Hz–20 kHz) on the **IO playback** device with a Y-T or X-Y CRT preview. It keeps running when you switch to other display modes; starting **Analyzer**, **MCP `lab_tone`**, or **Monitor** takes over the DAC.

![Audio Lab AWG controls with CH1 at 500 Hz and CH2 at 250 Hz, Amp couple 1:2, master 85%](/assets/images/turntable-audio/howto-awg-controls.png){: .center-image }

## Controls

- Waves — sine, square, triangle, ramp up/down, pulse, noise, pink, DC, sinc, exp rise/fall, Gaussian, ECG.
- Modes — Continuous, Modulation (AM / FM / PM / PWM / FSK), Sweep (lin / log), Burst (N-cycle / infinite).
- Per channel — amplitude (Vpp), offset, phase, duty/symmetry, invert, **OUT On**.
- Freq presets — **20**, **100**, **1k**, **3.15k**, **10k**, **20k**.
- Shared — freq/amp coupling (½× / 1× / 2×), L / R / CH1 / CH2 / Mix routing, master level, **Align phase**, **Copy CH2**.

## Quick loopback

![Audio Lab AWG with the generator panel and AWG on the right of the Mode row](/assets/images/turntable-audio/howto-awg-mode.png){: .center-image }

Set CH1 to **Sine**, **1000 Hz**, Amp **2.0 Vpp** (full scale) or lower, **OUT On**, and click **Start**. (Analyzer uses IO **Level**: `0 / −10 / −20 dB`.)

[Report → Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) uses this generator for a bench PDF. **Start** there plays the analyzer stimuli and writes the readings. The run is saved in History. **PDF** opens the file.
