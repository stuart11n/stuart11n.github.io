---
layout: post
title: Canoe
subtitle: A Swiss Army knife for mastering DJ sets and concerts to tape or disc. With post-processing, enhancements, splitting and marking, recording and dubbing. Plus deck control.
description: >-
  A Swiss Army knife for mastering DJ sets and concerts to tape or disc. With post-processing, enhancements, splitting and marking, recording and dubbing. Plus deck control.
image: /assets/images/canoe/screenshot.png
permalink: /projects/canoe/
homepage: true
homepage_order: 27
tags:
  - project
  - audio
  - software
keywords:
  - canoe
  - MP3
  - MP3 generations
  - generation loss
  - transcode detection
  - codec fingerprint
  - ATRAC
  - MiniDisc
  - HE-AAC
  - spectrogram
  - 32 kHz
  - true peak
  - LUFS
  - declip
  - FLAC
  - DAT
  - track marks
  - IR
  - radio show
  - mix archive
  - desktop
  - windows
  - macos
card_desc: "A Swiss Army knife for mastering DJ sets and concerts to tape or disc. With post-processing, enhancements, splitting and marking, recording and dubbing. Plus deck control."
card_wide: true
---

![Air Essential Mix, March 1998: Gen 1 Lavf re-encode (`1998-03-08-air-1.mp3`, 16.4 kHz wall) beside Gen 0 earliest copy marked Candidate (`Essential Mix - 1998-03-08 - Air.mp3`, 14.9 kHz)](/assets/images/canoe/screenshot.png){: .center-image }

You've got a few files of the same thing. A radio show, a mix, a tape you digitized twice because the first encode looked suspicious. Canoe lines them up by the sound, not the filenames, and tells you which ones are actually the same recording and which copy came first. Then it writes a FLAC of the one worth keeping, at 32, 44.1, or 48 kHz. 32 kHz is long-play DAT, which is what I usually want at the end.

- Match copies by the audio, rank generations, pick the earliest
- Spectrogram, codec fingerprint, true peak, clips, dropouts, FM pilot
- Repair steps, then FLAC at 32, 44.1, or 48 kHz
- Master: target length, track marks, live parts with fades. Adaptive (license) cuts on quiet bits or mix points
- SYNC REC (license): REC the deck, 10 s of monitor silence at the take rate, then play with IR marks
- Capture (Windows): loopback or input to FLAC, spectrum and rolling FFT, skip leading silence and auto-stop after 20 s quiet
- Deck control over IR on Wi-Fi or USB (WeMos S2 blaster, Sony / NEC / RC5 profiles)

**Process.** One file is enough. Open it, look at the spectrum, knock off the obvious damage, change the sample rate, and listen to it in the same window.

**Master** is where the audio is actually recorded to disc or tape. Give it a length (74 minutes, 2 hours, whatever fits the deck) and it chops the audio into parts, with track marks. A small IR blaster on the network or over USB can poke the deck when those marks go by. **SYNC REC** (license) hits REC, plays 10 seconds of silence into the monitor at the take's rate, then starts the audio with marks.

**Capture** can rip audio from media players and streaming sources, and write it to FLAC. The FLAC can then be used in Process and Master. Preview draws the spectrum and writes nothing. Windows only.

