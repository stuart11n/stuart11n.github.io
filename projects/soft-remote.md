---
layout: post
title: Soft Remote
subtitle: "Full-screen web remotes for vintage Sony and Kenwood decks, blasting IR over Wi-Fi."
description: >-
  Full-screen mobile web remotes for vintage Sony DAT, MiniDisc, cassette, and CD decks plus a Kenwood CD player, sending IR through canoe-ir Wi-Fi blasters.
image: /assets/images/soft-remote/hero.png
permalink: /projects/soft-remote/
homepage: true
homepage_order: 29
tags:
  - project
  - audio
  - software
keywords:
  - Soft Remote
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
card_desc: "Full-screen web remotes for vintage Sony and Kenwood decks, blasting IR over Wi-Fi."
card_wide: true
---

![All five Soft Remote layouts side by side: RM-D70, RM-D33M, RM-J701, RM-D715, and RC-P5030](/assets/images/soft-remote/hero.png){: .center-image }

Vintage audio decks almost never show up with their original remotes, and the replacement costs half as much as the deck. Soft Remote is a small Go web service that serves full-screen, phone-sized recreations of the original remotes as a PWA and fires real infrared commands through [canoe-ir](/projects/canoe/ir/) Wi-Fi blasters on the shelf.

Swipe left or right between decks, or tap a pill in the top bar. Holding a button repeats the command just like a physical remote, and an IR LED indicator in the status bar flashes on each transmit.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2' | relative_url }}" title="Interactive Soft Remote preview — swipe or tap a pill to switch between all five remotes" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### Defined remotes

Each remote is modeled from the original faceplate layout and backed by an embedded JSON profile with protocol, carrier frequency, address, command, repeat count, and frame timing.

#### Sony RM-D70 — DTC-A7 DAT deck

Full 5×12 layout for the Sony DTC-A7, including START / SKIP / END ID write and erase, RMS programming, counter and date controls, brushed metal transport plate, and CD synchro keys.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2&amp;remote=rm-d70' | relative_url }}" title="Sony RM-D70 web remote for the DTC-A7 DAT deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D33M — MDS-JB930 MiniDisc deck

Complete MiniDisc remote with the 25-key alphanumeric grid for titling discs, edit/menu controls, time-machine record (`T.REC`), music sync, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2&amp;remote=rm-d33m' | relative_url }}" title="Sony RM-D33M web remote for the MDS-JB930 MiniDisc deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-J701 — TC-K679ES cassette deck

Compact cassette remote with counter reset/memory, monitor, brushed metal transport block, and CD synchro controls.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2&amp;remote=rm-j701' | relative_url }}" title="Sony RM-J701 web remote for the TC-K679ES cassette deck" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Sony RM-D715 — CDP-C77ES CD changer

5-disc changer remote with direct disc selection, 20-track keypad and letter labels for disc memo input, DSP select/flat, fader, and line-out level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2&amp;remote=rm-d715' | relative_url }}" title="Sony RM-D715 web remote for the CDP-C77ES CD changer" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

#### Kenwood RC-P5030 — DP-5030 CD player

Kenwood CD player remote with play mode, 20-track keypad, peak search, A-B repeat, dimmer, time display, and output level.

<div class="center-image" style="box-sizing: content-box; width: 270px; height: 585px; max-width: 100%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 21px; background: #050506; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.32);">
  <iframe src="{{ '/assets/embeds/soft-remote/index.html?v=2&amp;remote=rc-p5030' | relative_url }}" title="Kenwood RC-P5030 web remote for the DP-5030 CD player" width="360" height="780" loading="lazy" style="display: block; width: 360px; max-width: none; height: 780px; border: 0; border-radius: 0; background: #050506; transform: scale(0.75); transform-origin: top left;"></iframe>
</div>

### How it works

1. **Web UI.** A single Go program embeds the HTML, CSS, SVG logos, PWA manifest, and device JSON profiles. Add it to a phone home screen for a full-screen remote with no browser chrome.
2. **Profiles.** Each button posts `{ "remote": "…", "key": "…" }` to `/api/send`. The server looks up the key in the embedded profile and formats a `canoe-ir` line command (`IR <protocol> <carrier_hz> <repeats> <frame_ms> <address> <command>`).
3. **Blasting.** The server opens a short TCP connection on port **9750** to one or more configured `canoe-ir` Wi-Fi blasters and reports back per-host status.
4. **Deployment.** Runs on Linux as a user systemd socket-activated service, multiplexing HTTP and HTTPS on the same port.

Build the blaster hardware (IR LED or 1 W module, optional TSOP receiver, S2 firmware): **[Canoe IR blaster](/projects/canoe/ir/)**.
