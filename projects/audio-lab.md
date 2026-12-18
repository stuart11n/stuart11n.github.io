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

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#linux">Linux</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
  <a class="btn btn--ghost" href="https://scope.s16n.com">Free Web Version</a>
  <a class="btn btn--info" href="{{ '/projects/audio-lab/how-to/' | relative_url }}">How To</a>
  <a class="btn btn--ghost" href="#license">License</a>
</div>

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
    <button type="button" class="tabs__tab" role="tab" id="al-tab-license" aria-controls="al-panel-license" aria-selected="false">License</button>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-overview" aria-labelledby="al-tab-overview">
    <h3>Display modes</h3>
    <ul>
      <li><strong>Y-T</strong> — amplitude vs time, dual channel</li>
      <li><strong>X-Y</strong> — A vs B (Lissajous)</li>
      <li><strong>FFT</strong> — spectrum</li>
      <li><strong>Spectrograph</strong> — waterfall (time across, frequency up)</li>
      <li><strong>W&amp;F</strong> — wow and flutter, plus the demodulated wobble</li>
      <li><strong>Analyzer</strong> — THD / THD+N, IMD, crosstalk, dynamic range</li>
      <li><strong>AWG</strong> — dual-channel arbitrary waveform generator with a CRT preview</li>
    </ul>
    <h3>Input and monitoring</h3>
    <ul>
      <li><strong>Source:</strong> Live, Example, or <strong>FILE</strong> (loops a mono or stereo WAV, FLAC, or MP3 from disk), the device list, <strong>Max Input Level</strong> (dBV at 0 dBFS, remembered per device), and <strong>Channel B sample trim</strong> from −10 to +10</li>
      <li><strong>IO / Tools:</strong> playback device and digital <strong>Level</strong> for Analyzer / MCP tone; optional <strong>SCPI scope</strong> settings for a Rigol on the LAN. Everyday stimulus lives in <strong>AWG</strong> mode</li>
      <li><strong>Audio</strong> (Monitor) plays the analyzed signal through the speakers (off unless you enable it)</li>
      <li><strong>AC</strong> or <strong>DC</strong> coupling</li>
      <li>Notch filter: on/off, frequency, Q, and invert so it passes a band instead of cutting one (the plot marks S or P)</li>
      <li>The frequency ceiling follows the device’s Nyquist when the sample rate changes</li>
      <li>Settings live in the OS config folder</li>
    </ul>
    <h3>Dual channel</h3>
    <ul>
      <li><strong>A</strong> and <strong>B</strong> each have their own enable and color</li>
      <li>Vertical scales can be locked together or set independently</li>
      <li>On X-Y, <strong>X is A</strong> and <strong>Y is B</strong></li>
    </ul>
    <h3>Export</h3>
    <ul>
      <li><strong>Save PNG</strong> of the visible plot crop (Ctrl / Cmd+S)</li>
      <li><strong>Save Video</strong> writes WebM (AV1) of that same region for as long as you let it run</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-yt" aria-labelledby="al-tab-yt" hidden>
    <h3>Y-T</h3>
    <ul>
      <li>Time per division</li>
      <li><strong>Trigger:</strong> rising, falling, or either; source A or B; level; marks on the trace</li>
      <li><strong>Math:</strong> Off, A+B, A−B, A×B, A÷B</li>
      <li>Interpolation, including a sinc-style path</li>
      <li><strong>Persist</strong> sits in an accordion that starts closed: Off, Lo, Hi, or a custom CRT slot</li>
      <li>Auto scale, or set volts per division yourself</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-yt.png' | relative_url }}" alt="Audio Lab Y-T with Time / div, A/B Y, Auto scale, and the Control panel"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-xy" aria-labelledby="al-tab-xy" hidden>
    <h3>X-Y</h3>
    <ul>
      <li>Its own time window</li>
      <li>Phosphor persist</li>
      <li><strong>Phase Aid</strong> draws a line through the figure and tints it (one color in phase, another out of phase)</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-azimuth-xy.png' | relative_url }}" alt="Audio Lab X-Y with Phase Aid on a fat azimuth ellipse"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-fft" aria-labelledby="al-tab-fft" hidden>
    <h3>FFT</h3>
    <ul>
      <li>Magnitude: <strong>Linear</strong>, <strong>dB</strong>, or <strong>Pink</strong> (+3 dB/octave so real pink noise sits flat)</li>
      <li>X axis: <strong>Linear</strong> or <strong>Log</strong></li>
      <li>Averaging: Off, Low, High</li>
      <li>Interpolation: Off, Sin(x)/x, or Oversample (fills in the stroke)</li>
      <li><strong>Color grade</strong> is a DPX-style fill under the curve; the live line hides while that is on. Persist is a separate control</li>
      <li>Peak labels on or off</li>
      <li>Length shared with Spectrograph: <strong>2k, 8k, 16k, 32k</strong> (default <strong>2k</strong>)</li>
      <li>Max frequency and dB range; auto scale for level</li>
      <li>Scroll to zoom around the cursor; drag a box when cursors are off; double-click or Reset for the full span</li>
      <li>Peak-frequency readout</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-fft.png' | relative_url }}" alt="Audio Lab FFT with Magnitude dB, Log X, and Average Off"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-sg" aria-labelledby="al-tab-sg" hidden>
    <h3>Spectrograph</h3>
    <ul>
      <li>Scrolls at about <strong>25 columns a second</strong>, independent of window width and sample rate</li>
      <li>About <strong>4.5 s</strong> of main history at that rate</li>
      <li>Y axis: <strong>Linear, Log, Mel, Bark</strong></li>
      <li>Channel: <strong>Mix, Left, Right, Diff</strong></li>
      <li><strong>Sharp</strong> tightens the frequency ridges</li>
      <li>Same FFT sizes as spectrum mode</li>
      <li>Scrub strip under the plot: drag through history; scrolling pauses while you hold it</li>
      <li>Max freq, dB range, auto scale</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-sg.png' | relative_url }}" alt="Audio Lab Spectrograph with Y axis, Channel, Sharp, and the scrub overview"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-wf" aria-labelledby="al-tab-wf" hidden>
    <h3>Wow and flutter</h3>
    <ul>
      <li>Standards: <strong>DIN, JIS, NAB, CCIR, AES 2σ, Unweighted</strong></li>
      <li>Carriers: <strong>Auto, 3150, 3000, 1000 Hz</strong></li>
      <li>Eccentricity: <strong>Off, 33⅓, 45 RPM</strong></li>
      <li>Range: Auto, or fixed <strong>0.1%, 0.3%, 1%, 3%</strong></li>
      <li>Live readouts: weighted percent, wow, flutter, peak hold, carrier lock, level. Reset clears the hold</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-wf-turntable.png' | relative_url }}" alt="Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-analyzer" aria-labelledby="al-tab-analyzer" hidden>
    <h3>Analyzer</h3>
    <p>AES17-style numbers with a live spectrum. The app generates the test tone; loop that output into the USB ADC or into whatever you are measuring. The <strong>4% THD</strong>, <strong>IMD</strong>, and <strong>Crosstalk</strong> examples open this mode with nothing plugged in.</p>
    <ul>
      <li><strong>THD</strong> splits the view into <strong>THD</strong> and <strong>THD+N</strong> from 1 kHz at −1 dBFS (unweighted or A-weighted)</li>
      <li><strong>IMD</strong> is <strong>SMPTE</strong> (60 Hz + 7 kHz, 4:1) or <strong>CCIF</strong> (19 and 20 kHz; CCIF wants 44.1 kHz or higher)</li>
      <li><strong>Crosstalk:</strong> 1 kHz on one side; drive <strong>L→R</strong> or <strong>R→L</strong>; quiet channel vs driven channel in dB at 1 kHz</li>
      <li><strong>Dynamic Range</strong> (AES17): 1 kHz at −60 dBFS, notched, A-weighted noise against digital full scale</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-analyzer-thd.png' | relative_url }}" alt="Audio Lab Analyzer THD / THD+N"></p>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-analyzer-xtalk.png' | relative_url }}" alt="Audio Lab Analyzer Crosstalk L→R"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-awg" aria-labelledby="al-tab-awg" hidden>
    <h3>AWG</h3>
    <p>Dual-channel generator on the selected playback device (about <strong>0.1 Hz–20 kHz</strong>). CH1 and CH2 each get a full control column; the CRT shows a Y-T or X-Y preview of the programmed waves.</p>
    <ul>
      <li><strong>Wave:</strong> Sine, square, triangle, ramp up/down, pulse, noise, pink, DC, sinc, exp rise/fall, Gaussian, ECG</li>
      <li><strong>Mode per channel:</strong> Continuous, Modulation (AM / FM / PM / PWM / FSK), Sweep (lin or log), Burst (N-cycle or infinite)</li>
      <li>Amp (Vpp), offset, phase, duty / symmetry where the wave needs them</li>
      <li><strong>Coupling / route:</strong> frequency and amplitude couple with ½× / 1× / 2× ratio; route L/R, CH1, CH2, or Mix; master level; Align phase; Copy CH2 from CH1</li>
      <li><strong>Start</strong> / <strong>Stop</strong> on the IO output device. Output keeps running when you change display mode; Analyzer Start, MCP tone start, or Monitor on will take the DAC instead</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-measure" aria-labelledby="al-tab-measure" hidden>
    <h3>Measure and cursors</h3>
    <p>Side panels are <strong>Control, Measure, Source, Tools</strong>.</p>
    <ul>
      <li>Measure channel is <strong>A, B, or Math</strong> (Math only appears when Y-T math is on). With a SCPI scope configured, tabs <strong>1</strong> / <strong>2</strong> show the Rigol’s own measure engine after a SCPI Start</li>
      <li>Readouts: <strong>Vpp, RMS, Freq, Period, Duty, THD, Peak, Mag, Span</strong>. With cursors on you also get <strong>XA/XB/ΔX</strong> and <strong>YA/YB/ΔY</strong></li>
      <li>Cursors work on Y-T, FFT, and Spectrograph. Drag A and B; Y-T also has a Y pair. Units follow the mode</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-cursors.png' | relative_url }}" alt="Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-scpi" aria-labelledby="al-tab-scpi" hidden>
    <h3>SCPI scope</h3>
    <p>Optional parallel path to a <strong>Rigol DHO</strong> on the LAN. Set the scope IP under <strong>Tools → SCPI scope</strong> (host, port, channels). Leave the IP blank and the SCPI controls stay hidden.</p>
    <p>When configured, <strong>Analyzer</strong>, <strong>FFT</strong>, and <strong>Measure</strong> show a <strong>Start</strong> that talks to the Rigol over TCP: bandwidth limit, Normal acquire, scale, timebase, and memory, then RAW WORD on both channels. SCPI spectra paint beside Live (CH1→1, CH2→2; hues shifted from A/B). Dynamic Range uses <strong>100k</strong> memory so the audio band is not oversampled. Measure tabs <strong>1</strong> / <strong>2</strong> read the Rigol <code>:MEASure:ITEM?</code> engine (Vpp, VRMS, Freq, Period, duty) rather than PC estimates from RAW WORD. <strong>SCPI Save</strong> / <strong>SCPI Copy</strong> under the plot grab the Rigol display. USB audio capture keeps running.</p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-mcp" aria-labelledby="al-tab-mcp" hidden>
    <h3>MCP server</h3>
    <p>Off until you turn on <strong>Tools → MCP → SERVER ON</strong>. The app itself is the MCP server. Cursor, Claude, or any HTTP client on localhost can drive the lab.</p>
    <ul>
      <li>Localhost only (<code>127.0.0.1</code>), port <strong>18766</strong> unless you change it (<code>S16N_LAB_CONTROL_PORT</code>; <strong>18765</strong> is used by s16n-hud)</li>
      <li>Streamable HTTP MCP at <code>/mcp</code>, plus REST under <code>/v1/*</code></li>
      <li>Read live state, including spectrograph peak labels, Analyzer numbers, and the <code>scpi</code> snapshot</li>
      <li>Change mode, triggers, scales, filters, <code>analyzer_*</code>, and <code>scpi_*</code> settings</li>
      <li>Switch <strong>Source</strong> between live, a demo, or a WAV/FLAC/MP3 file; start, stop, or retune the MCP tone (<code>lab_tone</code>); run or stop the Analyzer stimulus</li>
      <li>Drive the Rigol path with <strong><code>lab_scpi</code></strong> (analyzer / FFT / measure / display shot)</li>
      <li>Capture the plot as <strong>PNG</strong>, or the live input as <strong>CSV</strong> / <strong>WAV</strong></li>
      <li>Tools: <code>lab_get</code>, <code>lab_set</code>, <code>lab_measure</code>, <code>lab_source</code>, <code>lab_tone</code>, <code>lab_analyzer</code>, <code>lab_scpi</code>, <code>lab_capture</code>, <code>lab_help</code></li>
      <li>Hosts that only spawn a command can use <code>s16n-audio-lab --mcp</code> (stdio bridge that forwards to the running app)</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-examples" aria-labelledby="al-tab-examples" hidden>
    <h3>Built-in examples</h3>
    <p>Chirp, 1 kHz, Harmonics, Comb, 4% THD, IMD, Crosstalk, Tape, Sweep, Lissajous, CD eye, Osci, Pink, Turntable, Hello, Aphex, Dial-up.</p>
    <p>The <a href="{{ '/projects/audio-lab/how-to/' | relative_url }}">How To</a> covers input level, the AWG, which ADC I actually use, tape-head azimuth, cartridge crosstalk, wow and flutter on tape and on a turntable, frequency response, anti-skate, and channel balance.</p>
    <h3>Example: Lissajous</h3>
    <p>X-Y on a high-frequency test tone for tape-head azimuth. You want a tight line that sits still. <strong>Phase Aid</strong> draws the chord so you are not guessing which way the ellipse is leaning.</p>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-lissajous.webm' | relative_url }}"></video>
    <h3>Example: FFT</h3>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-fft.webm' | relative_url }}"></video>
    <h3>Example: spectrograph</h3>
    <p>A face drawn as bars of frequency while the waterfall moves right to left.</p>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-spectrograph.webm' | relative_url }}"></video>
    <h3>Example: dial-up modem</h3>
    <p>The handshake, then the carrier. Probe tones show up as bars, then the data burst fills the waterfall.</p>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-dialup.webm' | relative_url }}"></video>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-license" aria-labelledby="al-tab-license" hidden>
    <h3 id="license">License</h3>
    <p>The desktop license is a <strong>$20</strong> permanent license through PayPal. Enter the email you paid with and the key in the app. Settings stay on the machine. Windows, Linux, and macOS (Apple Silicon) are supported.</p>

    <h3 id="windows">Windows</h3>
    <p>x86_64 <code>.exe</code>. No installer — run it directly.</p>
    <div class="cta-row">
      <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
    </div>

    <h3 id="linux">Linux</h3>
    <p>x86_64. Needs <strong>glibc 2.35</strong> or newer (Ubuntu 22.04, Debian 12, Fedora 36, and similar).</p>
    <p><strong>Fedora:</strong> <code>alsa-lib</code> <code>gtk3</code> <code>libxkbcommon</code> <code>libxcb</code> <code>mesa-libGL</code> <code>libX11</code></p>
    <pre><code>sudo dnf install alsa-lib gtk3 libxkbcommon libxcb mesa-libGL libX11</code></pre>
    <p><strong>Debian / Ubuntu:</strong> <code>libasound2</code> <code>libgtk-3-0</code> <code>libxkbcommon0</code> <code>libxcb-shape0</code> <code>libxcb-xfixes0</code> <code>libgl1</code> <code>libx11-6</code></p>
    <pre><code>sudo apt install libasound2 libgtk-3-0 libxkbcommon0 libxcb-shape0 libxcb-xfixes0 libgl1 libx11-6</code></pre>
    <div class="cta-row">
      <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-linux">Download for Linux</a>
    </div>

    <h3 id="macos">macOS</h3>
    <p>Apple Silicon <code>.dmg</code>. Not notarized, so Gatekeeper will stop the first launch.</p>
    <ol>
      <li>Open the image and drag <strong>s16n Audio Lab</strong> to Applications. Running it from the mount works too.</li>
      <li>When macOS says it can’t be opened, go to <strong>System Settings → Privacy &amp; Security</strong> (older macOS: <strong>System Preferences → Security &amp; Privacy</strong>).</li>
      <li>At the bottom of that page, choose <strong>Open Anyway</strong>, and confirm if it asks again.</li>
    </ol>
    <p>Control-click the app and choose <strong>Open</strong> the first time. Same result.</p>
    <div class="cta-row">
      <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-macos-arm.dmg">Download for macOS ARM</a>
    </div>
    <p><em>Note: the default window is about 1280×800 and will not go narrower than 1280.</em></p>
  </div>
</div>
