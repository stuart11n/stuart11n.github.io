---
layout: post
title: Canoe
description: >-
  Desktop tool that compares MP3 copies of the same recording, works out which is the earliest generation and which codec the audio passed through before it became an MP3, then renders the best copy to 16-bit WAV at 32 kHz (DAT long-play), 44.1 kHz and 48 kHz — Windows and macOS.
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
  - DAT
  - 32 kHz
  - true peak
  - LUFS
  - declip
  - radio show
  - mix archive
  - desktop
  - windows
  - macos
card_desc: "Compare MP3 copies, find the best generation, and render DAT-ready WAVs."
card_wide: true
---

![Canoe comparing two copies of the same mix — a Gen 1 re-encode against the Gen 0 earliest copy, marked Candidate](/assets/images/canoe/screenshot.png){: .center-image }

Canoe takes several copies of the same recording — typically MP3 "drops" of a radio show or mix that have passed through different hands — and works out which copies are the same recording, which generation each one is, and what the audio was before it became an MP3. It then renders the best copy to **16-bit WAV** at **32 kHz** (DAT long-play), **44.1 kHz**, and/or **48 kHz**, with optional repair steps.

Local app, nothing uploaded. Windows and macOS (Apple Silicon).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
</div>

### How it works

1. **Drop in files.** MP3, AAC/M4A, ALAC, WAV, FLAC, Vorbis, and MKV are decoded to floating-point samples. Each file is analysed in one streaming pass and shown as a card with its spectrogram, average spectrum, and ceiling.
2. **Match.** Every pair is aligned in time and compared spectrally. Files whose audio lines up form a cluster; tags never join files whose audio doesn't match. Within a cluster, copies are ranked and given a generation number.
3. **Fingerprint.** The audio is checked for traces of earlier codecs — frame rhythm, filter-bank seams, and band gating — so a card can read, for example, *HE-AAC — 21.5 Hz frame rhythm, 2048-sample SBR frames* instead of just "MP3 container".
4. **Render.** Pick the candidate, set a target length and fade, choose the repair steps, and create the WAVs.

### Analysis

- Streaming decode with **true peak** (4× oversampled), clip-run, and level-gap detection
- **Spectrogram** and average spectrum per file, with the encoder **ceiling** marked (and a hard lowpass "wall" detected)
- **19 kHz FM pilot** detection (any pilot switches the app to **FM mode**), spectral-hole counts, and bitrate from file size over duration
- ID3v2 and LAME/Xing header parsing for encoder, lowpass, and source sample rate
- Transcode detection from encoder strings, source-rate mismatches, and lowpass walls

### Reading a card

Expand a card to see the full report behind the spectrogram.

![Expanded card for 1998-03-08-air-1.mp3 with Gen, Src, Rate, Ceil, Wall, Flick, Holes, Clip, TP, Drop, Pilot, Enc, and tag rows](/assets/images/canoe/stats.png){: .center-image }

- **Header** — file name, rank and generation (`#2 Gen 0`), cluster score, and the codec fingerprint line (`Lavf` here). The spectrogram shows the encoder ceiling, and the average spectrum below it is marked at **19 kHz** for the FM pilot.
- **GEN** — generation in the cluster, or *re-encode* / *different recording*
- **SRC** — inferred source: `MP3`, `FM`, `DAT`, `FM → AAC`, and so on, with the evidence (`LAME tag`, `MP3 container`)
- **RATE** — codec, sample rate, average bitrate over duration, and duration
- **CEIL / WALL** — spectrum ceiling and its edge height in dB; a hard lowpass wall when the spectrum falls steeply
- **FLICK** — spread of the 15–16 kHz band power between frames
- **HOLES** — spectral holes per file
- **CLIP** — flat-top clip runs and samples
- **TP** — true peak in dBTP
- **DROP** — dropout events and level gaps
- **PILOT** — 19 kHz FM pilot detection
- **ENC / LAME LP / SRC RATE** — encoder strings, declared LAME lowpass, and source sample rate from the header
- **TITLE / TRK / ENCODED** — ID3 tags, plus MusicBrainz recording ID, AcoustID, and cover art (**REC / ACOUST / ART**)

Warnings are shown in red (*re-encode*, clip runs, true peak above 0 dBTP).

### Same-recording matching

- Envelope cross-correlation for the rough offset, then raw-audio correlation for the exact one
- Spectral similarity from 200 Hz to 12 kHz, so a different lowpass doesn't count against a match
- Clusters, parent/child generations, and a rank within each cluster (non-transcodes first, then no clipping, higher ceiling, lower flicker)
- A copy that ranks worse than another can never be its parent, however high its ceiling — a Lavf re-encode that kept bandwidth still cannot be Gen 0 next to a cleaner FM-limited original
- Cards show **different recording** when nothing lines up

### Codec fingerprint

Looks for what the audio was *before* the final MP3:

- **MP3** granule rhythm, including an earlier MP3 at another sample rate
- **AAC** and **HE-AAC** frame rhythm
- **ATRAC1** (MiniDisc SP) and **ATRAC3** (MDLP LP2 / LP4) frame rhythm, QMF seams, and band gating
- **FM → codec** when the 19 kHz pilot is also present, and **DAT** from 32 / 48 kHz sources

