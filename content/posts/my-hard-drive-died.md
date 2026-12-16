---
title: "Why one failed drive stopped my server"
date: 2026-11-04
modified: 2026-12-16
tags: [type/project, homelab/backups, computing/linux]
description: "My server had two drives. When the one holding the movies failed, Linux stopped at boot. Here’s what I could recover and what I changed."
---

## In short

The drive with Linux on it was fine. The drive with my movies had failed. On October 12, 2026, I needed the local console to get my home server running again because I’d told Linux it needed both drives to start.

I lost the movies. The photos survived because I still had them on my phone.

## The problem

I’d split the server across two disks. A small solid-state drive (SSD) held the operating system. A one-terabyte hard disk drive (HDD) gave me room for movies, photos and backups. The big one held the videos I watched. What did it have to do with starting Linux?

The HDD stored files on spinning platters. The SSD held them on memory chips. The two drives were physically separate. I’d tied them together with one line of configuration.

Then the big one failed. This is what the console looked like.

<pre class="terminal" aria-label="Recreated Linux console in emergency mode">[  <span class="t-ok">OK</span>  ] Started Proxmox VE firewall.
[ <span class="t-err">TIME</span> ] Timed out waiting for device /dev/disk/by-uuid/xxxxxxxx-xxxx.
[<span class="t-warn">DEPEND</span>] Dependency failed for /mnt/data.
[<span class="t-warn">DEPEND</span>] Dependency failed for Local File Systems.
[  <span class="t-ok">OK</span>  ] Reached target Rescue Mode.

You are in emergency mode. After logging in, type "journalctl -xb" to view system logs, "systemctl reboot" to reboot, "systemctl default" or "exit" to boot into default mode.
Give root password for maintenance
(or press Control-D to continue): <span class="t-cursor"> </span></pre>

_Recreated and shortened from the console. The clue is the line that mentions `/mnt/data`._

That’s the folder where Linux was supposed to make the files on the hard drive available. Attaching a filesystem to a folder like that is called mounting it. The disk never showed up, the mount failed, and the machine dropped into emergency mode.

I had another problem waiting for me. The same disk that held my photos also held the server’s backups. I couldn’t use anything on that disk to get myself out of this.

## What I used

- The local console, so I could work while the usual web interface was unavailable.
- Proxmox, the software I use to run several systems on one physical machine.
- One configuration file, `/etc/fstab`, which lists the filesystems Linux should mount and the options for each.
- A replacement one-terabyte SSD, which went in the next day.

## What I did

At the console I opened `/etc/fstab` and found the entry for `/mnt/data`. I put a `#` at the start of that line so Linux would skip it on the next boot. I left the entry for the operating system alone.

I restarted the machine. This time I could get into Proxmox. My password manager was running, so I saved an encrypted export while I had access. The photo app and the media server were still down.

Before letting another backup run, I disabled the old backup destination in Proxmox. That step is easy to overlook. The folder where I’d mounted the drive could still exist on the small system disk. A job writing to that folder could fill the very disk I’d just booted from.

On October 13 I installed the replacement, mounted it at the same location and added one option to its entry in the file, `nofail`.

## How it solved it

The first edit left the broken drive out of the boot process entirely. I wanted the replacement to mount every time it was available, without turning its absence into another trip to the console.

On my system, `nofail` tells the startup manager it can continue while it tries to mount that disk. That works here because the operating system has its own drive. I still want a backup job to stop if its destination is missing.

The distinction matters when I check the server. Can I log in? Is the data disk mounted? Can I open a photo? Each question tests something different.

## Results

Here’s what I found when I worked through the things I cared about.

| What I checked    | What survived                                             |
| ----------------- | --------------------------------------------------------- |
| Movies and series | I lost the files. I could download them again.            |
| Photos            | The originals were still on my phone.                     |
| Server setup      | I had saved the configuration files and workflows in Git. |
| Passwords         | The service came back and I made an encrypted export.     |

The phone did more for my photos that day than the backup folder did. If I’d already cleared the camera roll, the result could have been very different.

## Try it

Imagine the data disk is missing again. If I make that mount optional, which comes back first, the server login or the movies?

<iframe class="boot-lab" title="Will the server boot? Interactive experiment" sandbox="allow-scripts" loading="lazy"></iframe>

Keep the disk missing and change only the mount rule. Then bring the disk back. The diagram assumes the system drive works and the media files live only on the data drive.

## Lessons

- I can keep the server usable during a disk failure by deciding which services actually depend on that disk.
- When I check a backup, I want to know which physical device holds it. Two different folders can disappear together.
- A monitor running on my server can go silent along with it. I added an outside check that notices when the server stops checking in.

## What's next

I set up encrypted copies of my databases and app settings away from home. That left one question. If I had to put an app back together from last night’s copy, would it run?

I [restored a backup into an isolated copy](restored-a-backup) to find out.
