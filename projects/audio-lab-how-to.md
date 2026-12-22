---
layout: post
title: Audio Lab How to
description: >-
  How to use Audio Lab with a USB ADC and a test tape or test record. Connections, level, the AWG, azimuth, wow and flutter, frequency response, RIAA, anti-skate, channel balance, Rigol SCPI, and driving it from MCP.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/how-to/
tags:
  - audio
  - software
keywords:
  - audio lab
  - azimuth
  - wow and flutter
  - frequency response
  - anti-skate
  - channel balance
  - cassette
  - test record
  - reference tape
  - usb adc
  - e1da cosmos adc dm
  - behringer uca202
  - notch
  - cursors
  - persist
  - sample trim
  - analyzer
  - THD
  - IMD
  - crosstalk
  - dynamic range
  - RIAA
  - cartridge azimuth
  - MCP
  - SCPI
  - Rigol
  - automation
  - AWG
  - function generator
---

Use [Audio Lab]({{ '/projects/audio-lab/' | relative_url }}) with a USB ADC and a test tape or test record. Built-in demos work if you don't have those. **FILE** playback needs Pro. The Analyzer RIAA test checks a phono stage.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/#linux' | relative_url }}">Linux</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/#macos' | relative_url }}">macOS ARM</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/' | relative_url }}">Back to Audio Lab</a>
</div>

### Contents
{:.no_toc}

* TOC
{:toc}

### Recommended ADC

Use a class-compliant stereo USB interface with **line** inputs. A laptop or phone mic is the wrong input for this. **FILE** mode also replays WAV, FLAC, or MP3.

