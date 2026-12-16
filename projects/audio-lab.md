---
layout: post
title: Audio Lab
subtitle: "A desktop scope, spectrum analyzer, dual-channel AWG, wow & flutter meter, and AES17-style distortion meter for USB line-in."
description: >-
  Desktop audio lab for USB line-in: Y-T and X-Y scopes, FFT, spectrograph, dual-channel AWG (waveforms, mod, sweep, burst), wow & flutter, and an AES17-style analyzer (THD, IMD, crosstalk, dynamic range). Optional Rigol SCPI parallel path. Windows, Linux, and macOS. Triggers, cursors, notch filtering, PNG/WebM export, file sources, and a local MCP server.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/
homepage: true
homepage_order: 25
tags:
  - project
  - audio
  - software
keywords:
  - audio analyzer
  - USB audio analyzer
  - oscilloscope
  - spectrum analyzer
  - FFT
  - spectrograph
  - spectrogram
  - Lissajous
  - X-Y scope
  - wow and flutter
  - wow flutter meter
  - DIN wow flutter
  - JIS NAB CCIR
  - THD
  - THD+N
  - IMD
  - SMPTE
  - CCIF
  - crosstalk
  - dynamic range
  - AES17
  - distortion
  - frequency response
  - signal analyzer
  - noise
  - measure audio
  - tape deck
  - cassette
  - reel to reel
  - analogue
  - turntable
  - head azimuth
  - cartridge azimuth
  - NAK T100
  - audio lab
  - desktop
  - windows
  - macos
  - linux
  - MCP
  - SCPI
  - Rigol
  - automation
  - AWG
  - function generator
  - arbitrary waveform
card_desc: "Desktop scope, spectrum, dual-channel AWG, wow & flutter, and distortion meter for USB line-in."
card_wide: true
---

![Audio Lab FFT color grade on the Comb demo](/assets/images/turntable-audio/scope-hero.jpg){: .center-image }

Plug a tape deck or phono stage into a USB line input and Audio Lab shows what that signal is doing. You get a normal scope trace, an X-Y view (I use that for head azimuth), a spectrum, a scrolling spectrograph, a dual-channel AWG on the same CRT, wow and flutter, and an AES17-style distortion meter covering THD, IMD, crosstalk, and dynamic range. It is audio-band only; the top of the plot is half the sample rate the ADC actually opened at.

