---
layout: post
title: Beam
subtitle: "Full-screen web remotes for vintage Sony and Kenwood decks, hosted directly on the Canoe ESP32-S3 IR blaster."
description: >-
  Part of Canoe: full-screen mobile web remotes for vintage Sony DAT, MiniDisc, cassette, and CD decks plus a Kenwood CD player, running entirely on a LOLIN S3 Mini (ESP32-S3) IR blaster.
image: /assets/images/soft-remote/hero.png
permalink: /projects/soft-remote/
homepage: true
homepage_order: 29
tags:
  - project
  - audio
  - software
keywords:
  - Beam
  - IR remote
  - infrared
  - SIRC
  - Sony RM-D70
  - DTC-A7
  - RM-D33M
  - MDS-JB930
  - RM-J701
  - TC-K679ES
  - RM-D715
  - CDP-C77ES
  - Kenwood RC-P5030
  - DP-5030
  - DAT
  - MiniDisc
  - cassette
  - CD player
  - PWA
  - Canoe
  - ESP32-S3
  - LOLIN S3 Mini
card_desc: "Full-screen web remotes for vintage Sony and Kenwood decks, running directly on the Canoe ESP32-S3 IR blaster."
card_wide: true
---

![All five Beam layouts side by side: RM-D70, RM-D33M, RM-J701, RM-D715, and RC-P5030](/assets/images/soft-remote/hero.png){: .center-image }

Vintage audio decks almost never show up with their original remotes, and the replacement costs half as much as the deck. Beam is now part of [Canoe](/projects/canoe/) (`firmware/dat-ir-s3`) — there is no separate Go server, Raspberry Pi, or proxy. The entire web UI (all five phone-sized remotes, SVG logos, and IR code tables) is packed into flash and served directly by the **ESP32-S3** blaster at `http://canoe-ir.local/`.

Swipe left or right between decks, or tap a pill in the top bar. Holding a button repeats the command just like a physical remote, and an IR LED indicator in the status bar flashes on each transmit.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?v=3" title="Interactive Beam preview — swipe or tap a pill to switch between all five remotes" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### Defined remotes

Each remote is modeled from the original faceplate layout and backed by an embedded JSON profile with protocol, carrier frequency, address, command, repeat count, and frame timing.

#### Sony RM-D70 — DTC-A7 DAT deck

Full 5×12 layout for the Sony DTC-A7, including START / SKIP / END ID write and erase, RMS programming, counter and date controls, brushed metal transport plate, and CD synchro keys.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d70&amp;v=3" title="Sony RM-D70 web remote for the DTC-A7 DAT deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D33M — MDS-JB930 MiniDisc deck

Complete MiniDisc remote with the 25-key alphanumeric grid for titling discs, edit/menu controls, time-machine record (`T.REC`), music sync, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d33m&amp;v=3" title="Sony RM-D33M web remote for the MDS-JB930 MiniDisc deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-J701 — TC-K679ES cassette deck

Compact cassette remote with counter reset/memory, monitor, brushed metal transport block, and CD synchro controls.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-j701&amp;v=3" title="Sony RM-J701 web remote for the TC-K679ES cassette deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D715 — CDP-C77ES CD changer

5-disc changer remote with direct disc selection, 20-track keypad and letter labels for disc memo input, DSP select/flat, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d715&amp;v=3" title="Sony RM-D715 web remote for the CDP-C77ES CD changer" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Kenwood RC-P5030 — DP-5030 CD player

Kenwood CD player remote with play mode, 20-track keypad, peak search, A-B repeat, dimmer, time display, and output level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rc-p5030&amp;v=3" title="Kenwood RC-P5030 web remote for the DP-5030 CD player" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### How it works

