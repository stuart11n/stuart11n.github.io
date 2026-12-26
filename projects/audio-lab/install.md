---
layout: post
title: "Audio Lab Guide: Install (Windows, Linux, macOS)"
description: >-
  Installing s16n Audio Lab on Windows, Linux, and macOS Apple Silicon, plus Windows WASAPI exclusive sample rate behavior.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/guide/install/
tags:
  - audio
  - software
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · **Install** · [Hardware]({{ '/projects/audio-lab/guide/hardware/' | relative_url }})

Minimum window width is **1280 px**.

## Windows
{: #windows}

Download the single executable and run it. No installer is needed, and settings stay local.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
</div>

### Sample rate (Windows exclusive)
{: #sample-rate-windows-exclusive}

On Windows, Audio Lab opens capture and playback in **WASAPI exclusive** mode and sets the device clock from **IO** (preferred rate). You don't need to match Playback/Recording formats in Windows Sound Control Panel.

![Audio Lab IO panel with preferred rate set to 48 kHz](/assets/images/turntable-audio/howto-io.png){: .center-image }

1. On **IO**, select the interface and preferred rate (**48 kHz** for most work; 96 or 192 kHz if needed).
2. Click **Live** to reopen (status shows `live · exclusive · …`).
3. Start AWG or Analyzer; output opens exclusive at the same rate.

Linux, macOS, and shared-mode Windows apps follow the host mix rate.

## Linux
{: #linux}

x86_64, **glibc 2.35+** (Ubuntu 22.04, Debian 12, Fedora 36+).

```
# Fedora
sudo dnf install alsa-lib gtk3 libxkbcommon libxcb mesa-libGL libX11

# Debian / Ubuntu
sudo apt install libasound2 libgtk-3-0 libxkbcommon0 libxcb-shape0 libxcb-xfixes0 libgl1 libx11-6
```

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-linux">Download for Linux</a>
</div>

## macOS
{: #macos}

Apple Silicon `.dmg` (unsigned). Drag **s16n Audio Lab** to Applications. On first launch, either Control-click and choose **Open**, or allow it under **System Settings → Privacy &amp; Security → Open Anyway**.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab-macos-arm.dmg">Download for macOS ARM</a>
</div>

---

Next: [Hardware and calibration]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}) · [User Guide]({{ '/projects/audio-lab/guide/' | relative_url }})
