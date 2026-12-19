---
layout: post
title: ToF Stylus Saver
subtitle: "Uses a time-of-flight sensor on the tonearm to cut turntable power."
permalink: /projects/tof-stylus-saver/
description: >-
  A VL53L4CD measures tonearm position. When the arm stays close to the sensor, a Shelly relay cuts power to the turntable.
image: /assets/images/tof-stylus-saver/hero.jpg
typora-root-url: ./../
homepage: true
homepage_order: 111
tags:
  - project
  - audio
card_desc: "Time-of-flight sensing on the tonearm to switch the turntable off."
---

![The turntable](/assets/images/tof-stylus-saver/hero.jpg){: .center-image }

The [Stylus Saver](/projects/stylus-saver/) infers that a side is finished because the motor is still drawing power and then waits out a timer. This project watches the tonearm directly. A VL53L4CD sits near the platter, detects where the arm is, and tells a Shelly to cut mains when the arm has been parked too close for too long.

Firmware and wiring notes are in the [ToF-Stylus-Saver](https://github.com/stuart11n/ToF-Stylus-Saver) repository.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/ToF-Stylus-Saver" target="_blank" rel="noopener noreferrer">View on GitHub</a>
</div>

The Shelly switches mains voltage. If you are not comfortable working with line power, stop here. The [disclaimer](../disclaimer) has the full liability wording.

## How it works

The sensor reports distance in millimeters. The tonearm is the object that moves into range. The firmware logic is intentionally simple:

- **Turning off:** when the reading stays under 40&nbsp;mm for 8 consecutive samples, the relay opens and the turntable stops.
- **Turning back on:** when the reading stays over 40&nbsp;mm for 10 consecutive samples, the relay closes again.
- **Smoothing:** readings are averaged, and the sensor is polled about every 40&nbsp;ms.

The board LED lights whenever the raw reading is under 40&nbsp;mm (without filtering), so you can confirm the sensor is seeing the arm.

After the board joins Wi-Fi, it serves a small configuration page at `http://<board-ip>/` where you can view and change the Shelly’s IP address. That value is stored on the board; the default comes from `SHELLY_HOST` in `secrets.h`.

![The sensor mounted by the tonearm](/assets/images/tof-stylus-saver/tof-arm.jpg){: .center-image .small-image }

![The sensor and tonearm on the deck](/assets/images/tof-stylus-saver/tof-on-deck.jpg){: .center-image .small-image }

## Hardware

- A LOLIN (Wemos) S2 Mini
- A Pololu VL53L4CD. I tried inexpensive VL6180X boards first; cover-glass crosstalk made them unusable at this distance. The VL53L0X is limited to roughly 30&nbsp;mm, which is already too far when the arm sits only a few millimetres above the sensor. The L4CD is specified down to about 1&nbsp;mm, which is the part to use here.
- A Shelly relay (Gen1 or Gen2) to switch the turntable mains
- A small 3D-printed bracket to mount the sensor beside the tonearm

![The sensor and wiring, separated from the board](/assets/images/tof-stylus-saver/tof-parts.jpg){: .center-image .small-image }

![The assembled sensor and board](/assets/images/tof-stylus-saver/tof-assembled.jpg){: .center-image .small-image }

### Wiring

| VL53L4CD | S2 Mini |
|----------|---------|
| VIN / VCC | 3V3 |
| GND | GND |
| SDA | GPIO8 |
| SCL | GPIO9 |
| XSHUT | GPIO7 |

![The back of the S2 Mini with the sensor wires](/assets/images/tof-stylus-saver/tof-board.jpg){: .center-image .small-image }

## Software

The firmware is an Arduino sketch for the S2 Mini. It depends on the [Pololu VL53L4CD library](https://github.com/pololu/vl53l4cd-arduino), installable from the Arduino Library Manager or via `arduino-cli`.

Select the board **LOLIN S2 Mini** (`esp32:esp32:lolin_s2_mini`) with USB CDC on boot enabled (the default). Then compile and upload:

```bash
arduino-cli compile -b esp32:esp32:lolin_s2_mini arduino/vl53l0x_pololu
arduino-cli upload -p COMxx -b esp32:esp32:lolin_s2_mini arduino/vl53l0x_pololu
arduino-cli monitor -p COMxx -c baudrate=115200
```

If Arduino CDC is already running, upload to the application port (auto 1200-baud reset). Otherwise hold **0**, tap **RST**, release **0**, then upload to the bootloader port.

Copy `secrets.h.example` to `secrets.h` and fill in your 2.4 GHz Wi-Fi credentials and the Shelly IP (`SHELLY_HOST`). You can change the Shelly address later from the board’s web page. Keep `secrets.h` out of version control.

If the sensor stops responding, the sketch times out the I2C bus, pulses XSHUT, and reinitializes it. Shelly HTTP calls abort after 800&nbsp;ms so a dead relay cannot block ranging.

### Downloads

- [vl53l0x_pololu.ino](/assets/files/tof-stylus-saver/vl53l0x_pololu.ino): S2 Mini firmware
- [secrets.h.example](/assets/files/tof-stylus-saver/secrets.h.example): copy to `secrets.h` and fill in your values

The same files are in [ToF-Stylus-Saver](https://github.com/stuart11n/ToF-Stylus-Saver) under `arduino/vl53l0x_pololu`.

## Calibration

Individual boards do not all read identical distances. Calibrate each unit once. Hold a white target at exactly 40&nbsp;mm and send `c` on the serial monitor. The offset is stored in flash. Send `z` to clear it. A full flash erase removes the offset, so calibrate again after wiping the chip.

## Serial commands

| Key | Action |
|-----|--------|
| `c` | Calibrate the offset at 40&nbsp;mm (hold a white target at 40&nbsp;mm) |
| `z` | Clear the offset |
| `1` / `0` | Relay on / off |

## Shelly script: run-time and alerts

The Shelly script from the [Stylus Saver](/projects/stylus-saver/) page can run on the same relay. It accumulates run-time hours and sends Pushover alerts. It does not read the ToF sensor; once per second it checks watts, and anything above the threshold counts as running.

### Setup

1. Create a free [Pushover](https://pushover.net) account and application. Copy your **user key** and the application’s **API token**.
2. In the Shelly UI, add two virtual **Number** components with IDs **200** and **201**. The script stores total run-time in 200 and current power in 201.
3. Paste the script into the Shelly script editor, replace the placeholders in `CONFIG` with your keys, and set `device_name` to your turntable’s name.
4. Save the script and enable “run at startup.”

### Settings

| Setting | Default | What it does |
|---------|---------|--------------|
| `user_key` | placeholder | Your Pushover user key |
| `api_token` | placeholder | Your Pushover application token |
| `device_name` | `SL-1500` | Name shown in alerts |
| `title` | `Power Monitor` | Pushover message title |
| `power_threshold` | `1` | Watts; above this value the turntable counts as running |
| `notificationDelay` | `60 * 25` | Seconds of continuous running before the “running too long” warning (25 minutes) |
| `powerOffDelay` | `60 * 30` | Seconds of continuous running before the Shelly switches the turntable off (30 minutes) |
| `intervalHours` | `10` | Send a notification each time total run-time crosses another multiple of this many hours |
| `switch_id` | `0` | Shelly switch whose power is measured and which is turned off |
| `dipSeconds` | `5` | Seconds below the threshold before a run counts as stopped (ignores brief dips, such as lifting the tonearm) |
| `saveRetrySeconds` | `60` | Wait time before retrying a failed save of the total |

### What you'll get

- **On startup:** a message with the device name and total run-time so far. If the total cannot be read, you receive one alert and the script retries every 30 seconds.
- **Each time the total crosses a multiple of `intervalHours`:** a message with the updated total. This is evaluated when run-time is saved, so the notification may arrive up to an hour late.
- **After `notificationDelay`:** a warning that the device has been running too long.
- **After `powerOffDelay`:** the Shelly switches the turntable off and sends a “powered off” message.

Run-time is written to Number 200 after each hour of running and when the turntable stops. A failed save stays buffered in memory and retries after a minute so a brief network glitch does not lose hours. The total resumes from the last saved value across restarts.

### Script

```javascript
let CONFIG = {
  // Config your Pushover parameters here
  user_key: "YOUR_PUSHOVER_USER_KEY",
  api_token: "YOUR_PUSHOVER_APP_TOKEN",
  device_name: "SL-1500", // Configurable device label
  title: "Power Monitor",

  power_threshold: 1,         // Watts
  notificationDelay: 60 * 25, // Seconds of running before the warning
  powerOffDelay: 60 * 30,     // Seconds of running before the switch turns off
  switch_id: 0,               // Switch whose power is measured and that gets turned off
  dipSeconds: 5,              // Seconds below the threshold before the run counts as stopped
  intervalHours: 10,          // Notify each time total run-time passes a multiple of this
  saveRetrySeconds: 60        // Wait this long before retrying a failed save
};

// Auto-generate alert messages based on device_name
CONFIG.warningMessage = CONFIG.device_name + " running too long";
CONFIG.powerMessage = CONFIG.device_name + " powered off";

const TOTAL_ID = 200; // Number component holding total run-time (hours)
const POWER_ID = 201; // Number component showing current power (W)

let consecutive_seconds = 0;
let quiet_seconds = 0;
let alert_sent = false;
let alert2_sent = false;

// Run-time state
let total_loaded = false;     // true once the total has been read from Number:200
let saved_hours = 0;          // last total written (or read) from Number:200
let pending_seconds = 0;      // run-time buffered in RAM, not yet written
let save_in_flight = false;
let save_retry_in = 0;        // seconds to wait before retrying a failed save
let load_in_flight = false;
let load_retry_in = 0;        // seconds to wait before retrying a failed read
let load_failure_reported = false;
let startup_sent = false;

function sendPushoverNotification(message) {
  print("Sending notification to Pushover...");

  Shelly.call(
    "HTTP.POST", {
      url: "https://api.pushover.net/1/messages.json",
      header: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        token: CONFIG.api_token,
        user: CONFIG.user_key,
        title: CONFIG.title,
        message: message
      }),
      ssl_ca: "*"
    },
    function (response, error_code, error_message) {
      if (error_code === 0) {
        print("Pushover notification sent successfully!");
      } else {
        print("Failed to send notification. Code: " + JSON.stringify(error_code) + " Msg: " + error_message);
      }
    }
  );
}

// Write the total to Number:200. Only clears the buffered seconds once the write succeeds.
function commitRuntimeToVirtual() {
  if (!total_loaded || save_in_flight || save_retry_in > 0 || pending_seconds === 0) return;

  let sent_seconds = pending_seconds;
  let new_hours = saved_hours + sent_seconds / 3600;
  save_in_flight = true;

  Shelly.call("Number.Set", { id: TOTAL_ID, value: new_hours }, function (result, error_code, error_message) {
    save_in_flight = false;
    if (error_code !== 0) {
      print("Save failed, will retry. Code: " + error_code + " Msg: " + error_message);
      save_retry_in = CONFIG.saveRetrySeconds;
      return;
    }

    let before = Math.floor(saved_hours / CONFIG.intervalHours);
    saved_hours = new_hours;
    pending_seconds -= sent_seconds;
    let after = Math.floor(saved_hours / CONFIG.intervalHours);

    print("Saved total run-time: " + saved_hours.toFixed(2) + " hrs");
    if (after > before) {
      sendPushoverNotification(CONFIG.device_name + ": " + (after * CONFIG.intervalHours) +
        " hours of use reached. Total runtime: " + saved_hours.toFixed(2) + " hours.");
    }
  });
}

// Read the stored total from Number:200. Retries every 30 seconds until it succeeds.
function loadTotal() {
  if (load_in_flight) return;
  load_in_flight = true;

  Shelly.call("Number.GetStatus", { id: TOTAL_ID }, function (result, error_code, error_message) {
    load_in_flight = false;

    if (error_code !== 0) {
      print("Could not read total run-time. Code: " + error_code + " Msg: " + error_message);
      load_retry_in = 30;
      if (!load_failure_reported) {
        load_failure_reported = true;
        sendPushoverNotification(CONFIG.device_name + ": could not read total run-time. Retrying every 30 seconds.");
      }
      return;
    }

    saved_hours = (result && typeof result.value === "number") ? result.value : 0;
    total_loaded = true;

    if (!startup_sent) {
      startup_sent = true;
      sendPushoverNotification(CONFIG.device_name + ". Total runtime: " + saved_hours.toFixed(2) + " hours.");
    }
  });
}

// Helper function to write to Number components using RPC calls
function updateVirtualNumber(id, val) {
  Shelly.call("Number.Set", { id: id, value: val });
}

// Start reading the total straight away, then run the once-a-second check.
loadTotal();

Timer.set(1000, true, function () {

  if (!total_loaded) {
    load_retry_in--;
    if (load_retry_in <= 0) loadTotal();
  }
  if (save_retry_in > 0) save_retry_in--;

  let switchStatus = Shelly.getComponentStatus("switch:" + CONFIG.switch_id);
  let current_power = (switchStatus && switchStatus.apower) ? switchStatus.apower : 0;

  // Update Number:201 with active power
  updateVirtualNumber(POWER_ID, current_power);

  if (current_power > CONFIG.power_threshold) {
    quiet_seconds = 0;
    consecutive_seconds++;
    pending_seconds++;

    // Write to Virtual:200 only once every 3,600 active seconds (1 hour)
    if (pending_seconds >= 3600) {
      commitRuntimeToVirtual();
    }

    // Safety threshold alerts
    if (consecutive_seconds >= CONFIG.notificationDelay && !alert_sent) {
      sendPushoverNotification(CONFIG.warningMessage);
      print("sending warning");
      alert_sent = true;
    }
    if (consecutive_seconds >= CONFIG.powerOffDelay && !alert2_sent) {
      commitRuntimeToVirtual();
      sendPushoverNotification(CONFIG.powerMessage);
      print("power off");
      Shelly.call("Switch.Set", { id: CONFIG.switch_id, on: false });
      alert2_sent = true;
    }
  } else {
    // Ignore brief dips (e.g. the tonearm lifting) so they don't reset the counters
    quiet_seconds++;
    if (quiet_seconds < CONFIG.dipSeconds) return;

    // Device has really stopped: save any remaining run-time
    commitRuntimeToVirtual();

    // Reset safety monitors
    if (consecutive_seconds > 0 || alert_sent) {
      print("Resetting monitors");
      consecutive_seconds = 0;
      alert_sent = false;
      alert2_sent = false;
    }
  }
});
```

### Using it with the sensor

Both the ToF firmware and this script control switch 0, so they will conflict if you enable both.

The timer-based script cuts power after 30 minutes of continuous running. The sensor turns power back on as soon as the arm moves away for a moment, which can undo the timer cut-off if the arm is still near the platter. I run the sensor firmware alone and only read accumulated hours on the Shelly dashboard when I want them.

## Other turntable projects

- [Record Dewarping](/projects/record-dewarping/) — flatten a warped record with a heated bed and two sheets of glass
- [Stylus Saver](/projects/stylus-saver/) — cuts power when a manual side runs too long, and tracks stylus hours
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [GyroTach](/projects/gyrotach/) — phone on the platter for RPM and wow and flutter
- [Audio Lab](/projects/audio-lab/) — scope, wow and flutter, and cartridge alignment
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables
- [KindleID](/projects/kindleid/) — shows the cover of the record you are playing