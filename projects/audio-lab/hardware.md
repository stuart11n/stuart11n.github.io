---
layout: post
title: "Audio Lab Guide: Hardware and Calibration"
description: >-
  Recommended USB ADCs, cables, Max Input Level, 2 dBV calibration, and Channel B sample trim for s16n Audio Lab.
image: /assets/images/turntable-audio/howto-input-trim.png
permalink: /projects/audio-lab/guide/hardware/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Install]({{ '/projects/audio-lab/guide/install/' | relative_url }}) · **Hardware**

## Recommended ADC

Use a class-compliant stereo USB interface with **line** inputs. A laptop or phone mic is the wrong input for this. **FILE** mode also replays WAV, FLAC, or MP3 (needs Pro).

- E1DA Cosmos ADC DM — XLR inputs up to 10 Vrms, or the 2.5 mm AUX input up to 43 Vrms. Plug in the power USB-C first. Windows 10 and later need no driver. Full scale follows the range switch. Keep DC within ±1 V.
- MOTU M4 — use front inputs 1 and 2. For a line-level source, MOTU says to use a 1/4 inch plug. A +4 dBu XLR cable goes through the mic preamp. Line input max is +18 dBu. Rates go to 192 kHz. MOTU provides a Windows driver.
- Behringer UMC202HD — set combo jacks to **LINE**. I recommend the XLR input. Use **PAD**. I recommend 10 to 15 dB attenuators because it runs out of headroom at 0 dBFS — see [Balanced XLR pad]({{ '/projects/audio-lab/guide/xlr-pad/' | relative_url }}) for a simple three-resistor build.
- Behringer UCA202 / UCA222 — RCA line-in. Okay for a basic setup. Critical measurement needs a better interface. Some units need **−1 sample** on **Channel B trim**. Verify with a split mono tone on **X-Y**. You want a straight line.
- Focusrite Scarlett 2i2 (or similar) — set inputs to **LINE**.
- Sample rate — **48 kHz** covers most work. Max frequency is Nyquist (half the sample rate). Use 96 kHz for ultrasonic sweeps or clean 20 kHz rolloff. See [Sample rate (Windows exclusive)]({{ '/projects/audio-lab/guide/install/#sample-rate-windows-exclusive' | relative_url }}).
- Phono stage — turntable cartridges still need a phono stage. The [Analyzer RIAA]({{ '/projects/audio-lab/guide/turntable/#check-phono-stage-riaa' | relative_url }}) test generates the inverse curve for that stage.

## Connections

To feed RCA outputs into balanced combo/XLR inputs, use a **pseudo-balanced RCA-to-TRS** cable (ring and sleeve tied to the RCA shield at the source end) for best hum rejection. A plain **RCA-to-TS** (mono) cable works with more hum. Avoid RCA-to-TRS cables with a floating/unconnected ring.

## Set input level

On **IO**, set **Max Input Level** for your interface (**2 dBV** default, **1.8 dBV** pro, **+17.8 dBV** UMC202HD, **+19.8 dBV** Scarlett 2i2). When the input name contains Cosmos, the XLR and AUX range buttons appear, including the lowest-noise settings. E1DA prints those voltages at −0.5 dBFS, and each button stores 0 dBFS, which is 0.5 dB higher. This scales the volt labels. Actual gain comes from the hardware knob. On Windows, exclusive mode bypasses the Windows mixer.

![Audio Lab IO panel with the UMC202HD selected, 48 kHz, and Max Input Level](/assets/images/turntable-audio/howto-io.png){: .center-image }

## Calibration
{: #calibration}

Skip this unless you need accurate volt/dBV labels. Exclusive mode puts digital full scale at the DAC/ADC. You set the **hardware gain knobs** and **Max Input Level**.

![Audio Lab IO panel with Max Input Level, Channel B trim, and the playback device](/assets/images/turntable-audio/howto-io-level.png){: .center-image }

### Easy UMC202HD setup

No meter required. Ignore Windows volume and shared-format settings.

1. Loop UMC202HD **outputs** to **inputs**.
2. On **IO**, select the UMC, pick a rate (48 or 192 kHz), and click **Live**.
3. In **AWG**, set CH1 **Sine**, **1 kHz**, Amp **2.0 Vpp**, master **100%**, **OUT On**, **Start**.
4. Set hardware **output** gain to max; set **input** gain around 12 o'clock, just short of clipping.
5. Set **Max Input Level** to **2 dBV**. Leave both hardware knobs fixed (lower AWG Amp for normal use).

### Calibrate output to 2 dBV

1. Set hardware output gain to max (or your fixed level).
2. Run AWG CH1 **Sine**, **1 kHz**, Amp **2.0 Vpp**, master **100%**.
3. Measure output with a true-RMS meter and trim output gain to **1.26 Vrms** (**+2 dBV**), then leave fixed.

### Calibrate input to 2 dBV

1. With output calibrated at ~1.26 Vrms, loop output to input.
2. On **IO**, set **Max Input Level** to **2 dBV** and select **Live**.
3. In **Y-T / Measure**, trim **hardware input gain** until **RMS** reads **~1.26 V** without clipping. If it clips before 1.26 V, choose a matching **Max Input Level** preset or attenuate.

### Input sample trim
{: #input-sample-trim}

Fixes 1-sample skew between ADC channels (shows as a fat X-Y ellipse on a mono tone).

![Audio Lab Input options with Channel B trim at 0 samples](/assets/images/turntable-audio/howto-input-trim.png){: .center-image }

1. Split one output into both ADC inputs and open **X-Y**.
2. On **IO → Live**, adjust **Channel B trim** (−10 to +10 samples) until the ellipse collapses to a tight 45° line. (UCA202/UCA222 often need **−1**.)

---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Turntable]({{ '/projects/audio-lab/guide/turntable/' | relative_url }}) · [Cassette]({{ '/projects/audio-lab/guide/cassette/' | relative_url }}) · [DAC]({{ '/projects/audio-lab/guide/dac/' | relative_url }}) · [Amplifier]({{ '/projects/audio-lab/guide/amplifier/' | relative_url }})
