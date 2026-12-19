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

Vintage audio decks rarely come with their original remotes. Beam packs five full-screen, phone-sized remotes and their IR code tables into flash and serves them straight from the **ESP32-S3** blaster at `http://canoe-ir.local/`.

Swipe between decks or tap a top pill. Hold any button to repeat.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?v=3" title="Interactive Beam preview — swipe or tap a pill to switch between all five remotes" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### Remotes

Each remote matches the original faceplate and embeds its protocol, carrier frequency, address, command, repeat count, and frame timing.

#### Sony RM-D70 — DTC-A7 DAT deck

START / SKIP / END ID write and erase, RMS programming, counter/date controls, transport plate, and CD synchro.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d70&amp;v=3" title="Sony RM-D70 web remote for the DTC-A7 DAT deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D33M — MDS-JB930 MiniDisc deck

25-key alphanumeric titling grid, edit/menu controls, `T.REC`, music sync, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d33m&amp;v=3" title="Sony RM-D33M web remote for the MDS-JB930 MiniDisc deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-J701 — TC-K679ES cassette deck

Counter reset/memory, monitor, transport block, and CD synchro.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-j701&amp;v=3" title="Sony RM-J701 web remote for the TC-K679ES cassette deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D715 — CDP-C77ES CD changer

5-disc selection, 20-track keypad with memo letters, DSP select/flat, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rm-d715&amp;v=3" title="Sony RM-D715 web remote for the CDP-C77ES CD changer" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Kenwood RC-P5030 — DP-5030 CD player

Play mode, 20-track keypad, peak search, A-B repeat, dimmer, time display, and output level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html' | relative_url }}?remote=rc-p5030&amp;v=3" title="Kenwood RC-P5030 web remote for the DP-5030 CD player" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### Hardware

![ESP32-S3 mini board used for Beam and Canoe](/assets/images/canoe/ir-board.png){: .center-image style="max-width: 240px;" }

#### Parts & wiring

- **LOLIN / WeMos S3 Mini** (ESP32-S3, 4 MB flash)
- **3-pin 940 nm IR TX module** (active-high, onboard MOSFET)
- **3-pin 38 kHz TSOP RX** *(optional — learn codes and confirm TX in Canoe)*

| Pin | ESP32-S3 Mini | Notes |
| --- | --- | --- |
| IR TX **IN / VCC / GND** | **GPIO 1 / 5 V / GND** | Use a separate 5 V supply for 1 W+ emitters |
| TSOP **OUT / VCC / GND** | **GPIO 11 / 3.3 V / GND** | Optional; 3.3 V only |

#### Status LED (GPIO 48)

- **Dim green, fast blink:** joining Wi-Fi
- **Dim green, slow blink:** USB connected
- **Dim green, flash:** IR TX/RX activity (solid on `CARRIER` / `TEST`)
- **Dim amber, slow pulse:** `Beam-Setup` AP mode
- **Amber, 3 flashes:** Wi-Fi connected
- **Bright amber, 2 Hz:** `WARN ON` (cleared by next non-`PING` command)

### Wi-Fi setup

- **Captive portal:** If no credentials are saved (or Wi-Fi fails for 20 s), join **`Beam-Setup`**, open **`http://192.168.4.1/`**, and save your 2.4 GHz SSID and password. Change networks later at **`http://canoe-ir.local/wifi`**.
- **USB / TCP:** Send `WIFI SET "<ssid>" "<password>"` (quotes optional without spaces; password optional), `WIFI SETUP`, or `WIFI CLEAR` over USB (`115200`) or TCP `9750`.

### Using with Canoe

- Open **REMOTE** on [Canoe](/projects/canoe/)’s **Master** tab, connect via **WIFI** (`canoe-ir.local:9750`) or **COM** (`115200`), pick a **Deck** profile, and click **OPEN** → **PING** (`PONG`).
- Manual keys send single bursts; part playback and **SYNC REC** fire timed track marks, **END ID**, and **STOP**.
- Custom/override profile JSONs go in `%APPDATA%\Canoe\devices` (Windows), `~/Library/Application Support/Canoe/devices` (macOS), or `~/.config/Canoe/devices` (Linux).

### Protocol {#protocol}

LF-terminated (`\n`). Over HTTP, `/api/send` on port `80` accepts the same `IR …` line as `text/plain`.

```text
PING
WIFI
WIFI SET "<ssid>" "<password>"
WIFI SETUP
WIFI CLEAR
IR <protocol> <carrier_hz> <repeats> <frame_ms> <address> <command>
WARN ON | WARN OFF
TEST | CARRIER | STOP
```

- **Protocols:** `sirc12`, `sirc15`, `sirc20`, `nec`, `rc5` (e.g. `IR sirc12 40000 5 45 28 62`)
- **Replies:** `PONG`, `WIFI st=<n> ssid=<name> ip=<ip> rssi=<dBm>`, `OK`, `ERR command|protocol|range|queue|carrier`
- **Unsolicited RX:** `RX <protocol> <address> <command>`, `RX REPEAT`, `RX UNKNOWN bits=<n> value=0x<hex>`
