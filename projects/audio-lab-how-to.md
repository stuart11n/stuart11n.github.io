---
layout: post
title: Audio Lab How to
description: >-
  How I use Audio Lab with a USB ADC and a test tape or test record. Connections, level, the AWG, azimuth, wow and flutter, frequency response, anti-skate, channel balance, Rigol SCPI, and driving it from MCP.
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
  - cartridge azimuth
  - MCP
  - SCPI
  - Rigol
  - automation
  - AWG
  - function generator
---

These notes explain how to use [Audio Lab]({{ '/projects/audio-lab/' | relative_url }}) when you have a real deck in front of you. You need a USB line input and a reference tape or test record. By itself, the app only plays the built-in demos.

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

Audio Lab reads whatever stereo device the operating system provides. Choose a class-compliant ADC with **line** inputs. A laptop microphone is the wrong source, and so is a phone. You can also open a **FILE** source (WAV, FLAC, or MP3) instead of Live when you want to replay a capture.

- **Behringer U-Phoria UMC202HD.** These have combo jacks with a LINE pad. Set them to line mode; instrument and mic paths use the wrong gain.
- **Behringer UCA202 / UCA222.** Inexpensive RCA line-in, with no mic preamp in the path. They work well after a tape deck or phono stage. Some units need **−1 sample** on **Channel B trim** (Source tab). They can also disappear from the device list without an obvious reason. Verify yours by splitting a single output into both inputs: **X-Y** should show a straight line, not an ellipse.
- A **Focusrite Scarlett 2i2**, or any other two-input interface with a LINE pad, is fine as long as the inputs are actually switched to line.
- **48 kHz** is enough for most work. Maximum analyzable frequency follows that device’s Nyquist limit.
- On **Windows**, Audio Lab opens the interface in **WASAPI exclusive** mode. Pick the sample rate in **Source**; the app sets the device clock. You do not need to match Playback / Recording formats in the Sound Control Panel for duplex. See [Sample rate (Windows exclusive)](#sample-rate-windows-exclusive).
- A cartridge still needs a phono stage. Line-in will not apply RIAA equalization for you.

### Connections

Consumer gear (tape decks, phono stages, DACs with RCA outs) often has to feed a combo or XLR input on something like the UMC202HD. The best option is an **RCA-to-TRS** cable wired **pseudo-balanced**, with the ring and sleeve both tied to the RCA shield at the source end. The input then sees a balanced pair and rejects more hum. A plain **RCA-to-TS** (mono) cable works but picks up more hum. Avoid RCA-to-TRS cables that leave the ring unconnected, because a floating cold leg picks up noise.

### Set input level

On **Source**, set **Max Input Level** for your interface. **2 dBV** is the usual default, **1.8 dBV** for some Pro-class inputs, **+17.8 dBV** on the UMC202HD, and **+19.8 dBV** on a Scarlett 2i2. That control only affects the volt labels on screen; actual gain comes from the knob on the interface. Exclusive mode bypasses the Windows mixer, so Speakers / Microphone volume sliders are not in the path. Aim for a healthy signal with no flat-topped clipping.

A real **2 dBV** calibration is worth doing if you care about the volt numbers. Many of the adjustments below do not require it. See [Calibration](#calibration). On a UMC202HD, start with [Easy UMC202HD Setup](#easy-umc202hd-setup).

### Controls

Tabs on the right are **Control, Measure, Source, and Tools**. Knobs and channel buttons sit in the middle. Mode buttons are on the right under Control. What you see depends on the active mode: **Y-T**, **X-Y**, **W&amp;F**, **FFT**, **Spectrograph**, **Analyzer**, or **AWG**.

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, Measure, and the Y-T panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

#### Channels

Click **A** or **B** to hide that trace. At least one channel must stay visible. The color swatch next to the letter sets the trace color; click it to change it.

**X-Y** forces both channels on and labels them **X = A** and **Y = B**. **W&amp;F** only reads channel A (**In = A**). **Spectrograph** uses the **Channel** row (**Mix / A / B / A−B**) and does not hide traces the same way.

#### Auto scale, Measure, Audio, Cursors

- **Auto scale** fits the plot to the signal. While it is on, the Y knob (or dB range) is grayed out. Turn it off when A and B need the same volts per division.
- **Measure** shows Vpp, RMS, frequency, period, duty, and related readings. **THD** appears there too. Tabs select channel A or B, and the math channel when math is enabled. With a Rigol configured under Tools → SCPI scope, tabs **1** / **2** show the scope’s own measure readings after a SCPI Start.
- **Audio** plays the analyzed signal on your speakers. It starts disabled. Leave it off if you are already listening to the deck directly.
- **Cursors.** In Y-T mode you get two time cursors. In FFT and Spectrograph you get frequency cursors. Drag A and B; the deltas appear in Measure.

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

In **X-Y** mode, Cursors are replaced by **Phase Aid**, which draws a chord through the Lissajous figure. It turns green when the channels agree in phase and red once you are about 20° out.

#### Knobs

**Y-T** exposes four knobs:

- **Time / div.** Shared horizontal timebase.
- **A Y (V).** Volts per division for channel A. The padlock ties B’s Y scale to A’s.
- **B Y (V).** B’s independent scale when the lock is open.
- **Trig level.** Used under **Auto** trigger with Fall, Rise, or Both edges, on **A** or **B**.

Click the padlock (**Unlock B from A**) so B stops following A. Lock it again and B copies A’s scale. Any math channel other than Off forces the two scales back together.

![Audio Lab Y-T with B Y unlocked from A](/assets/images/turntable-audio/howto-controls-yt-unlock.png){: .center-image }

**X-Y** has one **Time / div** and one **Y (V)** knob. There is no A/B lock; A is always X and B is always Y.

![Audio Lab X-Y with Time / div, Y, Phase Aid, and X = A / Y = B](/assets/images/turntable-audio/howto-controls-xy.png){: .center-image }

**FFT** and **Spectrograph** replace time and volts with **Max freq** (up to Nyquist) and, in dB or Pink EQ modes, **dB range** (40–120 dB). FFT Linear uses the second knob as a magnitude scale. Auto scale owns the Y knob until you turn it off. Spectrograph has no Persist control. It adds **Y axis**, **Channel**, and **Sharp**.

**W&amp;F** hides the knobs. Use **Standard**, **Carrier**, **Eccentricity**, and **Range % FS** on the panel instead.

#### Coupling

**DC** preserves any DC offset. **AC** removes it so a small AC signal is not sitting on a DC rail. Coupling applies in every mode except W&amp;F, because the flutter meter needs the carrier waveform raw.

#### Notch

The panel is labeled **Notch**. Modes are **Off**, **Band-stop**, and **Band-pass**.

- **Band-stop** removes a narrow band. Presets at 50, 60, and 120 Hz target mains hum, or set **Freq** manually.
- **Band-pass** keeps one band and rejects the rest.
- **Width** sets Q. Higher Q means a narrower notch.

Notch is not available in W&amp;F mode.

![Audio Lab Notch on Band-stop at 60 Hz with Freq and Width sliders](/assets/images/turntable-audio/howto-controls-notch.png){: .center-image }

#### Persist

Persist is an accordion on Y-T, X-Y, and FFT. It starts **closed** when you open the app. The header shows what is active: **Off**, **Lo**, **Hi**, or a custom slot from 1 through 5. Open it for the preset chips; on a custom slot you also get CRT-style knobs. **Hi** is the phosphor-style trail, useful when a Lissajous figure will not sit still or you need to catch a one-off glitch. The **CD RF eye** demo is the classic example: without persist the diamond is a mess, but **Persist Hi** burns a stable image in. Spectrograph and W&amp;F do not offer Persist.

#### Magnitude, X axis, Average, Color grade

These controls apply to FFT only, above Coupling:

- **Interpolation.** Choose **Off**, **Sin(x)/x**, or **Oversample**. The same control exists on Y-T and X-Y; it smooths the displayed stroke.
- **Magnitude.** **Linear**, **dB**, or **Pink EQ** (+3 dB/octave so an ideal pink source reads flat).
- **X axis.** **Log** spans 20 Hz to max frequency, or **Linear** runs 0 to max.
- **Average.** **Off** gives an instant trace. **Low** and **High** smooth a pink curve; **High** is what I use on a test record.
- **Color grade.** Fills under the curve with a DPX-style density map, hottest where the spectrum spends the most time. The live stroke turns off while color grade is on. This is separate from **Persist**.
- **Peak labels.** Marks spectral peaks on the plot.

![Audio Lab FFT with Magnitude dB, Log X, Average Off, Max freq and dB range](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

Y-T and X-Y also offer **Display interpolation** (Off, **Sin(x)/x**, Oversample). Y-T adds **Math** (A+B, A−B, A×B, A÷B) under Persist.

#### Spectrograph

These options sit above Coupling. Time still scrolls right to left; they choose what the waterfall displays.

- **Y axis.** **Lin** (0 to max), **Log** (20 Hz to max), **Mel** (more resolution in the lows), or **Bark** (critical bands). Frequency runs up the side, not across the bottom.
- **Channel.** **Mix** (mean of A and B), **A**, **B**, or **A−B**. The difference mode uses diverging colors so imbalance stands out.
- **Sharp.** **Off** uses ordinary magnitude columns. **On** applies frequency reassignment for thinner ridges and less smear.
- **Scrub.** A **10×** overview strip under the plot holds about 45 s of history. Drag it to move the 4.5 s main window. Scrubbing pauses live scroll; **Resume** (or P) jumps back to the present.

Cursors in this mode are horizontal frequency markers. The **Hello** demo opens in this view.

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the 10× scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

#### Analyzer

**Analyzer** combines an AES17-style meter with a live spectrum. Pick a **Test**: **THD**, **IMD**, **Crosstalk**, or **Dynamic Range**. The app generates the matching stimulus tone. Loop that output into your USB ADC, or into the device under test. Measure keeps sticky rows for THD, THD+N, IMD, Xtalk, and Dynamic Range.

If **Tools → SCPI scope** has a Rigol IP, Analyzer (and FFT / Measure) also show a **Start** for a parallel SCPI acquire. Live USB audio keeps running; SCPI spectra paint beside Live. See [SCPI scope](#scpi-scope).

![Audio Lab Analyzer THD / THD+N split view on the 4% THD demo](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

- **THD.** Two panes, **THD** and **THD+N**, driven by 1 kHz at −1 dBFS. **Weighting** can be Unweighted or A-weighted.
- **IMD.** **SMPTE** (60 Hz + 7 kHz at 4:1) or **CCIF** (19 + 20 kHz; CCIF needs 44.1 kHz sample rate or higher).
- **Crosstalk.** 1 kHz on one channel. **Drive** is **L→R** or **R→L**. The reading is quiet-over-driven in dB at 1 kHz.
- **Dynamic Range.** AES17 method: 1 kHz at −60 dBFS, notched, A-weighted, referenced to digital full scale.

![Audio Lab Analyzer IMD SMPTE on the IMD demo](/assets/images/turntable-audio/howto-analyzer-imd.png){: .center-image }

The built-in **4% THD**, **IMD**, and **Crosstalk** examples open this mode with no external gear. For a cartridge, the **record** supplies the stimulus. See [Align cartridge azimuth with crosstalk](#align-cartridge-azimuth-with-crosstalk).

### Align tape-head azimuth

Use a dual-channel azimuth tone on a reference tape, usually 8, 10, or 15 kHz on both tracks. Enable **Phase Aid**; that chord is the whole point of the check. An FFT or spectrograph afterward confirms whether the mechanical adjustment actually held.

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

1. Connect the deck’s line outputs to the USB ADC. Select that device and press Start. Show **A** and **B**.
2. Play the azimuth section. Switch to **X-Y** (A is X, B is Y). Turn on auto scale and **Phase Aid**.
3. Turn the azimuth screw slowly. You want a tight line or a very thin ellipse, with the Phase Aid chord lying along it. A fat figure or one that rotates means the head is still misaligned.
4. Use **FFT** as a check. Both channels should peak at the same frequency. A wandering peak or washed-out comb means phase is still drifting. **Spectrograph** shows the same behavior over a few seconds; the two traces should hold still.

Do this after the signal path is clean and the tape is seated properly. If the tape offers a second test frequency, repeat the procedure there. The **Tape wobble** demo shows this view without a deck attached.

### Check tape wow and flutter

Play the W&amp;F section of a reference tape. Use **3.15 kHz** for DIN or CCIR, or **3 kHz** for JIS or NAB. Match the **Standard** to what is printed on the tape box: DIN, JIS, NAB, CCIR, AES 2σ, or unweighted.

![Audio Lab W&amp;F on DIN, 3150 Hz carrier, eccentricity Off](/assets/images/turntable-audio/howto-wf-tape.png){: .center-image }

1. Feed line out into the USB ADC. Select **W&amp;F** mode. The meter reads channel A only; hide B if it is noisy.
2. Play the tone. Set **Standard** to DIN or whatever the tape specifies. Set **Carrier** to 3150 (DIN / CCIR) or 3000 (JIS / NAB). Leave **Eccentricity** Off; that notch is for turntables.
3. Wait until Seek locks and the W&amp;F, wow, and flutter readings settle. Use Hold or the 5 s average if the numbers bounce.
4. Compare results with the deck’s specification. High wow (the slower component) usually points to the capstan or belt. High flutter often means scrape flutter, a bad roller, or motor cogging.

The meter should show a healthy level. If Lock never appears, the tone is too quiet or the carrier frequency is wrong.

### Check turntable wow and flutter

Use a test record with **3.15 kHz** (DIN / CCIR) or **3 kHz** (JIS / NAB). Some discs also include 1 kHz. Set **Eccentricity** to 33 or 45 to notch out once-per-revolution content from an off-center spindle hole; leave it off if you want that eccentricity included in the reading.

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

1. Connect the phono stage to the USB ADC. Select **W&amp;F** and use channel A only.
2. Play the tone at the speed printed on the disc. Set **Standard** to match the record. Set **Carrier** to 3150, 3000, or 1000 Hz as appropriate.
3. Set **Eccentricity** to 33 or 45, or Off if you want eccentricity counted in the result.
4. Wait for Seek. Speed % and RPM error appear under the main readout once the carrier is held. Use Hold or the 5 s average if the value keeps moving.
5. Compare W&amp;F, wow, and flutter with the turntable’s spec. High wow usually implicates the platter, belt, or a warped disc. High flutter more often suggests motor cogging or a dry bearing.

The **Turntable wow** demo is a 3150 Hz tone with 0.55 Hz of wow; set Eccentricity to 33 for that demo.

### Check turntable frequency response

Play pink noise from a test record through a phono stage into the ADC. Use magnitude **Pink**. For a vinyl cut I use **Log** X and **Average High** so bass and treble share the plot and the curve stops dancing.

![Audio Lab FFT on Pink EQ (demo defaults: Linear X, Average Low)](/assets/images/turntable-audio/howto-fft-pink.png){: .center-image }

1. With that input active, open **FFT** and enable both **A** and **B**.
2. Set magnitude to **Pink EQ** (+3 dB/octave) so ideal pink reads flat. For a record, switch X to **Log**, set **Average** to High, and wait for the trace to settle.
3. Play the pink band at normal tracking force. Use auto scale, or fix **dB range** so both channels share one scale.
4. A roughly flat pair reflects the cartridge, arm, and preamp after RIAA. Watch for channels that disagree, treble tilting up or down, a bass hump (arm or cartridge resonance), or a midband suck-out. Magnitude **dB** shows the raw pink slope (about −3 dB/octave) if you prefer that view.

The **Pink noise** demo starts on the same path with no record (Linear X, Average Low). Switch to Log and High for the vinyl-oriented view.

### Set turntable anti-skate

Use a tracking band on a test record. A loud 300 Hz tone is common, or a silent unmodulated groove. Set tracking force first. Watch **THD** on both channels; it should match. Use the FFT as a second opinion.

![Audio Lab Y-T of a clean 1 kHz tone on A and B, good tracking](/assets/images/turntable-audio/howto-yt-antiskate.png){: .center-image }

1. Connect the phono stage to the ADC. Enable **A** and **B** (A left, B right if you wired it that way).
2. Play the tracking band. Use **Y-T** with auto scale and Measure on. A clean tone looks like two steady sines. Mistracking shows as a spike, a collapsing edge, or hash on one channel, with **THD** jumping on that side only.
3. Check with **FFT** (dB magnitude, **Log** X, Average Off). You want one shared fundamental peak and matching harmonics. Extra broadband junk, or harmonics rising on one channel only, means that groove wall is losing contact.

![Audio Lab FFT of a 1 kHz tone plus harmonics, dB and Log X](/assets/images/turntable-audio/howto-fft-antiskate.png){: .center-image }

4. Adjust anti-skate until A and B break up together, or neither breaks up at that level. Too little anti-skate usually dirties **B** first (outer wall, right channel). Too much dirties **A** (inner wall, left). If the disc has an inner-groove band, repeat the test there; skating error is often worst near the label.

A silent groove is a cruder version of the same idea. The arm should sit still, and noise on Y-T or FFT should look similar on A and B. Do not chase a steady midband level difference with anti-skate; that is a channel balance problem.

### Align cartridge azimuth with crosstalk

Headshell twist controls how much of a left-only groove leaks into the right channel. **Analyzer → Crosstalk** measures that leak in dB at **1 kHz**; more negative is better. You need a test record with **left-only** and **right-only** bands (or vertical / lateral single-wall cuts). Set tracking force and anti-skate first.

The built-in **Crosstalk** example shows a fixed **−40 dB** L→R leak. Run it once so you know what the meter looks like before you touch a screw.

![Audio Lab Analyzer Crosstalk at −40.0 dB L→R on the Crosstalk demo](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

1. Connect the phono stage to the ADC. On **Source → Live**, select that device. Enable **A** and **B** (A left, B right if the leads match).
2. Open **Analyzer** and set **Test** to **Crosstalk**. For vinyl the **record** is the drive; do not loop the app’s stimulus into the ADC. Keep AWG / Analyzer output away from the inputs, or mute it in the room.
3. Play the **left-only** band. Set **Drive** to **L→R**. The large number is quiet-over-driven at 1 kHz (right against left). Let it settle.
4. Nudge azimuth a fraction at a time. You want the **most negative** reading (−25 dB beats −15 dB). With too little twist the quiet channel climbs; past the null it climbs again.
5. Play the **right-only** band with **Drive** = **R→L** and repeat. A good setup matches in both directions; optimizing one side alone usually hurts the other.
6. Optionally, **X-Y** with **Phase Aid** on a lateral / L+R tone should look tight once you are close. Crosstalk on the single-channel bands is the finer meter.

Cartridges and phono stages hit a noise floor. On vinyl that is often the mid −20s to −30s dB. Electronics can do better. Stop when both directions have peaked and the headshell is tight, then check channel balance; azimuth shifts midband levels slightly.

### Check cassette channel balance

Use the **400 Hz** or **1 kHz** reference on a cassette test tape, or any tone recorded equally on both tracks. Stay in the midband so this is not an azimuth test. Use **Y-T** with Auto off and compare **RMS** or **Vpp**, or match FFT peaks.

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

1. Connect deck line out to the ADC. Enable **A** and **B**.
2. Play the tone. Use **Y-T** with Auto off so both traces share a scale, or read **RMS** / **Vpp** directly. **FFT** lets you compare peak levels in dB.
3. A few tenths of a decibel is normal. About 1 dB is worth chasing via playback balance, record-level pots, or head height. If midband matches but highs do not, return to azimuth.

A commercial cassette can sanity-check a deck, but the tape itself may already be unbalanced. Do not rebuild the deck based on a bad cassette alone.

### Check turntable channel balance

Use a **1 kHz** or other midband band through the phono stage. A lateral / L+R tone is better because both walls are driven equally. Use the same **Y-T** setup as the cassette check: Auto off, **RMS** / **Vpp**, or FFT.

1. Select that input. Enable **A** and **B**.
2. Play at normal tracking force. Use **Y-T** with Auto off, or read **RMS** / **Vpp**. In **FFT**, both traces’ peaks should line up.
3. A few tenths of a dB is normal cartridge scatter. A steady 1 dB or more suggests the cartridge, wiring, or phono stage. Anti-skate will not fix a pure level offset. If only the highs disagree, check azimuth and the frequency-response section above.

Pink-noise FFT (Pink EQ, **Log** X, Average High) shows the same imbalance across the band when you do not have a dedicated 1 kHz cut.

### AWG

**AWG** mode is the dual-channel generator on the **IO playback** device. Use it as a known signal into loopback, a tape deck’s record path, or another ADC. It does not change live input gain. Output keeps running if you switch to Y-T / FFT / etc.; Analyzer Start, MCP `lab_tone`, or Monitor on will take the DAC instead.

- **CH1 / CH2** side by side: wave, frequency, amplitude (Vpp), offset, phase, Cont / Mod / Sweep / Burst, OUT On, and invert.
- Waves include sine, square, triangle, ramps, pulse, noise, pink, DC, sinc, exponentials, Gaussian, and ECG.
- Shared **coupling / route** (freq and amp couple, L/R / CH1 / CH2 / Mix), master level, Align phase, and Copy CH2.
- CRT preview is **Y-T** or **X-Y**.
- **Start** / **Stop** on the selected output device.

For a simple 1 kHz loopback tone: AWG → CH1 **Sine**, **1000 Hz**, Amp near **2.0 Vpp** for full scale (or lower for headroom), **OUT On**, **Start**. Analyzer still uses the Source/IO **Level** chips (**0 / −10 / −20 dB**) for its own stimulus.

**Tools** holds demos, MCP, and **SCPI scope** (optional Rigol DHO host / port / channels; leave the IP blank to hide SCPI controls elsewhere).

### SCPI scope

Use this when you want the Rigol on the bench to run the same Analyzer / FFT / Measure path in parallel with USB Live.

1. On **Tools → SCPI scope**, enter the Rigol’s LAN IP (and port if it is not the default). Pick which scope channels map to A and B.
2. Open **Analyzer**, **FFT**, or **Measure**. A **Start** appears once the host is set.
3. **Start** configures BW limit, Normal acquire, scale, timebase, and memory, then reads RAW WORD on both channels. Spectra paint beside Live (CH1→1, CH2→2). Dynamic Range uses **100k** memory.
4. In **Measure**, tabs **1** / **2** are the Rigol `:MEASure` readings (Vpp, VRMS, Freq, Period, duty), not PC estimates from the waveform dump.
5. **SCPI Save** / **SCPI Copy** under the plot grab the Rigol display over SCPI. USB capture is undisturbed.

Agents can set `scpi_host` / `scpi_port` / channels with **`lab_set`**, then call **`lab_scpi`** (`action: "start"`, `kind: "analyzer"` | `"fft"` | `"measure"` | `"shot"`).

#### Sample rate (Windows exclusive)

On Windows, Live capture and AWG / Analyzer / Monitor output open in **WASAPI exclusive** mode. Exclusive mode sets the endpoint clock to the rate you pick in **Source** (preferred rate). Capture and playback on the same USB box therefore share one clock without hand-editing **Playback** and **Recording → Advanced** in the Sound Control Panel.

1. In Audio Lab, open **Source**, select the USB interface, and choose a preferred rate (**48 kHz** covers almost everything on this page; use 96 or 192 only if you need the bandwidth).
2. Click **Live** (or restart Live) so capture reopens at that rate. Status should show something like `live · exclusive · …`.
3. Start AWG or Analyzer. Output opens exclusive at the same rate as capture.

Windows shared-format matching still matters for other apps that use shared mode, and for Linux / macOS hosts that follow the device mix rate. It is not part of the Audio Lab duplex path on Windows.

### Calibration

A **2 dBV** calibration makes volt and dBV labels match a known line level. Do it when you are setting gains or verifying a meter. You can skip it for azimuth and anti-skate work. Exclusive mode already puts digital full scale at the DAC and ADC; the remaining work is the **hardware gain knobs** and Audio Lab’s **Max Input Level** (volt labels).

#### Easy UMC202HD Setup

This path gives a usable **2 dBV** calibration without an extra meter. Skip Windows Speakers / Microphone volume and the Sound Control Panel shared format — exclusive mode bypasses both.

1. Patch the UMC202HD **inputs** to its **outputs**.
2. In Audio Lab, select the UMC on **Source**, pick a preferred rate (48 or 192 kHz), and click **Live**.
3. Open **AWG**, set CH1 to **Sine** at **1 kHz**, Amp **2.0 Vpp**, master **100%**, **OUT On**, and press **Start**.
4. On the UMC202HD, set **output** gain to maximum. Set **input** gain around 12 o’clock, just short of clipping.
5. In Audio Lab, set **Max Input Level** to **2 dBV**.

Leave those hardware gains fixed afterward. For everyday tones, drop AWG Amp (or master) so you are not slamming the deck. If you have a true-RMS voltmeter, the two sections below are a more rigorous check.

#### Calibrate output to 2 dBV

AWG Amp **2.0 Vpp** at master **100%** is digital full scale at the DAC (exclusive mode; no Windows mixer in the path). Analog level still depends on the interface knob. Measure the line output with an RMS meter and aim for **+2 dBV**.

1. Set interface **output gain to max**, or to the fixed line-out level you will always use.
2. In **AWG**, CH1 **Sine**, **1 kHz**, Amp **2.0 Vpp**, master **100%**, **OUT On**, **Start**.
3. Measure the analog output. **+2 dBV** is **1.259 Vrms**, about **1.26 V**.
4. If the meter already reads ~1.26 Vrms, you are done. Otherwise trim output gain until it does, then leave that gain fixed so full-scale AWG always means +2 dBV.

After calibration, use a lower Amp or master for normal work. Full-scale tones into a deck are how you get flat-topped recordings on tape.

#### Calibrate input to 2 dBV

**Max Input Level** answers “what dBV corresponds to 0 dBFS on this ADC?” It scales Y-T and Measure volt labels. It does not move the hardware input knob, and exclusive mode ignores the Windows recording slider.

1. Complete the output calibration above. Run AWG at Amp **2.0 Vpp**, **1 kHz**, with ~1.26 Vrms on the meter.
2. On **Source**, set **Max Input Level** to **2 dBV**. Select **Live** on the USB ADC.
3. Loop the output into the input. Keep AWG running at that full-scale 1 kHz tone.
4. Open **Y-T** and **Measure**, and read **RMS**. Trim the **hardware input gain** until **RMS** reads about **1.26 V** and the sine is not flat-topped. With **Max Input Level** at **2 dBV**, that means loopback sits at digital full scale and input cal matches output cal.

If you cannot reach 1.26 Vrms without clipping, the pad’s full scale is below +2 dBV. Pick another **Max Input Level** preset that matches what you measured, or attenuate the loopback.

#### Input sample trim

Some USB ADCs deliver channel B one sample late or early relative to A. On a mono tone that looks like a fat X-Y ellipse, or A and B that refuse to stack on Y-T, even when the source is truly one signal.

![Audio Lab Input options with Channel B trim at 0 samples](/assets/images/turntable-audio/howto-input-trim.png){: .center-image }

1. On **Source**, select the USB device and **Live**.
2. **Channel B trim** ranges from −10 to +10 samples. **0** is no shift; positive delays B, negative advances B. **Reset trim** returns to 0.
3. Split one output into **both** ADC inputs. In **X-Y**, a match is a tight 45° line; an open ellipse means skew. Adjust trim until the ellipse collapses.

UCA202 and UCA222 units often want **−1**, but verify on your hardware. Most other interfaces stay at 0. The reliable test is always one output into both inputs.

### MCP

An agent (Cursor, Claude Desktop, Claude Code) or any HTTP client on localhost can drive the app. The full feature list is on the [product page]({{ '/projects/audio-lab/#mcp-server' | relative_url }}).

1. Start the desktop app. Open **Tools**, then **MCP → SERVER ON**. The app listens on `127.0.0.1:18766` (override with `S16N_LAB_CONTROL_PORT`; **18765** is s16n-hud). MCP is at `/mcp`.
2. Point Cursor or Claude Code at `http://127.0.0.1:18766/mcp`, or launch `s16n-audio-lab --mcp` for hosts that only speak stdio. Tools: `lab_help`, `lab_get`, `lab_measure`, `lab_set`, `lab_source`, `lab_tone`, `lab_analyzer`, `lab_scpi`, `lab_capture`.
3. Loop the MCP tone or AWG into the ADC, or use a live, demo, or file source, so frequency measurements can lock. UI stimulus is **AWG**; agents still use **`lab_tone`** for a simple tone (starting it stops AWG).

Custom frequencies are plain Hz strings (`"2000"`, `"2500"`). Presets work too (`1k`, `3k`, `3150`, `10k`, `sweep`, `pink`). Levels: `0`, `-10`, `-20`. For Analyzer mode use `display_mode: "analyzer"`, `analyzer_test` (`thd`, `imd`, `xtalk`, `dr`), `analyzer_imd` (`smpte`, `ccif`), and `analyzer_xtalk` (`ltor`, `rtol`), then **`lab_analyzer`** with `action: "run"` (optional `wait_ms`). Open AWG with `display_mode: "awg"`. File input: **`lab_source`** with `mode: "wav"` | `"flac"` | `"mp3"` | `"file"` and an absolute `path`. Rigol: set `scpi_host` via **`lab_set`**, then **`lab_scpi`**. `lab_help` lists what MCP still cannot do (video, colours, math, CRT, deep FFT/SG/W&F / AWG knobs).

#### Example: MCP-driven measurement report

An agent can run a full AES17-style session over MCP — switch Analyzer tests, start the tone or AWG, call `lab_measure` / `lab_analyzer` / `lab_capture`, and write the numbers up as a PDF. [Cambridge Audio Azur DacMagic · measurement report · 18 Dec 2026]({{ '/assets/files/audio-lab/dacmagic-measurement-report-18-dec.pdf' | relative_url }}) is one such report: DacMagic digital out into a Behringer UMC202HD, with THD / THD+N, SMPTE and CCIF IMD, crosstalk, AES17 dynamic range, idle noise, hum, and frequency response, mixing Audio Lab’s Analyzer figures with offline calculations from raw captures. Report generation is provided by the LLM, not by Audio Lab. For the RCA → combo/XLR wiring that keeps hum down, see [Connections](#connections).

Something you can hand an agent:

> Run the Audio Lab bench test on the DacMagic, XLR into the UMC202HD, and give me an objective report as a PDF.

What that turns into:

- **`lab_get`** and **`lab_measure`**: read the current state, list the output devices, and confirm the signal arrives.
- **`lab_tone`**: play the test tones on the chosen output.
- **`lab_set`**: switch the display and analyzer test settings.
- **`lab_analyzer`**: run THD, IMD, crosstalk and dynamic range, and let each settle.
- **`lab_capture`**: save each test as a CSV in the exports folder.

#### Example: Spectrograph, then a Y-T tone check

Something you can hand an agent:

> Switch to Spectrograph, play a 2 kHz tone, wait until it is detected, show the readouts, and capture a PNG. Then switch to Y-T, change the tone to 2.5 kHz, wait until that is detected, show the readouts, capture again, and stop the tone.

What that turns into:

1. **`lab_set`**, `display_mode: "sg"`. Optionally `sg_peak_labels: true`.
2. **`lab_tone`**, `action: "start"`, `freq: "2000"`, `level: "-10"` (or `"0"` if you've got the headroom).
3. Poll **`lab_measure`** until the tone shows. On Spectrograph, check `sg_peak_labels` / `peak_hz` near **2000 Hz**. On Y-T or FFT, use `measure.freq_hz` with `measure.valid_freq`.
4. Call **`lab_measure`** again and report Vpp, RMS, freq, and peaks.
5. **`lab_capture`**, `format: "png"`.
6. **`lab_set`**, `display_mode: "yt"`.
7. **`lab_tone`**, `action: "configure"`, `freq: "2500"`. The tone keeps running.
8. Poll **`lab_measure`** until frequency settles near **2500 Hz**.
9. **`lab_measure`** for the readouts, then **`lab_capture`** with `format: "png"`.
10. **`lab_tone`**, `action: "stop"`.

PNG capture grabs the painted plot, so the app window needs to be visible. If `lab_*` calls return connection refused, MCP is off or the app is not running.