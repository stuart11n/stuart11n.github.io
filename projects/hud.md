---
layout: post
title: s16n HUD
subtitle: "Bind labels on the Funky Coder, in the sim and in the headset."
description: >-
  Draws the Funky Coder or Plus with the bind that's actually loaded. Shown in a regular sim window in X-Plane 12 and MSFS 2024, and as an experimental quad in the headset.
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
card_desc: "Bind labels on the Funky Coder, in the sim and in the headset."
card_wide: true
---

{% include hud-widgets.html %}

I fly in VR. Once the headset is on I can't see the Funky Coder. This draws the box (the single or the Plus) and writes the current bind on each knob, from whatever X-Plane, MSFS, or SPAD.neXt has loaded. It shows in a regular sim window, and as an experimental quad in the headset.

![s16n HUD in X-Plane 12](/assets/images/controller-panel/hero.jpg){: .center-image }

![s16n HUD in MSFS 2024](/assets/images/controller-panel/msfs.jpg){: .center-image }

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/hud-latest/s16n-hud-setup.exe">Download for Windows</a>
</div>

### Controllers

- **Funky Coder** and **Funky Coder Plus**
- A pictogram of the hardware, the real layout
- Live button and encoder activity, following the mode when the device has one
- Mode chrome when the device has mode pins (**MODE 1**, **MODE 2**, and so on)
- The device you picked is remembered. Hot plug refreshes the list

### Automatic labels

Labels come from the bind file for the sim or SPAD that's in focus. Change a bind and the overlay follows.

- MSFS, X-Plane 12, and **SPAD.neXt**
- In SPAD.neXt the **button label** is the overlay text. A SPAD label wins when one is set
- Leader lines from each control to the action (NAV outer/inner, ALT, G1000, transponder, pan)
- The footer says where the labels came from (**XP+SPAD**, **MSFS**, **SPAD**)
- Green, white, or red. Cycle it in the app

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

A floating **S16N HUD** plugin window inside the sim.

- Install from the app's **Install** tab, or from the plugin that ships in the installer
- Menu: **Plugins → S16N Overlay → Show Overlay Panel**
- Same shared-memory image the desktop app and the OpenXR path use

### MSFS 2024

An in-game toolbar panel (**S16N HUD**), from the Community package.

- Install or remove it from the **Install** tab. Point that at your Community folder
- Restart MSFS all the way after you install it

### SPAD.neXt

- Watches the SPAD profile for the s16n device you picked
- Set each control's **button label** in SPAD.neXt to the text you want on the HUD
- Labels update when you change a bind or a label in SPAD
- Next to XP12 or MSFS, the footer reads **XP+SPAD** or **MSFS+SPAD**

#### SPAD.neXt actions