The thresholds are first guesses tuned on synthetic signals, so treat the result as evidence rather than proof.

### Steps

The **Steps** chips are pre-selected from the analysis; the caption next to each chip is the report value in words (*no flat-top runs*, *1 holes*, *20 ms fades at quiet points across the cluster*). Chips that cannot apply to this file are greyed out.

| Step | Default | Can be enabled | Caption |
|---|---|---|---|
| HPF 5 Hz | On | Always | DC and subsonic, cheap headroom |
| Declip | On if clip runs were found | Always | *N* flat-top runs / no flat-top runs |
| Repair gaps | On if gaps were found | Always | *N* gaps / no gaps |
| Stitch best segments | Off | Only if another copy is in the same cluster | 20 ms fades at quiet points across the cluster |
| Fill spectral holes | On if more than 1 hole per frame | If any holes were found | *N* holes |
| Notch 19 kHz | On if the pilot was detected, or FM mode with a ceiling above 19 kHz | Pilot present, or FM mode | Pilot detected / FM mode, ceiling still open / no pilot |
| FM de-emphasis | Off | FM mode only | Off unless the tuner left pre-emphasis on |
| FM tidy | On in FM mode | FM mode only | Mono below 120 Hz, stereo side LP at 6 kHz |
| Extend highs | Off | Ceiling below 14.5 kHz | 44.1/48 outputs only, quiet octave copy |
| True peak −0.5 dBTP | **Always on, locked** | Always on | One gain after resample, no limiter |
| Common LUFS | Off | Always | Only if it stays under the true-peak ceiling |

Declip rounds off flat-topped runs, Repair gaps fills dropouts from a sibling copy where possible, and Fill spectral holes hides low-bitrate "birdie" holes. FM de-emphasis is 50 µs (Europe) or 75 µs (Americas), and Notch 19 kHz removes the FM stereo pilot.

### FM

FM mode is automatic — it turns on when any file in the set has a **19 kHz pilot** detected. In FM mode the tuner-oriented steps unlock (**Notch 19 kHz**, **FM de-emphasis**, **FM tidy**), and a single wall at 14–16.5 kHz counts as the broadcast limit rather than a transcode.

- **FM tidy** — mono below **120 Hz** and the stereo side channel low-passed at **6 kHz**, cleaning up tuner stereo noise while keeping the mid intact
- **Manual FM chip** — the small **FM** chip next to **Steps** forces FM mode on for a capture whose pilot is already gone (for example after a previous render). It persists between sessions, and tapping it again turns the override off
- **Source** — with the pilot, the card reads `FM`, or `FM → <codec>` when the codec fingerprint also lands on an earlier codec

### Length, fade, and Create

![Steps panel: Length 2:00:00, Fade 10 s, Create 32 kHz and 44.1 kHz selected and Process](/assets/images/canoe/steps.png){: .center-image }

- **Length** — target length in `H:MM:SS`, defaulting to **2:00:00**, with **2:00**, **90**, and **60** minute presets
- **Fade** — linear fade over the last 1–30 seconds, **10 s** by default, applied only if the render reaches the target length
- **Create** — toggle **32 kHz**, **44.1 kHz**, **48 kHz** (32 and 44.1 are on by default)
- **Process** — renders each selected rate on its own thread
- The **32 kHz** render always applies a DAT long-play mask: passband 14.5 kHz, stopband 16 kHz
- Linear-phase windowed-sinc resampler designed for about 130 dB
- TPDF dither to 16-bit PCM WAV
- Output files are named after the source, for example `Essential Mix - 1993-12-04 - Future Sound of London.32k.wav`

### Monitor

![Monitor bar with the spectrogram jog strip: Output, Exclusive, A / 32 / 44.1 / 48, Stop, Match, and a playhead at 00:13:00](/assets/images/canoe/monitor.png){: .center-image }

- **Output** — pick the output device. **Exclusive** is on for Windows WASAPI bit-perfect playback, otherwise **Shared**
- **A** plays the source candidate; **32**, **44.1**, **48** play the rendered WAVs, so you can A/B the original against each rate. A rate lights up once its WAV exists
- **Match** — brings the source to the same peak level as the render, so the comparison is fair instead of louder-quiet ambiguity
- **Jog strip** — the file's spectrogram across time, with a phosphor playhead. Click or drag it to seek
- **Stop** ends playback; the elapsed time and status (*stopped*, *playing*) are shown beside the transport

### Windows

`canoe.exe` is Authenticode-signed.

### macOS

Apple Silicon (arm64) **.dmg**. The build is ad-hoc signed and not notarized, so Gatekeeper will block the first launch.

1. Open the disk image and drag **Canoe** to Applications.
2. Right-click (or Control-click) the app and choose **Open**, then confirm.

If macOS still refuses, open **System Settings → Privacy &amp; Security** and click **Open Anyway** for Canoe.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe-macos-arm.dmg">Download for macOS ARM</a>
</div>