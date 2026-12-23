---
layout: post
title: "Audio Lab Guide: Balanced XLR Pad"
description: >-
  Three-resistor balanced XLR U-pad schematic to attenuate a 4.25 Vrms balanced DAC output before a UMC202HD input.
image: /assets/images/turntable-audio/howto-input-trim.png
permalink: /projects/audio-lab/guide/xlr-pad/
tags:
  - audio
  - hardware
---

[User Guide]({{ '/projects/audio-lab/guide/' | relative_url }}) · [Hardware]({{ '/projects/audio-lab/guide/hardware/' | relative_url }}) · **Balanced XLR Pad**

This is a balanced U-pad: three 1 kΩ resistors that cut a balanced XLR output to about a third before it reaches a USB interface like the Behringer UMC202HD.

<figure style="margin: 1.5rem 0;">
<svg viewBox="0 0 680 230" width="100%" role="img" aria-label="Balanced XLR U-pad schematic with three 1 kOhm resistors" style="max-width: 680px; display: block; background: #111614; border: 1px solid #2b3832; border-radius: 6px;">
  <style>
    .lbl { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; fill: #d7e2dc; }
    .sub { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; fill: #8fa399; }
    .val { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; fill: #7be0a8; }
    .wire { stroke: #c5d4cc; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
    .gnd { stroke: #7b8e85; stroke-width: 2; fill: none; stroke-linecap: round; stroke-dasharray: 5 4; }
    .res { stroke: #7be0a8; stroke-width: 2; fill: #17231d; }
    .dot { fill: #7be0a8; }
    .pin { fill: #111614; stroke: #c5d4cc; stroke-width: 2; }
  </style>

  <!-- Headers -->
  <text x="36" y="30" class="lbl" font-weight="600">Source (female XLR)</text>
  <text x="36" y="46" class="sub">e.g. DacMagic · 4.25 Vrms</text>
  <text x="468" y="30" class="lbl" font-weight="600">Interface (male XLR)</text>
  <text x="468" y="46" class="sub">e.g. UMC202HD · 3 kΩ</text>

  <!-- Pin 2 (hot) path -->
  <text x="36" y="88" class="lbl">pin 2 (+)</text>
  <circle cx="116" cy="84" r="4" class="pin"/>
  <line x1="120" y1="84" x2="195" y2="84" class="wire"/>
  <rect x="195" y="74" width="76" height="20" rx="2" class="res"/>
  <text x="233" y="67" text-anchor="middle" class="val">1 kΩ</text>
  <line x1="271" y1="84" x2="540" y2="84" class="wire"/>
  <circle cx="544" cy="84" r="4" class="pin"/>
  <text x="560" y="88" class="lbl">pin 2 (+)</text>

  <!-- Shunt resistor between pin 2 and pin 3 -->
  <circle cx="355" cy="84" r="4" class="dot"/>
  <line x1="355" y1="84" x2="355" y2="100" class="wire"/>
  <rect x="345" y="100" width="20" height="52" rx="2" class="res"/>
  <text x="376" y="130" class="val">1 kΩ</text>
  <line x1="355" y1="152" x2="355" y2="168" class="wire"/>
  <circle cx="355" cy="168" r="4" class="dot"/>

  <!-- Pin 3 (cold) path -->
  <text x="36" y="172" class="lbl">pin 3 (−)</text>
  <circle cx="116" cy="168" r="4" class="pin"/>
  <line x1="120" y1="168" x2="195" y2="168" class="wire"/>
  <rect x="195" y="158" width="76" height="20" rx="2" class="res"/>
  <text x="233" y="193" text-anchor="middle" class="val">1 kΩ</text>
  <line x1="271" y1="168" x2="540" y2="168" class="wire"/>
  <circle cx="544" cy="168" r="4" class="pin"/>
  <text x="560" y="172" class="lbl">pin 3 (−)</text>

  <!-- Pin 1 (ground / shield) straight through -->
  <text x="36" y="212" class="sub">pin 1 (gnd)</text>
  <circle cx="116" cy="208" r="4" class="pin"/>
  <line x1="120" y1="208" x2="540" y2="208" class="gnd"/>
  <circle cx="544" cy="208" r="4" class="pin"/>
  <text x="560" y="212" class="sub">pin 1 (gnd)</text>
</svg>
<figcaption style="font-size: 0.85em; opacity: 0.75; margin-top: 0.4rem;">Balanced U-pad: match the two series 1 kΩ resistors on pins 2 and 3 (1% metal film or better) and run pin 1 straight through.</figcaption>
</figure>

## Why you need it

A Cambridge Audio DacMagic puts out 4.25 Vrms on XLR at full scale. In my tests, the Behringer UMC202HD's XLR input started clipping around 3.7 Vrms, even with its own PAD switch on and the gain knob at minimum. That clipping showed up as about 1.2% THD and looked like a DAC fault. With this pad in line, the same signal measured clean at about −98 dB.

The RCA outputs don't need it, because 2.1 Vrms is already below the UMC202HD's clipping point.

## How it works

- Voltage divider — the three 1 kΩ resistors sit in series across pins 2 and 3, 3 kΩ in total. The interface only sees the voltage across the middle resistor: 1 kΩ ÷ 3 kΩ = one third, or −9.5 dB.
- Interface loading — the UMC202HD's 3 kΩ XLR input sits across that middle resistor, so the real cut is about 10 to 11 dB. The input gets roughly 1.2 to 1.3 Vrms, well below clipping.

## Why it's built this way

- One resistor in each leg — keeping pins 2 and 3 matched lets the interface's differential input keep cancelling hum and common-mode noise. Use 1% metal-film resistors (or hand-match the two series ones with a meter).
- Pin 1 straight through — pin 1 is only ground and shield. Almost no signal current flows in it, which keeps channel separation clean.
- 1 kΩ values — high enough to be an easy load for the DAC, and low enough that the UMC202HD's 3 kΩ input doesn't upset the ratio much. At 1 kΩ, thermal noise from the resistors is tiny.

## Tradeoffs

THD is a ratio, so the lower level doesn't change the distortion reading. The tradeoff is noise floor: the signal sits about 10 dB closer to the interface's own noise floor, so noise and broadband crosstalk can read a little higher than at full input swing.
