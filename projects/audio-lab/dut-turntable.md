---
layout: post
title: "Audio Lab Guide: Turntable and Phono Stage"
description: >-
  Measuring turntables and phono stages in s16n Audio Lab: Report checkup, wow and flutter, frequency response, cartridge azimuth, anti-skate, channel balance, RIAA, and rumble.
image: /assets/images/turntable-audio/howto-wf-turntable.png
permalink: /projects/audio-lab/guide/turntable/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · **Turntable** · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})

Connect the turntable through a phono stage into your USB ADC's line inputs. See [Hardware and calibration]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}) for cables and gain staging.

## Full checkup with Report

If you have a supported test LP (The Ultimate Analogue Test LP, Ortofon Test Record, or Realistic 50-1001), [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) records the whole side to FLAC, finds every band, and grades speed, wow & flutter, THD, crosstalk, balance, resonance, IMD (VTA), anti-skate, frequency response, azimuth, and rumble in one pass.

![Audio Lab Report LP with Ortofon Test Record side A ready to record](/assets/images/turntable-audio/howto-report-lp.png){: .center-image }

![Audio Lab Report summary tiles and diagnosis combining Ortofon Test Record and The Ultimate Analogue Test LP](/assets/images/turntable-audio/howto-diag-results.png){: .center-image }

## Check turntable wow and flutter
{: #check-turntable-wow-and-flutter}

Mode: [W&F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}). Use a test record with **3.15 kHz**, **3 kHz**, or **1 kHz**.

![Audio Lab W&F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

1. Connect phono stage to the ADC and select **W&F** (channel A only).
2. Set **Standard** and **Carrier** to match the disc.
3. Set **Eccentricity** to **33** or **45** to notch off-center hole warp, or **Off** to include it.
4. Wait for lock to read W&F, wow, flutter, and speed/RPM error.

## Check turntable frequency response
{: #check-turntable-frequency-response}

Mode: [Analyzer → Sweep]({{ '/projects/audio-lab/guide/analyzer/#sweep' | relative_url }}) (needs Pro). Use a test-record frequency sweep (such as The Ultimate Analogue Test LP A6 or Ortofon Test Record A1–A4).

![Audio Lab Sweep on an Ortofon left-channel sweep with RIAA removed, right channel reading as not driven](/assets/images/turntable-audio/howto-analyzer-sweep.png){: .center-image }

1. Connect the phono stage to the ADC, open **Analyzer**, and choose **Sweep**.
2. Set the axes to **Log** frequency and **dB** level.
3. Set **RIAA** to **As played** for an RIAA-cut sweep (like Ultimate A6), or **Remove** for a constant-velocity cut (like Ortofon A1–A4).
4. Drop the stylus on the sweep band. Each sweep plots automatically against its own level at 1 kHz, and a pause of a second or more starts a new track.
5. Read the ±3 dB band edges, peak, and low for each channel. On a single-channel sweep, the other channel reads as not driven with its crosstalk. Use the two frequency cursors to inspect specific points.

## Align cartridge azimuth with crosstalk
{: #align-cartridge-azimuth-with-crosstalk}

Mode: [Analyzer → Crosstalk]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) (needs Pro). Set tracking force and anti-skate first. Use a test record with **left-only** and **right-only** 1 kHz bands.

![Audio Lab Analyzer Crosstalk at −40.0 dB L→R on the Crosstalk demo](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

1. Connect phono stage (**IO → Live**); enable **A** and **B**.
2. Open **Analyzer → Crosstalk**. The record supplies the tone, so leave the app's stimulus off the ADC.
3. Play the **left-only** band with **Drive = L→R** and nudge azimuth for the most negative reading.
4. Play the **right-only** band with **Drive = R→L** and balance both directions (vinyl typically bottoms out in the mid −20s to −30s dB). Recheck channel balance afterward.

## Set turntable anti-skate
{: #set-turntable-anti-skate}

Modes: [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}), [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}), or [Analyzer → THD]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}). Set tracking force first. Use a loud tracking band (e.g., 300 Hz).

