---
layout: post
title: Audio Lab How to
description: >-
  How I use Audio Lab with a USB ADC and a test tape or test record. Level, the tone generator, azimuth, wow and flutter, frequency response, anti-skate, channel balance, and driving it from MCP.
image: /assets/images/turntable-audio/scope-hero.jpg
permalink: /projects/audio-lab/how-to/
tags:
  - audio
  - software
keywords:
  - audio lab
  - azimuth
  - wow and flutter
  - frequency response
  - anti-skate
  - channel balance
  - cassette
  - test record
  - reference tape
  - usb adc
  - behringer uca202
  - notch
  - cursors
  - persist
  - sample trim
  - analyzer
  - THD
  - IMD
  - crosstalk
  - dynamic range
  - cartridge azimuth
  - MCP
  - automation
---

Notes for [Audio Lab]({{ '/projects/audio-lab/' | relative_url }}) with a real deck in front of it. You need a USB line input, and a reference tape or a test record. The app by itself only plays the demos.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/audio-lab-latest/s16n-audio-lab.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/#linux' | relative_url }}">Linux</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/#macos' | relative_url }}">macOS ARM</a>
  <a class="btn btn--ghost" href="{{ '/projects/audio-lab/' | relative_url }}">Back to Audio Lab</a>
</div>

### Contents
{:.no_toc}

* TOC
{:toc}

### Recommended ADC

Audio Lab reads whatever stereo device the OS hands it. You want a class-compliant ADC with **line** inputs. The laptop mic is the wrong thing. So is a phone.