- **E1DA Cosmos ADC DM** — XLR inputs up to 10 Vrms, or the 2.5 mm AUX input up to 43 Vrms. Plug in the power USB-C first. Windows 10 and later need no driver. Full scale follows the range switch. Keep DC within ±1 V.
- **MOTU M4** — use front inputs 1 and 2. For a line-level source, MOTU says to use a 1/4 inch plug. A +4 dBu XLR cable goes through the mic preamp. Line input max is +18 dBu. Rates go to 192 kHz. MOTU provides a Windows driver.
- **Behringer UMC202HD** — set combo jacks to **LINE**. I recommend the XLR input. Use **PAD**. I recommend 10 to 15 dB attenuators because it runs out of headroom at 0 dBFS.
- **Behringer UCA202 / UCA222** — RCA line-in, no mic preamp. Okay for a basic setup. Critical measurement needs a better interface. Some units need **−1 sample** on **Channel B trim**. Verify with a split mono tone on **X-Y**. You want a straight line.
- **Focusrite Scarlett 2i2** (or similar) — set inputs to **LINE**.
- **48 kHz** covers most work. Max frequency is Nyquist (half the sample rate). On Windows, Audio Lab uses **WASAPI exclusive** mode and sets the rate from **Source**. See [Sample rate (Windows exclusive)](#sample-rate-windows-exclusive).
- Turntable cartridges still need a phono stage. The Analyzer RIAA test generates the inverse curve for that stage.

### Connections

To feed RCA outputs into balanced combo/XLR inputs, use a **pseudo-balanced RCA-to-TRS** cable (ring and sleeve tied to the RCA shield at the source end) for best hum rejection. A plain **RCA-to-TS** (mono) cable works with more hum. Avoid RCA-to-TRS cables with a floating/unconnected ring.

### Set input level

On **Source**, set **Max Input Level** for your interface (**2 dBV** default, **1.8 dBV** pro, **+17.8 dBV** UMC202HD, **+19.8 dBV** Scarlett 2i2). When the input name contains Cosmos, the XLR and AUX range buttons appear, including the lowest-noise settings. E1DA prints those voltages at −0.5 dBFS, and each button stores 0 dBFS, which is 0.5 dB higher. This scales the volt labels. Actual gain comes from the hardware knob. On Windows, exclusive mode bypasses the Windows mixer. For accurate volt readings, see [Calibration](#calibration).

### Controls

Right-side tabs: **Control, Measure, Source, Tools**. Modes: **Y-T, X-Y, W&amp;F, FFT, Spectrograph, Analyzer, AWG**.

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, Measure, and the Y-T panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

- Channels — Click **A** or **B** to toggle (one must stay on); click the swatch for color. X-Y uses **X = A, Y = B**; W&amp;F reads **A** only; Spectrograph uses **Mix / A / B / A−B**.
- Auto scale — Fits the plot; turn off to lock A and B to the same V/div.
- Measure — Vpp, RMS, freq, period, duty, THD, peak, mag, span. Tabs — **A, B, Math**, plus Rigol **1 / 2** when SCPI is active.
- Audio — Monitors the input through speakers (off by default).
- Cursors — Draggable time (Y-T) or frequency (FFT/SG) cursors; deltas show in Measure. In **X-Y**, replaced by **Phase Aid** (green in phase, red past ~20°).

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

#### Knobs

- Y-T — **Time / div**, **A Y (V)**, **B Y (V)** (padlock locks B to A; Math forces lock), **Trig level** (Rise/Fall/Both, A/B).
- X-Y — **Time / div** and **Y (V)**.
- FFT / Spectrograph — **Max freq** and **dB range** (40–120 dB) or linear magnitude.
- W&amp;F — No knobs; use **Standard, Carrier, Eccentricity, Range % FS**.

![Audio Lab Y-T with B Y unlocked from A](/assets/images/turntable-audio/howto-controls-yt-unlock.png){: .center-image }

![Audio Lab X-Y with Time / div, Y, Phase Aid, and X = A / Y = B](/assets/images/turntable-audio/howto-controls-xy.png){: .center-image }

#### Coupling, Notch, Persist

- Coupling — **AC** removes DC offset; **DC** keeps it. Disabled in W&amp;F.
- Notch — **Off, Band-stop** (50/60/120 Hz presets or manual **Freq**), or **Band-pass**; **Width** sets Q (higher = narrower). Disabled in W&amp;F.
- Persist — Y-T, X-Y, and FFT (accordion, starts closed) — **Off, Lo, Hi**, or custom slots 1–5.

![Audio Lab Notch on Band-stop at 60 Hz with Freq and Width sliders](/assets/images/turntable-audio/howto-controls-notch.png){: .center-image }

#### FFT

- Interpolation — Off, Sin(x)/x, Oversample (also on Y-T and X-Y).
- Magnitude — Linear, dB, or **Pink EQ** (+3 dB/oct so pink noise reads flat).
- X axis — Log (20 Hz–max) or Linear (0–max).
- Average — Off, Low, High.
- Color grade — DPX-style density fill (hides the live stroke).
- Peak labels — **Off, A, B**.

![Audio Lab FFT with Magnitude dB, Log X, Average Off, Max freq and dB range](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

#### Spectrograph

- Y axis — Lin, Log, Mel, Bark.
- Channel — Mix, A, B, A−B.
- Sharp — Frequency reassignment for thinner ridges.
- Scrub — 10× strip (~45 s) under the 4.5 s main window; dragging pauses scroll (**Resume** or **P** to return).

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the 10× scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

#### Analyzer

Generates the matching stimulus. THD, IMD, crosstalk, and dynamic range show the live spectrum and sticky A/B readings. RIAA shows an error chart. Loop the output into the ADC or the device under test.

![Audio Lab Analyzer THD / THD+N split view on the 4% THD demo](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

- THD / THD+N — 1 kHz at −1 dBFS, unweighted or A-weighted (A and B).
- IMD — **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 + 20 kHz, needs ≥ 44.1 kHz) (A and B).
- Crosstalk — 1 kHz on one channel, **L→R** or **R→L** (quiet vs driven, dB).
- Dynamic Range — AES17 1 kHz at −60 dBFS, notched, unweighted or A-weighted, referenced to the measured tone (A and B).
- RIAA — inverse RIAA stepped sine from 20 Hz to 20 kHz. Choose **RIAA** or **RIAA+IEC**. The chart is error in dB, referenced to 1 kHz, with A, B, and the A/B ratio. Guides sit at ±0.2 dB and ±1 dB. The steps are in [Check phono-stage RIAA](#check-phono-stage-riaa).

![Audio Lab Analyzer IMD SMPTE on the IMD demo](/assets/images/turntable-audio/howto-analyzer-imd.png){: .center-image }

### Align tape-head azimuth

Use a dual-channel 8–15 kHz azimuth tone on a reference tape.

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

1. Connect deck line-out to the ADC; enable **A** and **B**.
2. Switch to **X-Y**, enable **Auto scale** and **Phase Aid**, and play the tone.
3. Adjust the azimuth screw for the tightest line with the Phase Aid chord aligned.
4. Confirm in **FFT** (matching, steady peaks on both channels). Repeat if the tape has a second frequency.

### Check tape wow and flutter

Use **3.15 kHz** (DIN/CCIR) or **3 kHz** (JIS/NAB) on a reference tape.

![Audio Lab W&amp;F on DIN, 3150 Hz carrier, eccentricity Off](/assets/images/turntable-audio/howto-wf-tape.png){: .center-image }

1. Connect line-out to the ADC and select **W&amp;F** (reads channel A only).
2. Match **Standard** and **Carrier** to the tape; set **Eccentricity** to **Off**.
3. Wait for carrier lock; use Hold or 5 s average if readings bounce. (If it won’t lock, check level and carrier.)
4. Compare to spec: high wow points to capstan/belt; high flutter points to roller, motor cogging, or scrape flutter.

### Check turntable wow and flutter

Use a test record with **3.15 kHz**, **3 kHz**, or **1 kHz**.

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

1. Connect phono stage to the ADC and select **W&amp;F** (channel A only).
2. Set **Standard** and **Carrier** to match the disc.
3. Set **Eccentricity** to **33** or **45** to notch off-center hole warp, or **Off** to include it.
4. Wait for lock to read W&amp;F, wow, flutter, and speed/RPM error.

### Check turntable frequency response

Analyzer needs Pro. Use a test-record frequency sweep (such as The Ultimate Analogue Test LP A6 or Ortofon Test Record A1–A4).

![Audio Lab Sweep on an Ortofon left-channel sweep with RIAA removed, right channel reading as not driven](/assets/images/turntable-audio/howto-analyzer-sweep.png){: .center-image }

1. Connect the phono stage to the ADC, open **Analyzer**, and choose **Sweep**.
2. Set the axes to **Log** frequency and **dB** level.
3. Set **RIAA** to **As played** for an RIAA-cut sweep (like Ultimate A6), or **Remove** for a constant-velocity cut (like Ortofon A1–A4).
4. Drop the stylus on the sweep band. Each sweep plots automatically against its own level at 1 kHz, and a pause of a second or more starts a new track.
5. Read the ±3 dB band edges, peak, and low for each channel. On a single-channel sweep, the other channel reads as not driven with its crosstalk. Use the two frequency cursors to inspect specific points.

### Check phono-stage RIAA

Analyzer needs Pro. This checks the phono stage.

For a phono input use a resistive divider. Put 4.7 kΩ in series and 10 Ω to ground, and drive it with 2.1 V. That puts about 4.5 mV at the preamp. Do this with care. Check the divider before you connect the phono input.

1. Feed the analyzer output into the divider. Connect the divider output to the phono input, and the preamp output to the ADC.
2. Open **Analyzer**, choose **RIAA**, and pick **RIAA** or **RIAA+IEC** to match the stage. **RIAA+IEC** is for a stage that also has the IEC low-frequency rolloff.
3. Click **Start**. The generator plays an inverse RIAA stepped sine from 20 Hz to 20 kHz. It starts at 1 kHz, holds each step for about a second, and repeats. A full pass takes about half a minute.
4. Wait until the 1 kHz step is stored, then let the other steps fill the chart. Error is in dB against that channel's own 1 kHz level, so a correct stage reads flat. **A** and **B** show the worst error on each channel. The chart also draws the A/B ratio. Guides sit at ±0.2 dB and ±1 dB.

### Set turntable anti-skate

Set tracking force first. Use a loud tracking band (e.g., 300 Hz).

![Audio Lab Y-T of a clean 1 kHz tone on A and B, good tracking](/assets/images/turntable-audio/howto-yt-antiskate.png){: .center-image }

1. Connect phono stage, enable **A** and **B**, open **Y-T** with **Auto scale** and **Measure**.
2. Check **FFT** (dB, **Log** X, Average Off) for asymmetric harmonics or hash.
3. Adjust anti-skate until A and B stay clean or break up together. Too little dirties **B** (right/outer) first; too much dirties **A** (left/inner). Recheck on an inner-groove band if available.

The THD alternative uses a 1 kHz lateral band. Play that band and compare **THD** on **A** and **B**.

1. On **Y-T**, open **Measure** and switch the **A** and **B** tabs. **THD** is for the selected channel.
2. **Analyzer → THD** shows both channels. Click **Stop** if **Stimulus** is running. The record supplies the 1 kHz tone. Analyzer needs Pro.
3. Adjust anti-skate until the two THD readings sit close together. Too little anti-skate raises **B** first. Too much raises **A** first.

![Audio Lab FFT of a 1 kHz tone plus harmonics, dB and Log X](/assets/images/turntable-audio/howto-fft-antiskate.png){: .center-image }

### Align cartridge azimuth with crosstalk

Set tracking force and anti-skate first. Use a test record with **left-only** and **right-only** 1 kHz bands.

![Audio Lab Analyzer Crosstalk at −40.0 dB L→R on the Crosstalk demo](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

1. Connect phono stage (**Source → Live**); enable **A** and **B**.
2. Open **Analyzer → Crosstalk**. The record supplies the tone, so leave the app's stimulus off the ADC.
3. Play the **left-only** band with **Drive = L→R** and nudge azimuth for the most negative reading.
4. Play the **right-only** band with **Drive = R→L** and balance both directions (vinyl typically bottoms out in the mid −20s to −30s dB). Recheck channel balance afterward.

### Check cassette channel balance

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

1. Connect deck line-out, enable **A** and **B**, and turn **Auto scale** off.
2. Play a 400 Hz or 1 kHz reference tone and compare **RMS / Vpp** or **FFT** peaks.
3. Within a few tenths of a dB is normal; ≥ 1 dB warrants checking playback balance, record pots, or head height. If only highs differ, recheck azimuth.

### Check turntable channel balance

1. Connect phono stage, enable **A** and **B**, and turn **Auto scale** off.
2. Play a midband (1 kHz) lateral/L+R tone and compare **RMS / Vpp** or **FFT** peaks (or use Pink EQ FFT across the band).
3. Within a few tenths of a dB is normal. ≥ 1 dB points to cartridge, wiring, or phono stage.

### AWG

Dual-channel generator on the **IO playback** device. Keeps running across display modes; Analyzer, MCP `lab_tone`, or Monitor takes over the DAC when started.

![Audio Lab AWG controls with CH1 at 500 Hz and CH2 at 250 Hz, Amp couple 1:2, master 85%](/assets/images/turntable-audio/howto-awg-controls.png){: .center-image }

- Per channel — wave, freq, amp (Vpp), offset, phase, Cont/Mod/Sweep/Burst, invert, OUT On.
- Shared — freq/amp coupling, L/R/CH1/CH2/Mix routing, master level, Align phase, Copy CH2, Y-T/X-Y preview.
- Quick loopback — CH1 **Sine**, **1000 Hz**, Amp **2.0 Vpp** (full scale) or lower, **OUT On**, **Start**. (Analyzer uses Source/IO **Level**, `0 / −10 / −20 dB`.)

### SCPI scope

Parallel acquire from a **Rigol DHO** on the LAN (USB capture keeps running).

1. Under **Tools → SCPI scope**, set IP, port, and A/B channel mapping (leave blank to hide).
2. Click **Start** in **Analyzer**, **FFT**, or **Measure** to capture RAW WORD on both channels (100k memory for Dynamic Range).
3. Spectra plot beside Live; Measure tabs **1 / 2** show the Rigol `:MEASure` readings; **SCPI Save / Copy** grabs the scope display.
4. MCP: set `scpi_host` / `scpi_port` / channels via `lab_set`, then call `lab_scpi` (`analyzer` | `fft` | `measure` | `shot`).

#### Sample rate (Windows exclusive)

On Windows, Audio Lab opens capture and playback in **WASAPI exclusive** mode and sets the device clock from **Source** (preferred rate). You don't need to match Playback/Recording formats in Windows Sound Control Panel.

1. On **Source**, select the interface and preferred rate (**48 kHz** for most work; 96/192 kHz if needed).
2. Click **Live** to reopen (status shows `live · exclusive · …`).
3. Start AWG or Analyzer; output opens exclusive at the same rate.

*(Linux/macOS and shared-mode Windows apps still follow the host mix rate.)*

### Calibration

Skip this unless you need accurate volt/dBV labels. Exclusive mode puts digital full scale at the DAC/ADC. You set the **hardware gain knobs** and **Max Input Level**.

#### Easy UMC202HD Setup

No meter required. Ignore Windows volume and shared-format settings.

1. Loop UMC202HD **outputs** to **inputs**.
2. On **Source**, select the UMC, pick a rate (48 or 192 kHz), and click **Live**.
3. In **AWG**, set CH1 **Sine**, **1 kHz**, Amp **2.0 Vpp**, master **100%**, **OUT On**, **Start**.
4. Set hardware **output** gain to max; set **input** gain around 12 o’clock, just short of clipping.
5. Set **Max Input Level** to **2 dBV**. Leave both hardware knobs fixed (lower AWG Amp for normal use).

#### Calibrate output to 2 dBV

1. Set hardware output gain to max (or your fixed level).
2. Run AWG CH1 **Sine**, **1 kHz**, Amp **2.0 Vpp**, master **100%**.
3. Measure output with a true-RMS meter and trim output gain to **1.26 Vrms** (**+2 dBV**), then leave fixed.

#### Calibrate input to 2 dBV

1. With output calibrated at ~1.26 Vrms, loop output to input.
2. On **Source**, set **Max Input Level** to **2 dBV** and select **Live**.
3. In **Y-T / Measure**, trim **hardware input gain** until **RMS** reads **~1.26 V** without clipping. If it clips before 1.26 V, choose a matching **Max Input Level** preset or attenuate.

#### Input sample trim

Fixes 1-sample skew between ADC channels (shows as a fat X-Y ellipse on a mono tone).

![Audio Lab Input options with Channel B trim at 0 samples](/assets/images/turntable-audio/howto-input-trim.png){: .center-image }

1. Split one output into both ADC inputs and open **X-Y**.
2. On **Source → Live**, adjust **Channel B trim** (−10 to +10 samples) until the ellipse collapses to a tight 45° line. (UCA202/UCA222 often need **−1**.)

### MCP

MCP needs Pro.

1. Enable **Tools → MCP → SERVER ON** (`http://127.0.0.1:18766/mcp`; override with `S16N_LAB_CONTROL_PORT`). For stdio-only hosts, run `s16n-audio-lab --mcp`.
2. Tools: `lab_help`, `lab_get`, `lab_measure`, `lab_set`, `lab_source`, `lab_tone`, `lab_analyzer`, `lab_scpi`, `lab_capture`.
3. `lab_tone` accepts Hz strings (`"2000"`) or presets (`1k`, `3k`, `3150`, `10k`, `sweep`, `pink`) at `0`, `-10`, or `-20` (starting it stops AWG). Analyzer uses `lab_set` (`display_mode: "analyzer"`, `analyzer_test`: `thd|imd|xtalk|dr|riaa`, `analyzer_imd`: `smpte|ccif`, `analyzer_xtalk`: `ltor|rtol`, `analyzer_riaa`: `riaa|iec`) then `lab_analyzer` (`action: "run"`). See `lab_help` for unsupported UI controls.

#### Example: MCP-driven measurement report

Example output: [DacMagic baseline, XLR, before recap (19 Dec 2026)]({{ '/assets/files/audio-lab/dacmagic-baseline-xlr-before-recap.pdf' | relative_url }}), DacMagic XLR into a Behringer UMC202HD with a 10 dB pad. The LLM wrote the report from CSV captures.

Something you can hand an agent:

> Run the Audio Lab bench test on the DacMagic, XLR into the UMC202HD, and give me an objective report as a PDF.

What that turns into:

- `lab_get` / `lab_measure` — read state, list outputs, confirm signal.
- `lab_tone` — play test tones on the chosen output.
- `lab_set` — switch display and analyzer settings.
- `lab_analyzer` — run THD, IMD, crosstalk, and dynamic range. RIAA is the phono-stage test.
- `lab_capture` — save each test as CSV in the exports folder.

#### Example: Spectrograph, then a Y-T tone check

Something you can hand an agent:

> Switch to Spectrograph, play a 2 kHz tone, wait until it is detected, show the readouts, and capture a PNG. Then switch to Y-T, change the tone to 2.5 kHz, wait until that is detected, show the readouts, capture again, and stop the tone.

What that turns into:

1. `lab_set` (`display_mode: "sg"`), `lab_tone` (`start`, `2000`, `-10`).
2. Poll `lab_measure` until `peak_hz` settles near 2000 Hz; read out values; `lab_capture` (`png`).
3. `lab_set` (`display_mode: "yt"`), `lab_tone` (`configure`, `2500`).
4. Poll `lab_measure` until `measure.freq_hz` settles near 2500 Hz; read out values; `lab_capture` (`png`).
5. `lab_tone` (`stop`).

PNG capture grabs the painted plot, so the window must be visible.
