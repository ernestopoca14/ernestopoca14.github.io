---
title: "My bedroom on Home Assistant: lights, humidifier and phone widgets"
date: 2026-11-17
modified: 2026-12-20
tags: [type/project, homelab/automation]
description: "How I moved my cheap Wi-Fi bulbs and humidifier off the cloud app, set the room to follow the evening, and fixed what broke along the way."
aliases: [posts/troubleshooting-home-assistant]
---

## In short

- **What:** 2 ceiling bulbs, a bedside lamp and a humidifier, all cheap Wi-Fi devices, controlled from Home Assistant instead of the vendor's cloud app.
- **Result:** the lights answer in about **0.3 s**, keep working without internet, and follow the time of day.
- **Control:** a dashboard and buttons in my phone's Control Center.
- **Biggest lesson:** run everything locally first, and give every device a button I can reach without opening an app.

## What's in the room

| Device                        | What it does                                    | How Home Assistant talks to it       |
| ----------------------------- | ----------------------------------------------- | ------------------------------------ |
| 2 ceiling bulbs (Left, Right) | Colour + warm/cool white                        | Tuya Local (on my network, no cloud) |
| Bedside lamp                  | Colour + warm/cool white                        | Tuya Local                           |
| Humidifier / aroma diffuser   | Mist low/high, timers, LED, "tank empty" sensor | LocalTuya                            |

All four are rebranded Tuya devices. Out of the box they only work through the vendor's app and its cloud.

## How it's set up

**Off the cloud.** My first try, LocalTuya, got the colours wrong and dropped bulbs when their address changed. I moved the bulbs to **Tuya Local**, which ships ready-made profiles, and added each one by hand with no cloud login. The new lights took the old names, so nothing built on top needed edits. I tested it end to end: **53 checks, 0 failures**.

**One button per colour.** 14 small scripts (Warm, White and a few colours, for the ceiling and the lamp). Each resends the current brightness, so only the colour changes. Warm = **2700 K**, picked by eye.

**The humidifier.** 1 h / 3 h / 6 h buttons, Low / High mist, LED on/off.

![A round wood-look aroma diffuser letting out a thin line of mist, next to a bedside lamp with a glass base, glowing warm](images/bedroom-home-assistant/diffuser.jpg)
_The diffuser on my bedside table, running next to the lamp in Warm._

**On my phone.** One dashboard, plus On/Off "decision" scripts in Control Center: if any light in the set is on, turn them all off; otherwise turn them all on.

![The Bedroom dashboard on a phone: Ceiling Lights and Night Light sliders, Left and Right toggles, and the Smart Diffuser with a water alert](images/bedroom-home-assistant/dashboard-phone.png)

![iPhone Control Center with two columns of buttons: Warm, White, Blue and On/Off for the ceiling and for the lamp, then Aroma and 1, 3 and 6 hour diffuser timers](images/bedroom-home-assistant/control-center.jpg)
_Control Center: ceiling on the left, lamp on the right, and the diffuser at the bottom._

## The automations

| Automation            | What it does                                                                                                                     |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Evening warm and dim  | Lights that are on go warm at 18:00, 60 % at 20:00, 40 % at 21:00, 20 % from 22:00 to 06:00. It never turns a light on by itself |
| Warm on wall switch   | Ceiling turned on at the wall → warm                                                                                             |
| Power outage recovery | All lights came on together while I'm away → a power cut → turn them off and tell me                                             |
| Diffuser water check  | 20:30: a phone alert if the tank is empty or the diffuser is offline                                                             |
| Diffuser at night     | 21:00–22:00 with the LED off; an alert instead if it can't start                                                                 |
| Water ran out         | Tank empty for 30 s while running → turn it off and tell me                                                                      |

## What went wrong, and the fix

| Problem                                              | Cause                                                                                                                                               | Fix                                                                                                                 |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Ceiling lights blinked on and off at the wall switch | Two automations fighting: "warm on wall switch" turned them on, "power outage recovery" thought I was away (old phone location) and turned them off | Recovery now acts only if the ceiling **and** the lamp came on within 40 s. The wall switch never turns on the lamp |
| Diffuser "Unavailable" for a week                    | Pairing it again in the app gave it a **new local key**; Home Assistant had the old one. I first chased the wrong device in the router's list       | Read the new key once, put it in the integration. Same names, so buttons and alerts came back                       |
| Phone alerts silently stopped                        | My phone re-registered in the companion app, and its alert service got a new name. Three automations still used the old one                         | Pointed them at the new name, sent a test alert                                                                     |
| The 21:00 diffuser run did nothing                   | The diffuser was unplugged, and the automation failed without telling me                                                                            | The 20:30 check, and an alert at 21:00 if it's offline                                                              |

## What I learned

- **Run the devices locally first.** Most "flaky smart light" problems were addresses and keys, not hardware.
- **Keep the old names** when you swap an integration.
- **Buttons beat apps.** Control Center is what I actually use.
- **An automation that turns things off should check one more fact** before it acts.
- **New pairing means a new key**, and a re-registered phone means a new alert name. Check the repairs list in Home Assistant now and then.

## ⏭️ What's next

- A room presence sensor (mmWave), because phone GPS is a guess.
- A bedside box with two knobs, built with ESPHome.
