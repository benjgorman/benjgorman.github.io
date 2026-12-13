---
layout: project
redirect_from:
  - /projects/scottish-chatbot
date: 2025-03-04
title: "Chatbots with Character"
image: "/assets/images/project_images/chatbots-with-character.jpg"
card_image: "/assets/images/thumbs/chatbots-with-character.webp"
thumb_alt: "Two chat apps side by side: Angus, a cartoon Scotsman in a kilt, beside his chat window, and the Santa Chatline showing a painting of Santa."
excerpt: "Exploring creativity through the fundamentals of software development."
home_excerpt: "Playful conversational experiences built to inspire creativity in software engineering."
category: "Personal Projects"
description: "Playful conversational experiences built to inspire creativity in software engineering."
technologies: "React, Express"
intro: false
---

I spend a lot of time encouraging my software engineering students to be more creative, and I realised I could probably do more to show them what I meant.

Chatbots seemed like a fun place to start, particularly as so many students immediately gravitated towards using large language models. I wanted to show how much you could achieve with the fundamentals and a bit of imagination.

So, meet Angus and Santa. Both use semantic approaches to give me more control over their personalities and behaviour. Angus occasionally makes use of an LLM, but Santa doesn't use one at all.

Learning the fundamentals of software engineering doesn't mean you have to build boring things.

## Scottish Pal

Angus is a slightly opinionated Scot. Ask him for help with your maths homework and you might learn something about Scottish history along the way.

<figure>
  <video id="angus-demo" src="/assets/images/project_images/scottish-chatbot-gif.mp4" width="1080" height="810" muted loop playsinline controls preload="metadata" aria-label="Video of a chat with Angus: saying hello, asking about the weather near Dundee, then asking about food."></video>
  <figcaption>A chat with an earlier version of Angus.</figcaption>
</figure>
<script>
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.getElementById('angus-demo').play().catch(function () {});
</script>

<figure>
  <img src="/assets/images/project_images/scottish-pal-maths.webp" alt="Angus is asked to work out a sum. He answers it, then adds that it means little next to the glory of the Highlands and that his heart lies with the Jacobite cause." width="778" height="708" loading="lazy">
  <figcaption>Maths homework takes Angus past what I wrote for him. A model helps out, and he stays in character.</figcaption>
</figure>

## Santa Chat

Santa is another matter entirely. He shares pictures, asks questions and occasionally comes out with something rather unexpected.

<figure>
  <img src="/assets/images/project_images/santa-chat-breakfast.webp" alt="Told that flying must be hungry work, Santa says this is what he had for breakfast and sends a painting of himself." width="1400" height="1311" loading="lazy">
</figure>

<figure>
  <img src="/assets/images/project_images/santa-chat-naughty.webp" alt="Asked about the naughty list, Santa asks whether you have been naughty or nice and offers three buttons: naughty, nice and a bit of both." width="1400" height="1311" loading="lazy">
</figure>

<figure>
  <img src="/assets/images/project_images/santa-chat-docs.webp" alt="Santa Chatline developer documentation, with a candy-stripe edge and a string of fairy lights across the header." width="1500" height="720" loading="lazy">
  <figcaption>Even the documentation gets fairy lights.</figcaption>
</figure>

## Showing, not just saying

Both chatbots use familiar software engineering concepts, but offer very different experiences. I wanted to show students how much room there is for creativity, even when working with the fundamentals.
