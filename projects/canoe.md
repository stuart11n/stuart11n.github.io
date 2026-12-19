---
layout: post
title: Canoe
subtitle: Master DJ sets and live recordings for tape or disc — analyze copies, repair audio, split with track marks, capture streams, and drive decks over IR.
description: >-
  Master DJ sets and live recordings for tape or disc — analyze copies, repair audio, split with track marks, capture streams, and drive decks over IR.
image: /assets/images/canoe/screenshot.png
permalink: /projects/canoe/
homepage: true
homepage_order: 27
tags:
  - project
  - audio
  - software
keywords:
  - canoe
  - MP3
  - MP3 generations
  - generation loss
  - transcode detection
  - codec fingerprint
  - ATRAC
  - MiniDisc
  - HE-AAC
  - spectrogram
  - 32 kHz
  - true peak
  - LUFS
  - declip
  - FLAC
  - DAT
  - track marks
  - IR
  - radio show
  - mix archive
  - desktop
  - windows
  - macos
card_desc: "Master DJ sets and live recordings for tape or disc — analyze copies, repair audio, split with track marks, capture streams, and drive decks over IR."
card_wide: true
---

![Canoe comparing two copies of the same mix: card A (1998-03-08-air-1.mp3, #2 Gen 0, score -1.8) next to card B (Essential Mix - 1998-03-08 - Air.mp3, #1 Gen 0, score 14.9)](/assets/images/canoe/screenshot.png){: .center-image }

When you have multiple copies of the same mix or broadcast, Canoe aligns them by audio, ranks generations, optionally repairs them, and exports FLAC at 32, 44.1, or 48 kHz.

![Canoe Master bar with SYNC REC, STOP, part buttons 01 and 02, SELECTED, MARK, VFD clock, and spectrogram jog strip showing track marks](/assets/images/canoe/master-jog.png){: .center-image }

- **Compare & repair:** audio-aligned matching, generation ranking, codec fingerprinting, spectrogram, declip, gap repair, FM cleanup, and FLAC export
- **Capture:** line-in, loopback, or per-app capture (license) to FLAC with auto-trim and 20 s quiet auto-stop
- **Master:** split programs for DAT, MiniDisc, cassette, or CD with live faded playback, track marks, and **Adaptive** (license) cuts
- **SYNC REC & Beam:** drive decks over IR (Wi-Fi or USB) with pre-roll and timed track marks
- **Label:** printable J-cards, CD booklets, and shell/cartridge sticker PDFs

![Example 5-panel Compact Cassette J-card rendered by Canoe in the Sunset theme with City motif, cover on the front panel, and Side A and Side B track lists](/assets/images/canoe/cassette-sunset-city.png){: .center-image }

Runs locally on Windows and macOS (Apple Silicon). 44.1 kHz export and core browsing are free; a **$20** permanent license unlocks the rest. See [License](#license).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
</div>

<div class="tabs" data-tabs>
  {% include canoe-header.html %}

  <div class="tabs__panel" role="tabpanel" id="cn-panel-capture" aria-labelledby="cn-tab-capture">
    <h3>Capture</h3>
    <p>Records physical inputs, system loopback, or individual apps (license; macOS 14.2+) directly to tagged FLAC.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/capture.png' | relative_url }}" alt="Canoe Capture tab in preview mode showing Artist, Title, Date, audio source picker, folder, STOP/PROCESS/AWAKE controls, VFD clock, live Spectrum, and Rolling FFT"></p>
    <ul>
      <li><strong>Artist / Title / Date</strong> sync with Master and Label and set the output filename and FLAC tags.</li>
      <li><strong>PREVIEW</strong> monitors with live Spectrum and Rolling FFT without writing.</li>
      <li><strong>REC</strong> trims leading silence, auto-stops after 20 s of trailing silence, and discards empty takes. <strong>STOP</strong> ends early and keeps captured audio.</li>
      <li><strong>AWAKE</strong> (license) prevents idle sleep during preview or capture.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-process" aria-labelledby="cn-tab-process" hidden>
    <h3>Process</h3>
    <p><img class="center-image" src="{{ '/assets/images/canoe/process.png' | relative_url }}" alt="Canoe Process tab comparing two matched copies in wells A and B with spectrograms, spectrum curves, repair steps sidebar, output/monitor strip, and spectrogram jog"></p>
    <ol>
      <li><strong>Drop in files</strong> (MP3, AAC/M4A, ALAC, WAV, FLAC, Vorbis, MKV). Results cache in a sidecar <code>.canoe</code> file.</li>
      <li><strong>Match &amp; rank.</strong> Copies align by waveform (200 Hz–12 kHz) and rank from green (best) to red, preferring originals without re-encodes, clipping, or high-pass roll-off.</li>
      <li><strong>Fingerprint.</strong> Detects telltales for MP3, AAC/HE-AAC, ATRAC1/ATRAC3 (MiniDisc), DAT (32/48 kHz), and 19 kHz FM pilots (enabling FM mode).</li>
      <li><strong>Render.</strong> Pick a candidate, trim/fade, toggle repair steps, and export FLAC with processing history in Vorbis comments.</li>
    </ol>
    <p><img class="center-image" src="{{ '/assets/images/canoe/stats.png' | relative_url }}" alt="Expanded card for 1998-03-08-air-1.mp3 with Gen, Src, Rate, Ceil, Wall, Flick, Holes, Clip, TP, Drop, Pilot, Enc, and tag rows"></p>
    <p>Expand any card for full metrics (generation, suspected source, ceiling/wall, flicker, spectral holes, clipped runs, 4× true peak, L/R balance, dropouts, 19 kHz pilot, and tags). Red flags mark re-encodes, clipping, high-pass, or peaks above 0 dBTP. Card icons let you re-analyze, export PNG (license), expand, or close.</p>
    <h3>Steps</h3>
    <p>Steps run in fixed order; true peak and LUFS share one post-resample gain stage with no limiter. 32 kHz exports apply the DAT LP mask (14.5 kHz passband / 16 kHz stopband).</p>
    <table>
      <thead>
        <tr><th>Step</th><th>Default</th><th>What it does</th></tr>
      </thead>
      <tbody>
        <tr><td>HPF 5 Hz</td><td>On</td><td>Removes DC and subsonic rumble.</td></tr>
        <tr><td>Declip</td><td>If clipped</td><td>Cubic bridge across runs of ≥3 full-scale samples.</td></tr>
        <tr><td>Repair gaps</td><td>If gaps found</td><td>Fills dropouts from a sibling copy (20 ms crossfades) or bridges/fades.</td></tr>
        <tr><td>Stitch best</td><td>Off</td><td>Picks the cleanest copy per second across a matched cluster.</td></tr>
        <tr><td>Fill holes</td><td>If &gt;1 hole/frame</td><td>Fills empty bins between active neighbors (−12 dB).</td></tr>
        <tr><td>Notch 19 kHz</td><td>In FM mode</td><td>Narrow Q 30 notch above 32 kHz.</td></tr>
        <tr><td>FM de-emphasis</td><td>Off</td><td>Reverses 50 µs or 75 µs pre-emphasis.</td></tr>
        <tr><td>FM tidy</td><td>In FM mode</td><td>Mono below 120 Hz; stereo side LP at 6 kHz.</td></tr>
        <tr><td>Rebalance</td><td>Off</td><td>Attenuates the louder channel (when ≥0.5 dB off).</td></tr>
        <tr><td>Extend highs</td><td>Off</td><td>44.1/48 kHz only; quiet octave copy into empty bands below 20 kHz.</td></tr>
        <tr><td>True peak −0.5 dBTP</td><td>Always on</td><td>Single gain stage to −0.5 dBTP (4× oversampled).</td></tr>
        <tr><td>Common LUFS</td><td>Off</td><td>Second gain toward target LUFS (default −23), capped by true peak.</td></tr>
      </tbody>
    </table>
    <h3>Export &amp; monitor</h3>
    <p><img class="center-image" src="{{ '/assets/images/canoe/steps.png' | relative_url }}" alt="Steps panel: Candidate, Mark In and Mark Out buttons, Length, Fade 10 s, Steps with FM toggle, Create sample rates, and Process"></p>
    <ul>
      <li><strong><code>MARK IN</code> / <code>MARK OUT</code></strong> (license): trim start/end with fades.</li>
      <li><strong>Length &amp; fade:</strong> presets for 120 / 90 / 60 min (or Clear for full file); 1–30 s fade (default 10 s).</li>
      <li><strong>Create:</strong> 32, 44.1, and 48 kHz FLAC (44.1 kHz free; 32/48 kHz require a license).</li>
      <li><strong>FM override</strong> (license): forces FM mode when the 19 kHz pilot is already gone.</li>
    </ul>
    <p><img class="center-image" src="{{ '/assets/images/canoe/monitor.png' | relative_url }}" alt="Monitor bar with the spectrogram jog strip: Output, Exclusive, A / 32 / 44.1 / 48, Stop, Match, and a playhead at 00:13:00"></p>
    <ul>
      <li><strong>Output:</strong> select device; <strong>Exclusive</strong> (license) enables WASAPI bit-perfect playback on Windows. <strong>Awake</strong> (license) prevents sleep.</li>
      <li><strong>Compare:</strong> switch live between wells <strong>A</strong>–<strong>D</strong> and rendered <strong>32 / 44.1 / 48</strong> FLACs; <strong>Match</strong> aligns playback levels.</li>
      <li><strong>MASTER</strong> sends the selected render straight to the Master file list.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-master" aria-labelledby="cn-tab-master" hidden>
    <h3>Master</h3>
    <p>Arrange WAV or FLAC files in play order, split to fit a target medium, and play parts live with fades before writing anything to disk.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/program.png' | relative_url }}" alt="Canoe Master with Artist/Title/Date, file list, Track List, medium target logos, planned parts, REMOTE strip, and monitor jog"></p>
    <ul>
      <li><strong>Files &amp; marks:</strong> Add, reorder, or drag in files. <strong>CUE</strong> imports <code>.cue</code> sheets or timestamp lists; <strong>MARK</strong> (license) adds a mark at the jog. Marks save beside the source.</li>
      <li><strong>Medium targets:</strong> DAT (60/120/180 min, or 120/240/360 at 32 kHz LP), MiniDisc (74/80), cassette (60/80/90, halved per side), or CD (74/90).</li>
      <li><strong>Splitting:</strong> <strong>Fixed</strong> cuts on the clock; <strong>Adaptive</strong> (license) shifts cuts to quiet spots or mix points. Fade 1–30 s.</li>
      <li><strong>Parts:</strong> Numbered chips play live parts (including WASAPI Exclusive on Windows when enabled). MCP <code>canoe_program_write</code> writes <code>name-01.flac</code>, … plus <code>.tracks</code>.</li>
      <li><strong>REMOTE &amp; SYNC REC</strong> (license): Connect to <a href="{{ '/projects/soft-remote/' | relative_url }}">Beam</a> over <strong>WIFI</strong> (port 9750) or <strong>COM</strong>. Armed, the next play sends <strong>REC</strong>, runs pre-roll silence (0–1 s disc, 1–30 s tape), then plays with timed track marks. Master locks until <strong>END ID</strong> → <strong>STOP</strong> finishes or you click <strong>STOP</strong> three times.</li>
      <li><strong>Lamps:</strong> On DAT targets, <strong>AUTO ID</strong> flashes yellow after arming <strong>SYNC REC</strong> (plus <strong>LP</strong> at 32 kHz). Within 1–10 s of a timed IR mark, the REMOTE strip and blaster LED flash amber.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-label" aria-labelledby="cn-tab-label" hidden>
    <h3>Label</h3>
    <p>Builds printable multi-page PDFs from Master’s metadata and track lists, or from a standalone <code>.cue</code>, <code>.txt</code>, or <code>.tracks</code> file. Zoom/pan the preview (1×–6×), then <strong>SAVE PDF</strong> or <strong>PRINT</strong>. Stays usable while playback or capture runs.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/label.png' | relative_url }}" alt="Canoe Label tab showing the medium selector, Sunset theme, motif options, Contrast Spine, Spread Tracks, Track List toggle, zoom controls, and a 5-panel Compact Cassette J-card with Side A and Side B shell labels"></p>
    <div class="media-split">
      <div class="media-split__media">
        <img src="{{ '/assets/images/canoe/label-controls.png' | relative_url }}" alt="Canoe Label controls sidebar showing medium logos (MiniDisc selected), clickable SP/LP2/LP4 lamps, 74 and 80 minute presets, Artist/Title/Date, Theme and Motif chips, Contrast Spine, Spread Tracks, Track List toggle, four color swatches, Save PDF, and Print">
      </div>
      <div class="media-split__body">
        <ul>
          <li><strong>DAT:</strong> J-card + adhesive face (62 × 43 mm) and spine (62 × 6.5 mm) labels.</li>
          <li><strong>MiniDisc:</strong> J-card + cartridge labels (36 × 53 mm / 60 × 3 mm) + slide case labels (72 × 54 mm).</li>
          <li><strong>Compact Cassette:</strong> J-card + Side A/B shell labels (88.9 × 40.919 mm, NAC CL12 with window cutout).</li>
          <li><strong>CD:</strong> Tray card + 240 × 120 mm bi-fold front insert.</li>
          <li><strong>Spread tracks:</strong> Adds a second fold-out panel on cassette/MiniDisc (5-panel card) or two columns on CD so long track lists stay readable.</li>
          <li><strong>Styling:</strong> Eight themes (Air, Dawn, Sunset, Goa, GOK, Night, Navy, Slate), ten motifs (Sweep, Disc, Ring, Wave, Ridge, Mandala, City, Stars, Theme, None), custom color swatches, and <strong>Contrast spine</strong>.</li>
        </ul>
      </div>
    </div>
    <div class="carousel" data-carousel role="region" aria-roledescription="carousel" aria-label="Compact Cassette J-card examples" tabindex="0">
      <div class="carousel__viewport">
        <div class="carousel__track">
          <figure class="carousel__slide" data-caption="Sunset theme (City motif) — 5-panel Compact Cassette J-card, tape 1/2 (Side A &amp; Side B)">
            <img src="{{ '/assets/images/canoe/cassette-sunset-city.png' | relative_url }}" alt="Example 5-panel Compact Cassette J-card (1/2) in the Sunset theme with City motif, cover on the front panel, and Side A and Side B track lists on the two fold-out panels">
          </figure>
          <figure class="carousel__slide" data-caption="Air theme (Sweep motif) — 5-panel Compact Cassette J-card, tape 1/2 (Side A &amp; Side B)">
            <img src="{{ '/assets/images/canoe/cassette-air-sweep.png' | relative_url }}" alt="Example 5-panel Compact Cassette J-card (1/2) in the Air theme with Sweep motif, cover on the front panel, and Side A and Side B track lists on the two fold-out panels">
          </figure>
          <figure class="carousel__slide" data-caption="Goa theme (Mandala motif) — 5-panel Compact Cassette J-card, tape 1/2 (Side A &amp; Side B)">
            <img src="{{ '/assets/images/canoe/cassette-goa-mandala.png' | relative_url }}" alt="Example 5-panel Compact Cassette J-card (1/2) in the Goa theme with Mandala motif, cover on the front panel, and Side A and Side B track lists on the two fold-out panels">
          </figure>
          <figure class="carousel__slide" data-caption="Navy theme (Stars motif) — 5-panel Compact Cassette J-card, tape 1/2 (Side A &amp; Side B)">
            <img src="{{ '/assets/images/canoe/cassette-navy-stars.png' | relative_url }}" alt="Example 5-panel Compact Cassette J-card (1/2) in the Navy theme with Stars motif, contrast spine, cover on the front panel, and Side A and Side B track lists on the two fold-out panels">
          </figure>
        </div>
      </div>
      <div class="carousel__controls">
        <button type="button" class="carousel__btn" data-carousel-prev aria-label="Previous example">&#8249;</button>
        <div class="carousel__meta">
          <span class="carousel__caption" aria-live="polite"></span>
          <div class="carousel__dots"></div>
        </div>
        <button type="button" class="carousel__btn" data-carousel-next aria-label="Next example">&#8250;</button>
      </div>
    </div>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-ir" aria-labelledby="cn-tab-ir" hidden>
    <h3>Beam</h3>
    <p>Canoe drives tape and MiniDisc decks over IR via a <strong>canoe-ir</strong> board (LOLIN S3 Mini), connected over <strong>WIFI</strong> (<code>canoe-ir.local:9750</code>) or <strong>COM</strong> (115200). Both links run at once.</p>
    <ul>
      <li><strong>Manual transport:</strong> Send deck keys from Master’s REMOTE strip without interrupting playback.</li>
      <li><strong>SYNC REC &amp; marks:</strong> Starts recording, runs pre-roll (with auto-unpause for MiniDisc decks), and fires timed track marks, <strong>END ID</strong>, and <strong>STOP</strong>.</li>
      <li><strong>Learn &amp; confirm:</strong> Optional 38 kHz TSOP receiver logs handheld remote codes and echoes TX bursts.</li>
      <li><strong>Phone remotes:</strong> The same board hosts <strong><a href="{{ '/projects/soft-remote/' | relative_url }}">Beam</a></strong> on port <strong>80</strong> (<code>http://canoe-ir.local/</code>) alongside Canoe.</li>
    </ul>
    <p>Built-in profiles: <strong>DTC-A7</strong>, <strong>MDS-JB930</strong>, and <strong>TC-K679ES</strong>. Wiring, Wi-Fi setup, protocol, and previews: <strong><a href="{{ '/projects/soft-remote/' | relative_url }}">Beam</a></strong>.</p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-mcp" aria-labelledby="cn-tab-mcp" hidden>
    <h3 id="mcp">MCP</h3>
    <p>Served locally at <code>http://127.0.0.1:47831/mcp</code> while Canoe is running — covers Process, Master, monitoring, rendering, writing parts, and the IR link.</p>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-license" aria-labelledby="cn-tab-license" hidden>
    <h3 id="license">License</h3>
    <p>44.1 kHz export and everyday browsing are free. A <strong>$20</strong> permanent license (PayPal, verified offline, no account) unlocks: FM override, 32/48 kHz export, Exclusive playback, PNG export, Adaptive splitting, SYNC REC, Capture from app, manual jog marks, Awake, and Mark In/Out.</p>
    <h3>Downloads</h3>
    <p><strong>Windows:</strong> <code>canoe.exe</code> is Authenticode-signed.</p>
    <p><strong>macOS (Apple Silicon):</strong> <code>.dmg</code> is ad-hoc signed. Drag <strong>Canoe</strong> to Applications, right-click → <strong>Open</strong> the first time, and confirm (if blocked: <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>).</p>
    <div class="cta-row">
      <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe-macos-arm.dmg">Download for macOS ARM</a>
    </div>
  </div>
</div>

### Status

**STATUS** opens a read-only LAN status page at `http://canoe.local:47832/`.
