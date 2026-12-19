---
layout: post
categories: flightsim knobster encoder
title: Funky-coder Plus
subtitle: "Three hardware layers on the box for VR flight and racing."
description: >-
  Funky-coder with three switchable layers on the enclosure: twin dual encoders and a funky switch, aimed at VR flight and racing.
image: /assets/images/fc/fc-plus-front.jpg
typora-root-url: ./../assets/images
homepage: true
homepage_order: 20
tags:
  - product
  - aviasim
card_desc: "Three layers on the box for VR flight and racing."
---


<a class="btn btn--buy" href="{{ site.shop_url }}" target="_blank" rel="noopener noreferrer">Buy</a>

I fly and drive in VR, same as with the [single Funky-coder]({{ '/projects/funky-coder/' | relative_url }}), and I wanted one compact unit I could find by feel. This version puts the mode switch on the box itself. Three layers remap the same physical knobs and the funky switch, so you get more binds without hunting for extra hardware.

The unit has twin dual encoders and one funky switch (encoder, push, and four-way joystick with push), in a footprint of about 70 × 60 × 32 mm.

It enumerates as a standard HID device. The sim picks up the buttons, and so do SPAD.neXt and AxisAndOhs.

For an overlay that shows the current bind on the knobs, see [s16n HUD]({{ '/projects/hud/' | relative_url }}).

![Funky-coder Plus, front view](/assets/images/fc/fc-plus-front.jpg){: .center-image }

### Features

- 2 x dual encoders with push button
- 1 x funkyswitch with encoder, push button and 4-way joystick with push
- Mode switch with 3 layers. That remaps the encoders and the funky switch, so you get 6 dual encoders and 3 funky switches in one unit
- Dimensions — about 70 mm × 60 mm × 32 mm

#### Example config

One way to cover a G1000: NAV and COM on the encoders, the funky switch as the range joystick, and another layer for volume, trim, and view. SPAD.neXt or MobiFlight can drive this kind of mapping.

##### Encoder 1

|  mode | outer           | inner           | push               | hold            |
|-------|-----------------|-----------------|--------------------|-----------------|
|   1   | NAV 1/2 outer   | NAV 1/2 inner   | switch NAV 1/2     | swap NAV 1 <> 2 | 
|   2   | rudder trim     | elevator trim   | toggle rudder trim | toggle elevator trim                 | 

##### Encoder 2

|  mode | outer           | inner           | push            | hold            |
|-------|-----------------|-----------------|-----------------|-----------------|
|   1   | COM 1/2 outer   | COM 1/2 inner   | switch COM 1/2  | swap COM 1 <> 2 | 
|   2   | barometer       |                 |                 |                 | 

##### Funky 

|  mode |     encoder             | up/down/left/right                | push |
|-------|-------------------------|-----------------------------------|------|
|   1   | G1000 joystick (range)  | G1000 joystick up/down/left/right | G1000 joystick push |
|   2   | COM volume              |       | |
|   3   | view up/down            | view forward/back/left/right      |      |


The mapping below is what I use when I fly.

##### Encoder 1

|  mode | outer           | inner           | push               | hold            |
|-------|-----------------|-----------------|--------------------|-----------------|
|   1   | NAV 1/2 outer   | NAV 1/2 inner   | switch NAV 1/2     | swap NAV 1 <> 2 | 
|   2   | Mixture 2       | Mixture 1       |  |  | 
|   3   | Cowls 2         | Cowls 1         |  |  | 

##### Encoder 2

|  mode | outer           | inner           | push            | hold            |
|-------|-----------------|-----------------|-----------------|-----------------|
|   1   | COM 1/2 outer   | COM 1/2 inner   | switch COM 1/2  | swap COM 1 <> 2 | 
|   2   | Mixture 4       | Mixture 3       |  |  | 
|   3   | Cowls 4         | Cowls 3         |  |  | 

##### Funky 

|  mode |     encoder             | up/down/left/right                | push |
|-------|-------------------------|-----------------------------------|------|
|   1   | G1000 joystick (range)  | G1000 joystick up/down/left/right | G1000 joystick push |
|   2   | view up/down            | view forward/back/left/right      |      |


Available to [Buy]({{ site.shop_url }})