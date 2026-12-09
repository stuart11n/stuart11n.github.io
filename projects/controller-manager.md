---
layout: post
title: s16n Controller Manager
subtitle: "Watch HID inputs live and back up s16n device settings."
description: >-
  Windows tool that shows live HID buttons, axes, hats, and encoders, and can read, write, and back up settings on supported s16n devices.
image: /assets/images/controller-manager/monitor.jpg
permalink: /projects/controller-manager/
homepage: true
homepage_order: 30
tags:
  - project
  - software
  - aviasim
card_desc: "Live HID monitoring and backup for s16n device settings."
card_wide: true
---

Press a button on a controller and see exactly which HID input moved. The app opens one tab per joystick, gamepad, or multi-axis controller, with s16n hardware listed first. It derives encoder motion from button pulse trains and shows the average time between pulses. The app is free.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/controller-manager-latest/s16n-controller-manager.exe">Download for Windows</a>
  {% include bmc-button.html %}
</div>

![s16n Controller Manager Monitor tab](/assets/images/controller-manager/monitor.jpg){: .center-image }

### Features

- Monitors HID joysticks, gamepads, and multi-axis controllers, including hot plug and unplug.
- Each device gets its own tab; recognized s16n boxes sort to the front.
- Shows live buttons, axes, hats, and any encoders the app has detected.
- Detects encoders from button pulse trains and reports the mean pulse interval.
- Highlights pressed, recent, and idle inputs in different colors, with an optional fade.
- Keeps a timestamped log of input events, including the gap since the previous event.
- Displays VID, PID, serial, and capabilities, with a Copy button for the details.
- Shows a product photo when the device is a known s16n unit.

### Settings (supported devices)

Known s16n devices also get a **Settings** tab.

- **Fetch** reads the configuration stored on the device.
- **Write** sends your edits back to the device.
- **Backup** and **Restore** save or load a file of that configuration, useful if a write was a mistake.

### Requirements

- Windows 10/11 x64