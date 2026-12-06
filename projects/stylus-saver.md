---
title: Stylus Saver & Run-time Tracker
subtitle: "Cuts power on a manual turntable when a side runs too long, and counts the hours."
description: >-
  A Shelly 1PM on a manual turntable. It texts you when a side has been spinning too long, cuts the power if you don't answer, and counts stylus hours.
image: /assets/images/image.webp
typora-root-url: ./../
homepage: true
homepage_order: 110
tags:
  - project
  - audio
card_desc: "Cuts power on a manual turntable when a side runs too long, and counts the hours."
---


The PS-4750 is fully manual. No auto-return, no shutoff. I walk off, the side ends, the stylus sits in the runout until I remember. This puts a Shelly 1PM in the mains lead. After 25 minutes it pings me on Pushover. After 30 it kills the power. It also adds up the hours so I know when the stylus is done.

![2B93BCF6-8AA7-4CA4-9143-E5960DCA23D4](/assets/images/2B93BCF6-8AA7-4CA4-9143-E5960DCA23D4.webp)

![The VMN40xML cartridge on the tonearm](/assets/images/stylus-saver/cartridge.jpg){: .center-image .small-image }

Parts are a [Shelly 1PM](https://us.shelly.com/products/shelly-1pm-mini-gen3), a script that runs on the Shelly, and a free [Pushover](https://pushover.net/) account. Shelly setup is the phone app and a browser. Pushover is an account and an API token. I'm not walking through either of those.

Before proceeding, please note that working with mains power can be hazardous. Read the full liability waiver [here](../disclaimer)

## How it works

The Shelly sits between the turntable and the wall. It watches watts. Above the threshold, the deck is running, and a counter ticks. Hit the first limit, send the warning. Hit the second, send another note and turn the switch off.

![img](/assets/images/Mini_Plus1PM_3_72a2256e-d6ca-4e69-8bfa-05f0df0b6ce9.jpeg){: .center-image .small-image }



Hours show up on the Shelly dashboard. That's the number I look at before buying another stylus.

![image-20260609142301637](/assets/images/image-20260609142301637.png){: .center-image .small-image}



When the stylus is actually replaced, delete that virtual device and make it again. That's the reset. There's no button for it.

## Wiring

Based on this article in the [Shelly KB](https://kb.shelly.cloud/knowledge-base/shelly-plus-1pm-mini#ShellyPlus1PMMini(SNSW-001P8EU)-Basicwiringdiagram)

![image-20260529135520824](/assets/images/image-20260529135520824.png)



## Switch

The switch is optional. Once the Shelly has cut the mains, something has to turn it back on. The app does that. Or a switch. **The switch is at line voltage.** Put it in the same box as the 1PM. Don't run a long lead to a pretty toggle on the plinth.

I have a momentary switch which works as a simple toggle. It must be configured as follows:

![image-20260529135912405](/assets/images/image-20260529135912405.png){: .center-image .small-image }



## Virtual Device

To display the runtime in the dashboard you need to add a Virtual Device, add that in the Shelly UI.

![image-20260609142502650](/assets/images/image-20260609142502650.png){: .center-image .small-image }





![image-20260609120634882](/assets/images/image-20260609120634882.png){: .center-image .small-image }



## Script

Add your Pushover credentials from your (free) Pushover account, adjust the notification and power-off delays, watts and messages to suit and add to the Shelly PM!

The PS-4750 draws about 5 W while it's spinning. The 100 V step-down in front of it idles at 1.5 W, so a threshold of 0 W would never see "stopped". I used 3 W. 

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

Set it to run at startup:

![image-20260529135632756](/assets/images/image-20260529135632756.png){: .center-image .small-image }



## Box

I printed a simple box for mine:

![image-20260529173840529](/assets/images/image-20260529173840529.jpg){: .center-image .small-image }

