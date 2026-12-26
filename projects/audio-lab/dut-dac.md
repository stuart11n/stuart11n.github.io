---
layout: post
title: "Audio Lab Guide: DAC and CD Player"
description: >-
  Measuring DACs and CD players in s16n Audio Lab: TEST CD checkup, Gen bench PDF, THD, IMD, crosstalk, and dynamic range.
image: /assets/images/turntable-audio/howto-analyzer-thd.png
permalink: /projects/audio-lab/guide/dac/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · **DAC** · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})

Connect the DAC or CD player's analog line-out to your USB ADC. If the DAC outputs +4 dBu or high-voltage XLR (4 Vrms+), use a pad or range switch so the ADC stays clear of 0 dBFS. See [Hardware and calibration]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}).

## Full CD checkup with TEST

Switch [TEST]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) to **CD** to test a CD player and DAC from a test CD (such as *Sound Check* or the [s16n DIAG Reference CD]({{ '/projects/audio-lab/guide/diag-cd/' | relative_url }})). TEST records the disc to FLAC and follows along track by track. It skips a track it doesn't hear and moves on to the next one. The report has tiles for clock accuracy (shown as Speed), THD, IMD, broadband RMS crosstalk, channel balance and frequency response, and a polarity check in the diagnosis. The noise floor tile needs the digital silence track on the s16n DIAG Reference CD.

![Audio Lab TEST CD with the s16n DIAG Reference CD selected](/assets/images/turntable-audio/howto-report-cd.png){: .center-image }

## Bench PDF from Gen

Follow [TEST → Gen]({{ '/projects/audio-lab/guide/diag/#gen' | relative_url }}). **Start** switches the input to DC coupling, then plays multitone, THD and THD+N, both IMD standards, crosstalk, dynamic range, and a sweep into the DAC, with a few seconds of silence to measure hum. The ADC reads the analog output, and Audio Lab writes the PDF, including DC offset. The run is saved in History. **PDF** opens it.

![Audio Lab TEST Gen results for a DACMagic, with summary tiles, the multitone distortion graph, and the sweep](/assets/images/turntable-audio/howto-test-gen.png){: .center-image }

Example: [DACMagic report, 25 Dec 2026]({{ '/assets/files/audio-lab/dacmagic-lab-20261225.pdf' | relative_url }}).

## Bench tests with Analyzer

Mode: [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) (needs Pro). Select the DAC under test as the **IO playback** device so Audio Lab drives it directly while the ADC captures its analog output.

![Audio Lab IO panel with the playback device label set to DACMagic](/assets/images/turntable-audio/howto-io-level.png){: .center-image }

- THD / THD+N — 1 kHz at −1 dBFS, unweighted or A-weighted, reported per channel (A and B).
- IMD — **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 + 20 kHz, needs ≥ 44.1 kHz).
- Crosstalk — 1 kHz driven on one channel, **L→R** and **R→L**.
- Dynamic range — AES17 1 kHz at −60 dBFS, notched, unweighted or A-weighted.

![Audio Lab Analyzer THD / THD+N split view on the 4% THD demo](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

## Frequency response and channel balance

- Use [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) in **Sweep** mode (20 Hz–20 kHz) into [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) or [Analyzer → Sweep]({{ '/projects/audio-lab/guide/analyzer/#sweep' | relative_url }}) to check filter rolloff and L/R matching. Capture at 96 kHz if you want a clean view of the 20 kHz reconstruction filter edge.
- Check channel balance on a 1 kHz tone in [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) with **Auto scale** off, comparing **RMS** on A and B.

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
