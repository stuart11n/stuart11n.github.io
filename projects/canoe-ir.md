---
layout: post
title: Canoe IR blaster
description: >-
  Build a canoe-ir Wi-Fi and USB infrared blaster on an ESP32-S3 Mini (LOLIN S3 Mini): 3-pin 940 nm IR transmitter, optional 38 kHz TSOP receiver for learning codes and TX confirmation, wiring, and protocol.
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
  - Beam
---

The **canoe-ir** blaster turns line-oriented commands from [Canoe](/projects/canoe/) Master (or [Beam](/projects/soft-remote/)) into infrared bursts for a DAT, MiniDisc, or cassette deck. It speaks Sony **SIRC** (`sirc12`, `sirc15`, `sirc20`), **NEC**, and **RC5**, and runs on both **Wi-Fi** (TCP port **9750**, mDNS **`canoe-ir.local`**) and **USB CDC** (**115200** baud) at the same time.

<div class="cta-row">
  <a class="btn btn--primary" href="{{ '/projects/canoe/' | relative_url }}">Back to Canoe</a>
  <a class="btn btn--ghost" href="{{ '/projects/soft-remote/' | relative_url }}">Beam</a>
</div>

### How it works

- **Two simultaneous links:** Accepts commands over **USB CDC** (`115200`) and up to **four** concurrent **Wi-Fi TCP** clients on port **9750** (`canoe-ir.local` or DHCP IP). Wi-Fi stays on while USB is connected (TX power is set to **11 dBm**).
- **Dedicated TX core:** Incoming bursts queue onto a FreeRTOS task pinned to **core 1** so Wi-Fi/TCP/USB traffic does not stretch mark/space timing or cause overlapping sends.
- **IR TX** sends remote commands to the deck.
- **IR RX** (optional) is strictly for **learning new remote codes** and **confirming TX output** — nothing else.

### Firmware

Flash **`firmware/dat-ir-s3`** from the Canoe repository.

1. In the Arduino IDE, select **LOLIN S3 Mini** (`esp32:esp32:lolin_s3_mini:USBMode=hwcdc,CDCOnBoot=cdc`) with:
   - **USB Mode:** Hardware CDC and JTAG
   - **USB CDC On Boot:** Enabled
   *(Hardware CDC keeps the board on one COM port across resets and flashing.)*
2. Create `wifi_secrets.h` (or edit `wifi_config.h`) with your `WIFI_SSID` and `WIFI_PASS`.
3. Upload. Once connected to Wi-Fi, the board prints its IP and port over USB (`IR <ip>:9750  (canoe-ir.local) tx=11`). You can also send `WIFI` over USB or TCP to query the current status, IP, and RSSI.

### IR transmitter (TX)

Use an active-high **3-pin 940 nm IR transmitter module** with an onboard MOSFET driver (no discrete NPN transistor required).

| TX module pin | ESP32-S3 Mini |
| --- | --- |
| **IN** | **GPIO 1** (active-high, 3.3 V logic) |
| **VCC** | **5 V** |
| **GND** | **GND** |

A **1 W** module draws roughly **350 mA** at 5 V (a **3 W** module roughly **700 mA**), so a dedicated 5 V supply sharing **GND** with the board is safer than powering high-wattage emitters directly from a weak USB port. Point the emitter LED at the deck’s IR window.

### IR receiver (RX — optional)

Add a **3-pin 38 kHz demodulating receiver** (such as TSOP38238, TSOP4838, or VS1838B) if you want to:

1. **Learn new codes** — point an original handheld remote at the TSOP and read the decoded line in Canoe’s REMOTE log.
2. **Confirm TX** — the receiver stays unmuted during and after transmission (`RX_MUTE_MS = 0`), so it picks up the blaster’s own bursts when in view and prints them back to confirm the emitter is firing.

It is not used for anything else.

Common pin order (flat lens facing you, pins pointing down) is **OUT · GND · VCC** — verify against your part’s datasheet.

| TSOP pin | ESP32-S3 Mini |
| --- | --- |
| **OUT** | **GPIO 11** |
| **GND** | **GND** |
| **VCC** | **3.3 V** (not 5 V; S3 GPIO is 3.3 V) |

Decoded frames are forwarded as `RX <protocol> <address> <command>` (or `RX REPEAT` / `RX UNKNOWN …`) to USB and all connected TCP clients.

### Onboard RGB status LED

No external LEDs are required. Status uses the onboard **WS2812B RGB LED** on **GPIO 48**:

- **Dim cyan-green (blinking fast):** joining Wi-Fi.
- **Dim cyan-green (blinking slow):** connected to USB.
- **Dim cyan-green (brief flash):** IR command or RX activity (solid during `CARRIER` / `TEST`).
- **Full-brightness amber (2 Hz):** warning state (`WARN ON`), automatically cleared by the next command other than `PING` (or by `WARN OFF`).

### Using it from Canoe

- Open **REMOTE** on the **Master** tab, choose **WIFI** (`canoe-ir.local` or the board’s IP, port **9750**) or **COM** (`115200`), and pick a **Deck** profile (**Sony DTC-A7**, **Sony MDS-JB930**, **Sony TC-K679ES**, etc.).
- Click **OPEN**, then **PING** — the board replies **PONG**.
- Manual deck keys send a single burst without interrupting monitor playback.
- During part playback or **SYNC REC**, track marks and part boundaries fire timed IR commands from the active profile. Profiles can delay **STOP** after **END ID** so the deck finishes writing.
- To add or override deck profiles, place JSON files (same format as the built-ins) in Canoe’s app-data `devices` folder:
  - **Windows:** `%APPDATA%\Canoe\devices`
  - **macOS:** `~/Library/Application Support/Canoe/devices`
  - **Linux:** `~/.config/Canoe/devices` (or `$XDG_CONFIG_HOME/Canoe/devices`)

### Using it from Beam

[Beam](/projects/soft-remote/) is built into the same firmware and served straight from port **80** (`http://canoe-ir.local/`) as gzipped `PROGMEM` assets. Pressing a button posts the `IR …` line to `/api/send`, which pushes the burst directly onto the TX queue without opening a TCP `9750` socket.

### Protocol reference

All lines are LF-terminated (`\n`).

**Host → blaster:**

```text
PING
WIFI
IR <protocol> <carrier_hz> <repeats> <frame_ms> <address> <command>
WARN ON
WARN OFF
TEST
CARRIER
STOP
```

- **Protocols:** `sirc12`, `sirc15`, `sirc20`, `nec`, `rc5`
- **Replies:** `PONG`, `WIFI st=<n> ssid=<name> ip=<ip> rssi=<dBm>`, `OK`, `ERR command|protocol|range|queue|carrier`
- **Example (Sony SIRC12):** `IR sirc12 40000 5 45 28 62`
- **Diagnostic commands:** `TEST` holds **GPIO 1** high for 3 s (DC, no carrier); `CARRIER` outputs a continuous 38 kHz beam until `STOP`.

**Blaster → host (unsolicited RX):**

```text
RX <protocol> <address> <command>
RX REPEAT
RX UNKNOWN bits=<n> value=0x<hex>
```
