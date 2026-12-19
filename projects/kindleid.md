---
layout: post
title: KindleID
subtitle: "A Raspberry Pi identifies what you're playing; a jailbroken Kindle shows the cover on e-ink."
description: >-
  Now playing on a jailbroken Kindle. A Raspberry Pi captures audio with a USB microphone, identifies the track with Shazam or AudD, and the Kindle displays the album cover on e-ink.
image: /assets/images/kindleid/hero.jpg
permalink: /projects/kindleid/
homepage: true
homepage_order: 26
tags:
  - project
  - audio
  - software
keywords:
  - Kindle
  - e-ink
  - Shazam
  - AudD
  - now playing
  - turntable
  - vinyl
  - Raspberry Pi
  - music identification
card_desc: "Pi identifies the track; the Kindle draws the cover on e-ink."
card_wide: true
---

![KindleID e-ink frame showing Van Halen 1984](/assets/images/kindleid/hero.jpg){: .center-image }

When you play a record, the frame shows what is on the turntable: cover art, title, artist, and year. The Kindle is not doing the listening. A Raspberry Pi on the same network has a USB microphone, sends a short clip to Shazam or AudD, and the Kindle only fetches a grayscale PNG and paints it to the screen. Mine is a Paperwhite in a wood frame with the USB port on the left, sitting on the shelf with the records. The Van Halen sleeve in the photo is a real result, not a mockup.

When the room goes quiet, the display stops holding the last track and switches to the weather instead. You can optionally add radar and SolarEdge production numbers if your inverter speaks Modbus.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/kindleID" target="_blank" rel="noopener noreferrer">View on GitHub</a>
</div>

![KindleID on the shelf next to the vinyl](/assets/images/kindleid/shelf.jpg){: .center-image }

![Turntables and the framed Kindle](/assets/images/kindleid/setup.jpg){: .center-image }

### How it works

1. **Listen.** The Pi captures audio from a USB microphone using ALSA `arecord`. (I use WASAPI when developing on Windows.) The capture is mono at 16 kHz, which is what the fingerprinting services expect.
2. **When to ask.** A small state machine watches the input level. After the sound settles, it sends a clip. If the room stays quiet for a while, the idle screen appears. While music is playing, it asks again about once a minute so you are not hammering Shazam on every snare hit.
3. **Identify.** The clip goes to **Shazam** through [`goshazam`](https://github.com/alexgorbatchev/goshazam), or **AudD**, or both at once with the first hit winning. The result includes title, artist, album, year, and a cover URL.
4. **Render.** The Pi builds a grayscale PNG sized for that Paperwhite, with cover art and type. The layout is softly rotated because I mount the Kindle on its side.
5. **Show.** A KUAL extension polls `http://<pi>:8080/version`. When the hash changes, it downloads `/screen.png` and paints it with **FBInk**. Frontlight and screensaver behavior go through `lipc`.

The idle screen uses the same pipeline: Open-Meteo for weather, optional radar, and SolarEdge Modbus if the inverter responds.

![KindleID idle screen, weather, solar flow, and forecast](/assets/images/kindleid/idle.jpg){: .center-image }

### Hardware

- A **jailbroken Kindle** with **KUAL** and **FBInk**. Settings include Paperwhite 5, 6, and 7 screen sizes. I mount mine on its side with the USB port on the left.
- A **Raspberry Pi** on the LAN. The board I tested is an original 2011 Pi 1 Model B (ARMv6, Raspberry Pi OS Legacy Lite armhf). If that can keep up, a newer Pi has plenty of headroom.
- A **USB microphone**, or any other ALSA capture device.
- Optional — a SolarEdge inverter on Modbus TCP, used only for the idle screen.

### Software

- A Go service on the Pi (`kindle-shazam`) that listens, decides when to identify, renders the screen, and serves HTTP on port **8080**.
- The Kindle KUAL extension **Now Playing**. Starting it stops the stock UI and runs the poll loop. If you cannot get back into KUAL, the **/settings** page in a browser includes a path to restore the normal Kindle UI.
- Identify mode can be `shazam`, `audd`, or `both`. AudD requires an API token.
- **/settings** in a browser exposes thresholds, provider choice, location, screen size, and frontlight controls.

![KindleID settings page, lat and long blurred](/assets/images/kindleid/settings.jpg){: .center-image }

Deploy from a filled-in `config.local.json` with `deploy/pi/deploy.ps1`. The script cross-builds with `GOARM=6`, installs systemd and the env file, and can copy the extension to the Kindle when it is connected over USB.

![Kindle taped to a wooden frame with a 3D-printed stand](/assets/images/kindleid/mount.jpg){: .center-image }

## Other turntable projects

- [Record Dewarping](/projects/record-dewarping/) — flatten a warped record with a heated bed and two sheets of glass
- [Stylus Saver](/projects/stylus-saver/) — cuts power when a manual side runs too long, and tracks stylus hours
- [ToF Stylus Saver](/projects/tof-stylus-saver/) — watches the tonearm and cuts turntable power
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [GyroTach](/projects/gyrotach/) — phone on the platter for RPM and wow and flutter
- [Audio Lab](/projects/audio-lab/) — scope, wow and flutter, and cartridge alignment
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables