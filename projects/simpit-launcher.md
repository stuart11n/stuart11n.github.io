---
layout: post
title: Simpit Launcher
subtitle: "One START and one STOP for your flight pit and racing pit."
description: >-
  Single START and STOP control for a sim pit: applications, webhooks, Shelly relays, COM ports, and a few Windows tweaks, with separate Flight and Racing profiles.
image: /assets/images/simpit-launcher/main.png
permalink: /projects/simpit-launcher/
homepage: true
homepage_order: 35
tags:
  - project
  - software
  - aviasim
card_desc: "Ordered START and STOP for flight and racing sim pits."
card_wide: true
---

A sim pit needs to come up in the right order and shut down cleanly afterward. Mine mixes apps, webhooks, Shelly relays, COM ports, and small Windows tweaks. I used to keep separate lists in batch files for flight and racing. Simpit Launcher runs those sequences on START and tears them down on STOP, from the tray menu or the command line. The app is free.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/simpit-launcher/releases/latest/download/SimpitLauncherSetup.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="https://github.com/stuart11n/simpit-launcher" target="_blank" rel="noopener noreferrer">View on GitHub</a>
  {% include bmc-button.html %}
</div>

![Simpit Launcher main window](/assets/images/simpit-launcher/main.png){: .center-image }

### Features

- Ordered START and STOP task lists for each profile.
- A per-task delay in seconds, so a long-running step can continue while the list moves on.
- Separate profiles with their own lists and names (Rename).
- A live status panel for GPU power limit, CPU plan, firewall, and realtime threat scanning.
- Progress display and a run log; full history lives on the Log tab.
- Desktop Start and Stop shortcuts for the active profile.
- System tray support — hide on close or minimize, and Start, Stop, and Exit from the tray menu.
- Optional start on login.
- Command-line start and stop for scripts and shortcuts.

### Task types

- **Executable** launches an `.exe`, `.bat`, `.cmd`, or a URI (`steam://...`). On stop, the app can kill the process or force-kill it.
- **Webhook** sends one HTTP GET on start and another on stop.
- **Shelly** turns a Shelly relay on or off by IP address.
- **COM command** writes the configured start and stop text to a serial port.
- **System** toggles firewall, Defender realtime scanning, USB power saving, and max CPU and GPU performance.

### Requirements

- Windows 10/11 x64