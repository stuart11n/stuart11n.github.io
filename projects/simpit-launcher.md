---
layout: post
title: Simpit Launcher
subtitle: "START and STOP for the flight pit and the racing pit."
description: >-
  One START and one STOP for a sim pit: apps, webhooks, Shelly relays, COM ports, and a few Windows tweaks. Flight and Racing profiles.
image: /assets/images/simpit-launcher/main.png
permalink: /projects/simpit-launcher/
homepage: true
homepage_order: 35
tags:
  - project
  - software
  - aviasim
card_desc: "START and STOP for the flight pit and the racing pit."
card_wide: true
---

A pit has to come up in order, and go away again after. Apps, a webhook, a Shelly, a COM port, a Windows tweak. I had that list in batch files. Flight and Racing each keep their own. START runs it. STOP tears it down. The tray menu and the command line do the same thing. Free.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/simpit-launcher/releases/latest/download/SimpitLauncherSetup.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="https://github.com/stuart11n/simpit-launcher" target="_blank" rel="noopener noreferrer">View on GitHub</a>
  {% include bmc-button.html %}
</div>

![Simpit Launcher main window](/assets/images/simpit-launcher/main.png){: .center-image }

### Features

- Ordered START and STOP lists, per profile
- A delay on each task, in seconds, so a step can keep going while the list moves on
- Profiles with their own lists and names (Rename)
- A live status panel: GPU power limit, CPU plan, firewall, realtime threat scanning
- Progress and a run log. The full history is on the Log tab
- Desktop Start and Stop shortcuts for the active profile
- System tray. Hide on close or minimize. Start, Stop, and Exit from the tray menu
- Start on login, if you want it
- Command-line start and stop, for scripts and shortcuts

### Task types

- **Executable.** Launch an `.exe`, `.bat`, `.cmd`, or a URI (`steam://...`). On stop, kill it, or force-kill it
- **Webhook.** An HTTP GET for start, another for stop
- **Shelly.** Turn a Shelly relay on or off, by IP
- **COM command.** Write the start text and the stop text to a serial port
- **System.** Firewall, Defender realtime scanning, USB power saving, max CPU and GPU performance

### Requirements

- Windows 10/11 x64
