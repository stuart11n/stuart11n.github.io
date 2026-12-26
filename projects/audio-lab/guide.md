---
layout: post
title: Audio Lab User Guide
description: >-
  User guide for s16n Audio Lab. Setup, hardware, every display mode, and test procedures organized by turntable, cassette deck, DAC, and amplifier.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/guide/
tags:
  - audio
  - software
---

Use [Audio Lab]({{ '/projects/audio-lab/' | relative_url }}) with a USB ADC and a test record, test tape, or test CD. Built-in demos work if you don't have those.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/guide/install/#linux' | relative_url }}">Linux</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/guide/install/#macos' | relative_url }}">macOS ARM</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/' | relative_url }}">Back to Audio Lab</a>
</div>

## Setup

- [Install (Windows, Linux, macOS)]({{ '/projects/audio-lab/guide/install/' | relative_url }}) — downloads, Linux packages, macOS first launch, and Windows WASAPI exclusive sample rates
- [Hardware and calibration]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}) — recommended USB ADCs, cables, Max Input Level, 2 dBV calibration, and Channel B sample trim
- [Balanced XLR pad]({{ '/projects/audio-lab/guide/xlr-pad/' | relative_url }}) — three-resistor 10 dB U-pad schematic for feeding 4 Vrms balanced DACs into a UMC202HD
- [Free and Pro license]({{ '/projects/audio-lab/guide/pro/' | relative_url }}) — what's free and what the $49 permanent Pro license adds

## By device under test (DUT)

- [Turntable and phono stage]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) — Report checkup, Lab RIAA, wow & flutter, frequency response, azimuth, anti-skate, channel balance, RIAA, and rumble/hum
- [Cassette and tape deck]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) — head azimuth, wow & flutter, channel balance, and frequency response
- [DAC and CD player]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) — Report CD checkup, Report → Lab bench PDF, THD, IMD, crosstalk, and dynamic range
- [Amplifier and preamp]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) — Report → Lab bench PDF, line-stage distortion, frequency response, noise/hum, and safe power-amp attenuation

## By mode

- [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) — time-domain scope, triggers, math, cursors, coupling, notch, persist
- [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) — Lissajous plot and Phase Aid
- [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) — spectrum, Pink EQ, averaging, color grade, peak labels, zoom
- [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) — waterfall, frequency scales, Sharp reassignment, scrub strip
- [Wow & Flutter]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) — DIN/JIS/NAB/CCIR/AES 2σ, carriers, eccentricity notch
- [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) — THD/THD+N, IMD, crosstalk, dynamic range, Sweep, RIAA
- [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) — dual-channel waveform generator, modulation, sweep, burst
- [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) — test-LP and test-CD recording, detection, analysis, and PDF ([s16n DIAG Reference CD]({{ '/projects/audio-lab/guide/diag-cd/' | relative_url }}))
- [Report → Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) — generator run of the analyzer tests that writes the bench PDF
- [SCPI and MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }}) — Rigol DHO parallel capture and local MCP automation

## Cross-reference by test

| Test | Mode | DUTs |
|---|---|---|
| Azimuth (tape head) | [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) + [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) | [Cassette]({{ '/projects/audio-lab/guide/cassette/#align-tape-head-azimuth' | relative_url }}) |
| Azimuth (cartridge) | [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#align-cartridge-azimuth-with-crosstalk' | relative_url }}) |
| Anti-skate / tracking | [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#set-turntable-anti-skate' | relative_url }}) |
| Channel balance | [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#check-turntable-channel-balance' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/#check-cassette-channel-balance' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Crosstalk | [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#align-cartridge-azimuth-with-crosstalk' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Dynamic range | [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Frequency response | [Analyzer Sweep]({{ '/projects/audio-lab/guide/analyzer/#sweep' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#check-turntable-frequency-response' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| IMD (SMPTE / CCIF / VTA) | [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Phase / polarity | [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) |
| RIAA accuracy | [Analyzer RIAA]({{ '/projects/audio-lab/guide/analyzer/#riaa' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Rumble & 60 Hz hum | [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#check-rumble-and-hum' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| THD / THD+N | [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [Y-T Measure]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}) |
| Wow & flutter / speed | [W&F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) | [Turntable]({{ '/projects/audio-lab/guide/turntable/#check-turntable-wow-and-flutter' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/#check-tape-wow-and-flutter' | relative_url }}) |
