---
layout: post
title: "Audio Lab Guide: Amplifier and Preamp"
description: >-
  Measuring preamps, integrated amplifiers, and power amps in s16n Audio Lab: THD, IMD, crosstalk, dynamic range, frequency response, and safe attenuation.
image: /assets/images/turntable-audio/howto-analyzer-imd.png
permalink: /projects/audio-lab/guide/amplifier/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · **Amplifier**

## Safety first (power amps)

Never connect speaker terminals directly to a USB ADC's line inputs. Use an **8 Ω (or 4 Ω) non-inductive dummy load** rated for the power you're testing, and tap across it with a **resistive voltage divider** (for example, 10:1 or 20:1) so the ADC sees a safe line-level voltage. Also check whether the amp is **bridged (BTL)** — bridged speaker negatives aren't at ground, so tying them to an unbalanced ADC sleeve shorts the output stage. Use a balanced ADC input (or isolation) on bridged amps.

## Line stages and preamps

Drive the preamp's line input from your interface's output and feed the preamp's output back into the ADC.

- Distortion and noise — run [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) for **THD / THD+N**, **IMD** (SMPTE and CCIF), **Crosstalk** (L→R and R→L), and **Dynamic Range**. **Lab** under [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) runs the same tests and writes a PDF.
- Frequency response and tone controls — drive a 20 Hz–20 kHz sweep from [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) and watch it in [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) or [Analyzer → Sweep]({{ '/projects/audio-lab/guide/analyzer/#sweep' | relative_url }}) to verify flat bypass and tone-control curves.
- Channel balance and volume-pot tracking — feed a 1 kHz tone from **AWG** and compare **A** and **B** RMS in [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) (Auto scale off) at several volume positions, especially low listening levels where pots drift most.

## Noise floor and 60 Hz hum

Open [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) in **dB**, **Linear** X, **Max freq** at **100 Hz** or **500 Hz**, with the amp's input shorted (or terminated) and volume at your normal listening position. Look for 50/60 Hz mains hum and 100/120 Hz rectifier harmonics.

## Phono input

To test an integrated amp or preamp's built-in phono stage, follow [Check phono-stage RIAA]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }}) using the 4.7 kΩ / 10 Ω input divider.

---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }})
