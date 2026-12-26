---
layout: post
title: "Audio Lab Guide: Analyzer"
description: >-
  AES17-style Analyzer in s16n Audio Lab: THD/THD+N, SMPTE and CCIF IMD, crosstalk, dynamic range, live Sweep, and phono-stage RIAA.
image: /assets/images/turntable-audio/howto-analyzer-thd.png
permalink: /projects/audio-lab/guide/analyzer/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · **Analyzer** · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [TEST]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

Analyzer needs Pro. It generates the matching stimulus on your **IO playback** device and reads back channels A and B separately. Loop the output into your ADC or through the device under test. (For test-record tones, leave **Stimulus** stopped.)

![Audio Lab Analyzer THD / THD+N split view on the 4% THD demo](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

## Tests

- THD / THD+N — 1 kHz at −1 dBFS, unweighted or A-weighted (A and B).
- THD+N Multitone — 31 tones from 20 Hz to 20 kHz at once. On a live input, what's left after the tones are removed is plotted below them (A and B).
- IMD — **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 + 20 kHz, needs ≥ 44.1 kHz) (A and B).
- Crosstalk — 1 kHz on one channel, **L→R** or **R→L** (quiet vs. driven, dB).
- Dynamic Range — AES17 1 kHz at −60 dBFS, notched, unweighted or A-weighted, referenced to the measured tone (A and B).

![Audio Lab Analyzer IMD SMPTE on the IMD demo](/assets/images/turntable-audio/howto-analyzer-imd.png){: .center-image }

## Sweep
{: #sweep}

Sweep reads a test-record or external frequency sweep as it plays, with no generator. It starts idle; click **Listen** and drop the stylus. Each sweep plots against its own level at 1 kHz, and a pause of a second or more starts a new track.

![Audio Lab Sweep on an Ortofon left-channel sweep with RIAA removed, right channel reading as not driven](/assets/images/turntable-audio/howto-analyzer-sweep.png){: .center-image }

- Axes — Log or Lin frequency, dB or linear level.
- RIAA — **As played** for RIAA cuts or line-level sweeps; **Remove** for constant-velocity LP cuts.
- Readout — ±3 dB band edges, peak, and low for each channel. A channel more than 12 dB down at 1 kHz reads as not driven, with its crosstalk.
- Cursors — two draggable frequency cursors read L/R levels across the band.
- Tracks — show, hide, or pick each sweep, or follow the newest.

## RIAA
{: #riaa}

Plays an inverse RIAA stepped sine from 20 Hz to 20 kHz (**RIAA** or **RIAA+IEC**) and plots phono-stage error in dB referenced to 1 kHz, with A, B, the A/B ratio, ±0.2 dB guides, and interactive A/B frequency cursors. See [Check phono-stage RIAA]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }}) for the required input divider.

![Audio Lab Analyzer RIAA, waiting for the 1 kHz step](/assets/images/turntable-audio/howto-analyzer-riaa.png){: .center-image }

## Used for

- [DAC and CD player bench tests]({{ '/projects/audio-lab/guide/dac/' | relative_url }})
- [Amplifier and preamp distortion]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
- [Turntable frequency response]({{ '/projects/audio-lab/guide/turntable/#check-turntable-frequency-response' | relative_url }}), [cartridge azimuth]({{ '/projects/audio-lab/guide/turntable/#align-cartridge-azimuth-with-crosstalk' | relative_url }}), and [phono-stage RIAA]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }})
