---
layout: post
title: GyroTach
subtitle: "Phone on the platter for RPM and wow and flutter."
description: >-
  Place the phone face-up on the platter to read RPM and wow and flutter from the built-in gyro, with DIN, JIS, NAB, and 2σ reporting.
image: /assets/images/turntable-audio/rpm-card.jpg
permalink: /projects/gyrotach/
homepage: true
homepage_order: 121
tags:
  - project
  - audio
  - software
card_desc: "Phone on the platter for RPM and wow and flutter."
---

I made GyroTach so I can drop a phone face-up on the platter and read RPM. The gyroscope also reports wow and flutter at 16⅔, 33⅓, 45, and 78 RPM. Flutter can follow DIN, JIS, NAB, or 2σ weighting.

<div class="cta-row">
  <a class="btn btn--primary" href="https://rpm.s16n.com/" target="_blank" rel="noopener noreferrer">Open GyroTach</a>
  {% include bmc-button.html %}
</div>

![GyroTach RPM and wow and flutter meter](/assets/images/turntable-audio/rpm.jpg){: .center-image .small-image }


## Limitations of MEMS sensors

GyroTach reads the gyroscope in your phone. That's a MEMS (micro-electromechanical) sensor, and every phone-based RPM or wow &amp; flutter app has the same hardware limits.

Wow &amp; flutter is a tiny, fast change in speed. A figure like 0.05% on a good turntable means the platter speed changes by only a few hundredths of a percent, many times a second.

- Noise floor — consumer MEMS gyroscopes have noise and drift. At a few hundred degrees per second of platter rotation, a variation of 0.05% to 0.1% can be close to the noise of the sensor itself. A phone can't tell you whether a very good deck is excellent or merely good.
- Sample rate and timing — phones deliver sensor readings at a limited rate, and the timing isn't perfectly even. GyroTach runs in the browser, and the browser sets the rate. It's built around 60 readings per second and uses the rate your phone actually delivers. A native app can do somewhat better, because the phone's motion framework typically delivers gyroscope readings at up to about 100 per second, still well below the rate the sensor chip uses internally. At 60 per second nothing above 30&nbsp;Hz can be captured, and at 100 per second the ceiling is 50&nbsp;Hz. Flutter extends to around 200&nbsp;Hz in the standards, so either way the top of the band isn't seen. Uneven timing also adds apparent variation that isn't there.

  Going from 60 to 100 readings per second, which a native app may get, would help only modestly. The DIN and JIS weighting centers on 4&nbsp;Hz and falls away above it, so content between 30 and 50&nbsp;Hz contributes little to those figures. It matters more for the unweighted NAB and 2σ figures, which count everything that's captured. The sensor's noise floor is still the main limit on how small a variation can be resolved. Content above the ceiling is either filtered out by the sensor or folded back in as false lower-frequency variation, depending on the sensor.
- Weighting — the DIN and JIS figures use a 4&nbsp;Hz weighting filter. GyroTach implements it as a single second-order band-pass filter, which approximates the weighting curve in the standards. The DIN and JIS numbers follow the method of those standards. They aren't certified measurements.
- Absolute accuracy — offsets and scale errors in the sensor mean the absolute RPM can be off by a fraction of a percent. Variation around the average is less affected. You still can't claim a precise speed from it.
- Load — a phone on the platter adds mass, can sit slightly off-center, and changes the load on the motor and bearing. That can change the thing you're measuring.
- Platter only — a tachometer on the platter sees the platter's rotation. It doesn't see an off-center hole, a warped record, or anything the stylus and tonearm do in the groove, all of which you can hear as wow &amp; flutter.

Use GyroTach to check that a turntable runs at the right speed, to see whether speed is steady, and to compare before and after an adjustment, such as a new belt or a different surface. Treat the wow &amp; flutter result as an indication. Manufacturer spec-sheet figures are measured with a test record and dedicated equipment.

For a measurement you can compare to a spec sheet, play a 3150&nbsp;Hz test tone and measure it with an audio-based meter. That measures what the stylus actually reads, including the record and the whole playback chain. The wow &amp; flutter meter in [Audio Lab](/projects/audio-lab/) does this from a USB line-in.

## Other turntable projects

- [Record Dewarping](/projects/record-dewarping/) — flatten a warped record with a heated bed and two sheets of glass
- [Stylus Saver](/projects/stylus-saver/) — cuts power when a manual side runs too long, and tracks stylus hours
- [ToF Stylus Saver](/projects/tof-stylus-saver/) — watches the tonearm and cuts turntable power
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [Audio Lab](/projects/audio-lab/) — scope, wow and flutter, and cartridge alignment
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables
- [KindleID](/projects/kindleid/) — shows the cover of the record you're playing