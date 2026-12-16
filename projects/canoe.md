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

![Canoe comparing two copies of the same mix, a Gen 1 re-encode next to the Gen 0 earliest copy marked Candidate](/assets/images/canoe/screenshot.png){: .center-image }

You often end up with more than one file of the same show: a mix you downloaded twice, a radio capture, or a tape you ripped again because the first MP3 looked wrong. Canoe aligns copies by sound (not by filename), decides which ones are really the same recording, ranks generations, and renders the best copy to FLAC at 32, 44.1, or 48 kHz. I usually pick 32 kHz when I want long-play DAT.

- Match copies by audio, rank generations, and pick the earliest good one
- Spectrogram, codec fingerprint, true peak, clips, dropouts, FM pilot
- Optional repair steps, then FLAC at 32, 44.1, or 48 kHz
- **Master:** target length, track marks, live parts with fades; **Adaptive** (license) can cut on quiet spots or mix points
- **SYNC REC** (license): record on the deck, 10 s of pre-roll to clear the tape header, then play with IR marks
- **Capture**: loopback, line-in, or per-app capture (license) to FLAC on Windows and macOS, with spectrum and rolling FFT, leading silence trimmed, and auto-stop after 20 s of quiet
- Deck control over IR on Wi-Fi or USB (WeMos S2 blaster; Sony / NEC / RC5 profiles)
- **Label** (license): printable J-cards from the Master artist, title, date, and track lists

