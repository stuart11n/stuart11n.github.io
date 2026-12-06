---
layout: post
title: Audio Lab
subtitle: "Scope, spectrum, wow and flutter, and a distortion meter for a USB line input."
description: >-
  Desktop scope for USB line-in: Y-T, X-Y, FFT, spectrograph, wow and flutter, and an AES17-style distortion meter. Windows, Linux, and macOS. Triggers, cursors, a notch, PNG and WebM export, and a local MCP server.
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
  - automation
card_desc: "Scope, spectrum, wow and flutter, and a distortion meter for a USB line input."
card_wide: true
---

![Audio Lab FFT color grade on the Comb demo](/assets/images/turntable-audio/scope-hero.jpg){: .center-image }

Plug a tape deck or a phono stage into a USB line input, and Audio Lab draws what that signal is doing. A normal scope trace, an X-Y picture (the one I use for head azimuth), a spectrum, a scrolling spectrograph, wow and flutter, and a distortion meter in the AES17 style: THD, IMD, crosstalk, dynamic range. Audio frequencies only. The top of the plot is half the sample rate the ADC actually opened at.

I use it on the turntable and the cassette deck. Azimuth, anti-skate, whether the wow number is the belt or a record with the hole punched off center. The built-in examples run with no gear at all, and the [web version](https://scope.s16n.com) is the same idea in a browser. Procedures for a test tape or a test record are on the [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) page.

Desktop license is **$25 / year** through PayPal. The email you paid with, and the key, go in the app. Settings stay on the machine. Windows, Linux, and macOS (Apple Silicon).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#linux">Linux</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
  <a class="btn btn--ghost" href="https://scope.s16n.com">Free Web Version</a>
  <a class="btn btn--info" href="{{ '/projects/audio-lab/how-to/' | relative_url }}">How To</a>
</div>

Default window is about 1280×800. It won't go narrower than 1280.

### Display modes

- **Y-T**, amplitude against time, two channels
- **X-Y**, A against B. Lissajous
- **FFT**, the spectrum
- **Spectrograph**, a waterfall. Time across, frequency up the screen
- **W&amp;F**, wow and flutter, plus the demodulated wobble
- **Analyzer**, THD and THD+N, IMD, crosstalk, dynamic range

### Input and monitoring

- **Source**: Live or Example, the device list, **Max Input Level** (dBV at 0 dBFS, remembered per device), and **Channel B sample trim** from −10 to +10
- **Tools**: a tone generator on the default playback device. Level, a few frequencies, Start and Stop
- **Audio** plays the trace through the speakers. Off unless you turn it on
- **AC** or **DC** coupling
- Notch. On or off, frequency, Q, and invert so it passes a band instead of cutting one. The plot marks S or P
- The frequency ceiling follows that device's Nyquist when the rate changes
- Settings sit in the OS config folder

### Dual channel

- **A** and **B** each have their own enable and a color
- Vertical scales can be locked together or set apart
- On X-Y, **X is A** and **Y is B**

### Export

- **Save PNG** of the plot, the same crop you see. Ctrl or Cmd+S
- **Save Video** writes WebM (AV1) of that same region, for as long as you let it run

### MCP server

Off until you turn on **Tools → MCP → SERVER ON**. Then Cursor, Claude, or anything that can talk HTTP on localhost can drive it.

- Localhost only. `127.0.0.1`, port **18765** unless you change it
- Read the live state, including spectrograph peak labels and the Analyzer numbers
- Change mode, triggers, scales, filters, the `analyzer_*` settings
- Flip **Source** between live and a demo. Start, stop, or retune the Tools tone
- Grab the plot as **PNG**, **CSV**, or **WAV**
- A stdio bridge ships with the app: `lab_get`, `lab_set`, `lab_measure`, `lab_source`, `lab_tone`, `lab_capture`

### Y-T

- Time per division
- **Trigger**: rising, falling, or either. Source A or B, a level, and marks on the trace
- **Math**: Off, A+B, A−B, A×B, A÷B
- Interpolation, including a sinc-style path
- **Persist** sits in an accordion that starts closed. Off, Lo, Hi, or a custom CRT slot
- Auto scale, or you set volts per division yourself

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, and the Control panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

### X-Y

- Its own time window
- Phosphor persist
- **Phase Aid** draws a line through the figure and tints it. In phase one way, out of phase the other

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

### FFT

- Magnitude: **Linear**, **dB**, or **Pink** (+3 dB/octave, so real pink noise sits flat)
- X axis: **Linear** or **Log**
- Averaging: Off, Low, High
- Interpolation: Off, Sin(x)/x, or Oversample. It just fills in the stroke
- **Color grade** is a DPX-style fill under the curve. The live line hides while that's on. Persist is a separate control
- Peak labels, on or off
- Length shared with Spectrograph: **2k, 8k, 16k, 32k**. Default is **2k**
- Max frequency and dB range. Auto scale for level
- Scroll to zoom around the cursor. Drag a box when cursors are off. Double-click or Reset for the full span
- A peak-frequency readout

![Audio Lab FFT with Magnitude dB, Log X, and Average Off](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

### Analyzer

AES17-style numbers, a live spectrum, and the readouts stick. The app makes the test tone. Loop that output into the USB ADC, or into whatever you're measuring. The **4% THD**, **IMD**, and **Crosstalk** examples open this mode with nothing plugged in.

- **THD** splits the view: **THD** and **THD+N** from 1 kHz at −1 dBFS. Unweighted or A-weighted
- **IMD** is **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 and 20 kHz). CCIF wants 44.1 kHz or higher
- **Crosstalk**: 1 kHz on one side. Drive **L→R** or **R→L**. You get the quiet channel against the driven one, in dB, at 1 kHz
- **Dynamic Range**, the AES17 way. 1 kHz at −60 dBFS, notched, A-weighted noise against digital full scale

![Audio Lab Analyzer THD / THD+N](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

![Audio Lab Analyzer Crosstalk L→R](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

### Spectrograph

- Scrolls at about **25 columns a second**, whatever the window width and sample rate are doing
- About **4.5 s** of the main history at that rate
- Y axis: **Linear, Log, Mel, Bark**
- Channel: **Mix, Left, Right, Diff**
- **Sharp** tightens the frequency ridges
- Same FFT sizes as spectrum mode
- A scrub strip under the plot. Drag through the history. Scrolling pauses while you hold it
- Max freq, dB range, auto scale

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

### Wow and flutter

- Standards: **DIN, JIS, NAB, CCIR, AES 2σ, Unweighted**
- Carriers: **Auto, 3150, 3000, 1000 Hz**
- Eccentricity: **Off, 33⅓, 45 RPM**
- Range: Auto, or a fixed **0.1%, 0.3%, 1%, 3%**
- The live numbers: weighted percent, wow, flutter, peak hold, whether the carrier locked, level. Reset clears the hold

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

### Measure and cursors

Side panels are **Control, Measure, Source, Tools**.

- Measure channel is **A, B, or Math**. Math only shows up when Y-T math is on
- Readouts: **Vpp, RMS, Freq, Period, Duty, THD, Peak, Mag, Span**. With cursors on you also get **XA/XB/ΔX** and **YA/YB/ΔY**
- Cursors work on Y-T, FFT, and Spectrograph. Drag A and B. Y-T has a Y pair too. Units follow the mode

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

### Built-in examples

Chirp, 1 kHz, Harmonics, Comb, 4% THD, IMD, Crosstalk, Tape, Sweep, Lissajous, CD eye, Osci, Pink, Turntable, Hello, Aphex, Dial-up.

The [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) covers input level, the tone generator, which ADC I actually use, tape-head azimuth, cartridge crosstalk, wow and flutter on tape and on a turntable, frequency response, anti-skate, and channel balance.

### Example: Lissajous

X-Y on a high-frequency test tone, for tape-head azimuth. You want a tight line that sits still. **Phase Aid** draws the chord so you're not guessing which way the ellipse is leaning.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-lissajous.webm' | relative_url }}">
</video>

### Example: FFT

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-fft.webm' | relative_url }}">
</video>

### Example: spectrograph

A face, drawn as bars of frequency, while the waterfall moves right to left.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-spectrograph.webm' | relative_url }}">
</video>

### Example: dial-up modem

The handshake, then the carrier. Probe tones show up as bars, and then the data burst fills the waterfall.

<video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-dialup.webm' | relative_url }}">
</video>

### Linux

x86_64. Needs **glibc 2.35** or newer (Ubuntu 22.04, Debian 12, Fedora 36, that era).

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

Apple Silicon `.dmg`. Not notarized, so Gatekeeper will stop the first launch.

1. Open the image and drag **s16n Audio Lab** to Applications. Running it from the mount works too.
2. When macOS says it can't be opened, go to **System Settings → Privacy &amp; Security** (older macOS: **System Preferences → Security &amp; Privacy**).
3. At the bottom of that page, **Open Anyway**, and confirm if it asks again.

Control-click the app and choose **Open** the first time. Same result.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-macos-arm.dmg">Download for macOS ARM</a>
</div>
