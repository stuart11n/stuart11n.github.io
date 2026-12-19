---
title: Record Dewarping
subtitle: "Flatten a warped record with a 3D printer's heated bed and two sheets of glass."
description: >-
  How to flatten a warped vinyl record using a 3D printer's heated bed, two sheets of glass and a simple 2-hour G-code file.
image: /assets/images/record-dewarping/record-on-bed.jpg
homepage: true
homepage_order: 112
tags:
  - project
  - audio
card_desc: "Flattens a warped record on the printer bed."
---

I flatten warped records on my 3D printer bed. A warp makes the stylus ride up and down and the tonearm never settles. Vinyl goes soft when it's gently warmed, so a warp can be pressed flat again. I heat mine to 57&nbsp;&deg;C between two sheets of glass. That's warm enough for the vinyl to relax and flatten, and cool enough that the grooves and the label stay intact. The bed holds that temperature for hours. Sunlight is uncontrolled: a dark record can get far hotter than you meant, the heat is uneven, and a few extra degrees can damage the grooves. The printer stays at 57&nbsp;&deg;C for the whole soak, so the record warms evenly and doesn't overshoot.

Please try this on a record you don't mind losing first. You do this at your own risk. Results may not be optimal on vinyl with lipped edges. The one in the video is lipped, and it was vastly improved.

## Before and after

This vinyl was pulled off the press too fast.

**Before**

<video class="center-image" autoplay muted loop playsinline preload="auto" poster="/assets/images/record-dewarping/before.jpg" src="/assets/images/record-dewarping/before.mp4" aria-label="Warped record spinning on a turntable"></video>

**After**

<video class="center-image" autoplay muted loop playsinline preload="auto" poster="/assets/images/record-dewarping/after.jpg" src="/assets/images/record-dewarping/after.mp4" aria-label="The same record after dewarping, spinning flat on a turntable"></video>

## What you need

- A 3D printer with a heated bed large enough to hold a 12" record (mine is a Bambu Lab H2C)
- Two flat sheets of glass, each larger than the record
- The [G-code file](/assets/files/dewarp.gcode) below

## How it works

The record is sandwiched between the two sheets of glass and set on the heated bed. The bed warms the glass, the glass warms the record evenly and holds it flat. The G-code heats the bed to the target temperature, holds it there for two hours, then turns the heat off.

![A record between two sheets of glass on the printer bed](/assets/images/record-dewarping/record-on-bed.jpg){: .center-image }

The two-hour hold is a heat soak. It gives the glass and the record time to come up to temperature and settle there, so the temperature is stable the whole time.

Glass stays flat at these temperatures, spreads the heat evenly, and doesn't flex or deform.

## Steps

1. Wipe the glass and the record. Any grit between the record and the glass will be pressed into the vinyl.
2. Put the first sheet of glass on the bed, the record on top of it, and the second sheet of glass on top of the record.
3. Send the file below to the printer like any other print, then press Print.

   ![The printer's Plate to Print screen showing dewarp.gcode](/assets/images/record-dewarping/printer-screen.jpg){: .center-image .small-image }
4. The bed heats to 57&nbsp;&deg;C, soaks for two hours, then switches off.
5. Don't pull the record out while it's warm and soft. Leave it between the glass until everything is back at room temperature, so it sets flat.

## The G-code

This G-code is for a Bambu Lab H2C.

[Download dewarp.gcode](/assets/files/dewarp.gcode)

```gcode
; Header for Bambu Printer Recognition
; total_page_number: 1
M104 S0         ; Hotend off
M84             ; Disable stepper motors
M107            ; Fan off
M190 S57        ; Wait for Bed 57C
G4 S7200        ; Hold 2 hours (7200s)
M140 S0         ; Bed off
```

What each line does:

| Line | Purpose |
|---|---|
| `M104 S0` | Makes sure the hotend is off. Only the bed is needed. |
| `M84` | Disables the stepper motors so nothing moves while it sits. |
| `M107` | Turns the part-cooling fan off. |
| `M190 S57` | Heats the bed to 57&nbsp;&deg;C and waits until it gets there. |
| `G4 S7200` | Dwell: holds for 7200 seconds (2 hours) while the bed stays at temperature. |
| `M140 S0` | Turns the bed heater off. |

The first two comment lines are there so Bambu printers recognize the file. I've only used this on the H2C. On another printer you can drop those two lines.

## Tuning

- Temperature — change the number in `M190 S57`. Vinyl softens as it warms, so don't go hotter than you need to.
- Time — change the number in `G4 S7200`. The value is in seconds, so 3 hours would be `G4 S10800`.
- A warp that returns usually needs a longer hold or a slower cool-down.

## Other turntable projects

- [Stylus Saver](/projects/stylus-saver/) — cuts power when a manual side runs too long, and tracks stylus hours
- [ToF Stylus Saver](/projects/tof-stylus-saver/) — watches the tonearm and cuts turntable power
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [GyroTach](/projects/gyrotach/) — phone on the platter for RPM and wow and flutter
- [Audio Lab](/projects/audio-lab/) — scope, wow and flutter, and cartridge alignment
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables
- [KindleID](/projects/kindleid/) — shows the cover of the record you're playing

<div class="cta-row">
  {% include bmc-button.html %}
</div>
