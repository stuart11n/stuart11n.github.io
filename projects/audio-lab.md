---
layout: post
title: Audio Lab
subtitle: "A desktop scope, spectrum analyzer, wow & flutter meter, and AES17-style distortion meter for USB line-in."
description: >-
  Desktop audio lab for USB line-in: Y-T and X-Y scopes, FFT, spectrograph, wow & flutter, and an AES17-style analyzer (THD, IMD, crosstalk, dynamic range). Windows, Linux, and macOS. Triggers, cursors, LP/HP filtering, file playback, PNG/WebM export, and a local MCP server.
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
card_desc: "Desktop scope, spectrum, wow & flutter, and distortion meter for USB line-in."
card_wide: true
---

![Audio Lab FFT color grade on the Comb demo](/assets/images/turntable-audio/scope-hero.jpg){: .center-image }

Plug a tape deck or phono stage into a USB line input and Audio Lab shows what that signal is doing. You get a normal scope trace, an X-Y view (I use that for head azimuth), a spectrum, a scrolling spectrograph, wow and flutter, and an AES17-style distortion meter covering THD, IMD, crosstalk, and dynamic range. It is audio-band only; the top of the plot is half the sample rate the ADC actually opened at.

I use it on the turntable and the cassette deck for azimuth, anti-skate, and figuring out whether a wow number is the belt or a record with an off-center hole. Built-in tests run with no gear attached. **FILE** on IO loops a WAV, FLAC, or MP3, streamed from disk and resampled to 48 kHz. The [web version](https://scope.s16n.com) is the same idea in a browser. Step-by-step procedures for a test tape or test record are on the [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) page.

The desktop license is a **$20** permanent license through PayPal. Enter the email you paid with and the key in the app. Settings stay on the machine. Windows, Linux, and macOS (Apple Silicon) are supported.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#linux">Linux</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
  <a class="btn btn--ghost" href="https://scope.s16n.com">Free Web Version</a>
  <a class="btn btn--info" href="{{ '/projects/audio-lab/how-to/' | relative_url }}">How To</a>
</div>

The default window is about 1280×800 and will not go narrower than 1280.

### Display modes

- **Y-T** — amplitude vs time, dual channel
- **X-Y** — A vs B (Lissajous)
- **FFT** — spectrum
- **Spectrograph** — waterfall (time across, frequency up)
- **W&amp;F** — wow and flutter, plus the demodulated wobble
- **Analyzer** — THD / THD+N, IMD, crosstalk, dynamic range

### Input and monitoring

- **IO:** **Live** or **FILE**, the device list, **Preferred rate** (Auto, 44.1, 48, 96, 192 kHz), **Max Input Level** (dBV at 0 dBFS, remembered per device), and **Channel B sample trim** from −10 to +10
- **FILE** loops a mono or stereo WAV (16, 24, or 32-bit PCM, or 32-bit float), FLAC, or MP3. A background thread decodes about two seconds ahead, so a long file stays small in memory and opens immediately
- **24 kHz** on IO: **Brickwall** is an 8th-order low-pass on the capture path, and **Cap Controls** limits Max freq and the LP/HP edges to 24 kHz. Both need a sample rate above about 53 kHz
- **Output** on the same tab picks the playback device and **Level** (0, −10, −20, −40 dB) for the tone generator and the Analyzer stimulus. The first device entry is the system default
- **Tools** holds tone frequency and Start / Stop, plus the built-in **Tests**
- **Audio** plays the analyzed signal through the speakers (off unless you enable it)
- The center chip reads **Running** or **Stopped**. Stopped freezes the trace and mutes the monitor
- **AC** or **DC** coupling
- **Filter** on Y-T, X-Y, FFT, and Spectrograph: independent **LP** and **HP**, a Q slider, and a pass/stop flip. The plot badge reads PASS or STOP
- The frequency ceiling follows the device’s Nyquist when the sample rate changes
- Settings live in the OS config folder

### Dual channel

- **A** and **B** each have their own enable and color
- Vertical scales can be locked together or set independently
- On X-Y, **X is A** and **Y is B**

### Export

- **Save** writes a PNG of the visible plot crop (Ctrl / Cmd+S). The chip flashes green briefly
- **Copy** puts that crop on the clipboard (Ctrl / Cmd+Shift+C)
- **Save Video** writes WebM (AV1 picture and Opus audio) of that same region for as long as you let it run
- The folder chip opens the export directory

### MCP server

Off until you turn on **Tools → MCP → SERVER ON**. Then Cursor, Claude, or any HTTP client on localhost can drive the lab.

- Localhost only (`127.0.0.1`), port **18766** unless `S16N_LAB_CONTROL_PORT` is set
- Read live state, including spectrograph peak labels and Analyzer numbers
- Change mode, triggers, scales, filters, and `analyzer_*` settings
- Switch the source between live, a test, or a WAV, FLAC, or MP3 path; start, stop, or retune the Tools tone
- Capture the plot as **PNG**, **CSV**, or **WAV**
- A stdio bridge ships with the app: `lab_get`, `lab_set`, `lab_measure`, `lab_source`, `lab_tone`, `lab_capture`

### Y-T

- Time per division
- **Trigger:** rising, falling, or either; source A or B; level; marks on the trace
- **Math:** Off, A+B, A−B, A×B, A÷B
- Interpolation: Off, Sin(x)/x, or Oversample. X-Y remembers its own setting. FFT follows Y-T
- **Persistence:** Off, Lo, Hi, or custom CRT slots 1–5, remembered separately from X-Y. A custom slot opens CRT tune (Persistence, Focus, Glow, Afterglow, Overexposure, Velocity). **Hi** is the long phosphor trail
- Auto scale, or set volts per division yourself

![Audio Lab Y-T with Time / div, A/B Y, and Auto scale](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

### X-Y

- Its own time window
- Its own persistence, with the same Off, Lo, Hi, and 1–5 choices
- **Phase Aid** draws a line through the figure and tints it (one color in phase, another out of phase)

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

### FFT

- Magnitude: **Linear**, **dB**, or **Pink** (+3 dB/octave so real pink noise sits flat)
- X axis: **Linear** or **Log**
- Averaging: Off, Low, High
- Interpolation follows the Y-T setting (Off, Sin(x)/x, or Oversample) and fills in the stroke
- **Color grade** is a DPX-style fill under the curve; the live line hides while that is on
- Peak labels on or off
- Length shared with Spectrograph: **2k, 8k, 16k, 32k** (default **2k**). A size that is too coarse for the open sample rate stays disabled
- Max frequency and dB range; auto scale for level
- Scroll to zoom around the cursor; drag a box when cursors are off; double-click or Reset for the full span
- Peak-frequency readout

![Audio Lab FFT with Magnitude dB, Log X, and Average Off](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

### Analyzer

AES17-style numbers with a live spectrum. The app generates the test tone; loop that output into the USB ADC or into whatever you are measuring. The **4% THD**, **IMD**, and **Crosstalk** examples open this mode with nothing plugged in.

- **THD** splits the view into **THD** and **THD+N** from 1 kHz at −1 dBFS (unweighted or A-weighted)
- **IMD** is **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 and 20 kHz; CCIF wants 44.1 kHz or higher)
- **Crosstalk:** 1 kHz on one side; drive **L→R** or **R→L**; quiet channel vs driven channel in dB at 1 kHz
- **Dynamic Range** (AES17): 1 kHz at −60 dBFS, notched, A-weighted noise against digital full scale

![Audio Lab Analyzer THD / THD+N](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

![Audio Lab Analyzer Crosstalk L→R](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

### Spectrograph

- Scrolls at about **25 columns a second**, independent of window width and sample rate
- About **4.5 s** of main history at that rate
- Y axis: **Linear, Log, Mel, Bark**
- Channel: **Mix, A, B, A−B**
- **Sharp** tightens the frequency ridges
- Same FFT sizes as spectrum mode
- Scrub strip under the plot holds about 45 s. Dragging it stops the trace; click **Running** to follow live again
- Max freq, dB range, auto scale

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

### Wow and flutter

- Standards: **DIN, JIS, NAB, CCIR, 2σ, Unw.**
- Carriers: **Auto, 3150, 3000, 1000 Hz**
- Eccentricity: **Off, 33⅓, 45 RPM**
- Range: Auto, or fixed **0.1%, 0.3%, 1%, 3%**
- Live readouts: weighted percent, wow, flutter, peak hold, carrier lock, level. **Reset hold** clears the peak

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

### Measure and cursors

Side panels are **Mode, Measure, IO, Tools**.

- Measure channel is **A, B, or Math** (Math only appears when Y-T math is on)
- Readouts: **Vpp, RMS, Freq, Period, Duty, THD, Peak, Mag, Span**. With cursors on you also get **XA/XB/ΔX** and **YA/YB/ΔY**
- Cursors work on Y-T, FFT, and Spectrograph. Drag A and B; Y-T also has a Y pair. Units follow the mode

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

### Built-in examples

Chirp, 1 kHz, Harmonics, Comb, 4% THD, IMD, Crosstalk, Tape, Azimuth, Sweep, Lissajous, CD eye, Osci, Pink, Turntable, Hello, Aphex, Dial-up.

The [How To]({{ '/projects/audio-lab/how-to/' | relative_url }}) covers input level, the tone generator, which ADC I actually use, tape-head azimuth, cartridge crosstalk, wow and flutter on tape and on a turntable, frequency response, anti-skate, and channel balance.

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

### Linux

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

Apple Silicon `.dmg`. Not notarized, so Gatekeeper will stop the first launch.

1. Open the image and drag **s16n Audio Lab** to Applications. Running it from the mount works too.
2. When macOS says it can’t be opened, go to **System Settings → Privacy &amp; Security** (older macOS: **System Preferences → Security &amp; Privacy**).
3. At the bottom of that page, choose **Open Anyway**, and confirm if it asks again.

Control-click the app and choose **Open** the first time. Same result.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-macos-arm.dmg">Download for macOS ARM</a>
</div>
