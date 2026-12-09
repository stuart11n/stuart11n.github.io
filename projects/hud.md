---
layout: post
title: s16n HUD
subtitle: "Show what's bound on the Funky Coder in the sim and in VR."
description: >-
  Draws the Funky Coder or Plus with the bindings that are actually loaded, in a sim window in X-Plane 12 and MSFS 2024, and as an experimental quad in the headset.
image: /assets/images/controller-panel/hero.jpg
card_image: /assets/images/controller-panel/card.jpg
permalink: /projects/hud/
homepage: true
homepage_order: 28
tags:
  - project
  - software
  - aviasim
keywords:
  - HUD
  - controller panel
  - funky coder
  - funky coder plus
  - overlay
  - automatic labels
  - X-Plane 12
  - MSFS 2024
  - SPAD.neXt
  - OpenXR
  - flight sim
card_desc: "Bindings on the Funky Coder, in the sim and in VR."
card_wide: true
---

{% include hud-widgets.html %}

I fly in VR, and once the headset is on I cannot see the physical Funky Coder on my desk. This app draws the box (single or Plus) and shows the current binding on each knob, taken from whatever X-Plane, MSFS, or SPAD.neXt has loaded. You can view it in a regular sim window or, experimentally, as a quad floating in the headset.

![s16n HUD in X-Plane 12](/assets/images/controller-panel/hero.jpg){: .center-image }

![s16n HUD in MSFS 2024](/assets/images/controller-panel/msfs.jpg){: .center-image }

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/hud-latest/s16n-hud-setup.exe">Download for Windows</a>
</div>

### Controllers

- **Funky Coder** and **Funky Coder Plus** are both supported.
- The overlay uses a pictogram that matches the real hardware layout.
- Button and encoder activity is shown live and follows the device mode when mode pins are present.
- When the device has mode pins, the UI shows mode chrome (**MODE 1**, **MODE 2**, and so on).
- The app remembers which device you selected, and hot-plugging refreshes the device list.

### Automatic labels

Labels are read from the bind file for whichever sim or SPAD profile is in focus. When you change a bind, the overlay updates to match.

- Sources include MSFS, X-Plane 12, and **SPAD.neXt**.
- In SPAD.neXt, the **button label** becomes the overlay text; if a SPAD label is set, it takes precedence.
- Leader lines connect each control to its action (for example NAV outer/inner, ALT, G1000, transponder, and pan).
- The footer indicates where labels came from (**XP+SPAD**, **MSFS**, **SPAD**, and similar).
- You can choose green, white, or red for the HUD and cycle the color in the app.

**Funky Coder Plus**

<div class="hud-tabs">
  <div class="hud-tabs__list" role="radiogroup" aria-label="Funky Coder Plus HUD color">
    <label class="hud-tabs__tab"><input type="radio" name="hud-fcp-color" checked> Green</label>
    <label class="hud-tabs__tab"><input type="radio" name="hud-fcp-color"> White</label>
    <label class="hud-tabs__tab"><input type="radio" name="hud-fcp-color"> Red</label>
  </div>
  <div class="hud-tabs__panels">
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-green.png" alt="Funky Coder Plus, green HUD" width="512" height="256">
    </div>
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-white.png" alt="Funky Coder Plus, white HUD" width="512" height="256" loading="lazy">
    </div>
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-red.png" alt="Funky Coder Plus, red HUD" width="512" height="256" loading="lazy">
    </div>
  </div>
</div>

**Funky Coder**

<div class="hud-tabs">
  <div class="hud-tabs__list" role="radiogroup" aria-label="Funky Coder HUD color">
    <label class="hud-tabs__tab"><input type="radio" name="hud-fc-color" checked> Green</label>
    <label class="hud-tabs__tab"><input type="radio" name="hud-fc-color"> White</label>
    <label class="hud-tabs__tab"><input type="radio" name="hud-fc-color"> Red</label>
  </div>
  <div class="hud-tabs__panels">
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-fc-green.png" alt="Funky Coder, green HUD" width="512" height="256">
    </div>
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-fc-white.png" alt="Funky Coder, white HUD" width="512" height="256" loading="lazy">
    </div>
    <div class="hud-tabs__panel">
      <img src="/assets/images/controller-panel/hud-fc-red.png" alt="Funky Coder, red HUD" width="512" height="256" loading="lazy">
    </div>
  </div>
</div>

### X-Plane 12

X-Plane 12 gets a floating **S16N HUD** plugin window inside the sim.

