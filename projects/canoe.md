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

You often end up with more than one file of the same show: a mix you downloaded twice, a radio capture, or a tape you ripped again because the first MP3 looked wrong. Canoe aligns copies by sound (not by filename), decides which ones are really the same recording, ranks generations, and renders the best copy to FLAC at 32, 44.1, or 48 kHz. I usually pick 32 kHz when I want long-play DAT.

![Canoe Master bar with SYNC REC, STOP, part buttons 01 and 02, SELECTED, MARK, VFD clock, and spectrogram jog strip showing track marks](/assets/images/canoe/master-jog.png){: .center-image }

- Match copies by audio, rank generations, and pick the earliest good one
- Spectrogram, codec fingerprint, true peak, clips, dropouts, FM pilot
- Optional repair steps, then FLAC at 32, 44.1, or 48 kHz
- **Master:** target length, track marks, live parts with fades; **Adaptive** (license) can cut on quiet spots or mix points
- **SYNC REC** (license): record on the deck, 10 s of pre-roll to clear the tape header, then play with IR marks
- **Capture**: loopback, line-in, or per-app capture (license) to FLAC on Windows and macOS, with spectrum and rolling FFT, leading silence trimmed, and auto-stop after 20 s of quiet
- Deck control over IR on Wi-Fi or USB (LOLIN S3 Mini blaster; Sony / NEC / RC5 profiles)
- **Label**: printable J-cards, CD bi-fold booklets, and adhesive shell/cartridge sticker sheets from Master or a standalone track list

![Example 5-panel Compact Cassette J-card rendered by Canoe in the Sunset theme with City motif, cover on the front panel, and Side A and Side B track lists](/assets/images/canoe/cassette-sunset-city.png){: .center-image }