A script that ships with the app adds **S16N_*** actions. Bind them to a button or an encoder in SPAD. They call the [Local HTTP API](#local-http-api), so the app has to be running.

- The installer offers **Install SPAD.neXt actions** when SPAD.neXt is installed. The **Install** tab has the same card, and it says when the script on disk is old. Restart SPAD.neXt after
- **Looks:** `S16N_Look_Neutral`, `S16N_Look_Light`, `S16N_Look_Dark`, `S16N_Look_Nocturnal`, and `S16N_Look_Cycle` (button = next; encoder = next / previous)
- **VR HUD:** `S16N_Hud_On`, `S16N_Hud_Off`, `S16N_Hud_Toggle`, `S16N_Hud_Recenter`, `S16N_Hud_NudgeLeft`, `S16N_Hud_NudgeRight`, `S16N_Hud_NudgeUp`, `S16N_Hud_NudgeDown`, `S16N_Hud_NudgeNear`, `S16N_Hud_NudgeFar`, `S16N_Hud_Bigger`, `S16N_Hud_Smaller`, `S16N_Hud_ColorNext`
- **Encoder versions** (clockwise = right / up / far / bigger): `S16N_Hud_NudgeHorizontal`, `S16N_Hud_NudgeVertical`, `S16N_Hud_NudgeDepth`, `S16N_Hud_Size`
- Publishes `LOCAL:S16N_ONLINE`, `LOCAL:S16N_VISIBLE` and `LOCAL:S16N_LOOK` (0 Neutral through 3 Nocturnal) for LEDs and displays

### OpenXR (experimental)

An implicit OpenXR API layer draws the same HUD as a transparent quad in the headset.

- Optional system-wide (HKLM) registration, from the installer or the **Install** tab
- Nudge position and size, show or hide, alpha
- **HUD placement.** Press **V** to toggle
  - **View.** The HUD stays in front of you and moves with your head (OpenXR VIEW space)
  - **World.** The HUD stays put in the cockpit, on a saved anchor (OpenXR LOCAL space). The first time you show it in World, the layer stores where you're looking, level, yaw only. That anchor is reused when you hide and show the HUD, and across VR sessions. **W** (or HTTP / SPAD recenter) parks it again on wherever you're looking now
- One-eye capture for debugging (F8)
- Tested on **Pimax** headsets (Pimax OpenXR runtime), in **MSFS 2024** and **X-Plane 12**. Treat it as experimental

### Per-eye gamma / RGB in VR (experimental)

Some headsets don't match left to right. One panel a little darker than the other, or a different color. This grades the sim scene in each eye, before the runtime shows it. The HUD quad is left alone. **DirectX 12, MSFS 2024.** X-Plane 12 is DirectX 11, so the sliders do nothing there.

- **OpenXR** tab, **OpenXR per-eye world color (VR view)**. A **Left eye** column and a **Right eye** column, each with **Gamma**, **R**, **G**, **B**
- **Gamma** 0.2–3.0, default 1.0. Above 1 lifts the midtones. Below 1 darkens them. Blacks and whites stay put
- **R / G / B** 0–2, default 1.0. Per-channel gain for that eye
- **Reset left**, **Reset right**, **Reset both** put the active look back to its defaults
- Changes apply live in the headset. Settings are saved and come back next launch
- The [Local HTTP API](#local-http-api) can do the same (`/overlay/gamma`, `/overlay/rgb`, `/overlay/color-preset`), and so can the [SPAD.neXt actions](#spadnext-actions)

**Looks.** **Look (both eyes)** picks one of four. Press **P** in the app to cycle them.

- **Neutral.** Your per-eye gamma and RGB, and nothing else
- **Light** and **Dark.** Darker curves for a bright daytime scene. Dark is the stronger of the two
- **Nocturnal.** Lifts a night scene and holds the bright lights down, so dark terrain and the cockpit stay readable. LCD panels don't go as black as OLED, which is why this one is here
- Your per-eye gamma and RGB sit on top of the look

Simulated with the layer's look math. Drag the handle, or click the picture, to compare.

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

Each look stores its own left and right. The sliders, Reset, and the HTTP gamma and RGB calls edit the look that's active. Switching looks leaves the others alone, so a day setup and a night setup can both stay.

- **DirectX 12, MSFS 2024.** On DirectX 11, which is X-Plane 12, the sliders and looks do nothing. The HUD still draws
- Tested on **Pimax** (Pimax OpenXR runtime) in MSFS 2024
- The world is what gets graded. The HUD and the 2D in-sim panels stay as they are
- An eye left at the defaults costs nothing. Where the sim's eye images allow it, each adjusted eye is graded in place with one GPU compute pass. Otherwise the layer copies the image first, which costs a bit more
- Restart MSFS fully after you install or update the layer
- **Frame generation.** If you use an OpenXR frame-generation layer, the s16n layer (`XR_APILAYER_S16N_HUD`) has to sit **before** it (closer to the sim), so the frames it generates are built from the graded image. [OpenXR API Layers GUI](https://github.com/fredemmott/OpenXR-API-Layers-GUI) can show and change that order

### FOV crop (experimental)

Crop the edges of the VR view, past where you're going to look, so the GPU draws fewer pixels. **DirectX 12, MSFS 2024.**

![FOV crop, left and right eye, with Top, Bottom, outer, and inner edges labelled](/assets/images/controller-panel/fov-crop.jpg){: .center-image }

- **OpenXR** tab, **FOV crop**. Six sliders: **Top**, **Bottom**, **Left outer**, **Right outer**, **Left inner**, **Right inner**. Each one is how much of that edge you keep, 50–100%
- Pixel density stays the same. Outside the crop the headset is black
- The crop follows the sliders live. The lower render resolution starts the next time you restart VR in the sim
- The panel shows the per-eye render size after one VR session. Before that it's an estimate
- **Reset FOV** puts every edge back to 100%. Saved with the app's options
- Tested on **Pimax** in MSFS 2024

### Also in the app

- **Devices.** Pick the Funky Coder or Plus, refresh the HID list
- **Binds.** The bind files in use for MSFS, XP12, and SPAD.neXt
- **OpenXR.** Per-eye gamma and RGB, looks, FOV crop
- **Install.** OpenXR layer, MSFS Community panel, X-Plane 12 plugin, SPAD.neXt actions
- The status bar shows the bind sources and the app version
- Optional start with Windows, from the system tray
- Windows 10/11 x64 installer (`s16n-hud-setup.exe`)

### Local HTTP API

While the app is running it listens on **`http://127.0.0.1:18765`** (localhost only). CORS allows GET, POST, and OPTIONS. Query values are URL-decoded, and quotes around them are stripped. A control call that works returns JSON with color, visibility, position, and size.

SPAD.neXt drives the app through these. Anything else on the machine can call the same URLs.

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

A control call that works returns JSON with tint, visibility, pose and size, plus `eyeColorPreset` and per-eye `gamma` and `rgb`. Gamma and RGB edit the active look, same as the OpenXR tab sliders, and they only take effect in DirectX 12 (MSFS 2024). See [Per-eye gamma / RGB in VR](#per-eye-gamma--rgb-in-vr-experimental).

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