Nothing leaves your machine. Windows and macOS (Apple Silicon) are supported. 44.1 kHz export and most browsing features are free; a **$20** permanent license on PayPal unlocks the rest. Use the email you paid with and the key you receive. See [License](#license).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
</div>

<div class="tabs" data-tabs>
  <div class="tabs__list" role="tablist" aria-label="Canoe features">
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-process" aria-controls="cn-panel-process" aria-selected="true">Process</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-master" aria-controls="cn-panel-master" aria-selected="false">Master</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-capture" aria-controls="cn-panel-capture" aria-selected="false">Capture</button>
    <button type="button" class="tabs__tab" role="tab" id="cn-tab-label" aria-controls="cn-panel-label" aria-selected="false">Label</button>
  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-process" aria-labelledby="cn-tab-process" markdown="1">

### How it works

1. **Drop in files.** Supported formats include MP3, AAC/M4A, ALAC, WAV, FLAC, Vorbis, and MKV. Each file is decoded once in a streaming pass and shown as a card with a spectrogram, average spectrum, and where the encoder ran out of highs.
2. **Match.** Every pair is time-aligned and compared from 200 Hz to 12 kHz so a harsh low-pass does not make two copies look like unrelated recordings. Tags alone never force a match if the audio disagrees.
3. **Fingerprint.** Older codecs leave telltales: frame rhythm, filter-bank seams, bands that gate off. A card might read *HE-AAC, 21.5 Hz frame rhythm, 2048-sample SBR frames* even when the container only says MP3.
4. **Render.** Choose the candidate, set length and fade, toggle repair steps, and write FLAC. Analysis is cached in a `.canoe` file beside the source so reopening the file does not repeat the heavy pass.

### Analysis

- True peak at 4× oversampling, plus runs of flat-topped clips and gaps where level drops out
- Spectrogram and average spectrum; **ceiling** is the last frequency with real energy; a steep drop there is a **wall** (encoder low-pass)
- **19 kHz** FM pilot; one pilot anywhere in the set enables **FM mode**
- Spectral holes; bitrate estimated from file size and duration (header bitrate can lie)
- ID3v2 and LAME/Xing: encoder string, declared low-pass, source sample rate
- A prior codec in the audio (not an FFmpeg tag alone) marks a re-encode; a rolled-off low band is scored as a high-pass

### Reading a card

Expand a card to see the full report. The spectrogram is the main view; the frequency plot stays under it; rows below are measurements. Use the expand chip in the corner to fill the wells area (and enlarge the spectrogram); click again to restore the grid.

![Expanded card for 1998-03-08-air-1.mp3 with Gen, Src, Rate, Ceil, Wall, Flick, Holes, Clip, TP, Drop, Pilot, Enc, and tag rows](/assets/images/canoe/stats.png){: .center-image }

- **Header:** Letter (**A**–**D**), name, rank, generation (`#2 Gen 0`), score, short codec line. Well borders and the score share a rank color (green best, then yellow, orange, red). The spectrum under the spectrogram can mark 19 kHz for the pilot.
- **GEN:** Generation, or *re-encode*, or *different recording*.
- **SRC:** Suspected signal path (`MP3`, `FM`, `DAT`, `FM → AAC`, etc.) and why (`LAME tag`, `MP3 container`, …).
- **RATE:** Container, sample rate, average bitrate, CBR / ABR / VBR, duration.
- **CEILING:** Highest frequency with energy, and how steep the drop is over 500 Hz on each side.
- **LOW:** How far 20–80 Hz sits below 300–600 Hz; a large positive deficit is a high-pass.
- **WALL:** Hard low-pass when the edge falls at least 20 dB across 500 Hz; *2nd* marks a second drop lower down.
- **FLICKER:** Standard deviation of level in the 15–16 kHz band (0 if ceiling is already below 15 kHz).
- **HOLES:** Bins silent while both neighbors have energy.
- **CLIP:** Runs of three or more samples at full scale, and how many samples they span.
- **TRUE PEAK:** Inter-sample peaks; above 0 dBTP means the reconstructed wave exceeds digital full scale.
- **BALANCE:** Broadband L/R difference; positive means left is louder; red at ≥1 dB; dash for mono or silence.
- **DROPOUTS:** Very short digital silence after program (hop peak below −60 dBFS, under 0.25 s). Long quiet sections and file tails are not counted.
- **PILOT:** 19 kHz FM stereo pilot when the tone is ≥6 dB above neighbors and stable.
- **ENCODER:** Tag encoder string; **Lavf** means the tag was written by FFmpeg.
- **LAME LOWPASS:** Low-pass claimed in the LAME tag (not the measured ceiling).
- **SOURCE RATE:** Rate the LAME tag says audio was encoded from; *Mismatch* if it does not match this file.
- **TITLE / ALBUM / TRACK / ENCODED:** Tags.
- **RECORDING:** MusicBrainz recording id (a hint only; audio still decides same recording).
- **ACOUSTID:** Fingerprint id from tags.
- **COVER ART:** Whether embedded art is present.

Red highlights mean a prior-codec re-encode, clipped runs, high-pass, or true peak over 0 dBTP.

### Same-recording matching

Rough alignment uses the loudness envelope; fine alignment cross-correlates the waveforms. Spectrum comparison stops at 12 kHz on purpose.

Within a cluster, ranking prefers: not a re-encode (prior codec in the audio), then not clipped, then no high-pass, then higher ceiling, then less flicker. A worse copy is never treated as the parent of a better one.

If nothing aligns, the card reads **different recording**.

### Codec fingerprint

Best guess at what processed the audio before the file you are holding.

- **MP3** granule rhythm, including an earlier MP3 at another rate
- **AAC** and **HE-AAC**
- **ATRAC1** (MiniDisc SP) and **ATRAC3** (MDLP LP2/LP4): frame rhythm, QMF splits, gated bands
- **FM → codec** when the 19 kHz pilot remains; **DAT** when the source was 32 or 48 kHz

Thresholds were tuned on synthetic noise, not a large labeled MiniDisc corpus. Treat labels as hints; trust the spectrogram.

### Steps

Step chips reflect the analysis report. The short text on each chip summarizes that line (*no flat-top runs*, *1 holes*, and so on). Disabled chips are gray. The chain order is fixed below. True peak and LUFS share one gain stage after resampling.

| Step | Default | Can be enabled | Caption | What it does |
|---|---|---|---|---|
| HPF 5 Hz | On | Always | DC and subsonic, cheap headroom | 5 Hz high-pass removes DC and subsonic rumble. |
| Declip | On if clip runs were found | Always | *N* flat-top runs / no flat-top runs | Replaces runs of ≥3 full-scale samples with a cubic bridge; peaks stay rebuilt, not clipped again. |
| Repair gaps | On if gaps were found | Always | *N* gaps / no gaps | A sibling copy fills the gap with 20 ms crossfades when available; short gaps without a sibling are linear bridges; longer gaps fade to quiet noise. |
| Stitch best segments | Off | Only if another copy is in the same cluster | 20 ms fades at quiet points across the cluster | Each second picks the least-damaged copy; 20 ms crossfades, preferring quiet points unless another copy is clearly cleaner. |
| Fill spectral holes | On if more than 1 hole per frame | If any holes were found | *N* holes | Empty bins between active neighbors get a tone 12 dB under their geometric mean (typical low-bitrate MP3 birdies). |
| Notch 19 kHz | On if pilot detected, or FM mode with ceiling above 19 kHz | Pilot present, or FM mode | Pilot detected / FM mode, ceiling still open / no pilot | Narrow 19 kHz notch (Q 30) above 32 kHz only. |
| FM de-emphasis | Off | FM mode only | Off unless the tuner left pre-emphasis on | Reverses 50 µs or 75 µs FM pre-emphasis. |
| FM tidy | On in FM mode | FM mode only | Mono below 120 Hz, stereo side LP at 6 kHz | Sums bass to mono; double low-pass on the side channel at 6 kHz to reduce tuner hash. |
| Rebalance | Off | Stereo, channels differ by ≥0.5 dB | Attenuate the louder channel | One gain on the louder channel from whole-file level; quieter side unchanged. |
| Extend highs | Off | Ceiling below 14.5 kHz | 44.1/48 outputs only, quiet octave copy | After resample, copies the octave below the ceiling upward toward 20 kHz (−12 dB) only in empty bands; skipped at 32 kHz (DAT mask would remove it). |
| True peak −0.5 dBTP | **Always on, locked** | Always on | One gain after resample, no limiter | 4× oversampled peak measurement, single gain to −0.5 dBTP, no limiter. |
| Common LUFS | Off | Always | Only if it stays under the true-peak ceiling | Second gain toward LUFS target (default −23); true-peak limit wins if they conflict. |

### FM

FM mode turns on automatically when any file has the 19 kHz pilot, enabling **Notch 19 kHz**, **FM de-emphasis**, and **FM tidy**. A single wall between 14 and 16.5 kHz is usually broadcast bandwidth, not another encode.

- **FM tidy** mono-sums below 120 Hz and low-passes the stereo difference at 6 kHz.
- The **FM** chip beside Steps (license) forces FM mode when the pilot is already gone (common after a render). The setting persists until you turn it off.
- With a pilot, **SRC** shows `FM`, or `FM → AAC` (etc.) when an earlier codec is also detected.

### Length, fade, and Create

![Steps panel: Length 2:00:00, Fade 10 s, Create 32 kHz and 44.1 kHz selected and Process](/assets/images/canoe/steps.png){: .center-image }

- **Length** in `H:MM:SS`; presets **120**, **90**, **60** minutes; **Clear** means full file with no fade.
- **Fade:** last 1–30 seconds (default 10 s) when length is set and the render reaches that point.
- **Create:** **32 kHz**, **44.1 kHz**, **48 kHz** (license; 32 and 44.1 on by default; without a license you get 44.1 only).
- **PROCESS** turns into **STOP** while a render or analysis is running.
- 32 kHz exports always get the DAT long-play mask (14.5 kHz passband, 16 kHz stopband).
- Resampler is windowed sinc, linear phase, ~130 dB target.
- Output is FLAC with processing steps recorded in Vorbis comments.
- Output names follow the source, e.g. `Essential Mix - 1993-12-04 - Future Sound of London.44k.flac`.

### Monitor

![Monitor bar with the spectrogram jog strip: Output, Exclusive, A / 32 / 44.1 / 48, Stop, Match, and a playhead at 00:13:00](/assets/images/canoe/monitor.png){: .center-image }

- **Output** selects the playback device. **Exclusive** is WASAPI bit-perfect on Windows (license required); otherwise **Shared**. **Awake** (license) prevents sleep during playback.
- Well chips **A**–**D** switch source playback to that well at the selected rate; the candidate well has a thicker border. **32**, **44.1**, **48** are rendered FLACs when they exist. Stale renders stay selectable; hover explains why.
- **Match** adjusts source level to match the render’s peak; otherwise listen at whichever is louder.
- **Jog strip:** full-file spectrogram with draggable playhead.
- **Stop**, VFD clock, and *stopped* / *playing* state.
- Exporting the jog spectrogram to PNG requires a license.

  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-master" aria-labelledby="cn-tab-master" hidden markdown="1">

### Master

Lay out WAV or FLAC files in play order. A file splits only when it crosses the target length. Changing the list, target, or fade rebuilds the plan. Parts can play live from sources (with fades) before anything is written to disk.

![Canoe Program with a file list, a 74 minute target, two planned parts, and the monitor jog](/assets/images/canoe/program.png){: .center-image }

- **Artist**, **Title**, and **Date** sit above the file list. Title follows the first file name until edited. Date follows a date in that name until edited. The same fields appear on Label and Capture.
- **ADD FILE** / **CLEAR**; each row has **CUE**, **UP**, **DOWN**, and trash (confirm before remove). **CUE** imports a cue sheet or `H:MM:SS title` list; times past a file continue on later files. Marks save beside the source.
- Each mark has play and delete (both confirm). The active mark highlights and the list follows the jog unless you scroll manually. Long titles abbreviate vowels so rows stay readable (e.g. “Th Ftr Snd of Lndn”).
- **Medium:** DAT, MiniDisc, cassette, or CD. Target chips follow the medium. DAT uses **60**, **120**, and **180** minutes, or **120**, **240**, and **360** when the first file is 32 kHz long-play. MiniDisc uses **74** and **80**. Cassette chips **60**, **80**, and **90** set one side to half that length. CD uses **74** and **90**. The size shown is at the file’s native rate (74 minutes of that Essential Mix was about 783 MB).
- DAT shows **SP** or **LP** beside the medium. **LP** means the first file is 32 kHz.
- **Fixed** cuts on the clock with fades across joins. **Adaptive** (license) searches backward for quiet spots or mix points inside a window. Fade 1–30 s.
- **Parts** lists length, size, cut reason (*cut at the target*, *end*, *quiet, 12s early*, …), and mark count. Numbered chips on the Master bar play a part live.
- Closing a well on Process asks for confirmation; disk files are not deleted.
- **REMOTE** (collapsible): green dot when linked. **WIFI** (**Host**, **Port** **9750**) or **COM** (**SCAN**, port, **9600** / **115200**). **OPEN**, **PING**, **Deck** profile. Deck keys send IR only. **Log** shows traffic; timestamps reset during **SYNC REC**. Hardware and wiring: [Canoe IR blaster]({{ '/projects/canoe/ir/' | relative_url }}).
- **SYNC REC** (license) when REC is available on the profile and the link is open. Unarmed, **SELECTED** and part chips are monitor-only. Armed, the next play sends **REC**, ten seconds of pre-roll to clear the tape header, then audio with marks. Master stays locked until **END ID** → **STOP** on the link completes or you click **STOP** on the Master bar three times.
- After **SYNC REC**, **AUTO ID** flashes yellow until the next button. On a long-play DAT source, **LP** flashes beside it.
- While a part plays, the readout shows the part, the current mark number, and the current track name.
- When the next timed IR command is more than 1 second and less than 10 seconds away, the REMOTE strip flashes yellow. The blaster warning LED on GPIO 13 flashes with it.
- **MARK** (license) inserts a mark at the jog.
- MCP `canoe_program_write` writes `name-01.flac`, `name-02.flac`, … plus `.tracks` beside the first source.

### IR blaster

Master drives tape or MiniDisc decks over infrared through a **canoe-ir** board (LOLIN S2 Mini). Open **REMOTE** with **WIFI** or **COM**; **PING** should return **PONG**. Built-in deck profiles include **DTC-A7**, **MDS-JB930**, and **TC-K679ES**.

Full build notes (1 W IR module or discrete LED, TSOP receiver, firmware, and protocol): **[Canoe IR blaster]({{ '/projects/canoe/ir/' | relative_url }})**.

  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-capture" aria-labelledby="cn-tab-capture" hidden markdown="1">

### Capture

Windows records in WASAPI shared mode. macOS records Core Audio inputs, a loopback of each output device, and **Capture from app** (license). Both write FLAC. The source list shows physical inputs, **Loopback** devices for each playback endpoint, and applications that can be recorded.

macOS system and application capture need macOS 14.2 or later. The first capture asks for microphone access, and loopback or app capture also asks for system audio recording.

A live Capture from a streaming service. The frequency response looks good. No cutoff. A good source.

![Capture recording a stream: spectrum flat out past 16 kHz, rolling FFT underneath, name and paths blurred](/assets/images/canoe/capture.png){: .center-image }

- **Artist**, **Title**, and **Date** match Master and Label. The file name is those values joined with ` - `, leaving out any that are empty. The FLAC is tagged with ARTIST, TITLE, and DATE.
- **Device** and **REFRESH** when no session is open.
- **Folder** defaults to `Music\Canoe Capture` on Windows and `Music/Canoe Capture` on macOS; **FOLDER** changes it.
- **PREVIEW** opens the device and draws **Spectrum** and **Rolling FFT** without writing.
- **REC** writes FLAC. Clock shows `00:00:00` and flashes until the first audible frame, then counts captured time; band meter beside the clock.
- **AWAKE** (license) prevents idle sleep during preview or capture.
- Leading silence is trimmed; 20 s of trailing silence ends the take (trimmed). Empty takes are discarded.
- **STOP** ends early and keeps the file if any audio was captured.

  </div>

  <div class="tabs__panel" role="tabpanel" id="cn-panel-label" aria-labelledby="cn-tab-label" hidden markdown="1">

### Label

**Label** (license) builds a printable J-card from the Master artist, title, date, and track lists. The preview fills the window and scales to fit. **SAVE PDF** writes the card, named from the artist, title, and date. **PRINT** opens the print dialog. Label stays available while Process, Master, or Capture is busy, and you can return to the busy tab without stopping playback or capture.

![Example cassette J-card with a dark spine, artist and title, and track lists for both sides](/assets/images/canoe/cassette-jcard.png){: .center-image }

- **Artist**, **Title**, and **Date** match Master and Capture. Editing any copy updates the others.
- The spine reads artist, title, and date, with the date aligned to the right.
- The card follows the Master medium: DAT, MiniDisc, cassette, or CD. A CD card is the tray card plus a 120 × 120 mm front insert.
- **Theme:** Air, Dawn, Goa, Night, Navy, or Slate. Choosing a different theme resets Background, Ink, Accent 1, and Accent 2 to that theme's colors.
- **Motif:** Theme, Sweep, Disc, Ring, Wave, Ridge, Mandala, or None.
- **Contrast spine** fills the spine with the ink color and prints the spine text in the background color.
- Theme artwork keeps its gradients. A changed background color uses a vertical gradient based on that color.

  </div>
</div>

### Status

**STATUS** opens a read-only page with the current mode, state, and clocks. On the same network, a phone can open `http://canoe.local:47832/` on Windows, or the LAN address shown beside the chip.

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
- **J-card labels** from the Master artist, title, date, and track lists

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