![Audio Lab Y-T of a clean 1 kHz tone on A and B, good tracking](/assets/images/turntable-audio/howto-yt-antiskate.png){: .center-image }

1. Connect phono stage, enable **A** and **B**, open **Y-T** with **Auto scale** and **Measure**.
2. Check **FFT** (dB, **Log** X, Average Off) for asymmetric harmonics or hash.
3. Adjust anti-skate until A and B stay clean or break up together. Too little dirties **B** (right/outer) first; too much dirties **A** (left/inner). Recheck on an inner-groove band if available.

The THD alternative uses a 1 kHz lateral band. Play that band and compare **THD** on **A** and **B**.

1. On **Y-T**, open **Measure** and switch the **A** and **B** tabs. **THD** is for the selected channel.
2. **Analyzer → THD** shows both channels. Click **Stop** if **Stimulus** is running. The record supplies the 1 kHz tone. Analyzer needs Pro.
3. Adjust anti-skate until the two THD readings sit close together. Too little anti-skate raises **B** first. Too much raises **A** first.

![Audio Lab FFT of a 1 kHz tone plus harmonics, dB and Log X](/assets/images/turntable-audio/howto-fft-antiskate.png){: .center-image }

## Check turntable channel balance
{: #check-turntable-channel-balance}

Modes: [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) or [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}).

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

1. Connect phono stage, enable **A** and **B**, and turn **Auto scale** off.
2. Play a midband (1 kHz) lateral/L+R tone and compare **RMS / Vpp** or **FFT** peaks (or use Pink EQ FFT across the band).
3. Within a few tenths of a dB is normal. ≥ 1 dB points to cartridge, wiring, or phono stage.

## Check phono-stage RIAA
{: #check-phono-stage-riaa}

Mode: [Analyzer → RIAA]({{ '/projects/audio-lab/guide/analyzer/#riaa' | relative_url }}) (needs Pro).

![Audio Lab Analyzer RIAA, waiting for the 1 kHz step](/assets/images/turntable-audio/howto-analyzer-riaa.png){: .center-image }

For a phono input use a resistive divider. Put 4.7 kΩ in series and 10 Ω to ground, and drive it with 2.1 V. That puts about 4.5 mV at the preamp. Do this with care. Check the divider before you connect the phono input.

1. Feed the analyzer output into the divider. Connect the divider output to the phono input, and the preamp output to the ADC.
2. Open **Analyzer**, choose **RIAA**, and pick **RIAA** or **RIAA+IEC** to match the stage. **RIAA+IEC** is for a stage that also has the IEC low-frequency rolloff.
3. Click **Start**. The generator plays an inverse RIAA stepped sine from 20 Hz to 20 kHz. It starts at 1 kHz, holds each step for about a second, and repeats. A full pass takes about half a minute.
4. Wait until the 1 kHz step is stored, then let the other steps fill the chart. Error is in dB against that channel's own 1 kHz level, so a correct stage reads flat. **A** and **B** show the worst error on each channel. The chart also draws the A/B ratio. Guides sit at ±0.2 dB and ±1 dB.

On [Report → Lab]({{ '/projects/audio-lab/guide/diag/#lab' | relative_url }}), turn **RIAA** on before **Start** to add RIAA and RIAA+IEC to the bench PDF.

## Check rumble and hum
{: #check-rumble-and-hum}

Mode: [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) (or [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) on a silent groove).

![Audio Lab FFT with Magnitude dB, Log X, Average Off, Max freq and dB range](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

1. Open **FFT** in **dB**, **Linear** X, **Max freq** at **100 Hz**, and **32k** or **64k** FFT size (Pro) so low-frequency bins are sharp.
2. Compare three captures: **motor off (stylus up)** for electrical 50/60 Hz hum, **motor on (stylus up)** for motor/bearing noise, and **stylus down** on a silent groove for surface noise and sub-10 Hz arm resonance.

---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