- Install from the app's **Install** tab, or use the plugin bundled in the installer.
- Open it from the menu: **Plugins → S16N Overlay → Show Overlay Panel**.
- It shows the same shared-memory image that the desktop app and the OpenXR path use.

### MSFS 2024

MSFS 2024 gets an in-game toolbar panel named **S16N HUD**, delivered as a Community package.

- Install or remove it from the **Install** tab, pointing that tab at your Community folder.
- After installation, restart MSFS completely.

### SPAD.neXt

- The app watches the SPAD profile for the s16n device you selected.
- Set each control's **button label** in SPAD.neXt to the text you want on the HUD.
- Labels refresh when you change a bind or label in SPAD.
- When SPAD runs alongside XP12 or MSFS, the footer shows **XP+SPAD** or **MSFS+SPAD**.

#### SPAD.neXt actions

A script that ships with the app adds **S16N_*** actions. Bind them to a button or encoder in SPAD; they call the [Local HTTP API](#local-http-api), so the desktop app must be running.

- The installer offers **Install SPAD.neXt actions** when SPAD.neXt is installed. The **Install** tab has the same card and warns when the script on disk is outdated. Restart SPAD.neXt after installing or updating the script.
- **Looks:** `S16N_Look_Neutral`, `S16N_Look_Light`, `S16N_Look_Dark`, `S16N_Look_Nocturnal`, and `S16N_Look_Cycle` (button advances to the next look; encoder can step next or previous).
- **VR HUD:** `S16N_Hud_On`, `S16N_Hud_Off`, `S16N_Hud_Toggle`, `S16N_Hud_Recenter`, `S16N_Hud_NudgeLeft`, `S16N_Hud_NudgeRight`, `S16N_Hud_NudgeUp`, `S16N_Hud_NudgeDown`, `S16N_Hud_NudgeNear`, `S16N_Hud_NudgeFar`, `S16N_Hud_Bigger`, `S16N_Hud_Smaller`, `S16N_Hud_ColorNext`
- **Encoder versions** (clockwise maps to right / up / far / bigger): `S16N_Hud_NudgeHorizontal`, `S16N_Hud_NudgeVertical`, `S16N_Hud_NudgeDepth`, `S16N_Hud_Size`
- The script publishes `LOCAL:S16N_ONLINE`, `LOCAL:S16N_VISIBLE`, and `LOCAL:S16N_LOOK` (0 Neutral through 3 Nocturnal) for LEDs and displays.

### OpenXR (experimental)

An implicit OpenXR API layer draws the same HUD as a transparent quad in the headset.

- You can register it system-wide (HKLM) from the installer or the **Install** tab.
- From the app or API you can nudge position and size, show or hide the HUD, and adjust alpha.
- **HUD placement.** Press **V** to toggle between modes:
  - **View.** The HUD stays in front of you and moves with your head (OpenXR VIEW space).
  - **World.** The HUD stays fixed in the cockpit on a saved anchor (OpenXR LOCAL space). The first time you show it in World mode, the layer records where you are looking, level, yaw only. That anchor is reused when you hide and show the HUD and across VR sessions. **W** (or the HTTP / SPAD recenter action) re-parks the HUD on wherever you are looking now.
- One-eye capture is available for debugging (F8).
- Testing so far is on **Pimax** headsets (Pimax OpenXR runtime) in **MSFS 2024** and **X-Plane 12**. Treat this path as experimental.

### Per-eye gamma / RGB in VR (experimental)

Some headsets do not match left to right: one panel may be darker or a different color. This feature grades the sim scene in each eye before the runtime displays it, and it leaves the HUD quad untouched. It applies to **DirectX 12, MSFS 2024** only. X-Plane 12 uses DirectX 11, so the sliders have no effect there.

- On the **OpenXR** tab, under **OpenXR per-eye world color (VR view)**, you get a **Left eye** and **Right eye** column, each with **Gamma**, **R**, **G**, and **B**.
- **Gamma** ranges from 0.2–3.0 with a default of 1.0. Values above 1 lift the midtones; below 1 darken them while blacks and whites stay put.
- **R / G / B** range from 0–2 with a default of 1.0 as per-channel gain for that eye.
- **Reset left**, **Reset right**, and **Reset both** restore the active look to its defaults.
- Changes apply live in the headset, and settings are saved for the next launch.
- The [Local HTTP API](#local-http-api) exposes the same controls (`/overlay/gamma`, `/overlay/rgb`, `/overlay/color-preset`), as do the [SPAD.neXt actions](#spadnext-actions).

**Looks.** **Look (both eyes)** selects one of four presets; press **P** in the app to cycle them.

- **Neutral** applies only your per-eye gamma and RGB.
- **Light** and **Dark** darken the curve for bright daytime scenes; Dark is the stronger of the two.
- **Nocturnal** lifts a night scene and holds bright lights down so dark terrain and the cockpit stay readable. LCD panels do not go as black as OLED, which is why this preset exists.
- Your per-eye gamma and RGB adjustments apply on top of whichever look is active.

The comparisons below use the layer's look math. Drag the handle or click the picture to compare.

**Light**

<div class="img-compare" style="--pos: 50%">
  <img class="img-compare__after" src="/assets/images/controller-panel/look-day-light.jpg" alt="Daytime scene, Light look" width="1280" height="720" loading="lazy">
  <div class="img-compare__before">
    <img src="/assets/images/controller-panel/look-day-neutral.jpg" alt="" width="1280" height="720" loading="lazy">
  </div>
  <div class="img-compare__slider" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Compare Neutral and Light">
    <span class="img-compare__handle" aria-hidden="true">⇆</span>
  </div>
  <span class="img-compare__label img-compare__label--before">Neutral</span>
  <span class="img-compare__label img-compare__label--after">Light</span>
</div>

**Dark**

<div class="img-compare" style="--pos: 50%">
  <img class="img-compare__after" src="/assets/images/controller-panel/look-day-dark.jpg" alt="Daytime scene, Dark look" width="1280" height="720" loading="lazy">
  <div class="img-compare__before">
    <img src="/assets/images/controller-panel/look-day-neutral.jpg" alt="" width="1280" height="720" loading="lazy">
  </div>
  <div class="img-compare__slider" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Compare Neutral and Dark">
    <span class="img-compare__handle" aria-hidden="true">⇆</span>
  </div>
  <span class="img-compare__label img-compare__label--before">Neutral</span>
  <span class="img-compare__label img-compare__label--after">Dark</span>
</div>

**Nocturnal**

<div class="img-compare" style="--pos: 50%">
  <img class="img-compare__after" src="/assets/images/controller-panel/look-night-nocturnal.jpg" alt="Night scene, Nocturnal look" width="1280" height="720" loading="lazy">
  <div class="img-compare__before">
    <img src="/assets/images/controller-panel/look-night-neutral.jpg" alt="" width="1280" height="720" loading="lazy">
  </div>
  <div class="img-compare__slider" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Compare Neutral and Nocturnal">
    <span class="img-compare__handle" aria-hidden="true">⇆</span>
  </div>
  <span class="img-compare__label img-compare__label--before">Neutral</span>
  <span class="img-compare__label img-compare__label--after">Nocturnal</span>
</div>

Each look stores its own left and right values. The sliders, Reset buttons, and HTTP gamma/RGB calls edit whichever look is active. Switching looks leaves the others unchanged, so you can keep separate day and night setups.

- **DirectX 12, MSFS 2024** only. On DirectX 11 (X-Plane 12), sliders and looks do nothing; the HUD still draws.
- Tested on **Pimax** (Pimax OpenXR runtime) in MSFS 2024.
- Only the world sim image is graded; the HUD and 2D in-sim panels are left as-is.
- An eye left at defaults costs nothing. Where the sim's eye images allow it, each adjusted eye is graded in place with one GPU compute pass; otherwise the layer copies the image first, which costs a bit more.
- Restart MSFS fully after you install or update the layer.
- **Frame generation.** If you use an OpenXR frame-generation layer, the s16n layer (`XR_APILAYER_S16N_HUD`) must sit **before** it (closer to the sim) so generated frames are built from the graded image. [OpenXR API Layers GUI](https://github.com/fredemmott/OpenXR-API-Layers-GUI) can show and change that order.

### FOV crop (experimental)

You can crop the edges of the VR view beyond where you are likely to look so the GPU renders fewer pixels. This works on **DirectX 12, MSFS 2024**.

![FOV crop, left and right eye, with Top, Bottom, outer, and inner edges labelled](/assets/images/controller-panel/fov-crop.jpg){: .center-image }

- On the **OpenXR** tab, **FOV crop** provides six sliders: **Top**, **Bottom**, **Left outer**, **Right outer**, **Left inner**, and **Right inner**. Each slider is the fraction of that edge you keep, from 50–100%.
- Pixel density inside the crop stays the same; outside the crop the headset shows black.
- The crop follows the sliders live, but the lower render resolution takes effect the next time you restart VR in the sim.
- The panel shows per-eye render size after one VR session; before that it is an estimate.
- **Reset FOV** sets every edge back to 100% and saves with the app's options.
- Tested on **Pimax** in MSFS 2024.

### Also in the app

- **Devices** lets you pick the Funky Coder or Plus and refresh the HID list.
- **Binds** shows the bind files in use for MSFS, XP12, and SPAD.neXt.
- **OpenXR** holds per-eye gamma and RGB, looks, and FOV crop.
- **Install** covers the OpenXR layer, MSFS Community panel, X-Plane 12 plugin, and SPAD.neXt actions.
- The status bar shows bind sources and the app version.
- You can start the app with Windows from the system tray.
- Distribution is a Windows 10/11 x64 installer (`s16n-hud-setup.exe`).

### Local HTTP API

While the app is running it listens on **`http://127.0.0.1:18765`** (localhost only). CORS allows GET, POST, and OPTIONS. Query values are URL-decoded, and quotes around them are stripped. A successful control call returns JSON with color, visibility, position, and size.

SPAD.neXt drives the app through these endpoints, and anything else on the machine can call the same URLs.

#### Status

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/status` or `/status.json` | Liveness snapshot: `pixelSeq`, `visible`, `width`, `height`, `port` |
| GET | `/status/1` · `/status/2` · `/status/3` | Set footer status ring. Query: `value=0` or `value=1` |
| GET | `/status/text` | Set footer text (max 64 chars). Query: `value=...` |

Examples:

```
GET http://127.0.0.1:18765/status.json
GET http://127.0.0.1:18765/status/1?value=1
GET http://127.0.0.1:18765/status/text?value=GEAR%20DOWN
```

#### HUD controls

| Method | Path | Query `value` | Purpose |
|--------|------|---------------|---------|
| GET | `/color` | `next` (or empty), `green`, `white`, `red` | Cycle or set HUD tint |
| GET | `/overlay/size` | `up`, `down` | Scale the OpenXR quad (about 1.1× / ÷1.1) |
| GET | `/overlay/nudge` | `left`, `right`, `up`, `down`, `near`, `far` | Nudge OpenXR pose (about 2 cm) |
| GET | `/overlay/visible` | `0`, `1`, `toggle` (or empty) | Hide, show, or toggle the overlay |
| GET | `/overlay/recenter` | none | Re-park the World-placement HUD on the current head pose (saved) |
| GET | `/overlay/gamma` | `eye=left\|right\|both`, `value=<float>` | Per-eye VR world gamma (0.2–3.0; default 1.0) |
| GET | `/overlay/rgb` | `eye=left\|right\|both`, optional `r` / `g` / `b` floats | Per-eye VR world RGB gains (0–2; default 1.0; omit a channel to leave it unchanged) |
| GET | `/overlay/color-preset` | `neutral`, `light`, `dark`, `nocturnal` or `1`–`4` (or empty to read) | Select the active look |

A successful control call returns JSON with tint, visibility, pose and size, plus `eyeColorPreset` and per-eye `gamma` and `rgb`. Gamma and RGB edit the active look, same as the OpenXR tab sliders, and they only take effect in DirectX 12 (MSFS 2024). See [Per-eye gamma / RGB in VR](#per-eye-gamma--rgb-in-vr-experimental).

Examples:

```
GET http://127.0.0.1:18765/color?value=green
GET http://127.0.0.1:18765/overlay/nudge?value=up
GET http://127.0.0.1:18765/overlay/visible?value=toggle
GET http://127.0.0.1:18765/overlay/recenter
GET http://127.0.0.1:18765/overlay/gamma?eye=left&value=1.2
GET http://127.0.0.1:18765/overlay/rgb?eye=right&r=1.05&b=0.95
GET http://127.0.0.1:18765/overlay/color-preset?value=dark
```

#### Panel geometry (MSFS)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/panel_geom` or `/panel_geom.json` | Read saved in-sim panel rect; `{}` if none |
| GET | `/panel_geom.json?left=&top=&width=&height=` | Save panel rect (preferred) |
| POST | `/panel_geom.json` | Save panel rect from a JSON body `{"left":…,"top":…,"width":…,"height":…}` |

#### Diagnostics

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/log?...` | Append a diagnostic line to the app log (204) |
| OPTIONS | any | CORS preflight (204) |

### Requirements

- Windows 10/11 x64
- An s16n **Funky Coder** or **Funky Coder Plus** revision 2 with PID **FFC1**, **FFC2**
- X-Plane 12 and/or MSFS 2024 for the in-sim panels. SPAD.neXt is optional, for bind labels
- An OpenXR runtime if you use the experimental VR HUD