1. **Everything lives on the S3.** `pack_web.py` bundles `firmware/dat-ir-s3/web/` (HTML, CSS, SVG logos, icons, manifest) and the five remote profiles from `devices/*.json` into a single gzipped `PROGMEM` header (`web_assets.h`, ~48.5 KB in flash). There is no LittleFS image to upload and no external server to run.
2. **Direct to the IR queue.** Each button looks up its `IR <protocol> <carrier_hz> <repeats> <frame_ms> <address> <command>` line in JavaScript and posts it as `text/plain` to `/api/send` (a relative URL with no hardcoded IP). The S3’s built-in `WebServer` on port **80** passes the line straight into the firmware’s `handle()` parser and onto the FreeRTOS TX queue — no TCP hop and no JSON parser on the microcontroller.
3. **Dedicated TX core.** A FreeRTOS task pinned to **core 1** transmits bursts (Sony SIRC 12/15/20, NEC, and RC5) so Wi-Fi and HTTP never stretch mark/space timing. Core 0 serves HTTP (port **80**), [Canoe](/projects/canoe/#remote)’s TCP link (port **9750**, up to four concurrent clients), and USB CDC (**115200** baud) simultaneously.
4. **Phone shortcut.** Open `http://canoe-ir.local/` (or the board’s DHCP IP) on any phone or browser on the same Wi-Fi network. Add it to the home screen for a full-screen remote with no browser chrome.

### Building the ESP32-S3

![ESP32-S3 mini board used for Beam and Canoe](/assets/images/canoe/ir-board.png){: .center-image style="max-width: 240px;" }

#### Parts

- **LOLIN / WeMos S3 Mini** (ESP32-S3, 4 MB flash)
- **3-pin 940 nm IR transmitter module** (active-high, with onboard MOSFET driver)
- **3-pin 38 kHz TSOP receiver** *(optional — for learning new codes and confirming TX in Canoe)*

#### Wiring

| Module pin | ESP32-S3 Mini | Notes |
| --- | --- | --- |
| IR TX **IN** | **GPIO 1** | Active-high, 3.3 V logic |
| IR TX **VCC** | **5 V** | Use a separate 5 V supply sharing **GND** for 1 W+ emitters (~350–700 mA) |
| IR TX **GND** | **GND** | |
| TSOP **OUT** *(optional)* | **GPIO 11** | Verify pin order (`OUT · GND · VCC` is typical) |
| TSOP **GND** *(optional)* | **GND** | |
| TSOP **VCC** *(optional)* | **3.3 V** | Not 5 V — S3 GPIO is 3.3 V |

Status uses the onboard **WS2812B RGB LED** on **GPIO 48**: dim green/cyan while idle or on activity, three amber flashes when Wi-Fi joins, and amber 2 Hz during Canoe’s mark warning (`WARN ON`).

#### Firmware

1. Clone [`s16n-canoe`](https://github.com/stuart11n/s16n-canoe) and install the **esp32** board package plus the **IRremoteESP8266** library.
2. Create `firmware/dat-ir-s3/wifi_secrets.h` (or edit `wifi_config.h`) with your Wi-Fi credentials:
   ```cpp
   #pragma once
   static const char *WIFI_SSID = "your-ssid";
   static const char *WIFI_PASS = "your-password";
   ```
3. *(Only if you edit the web UI or `devices/*.json`)* — rebuild `web_assets.h`:
   ```bash
   python firmware/dat-ir-s3/pack_web.py
   ```
4. Compile and flash with **LOLIN S3 Mini**, **USB Mode: Hardware CDC and JTAG**, **USB CDC On Boot: Enabled** (keeps the board on one COM port across resets):
   ```bash
   arduino-cli compile --fqbn esp32:esp32:lolin_s3_mini:USBMode=hwcdc,CDCOnBoot=cdc firmware/dat-ir-s3
   arduino-cli upload -p <PORT> --fqbn esp32:esp32:lolin_s3_mini:USBMode=hwcdc,CDCOnBoot=cdc firmware/dat-ir-s3
   ```
5. After reset, the board joins Wi-Fi (three amber flashes) and prints its IP on USB (`115200` baud). Open **`http://canoe-ir.local/`** in your browser.

For the full line protocol and `RX` learning notes, see **[Canoe IR blaster reference](/projects/canoe/ir/)**.
