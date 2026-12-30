---
title: "What’s taking up all the space on my KNULLI handheld?"
date: "2026-12-30"
layout: post
image:
  path: /assets/images/project_images/memromry-banner.png
  width: 1200
  height: 628
  alt: "ROM, a smiling pink pixel-art brain in mint green boots, beside the words memROMry: More room for ROMs."
standfirst: "How to find your biggest games, check for empty files and work out where all the space on your memory card went."
categories: notebook
excerpt: "A few useful commands for KNULLI, a collection of remarkably small games and the little app I made afterwards."
---

The memory card in my retro handheld was 85% full and I couldn’t have told you why. I had a fairly strong suspicion it was the games.

With a bit of help from ChatGPT I went poking about on my Anbernic RG35XX H. If you’ve got a handheld running [KNULLI](https://knulli.org/), here’s how to have a nose through yours. None of these checks change or delete anything.

## Getting in

Connect your computer and handheld to the same network. On the handheld, press Start and look under **System Settings → Services** for SSH. Enable it if it’s switched off. You’ll find the handheld’s IP address in **Network Settings** and the root password under **System Settings → Security**.

Open Terminal or PowerShell on your computer and type this, replacing the IP address with yours.

```sh
ssh root@192.168.1.42
```

Enter the password when prompted. You won’t see anything as you type it. [KNULLI’s SSH guide](https://knulli.org/configure/ssh/) has more detail if you get stuck.

## How much room have I got left?

```sh
df -h /userdata
```

Look at the row under the headings. `Size` is the capacity of the filesystem holding your user data, `Used` is how much you’ve filled and `Avail` is what you’ve got left. If you’ve got two cards, you can leave off `/userdata` to see all the mounted filesystems.

## Which console is taking up the most space?

```sh
du -sh /userdata/roms/* | sort -hr
```

This gives you a total for each folder, biggest first. The `h` makes the sizes readable and tells `sort` that 2 GB is rather more than 500 MB.

These totals include everything in each folder. I was quite interested to see how much space I’d given over to pictures and videos of games I could be playing.

To look inside a folder, use its name from the list. Here’s my PlayStation one.

```sh
du -sh /userdata/roms/psx/* | sort -hr
```

## What are the 20 biggest files in my ROMs folder?

```sh
find /userdata/roms -type f -exec du -h {} + | sort -hr | head -20
```

This goes through all the folders under `roms` and only lists individual files. Change `20` to however many you’d like to see.

There’s a slight snag if you’re using this to work out which games are taking up the most space. One of my PlayStation discs had 26 tracks. Each track can end up in a separate BIN file, so a fairly large game might never make the top 20.

## How much could I save by compressing them?

The BIN files contain the game data and audio. A little CUE file tells the emulator where each track starts. A CHD packs the whole disc into one file. The compression is lossless and a compatible emulator can play it directly.

To add up the uncompressed BIN files in my PlayStation folder I used this.

```sh
du -ch /userdata/roms/psx/*.bin | tail -1
```

I had 7.43 GB across 17 discs. Going from BIN to CHD does save loads of space, and you don’t need the BIN and CUE files afterwards. It varies from game to game, so try converting one disc and compare the CHD with the total for **all** its tracks. Check it plays before you delete anything.

That command only counts files ending in lowercase `.bin` directly inside `psx`. If you keep each disc in its own folder, change the path to point inside it.

## And the smallest?

I’d also been having trouble getting some of my games to work. [KNULLI’s scraper](https://knulli.org/play/scraping/) downloads box art, screenshots and little videos of each game being played. I had the lot. I could sit and watch somebody else play a game, but as soon as I tried to play it myself I’d end up back at the menu.

I’d assumed there was something wrong with the emulator. Then I ran this.

```sh
find /userdata/roms -type f -size 0
```

It turns out some of my games were taking up considerably less space than I’d expected. Zero bytes.

The scraper had found everything it needed from the file names. I had the box, the screenshots and a video. The only thing missing was the game.

If you get a list back, check it against the games you’re having trouble with. An empty file might be a perfectly legitimate placeholder. An empty copy of a game is going to be a fairly short game. I’d check the original before copying it over again.

When you’re finished, type `exit` to close the SSH connection.

## Which games can I live without?

Having got ChatGPT to help me work out how big all my games were, I gave it the list and asked it to look up the large ones with poor reviews.

It wondered whether I really needed two NFL games. Fair enough. It wasn’t keen on one of my Bond games either. I agreed, and may have mentioned the “clunky shooting and awful aiming”.

I’d now used my computer to find out what was on my handheld and asked it what I should keep. It did occur to me that some of this could probably be done on the handheld.

## A little something for the Tools folder

There’s a Tools folder in KNULLI. I wondered how quickly I could put together something to go in there that would do these checks for me.

I built it with Claude Code and called it [memROMry](/projects/memromry). It shows you how much space you’re using for games, artwork, videos, saves and themes. You can look through the largest files or run a health check. Given my recent success copying games, I was quite keen on that last one.

<figure>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem">
<img src="/assets/images/project_images/memromry-first-overview.png" width="640" height="480" style="width: 100%; height: auto" alt="The first version of memROMry. A storage bar and a list of options in mint green on a near-black background.">
<img src="/assets/images/project_images/memromry-first-systems.png" width="640" height="480" style="width: 100%; height: auto" alt="Systems sorted by size. The 39 PlayStation games take up 16.2 GB and the 143 Game Boy Advance games take up 2 GB.">
</div>
<figcaption>My test card. 143 Game Boy Advance games take up less space than six Sega CD games.</figcaption>
</figure>

When I tried it on my own handheld it told me my entire Wii collection took up 8.8 MB.

Which, as it turns out, is the size of the little files that launch the games. The games themselves were taking up 6 GB elsewhere on the card, neatly filed away under “Other data”. So now memROMry reads each launcher to find the game it starts.

And if you’re wondering what on earth Wii games are doing on a little Anbernic, have a look at [H700 Ports](https://github.com/kirklandsig/h700-ports). They’ve got native ports of games from the Wii, GameCube, 3DS and even the Xbox running on these things. It’s brilliant.

It worked. I just thought it was a bit boring.

Then it occurred to me that I spend quite a lot of time in games going through an inventory, trying to make room for something else. So I gave memROMry an inventory screen and a little pink brain called ROM to help you decide what to keep.

<figure>
<video id="memromry-demo" src="/assets/images/project_images/memromry-demo.mp4" poster="/assets/images/project_images/memromry-demo-poster.webp" width="1280" height="960" muted loop playsinline controls preload="metadata" aria-label="Silent screen recording of memROMry. The card is 97% full and ROM, a small pink brain, is panicking. His suggestions are opened, then a list of forgotten games, then one game with the reasons it was suggested, and last the precious memories, which he hugs."></video>
<figcaption>All the games in this demo are fictional. My own collection is considerably less imaginative.</figcaption>
</figure>
<script>
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.getElementById('memromry-demo').play().catch(function () {});
</script>

That conversation with ChatGPT gave me the idea for ROM’s suggestions. I did think he ought to give you a better reason than “clunky shooting and awful aiming”. That could just as easily be me.

[Meet ROM and download memROMry →](/projects/memromry)
