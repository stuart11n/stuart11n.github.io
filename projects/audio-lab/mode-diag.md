---
layout: post
title: "Audio Lab Guide: TEST"
description: >-
  TEST mode in s16n Audio Lab. Gen keeps a History of runs and writes a PDF of the analyzer tests. CD and LP record a test disc to FLAC, detect the bands, and analyze the results.
image: /assets/images/turntable-audio/howto-diag-results.png
permalink: /projects/audio-lab/guide/diag/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · **TEST** · [SCPI &amp; MCP]({{ '/projects/audio-lab/guide/scpi-mcp/' | relative_url }})

Open **TEST**. Pick **Gen**, **CD**, or **LP**. LP and CD checkup are free. PDF export and Gen need Pro, same as the generator.

<a id="lab"></a>

## Gen
{: #gen}

Gen needs Pro. Open **TEST** and pick **Gen**. Audio Lab switches the input to DC coupling, plays the generator through the analyzer tests, measures the input, and writes the PDF itself.

1. Connect the generator output to the device under test, and the device output to the USB ADC. For a DAC, select that DAC as the **IO playback** device. For a power amp, use a dummy load and a divider. See [Amplifier and preamp]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }}).
2. Open **TEST** and pick **Gen**.
3. Enter **DUT** and any **Notes**. Both print on the report.
4. Leave **RIAA** off for a line-level device. Turn it on for a phono stage. The run then also steps RIAA and RIAA+IEC. A phono input still needs the divider in [Check phono-stage RIAA]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }}).
5. Click **Start**. The plot shows each test as it finishes. **Stop** ends the run early.
6. When the run finishes, Audio Lab saves the readings and charts, writes the PDF, and lists the run in History.

![Audio Lab TEST Gen results with summary tiles, the multitone distortion graph, and the sweep](/assets/images/turntable-audio/howto-test-gen.png){: .center-image }

The run covers THD+N multitone, THD and THD+N, channel balance, DC offset, SMPTE and CCIF IMD, crosstalk both ways, dynamic range, mains hum, and a sweep from 20 Hz to just under half the sample rate. Level, weighting, and the multitone clock come from the current Analyzer settings. The Components section flags bass rolloff, DC offset, hum, imbalance, crosstalk, distortion, and RIAA error when a reading crosses the limit. Wow and flutter stays on [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}), because that reading needs a carrier from the deck or the record.

The hum reading is taken with the generator silent. It checks 50 Hz and 60 Hz, picks the stronger one, and reads it in dBFS for each channel.

The Multitone distortion graph shows what's left after the 31 tones are removed, in dB relative to their total. The thin line is the spectrum. The steps are 1/3-octave totals, and they add up to the THD+N multitone figure. The PDF has the same graph.

History lists saved runs by DUT and note, newest first. Click a run to put its tiles, diagnosis, components, and charts back on the plot. The PDF button on that row opens the file. Delete asks twice, then removes the saved readings and the PDF. The copy button copies the open run. DUT buttons above the list filter it. A run that only has a PDF is marked PDF only. Clicking it opens the PDF.

Example report: [DACMagic, 25 Dec 2026]({{ '/assets/files/audio-lab/dacmagic-lab-20261225.pdf' | relative_url }}), into a Behringer UMC202HD with a 10 dB pad.

## LP and CD

1. **Record** — pick **LP** or **CD**, choose the test disc, enter your gear tags and any notes, and play the side or disc. Audio Lab switches the input to DC coupling and captures it to FLAC with a live 20 Hz–50 kHz log spectrum and a side-length spectrograph.
2. **Detect** — locate each band on the recording from the disc's track profile.
3. **Analyze** — measure every band and fill in the summary tiles and plain-English diagnosis. You can combine multiple sides or discs into one analysis. The same pass checks DC offset, bass at 40 Hz, level at 15 kHz, hum on a 1 kHz tone, channel balance, crosstalk, THD, and IMD.
4. **PDF** — the PDF button on a History analysis writes the report (Pro). Audio Lab opens the file when it is ready. The report has a Components section for those checks.

![Audio Lab TEST LP with Ortofon Test Record side A ready to record](/assets/images/turntable-audio/howto-report-lp.png){: .center-image }

![Audio Lab TEST CD with the s16n DIAG Reference CD selected](/assets/images/turntable-audio/howto-report-cd.png){: .center-image }

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-diag-sweep.webm' | relative_url }}"></video>

## Built-in test discs

- Test LPs — *The Ultimate Analogue Test LP*, *Ortofon Test Record*, and *Realistic 50-1001* (HiFi/Stereo Review Model 211).
- Test CDs — *Sound Check* (Alan Parsons and Stephen Court, Mobile Fidelity Sound Lab SPCD 15) and [s16n DIAG Reference CD]({{ '/projects/audio-lab/guide/diag-cd/' | relative_url }}).

![Audio Lab TEST CD with the s16n DIAG Reference CD selected](/assets/images/turntable-audio/howto-report-cd.png){: .center-image }

## What an LP or CD checkup measures

![Audio Lab TEST summary tiles and diagnosis combining Ortofon Test Record and The Ultimate Analogue Test LP](/assets/images/turntable-audio/howto-diag-results.png){: .center-image }

- LP tiles — speed, wow &amp; flutter, THD, crosstalk, channel balance, tonearm and ultrasonic resonance, IMD (VTA), anti-skate, frequency response (graded to 20 kHz, ultrasonic reported separately), azimuth / HF channel matching, and rumble.
- CD tiles — clock accuracy (shown as Speed), THD, IMD, crosstalk, channel balance, frequency response, and noise floor on a digital-silence track.
- Files — recordings, analyses, and PDF reports are saved under `Documents/AudioLab/LP/` and `Documents/AudioLab/CD/`. Gen readings go under `Documents/AudioLab/Lab/analyses`. Gen PDFs go under `Documents/AudioLab/Lab/reports`.

## Used for

- [Turntable and phono stage]({{ '/projects/audio-lab/guide/turntable/' | relative_url }})
- [DAC and CD player]({{ '/projects/audio-lab/guide/dac/' | relative_url }})
- [Amplifier and preamp]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
