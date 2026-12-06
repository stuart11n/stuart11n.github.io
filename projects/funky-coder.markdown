---
layout: post
categories: flightsim knobster encoder
title: Funky-coder
subtitle: "VR-focused input device for flight and racing."
description: >-
  VR-focused HID input device with a funky switch and dual encoder for flight sim and sim racing.
image: /assets/images/fc/fc-hero-single.jpg
typora-root-url: ./../assets/images
homepage: true
homepage_order: 10
tags:
  - product
  - aviasim
card_desc: "VR-focused input device for flight and racing."
---


<a class="btn btn--buy" href="{{ site.shop_url }}" target="_blank" rel="noopener noreferrer">Buy</a>

I fly and drive in VR only. I have built several button boxes, but eventually decided it would be much easier to use a single multi-mode device that's easy to get my hands on while playing.

![Funky-coder and Funky-coder Plus](/assets/images/fc/fc-hero.jpg){: .center-image }

### Features

- a 7-way funky switch that appears as a 4-way joystick with push + encoder 
- a dual encoder with push button, exposed as 5 buttons
- USB-C

![](/assets/images/fc1.jpg){: .center-image }

Inputs can be mapped in-game as normal HID device buttons.

For an in-sim HUD with automatic bind labels (X-Plane 12, MSFS 2024, SPAD.neXt, experimental OpenXR), see [s16n HUD]({{ '/projects/hud/' | relative_url }}).

## Binding

All the encoders, joystick and buttons are available for binding.

<iframe width="740" height="416" class="center-image" src="https://www.youtube.com/embed/8ph1lfgThUY?si=7H_nSfAJesfxKCqg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>



## SPAD 

SPAD.next can implement modes in software, and it can use any button as mode change; so mapping a switch on your flightstick works well. Switch modes with one hand and then adjust with the other. It's very smooth. 

One option is to cycle through different modes, e.g. altitude -> heading -> vertical speed -> barometer etc, and have it announce the mode using text to speech. This is great in VR. 

Setting this up is a little time consuming and requires patience with SPAD.next, so if you just want basic modes then the multi-mode variant is probably for you. If you want more flexibility and retain the joystick function, modeless is better.

Note: aside from SPAD.next, Joystick Gremlin can also accomplish multiple modes and speech, but I have little experience with Joystick Gremlin so can't help with that so much. 

I use the weapon select switch on my flight stick so I can switch modes rapidly. HOTAF: Hand On Throttle And Funky-coder :-)

![](/assets/images/fc/fc3.jpg){: .center-image }

Available to [Buy]({{ site.shop_url }})
