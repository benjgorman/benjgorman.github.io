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

When teaching software engineering, I like to show students how much they can create with relatively simple technology. Rather than building another generic chat interface, I decided to give mine a little personality.

Meet Angus and Santa.

## Scottish Pal

Angus is a slightly opinionated Scottish chatbot I created as a teaching example. Ask him for help with your maths homework and you might learn something about Scottish history along the way.

<figure>
  <video id="angus-demo" src="/assets/images/project_images/scottish-chatbot-gif.mp4" width="1080" height="810" muted loop playsinline controls preload="metadata" aria-label="Video of a chat with Angus: saying hello, asking about the weather near Dundee, then asking about food."></video>
  <figcaption>A chat with an earlier version of Angus.</figcaption>
</figure>
<script>
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.getElementById('angus-demo').play().catch(function () {});
</script>

<figure>
  <img src="/assets/images/project_images/scottish-pal-maths.webp" alt="Angus is asked to work out a sum. He answers it, then adds that it means little next to the glory of the Highlands and that his heart lies with the Jacobite cause." width="778" height="708" loading="lazy">
  <figcaption>Maths homework, with a side of history.</figcaption>
</figure>

## Santa Chat

What happens when you take the same fundamental concepts and give them a completely different character? Santa shares pictures, asks questions and occasionally comes out with something rather unexpected.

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

## Beyond getting it to work

Both examples explore the fundamentals of full-stack development, including client-server communication, APIs, state and handling user input. But I also want students to think about the experiences they can create with those skills.

I enjoy building playful examples that encourage students to experiment with their own ideas. Software development should be creative, and it should be a bit of fun.