Nothing is uploaded. Windows, and macOS on Apple Silicon. The 44.1 kHz render and most of the looking-around is free. **$25 / year** on PayPal covers the rest. Use the email you paid with, and the key they send. [License](#license).

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe.exe">Download for Windows</a>
  <a class="btn btn--ghost" href="#macos">macOS ARM</a>
</div>

### How it works

1. **Drop in files.** MP3, AAC/M4A, ALAC, WAV, FLAC, Vorbis, MKV. Each one is decoded once, streaming, and drawn as a card: spectrogram, average spectrum, and where the encoder ran out of highs.
2. **Match.** Every pair is lined up in time and compared from 200 Hz to 12 kHz, so a harsher lowpass doesn't make two copies look like different records. If the audio doesn't agree, matching tags will not glue them together.
3. **Fingerprint.** Old codecs leave a tick. Frame rhythm, filter-bank seams, bands that gate off. A card can say *HE-AAC, 21.5 Hz frame rhythm, 2048-sample SBR frames* when the file itself only admits to being an MP3.
4. **Render.** Pick the candidate, set a length and a fade, turn the repair steps on or off, write FLAC. The analysis sits in a `.canoe` file next to the source, so opening it tomorrow doesn't mean sitting through the pass again.

### Analysis

The screenshots on this page use two filenames for the same BBC Essential Mix with Air (8 March 1998). `Essential Mix - 1998-03-08 - Air.mp3` is the earlier copy Canoe ranks as Gen 0 and Candidate. `1998-03-08-air-1.mp3` is a later re-encode: Lavf in the tags, a higher measured ceiling, and clipped samples. That pair is a clear read on the Analysis tab without hunting for kinder examples.

- True peak at 4× oversampling, plus runs of flat-topped clips and gaps where the level falls out
- Spectrogram and average spectrum. The **ceiling** is the last real energy. A steep drop there is a **wall**, the encoder's lowpass
- **19 kHz** FM pilot. One pilot anywhere in the pile turns **FM mode** on
- Holes in the spectrum, and bitrate from file size divided by length (the header bitrate is a story the encoder tells)
- ID3v2 and the LAME/Xing header: encoder string, declared lowpass, source sample rate
- A re-encode shows up as Lavf in the tags, a source rate that doesn't match the file, or a wall sitting well below where LAME usually cuts

### Reading a card

Open a card for the rest of the report. The spectrogram is the picture. The rows underneath are the measurements. A loaded well has an expand chip in the corner. It fills the wells area with that well, and the spectrogram grows. Click it again and the other wells come back.

![Expanded Analysis card for the poorer copy, `1998-03-08-air-1.mp3`: Gen 1, Lavf encoder in red, 16.4 kHz wall, clips, and the full measurement rows](/assets/images/canoe/stats.png){: .center-image }

- **Header.** Name, rank, generation (`#2 Gen 0`), score, and a short codec line. `Lavf` on that one. The spectrum under the spectrogram has a mark at 19 kHz for the pilot
- **GEN.** Which generation, or *re-encode*, or *different recording*
- **SRC.** What it thinks the audio passed through: `MP3`, `FM`, `DAT`, `FM → AAC`, with the reason (`LAME tag`, `MP3 container`)
- **RATE.** Container, sample rate, average bitrate, CBR / ABR / VBR, and length
- **CEILING.** Highest frequency that still has energy, and how far the level falls across the 500 Hz on either side
- **WALL.** A hard low-pass. Reported when that edge drops at least 20 dB across 500 Hz. *2nd* means a second drop further down
- **FLICKER.** How much the 15–16 kHz band wanders, as a standard deviation in dB. It reads 0 when the ceiling is already below 15 kHz
- **HOLES.** Spectrum bins that are silent while both neighbours have energy
- **CLIP.** Runs of three or more samples stuck at full scale, and how many samples those runs contain
- **TRUE PEAK.** Above 0 dBTP the reconstructed wave exceeds digital full scale
- **BALANCE.** Broadband level difference. Positive means the left channel is louder. Red at 1 dB or more. A dash means mono or silence
- **DROPOUTS.** Brief digital silence after real program (hop peak below −60 dBFS, under 0.25 s). Long quiet passages and the file tail are not dropouts
- **PILOT.** The 19 kHz FM stereo pilot, when that tone sits at least 6 dB above its neighbours and stays steady
- **ENCODER.** The encoder named in the tags. Lavf, in red, means FFmpeg rewrapped or re-encoded the file
- **LAME LOWPASS.** The low-pass the LAME tag claims. That is the tag, not the ceiling measured from the audio
- **SOURCE RATE.** The rate the LAME tag says the audio was encoded from. *Mismatch* means that rate is not this file's rate
- **TITLE / ALBUM / TRACK / ENCODED.** Tags
- **RECORDING.** MusicBrainz recording id. A match is a sibling clue. The audio still decides whether two files are the same recording
- **ACOUSTID.** Fingerprint id from the tags
- **COVER ART.** Whether the file has embedded art

Red marks a re-encode, clipped runs, or a true peak over 0 dBTP.

### Same-recording matching

Rough offset comes from the loudness envelope. The exact offset is raw audio, correlated. The spectrum check stops at 12 kHz on purpose.

Inside a cluster the rank is: not a re-encode, then not clipped, then higher ceiling, then less flicker. A worse copy is never the parent of a better one. I've seen Lavf files contain more highs than the FM recording they were made from. Those highs are artifacts. It still isn't generation 0.

If nothing lines up, the card says **different recording**.

### Codec fingerprint

This is the guess about what touched the audio before the file in front of you.

- **MP3** granule rhythm, including an earlier MP3 at another sample rate
- **AAC** and **HE-AAC**
- **ATRAC1** (MiniDisc SP) and **ATRAC3** (MDLP LP2 / LP4): frame rhythm, the QMF splits, and bands that gate off when it's quiet
- **FM → codec** if the 19 kHz pilot is still in there. **DAT** from a 32 or 48 kHz source

I set the thresholds on synthetic noise, not on a pile of known MiniDiscs. Treat the label as a hint. The spectrogram is the evidence.

### Steps

The chips start from the report. The words next to a chip are that report in one line (*no flat-top runs*, *1 holes*, *20 ms fades at quiet points across the cluster*). A chip you can't use on this file is gray. The chain runs in this order. True peak and LUFS are a single gain after the resample.

| Step | Default | Can be enabled | Caption | What it does |
|---|---|---|---|---|
| HPF 5 Hz | On | Always | DC and subsonic, cheap headroom | A 5 Hz highpass. DC and the rumble under that go away. |
| Declip | On if clip runs were found | Always | *N* flat-top runs / no flat-top runs | A run of 3 or more samples sitting on full scale is replaced with a cubic between the samples on either side. The chopped peak stays gone. |
| Repair gaps | On if gaps were found | Always | *N* gaps / no gaps | A sibling copy supplies that span when it has one, with a 20 ms crossfade at the edges. A gap under 8000 samples and no sibling is a straight line between the edges. A longer one fades to very quiet noise. |
| Stitch best segments | Off | Only if another copy is in the same cluster | 20 ms fades at quiet points across the cluster | Each second, the copy with the least damage supplies the audio. The handoff is a 20 ms crossfade, and it waits for a quiet point unless the other copy is clearly cleaner. |
| Fill spectral holes | On if more than 1 hole per frame | If any holes were found | *N* holes | A spectrum bin that is empty, while both neighbours are present, gets a tone 12 dB under their geometric mean. That covers the birdies a low-bitrate MP3 leaves. |
| Notch 19 kHz | On if the pilot was detected, or FM mode with a ceiling above 19 kHz | Pilot present, or FM mode | Pilot detected / FM mode, ceiling still open / no pilot | A narrow notch at 19 kHz, Q of 30. It only runs above 32 kHz. A 32 kHz file has already lost that band. |
| FM de-emphasis | Off | FM mode only | Off unless the tuner left pre-emphasis on | The FM pre-emphasis curve undone, 50 µs or 75 µs. Highs the transmitter boosted come back down. |
| FM tidy | On in FM mode | FM mode only | Mono below 120 Hz, stereo side LP at 6 kHz | Bass under 120 Hz is summed to mono. The stereo difference is lowpassed at 6 kHz, twice, so the tuner hash above that is gone and the middle stays. |
| Rebalance | Off | Stereo, and the channels differ by 0.5 dB or more | Attenuate the louder channel | One gain on the louder channel, from the level of the whole file, so the two sides match. The quieter channel is left alone. |
| Extend highs | Off | Ceiling below 14.5 kHz | 44.1/48 outputs only, quiet octave copy | After the resample, a copy of the octave below the ceiling is written upward toward 20 kHz, 12 dB down, and only where that band is already empty. Skipped at 32 kHz. The DAT mask would remove it. |
| True peak −0.5 dBTP | **Always on, locked** | Always on | One gain after resample, no limiter | The render is measured at 4× oversampling, then one gain sets the peak to −0.5 dBTP. There is no limiter. |
| Common LUFS | Off | Always | Only if it stays under the true-peak ceiling | A second gain toward the LUFS target. The field starts at −23. If that gain would push the true peak over −0.5 dBTP, the true-peak gain wins. |

### FM

FM mode comes on by itself if any file has the 19 kHz pilot. That turns on **Notch 19 kHz**, **FM de-emphasis**, and **FM tidy**. A single wall between 14 and 16.5 kHz is the broadcast limit, not another encode.

- **FM tidy** makes everything under 120 Hz mono, and lowpasses the stereo difference at 6 kHz. Tuner stereo hash lives up there. The middle stays
- **FM** chip next to Steps (license). Forces FM mode when the pilot is already gone, which happens after you've rendered once. It sticks between sessions. Tap it again and it's off
- With a pilot, the source line reads `FM`, or `FM → AAC` (or whatever the fingerprint found) when there's an earlier codec too

### Length, fade, and Create

![Steps: Length preset 120, Fade 10 s, repair chips from the report (HPF, Declip, True peak on), Create rates and PROCESS](/assets/images/canoe/steps.png){: .center-image }

- **Length** is `H:MM:SS`. Presets are **120**, **90**, and **60** minutes. **Clear** means the whole file, and no fade
- **Fade** is the last 1–30 seconds, 10 s unless you move it. Only if you set a length and the render actually gets there
- **Create:** **32 kHz**, **44.1 kHz**, **48 kHz**. Licensed, 32 and 44.1 start on. Without a license you get 44.1
- **Process** runs each rate on its own thread. The first pass keeps the processed audio, so writing the FLAC doesn't do the whole chain again
- 32 kHz always gets the DAT long-play mask. Passband 14.5 kHz, stopband 16 kHz
- Resampler is a windowed sinc, linear phase, aimed at about 130 dB
- FLAC, with the steps written into the Vorbis comments so you can see later what was on
- Names follow the source. `Essential Mix - 1993-12-04 - Future Sound of London.44k.flac`

### Monitor

![Monitor bar on Process: refresh, Exclusive, A and rendered 32/44.1/48 chips, Stop, Match, spectrogram jog with the playhead at 13:00, VFD clock](/assets/images/canoe/monitor.png){: .center-image }

- **Output** picks the device. **Exclusive** is WASAPI bit-perfect on Windows, and it needs the license. Otherwise **Shared**. **Awake** (license) stops the machine sleeping while you listen
- **CANDIDATE** is the source. **32**, **44.1**, **48** are the FLACs, once they exist. The chip lights up when the file is there. A stale render stays clickable, and the hover says why
- **Match** pulls the source down to the same peak as the render. Otherwise you just pick whichever is louder
- **Jog strip** is the spectrogram across the whole file, playhead in phosphor. Click or drag to move
- **Stop**, the VFD clock, and *stopped* or *playing*
- Saving that spectrogram as a PNG needs the license

### Master

This is where the audio is actually recorded to disc or tape. WAV or FLAC, in the order you put them. A file only gets cut when it runs past the target. Change the list, the length, or the fade and the plan redraws. Parts play straight from the sources, fades included. You can hear a part before anything is written to disk.

![Master: Essential Mix Air 32 kHz FLAC in the list, 74 minute (01:14:00) fixed target, fade 10 s, two parts (cut at target and end)](/assets/images/canoe/master.png){: .center-image }

- **ADD FILE** and **CLEAR**. Each row has **CUE**, **UP**, **DOWN**, and a trash icon. **CUE** reads a cue sheet or a plain `H:MM:SS title` list. A time past the end of this file continues on the files after it. Marks are saved next to the file. Trash asks first, and it only takes the row off the list
- Every mark has a play chip (starts there) and its own trash icon, which also asks. The mark under the jog turns green, and the list scrolls to it while you drag unless you scroll the list yourself. Play a mark or drag the jog and follow picks up again. A long title loses its vowels so the row doesn't blow out. "The Future Sound of London" becomes "Th Ftr Snd of Lndn". Ugly, but you can see which one it is
- **Target:** **60**, **74**, **80**, **120**, **180**, **240** minutes. The number next to the chips is how big that part is at the file's own rate. 74 minutes of that Essential Mix was about 783 MB
- **Fixed** cuts on the clock and fades across the join. **Adaptive** (license) runs analysis that moves the cuts to natural transitions in the music. It looks back through a search window for a quiet bit, or a mix point, and cuts there instead. Fade is 1–30 seconds
- **Parts** shows length, size, why it cut (*cut at the target*, *end*, *quiet, 12s early*), and how many marks landed in it. The numbered chips on the Master bar play that part live
- Closing a well on the Process side asks too. Cancel or Escape and nothing happens. None of this deletes the file on disk
- **REMOTE** is a collapsible card on Master. A dot beside the header is green when the link is live. **Link** is **WIFI** (**Host**, **Port** **9750**) or **COM** (**SCAN**, port, **9600** / **115200**). **OPEN** connects, **PING** checks the link, **Deck** picks the profile. Deck keys send IR only and leave the monitor alone. A scrolling **Log** shows outbound lines and blaster replies. During **SYNC REC** the log stamps from zero. **CLEAR** empties it. See [IR control](#ir-control) for the hardware
- **SYNC REC** (license) arms when the link is open and the profile has a REC code. Unarmed, **SELECTED** and the part chips play the monitor only. Armed, the next one sends **REC** right away, plays rate-matched silence for 10 seconds through the monitor, then starts the take with marks. After it fires, Master stays locked until the deck's **END ID** → **STOP** closeout finishes on the link, or **STOP** on the Master bar is clicked three times
- **MARK** (license) drops a mark at the jog
- If you do want the parts as files, the MCP tool `canoe_program_write` writes `name-01.flac` and a `.tracks` list beside the first source

### IR control

Master can drive a tape deck or MD recorder over infrared. The same line protocol runs over **Wi-Fi** or **USB CDC** to a **LOLIN S2 Mini** (WeMos ESP32-S2).

Flash the **`dat-ir-s2`** Arduino sketch that ships with Canoe. Pick the board **LOLIN S2 Mini** in the IDE. For Wi-Fi, put the SSID and password in `wifi_secrets.h` or `wifi_config.h`. The board listens on TCP **9750**. mDNS advertises **`canoe-ir.local`**, and the serial log prints the DHCP address if `.local` does not resolve. Plugging in USB turns Wi-Fi off on the sketch. **COM** on the REMOTE card then talks over the CDC port at **115200** (the rate is ignored on the S2, but the port must open).

Wire a **940 nm IR LED** to the transistor output on **GPIO 16**. The sketch expects **GPIO 16** through **1 kΩ** to an NPN base, **5 V** through **100-150 Ω** to the LED anode, LED cathode to the collector, emitter to ground. Aim the LED at the deck's remote sensor. IRremoteESP8266 on the board handles Sony **SIRC**, **NEC**, and **RC5**.

On Master, **REMOTE** connects with **WIFI** or **COM**. **PING** should come back with **PONG**. The link sends keepalives and tries to reconnect on a dead socket. Manual deck keys fire one burst each. When a part plays with the link open, marks and part boundaries become timed IR from the profile. Profiles can set a wait after **END ID** before **STOP** so the deck can finish writing a track. Up to four Canoe instances can stay connected on Wi-Fi. Bursts queue on the blaster so they do not pile up.

Built-in deck profiles: **DTC-A7**, **MDS-JB930**, **TC-K679ES**. You can drop more JSON profiles in a `devices` folder next to the app.

### Capture

Windows only. WASAPI shared mode, straight to FLAC. Physical capture inputs are listed, and so is a **Loopback** entry for each playback device (browser, player, or any app on that output).

Preview on a loopback source before REC. Spectrum and rolling FFT run live; nothing is written until REC.

![Capture PREVIEW: loopback source, AWAKE, flashing 00:00:00 clock, spectrum and rolling FFT panes (name and paths blurred)](/assets/images/canoe/capture.png){: .center-image }

- **Name** becomes the file stem and the FLAC title. The field turns phosphor while **REC** is writing
- **Device**, and **REFRESH** while nothing is open
- **Folder** starts in `Music\Canoe Capture`. **FOLDER** picks another
- **PREVIEW** opens the device and draws **Spectrum** and **Rolling FFT**. Nothing is written
- **REC** writes the FLAC. The VFD clock stays at `00:00:00` and flashes until the first audible frame, then counts captured audio time. A small band meter sits beside the clock
- **AWAKE** (license) keeps the PC from idle sleep during preview or capture
- Leading silence is skipped. 20 seconds of silence after the sound ends the take, and that trailing silence is cropped. A take with no sound is discarded
- **STOP** ends early and keeps the FLAC when audio was captured

### MCP

The app listens at `http://127.0.0.1:47831/mcp` while it's running. Load files, pick a well, monitor, seek, exclusive, render. On Master: add files, reorder them, set the length, drop marks, play a file or a live part, write the FLACs, open the IR link. Same code as the buttons. If something else already has that port (a second Canoe, usually), this copy just runs without the server.

### License

Free for everyday use. **$25 / year**, PayPal. The license window wants the email you paid with and the key. It checks in once, then the signature is verified on the machine until the year is up. No account.

What the license adds:

- **FM override**, for a file whose 19 kHz pilot is already gone
- **32 kHz and 48 kHz** (44.1 stays free)
- **Exclusive** playback
- **PNG** of a spectrogram
- **Adaptive** cuts in Master
- **SYNC REC** on Master
- **Manual marks** on the jog
- **Awake** during monitor playback or Capture

### Windows

`canoe.exe` is Authenticode-signed.

### macOS

Apple Silicon `.dmg`. Ad-hoc signed, not notarized, so Gatekeeper will complain the first time.

1. Open the image and drag **Canoe** to Applications.
2. Right-click the app and choose **Open**, then confirm.

If it still refuses, **System Settings → Privacy &amp; Security**, and **Open Anyway**.

<div class="cta-row">
  <a class="btn btn--primary" href="https://github.com/stuart11n/s16n-releases/releases/download/canoe-latest/canoe-macos-arm.dmg">Download for macOS ARM</a>
</div>
