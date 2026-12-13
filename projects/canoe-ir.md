---
layout: post
title: Canoe IR blaster
description: >-
  Build a canoe-ir Wi-Fi or USB infrared blaster on a LOLIN S2 Mini: high-power 940 nm transmitter, 38 kHz TSOP receiver, wiring, and how Canoe Master and Soft Remote use it.
image: /assets/images/canoe/screenshot.png
permalink: /projects/canoe/ir/
tags:
  - audio
  - software
keywords:
  - canoe
  - canoe-ir
  - IR blaster
  - infrared
  - DAT
  - MiniDisc
  - Sony SIRC
  - TSOP
  - ESP32-S2
  - Soft Remote
---

The **canoe-ir** blaster sits between your PC and a vintage deck. [Canoe](/projects/canoe/) Master (or [Soft Remote](/projects/soft-remote/) on a phone) sends short text commands over **Wi-Fi** or **USB**. The board turns them into real infrared bursts in Sony **SIRC**, **NEC**, or **RC5** so a DAT, MiniDisc, or cassette deck behaves as if you pressed the original remote.

<div class="cta-row">
  <a class="btn btn--primary" href="{{ '/projects/canoe/' | relative_url }}">Back to Canoe</a>
  <a class="btn btn--ghost" href="{{ '/projects/soft-remote/' | relative_url }}">Soft Remote</a>
</div>

### What the board does

- Listens on **TCP port 9750** (mDNS **`canoe-ir.local`**) and on the **USB CDC** serial port when plugged in.
- Accepts line-oriented commands such as `PING` and `IR sirc12 40000 5 45 28 62`.
- Drives a **940 nm** IR LED through a transistor or a **1 W IR module** (see below).
- Optionally decodes incoming IR with a **38 kHz TSOP** module and reports `RX …` lines back to the host (useful for testing aim and crosstalk).
- Queues bursts so overlapping commands from Canoe or Soft Remote do not pile up on the LED.

Wi-Fi and USB use the same protocol. On the S2 sketch, **USB connection disables Wi-Fi** so the host talks over **COM** instead.

### Firmware

Flash **`dat-ir-s2`** from the Canoe / essential-remixer tree (`firmware/dat-ir-s2`).

1. In the Arduino IDE, board **LOLIN S2 Mini** (`esp32:esp32:lolin_s2_mini`). USB CDC on boot enabled (default).
2. Copy `wifi_secrets.h.example` to `wifi_secrets.h` (or use `wifi_config.h`) and set **WIFI_SSID** / **WIFI_PASS**.
3. Upload. On serial at **115200** you should see the DHCP address if `.local` does not resolve.

On Canoe **Master**, open **REMOTE**, choose **WIFI** (**Host**, **Port** **9750**) or **COM**, then **OPEN**. **PING** should answer **PONG**.

### IR transmitter: discrete LED or 1 W module

Deck remotes use a **940 nm** LED, modulated at roughly **36–40 kHz** depending on protocol. The ESP32-S2 pin cannot supply the LED current directly, so you either switch a discrete LED with an NPN transistor or use a **1 W (or 3 W) 940 nm IR transmitter module** with an onboard MOSFET driver.

#### Option A — discrete LED (sketch default)

Matches the comment in `dat-ir-s2.ino`:

| Connection | |
| --- | --- |
| **GPIO 16** | Through **1 kΩ** to NPN **base** |
| **5 V** | Through **100–150 Ω** to IR LED **anode** |
| IR LED **cathode** | NPN **collector** |
| NPN **emitter** | **GND** |
| ESP32 **GND** | Common with LED driver **GND** |

Aim the LED at the deck’s **IR window** (usually next to the display). Sony decks often need a clear line of sight within a few metres.

#### Option B — 1 W high-power module

Typical **1 W 940 nm** boards expose **GND**, **+5 V**, and **IN**. Wire **GND** to the S2 ground, **+5 V** to a **5 V supply** (not the S2’s 3.3 V rail), and **IN** to **GPIO 16**. **3.3 V logic on IN is fine** on most modules.

The **1 W** module runs about **350 mA** at 5 V; **3 W** is roughly **700 mA**. A dedicated 5 V adapter is safer than leaning on USB power for the whole shelf. Keep grounds tied together.

IRremoteESP8266 still modulates **GPIO 16**; the module only amplifies current. You do not change the sketch for Option B.

### TSOP receiver (optional but recommended)

A **38 kHz** demodulating receiver (TSOP38238, TSOP4838, VS1838B, or similar **3-pin** module) lets the sketch log what the deck (or your own LED) is receiving and helps you aim the emitter.

**Pin order** (flat lens toward you, pins pointing down on common boards): **OUT · GND · VCC** — confirm your part’s datasheet.

| TSOP pin | S2 Mini |
| --- | --- |
| **OUT** | **GPIO 11** |
| **GND** | **GND** |
| **VCC** | **3.3 V** |

Use **3.3 V**, not 5 V, on **VCC** for this board. Mount the TSOP where it can see the deck window but is **shielded from the blaster LED** (offset angle, black shrink tube, or a short hood) so the transmitter does not deafen the receiver. The firmware **mutes RX for ~200 ms** after each transmit because TSOP AGC rings after a bright flash.

Decoded frames are reported to the host as `RX <protocol> <address> <command>` (or `RX UNKNOWN …`).

### Status LED

**GPIO 15** drives a blue LED (active high): blinks while joining Wi-Fi, then flashes on each IR command.

### Warning LED

**GPIO 13** drives a warning LED (active high). Wire GPIO 13 through **220–470 Ω** to the LED anode, and the cathode to **GND**. The LED flashes at 2 Hz while Canoe is inside the 10 second mark warning, and turns off when that warning ends.

### Using it from Canoe

- **REMOTE** on Master: **WIFI** or **COM**, pick a **Deck** profile (**DTC-A7**, **MDS-JB930**, **TC-K679ES**, …).
- Manual deck keys on the card send one burst each and do not disturb monitor playback.
- During part playback or **SYNC REC**, marks and part boundaries fire timed IR from the profile JSON.
- While the next timed IR command is inside the 10 second warning, Canoe sends **WARN ON** and the GPIO 13 LED flashes at 2 Hz. Any later command other than **PING** turns the flash off.
- Profiles can delay **STOP** after **END ID** so the deck finishes writing a track.
- Up to **four** Canoe instances may stay connected on Wi-Fi; the blaster queues bursts.

Add more decks with JSON in a **`devices`** folder next to the Canoe app (same format as the built-ins).

### Using it from Soft Remote

[Soft Remote](/projects/soft-remote/) is a phone-sized web UI that posts button presses to the same TCP service. Configure one or more blaster hostnames or IPs in the Soft Remote server; it opens port **9750** and sends the same `IR …` lines Canoe uses.

### Protocol reference (host → blaster)

```
PING
IR <protocol> <carrier_hz> <repeats> <frame_ms> <address> <command>
WARN ON
WARN OFF
```

**Protocols:** `sirc12`, `sirc15`, `sirc20`, `nec`, `rc5`

**Replies:** `PONG`, `OK`, `ERR …`

**From receiver:** `RX <protocol> <address> <command>`

Example (Sony SIRC record on a DTC-A7-style profile):  
`IR sirc12 40000 5 45 28 62`