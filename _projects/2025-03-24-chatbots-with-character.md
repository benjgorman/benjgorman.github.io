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

When teaching software engineering, I often encourage students to be more creative with the things they build. This year, I realised I probably needed to spend more time showing them what I meant.

Chatbots seemed like a fun place to start. In conversations with students, I noticed how quickly large language models became the default solution when discussing conversational software. It got me thinking about how much could be achieved using relatively simple technology and a little imagination.

Meet Angus and Santa: two very different characters built around familiar software engineering fundamentals. Neither hands the whole conversation to a large language model. I built their characters semantically, so I had much more control over how they behave and made far fewer calls to a model. Angus still calls on one now and then; the Santa you see here doesn't. Their personalities come from deliberate decisions about language, interaction, visual design and behaviour.

I brought both examples into the classroom to encourage curiosity, experimentation and creative thinking. Learning the fundamentals of software engineering doesn't mean building boring things.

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

None of this needed unfamiliar tools. It needed some imagination, and a decision about every detail: how a character talks, what it sends back, what it does when you type nonsense. That's the part I wanted students to see me enjoying.
