---
layout: post
title: ToF Stylus Saver
subtitle: "Watches the tonearm position and switches the turntable off."
permalink: /projects/tof-stylus-saver/
description: >-
  A VL53L4CD watches the tonearm and detects its position. When the arm stays close, a Shelly cuts power to the turntable.
image: /assets/images/tof-stylus-saver/hero.jpg
typora-root-url: ./../
homepage: true
homepage_order: 111
tags:
  - project
  - audio
card_desc: "Watches the tonearm position and switches the turntable off."
---

![The turntable](/assets/images/tof-stylus-saver/hero.jpg){: .center-image }

The [Stylus Saver](/projects/stylus-saver/) guesses the side is over because the motor is still drawing watts, then waits out a timer. This one watches the tonearm. A VL53L4CD sits by the platter, detects the arm's position, and tells a Shelly to cut the mains.

Firmware and the wiring notes are in [ToF-Stylus-Saver](https://github.com/stuart11n/ToF-Stylus-Saver).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/ToF-Stylus-Saver" target="_blank" rel="noopener noreferrer">View on GitHub</a>
</div>

The Shelly is on mains. If you aren't comfortable with that, stop here. The [disclaimer](../disclaimer) is the long version.

## How it works

The sensor reports distance. The arm is the thing that gets close. The firmware is deliberately dumb:

- **Turning off:** once the reading stays under 40&nbsp;mm for 8 readings in a row, the relay is switched off and the turntable stops.
- **Turning back on:** once the reading stays over 40&nbsp;mm for 10 readings in a row, the relay is switched back on.
- **Smoothing:** readings are averaged, and the sensor is read about every 40&nbsp;ms.

The board's LED lights whenever the reading is under 40&nbsp;mm, with no filtering, so you can see the sensor working.

After the board joins Wi-Fi it serves a small page at `http://<board-ip>/` where you can see and change the Shelly's IP. That value is saved on the board; the default comes from `SHELLY_HOST` in `secrets.h`.

![The sensor mounted by the tonearm](/assets/images/tof-stylus-saver/tof-arm.jpg){: .center-image .small-image }

![The sensor and tonearm on the deck](/assets/images/tof-stylus-saver/tof-on-deck.jpg){: .center-image .small-image }

## Hardware

- A LOLIN (Wemos) S2 Mini
- A Pololu VL53L4CD. I tried the cheap VL6180X boards and the cover glass crosstalk made them useless this close. The VL53L0X bottoms out around 30&nbsp;mm, which is already too far for an arm a few millimetres off the sensor. The L4CD is specified down to about 1&nbsp;mm. Use that one.
- A Shelly relay (Gen1 or Gen2) for switching the turntable
- A small 3D-printed bracket to hold the sensor by the tonearm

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

The firmware is an Arduino sketch for the S2 Mini. It needs the [Pololu VL53L4CD library](https://github.com/pololu/vl53l4cd-arduino), which you can install from the Arduino Library Manager or with `arduino-cli`.

Select the board **LOLIN S2 Mini** (`esp32:esp32:lolin_s2_mini`) with USB CDC on boot enabled, which is the default. Then compile and upload:

```bash
arduino-cli compile -b esp32:esp32:lolin_s2_mini arduino/vl53l0x_pololu
arduino-cli upload -p COMxx -b esp32:esp32:lolin_s2_mini arduino/vl53l0x_pololu
arduino-cli monitor -p COMxx -c baudrate=115200
```

If Arduino CDC is already running, upload to the app port (auto 1200-baud reset). Otherwise: hold **0**, tap **RST**, release **0**, then upload to the bootloader port.

Copy `secrets.h.example` to `secrets.h` and fill in your 2.4 GHz Wi-Fi details and the Shelly's IP address (`SHELLY_HOST`). You can change the Shelly address later from the board's web page. Keep `secrets.h` out of version control.

If the sensor goes quiet, the sketch clocks out the I2C bus, pulses XSHUT, and brings it back. Shelly HTTP calls give up after 800&nbsp;ms. A dead relay should not freeze the ranging.

### Downloads

- [vl53l0x_pololu.ino](/assets/files/tof-stylus-saver/vl53l0x_pololu.ino): the S2 Mini firmware
- [secrets.h.example](/assets/files/tof-stylus-saver/secrets.h.example): copy this to `secrets.h` and fill in your values

The same files live in [ToF-Stylus-Saver](https://github.com/stuart11n/ToF-Stylus-Saver) under `arduino/vl53l0x_pololu`.

## Calibration

They don't all read the same. Calibrate each board once. Hold something white at exactly 40&nbsp;mm and send `c` on the serial monitor. The offset is stored on the board. `z` clears it. A full flash erase wipes it, so calibrate again after that.

## Serial commands

| Key | Action |
|-----|--------|
| `c` | Calibrate the offset at 40&nbsp;mm (hold a white target at 40&nbsp;mm) |
| `z` | Clear the offset |
| `1` / `0` | Relay on / off |

## Shelly script: run-time and alerts

The Shelly script from the other page can live on the same relay. It counts hours and sends the Pushover notes. It never looks at the sensor. Once a second it reads watts, and anything over the threshold counts as running.

### Setup

1. Create a free [Pushover](https://pushover.net) account and an application. Copy your **user key** and the application's **API token**.
2. In the Shelly UI, add two virtual **Number** components with IDs **200** and **201**. The script stores total run-time in 200 and current power in 201.
3. Paste the script into the Shelly's script editor, replace the placeholders in `CONFIG` with your own keys, and set `device_name` to your turntable's name.
4. Save and start the script.

### Settings

| Setting | Default | What it does |
|---------|---------|--------------|
| `user_key` | placeholder | Your Pushover user key |
| `api_token` | placeholder | Your Pushover application token |
| `device_name` | `SL-1500` | The name used in the alerts |
| `title` | `Power Monitor` | The Pushover message title |
| `power_threshold` | `1` | Watts. Above this, the turntable counts as running |
| `notificationDelay` | `60 * 25` | Seconds of continuous running before the "running too long" warning (25 minutes) |
| `powerOffDelay` | `60 * 30` | Seconds of continuous running before the Shelly switches the turntable off (30 minutes) |
| `intervalHours` | `10` | Send a notification each time the total run-time passes another multiple of this many hours |
| `switch_id` | `0` | The Shelly switch whose power is measured and that gets turned off |
| `dipSeconds` | `5` | Seconds below the threshold before the run counts as stopped. Short dips, such as the tonearm lifting, are ignored |
| `saveRetrySeconds` | `60` | Seconds to wait before retrying a failed save of the total |

### What you'll get

- **On startup:** a message with the device name and the total run-time so far. If the total can't be read, you get one alert and the script retries every 30 seconds.
- **Each time the total passes a multiple of `intervalHours`:** a message with the total run-time. This is checked when run-time is saved, so the message can arrive up to an hour late.
- **After `notificationDelay`:** a warning that the device has been running too long.
- **After `powerOffDelay`:** the Shelly switches the turntable off and sends a "powered off" message.

Run-time is saved to Number 200 once an hour of running and when the turntable stops. A failed save is kept in memory and retried after a minute, so run-time isn't lost to a brief network fault. The total carries over from the last saved value, so it survives restarts.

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

Both of these drive switch 0. They will fight.

The timer cuts power after 30 minutes of continuous running. The sensor turns power back on as soon as the arm is away from it for a moment, which undoes the timer the second you haven't lifted the arm. I run the sensor on its own and just read the hours on the Shelly dashboard.
