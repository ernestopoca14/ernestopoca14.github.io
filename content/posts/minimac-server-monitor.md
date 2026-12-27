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

<iframe srcdoc="&#60;&#33;doctype html&#62;&#10;&#60;html lang&#61;&#34;en&#34;&#62;&#60;meta charset&#61;&#34;utf&#45;8&#34;&#62;&#60;meta name&#61;&#34;viewport&#34; content&#61;&#34;width&#61;device&#45;width&#44;initial&#45;scale&#61;1&#34;&#62;&#60;title&#62;Try the MiniMac screen&#60;&#47;title&#62;&#10;&#60;style&#62;&#10;body&#123;margin&#58;0&#59;background&#58;&#35;0b2b2e&#59;color&#58;&#35;e6f2f0&#59;font&#58;15px system&#45;ui&#44;sans&#45;serif&#59;text&#45;align&#58;center&#59;padding&#58;12px&#125;&#10;&#46;mac&#123;max&#45;width&#58;320px&#59;margin&#58;auto&#59;background&#58;&#35;1b1d1f&#59;border&#45;radius&#58;14px&#59;padding&#58;18px 18px 34px&#125;&#10;canvas&#123;display&#58;block&#59;width&#58;100&#37;&#59;background&#58;&#35;05080a&#59;border&#45;radius&#58;8px&#59;image&#45;rendering&#58;pixelated&#125;&#10;&#46;row&#123;display&#58;flex&#59;align&#45;items&#58;center&#59;justify&#45;content&#58;center&#59;gap&#58;12px&#59;margin&#58;12px auto&#125;&#10;button&#123;font&#58;inherit&#59;font&#45;size&#58;20px&#59;min&#58;0&#59;width&#58;56px&#59;height&#58;44px&#59;border&#45;radius&#58;8px&#59;border&#58;1px solid &#35;3ed1c0&#59;background&#58;&#35;0f363a&#59;color&#58;inherit&#59;cursor&#58;pointer&#125;&#10;output&#123;min&#45;width&#58;110px&#59;font&#45;weight&#58;600&#125;small&#123;color&#58;&#35;9bbdb8&#125;&#10;&#60;&#47;style&#62;&#10;&#60;div class&#61;&#34;mac&#34;&#62;&#60;canvas width&#61;&#34;128&#34; height&#61;&#34;64&#34; role&#61;&#34;img&#34; aria&#45;label&#61;&#34;MiniMac screen&#34;&#62;&#60;&#47;canvas&#62;&#60;&#47;div&#62;&#10;&#60;div class&#61;&#34;row&#34;&#62;&#60;button id&#61;&#34;prev&#34; aria&#45;label&#61;&#34;Previous mode&#34;&#62;&#9664;&#60;&#47;button&#62;&#60;output aria&#45;live&#61;&#34;polite&#34;&#62;&#60;&#47;output&#62;&#60;button id&#61;&#34;next&#34; aria&#45;label&#61;&#34;Next mode&#34;&#62;&#9654;&#60;&#47;button&#62;&#60;&#47;div&#62;&#10;&#60;small&#62;A browser copy of the idea&#44; with made&#45;up numbers&#46;&#60;&#47;small&#62;&#10;&#60;script&#62;&#10;const c &#61; document&#46;querySelector&#40;&#34;canvas&#34;&#41;&#44; g &#61; c&#46;getContext&#40;&#34;2d&#34;&#44; &#123; willReadFrequently&#58; true &#125;&#41;&#10;const still &#61; matchMedia&#40;&#34;&#40;prefers&#45;reduced&#45;motion&#58; reduce&#41;&#34;&#41;&#46;matches&#10;const quotes &#61; &#91;&#91;&#34;Measure twice&#44;&#34;&#44; &#34;print once&#46;&#34;&#93;&#44; &#91;&#34;Small test first&#44;&#34;&#44; &#34;big print after&#46;&#34;&#93;&#44; &#91;&#34;Still up&#46;&#34;&#44; &#34;Still humming&#46;&#34;&#93;&#93;&#10;const drops &#61; Array&#46;from&#40;&#123; length&#58; 21 &#125;&#44; &#40;&#41; &#61;&#62; Math&#46;random&#40;&#41; &#42; 64&#41;&#10;const text &#61; &#40;s&#44; x&#44; y&#44; align &#61; &#34;left&#34;&#41; &#61;&#62; &#123; g&#46;textAlign &#61; align&#59; g&#46;fillText&#40;s&#44; x&#44; y&#41; &#125;&#10;const modes &#61; &#123;&#10;  Server&#40;t&#41; &#123;&#10;    const cpu &#61; Math&#46;round&#40;9 &#43; 6 &#42; Math&#46;sin&#40;t &#47; 7&#41;&#41;&#10;    text&#40;&#34;CPU &#34; &#43; cpu &#43; &#34;&#37;&#34;&#44; 2&#44; 9&#41;&#59; text&#40;&#34;RAM 61&#37;&#34;&#44; 126&#44; 9&#44; &#34;right&#34;&#41;&#59; text&#40;&#34;Up 12d  Guests 5&#47;5&#34;&#44; 2&#44; 20&#41;&#10;    &#59;&#91;&#91;&#34;BOOT&#34;&#44; 42&#93;&#44; &#91;&#34;DATA&#34;&#44; 73&#93;&#93;&#46;forEach&#40;&#40;&#91;n&#44; v&#93;&#44; i&#41; &#61;&#62; &#123; const y &#61; 25 &#43; i &#42; 11&#59; text&#40;n&#44; 2&#44; y &#43; 7&#41;&#59; g&#46;strokeRect&#40;30&#46;5&#44; y &#43; &#46;5&#44; 70&#44; 7&#41;&#59; g&#46;fillRect&#40;32&#44; y &#43; 2&#44; v &#42; &#46;67&#44; 4&#41;&#59; text&#40;v &#43; &#34;&#37;&#34;&#44; 126&#44; y &#43; 7&#44; &#34;right&#34;&#41; &#125;&#41;&#10;    text&#40;&#34;SERVER&#34;&#44; 2&#44; 60&#41;&#59; text&#40;&#34;all up&#34;&#44; 126&#44; 60&#44; &#34;right&#34;&#41;&#10;  &#125;&#44;&#10;  Quotes&#40;t&#41; &#123;&#10;    quotes&#91;Math&#46;floor&#40;t &#47; 40&#41; &#37; quotes&#46;length&#93;&#46;forEach&#40;&#40;l&#44; i&#41; &#61;&#62; text&#40;l&#44; 64&#44; 22 &#43; i &#42; 13&#44; &#34;center&#34;&#41;&#41;&#10;    text&#40;&#34;quote&#34;&#44; 64&#44; 60&#44; &#34;center&#34;&#41;&#10;  &#125;&#44;&#10;  &#34;Code rain&#34;&#40;&#41; &#123;&#10;    drops&#46;forEach&#40;&#40;y&#44; i&#41; &#61;&#62; &#123; for &#40;let k &#61; 0&#59; k &#60; 4&#59; k&#43;&#43;&#41; text&#40;Math&#46;random&#40;&#41; &#60; &#46;5 &#63; &#34;1&#34; &#58; &#34;0&#34;&#44; i &#42; 6 &#43; 1&#44; y &#45; k &#42; 9&#41;&#59; if &#40;&#33;still&#41; drops&#91;i&#93; &#61; y &#62; 90 &#63; 0 &#58; y &#43; 2 &#43; &#40;i &#37; 3&#41; &#125;&#41;&#10;  &#125;&#44;&#10;  Graph&#40;t&#41; &#123;&#10;    text&#40;&#34;Temperature &#40;made up&#41;&#34;&#44; 2&#44; 9&#41;&#10;    g&#46;beginPath&#40;&#41;&#59; for &#40;let x &#61; 0&#59; x &#60; 128&#59; x &#43;&#61; 4&#41; g&#46;lineTo&#40;x&#44; 30 &#43; 9 &#42; Math&#46;sin&#40;&#40;x &#43; t &#42; 3&#41; &#47; 17&#41; &#43; 3 &#42; Math&#46;sin&#40;&#40;x &#43; t &#42; 3&#41; &#47; 5&#41;&#41;&#59; g&#46;stroke&#40;&#41;&#10;    text&#40;&#34;10 min&#34;&#44; 2&#44; 60&#41;&#59; text&#40;&#34;48 C&#34;&#44; 126&#44; 60&#44; &#34;right&#34;&#41;&#10;  &#125;&#44;&#10;&#125;&#10;const names &#61; Object&#46;keys&#40;modes&#41;&#10;let at &#61; Math&#46;max&#40;0&#44; names&#46;indexOf&#40;decodeURIComponent&#40;location&#46;hash&#46;slice&#40;1&#41;&#41;&#41;&#41;&#44; t &#61; 0&#10;function draw&#40;&#41; &#123;&#10;  g&#46;clearRect&#40;0&#44; 0&#44; 128&#44; 64&#41;&#59; g&#46;fillStyle &#61; g&#46;strokeStyle &#61; &#34;&#35;fff&#34;&#59; g&#46;font &#61; &#34;9px monospace&#34;&#10;  modes&#91;names&#91;at&#93;&#93;&#40;t&#41;&#10;  &#47;&#47; hard on&#47;off pixels&#44; yellow bottom strip like the real two&#45;colour screen&#10;  const img &#61; g&#46;getImageData&#40;0&#44; 0&#44; 128&#44; 64&#41;&#44; d &#61; img&#46;data&#10;  for &#40;let i &#61; 0&#59; i &#60; d&#46;length&#59; i &#43;&#61; 4&#41; &#123;&#10;    const on &#61; d&#91;i &#43; 3&#93; &#62; 90&#44; low &#61; i &#47; 4 &#62;&#61; 128 &#42; 48&#10;    d&#46;set&#40;on &#63; &#40;low &#63; &#91;255&#44; 228&#44; 74&#44; 255&#93; &#58; &#91;127&#44; 233&#44; 255&#44; 255&#93;&#41; &#58; &#91;5&#44; 8&#44; 10&#44; 255&#93;&#44; i&#41;&#10;  &#125;&#10;  g&#46;putImageData&#40;img&#44; 0&#44; 0&#41;&#10;  document&#46;querySelector&#40;&#34;output&#34;&#41;&#46;textContent &#61; names&#91;at&#93;&#10;&#125;&#10;const step &#61; &#40;n&#41; &#61;&#62; &#123; at &#61; &#40;at &#43; n &#43; names&#46;length&#41; &#37; names&#46;length&#59; draw&#40;&#41; &#125;&#10;prev&#46;onclick &#61; &#40;&#41; &#61;&#62; step&#40;&#45;1&#41;&#59; next&#46;onclick &#61; &#40;&#41; &#61;&#62; step&#40;1&#41;&#10;addEventListener&#40;&#34;keydown&#34;&#44; &#40;e&#41; &#61;&#62; e&#46;key &#61;&#61;&#61; &#34;ArrowLeft&#34; &#63; step&#40;&#45;1&#41; &#58; e&#46;key &#61;&#61;&#61; &#34;ArrowRight&#34; &#38;&#38; step&#40;1&#41;&#41;&#10;draw&#40;&#41;&#59; if &#40;&#33;still&#41; setInterval&#40;&#40;&#41; &#61;&#62; &#123; t&#43;&#43;&#59; draw&#40;&#41; &#125;&#44; 120&#41;&#10;&#60;&#47;script&#62;&#10;" title="Browser copy of the MiniMac screen" loading="lazy" style="width:100%;max-width:420px;height:345px;border:0;border-radius:12px;display:block;margin:auto"></iframe>

## Lessons

- Iteration beats the first guess.
- How to use magnets in a 3D print.
- How to program an ESP32 and its display.

## What's next

- Sensors: temperature and air, a microphone for music bars, a presence radar.
