---
layout: post
title: "Audio Lab Guide: Cassette and Tape Deck"
description: >-
  Aligning and measuring cassette and reel-to-reel tape decks in s16n Audio Lab: head azimuth, wow and flutter, channel balance, and frequency response.
image: /assets/images/turntable-audio/howto-azimuth-xy.png
permalink: /projects/audio-lab/guide/cassette/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · **Cassette** · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})

Connect the deck's line-out directly to your USB ADC's line inputs. See [Hardware and calibration]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}) for cables and level setup.

## Align tape-head azimuth
{: #align-tape-head-azimuth}

Modes: [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) + [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}). Use a dual-channel 8–15 kHz azimuth tone on a reference tape.

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

1. Connect deck line-out to the ADC; enable **A** and **B**.
2. Switch to **X-Y**, enable **Auto scale** and **Phase Aid**, and play the tone.
3. Adjust the azimuth screw for the tightest line with the Phase Aid chord aligned.
4. Confirm in **FFT** (matching, steady peaks on both channels). Repeat if the tape has a second frequency.

## Check tape wow and flutter
{: #check-tape-wow-and-flutter}

Mode: [W&F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}). Use **3.15 kHz** (DIN/CCIR) or **3 kHz** (JIS/NAB) on a reference tape.

![Audio Lab W&F on DIN, 3150 Hz carrier, eccentricity Off](/assets/images/turntable-audio/howto-wf-tape.png){: .center-image }

1. Connect line-out to the ADC and select **W&F** (reads channel A only).
2. Match **Standard** and **Carrier** to the tape; set **Eccentricity** to **Off**.
3. Wait for carrier lock; use Hold or 5 s average if readings bounce. (If it won't lock, check level and carrier.)
4. Compare to spec: high wow points to capstan/belt; high flutter points to roller, motor cogging, or scrape flutter.

## Check cassette channel balance
{: #check-cassette-channel-balance}

Modes: [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) or [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}).

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

1. Connect deck line-out, enable **A** and **B**, and turn **Auto scale** off.
2. Play a 400 Hz or 1 kHz reference tone and compare **RMS / Vpp** or **FFT** peaks.
3. Within a few tenths of a dB is normal; ≥ 1 dB warrants checking playback balance, record pots, or head height. If only highs differ, recheck azimuth.

## Frequency response and bias

- Playback FR — play a multi-tone or sweep reference tape in [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) (Log X, dB) or [Analyzer → Sweep]({{ '/projects/audio-lab/guide/analyzer/#sweep' | relative_url }}) with **RIAA** set to **As played**.
- Record/playback bias — on a 3-head deck, drive the deck's line-in from [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) (pink noise or stepped tones at −20 dB below 0 VU) and watch the tape monitor in **FFT** (Pink EQ for pink noise) while trimming bias.

![Audio Lab FFT Pink EQ on the pink-noise demo, Linear X](/assets/images/turntable-audio/howto-fft-pink.png){: .center-image }

---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