- **Behringer U-Phoria UMC202HD.** Combo jacks, and a LINE pad. Set them to line. Instrument and mic are the wrong gain.
- **Behringer UCA202 / UCA222.** Cheap RCA line-in, no mic pre in the way. Fine after a tape deck or a phono stage. Some of them need **−1 sample** on **Channel B trim** (Source tab). They also vanish from the device list for no good reason. Check one with a single output split into both inputs. **X-Y** should be a straight line, not an ellipse.
- A **Focusrite Scarlett 2i2**, or any other 2-in box with a LINE pad, is fine if the inputs are actually on line.
- 48 kHz is enough. Max frequency follows that device's Nyquist.
- On **Windows**, Playback and Recording for that interface have to share one sample rate if Live input and the Tools / Analyzer output are both open. See [Matched sample rates (Windows)](#matched-sample-rates-windows).
- A cartridge still needs a phono stage. Line-in will not do RIAA for you.

### Set input level

On **Source**, set **Max Input Level** for the box. **2 dBV** is the usual guess, **1.8 dBV** for some Pro-class inputs, **+17.8 dBV** on the UMC202HD, **+19.8 dBV** on a Scarlett 2i2. That control only changes the volt labels. The actual gain is the knob on the interface, or the Windows mixer. Healthy signal, no flat tops.

A real **2 dBV** cal is worth doing if you care about the volt numbers. Plenty of the adjustments below don't need it. See [Calibration](#calibration). On a UMC202HD, start with [Easy UMC202HD Setup](#easy-umc202hd-setup).

### Controls

Tabs on the right: **Control, Measure, Source, Tools**. Knobs and the channel buttons are in the middle. Mode buttons live on the right with the rest of Control. What you see depends on the mode: **Y-T**, **X-Y**, **W&amp;F**, **FFT**, **Spectrograph**, **Analyzer**.

![Audio Lab Y-T with Time / div, A/B Y, Auto scale, Measure, and the Y-T panel](/assets/images/turntable-audio/howto-controls-yt.png){: .center-image }

#### Channels

Click **A** or **B** to hide that trace. One of them has to stay on. The swatch next to the letter is the color. Click it.

**X-Y** forces both on and renames them **X = A** and **Y = B**. **W&amp;F** only reads A (**In = A**). **Spectrograph** uses the **Channel** row (**Mix / A / B / A−B**) and doesn't hide traces the same way.

#### Auto scale, Measure, Audio, Cursors

- **Auto scale** fits the plot. The Y knob (or dB range) grays out while it's on. Turn it off when A and B need the same volts/div.
- **Measure** is Vpp, RMS, frequency, period, duty, and the rest. **THD** is in there. Tabs pick A or B, and the math channel when math is on.
- **Audio** plays the analyzed signal on the speakers. It starts off. Leave it off if you're already listening to the deck.
- **Cursors.** Y-T gets two time cursors. FFT and Spectrograph get frequency cursors. Drag A and B. The deltas show up in Measure.

![Audio Lab Y-T with Cursors on and Measure showing Δt and ΔV](/assets/images/turntable-audio/howto-controls-cursors.png){: .center-image }

**X-Y** swaps Cursors for **Phase Aid**. A chord through the figure. Green when the channels agree, red once you're about 20° out.

#### Knobs

**Y-T** has four:

- **Time / div.** Shared timebase.
- **A Y (V).** Volts per division for A. The padlock ties B's Y to A.
- **B Y (V).** B's own scale, once the lock is open.
- **Trig level.** Under **Auto**: Fall, Rise, or Both, then **A** or **B**.

Click the padlock (**Unlock B from A**) and B stops following. Lock it and B copies A. Any math channel other than Off forces them back together.

![Audio Lab Y-T with B Y unlocked from A](/assets/images/turntable-audio/howto-controls-yt-unlock.png){: .center-image }

**X-Y** has one **Time / div** and one **Y (V)**. No A/B lock. A is X, B is Y, always.

![Audio Lab X-Y with Time / div, Y, Phase Aid, and X = A / Y = B](/assets/images/turntable-audio/howto-controls-xy.png){: .center-image }

**FFT** and **Spectrograph** drop time and volts for **Max freq** (up to Nyquist) and, in dB or Pink EQ, **dB range** (40–120 dB). FFT Linear uses that second knob as a magnitude scale. Auto scale owns the Y knob until you turn it off. Spectrograph has no Persist. It has **Y axis**, **Channel**, and **Sharp**.

**W&amp;F** hides the knobs. Use **Standard**, **Carrier**, **Eccentricity**, and **Range % FS** on the panel.

#### Coupling

**DC** keeps the offset. **AC** strips it, so a small signal isn't sitting on a DC rail. Every mode except W&amp;F. The flutter meter wants the carrier raw.

#### Notch

The panel says **Notch**. Modes are **Off**, **Band-stop**, and **Band-pass**.

- **Band-stop** cuts a narrow band. 50, 60, and 120 Hz presets for mains hum, or drag **Freq**.
- **Band-pass** keeps a band and throws out the rest.
- **Width** is Q. Higher Q, narrower notch.

Not on W&amp;F.

![Audio Lab Notch on Band-stop at 60 Hz with Freq and Width sliders](/assets/images/turntable-audio/howto-controls-notch.png){: .center-image }

#### Persist

An accordion on Y-T, X-Y, and FFT. **Closed when you open the app.** The header shows what's active: **Off**, **Lo**, **Hi**, or a custom slot 1 through 5. Open it for the chips, and on a custom slot, the CRT knobs. Hi is the phosphor trail. That's the one for a Lissajous that won't sit still, or a glitch you only catch once. The **CD RF eye** demo is the obvious case. Without persist the diamond is a mess. **Persist** Hi burns it in. Spectrograph and W&amp;F don't have it.

#### Magnitude, X axis, Average, Color grade

FFT only, above Coupling:

- **Interpolation.** **Off**, **Sin(x)/x**, or **Oversample**. Same control as Y-T and X-Y. It fills in the stroke.
- **Magnitude.** **Linear**, **dB**, or **Pink EQ** (+3 dB/octave, so ideal pink sits flat).
- **X axis.** **Log** (20 Hz to max) or **Linear** (0 to max).
- **Average.** **Off** is instant. **Low** and **High** settle a pink curve. High is what I use on a test record.
- **Color grade.** A density fill under the curve, DPX-style. Hot where the spectrum hangs around. The live stroke turns off while this is on. Separate from **Persist**.
- **Peak labels.** Marks the peaks on the plot.

![Audio Lab FFT with Magnitude dB, Log X, Average Off, Max freq and dB range](/assets/images/turntable-audio/howto-controls-fft.png){: .center-image }

Y-T and X-Y have **Display interpolation** too (Off, **Sin(x)/x**, Oversample). Y-T also has **Math** (A+B, A−B, A×B, A÷B). Those sit under Persist.

#### Spectrograph

Above Coupling. Time still scrolls right to left. These pick what the waterfall shows.

- **Y axis.** **Lin** (0 to max), **Log** (20 Hz to max), **Mel** (more room in the lows), **Bark** (critical bands). Frequency is up the side, not across.
- **Channel.** **Mix** (mean of A and B), **A**, **B**, or **A−B**. Diff uses diverging colors so a difference shows.
- **Sharp.** **Off** is ordinary magnitude columns. **On** is frequency reassignment. Thinner ridges, less smear.
- **Scrub.** A **10×** strip under the plot, about 45 s of history. Drag it to move the 4.5 s window. Scrubbing pauses the live scroll. **Resume** (or P) jumps back to now.

Cursors here are horizontal. They're frequency. The **Hello** demo is this view.

![Audio Lab Spectrograph with Y axis, Channel, Sharp, and the 10× scrub overview](/assets/images/turntable-audio/howto-controls-sg.png){: .center-image }

#### Analyzer

**Analyzer** is the AES17-style meter plus a live spectrum. Pick a **Test**: **THD**, **IMD**, **Crosstalk**, or **Dynamic Range**. The app generates the matching tone. Loop that output into the USB ADC, or into the thing you're measuring. Measure keeps sticky rows for THD, THD+N, IMD, Xtalk, and Dynamic Range.

![Audio Lab Analyzer THD / THD+N split view on the 4% THD demo](/assets/images/turntable-audio/howto-analyzer-thd.png){: .center-image }

- **THD.** Two panes, **THD** and **THD+N**, from 1 kHz at −1 dBFS. **Weighting** is Unweighted or A-weighted.
- **IMD.** **SMPTE** (60 Hz + 7 kHz, 4:1) or **CCIF** (19 + 20 kHz, and that one needs 44.1 kHz or higher).
- **Crosstalk.** 1 kHz on one channel. **Drive** is **L→R** or **R→L**. Quiet over driven, in dB, at 1 kHz.
- **Dynamic Range.** AES17: 1 kHz at −60 dBFS, notched, A-weighted, against digital full scale.

![Audio Lab Analyzer IMD SMPTE on the IMD demo](/assets/images/turntable-audio/howto-analyzer-imd.png){: .center-image }

The built-in **4% THD**, **IMD**, and **Crosstalk** examples open this mode with no gear. For a cartridge, the **record** is the stimulus. See [Align cartridge azimuth with crosstalk](#align-cartridge-azimuth-with-crosstalk).

### Align tape-head azimuth

A dual-channel azimuth tone on a reference tape. Usually 8, 10, or 15 kHz, both tracks. Turn on **Phase Aid**. That chord is the whole point of this check. An FFT or a spectrograph afterwards tells you if you talked yourself into a setting.

![Audio Lab X-Y with Phase Aid on a fat azimuth ellipse](/assets/images/turntable-audio/howto-azimuth-xy.png){: .center-image }

1. Deck line outs into the USB ADC. Pick that device and Start. Show **A** and **B**.
2. Play the azimuth section. **X-Y**. A is X, B is Y. Auto scale on. **Phase Aid** on.
3. Turn the azimuth screw slowly. You want a tight line, or a very thin ellipse, with the Phase Aid chord lying on it. A fat figure, or one that rotates, means the head is still off.
4. **FFT** as a check. Both channels should sit on the same peak. A wandering peak or a washed-out comb means the phase is still moving. **Spectrograph** shows the same thing over a few seconds. The two traces should hold still.

Do this after the path is clean and the tape is actually seated. If the tape has a second frequency, do it again there. The **Tape wobble** demo is this view with no deck.

### Check tape wow and flutter

The W&amp;F section of a reference tape. **3.15 kHz** for DIN or CCIR, **3 kHz** for JIS or NAB. Use the standard printed on the tape box: DIN, JIS, NAB, CCIR, AES 2σ, or unweighted.

![Audio Lab W&amp;F on DIN, 3150 Hz carrier, eccentricity Off](/assets/images/turntable-audio/howto-wf-tape.png){: .center-image }

1. Line out into the USB ADC. **W&amp;F**. The meter reads A only. Hide B if it's noisy.
2. Play the tone. **Standard** to DIN, or whatever the tape says. **Carrier** 3150 (DIN / CCIR) or 3000 (JIS / NAB). **Eccentricity** Off. That notch is for turntables.
3. Wait until Seek locks and the W&amp;F, wow, and flutter numbers settle. Hold, or the 5 s average, if it's bouncing.
4. Compare with the deck's spec. High wow (the slow number) is usually the capstan or the belt. High flutter is scrape, a roller, or the motor cogging.

Level on the meter should look healthy. If Lock never shows, the tone is too quiet or you picked the wrong frequency.

### Check turntable wow and flutter

A test record with **3.15 kHz** (DIN / CCIR) or **3 kHz** (JIS / NAB). Some discs also have 1 kHz. Set **Eccentricity** to 33 or 45 so the once-per-rev from an off-center hole gets notched out. Leave it off if you want that hole in the number.

![Audio Lab W&amp;F on DIN, 3150 Hz, eccentricity 33](/assets/images/turntable-audio/howto-wf-turntable.png){: .center-image }

1. Phono stage into the USB ADC. **W&amp;F**. Channel A only.
2. Play the tone at the speed printed on the disc. **Standard** to match the record. **Carrier** 3150, 3000, or 1000 Hz.
3. **Eccentricity** 33 or 45. Off if you want the eccentricity counted.
4. Wait for Seek. Speed % and RPM error show under the main readout once the carrier is held. Hold or the 5 s average if the value keeps moving.
5. Compare W&amp;F, wow, and flutter with the table's spec. High wow is usually the platter, the belt, or a warped disc. High flutter is more like motor cogging or a dry bearing.

The **Turntable wow** demo is a 3150 Hz tone with 0.55 Hz of wow. Eccentricity 33 is the setting that demo wants.

### Check turntable frequency response

Pink noise on a test record, through a phono stage, into the ADC. Magnitude **Pink**. For a vinyl cut I use **Log** X and **Average** High, so the bass and the top share the plot and the curve stops dancing.

![Audio Lab FFT on Pink EQ (demo defaults: Linear X, Average Low)](/assets/images/turntable-audio/howto-fft-pink.png){: .center-image }

1. That input, **FFT**, both **A** and **B**.
2. Magnitude **Pink EQ** (+3 dB/octave). Ideal pink then reads flat. For a record, X to **Log**, **Average** to High, and wait.
3. Play the pink band at a normal tracking force. Auto scale, or fix **dB range** so both channels share a scale.
4. A roughly flat pair is the cartridge, the arm, and the preamp after RIAA. Look for the channels disagreeing, treble tilting up or down, a bass hump (arm/cartridge resonance), or a suck-out. Magnitude **dB** shows the raw pink slope, about −3 dB/octave, if you want that instead.

The **Pink noise** demo starts on the same path with no record (Linear X, Average Low). Switch to Log and High for the vinyl view.

### Set turntable anti-skate

A tracking band on a test record. A loud 300 Hz tone is the usual one. Or a silent, unmodulated groove. Tracking force first. Watch **THD**. It should match on A and B. The FFT is the second opinion.

![Audio Lab Y-T of a clean 1 kHz tone on A and B, good tracking](/assets/images/turntable-audio/howto-yt-antiskate.png){: .center-image }

1. Phono stage into the ADC. **A** and **B**. A is left and B is right if you wired it that way.
2. Play the tracking band. **Y-T**, auto scale, Measure on. A clean tone is two steady sines. Mistracking is a spike, a collapsing edge, or hash on one channel, and **THD** jumping on that side only.
3. **FFT** to check (dB, **Log** X, Average Off). One shared peak, the same harmonics. Extra broadband junk, or one channel's harmonics jumping, means that wall is losing the groove.

![Audio Lab FFT of a 1 kHz tone plus harmonics, dB and Log X](/assets/images/turntable-audio/howto-fft-antiskate.png){: .center-image }

4. Turn anti-skate until A and B break up together, or neither does at that level. Too little usually dirties **B** first (outer wall, right). Too much dirties **A** (inner wall, left). If the disc has an inner-groove band, do it again there. Skating force is worst near the label.

A silent groove is the crude version. The arm should sit still, and the noise on Y-T or FFT should look similar on A and B. Don't chase a steady midband level difference with anti-skate. That's channel balance.

### Align cartridge azimuth with crosstalk

Headshell twist decides how much of a left-only groove leaks into the right channel. **Analyzer → Crosstalk** meters that leak in dB at **1 kHz**. More negative is better. You want a test record with **left-only** and **right-only** bands (or vertical / lateral single-wall cuts). Tracking force and anti-skate first.

The built-in **Crosstalk** example is a fixed **−40 dB** L→R leak. Run that once so you know what the meter looks like before you touch a screw.

![Audio Lab Analyzer Crosstalk at −40.0 dB L→R on the Crosstalk demo](/assets/images/turntable-audio/howto-analyzer-xtalk.png){: .center-image }

1. Phono stage into the ADC. **Source → Live**, that device. **A** and **B**. A left, B right, if the leads match.
2. **Analyzer**, **Test** = **Crosstalk**. For vinyl the **record** is the drive. Don't loop the app's tone into the ADC. Leave the Tools output out of the inputs, or mute it into the room.
3. Play the **left-only** band. **Drive** = **L→R**. The big number is quiet/driven at 1 kHz (R against L). Let it settle.
4. Nudge azimuth a fraction at a time. You want the **most negative** number. −25 dB beats −15 dB. Too little twist and the quiet channel climbs. Go past the null and it climbs again.
5. **Right-only** band, **Drive** = **R→L**. Same thing. A decent setup matches both ways. Chasing one side into the weeds usually wrecks the other.
6. Optional: **X-Y** with **Phase Aid** on a lateral / L+R tone should look tight once you're close. Crosstalk is the finer meter on the single-channel bands.

Cartridges and phono stages floor out somewhere. On vinyl that's often the mid −20s to −30s dB. Electronics do better. Stop when both directions have peaked and the headshell is tight. Check channel balance after. Azimuth moves the midband levels a little.

### Check cassette channel balance

The **400 Hz** or **1 kHz** reference on a cassette test tape, or any tone recorded the same on both tracks. Midband, so this isn't an azimuth test. **Y-T** with Auto off, and the **RMS** or **Vpp** numbers. Or compare the FFT peaks.

![Audio Lab Y-T of a 1 kHz tone on A and B with Auto off](/assets/images/turntable-audio/howto-yt-balance.png){: .center-image }

1. Deck line out into the ADC. **A** and **B**.
2. Play the tone. **Y-T**, Auto off, so both traces share a scale. Or read **RMS** / **Vpp**. **FFT** and compare the peaks in dB.
3. A few tenths of a dB is normal. Around 1 dB is worth chasing: playback balance, the record-level pots, head height. If the midband matches and the highs don't, go back to azimuth.

A shop-bought cassette can sanity-check a deck. The tape may already be lopsided. Don't rebuild the deck over a bad cassette.

### Check turntable channel balance

A **1 kHz** (or other midband) band, through the phono stage. A lateral / L+R tone is better, both walls driven the same. Same **Y-T** setup as the cassette check. Auto off, **RMS** / **Vpp**. FFT works too.

1. That input. **A** and **B**.
2. Play it at a normal tracking force. **Y-T** with Auto off, or the **RMS** / **Vpp** numbers. **FFT** with both traces. The peaks should land on each other.
3. A few tenths of a dB is normal cartridge scatter. A steady 1 dB or more is the cartridge, the leads, or the phono stage. Anti-skate will not fix a level offset. If only the highs disagree, look at azimuth and the frequency-response section above.

Pink-noise FFT (Pink EQ, **Log** X, Average High) shows the same imbalance across the band if you don't have a 1 kHz cut.

### Tools

**Tools** is a tone generator on the **default playback** device. Useful as a known signal into a loopback, a tape deck's record path, or some other ADC. It does not change live input gain.

- **Level.** Digital level against DAC full scale: **0 dB**, **−10 dB**, **−20 dB**. The readout is peak dBFS.
- **Frequency.** **Off**, **3 kHz**, **3150 Hz**, **10 kHz**, **1 kHz**, **Sweep** (20 Hz to 20 kHz and back, log, 10 s each way), **Pink** (forces Level to −20 dB), or **Custom** (drag the Hz).
- **Start** / **Stop.** Opens or closes the tone on the default output.

I use **−10 dB** or **−20 dB** into anything that clips near line level. **0 dB** is for a full-scale check, or the [Calibration](#calibration) steps.

#### Matched sample rates (Windows)

A UMC202HD (and most USB interfaces) run capture and playback on **one clock**. Windows keeps a separate shared format for Recording and for Playback. If those disagree, say Recording at **192 kHz** and Playback at **44.1 kHz**, Live input can open fine and then **Tools → Start** or **Analyzer → Start** dies with `0x88890008`. The box can't be two rates at once.

Set both sides to the **same** rate before loopback, a tone into a deck, or the Analyzer stimulus.

1. Right-click the speaker icon, **Open Sound settings**, **Sound Control Panel**. Or run `mmsys.cpl`.
2. **Playback**, your interface (for example **Speakers (UMC202HD 192k)**), **Properties**, **Advanced**. Pick the rate, say **24 bit, 48000 Hz** or **24 bit, 192000 Hz**. Apply.
3. **Recording**, the same interface (**Microphone (UMC202HD 192k)**), **Properties**, **Advanced**. The **same** rate and bit depth. Apply.
4. Restart Audio Lab, or click **Live** again, so it reopens on the new format.

48 kHz on both sides covers almost everything on this page. 96 or 192 only if you actually need the bandwidth. And they still have to match.

### Calibration

A **2 dBV** cal makes the volt and dBV labels match a known line level. You want it when you're setting gains or checking a meter. You can skip it for azimuth and anti-skate.

#### Easy UMC202HD Setup

Usable **2 dBV** cal, no extra meter:

1. Patch the UMC202HD **inputs** to its **outputs**.
2. Windows volume for the UMC202HD **Speakers** and **Microphone** at **100**.

   ![Windows volume at 100 for the interface](/assets/images/turntable-audio/howto-umc-volume.png){: .center-image }
3. On each device (**Playback** and **Recording**, **Properties**, **Advanced**), **2 channels, 24 bit, 192000 Hz**. Same on both. See [Matched sample rates](#matched-sample-rates-windows).

   ![Windows shared format 24 bit, 192000 Hz](/assets/images/turntable-audio/howto-umc-format.png){: .center-image }
4. In Audio Lab, **Tools**, tone generator on **1 kHz**, **Start**.
5. On the UMC202HD, **output** gain at max. **Input** gain around 12 o'clock, just short of clipping.
6. In Audio Lab, **Max Input Level** = **2 dBV**, **Output Level** = **0 dB**.

Leave those hardware gains alone after that. For everyday tones, drop Tools **Level** to **−10 dB** or **−20 dB**. If you have a true-RMS voltmeter, the two sections below are the better check.

#### Calibrate output to 2 dBV

**Level** is digital only. 0 dB means 0 dBFS on the DAC. The analog level is the knob on the interface. An RMS meter on the line out is the real measurement. Aim for **+2 dBV** at full-scale digital (**Level** **0 dB**).

1. Interface **output gain at max**, or at the fixed line-out you'll always use.
2. **Tools**: **Level** **0 dB**, **Frequency** **1 kHz**, **Start**.
3. Measure the analog output. **+2 dBV** is **1.259 Vrms**, about **1.26 V**.
4. If the meter already says ~1.26 Vrms, stop. If not, trim the output gain until it does. Then leave that gain alone, so a **Level** **0 dB** tone stays at +2 dBV.

After that, **−10 dB** or **−20 dB** for normal work. Full scale into a deck is how you get a flat-topped tape.

#### Calibrate input to 2 dBV

**Max Input Level** means "what dBV is 0 dBFS on this ADC?" It scales the Y-T and Measure volt labels. It does not move the Windows slider or the hardware knob.

1. Finish the output cal above. Tone at **Level** **0 dB**, **1 kHz**, ~1.26 Vrms on the meter.
2. **Source**, **Max Input Level** = **2 dBV**. **Live**, the USB ADC.
3. Loop the output into the input. **Tools**, **1 kHz**, **Level** **0 dB**, **Start**.
4. **Y-T**, **Measure**, read **RMS**. In the Windows mixer, open that ADC's recording device and move the input level until **RMS** reads about **1.26 V**, and the sine isn't flat-topped. At **Max Input Level** **2 dBV**, that means the loopback is at digital full scale. Input cal matches output cal.

If you can't reach 1.26 Vrms without clipping, that pad's full scale is under +2 dBV. Pick another **Max Input Level** preset that matches what you measured, or pad the loopback.

#### Input sample trim

Some USB ADCs deliver B one sample late or early versus A. On a mono tone that looks like a fat X-Y ellipse, or A and B refusing to stack on Y-T, even though the source is one signal.

![Audio Lab Input options with Channel B trim at 0 samples](/assets/images/turntable-audio/howto-input-trim.png){: .center-image }

1. **Source**. USB device, **Live**.
2. **Channel B trim** is −10 to +10 samples. **0** is no shift. Positive delays B. Negative advances B. **Reset trim** goes back to 0.
3. One output, split into **both** ADC inputs. **X-Y**. A match is a tight 45° line. An open ellipse means the channels are skewed. Trim until it collapses.

The UCA202 and UCA222 often want **−1**. Don't assume it. Most other interfaces are 0. The only check I trust is that one-output-into-both-inputs line.

### MCP

An agent (Cursor, Claude Desktop, Claude Code) or any HTTP client on localhost can drive the app. The feature list is on the [product page]({{ '/projects/audio-lab/#mcp-server' | relative_url }}).

1. Start the desktop app. **Tools**, **MCP → SERVER ON**. It listens on `127.0.0.1:18765`.
2. Point the client at the stdio bridge that ships with the app (`lab_help`, `lab_get`, `lab_measure`, `lab_set`, `lab_source`, `lab_tone`, `lab_capture`).
3. Loop the Tools tone into the ADC, or use a live or demo source, so a frequency can lock.

Custom frequencies are plain Hz strings (`"2000"`, `"2500"`). Presets work too (`1k`, `3k`, `3150`, `10k`, `sweep`, `pink`). Levels: `0`, `-10`, `-20`. Analyzer: `display_mode: "analyzer"`, `analyzer_test` (`thd`, `imd`, `xtalk`, `dr`), `analyzer_imd` (`smpte`, `ccif`), `analyzer_xtalk` (`ltor`, `rtol`).

#### Example: Spectrograph, then a Y-T tone check

Something to hand an agent:

> Switch to Spectrograph, play a 2 kHz tone, wait until it is detected, show the readouts, and capture a PNG. Then switch to Y-T, change the tone to 2.5 kHz, wait until that is detected, show the readouts, capture again, and stop the tone.

What that turns into:

1. **`lab_set`**, `display_mode: "sg"`. Optionally `sg_peak_labels: true`.
2. **`lab_tone`**, `action: "start"`, `freq: "2000"`, `level: "-10"` (or `"0"` if you've got the headroom).
3. Poll **`lab_measure`** until the tone shows. On Spectrograph, `sg_peak_labels` / `peak_hz` near **2000 Hz**. On Y-T or FFT, `measure.freq_hz` with `measure.valid_freq`.
4. **`lab_measure`** again and report Vpp, RMS, freq, peaks.
5. **`lab_capture`**, `format: "png"`.
6. **`lab_set`**, `display_mode: "yt"`.
7. **`lab_tone`**, `action: "configure"`, `freq: "2500"`. The tone keeps running.
8. Poll **`lab_measure`** until frequency settles near **2500 Hz**.
9. **`lab_measure`** for the readouts, **`lab_capture`** `format: "png"`.
10. **`lab_tone`**, `action: "stop"`.

PNG capture grabs the painted plot, so the app has to be in front. If `lab_*` says connection refused, MCP is off or the app isn't running.
