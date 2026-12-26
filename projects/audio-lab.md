---
layout: post
title: Audio Lab
subtitle: "Turn your PC into an audio analyzer for testing, measurement, diagnosis and repair."
description: >-
  Desktop audio lab for USB line-in: Y-T and X-Y scopes, FFT, spectrograph, dual-channel AWG (waveforms, mod, sweep, burst), wow & flutter, and an AES17-style analyzer (THD, IMD, crosstalk, dynamic range, RIAA). Optional Rigol SCPI parallel path. Windows, Linux, and macOS. Triggers, cursors, notch filtering, PNG/WebM export, file sources, and a local MCP server.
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
  - RIAA
  - AES17
  - distortion
  - frequency response
  - frequency sweep
  - test record
  - cartridge loading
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
card_desc: "Scope, spectrum, AWG, and distortion checks from a USB input."
card_wide: true
---

![Audio Lab FFT color grade on the Comb demo](/assets/images/turntable-audio/scope-hero.jpg){: .center-image }

Windows, Linux, and macOS Apple Silicon.

The [scope](#yt) and [TEST](#test) LP and CD checkup are free. See [Pro License]({{ '/projects/audio-lab/guide/pro/' | relative_url }}) for the $49 upgrade.

<div class="cta-row">
  <a class="btn btn--primary" href="{{ '/projects/audio-lab/guide/install/' | relative_url }}">Download</a>
  <a class="btn btn--info" href="{{ '/projects/audio-lab/guide/' | relative_url }}">User Guide</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/guide/pro/' | relative_url }}">Pro License</a>
</div>

<div class="tabs tabs--tiles" data-tabs>
  <div class="tabs__list" role="tablist" aria-label="Audio Lab features">
    <button type="button" class="tabs__tab" role="tab" id="al-tab-overview" aria-controls="al-panel-overview" aria-selected="true">
      <img src="{{ '/assets/images/turntable-audio/scope-hero.jpg' | relative_url }}" alt="" draggable="false">
      <span>Overview</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-yt" aria-controls="al-panel-yt" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-controls-yt.png' | relative_url }}" alt="" draggable="false">
      <span>Y-T</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-xy" aria-controls="al-panel-xy" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-controls-xy.png' | relative_url }}" alt="" draggable="false">
      <span>X-Y</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-fft" aria-controls="al-panel-fft" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-controls-fft.png' | relative_url }}" alt="" draggable="false">
      <span>FFT</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-sg" aria-controls="al-panel-sg" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-controls-sg.png' | relative_url }}" alt="" draggable="false">
      <span>Spectrograph</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-wf" aria-controls="al-panel-wf" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-wf-turntable.png' | relative_url }}" alt="" draggable="false">
      <span>W&amp;F</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-analyzer" aria-controls="al-panel-analyzer" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-analyzer-thd.png' | relative_url }}" alt="" draggable="false">
      <span>Analyzer</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-sweep" aria-controls="al-panel-sweep" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-analyzer-sweep.png' | relative_url }}" alt="" draggable="false">
      <span>Sweep</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-awg" aria-controls="al-panel-awg" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-awg-controls.png' | relative_url }}" alt="" draggable="false">
      <span>AWG</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-diag" aria-controls="al-panel-diag" aria-selected="false" data-tab="test" data-tab-alias="report diag">
      <img src="{{ '/assets/images/turntable-audio/howto-test-gen.png' | relative_url }}" alt="" draggable="false">
      <span>TEST</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-measure" aria-controls="al-panel-measure" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-controls-cursors.png' | relative_url }}" alt="" draggable="false">
      <span>Measure</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-scpi" aria-controls="al-panel-scpi" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-tools-scpi.png' | relative_url }}" alt="" draggable="false">
      <span>SCPI</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-mcp" aria-controls="al-panel-mcp" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/howto-tools-mcp.png' | relative_url }}" alt="" draggable="false">
      <span>MCP</span>
    </button>
    <button type="button" class="tabs__tab" role="tab" id="al-tab-examples" aria-controls="al-panel-examples" aria-selected="false">
      <img src="{{ '/assets/images/turntable-audio/scope-hero.jpg' | relative_url }}" alt="" draggable="false">
      <span>Examples</span>
    </button>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-overview" aria-labelledby="al-tab-overview">
    <h3>Display modes</h3>
    <ul>
      <li><strong>Y-T</strong> — dual-channel amplitude vs time</li>
      <li><strong>X-Y</strong> — A vs B (Lissajous)</li>
      <li><strong>FFT</strong> — spectrum</li>
      <li><strong>Spectrograph</strong> — waterfall (time across, frequency up)</li>
      <li><strong>W&amp;F</strong> — wow &amp; flutter and demodulated wobble</li>
      <li><strong>Analyzer</strong> — THD / THD+N, IMD, crosstalk, dynamic range, RIAA, test-record sweeps</li>
      <li><strong>AWG</strong> — dual-channel waveform generator with CRT preview</li>
      <li><strong><a href="#test">TEST</a></strong> — records a test LP or CD and grades it, or plays the generator through the analyzer tests and writes a PDF</li>
    </ul>
    <h3>Input and export</h3>
    <ul>
      <li>IO — Live, AWG, or looped <strong>FILE</strong> (WAV, FLAC, MP3); per-device <strong>Max Input Level</strong> (dBV at 0 dBFS); <strong>Channel B trim</strong> (−10 to +10 samples)</li>
      <li>Dual channel — independent A/B enable, color, and lockable Y scale (X-Y maps X = A, Y = B)</li>
      <li>IO / Tools — playback device, Analyzer/MCP tone <strong>Level</strong>, monitor <strong>Audio</strong>, optional Rigol <strong>SCPI scope</strong></li>
      <li>Signal conditioning — AC/DC coupling; band-stop / band-pass notch (freq, Q)</li>
      <li>Export — PNG plot crop (Ctrl/Cmd+S) and WebM (AV1) video</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-yt" aria-labelledby="al-tab-yt" hidden>
    <h3>Y-T</h3>
    <ul>
      <li>Time/div, auto or manual V/div (A/B lockable)</li>
      <li>Trigger — rising, falling, or either; source A/B; level</li>
      <li>Math — Off, A+B, A−B, A×B, A÷B</li>
      <li>Interpolation (Off, Sin(x)/x, Oversample) and <strong>Persist</strong> (Off, Lo, Hi, custom 1–5)</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-yt.png' | relative_url }}" alt="Audio Lab Y-T with Time / div, A/B Y, Auto scale, and the Control panel"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-xy" aria-labelledby="al-tab-xy" hidden>
    <h3>X-Y</h3>
    <ul>
      <li>Independent time window, Y scale, and phosphor persist</li>
      <li>Phase Aid — chord through the figure, color-coded for in-phase vs out-of-phase</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-azimuth-xy.png' | relative_url }}" alt="Audio Lab X-Y with Phase Aid on a fat azimuth ellipse"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-fft" aria-labelledby="al-tab-fft" hidden>
    <h3>FFT</h3>
    <ul>
      <li>Magnitude — <strong>Linear</strong>, <strong>dB</strong>, or <strong>Pink</strong> (+3 dB/oct); X axis — <strong>Linear</strong> or <strong>Log</strong></li>
      <li>Averaging — Off, Low, High; interpolation — Off, Sin(x)/x, Oversample</li>
      <li>Color grade — DPX-style density fill (hides the live stroke; separate from Persist)</li>
      <li>Peak labels — <strong>Off, A, B</strong>; each label shows frequency and dB</li>
      <li>Size (shared with Spectrograph) — <strong>2k, 8k</strong> free; <strong>16k, 32k, 64k, 128k, 256k, 512k, 1M</strong> Pro (default 2k)</li>
      <li>Scroll to zoom, drag a box to zoom (cursors off), double-click or Reset for full span</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-fft.png' | relative_url }}" alt="Audio Lab FFT with Magnitude dB, Log X, and Average Off"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-sg" aria-labelledby="al-panel-sg" hidden>
    <h3>Spectrograph</h3>
    <ul>
      <li>~25 columns/s (~4.5 s main window), independent of window width and sample rate</li>
      <li>Y axis — <strong>Linear, Log, Mel, Bark</strong>; Channel — <strong>Mix, Left, Right, Diff</strong></li>
      <li>Sharp — frequency reassignment for tighter ridges</li>
      <li>Scrub strip (~45 s history); dragging pauses live scroll</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-sg.png' | relative_url }}" alt="Audio Lab Spectrograph with Y axis, Channel, Sharp, and the scrub overview"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-wf" aria-labelledby="al-panel-wf" hidden>
    <h3>Wow and flutter</h3>
    <ul>
      <li>Standards — <strong>DIN, JIS, NAB, CCIR, AES 2σ, Unweighted</strong></li>
      <li>Carriers — <strong>Auto, 3150, 3000, 1000 Hz</strong>; Eccentricity notch — <strong>Off, 33⅓, 45 RPM</strong></li>
      <li>Range — Auto, <strong>0.1%, 0.3%, 1%, 3%</strong></li>
      <li>Readouts — weighted %, wow, flutter, peak hold, carrier lock, level</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-wf-turntable.png' | relative_url }}" alt="Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-analyzer" aria-labelledby="al-tab-analyzer" hidden>
    <h3>Analyzer</h3>
    <p>The analyzer generates the stimulus. THD, THD+N, IMD, and Dynamic Range report channels A and B separately. RIAA plots phono-stage error in dB.</p>
    <ul>
      <li>THD / THD+N — 1 kHz at −1 dBFS, unweighted or A-weighted</li>
      <li>IMD — <strong>SMPTE</strong> (60 Hz + 7 kHz, 4:1) or <strong>CCIF</strong> (19 + 20 kHz; needs ≥ 44.1 kHz)</li>
      <li>Crosstalk — 1 kHz on one channel, <strong>L→R</strong> or <strong>R→L</strong>, quiet vs driven in dB</li>
      <li>Dynamic Range — AES17 1 kHz at −60 dBFS, notched, unweighted or A-weighted, referenced to the measured tone (sine RMS)</li>
      <li>RIAA — inverse RIAA stepped sine from 20 Hz to 20 kHz, plain RIAA or RIAA+IEC. The chart is error in dB, referenced to 1 kHz</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-analyzer-thd.png' | relative_url }}" alt="Audio Lab Analyzer THD / THD+N"></p>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-analyzer-xtalk.png' | relative_url }}" alt="Audio Lab Analyzer Crosstalk L→R"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-sweep" aria-labelledby="al-tab-sweep" hidden>
    <h3>Sweep</h3>
    <p>Sweep is under Analyzer. It reads a test-record frequency sweep as it plays, so there's no generator. I drop the stylus and it plots each sweep against its own level at 1 kHz. A second or more without a tone starts a new track, and fixed tones are tracked but not plotted.</p>
    <ul>
      <li>Axes — Log or Lin frequency, dB or linear level</li>
      <li>RIAA — As played for RIAA cuts, Remove for constant-velocity cuts</li>
      <li>Readout — ±3 dB band edges, peak, and low for each channel. A channel more than 12 dB down at 1 kHz reads as not driven, with its crosstalk</li>
      <li>Cursors — two frequency cursors set the band and read the L/R level</li>
      <li>Tracks — show, hide, or pick each sweep, or follow the newest</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-analyzer-sweep.png' | relative_url }}" alt="Audio Lab Sweep on an Ortofon left-channel sweep with RIAA removed, right channel reading as not driven"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-awg" aria-labelledby="al-panel-awg" hidden>
    <h3>AWG</h3>
    <p>Dual-channel generator (~<strong>0.1 Hz–20 kHz</strong>) on the IO playback device, with Y-T or X-Y CRT preview.</p>
    <ul>
      <li>Waves — sine, square, triangle, ramp up/down, pulse, noise, pink, DC, sinc, exp rise/fall, Gaussian, ECG</li>
      <li>Modes — Continuous, Modulation (AM/FM/PM/PWM/FSK), Sweep (lin/log), Burst (N-cycle/infinite)</li>
      <li>Per channel — amplitude (Vpp), offset, phase, duty/symmetry, invert, OUT On</li>
      <li>Freq presets — 20, 100, 1k, 3.15k, 10k, 20k</li>
      <li>Routing — freq/amp couple (½×/1×/2×), L/R/CH1/CH2/Mix, master level, Align phase, Copy CH2</li>
      <li>Keeps running across display modes; Analyzer, MCP tone, or Monitor takes over the DAC when started</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-awg-controls.png' | relative_url }}" alt="Audio Lab AWG controls with CH1 at 500 Hz and CH2 at 250 Hz, Amp couple 1:2, master 85%"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-diag" aria-labelledby="al-tab-diag" hidden>
    <h3>TEST</h3>
    <p>Open <strong>TEST</strong>. Pick <strong>Gen</strong>, <strong>CD</strong>, or <strong>LP</strong>. LP and CD checkup are free. PDF export and Gen need Pro.</p>
    <p>Gen writes the report itself. Enter the DUT and any notes, then click Start. The input switches to DC coupling. The generator plays multitone, THD and THD+N, SMPTE and CCIF IMD, crosstalk both ways, dynamic range, and a sweep from 20 Hz to just under half the sample rate. It also goes silent for a few seconds to measure mains hum. The report includes DC offset, a multitone distortion graph, and a Components section. The finished run is saved in History. Click it to reopen the readings. PDF opens that file. Turn RIAA on to add RIAA and RIAA+IEC. Wow and flutter stays on W&amp;F, because that reading needs a carrier from the deck or the record.</p>
    <p>Example report: <a href="{{ '/assets/files/audio-lab/dacmagic-lab-20261225.pdf' | relative_url }}">DACMagic, 25 Dec 2026</a>, into a Behringer UMC202HD with a 10 dB pad.</p>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-test-gen.png' | relative_url }}" alt="Audio Lab TEST Gen results with summary tiles, the multitone distortion graph, and the sweep"></p>
    <ol>
      <li>Record — play a test LP side or test CD and capture it to FLAC with DC coupling, a live 20 Hz–50 kHz log spectrum, and a side-length spectrograph</li>
      <li>Detect — locate each band on the recording from the disc's track list</li>
      <li>Analyze — measure every band and fill in the summary tiles, diagnosis, and component checks</li>
      <li>PDF — the History PDF button writes the report (Pro). Audio Lab opens the file when it is ready</li>
    </ol>
    <ul>
      <li>Test LPs — The Ultimate Analogue Test LP, Ortofon Test Record, and Realistic 50-1001 (HiFi/Stereo Review Model 211)</li>
      <li>Test CDs — Sound Check (Alan Parsons and Stephen Court, Mobile Fidelity Sound Lab SPCD 15) and the <a href="{{ '/projects/audio-lab/guide/diag-cd/' | relative_url }}">s16n DIAG Reference CD</a></li>
      <li>Gear — turntable, cartridge, and preamp for LP; CD player and DAC for CD; notes on either, saved with each recording and report</li>
      <li>LP tiles — speed, wow and flutter, THD, crosstalk, channel balance, tonearm and ultrasonic resonance, IMD (VTA), anti-skate, frequency response, azimuth, rumble</li>
      <li>CD tiles — clock accuracy (shown as Speed), THD, IMD, crosstalk, channel balance, frequency response, and noise floor on a digital-silence track</li>
    </ul>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-diag-sweep.webm' | relative_url }}"></video>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-diag-results.png' | relative_url }}" alt="Audio Lab TEST summary tiles and diagnosis combining Ortofon Test Record and The Ultimate Analogue Test LP"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-measure" aria-labelledby="al-tab-measure" hidden>
    <h3>Measure and cursors</h3>
    <ul>
      <li>Channel tabs — <strong>A, B, Math</strong> (plus Rigol <strong>1 / 2</strong> when SCPI is configured)</li>
      <li>Readouts — <strong>Vpp, RMS, Freq, Period, Duty, THD, Peak, Mag, Span</strong>, plus cursor <strong>XA/XB/ΔX</strong> and <strong>YA/YB/ΔY</strong></li>
      <li>Draggable cursors on Y-T (X and Y), FFT, and Spectrograph</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-controls-cursors.png' | relative_url }}" alt="Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-scpi" aria-labelledby="al-tab-scpi" hidden>
    <h3>SCPI scope</h3>
    <p>Optional LAN path to a <strong>Rigol DHO</strong> via <strong>Tools → SCPI scope</strong> (hidden when IP is blank). Adds a <strong>Start</strong> button to Analyzer, FFT, and Measure to pull dual-channel RAW WORD alongside live USB capture, plot CH1/CH2 spectra beside A/B, read the scope’s <code>:MEASure:ITEM?</code> engine on tabs <strong>1 / 2</strong>, and save/copy the Rigol display. Dynamic Range uses 100k memory.</p>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-tools-scpi.png' | relative_url }}" alt="Audio Lab Tools panel with MCP on and the SCPI scope IP, port, and channel mapping"></p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-mcp" aria-labelledby="al-tab-mcp" hidden>
    <h3>MCP server</h3>
    <p>MCP needs Pro. Enable via <strong>Tools → MCP → SERVER ON</strong>. Localhost only (<code>127.0.0.1:18766</code>, override with <code>S16N_LAB_CONTROL_PORT</code>).</p>
    <p><img class="center-image" src="{{ '/assets/images/turntable-audio/howto-tools-mcp.png' | relative_url }}" alt="Audio Lab Tools panel with the MCP server on and listening on 127.0.0.1:18766"></p>
    <ul>
      <li>Streamable HTTP MCP at <code>/mcp</code>, REST under <code>/v1/*</code>, or stdio bridge via <code>s16n-audio-lab --mcp</code></li>
      <li>Read state, peak labels, Analyzer (A/B), and SCPI snapshots</li>
      <li>Change modes, settings, sources (live, demo, WAV/FLAC/MP3), MCP tone, Analyzer, and Rigol SCPI</li>
      <li>Capture plot <strong>PNG</strong> or live <strong>CSV / WAV</strong></li>
      <li>Tools — <code>lab_get</code>, <code>lab_set</code>, <code>lab_measure</code>, <code>lab_source</code>, <code>lab_tone</code>, <code>lab_analyzer</code>, <code>lab_scpi</code>, <code>lab_capture</code>, <code>lab_help</code></li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="al-panel-examples" aria-labelledby="al-tab-examples" hidden>
    <h3>Built-in examples</h3>
    <p>Chirp, 1 kHz, Harmonics, Comb, 4% THD, IMD, Crosstalk, Tape, Sweep, Lissajous, CD eye, Osci, Pink, Turntable, Hello, Aphex, Dial-up.</p>
    <h3>Lissajous</h3>
    <p>X-Y with <strong>Phase Aid</strong> for azimuth alignment.</p>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-lissajous.webm' | relative_url }}"></video>
    <h3>FFT</h3>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-fft.webm' | relative_url }}"></video>
    <h3>Spectrograph</h3>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-spectrograph.webm' | relative_url }}"></video>
    <h3>Dial-up modem</h3>
    <video class="center-image" autoplay muted loop playsinline preload="auto" src="{{ '/assets/images/turntable-audio/scope-dialup.webm' | relative_url }}"></video>
  </div>
</div>

*Linux and macOS ARM downloads and install notes are in the [User Guide]({{ '/projects/audio-lab/guide/install/' | relative_url }}). Minimum window width: 1280 px.*

## Other audio projects

- [Record Dewarping](/projects/record-dewarping/) — flatten a warped record with a heated bed and two sheets of glass
- [Stylus Saver](/projects/stylus-saver/) — cuts power when a manual side runs too long, and tracks stylus hours
- [ToF Stylus Saver](/projects/tof-stylus-saver/) — watches the tonearm and cuts turntable power
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [GyroTach](/projects/gyrotach/) — phone on the platter for RPM and wow and flutter
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables
- [KindleID](/projects/kindleid/) — shows the cover of the record you're playing
