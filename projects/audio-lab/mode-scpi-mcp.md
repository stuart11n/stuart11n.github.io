---
layout: post
title: "Audio Lab Guide: SCPI and MCP"
description: >-
  Parallel Rigol DHO SCPI capture and local MCP server automation in s16n Audio Lab, with example agent prompts.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/guide/scpi-mcp/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Y-T]({{ '/projects/audio-lab/guide/yt/' | relative_url }}) · [X-Y]({{ '/projects/audio-lab/guide/xy/' | relative_url }}) · [FFT]({{ '/projects/audio-lab/guide/fft/' | relative_url }}) · [Spectrograph]({{ '/projects/audio-lab/guide/spectrograph/' | relative_url }}) · [W&amp;F]({{ '/projects/audio-lab/guide/wf/' | relative_url }}) · [Analyzer]({{ '/projects/audio-lab/guide/analyzer/' | relative_url }}) · [AWG]({{ '/projects/audio-lab/guide/awg/' | relative_url }}) · [Report]({{ '/projects/audio-lab/guide/diag/' | relative_url }}) · **SCPI &amp; MCP**

Both SCPI and MCP need Pro.

## SCPI scope
{: #scpi-scope}

Parallel acquire from a **Rigol DHO** on the LAN while USB capture keeps running.

1. Under **Tools → SCPI scope**, set IP, port, and A/B channel mapping (leave IP blank to hide).
2. Click **Start** in **Analyzer**, **FFT**, or **Measure** to capture RAW WORD on both channels (100k memory for Dynamic Range).
3. Spectra plot beside Live; Measure tabs **1 / 2** show the Rigol `:MEASure` readings; **SCPI Save / Copy** grabs the scope display.
4. Over MCP: set `scpi_host` / `scpi_port` / channels via `lab_set`, then call `lab_scpi` (`analyzer` | `fft` | `measure` | `shot`).

## MCP server
{: #mcp}

1. Enable **Tools → MCP → SERVER ON** (`http://127.0.0.1:18766/mcp`; override with `S16N_LAB_CONTROL_PORT`). For stdio-only hosts, run `s16n-audio-lab --mcp`.
2. Tools — `lab_help`, `lab_get`, `lab_measure`, `lab_set`, `lab_source`, `lab_tone`, `lab_analyzer`, `lab_scpi`, `lab_capture`.
3. `lab_tone` accepts Hz strings (`"2000"`) or presets (`1k`, `3k`, `3150`, `10k`, `sweep`, `pink`) at `0`, `-10`, or `-20` (starting it stops AWG). Analyzer uses `lab_set` (`display_mode: "analyzer"`, `analyzer_test`: `thd|imd|xtalk|dr|riaa`, `analyzer_imd`: `smpte|ccif`, `analyzer_xtalk`: `ltor|rtol`, `analyzer_riaa`: `riaa|iec`) then `lab_analyzer` (`action: "run"`). See `lab_help` for unsupported UI controls.

### Example: MCP-driven measurement report
{: #example-mcp-driven-measurement-report}

Example output: [DacMagic baseline, XLR, before recap (19 Dec 2026)]({{ '/assets/files/audio-lab/dacmagic-baseline-xlr-before-recap.pdf' | relative_url }}), DacMagic XLR into a Behringer UMC202HD with a 10 dB pad. The LLM wrote the report from CSV captures.

Something you can hand an agent:

> Run the Audio Lab bench test on the DacMagic, XLR into the UMC202HD, and give me an objective report as a PDF.

What that turns into:

- `lab_get` / `lab_measure` — read state, list outputs, confirm signal.
- `lab_tone` — play test tones on the chosen output.
- `lab_set` — switch display and analyzer settings.
- `lab_analyzer` — run THD, IMD, crosstalk, and dynamic range. RIAA is the phono-stage test.
- `lab_capture` — save each test as CSV in the exports folder.

### Example: Spectrograph, then a Y-T tone check

Something you can hand an agent:

> Switch to Spectrograph, play a 2 kHz tone, wait until it is detected, show the readouts, and capture a PNG. Then switch to Y-T, change the tone to 2.5 kHz, wait until that is detected, show the readouts, capture again, and stop the tone.

What that turns into:

1. `lab_set` (`display_mode: "sg"`), `lab_tone` (`start`, `2000`, `-10`).
2. Poll `lab_measure` until `peak_hz` settles near 2000 Hz; read out values; `lab_capture` (`png`).
3. `lab_set` (`display_mode: "yt"`), `lab_tone` (`configure`, `2500`).
4. Poll `lab_measure` until `measure.freq_hz` settles near 2500 Hz; read out values; `lab_capture` (`png`).
5. `lab_tone` (`stop`).

PNG capture grabs the painted plot, so the window must be visible.
