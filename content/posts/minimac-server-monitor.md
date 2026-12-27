---
title: A tiny Mac that watches my server
date: 2026-12-26
cssclasses: [small-photos]
tags: [type/project, making/3d-printing, homelab/automation, making/electronics]
description: A 68 mm, 3D printed Macintosh with an ESP32 and a small screen that shows how my home server is doing.
---

## In short

A Macintosh 128K shrunk to 68 mm tall, sitting on my desk. Its screen shows how my home server is doing: processor, memory, disks and whether everything is up.

![The finished MiniMac showing server status](images/minimac/server-mode.jpg)
*Server mode: all guests up.*

## The problem

I wanted to start using my 3D printer. I also wanted a way to check my home server when I'm at home without my computer on: something visual that I understand at a glance.

And it was a good excuse to learn more about ESP32s, ESPHome and Home Assistant.

## What I used

- **ESP32 board:** a tiny computer with Wi-Fi, the brain.
- **OLED screen** (each pixel makes its own light), 128 × 64 dots, with a yellow strip and a blue area.
- **4 jumper wires** for power and I²C (a two-wire "conversation line" between chips).
- **Black PETG** (a tough printing plastic) on a Prusa MINI+.
- **8 magnets (6 × 3 mm) and glue** to hold the two halves of the case. No screws.
- **ESPHome** (firmware written as a settings file, updated over Wi-Fi) and **Home Assistant**.

![All the parts before assembly](images/minimac/parts.jpg)
*Everything before assembly: two case halves, ESP32, screen, magnets and wires.*

## What I did

<img src="../images/minimac/data-path.svg" alt="Data path from the server to the screen" style="width:min(100%,260px)">

*Think of Home Assistant as a messenger: it asks the server how it is and tells the MiniMac.*

<img src="../images/minimac/wiring.svg" alt="Wiring: ESP32 3V3 to VCC, GND to GND, D21 to SDA, D22 to SCL" style="width:min(100%,340px)">

*Four wires: two for power, two for I²C.*

- **First pixels.** The factory firmware was backed up first. Then a test border confirmed that every edge of the screen was visible.
- **Case in code.** The case was modelled as scripts, so a change of one millimetre is one line and a new print.
- **Test small, then print big.** A 22-minute fit test showed that the sides were perfect and the top margin was too big.
- **Many versions.** Screws, pins and clamps were tried on paper and in CAD. The final front holds the screen with four printed snap hooks.
- **Screen modes.** Server status, quotes, code rain, animations and live graphs, picked from a web page or Home Assistant.

![Stickman kick animation on the MiniMac](images/minimac/kick.jpg)
*Animation mode: one stickman lands a kick on the other.*

### What broke

It took a few prints. Each one answered a question: does the screen fit, do the magnets hold, does the case close?

![Printed test pieces that did not make the cut](images/minimac/failed-prints.jpg)
*The prints that didn't make the cut.*

- **A screen that fell out.** It only rested on small pins. The fix: snap hooks that bend, then grip the screen board.

- **A frame that sagged.** The screen frame leaned 58° and printed rough. My attempt to clean it with a torch melted it. The fix was 45°.
- **A snapped hook.** In version 4.4 one hook broke while pushing the screen in, and the single top catch missed the board.
- **The fix in 4.5:** four matching hooks, two up and two down.

![Hooks in version 4.4 and 4.5](images/minimac/OLED-hooks-v4.4-v4.5.png)
*Left: one wide catch on top. Right: four small ones.*

## How it solved it

- Home Assistant reads the server with an account that can only look, not change anything.
- The MiniMac gets those values over Wi-Fi.
- A yellow strip gives the verdict ("all up", "CHECK" or "no data"), so one glance is enough.

## Results

| Before | After |
|---|---|
| Open a dashboard to check the server | Look at the desk |
| Screen frame at 58°: rough and drooping | Frame at 45°: front reprinted and kept |
| v4.4: one broken hook, one that missed | v4.5: screen fits, case assembled and working |

The last prints were estimated at 1 h 05 min (front, 16.5 g) and 2 h 05 min (back, 31 g).

![3D render of the case](images/minimac/render.jpg)
*3D render of the design.*


## Try it

Press ◀ ▶ to change what the screen shows: server, quotes, code rain and a graph. All numbers are made up.

<iframe src="../static/minimac/index.html" title="Browser copy of the MiniMac screen" loading="lazy" style="width:100%;max-width:420px;height:345px;border:0;border-radius:12px;display:block;margin:auto"></iframe>

## Lessons

- Iteration beats the first guess.
- How to use magnets in a 3D print.
- How to program an ESP32 and its display.

## What's next

- Sensors: temperature and air, a microphone for music bars, a presence radar.
