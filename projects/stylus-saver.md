---
title: Stylus Saver & Run-time Tracker
subtitle: "Cuts power when a manual turntable side runs too long, and tracks stylus hours."
description: >-
  A Shelly 1PM on a manual turntable sends a Pushover alert when a side has been spinning too long, cuts mains if you do not respond, and accumulates stylus run-time.
image: /assets/images/image.webp
typora-root-url: ./../
homepage: true
homepage_order: 110
tags:
  - project
  - audio
card_desc: "Alerts and power-off when a side runs too long, with stylus hour tracking."
---


My PS-4750 is fully manual: no auto-return and no shutoff. If I walk away when a side ends, the stylus can sit in the runout groove until I remember. This project puts a Shelly 1PM in the mains lead. After 25 minutes it sends a Pushover notification. After 30 minutes it turns the power off. It also totals the hours so I know when the stylus is due for replacement.

![2B93BCF6-8AA7-4CA4-9143-E5960DCA23D4](/assets/images/2B93BCF6-8AA7-4CA4-9143-E5960DCA23D4.webp)

![The VMN40xML cartridge on the tonearm](/assets/images/stylus-saver/cartridge.jpg){: .center-image .small-image }

You need a [Shelly 1PM](https://us.shelly.com/products/shelly-1pm-mini-gen3), the Shelly script below, and a free [Pushover](https://pushover.net/) account. Shelly configuration is done through the phone app and a browser; Pushover needs an account and an API token. I am not walking through either product setup here.

Before proceeding, please note that working with mains power can be hazardous. Read the full liability waiver [here](../disclaimer)

## How it works

The Shelly sits between the turntable and the wall outlet. It watches power draw in watts. Above the threshold, the deck counts as running and a counter increments. When the first time limit is reached, it sends a warning notification. When the second limit is reached, it sends another note and turns the switch off.

![img](/assets/images/Mini_Plus1PM_3_72a2256e-d6ca-4e69-8bfa-05f0df0b6ce9.jpeg){: .center-image .small-image }



Accumulated hours appear on the Shelly dashboard. That is the number I check before ordering a new stylus.

![image-20260609142301637](/assets/images/image-20260609142301637.png){: .center-image .small-image}



When you replace the stylus, delete the virtual device and create it again. That is the reset; there is no dedicated button for it.

## Wiring

Based on this article in the [Shelly KB](https://kb.shelly.cloud/knowledge-base/shelly-plus-1pm-mini#ShellyPlus1PMMini(SNSW-001P8EU)-Basicwiringdiagram)

![image-20260529135520824](/assets/images/image-20260529135520824.png)



## Switch

The physical switch is optional. After the Shelly has cut mains, something must turn power back on. The Shelly app can do that, or you can use a switch. **The switch is at line voltage.** Keep it in the same enclosure as the 1PM. Do not run a long lead to a decorative toggle on the plinth.

I use a momentary switch wired to behave like a simple toggle. Configure it in the Shelly UI as follows:

![image-20260529135912405](/assets/images/image-20260529135912405.png){: .center-image .small-image }



## Virtual Device

To show run-time on the dashboard, add a Virtual Device in the Shelly UI.

![image-20260609142502650](/assets/images/image-20260609142502650.png){: .center-image .small-image }





![image-20260609120634882](/assets/images/image-20260609120634882.png){: .center-image .small-image }



## Script

Add your Pushover credentials from your (free) Pushover account, adjust the notification and power-off delays, watt threshold, and messages to match your setup, then paste the script into the Shelly PM.

The PS-4750 draws about 5 W while spinning. The 100 V step-down transformer in front of it idles at about 1.5 W, so a threshold of 0 W would never register “stopped.” I use 3 W. 

```
let CONFIG = {
  user_key: "PUSHOVER USER KEY",
  api_token: "PUSHOVER API TOKEN",
  warningMessage: "PS-4750 running too long",
  powerMessage: "PS-4750 powered off",
  title: "Power Monitor",
  
  power_threshold: 3, // Watts
  notificationDelay: 60*25,
  powerOffDelay: 60*30,
  pm_component_id: 0    // Usually 0 for single-channel PMs
};

let consecutive_seconds = 0;
let alert_sent = false;
let alert2_sent = false;

// Timer callback that runs every 1000ms (1 second)
Timer.set(1000, true, function () {

  let switchStatus = Shelly.getComponentStatus("switch:0");
  let current_power = switchStatus.apower;
    if (current_power > CONFIG.power_threshold) {
      consecutive_seconds++;
      
      // track the run-time in a Virtual Device
      let runtimeCounter = Virtual.getHandle("number:200"); // this must match the Virtual Device ID inside Shelly
      let currentVal = runtimeCounter.getValue() || 0;
      runtimeCounter.setValue(currentVal+=1/3600);
      
      // Check if threshold duration met and alert hasn't been fired yet
      if (consecutive_seconds >= CONFIG.notificationDelay && !alert_sent) {
        sendPushoverNotification(CONFIG.warningMessage);
        alert_sent = true;
      }
      if (consecutive_seconds >= CONFIG.powerOffDelay && !alert2_sent) {
        sendPushoverNotification(CONFIG.powerMessage);
        Shelly.call("Switch.Set", { id: 0, on: false });
        alert2_sent= true;
      }
    } else {
      // Reset counter if power drops below threshold
      if (consecutive_seconds > 0 || alert_sent) {
        print("Resetting monitors");
        consecutive_seconds = 0;
        alert_sent = false;
        alert2_sent= false;
      }
    }
});

function sendPushoverNotification(message) {
  print("Sending notification to Pushover...");
  
  Shelly.call(
    "HTTP.POST", {
      url: "https://api.pushover.net/1/messages.json",
      header: {
        "Content-Type": "application/json"
      },
      body: {
        token: CONFIG.api_token,
        user: CONFIG.user_key,
        title: CONFIG.title,
        message: message
      },
      ssl_ca: "*" // Instructs Shelly to use internal certificates to trust the HTTPS connection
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
```

Set the script to run at startup:

![image-20260529135632756](/assets/images/image-20260529135632756.png){: .center-image .small-image }



## Box

I printed a simple enclosure for mine:

![image-20260529173840529](/assets/images/image-20260529173840529.jpg){: .center-image .small-image }

## Other turntable projects

- [Record Dewarping](/projects/record-dewarping/) — flatten a warped record with a heated bed and two sheets of glass
- [ToF Stylus Saver](/projects/tof-stylus-saver/) — watches the tonearm and cuts turntable power
- [VTA & Azimuth Gauge](/projects/vta-azimuth-gauge/) — printable headshell gauge for azimuth and VTA
- [GyroTach](/projects/gyrotach/) — phone on the platter for RPM and wow and flutter
- [Audio Lab](/projects/audio-lab/) — scope, wow and flutter, and cartridge alignment
- [Tuurd Foni](/projects/tuurd-foni/) — switcher for two turntables
- [KindleID](/projects/kindleid/) — shows the cover of the record you are playing