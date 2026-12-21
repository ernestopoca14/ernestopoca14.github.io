---
title: "A failed drive taught me to take backups seriously"
date: 2026-11-04
modified: 2026-12-20
tags: [type/project, homelab/backups, learning/linux]
description: "One dead hard drive stopped my server and showed me my backups sat on the same disk as my data. So I added a cheap off-site copy, then restored a backup to prove it works."
aliases: [posts/my-hard-drive-died, posts/offsite-backup-budget, posts/restored-a-backup]
---

## In short

- **What happened:** on October 12, 2026, the hard drive with my movies failed, and my home server stopped at boot.
- **What it showed me:** the server's backups lived on that same disk. One dead disk could take the data _and_ its backup.
- **What I changed:** a 1 TB USB drive with a monthly copy, kept away from the server, and a real restore test.
- **Result:** a restore of my main container takes about **10 minutes**, and I have checked that it works.

## The problem

My server has two drives. A small SSD holds the operating system. A 1 TB hard drive held movies, photos and the server's nightly backups.

When the hard drive failed, Linux didn't start. I had told it, in one line of `/etc/fstab`, that it needed that disk to boot. The console showed the clue:

```
[DEPEND] Dependency failed for /mnt/data.
You are in emergency mode.
```

I put a `#` in front of that line, restarted, and the server came back. When the new disk arrived the next day, I mounted it with the `nofail` option: if the data disk is missing, the server still starts.

Then I counted what I had lost. The movies were gone; I could download them again. My photos survived only because the originals were still on my phone. The backups couldn't help: they were on the dead disk.

### The catch

That breaks the **3-2-1 rule**: 3 copies of your data, on 2 different kinds of media, 1 somewhere else. My databases and app settings already went off-site every night, encrypted. But my photos (~54 GB) and the full-server backups (~193 GB) had one copy, on one disk.

## What I used

- A plain 1 TB portable hard drive, formatted NTFS so any PC can read it.
- `rsync` in a small script that I run once a month.
- Proxmox's own backup and restore tools.

## What I did

**1. An off-site copy on a budget.** Cloud storage for ~250 GB costs money every month; a USB drive costs once. Once a month I plug it in and run my script. It:

1. Finds the drive by its label and mounts it.
2. Copies photos and backups with `rsync`, **without `--delete`**, so a photo deleted by mistake on the server stays on the drive.
3. Keeps only the newest set of server backups, so 1 TB is enough.
4. Checks its own work: a second dry run must find nothing left to copy.
5. Unmounts the drive, also when something fails.

The first copy, about 84 GB, took 29 minutes. Then the drive leaves the server.

![The server disk holds copy 1; databases go to encrypted cloud storage every night, photos and backups go to a USB drive once a month](images/offsite-backup-budget/copies-offsite.svg)

**2. A restore test.** The backups said `OK` every night, but I had never restored one. I restored my main container, the one that runs almost all my apps, into a test copy. A copy is a full clone of the real server, so I cut it off first: no network, no shared data disk.

![The backup is restored into a test copy, which is cut off from the network, the data disk and the graphics chip](images/restored-a-backup/isolation-restore.svg)

Then I compared **counts** between the real container and the copy (password items, expense rows, automations), never the data itself. Afterwards I deleted the copy.

## How it solved it

The USB drive gives my photos and server backups a copy that doesn't share a disk with the originals. The restore test turns "the backup said OK" into "I got my apps back from it".

## Results

| What I checked             | Result                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| Restore time               | **6.5 min** to restore, every app up within 3 more                                         |
| Counts                     | Matched, except one expense and one automation added after the backup ran                  |
| Apps that didn't start     | Only the ones needing what I had cut off: the data disk, the graphics chip or the internet |
| Disk space during the test | **53 % → 83 %** of my storage                                                              |

**Verdict:** the backup works. Getting my main container back takes about 10 minutes.

## Lessons

- A backup on the same disk as the data is not a backup.
- No `--delete` on a backup copy. Sync is not backup.
- Test the restore, not only the backup job. And cut the copy off first: a clone of your server is still your server.
- A restore needs free disk space.

## ⏭️ What's next

- Refresh the USB copy every month, and run one restore test each quarter.
