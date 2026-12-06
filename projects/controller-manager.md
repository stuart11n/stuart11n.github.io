---
layout: post
title: s16n Controller Manager
subtitle: "See the HID inputs, and back up s16n device settings."
description: >-
  Windows tool that shows live HID buttons, axes, hats, and encoders, and can read, write, and back up settings on s16n devices.
image: /assets/images/controller-manager/monitor.jpg
permalink: /projects/controller-manager/
homepage: true
homepage_order: 30
tags:
  - project
  - software
  - aviasim
card_desc: "See the HID inputs, and back up s16n device settings."
card_wide: true
---


Press a button and see which input moved. One tab per joystick, gamepad, or multi-axis controller, with the s16n boxes first. Encoders are derived out of the button pulses, with the average time between them. Free.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/controller-manager-latest/s16n-controller-manager.exe">Download for Windows</a>
  {% include bmc-button.html %}
</div>

![s16n Controller Manager Monitor tab](/assets/images/controller-manager/monitor.jpg){: .center-image }

### Features

- HID joysticks, gamepads, and multi-axis controllers, including hot plug and unplug
- One tab per device. s16n boxes sort to the front
- Live buttons, axes, hats, and any encoders it has found
- Encoder detection from button pulse trains, with the mean pulse time
- Pressed, recent, and idle, in different colors, with an optional fade
- A log of input events, with timestamps and the gap since the last one
- VID, PID, serial, capabilities, and a Copy button
- A product photo when it knows the s16n device

### Settings (supported devices)

Known s16n devices get a **Settings** tab.

- **Fetch.** Read the config off the device
- **Write.** Send the edits back
- **Backup** and **Restore.** A file of that config, for when a write was a mistake

### Requirements

- Windows 10/11 x64