I use it on the turntable and the cassette deck for azimuth, anti-skate, and figuring out whether a wow number is the belt or a record with an off-center hole. Built-in examples run with no gear attached, and the [web version](https://scope.s16n.com) is the same idea in a browser. Step-by-step procedures for a test tape or test record are on the [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) page.

The desktop license is a **$20** permanent license through PayPal. Enter the email you paid with and the key in the app. Settings stay on the machine. Windows, Linux, and macOS (Apple Silicon) are supported.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#linux">Linux</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
  <a class="btn btn--ghost" href="https://scope.s16n.com">Free Web Version</a>
  <a class="btn btn--info" href="{{ '/projects/audio-lab/how-to/' | relative_url }}">How To</a>
</div>

The default window is about 1280×800 and will not go narrower than 1280.

<div class="tabs" data-tabs>
  <div class="tabs__list" role="tablist" aria-label="Audio Lab features">
    <button type="button" class="tabs__tab" role="tab" id="al-tab-overview" aria-controls="al-panel-overview" aria-selected="true">Overview</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-yt" aria-controls="al-panel-yt" aria-selected="false">Y-T</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-xy" aria-controls="al-panel-xy" aria-selected="false">X-Y</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-fft" aria-controls="al-panel-fft" aria-selected="false">FFT</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-sg" aria-controls="al-panel-sg" aria-selected="false">Spectrograph</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-wf" aria-controls="al-panel-wf" aria-selected="false">W&amp;F</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-analyzer" aria-controls="al-panel-analyzer" aria-selected="false">Analyzer</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-awg" aria-controls="al-panel-awg" aria-selected="false">AWG</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-measure" aria-controls="al-panel-measure" aria-selected="false">Measure</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-scpi" aria-controls="al-panel-scpi" aria-selected="false">SCPI</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-mcp" aria-controls="al-panel-mcp" aria-selected="false">MCP</button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-examples" aria-controls="al-panel-examples" aria-selected="false">Examples</button>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-overview" aria-labelledby="al-tab-overview" markdown="1">

### Display modes

- **Y-T** — amplitude vs time, dual channel
- **X-Y** — A vs B (Lissajous)
- **FFT** — spectrum
- **Spectrograph** — waterfall (time across, frequency up)
- **W&amp;F** — wow and flutter, plus the demodulated wobble
- **Analyzer** — THD / THD+N, IMD, crosstalk, dynamic range
- **AWG** — dual-channel arbitrary waveform generator with a CRT preview

### Input and monitoring

- **Source:** Live, Example, or **FILE** (loops a mono or stereo WAV, FLAC, or MP3 from disk), the device list, **Max Input Level** (dBV at 0 dBFS, remembered per device), and **Channel B sample trim** from −10 to +10
- **IO / Tools:** playback device and digital **Level** for Analyzer / MCP tone; optional **SCPI scope** settings for a Rigol on the LAN. Everyday stimulus lives in **AWG** mode
- **Audio** (Monitor) plays the analyzed signal through the speakers (off unless you enable it)
- **AC** or **DC** coupling
- Notch filter: on/off, frequency, Q, and invert so it passes a band instead of cutting one (the plot marks S or P)
- The frequency ceiling follows the device’s Nyquist when the sample rate changes
- Settings live in the OS config folder

### Dual channel

- **A** and **B** each have their own enable and color
- Vertical scales can be locked together or set independently
- On X-Y, **X is A** and **Y is B**

### Export

- **Save PNG** of the visible plot crop (Ctrl / Cmd+S)
- **Save Video** writes WebM (AV1) of that same region for as long as you let it run

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-yt" aria-labelledby="al-tab-yt" hidden markdown="1">

### Y-T

- Time per division
- **Trigger:** rising, falling, or either; source A or B; level; marks on the trace
- **Math:** Off, A+B, A−B, A×B, A÷B
- Interpolation, including a sinc-style path
- **Persist** sits in an accordion that starts closed: Off, Lo, Hi, or a custom CRT slot
- Auto scale, or set volts per division yourself

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, and the Control panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-xy" aria-labelledby="al-tab-xy" hidden markdown="1">

### X-Y

- Its own time window
- Phosphor persist
- **Phase Aid** draws a line through the figure and tints it (one color in phase, another out of phase)

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-fft" aria-labelledby="al-tab-fft" hidden markdown="1">

### FFT

- Magnitude: **Linear**, **dB**, or **Pink** (+3 dB/octave so real pink noise sits flat)
- X axis: **Linear** or **Log**
- Averaging: Off, Low, High
- Interpolation: Off, Sin(x)/x, or Oversample (fills in the stroke)
- **Color grade** is a DPX-style fill under the curve; the live line hides while that is on. Persist is a separate control
- Peak labels on or off
- Length shared with Spectrograph: **2k, 8k, 16k, 32k** (default **2k**)
- Max frequency and dB range; auto scale for level
- Scroll to zoom around the cursor; drag a box when cursors are off; double-click or Reset for the full span
- Peak-frequency readout

![Audio Lab FFT with Magnitude dB, Log X, and Average Off](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-sg" aria-labelledby="al-tab-sg" hidden markdown="1">

### Spectrograph

- Scrolls at about **25 columns a second**, independent of window width and sample rate
- About **4.5 s** of main history at that rate
- Y axis: **Linear, Log, Mel, Bark**
- Channel: **Mix, Left, Right, Diff**
- **Sharp** tightens the frequency ridges
- Same FFT sizes as spectrum mode
- Scrub strip under the plot: drag through history; scrolling pauses while you hold it
- Max freq, dB range, auto scale

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-wf" aria-labelledby="al-tab-wf" hidden markdown="1">

### Wow and flutter

- Standards: **DIN, JIS, NAB, CCIR, AES 2σ, Unweighted**
- Carriers: **Auto, 3150, 3000, 1000 Hz**
- Eccentricity: **Off, 33⅓, 45 RPM**
- Range: Auto, or fixed **0.1%, 0.3%, 1%, 3%**
- Live readouts: weighted percent, wow, flutter, peak hold, carrier lock, level. Reset clears the hold

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-analyzer" aria-labelledby="al-tab-analyzer" hidden markdown="1">

### Analyzer

AES17-style numbers with a live spectrum. The app generates the test tone; loop that output into the USB ADC or into whatever you are measuring. The **4% THD**, **IMD**, and **Crosstalk** examples open this mode with nothing plugged in.

- **THD** splits the view into **THD** and **THD+N** from 1 kHz at −1 dBFS (unweighted or A-weighted)
- **IMD** is **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 and 20 kHz; CCIF wants 44.1 kHz or higher)
- **Crosstalk:** 1 kHz on one side; drive **L→R** or **R→L**; quiet channel vs driven channel in dB at 1 kHz
- **Dynamic Range** (AES17): 1 kHz at −60 dBFS, notched, A-weighted noise against digital full scale

![Audio Lab Analyzer THD / THD+N](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

![Audio Lab Analyzer Crosstalk L→R](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-awg" aria-labelledby="al-tab-awg" hidden markdown="1">

### AWG

Dual-channel generator on the selected playback device (about **0.1 Hz–20 kHz**). CH1 and CH2 each get a full control column; the CRT shows a Y-T or X-Y preview of the programmed waves.

- **Wave:** Sine, square, triangle, ramp up/down, pulse, noise, pink, DC, sinc, exp rise/fall, Gaussian, ECG
- **Mode per channel:** Continuous, Modulation (AM / FM / PM / PWM / FSK), Sweep (lin or log), Burst (N-cycle or infinite)
- Amp (Vpp), offset, phase, duty / symmetry where the wave needs them
- **Coupling / route:** frequency and amplitude couple with ½× / 1× / 2× ratio; route L/R, CH1, CH2, or Mix; master level; Align phase; Copy CH2 from CH1
- **Start** / **Stop** on the IO output device. Output keeps running when you change display mode; Analyzer Start, MCP tone start, or Monitor on will take the DAC instead

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-measure" aria-labelledby="al-tab-measure" hidden markdown="1">

### Measure and cursors

Side panels are **Control, Measure, Source, Tools**.

- Measure channel is **A, B, or Math** (Math only appears when Y-T math is on). With a SCPI scope configured, tabs **1** / **2** show the Rigol’s own measure engine after a SCPI Start
- Readouts: **Vpp, RMS, Freq, Period, Duty, THD, Peak, Mag, Span**. With cursors on you also get **XA/XB/ΔX** and **YA/YB/ΔY**
- Cursors work on Y-T, FFT, and Spectrograph. Drag A and B; Y-T also has a Y pair. Units follow the mode

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-scpi" aria-labelledby="al-tab-scpi" hidden markdown="1">

### SCPI scope

Optional parallel path to a **Rigol DHO** on the LAN. Set the scope IP under **Tools → SCPI scope** (host, port, channels). Leave the IP blank and the SCPI controls stay hidden.

When configured, **Analyzer**, **FFT**, and **Measure** show a **Start** that talks to the Rigol over TCP: bandwidth limit, Normal acquire, scale, timebase, and memory, then RAW WORD on both channels. SCPI spectra paint beside Live (CH1→1, CH2→2; hues shifted from A/B). Dynamic Range uses **100k** memory so the audio band is not oversampled. Measure tabs **1** / **2** read the Rigol `:MEASure:ITEM?` engine (Vpp, VRMS, Freq, Period, duty) rather than PC estimates from RAW WORD. **SCPI Save** / **SCPI Copy** under the plot grab the Rigol display. USB audio capture keeps running.

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-mcp" aria-labelledby="al-tab-mcp" hidden markdown="1">

### MCP server

Off until you turn on **Tools → MCP → SERVER ON**. The app itself is the MCP server. Cursor, Claude, or any HTTP client on localhost can drive the lab.

- Localhost only (`127.0.0.1`), port **18766** unless you change it (`S16N_LAB_CONTROL_PORT`; **18765** is used by s16n-hud)
- Streamable HTTP MCP at `/mcp`, plus REST under `/v1/*`
- Read live state, including spectrograph peak labels, Analyzer numbers, and the `scpi` snapshot
- Change mode, triggers, scales, filters, `analyzer_*`, and `scpi_*` settings
- Switch **Source** between live, a demo, or a WAV/FLAC/MP3 file; start, stop, or retune the MCP tone (`lab_tone`); run or stop the Analyzer stimulus
- Drive the Rigol path with **`lab_scpi`** (analyzer / FFT / measure / display shot)
- Capture the plot as **PNG**, or the live input as **CSV** / **WAV**
- Tools: `lab_get`, `lab_set`, `lab_measure`, `lab_source`, `lab_tone`, `lab_analyzer`, `lab_scpi`, `lab_capture`, `lab_help`
- Hosts that only spawn a command can use `s16n-audio-lab --mcp` (stdio bridge that forwards to the running app)

  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-examples" aria-labelledby="al-tab-examples" hidden markdown="1">

### Built-in examples

Chirp, 1 kHz, Harmonics, Comb, 4% THD, IMD, Crosstalk, Tape, Sweep, Lissajous, CD eye, Osci, Pink, Turntable, Hello, Aphex, Dial-up.

The [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) covers input level, the AWG, which ADC I actually use, tape-head azimuth, cartridge crosstalk, wow and flutter on tape and on a turntable, frequency response, anti-skate, and channel balance.

### Example: Lissajous

X-Y on a high-frequency test tone for tape-head azimuth. You want a tight line that sits still. **Phase Aid** draws the chord so you are not guessing which way the ellipse is leaning.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-lissajous.webm' | relative_url }}">
</video>

### Example: FFT

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-fft.webm' | relative_url }}">
</video>

### Example: spectrograph

A face drawn as bars of frequency while the waterfall moves right to left.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-spectrograph.webm' | relative_url }}">
</video>

### Example: dial-up modem

The handshake, then the carrier. Probe tones show up as bars, then the data burst fills the waterfall.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-dialup.webm' | relative_url }}">
</video>

  </div>
</div>

### Linux
{:#linux}

x86_64. Needs **glibc 2.35** or newer (Ubuntu 22.04, Debian 12, Fedora 36, and similar).

**Fedora:** `alsa-lib` `gtk3` `libxkbcommon` `libxcb` `mesa-libGL` `libX11`

```
sudo dnf install alsa-lib gtk3 libxkbcommon libxcb mesa-libGL libX11
```

**Debian / Ubuntu:** `libasound2` `libgtk-3-0` `libxkbcommon0` `libxcb-shape0` `libxcb-xfixes0` `libgl1` `libx11-6`

```
sudo apt install libasound2 libgtk-3-0 libxkbcommon0 libxcb-shape0 libxcb-xfixes0 libgl1 libx11-6
```

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-linux">Download for Linux</a>
</div>

### macOS
{:#macos}

Apple Silicon `.dmg`. Not notarized, so Gatekeeper will stop the first launch.

1. Open the image and drag **s16n Audio Lab** to Applications. Running it from the mount works too.
2. When macOS says it can’t be opened, go to **System Settings → Privacy &amp; Security** (older macOS: **System Preferences → Security &amp; Privacy**).
3. At the bottom of that page, choose **Open Anyway**, and confirm if it asks again.

Control-click the app and choose **Open** the first time. Same result.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-macos-arm.dmg">Download for macOS ARM</a>
</div>
