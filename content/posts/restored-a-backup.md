---
title: "I restored a backup to prove it works"
date: 2026-11-04
status: draft
tags: [type/project, homelab/backups]
description: How I restored my main server container from last night's backup, cut off from the network so the copy couldn't touch anything real, and what matched.
---

## In short

I restored the most important part of my home server from its nightly backup, into a copy that was **cut off** from everything real.

It worked. My data matched up to the minute of the backup, and getting that container back takes about **10 minutes**.

TODO(me): photo: cover, the server in its real spot on the shelf, landscape, desk lamp from the left

## The problem

> A backup only counts once you've restored from it.

Every night, Proxmox (the system that runs my home server) backs up every virtual machine and container on it. The one I care most about is a single container that runs almost all my apps, including my password manager.

The backups had said `OK` every night. I had never restored one.

That `OK` means the backup job finished. It doesn't tell me that:

- the file can be turned back into a working container,
- the apps inside will start,
- my data is in there, and recent enough to be useful.

After [my hard drive died](my-hard-drive-died), I didn't want to find out on a bad day that `OK` meant nothing.

TODO(me): what worried me most before I tried it (the password manager? not knowing how long it takes?)

### The catch

A restored copy is a full clone. It has the same apps, the same settings and the same saved logins. Start it normally and it acts like a second copy of my server:

- it would read my email,
- it would send messages as if it were the real server,
- it would write to the same data disk as the original.

A test that can damage the real thing is worse than no test. So the copy had to start **cut off**.

## What I used

- **Proxmox VE**, the free virtualization system my server already runs.
- **Its built-in backup job**, which saves each container as one compressed file every night.
- **Its restore command**, which builds a new container from that file.
- **Free disk space** on the server for a second copy of the container.
- **A short checklist** of things to count on both the real container and the copy.

Nothing new to install, and nothing to buy.

## What I did

I restored last night's backup into a **new** container, next to the real one. The real one kept running the whole time.

Before its first start, I changed three things on the copy:

<svg viewBox="0 0 340 318" role="img" aria-label="The backup is restored into a test copy. The copy is cut off from the network, the shared data disk and the graphics chip." style="display:block;width:100%;max-width:420px;height:auto;margin:1rem auto;font-family:var(--bodyFont)">
<g fill="none" stroke="var(--darkgray)" stroke-width="1.5">
<rect x="10" y="10" width="140" height="52" rx="8"/>
<rect x="190" y="10" width="140" height="52" rx="8" stroke="var(--secondary)" stroke-width="2.5"/>
<path d="M150 36H182"/>
<path d="M175 30l9 6-9 6"/>
<g stroke-dasharray="5 4">
<path d="M260 62V92H28V280H112"/>
<path d="M28 136H112"/>
<path d="M28 208H112"/>
</g>
<rect x="112" y="110" width="218" height="52" rx="8" stroke-dasharray="3 3"/>
<rect x="112" y="182" width="218" height="52" rx="8" stroke-dasharray="3 3"/>
<rect x="112" y="254" width="218" height="52" rx="8" stroke-dasharray="3 3"/>
<path d="M64 130l12 12M76 130l-12 12M64 202l12 12M76 202l-12 12M64 274l12 12M76 274l-12 12" stroke-width="3"/>
</g>
<g fill="var(--dark)" text-anchor="middle" font-size="16" font-weight="600">
<text x="80" y="33">Backup</text>
<text x="260" y="33">Test copy</text>
<text x="221" y="133">Network</text>
<text x="221" y="205">Data disk</text>
<text x="221" y="277">Graphics chip</text>
</g>
<g fill="var(--darkgray)" text-anchor="middle" font-size="14">
<text x="80" y="52">last night</text>
<text x="260" y="52">new container</text>
<text x="221" y="152">cable unplugged</text>
<text x="221" y="224">removed</text>
<text x="221" y="296">removed</text>
</g>
</svg>

| Change on the copy                                  | Why                                                         |
| --------------------------------------------------- | ----------------------------------------------------------- |
| **Network link down** (a virtual "cable unplugged") | Nothing gets in or out                                      |
| **Data disk removed**                               | It can't write to my real files                             |
| **Graphics chip removed**                           | It doesn't share the video hardware with the real container |

I also told it **not to start at boot**, and gave it its own name and a new hardware address, so I couldn't confuse it with the original.

Then I started it and compared **counts** between the real container and the copy: apps running, password items, expense records and automations. Only how many, never what's in them.

When I was done, I deleted the copy.

## How it solved it

Each step answers one doubt:

| Doubt                                | What answered it                                                     |
| ------------------------------------ | -------------------------------------------------------------------- |
| Can the file be unpacked at all?     | The restore built a new container from it                            |
| Will the apps start?                 | I started the copy and counted them                                  |
| Is my data in there?                 | The same counts on both sides                                        |
| Is it recent enough?                 | The only gaps were things added after the backup ran                 |
| Can the test hurt the real server?   | Network, data disk and graphics chip were cut before the first start |
| How long would a real recovery take? | I timed it                                                           |

## Results

| Step                                       | Result                                               |
| ------------------------------------------ | ---------------------------------------------------- |
| Restore the backup                         | **6.5 minutes** (a 19 GB file that unpacks to 39 GB) |
| Apps running after that                    | within **3 more minutes**                            |
| Total to get the container back            | about **10 minutes**                                 |
| Server storage used while the copy existed | **53 % → 83 %**                                      |

Real container against the copy:

| What I counted               | Copy vs. real                          |
| ---------------------------- | -------------------------------------- |
| Containers running           | 27 of 28                               |
| Containers reporting healthy | 22 of 25                               |
| Password items               | Same                                   |
| Expense records              | 1 fewer: it arrived after the backup   |
| Automations                  | 1 fewer: I added it later that morning |

The apps that failed in the copy failed for the right reason. Each one needed something I had taken away:

- the media server needs the **graphics chip**,
- the photo app needs the **data disk**,
- the VPN app needs the **internet**.

**Verdict:** the backup works.

TODO(me): how it felt to see the counts match, in one or two sentences

TODO(me): photo: at the next restore test, a screenshot of the guest list with the real container and the test copy side by side (crop out names and addresses)

## Try it

Choose what to cut off before starting the copy, and see what it could reach and what stops working.

<a href="/static/restored-a-backup/index.html" data-router-ignore><strong>Open the restore test bench</strong></a>

## Lessons

- **Test the restore, not only the backup job.** `OK` is a claim; a running copy is proof.
- **Cut the copy off first.** A clone of your server is still your server.
- **Expect some red.** A cut-off copy should have failures. What matters is that I can explain each one.
- **Know what the test didn't cover.** This proved the container. The data disk was left out on purpose, so photos and files need [their own copy](offsite-backup-budget) and their own check.
- **A restore needs free space.** Check it before you start, because the copy is as big as the original.
- **Counting is enough.** I could trust the restore without opening any private data.

## ⏭️ What's next

- Repeat the test every few months, and after big changes to the server.
- Test that the files kept outside the containers can be restored too.
- TODO(me): automate the test or keep doing it by hand? (I have an automated version planned, not built.)