Nothing leaves your machine. Windows and macOS (Apple Silicon) are supported. 44.1 kHz export and most browsing features are free; a **$20** permanent license on PayPal unlocks the rest. Use the email you paid with and the key you receive. See [License](#license).

![Canoe medium selector bar showing DAT (selected), MiniDisc, Compact Cassette, and Compact Disc logos, SP and LP lamps, and target-length chips 46, 60, 65, 90, and 120](/assets/images/canoe/media-bar.png){: .center-image }

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
</div>

<div class="tabs" data-tabs>
  <div class="tabs__list" role="tablist" aria-label="Canoe features">
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-capture" aria-controls="cn-panel-capture" aria-selected="true">Capture</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-process" aria-controls="cn-panel-process" aria-selected="false">Process</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-master" aria-controls="cn-panel-master" aria-selected="false">Master</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-label" aria-controls="cn-panel-label" aria-selected="false">Label</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-ir" aria-controls="cn-panel-ir" aria-selected="false">IR blaster</button>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-capture" aria-labelledby="cn-tab-capture">
    <p><img class="center-image" src="{{ '/assets/images/canoe/nav-capture.png' | relative_url }}" alt="Canoe top navigation bar with the CAPTURE tab highlighted"></p>
    <h3>Capture</h3>
    <p>Windows records in WASAPI shared mode. macOS records Core Audio inputs, a loopback of each output device, and <strong>Capture from app</strong> (license). Both write FLAC. The source list shows physical inputs, <strong>Loopback</strong> devices for each playback endpoint, and applications that can be recorded.</p>
    <p>macOS system and application capture need macOS 14.2 or later. The first capture asks for microphone access, and loopback or app capture also asks for system audio recording.</p>
    <p>A live Capture from a streaming service. The frequency response looks good. No cutoff. A good source.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/capture.png' | relative_url }}" alt="Capture recording a stream: spectrum flat out past 16 kHz, rolling FFT underneath, name and paths blurred"></p>
    <ul>
      <li><strong>Artist</strong>, <strong>Title</strong>, and <strong>Date</strong> match Master and Label. The file name is those values joined with <code> - </code>, leaving out any that are empty. The FLAC is tagged with ARTIST, TITLE, and DATE.</li>
      <li><strong>Device</strong> and <strong>REFRESH</strong> when no session is open.</li>
      <li><strong>Folder</strong> defaults to <code>Music\Canoe Capture</code> on Windows and <code>Music/Canoe Capture</code> on macOS; <strong>FOLDER</strong> changes it.</li>
      <li><strong>PREVIEW</strong> opens the device and draws <strong>Spectrum</strong> and <strong>Rolling FFT</strong> without writing.</li>
      <li><strong>REC</strong> writes FLAC. Clock shows <code>00:00:00</code> and flashes until the first audible frame, then counts captured time; band meter beside the clock.</li>
      <li><strong>AWAKE</strong> (license) prevents idle sleep during preview or capture.</li>
      <li>Leading silence is trimmed; 20 s of trailing silence ends the take (trimmed). Empty takes are discarded.</li>
      <li><strong>STOP</strong> ends early and keeps the file if any audio was captured.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-process" aria-labelledby="cn-tab-process" hidden>
    <p><img class="center-image" src="{{ '/assets/images/canoe/nav-process.png' | relative_url }}" alt="Canoe top navigation bar with the PROCESS tab highlighted"></p>
    <h3>Process</h3>
    <ol>
      <li><strong>Drop in files.</strong> Supported formats include MP3, AAC/M4A, ALAC, WAV, FLAC, Vorbis, and MKV. Each file is decoded once in a streaming pass and shown as a card with a spectrogram, average spectrum, and where the encoder ran out of highs.</li>
      <li><strong>Match.</strong> Every pair is time-aligned and compared from 200 Hz to 12 kHz so a harsh low-pass does not make two copies look like unrelated recordings. Tags alone never force a match if the audio disagrees.</li>
      <li><strong>Fingerprint.</strong> Older codecs leave telltales: frame rhythm, filter-bank seams, bands that gate off. A card might read <em>HE-AAC, 21.5 Hz frame rhythm, 2048-sample SBR frames</em> even when the container only says MP3.</li>
      <li><strong>Render.</strong> Choose the candidate, set length and fade, toggle repair steps, and write FLAC. Analysis is cached in a <code>.canoe</code> file beside the source so reopening the file does not repeat the heavy pass.</li>
    </ol>
    <h3>Analysis</h3>
    <ul>
      <li>True peak at 4× oversampling, plus runs of flat-topped clips and gaps where level drops out</li>
      <li>Spectrogram and average spectrum; <strong>ceiling</strong> is the last frequency with real energy; a steep drop there is a <strong>wall</strong> (encoder low-pass)</li>
      <li><strong>19 kHz</strong> FM pilot; one pilot anywhere in the set enables <strong>FM mode</strong></li>
      <li>Spectral holes; bitrate estimated from file size and duration (header bitrate can lie)</li>
      <li>ID3v2 and LAME/Xing: encoder string, declared low-pass, source sample rate</li>
      <li>A prior codec in the audio (not an FFmpeg tag alone) marks a re-encode; a rolled-off low band is scored as a high-pass</li>
    </ul>
    <h3>Reading a card</h3>
    <p>Expand a card to see the full report. The spectrogram is the main view; the frequency plot stays under it; rows below are measurements. Top-right icon buttons let you <strong>re-analyze</strong> (skipping the <code>.canoe</code> cache), export the spectrogram to <strong>PNG</strong>, <strong>expand</strong> the card to fill the wells area, or <strong>close</strong> it.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/stats.png' | relative_url }}" alt="Expanded card for 1998-03-08-air-1.mp3 with Gen, Src, Rate, Ceil, Wall, Flick, Holes, Clip, TP, Drop, Pilot, Enc, and tag rows"></p>
    <ul>
      <li><strong>Header:</strong> Letter (<strong>A</strong>–<strong>D</strong>), name, rank, generation (<code>#2 Gen 0</code>), score, short codec line. Well borders and the score share a rank color (green best, then yellow, orange, red). The spectrum under the spectrogram can mark 19 kHz for the pilot.</li>
      <li><strong>GEN:</strong> Generation, or <em>re-encode</em>, or <em>different recording</em>.</li>
      <li><strong>SRC:</strong> Suspected signal path (<code>MP3</code>, <code>FM</code>, <code>DAT</code>, <code>FM → AAC</code>, etc.) and why (<code>LAME tag</code>, <code>MP3 container</code>, …).</li>
      <li><strong>RATE:</strong> Container, sample rate, average bitrate, CBR / ABR / VBR, duration.</li>
      <li><strong>CEILING:</strong> Highest frequency with energy, and how steep the drop is over 500 Hz on each side.</li>
      <li><strong>LOW:</strong> How far 20–80 Hz sits below 300–600 Hz; a large positive deficit is a high-pass.</li>
      <li><strong>WALL:</strong> Hard low-pass when the edge falls at least 20 dB across 500 Hz; <em>2nd</em> marks a second drop lower down.</li>
      <li><strong>FLICKER:</strong> Standard deviation of level in the 15–16 kHz band (0 if ceiling is already below 15 kHz).</li>
      <li><strong>HOLES:</strong> Bins silent while both neighbors have energy.</li>
      <li><strong>CLIP:</strong> Runs of three or more samples at full scale, and how many samples they span.</li>
      <li><strong>TRUE PEAK:</strong> Inter-sample peaks; above 0 dBTP means the reconstructed wave exceeds digital full scale.</li>
      <li><strong>BALANCE:</strong> Broadband L/R difference; positive means left is louder; red at ≥1 dB; dash for mono or silence.</li>
      <li><strong>DROPOUTS:</strong> Very short digital silence after program (hop peak below −60 dBFS, under 0.25 s). Long quiet sections and file tails are not counted.</li>
      <li><strong>PILOT:</strong> 19 kHz FM stereo pilot when the tone is ≥6 dB above neighbors and stable.</li>
      <li><strong>ENCODER:</strong> Tag encoder string; <strong>Lavf</strong> means the tag was written by FFmpeg.</li>
      <li><strong>LAME LOWPASS:</strong> Low-pass claimed in the LAME tag (not the measured ceiling).</li>
      <li><strong>SOURCE RATE:</strong> Rate the LAME tag says audio was encoded from; <em>Mismatch</em> if it does not match this file.</li>
      <li><strong>TITLE / ALBUM / TRACK / ENCODED:</strong> Tags.</li>
      <li><strong>RECORDING:</strong> MusicBrainz recording id (a hint only; audio still decides same recording).</li>
      <li><strong>ACOUSTID:</strong> Fingerprint id from tags.</li>
      <li><strong>COVER ART:</strong> Whether embedded art is present.</li>
    </ul>
    <p>Red highlights mean a prior-codec re-encode, clipped runs, high-pass, or true peak over 0 dBTP.</p>
    <h3>Same-recording matching</h3>
    <p>Rough alignment uses the loudness envelope; fine alignment cross-correlates the waveforms. Spectrum comparison stops at 12 kHz on purpose.</p>
    <p>Within a cluster, ranking prefers: not a re-encode (prior codec in the audio), then not clipped, then no high-pass, then higher ceiling, then less flicker. A worse copy is never treated as the parent of a better one.</p>
    <p>If nothing aligns, the card reads <strong>different recording</strong>.</p>
    <h3>Codec fingerprint</h3>
    <p>Best guess at what processed the audio before the file you are holding.</p>
    <ul>
      <li><strong>MP3</strong> granule rhythm, including an earlier MP3 at another rate</li>
      <li><strong>AAC</strong> and <strong>HE-AAC</strong></li>
      <li><strong>ATRAC1</strong> (MiniDisc SP) and <strong>ATRAC3</strong> (MDLP LP2/LP4): frame rhythm, QMF splits, gated bands</li>
      <li><strong>FM → codec</strong> when the 19 kHz pilot remains; <strong>DAT</strong> when the source was 32 or 48 kHz</li>
    </ul>
    <p>Thresholds were tuned on synthetic noise, not a large labeled MiniDisc corpus. Treat labels as hints; trust the spectrogram.</p>
    <h3>Steps</h3>
    <p>Step chips reflect the analysis report. The short text on each chip summarizes that line (<em>no flat-top runs</em>, <em>1 holes</em>, and so on). Disabled chips are gray. The chain order is fixed below. True peak and LUFS share one gain stage after resampling.</p>
    <table>
      <thead>
        <tr><th>Step</th><th>Default</th><th>Can be enabled</th><th>Caption</th><th>What it does</th></tr>
      </thead>
      <tbody>
        <tr><td>HPF 5 Hz</td><td>On</td><td>Always</td><td>DC and subsonic, cheap headroom</td><td>5 Hz high-pass removes DC and subsonic rumble.</td></tr>
        <tr><td>Declip</td><td>On if clip runs were found</td><td>Always</td><td><em>N</em> flat-top runs / no flat-top runs</td><td>Replaces runs of ≥3 full-scale samples with a cubic bridge; peaks stay rebuilt, not clipped again.</td></tr>
        <tr><td>Repair gaps</td><td>On if gaps were found</td><td>Always</td><td><em>N</em> gaps / no gaps</td><td>A sibling copy fills the gap with 20 ms crossfades when available; short gaps without a sibling are linear bridges; longer gaps fade to quiet noise.</td></tr>
        <tr><td>Stitch best segments</td><td>Off</td><td>Only if another copy is in the same cluster</td><td>20 ms fades at quiet points across the cluster</td><td>Each second picks the least-damaged copy; 20 ms crossfades, preferring quiet points unless another copy is clearly cleaner.</td></tr>
        <tr><td>Fill spectral holes</td><td>On if more than 1 hole per frame</td><td>If any holes were found</td><td><em>N</em> holes</td><td>Empty bins between active neighbors get a tone 12 dB under their geometric mean (typical low-bitrate MP3 birdies).</td></tr>
        <tr><td>Notch 19 kHz</td><td>On if pilot detected, or FM mode with ceiling above 19 kHz</td><td>Pilot present, or FM mode</td><td>Pilot detected / FM mode, ceiling still open / no pilot</td><td>Narrow 19 kHz notch (Q 30) above 32 kHz only.</td></tr>
        <tr><td>FM de-emphasis</td><td>Off</td><td>FM mode only</td><td>Off unless the tuner left pre-emphasis on</td><td>Reverses 50 µs or 75 µs FM pre-emphasis.</td></tr>
        <tr><td>FM tidy</td><td>On in FM mode</td><td>FM mode only</td><td>Mono below 120 Hz, stereo side LP at 6 kHz</td><td>Sums bass to mono; double low-pass on the side channel at 6 kHz to reduce tuner hash.</td></tr>
        <tr><td>Rebalance</td><td>Off</td><td>Stereo, channels differ by ≥0.5 dB</td><td>Attenuate the louder channel</td><td>One gain on the louder channel from whole-file level; quieter side unchanged.</td></tr>
        <tr><td>Extend highs</td><td>Off</td><td>Ceiling below 14.5 kHz</td><td>44.1/48 outputs only, quiet octave copy</td><td>After resample, copies the octave below the ceiling upward toward 20 kHz (−12 dB) only in empty bands; skipped at 32 kHz (DAT mask would remove it).</td></tr>
        <tr><td>True peak −0.5 dBTP</td><td><strong>Always on, locked</strong></td><td>Always on</td><td>One gain after resample, no limiter</td><td>4× oversampled peak measurement, single gain to −0.5 dBTP, no limiter.</td></tr>
        <tr><td>Common LUFS</td><td>Off</td><td>Always</td><td>Only if it stays under the true-peak ceiling</td><td>Second gain toward LUFS target (default −23); true-peak limit wins if they conflict.</td></tr>
      </tbody>
    </table>
    <h3>FM</h3>
    <p>FM mode turns on automatically when any file has the 19 kHz pilot, enabling <strong>Notch 19 kHz</strong>, <strong>FM de-emphasis</strong>, and <strong>FM tidy</strong>. A single wall between 14 and 16.5 kHz is usually broadcast bandwidth, not another encode.</p>
    <ul>
      <li><strong>FM tidy</strong> mono-sums below 120 Hz and low-passes the stereo difference at 6 kHz.</li>
      <li>The <strong>FM</strong> chip beside Steps (license) forces FM mode when the pilot is already gone (common after a render). The setting persists until you turn it off.</li>
      <li>With a pilot, <strong>SRC</strong> shows <code>FM</code>, or <code>FM → AAC</code> (etc.) when an earlier codec is also detected.</li>
    </ul>
    <h3>Marks, length, fade, and Create</h3>
    <p><img class="center-image" src="{{ '/assets/images/canoe/steps.png' | relative_url }}" alt="Steps panel: Candidate, Mark In and Mark Out buttons, Length, Fade 10 s, Steps with FM toggle, Create sample rates, and Process"></p>
    <ul>
      <li><strong>Marks (<code>MARK IN</code> / <code>MARK OUT</code>)</strong> (license): Set trim points at the playhead to drop audio before Mark In (with fade-in) or after Mark Out (with fade-out). Click again to clear.</li>
      <li><strong>Length</strong> in <code>H:MM:SS</code>; presets <strong>120</strong>, <strong>90</strong>, <strong>60</strong> minutes; <strong>Clear</strong> means full file with no fade.</li>
      <li><strong>Fade:</strong> last 1–30 seconds (default 10 s) when length is set and the render reaches that point.</li>
      <li><strong>Create:</strong> <strong>32 kHz</strong>, <strong>44.1 kHz</strong>, <strong>48 kHz</strong> (license; 32 and 44.1 on by default; without a license you get 44.1 only).</li>
      <li><strong>PROCESS</strong> turns into <strong>STOP</strong> while a render or analysis is running.</li>
      <li>32 kHz exports always get the DAT long-play mask (14.5 kHz passband, 16 kHz stopband).</li>
      <li>Resampler is windowed sinc, linear phase, ~130 dB target.</li>
      <li>Output is FLAC with processing steps recorded in Vorbis comments.</li>
      <li>Output names follow the source, e.g. <code>Essential Mix - 1993-12-04 - Future Sound of London.44k.flac</code>.</li>
    </ul>
    <h3>Monitor</h3>
    <p><img class="center-image" src="{{ '/assets/images/canoe/monitor.png' | relative_url }}" alt="Monitor bar with the spectrogram jog strip: Output, Exclusive, A / 32 / 44.1 / 48, Stop, Match, and a playhead at 00:13:00"></p>
    <ul>
      <li><strong>Output</strong> selects the playback device. <strong>Exclusive</strong> is WASAPI bit-perfect on Windows (license required); otherwise <strong>Shared</strong>. <strong>Awake</strong> (license) prevents sleep during playback.</li>
      <li>Well chips <strong>A</strong>–<strong>D</strong> switch source playback to that well at the selected rate; the candidate well has a thicker border. <strong>32</strong>, <strong>44.1</strong>, <strong>48</strong> are rendered FLACs when they exist. Stale renders stay selectable; hover explains why.</li>
      <li><strong>MASTER</strong> sends the currently selected render straight into the Master file list.</li>
      <li><strong>Match</strong> adjusts source level to match the render’s peak; otherwise listen at whichever is louder.</li>
      <li><strong>Jog strip:</strong> full-file spectrogram with draggable playhead.</li>
      <li><strong>Stop</strong>, VFD clock, and <em>stopped</em> / <em>playing</em> state.</li>
      <li>Exporting the jog spectrogram to PNG requires a license.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-master" aria-labelledby="cn-tab-master" hidden>
    <p><img class="center-image" src="{{ '/assets/images/canoe/nav-master.png' | relative_url }}" alt="Canoe top navigation bar with the MASTER tab highlighted"></p>
    <h3>Master</h3>
    <p>Lay out WAV or FLAC files in play order. A file splits only when it crosses the target length. Changing the list, target, or fade rebuilds the plan. Parts can play live from sources (with fades) before anything is written to disk.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/program.png' | relative_url }}" alt="Canoe Master with Artist/Title/Date, file list, Track List, medium target logos, planned parts, REMOTE strip, and monitor jog"></p>
    <ul>
      <li><strong>Artist</strong>, <strong>Title</strong>, and <strong>Date</strong> sit above the file list. Title follows the first file name until edited. Date follows a date in that name until edited. The same fields appear on Label and Capture.</li>
      <li><strong>ADD FILE</strong> / <strong>ADD RENDER</strong> / <strong>CLEAR</strong>, or drag and drop audio files directly onto the file list. Each row has <strong>CUE</strong>, <strong>UP</strong>, <strong>DOWN</strong>, and trash (confirm before remove). <strong>CUE</strong> imports a cue sheet (combining <code>PERFORMER</code> and <code>TITLE</code>) or plain-text timestamp list; times past a file continue on later files. Marks save beside the source.</li>
      <li><strong>Track List:</strong> Each entry has play and delete (both confirm). The active track highlights and the list follows the jog unless you scroll manually. Long titles abbreviate vowels so rows stay readable (e.g. “Th Ftr Snd of Lndn”).</li>
      <li><strong>Medium:</strong> DAT, MiniDisc, cassette, or CD. Target chips follow the medium. DAT uses <strong>60</strong>, <strong>120</strong>, and <strong>180</strong> minutes, or <strong>120</strong>, <strong>240</strong>, and <strong>360</strong> when the first file is 32 kHz long-play. MiniDisc uses <strong>74</strong> and <strong>80</strong>. Cassette chips <strong>60</strong>, <strong>80</strong>, and <strong>90</strong> set one side to half that length. CD uses <strong>74</strong> and <strong>90</strong>. The size shown is at the file’s native rate (74 minutes of that Essential Mix was about 783 MB).</li>
      <li>DAT shows <strong>SP</strong> or <strong>LP</strong> beside the medium. <strong>LP</strong> means the first file is 32 kHz.</li>
      <li><strong>Fixed</strong> cuts on the clock with fades across joins. <strong>Adaptive</strong> (license) searches backward for quiet spots or mix points inside a window. Fade 1–30 s.</li>
      <li><strong>Parts</strong> lists length, size, cut reason (<em>cut at the target</em>, <em>end</em>, <em>quiet, 12s early</em>, …), and mark count. Numbered chips on the Master bar play a part live.</li>
      <li>Closing a well on Process asks for confirmation; disk files are not deleted.</li>
      <li><strong>REMOTE</strong> (collapsible): green dot when linked. <strong>WIFI</strong> (<strong>Host</strong>, <strong>Port</strong> <strong>9750</strong>) or <strong>COM</strong> (<strong>SCAN</strong>, port, <strong>9600</strong> / <strong>115200</strong>). <strong>OPEN</strong>, <strong>PING</strong>, <strong>Deck</strong> profile. Deck keys send IR only. <strong>Log</strong> shows traffic; timestamps reset during <strong>SYNC REC</strong>. Hardware and wiring: <a href="{{ '/projects/canoe/ir/' | relative_url }}">Canoe IR blaster</a>.</li>
      <li><strong>SYNC REC</strong> (license) when REC is available on the profile and the link is open. Unarmed, <strong>SELECTED</strong> and part chips are monitor-only. Armed, the next play sends <strong>REC</strong>, ten seconds of pre-roll to clear the tape header, then audio with marks. Master stays locked until <strong>END ID</strong> → <strong>STOP</strong> on the link completes or you click <strong>STOP</strong> on the Master bar three times.</li>
      <li>After <strong>SYNC REC</strong>, <strong>AUTO ID</strong> flashes yellow until the next button. On a long-play DAT source, <strong>LP</strong> flashes beside it.</li>
      <li>While a part plays, the readout shows the part, the current mark number, and the current track name.</li>
      <li>When the next timed IR command is more than 1 second and less than 10 seconds away, the REMOTE strip flashes yellow. The blaster’s onboard RGB LED flashes amber with it.</li>
      <li><strong>MARK</strong> (license) inserts a mark at the jog.</li>
      <li>MCP <code>canoe_program_write</code> writes <code>name-01.flac</code>, <code>name-02.flac</code>, … plus <code>.tracks</code> beside the first source.</li>
    </ul>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-label" aria-labelledby="cn-tab-label" hidden>
    <p><img class="center-image" src="{{ '/assets/images/canoe/nav-label.png' | relative_url }}" alt="Canoe top navigation bar with the LABEL tab highlighted"></p>
    <h3>Label</h3>
    <p><strong>Label</strong> builds printable multi-page PDFs from Master’s artist, title, date, and track lists — or from a standalone track list file. Use the scroll wheel or pinch to zoom the preview (<strong>1×–6×</strong> anchored under the cursor), drag to pan, and double-click or use the top-right <strong>−</strong> / fit / <strong>+</strong> buttons to reset. <strong>SAVE PDF</strong> names the file from artist, title, and date; <strong>PRINT</strong> opens the print dialog. Label stays available while Process, Master, or Capture is busy, and you can return to the busy tab without stopping playback or capture.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/label.png' | relative_url }}" alt="Canoe Label tab showing the medium selector, Sunset theme, motif options, Contrast Spine, Spread Tracks, Track List toggle, zoom controls, and a 5-panel Compact Cassette J-card with Side A and Side B shell labels"></p>
    <div class="media-split">
      <div class="media-split__media">
        <img src="{{ '/assets/images/canoe/label-controls.png' | relative_url }}" alt="Canoe Label controls sidebar showing medium logos (MiniDisc selected), clickable SP/LP2/LP4 lamps, 74 and 80 minute presets, Artist/Title/Date, Theme and Motif chips, Contrast Spine, Spread Tracks, Track List toggle, four color swatches, Save PDF, and Print">
      </div>
      <div class="media-split__body">
        <ul>
          <li><strong>Medium selector:</strong> Pick <strong>DAT</strong>, <strong>MiniDisc</strong>, <strong>Compact Cassette</strong>, or <strong>CD</strong> right at the top of the Label panel (synced with Master).</li>
          <li><strong>Artist</strong>, <strong>Title</strong>, and <strong>Date</strong> match Master and Capture. Editing any copy updates the others. The back flap prints artist, title, and date without track counts; the spine reads artist, title, and date (right-aligned) with tighter scaling on narrow spines.</li>
          <li><strong>Formats and extra sticker/insert pages:</strong>
            <ul>
              <li><strong>DAT:</strong> J-card on page 1; cassette adhesive labels (<strong>62 × 43 mm</strong> face and <strong>62 × 6.5 mm</strong> spine) on page 2.</li>
              <li><strong>MiniDisc:</strong> J-card on page 1 (cover on the visible <strong>68 mm</strong> front panel, tracks on the fold-out); cartridge labels (<strong>36 × 53 mm</strong> face and <strong>60 × 3 mm</strong> spine) on page 2; slide case labels (<strong>72 × 54 mm</strong> front and rear) on page 3.</li>
              <li><strong>Compact Cassette:</strong> J-card on page 1 (cover on the visible <strong>65.1 mm</strong> front panel, tracks on the fold-out); <strong>Side A</strong> and <strong>Side B</strong> shell labels (<strong>88.9 × 40.919 mm</strong>, NAC CL12 stock, with a <strong>58.2 × 16.2 mm</strong> white stadium tape-window cutout) on page 2.</li>
              <li><strong>CD:</strong> Tray card on page 1; <strong>240 × 120 mm</strong> bi-fold front insert (cover + full track list with dashed center fold ticks) on landscape page 2.</li>
            </ul>
          </li>
          <li><strong>Spread tracks:</strong> Splits a long track list evenly across panels. On <strong>Compact Cassette</strong> and <strong>MiniDisc</strong>, it appends a second slightly narrower fold-out (<strong>62 mm</strong> / <strong>64 mm</strong>, turning the card into a 5-panel fold-out) so the cover stays on the front panel. On <strong>CD</strong>, it lays the track list out in two columns.</li>
          <li><strong>Track list (<code>TRACK LIST</code> + <code>OPEN</code>):</strong> When enabled, Master’s track list is ignored and you can open a standalone <code>.cue</code> (including <code>PERFORMER</code> + <code>TITLE</code>), <code>.txt</code>, or <code>.tracks</code> file — including plain <code>M:SS Artist - Title</code> lines such as <code>10:40 Artist - Title</code>. The toggle and last file path persist between sessions.</li>
          <li><strong>Theme:</strong> Air, Dawn, Sunset, Goa, GOK, Night, Navy, or Slate. Choosing a theme resets Background, Ink, Accent 1, and Accent 2 to that theme’s colors.</li>
          <li><strong>Motif:</strong> Theme, Sweep, Disc, Ring, Wave, Ridge (angular polygonal ridges), Mandala, City, Stars (seeded starfield with 4-point sparkles), or None.</li>
          <li><strong>Contrast spine</strong> fills the spine with the ink color and prints the spine text in the background color.</li>
          <li>Theme artwork keeps its gradients. A changed background color uses a vertical gradient based on that color.</li>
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
    <h3>IR blaster</h3>
    <p>Master drives tape or MiniDisc decks over infrared through a <strong>canoe-ir</strong> board (LOLIN S3 Mini). Open <strong>REMOTE</strong> with <strong>WIFI</strong> or <strong>COM</strong>; <strong>PING</strong> should return <strong>PONG</strong>. IR transmission runs on a dedicated FreeRTOS task pinned to core 1, and the onboard WS2812B RGB LED glows green for activity and flashes amber at 2 Hz during the 10-second mark warning. Built-in deck profiles include <strong>DTC-A7</strong>, <strong>MDS-JB930</strong>, and <strong>TC-K679ES</strong>.</p>
    <p><img class="center-image" src="{{ '/assets/images/canoe/ir-board.png' | relative_url }}" alt="ESP32-S3 mini board used for the Canoe IR blaster" style="max-width: 240px;"></p>
    <p>Full build notes (3-pin 5 V IR TX module, TSOP receiver, firmware, and protocol): <strong><a href="{{ '/projects/canoe/ir/' | relative_url }}">Canoe IR blaster</a></strong>.</p>
  </div>
</div>

### Status

**STATUS** opens a read-only page with the current mode, state, and clocks. On the same network, a phone can open `http://canoe.local:47832/` or the LAN address shown beside the chip.

### MCP

While running, the app serves `http://127.0.0.1:47831/mcp`: load wells, select, monitor, seek, exclusive mode, render; on Master add/reorder files, set targets, marks, playback, write parts, IR link. Same behavior as the UI. If the port is taken (often a second Canoe instance), that copy runs without MCP.

### License

Most day-to-day use is free. A **$20** permanent license via PayPal. Enter the paying email and key once; the signature is verified locally. No account.

Licensed features:

- **FM override** when the 19 kHz pilot is gone
- **32 kHz and 48 kHz** export (44.1 kHz stays free)
- **Exclusive** playback
- Spectrogram **PNG** export
- **Adaptive** splitting in Master
- **SYNC REC** on Master
- **Capture from app**
- Manual **marks** on the jog
- **Awake** during monitor or Capture
- **Mark In / Mark Out** trim cuts on Process

### Windows

`canoe.exe` is Authenticode-signed.

### macOS

Apple Silicon `.dmg`, ad-hoc signed (not notarized). Gatekeeper may block the first launch. Capture asks for microphone access, and for system audio recording when loopback or an application is the source.

1. Open the DMG and drag **Canoe** to Applications.
2. Right-click **Open** the first time and confirm.

If macOS still blocks it: **System Settings → Privacy &amp; Security → Open Anyway**.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe-macos-arm.dmg">Download for macOS ARM</a>
</div>
