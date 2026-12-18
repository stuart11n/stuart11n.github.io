---
layout: post
title: Canoe IR blaster
description: >-
  Build a canoe-ir Wi-Fi or USB infrared blaster on a LOLIN S3 Mini: 3-pin 940 nm transmitter module, 38 kHz TSOP receiver, wiring, and how Canoe Master and Soft Remote use it.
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
  - ESP32-S3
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
- Queues bursts onto a FreeRTOS task pinned to **core 1** (keeping Wi-Fi/TCP/USB on `loop`) so overlapping commands from Canoe or Soft Remote do not collide or suffer Wi-Fi jitter.

Wi-Fi and USB use the same protocol. On the S3 sketch, **USB connection disables Wi-Fi** so the host talks over **COM** instead. Wi-Fi TX power is set to **11 dBm**.

### Firmware

Flash **`dat-ir-s3`** from the Canoe / essential-remixer tree (`firmware/dat-ir-s3`).

1. In the Arduino IDE, board **LOLIN S3 Mini** (`esp32:esp32:lolin_s3_mini:USBMode=hwcdc,CDCOnBoot=cdc`): **USB Mode: Hardware CDC and JTAG**, **USB CDC On Boot: Enabled**.
2. Copy `wifi_secrets.h.example` to `wifi_secrets.h` (or use `wifi_config.h`) and set **WIFI_SSID** / **WIFI_PASS**.
3. Upload. On serial at **115200** you should see the DHCP address if `.local` does not resolve.

On Canoe **Master**, open **REMOTE**, choose **WIFI** (**Host**, **Port** **9750**) or **COM**, then **OPEN**. **PING** should answer **PONG**.

### IR transmitter: 3-pin 5 V module

Deck remotes use a **940 nm** LED modulated at roughly **36–40 kHz** depending on protocol. The **S3** sketch targets an active-high **3-pin 940 nm IR transmitter module** with an onboard MOSFET driver (no discrete NPN transistor required).

| Module pin | S3 Mini |
| --- | --- |
| **IN** | **GPIO 1** (active-high) |
| **VCC** | **5 V** (not the 3.3 V rail) |
| **GND** | **GND** |

**3.3 V logic on IN is fine** on typical 3-pin modules. A **1 W** module draws about **350 mA** at 5 V (a **3 W** module roughly **700 mA**), so a dedicated 5 V supply with common ground is safer than leaning on USB power for the whole shelf. Aim the LED at the deck’s **IR window** (usually next to the display).

### TSOP receiver (optional but recommended)

A **38 kHz** demodulating receiver (TSOP38238, TSOP4838, VS1838B, or similar **3-pin** module) lets the sketch log what the deck (or your own LED) is receiving and helps you aim the emitter.

**Pin order** (flat lens toward you, pins pointing down on common boards): **OUT · GND · VCC** — confirm your part’s datasheet.

| TSOP pin | S3 Mini |
| --- | --- |
| **OUT** | **GPIO 11** |
| **GND** | **GND** |
| **VCC** | **3.3 V** |

Use **3.3 V**, not 5 V, on **VCC** for this board. Mount the TSOP where it can see the deck window but is **shielded from the blaster LED** (offset angle, black shrink tube, or a short hood) so the transmitter does not deafen the receiver. The receiver stays **always on** (post-TX mute is disabled, and `RX RAW` dumps are suppressed so the IR log stays clean).

Decoded frames are reported to the host as `RX <protocol> <address> <command>` (or `RX UNKNOWN …`).

### Status & warning LED

No external LEDs are needed. Both functions share the board’s **onboard WS2812B RGB LED** (**GPIO 48**):

- **Green:** blinks while joining Wi-Fi, flashes on each IR command, and indicates USB activity.
- **Amber (2 Hz):** flashes while Canoe is inside the 10-second mark warning (`WARN 1` / `WARN ON`), and turns off when the warning ends.

### Using it from Canoe

- **REMOTE** on Master: **WIFI** or **COM**, pick a **Deck** profile (**DTC-A7**, **MDS-JB930**, **TC-K679ES**, …).
- Manual deck keys on the card send one burst each and do not disturb monitor playback.
- During part playback or **SYNC REC**, marks and part boundaries fire timed IR from the profile JSON.
- While the next timed IR command is inside the 10 second warning, Canoe sends **WARN ON** and the onboard RGB LED flashes amber at 2 Hz. Any later command other than **PING** turns the flash off.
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