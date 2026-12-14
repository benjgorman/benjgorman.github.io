---
layout: project
date: 2020-05-01
title: "Emoji Accessibility"
image: "/assets/images/project_images/emoji-messages.jpg"
card_image: "/assets/images/thumbs/emoji-messages.webp"
thumb_alt: "Two designs for a chat message box containing “That’s great!” and three crying with laughter emoji. One warns that the emoji appears three times and may be read out each time. The other previews what a screen reader would say: “That’s great! Face with Tears of Joy”, three times over."
category: "Research Projects"
associated-publications:
  emoji-accessibility: "Emoji Accessibility for Visually Impaired People"
  party-face: "Party Face Congratulations! Exploring Design Ideas to Help Sighted Users with Emoji Accessibility when Messaging with Screen Reader Users"
collaborators:
  - "2020 study: Dr Garreth Tigwell, Rochester Institute of Technology, and Dr Rachel Menzies, University of Dundee"
  - "2024 study: Carla F. Griggio, Aalborg University, and Dr Garreth Tigwell, Rochester Institute of Technology"
role: "Co-author"
heading: "Are emojis accessible?"
full_title: "Are emojis accessible? How screen readers read emoji | Benjamin Gorman"
description: "Screen readers read each emoji’s name aloud. What our studies with visually impaired people found, and how to use emoji accessibly."
excerpt: How accessible are emoji for people with visual impairments?
intro: false
answer: "Not always. Screen readers typically read an emoji’s name aloud, which can make repeated emojis or emojis used instead of words confusing. You can make messages more accessible by using fewer emojis and keeping the important information in words.<sup><a id='emoji-plural-ref' href='#emoji-plural' aria-label='Footnote 1, about the word emojis'>1</a></sup>"
last_modified_at: 2026-12-13
seo:
  type: Article
author:
  name: Benjamin Gorman
  twitter: benjgorman
  url: https://benjgorman.com/
---

*By Dr Ben Gorman. Updated 13 December 2026.*

Say you’ve just sent a friend “So funny! <span aria-hidden="true">😂😂😂</span><span class="visually-hidden">followed by three laughing-face emoji</span>”. If they use a screen reader, what they’ll probably hear is “So funny! Face with tears of joy, face with tears of joy, face with tears of joy”. Not quite as funny the third time!

Screen readers typically read out a name for each emoji, so “It is ☀️ today” comes out as “It is sun today”. You can still use them, you just have to think about how they sound. Have a listen:

{% include emoji_demo.html %}

## What we found
{: #what-we-found tabindex="-1"}

Visually impaired people use emoji too. In our 2020 survey, 32 of 58 visually impaired participants said they used them at least once a day.

<p class="big-stat"><strong>45 of 58</strong> visually impaired people in our 2020 survey came across emoji at least once a day.</p>

## So what goes wrong?

For the same 2020 study, Garreth Tigwell, Rachel Menzies and I interviewed 11 screen reader users. They told us that the name of an emoji doesn’t always match what it looks like, and some names take ages to get through. Different screen readers might not even agree on what to call the same one. Some people ignored conversations that were full of emoji, and then missed something important buried in the middle.

We also wondered what the people sending them think is going on. In our 2024 study, Carla Griggio, Garreth and I asked 116 sighted people to edit messages for a friend who uses a screen reader. Lots of them just deleted the emoji, which is a shame, because you lose the tone. Some swapped in other things that don’t work either. Type “\*drops mic\*” and it can be read out as “star drops mic star”!

In our 2024 study, 88 of 116 sighted participants ranked a written preview of what a screen reader would say above the other options.

Here’s what that looked like. Same message, three ways.

<figure>
<img src="/assets/images/project_images/emoji-study-none.jpg" alt="A chat message box containing “That’s great!” and three crying with laughter emoji, with nothing else shown." width="724" height="256" loading="lazy">
<figcaption>No help at all.</figcaption>
</figure>

<figure>
<img src="/assets/images/project_images/emoji-study-preview.jpg" alt="The same message box with a preview above it, marked with a speaker icon: “That’s great!” and then “Face with Tears of Joy” written out three times." width="724" height="256" loading="lazy">
<figcaption>The preview: what a screen reader would say.</figcaption>
</figure>

<figure>
<img src="/assets/images/project_images/emoji-study-alert.jpg" alt="The same message box with a warning above it: the emoji appears three times, and emoji descriptors may be voiced consecutively." width="724" height="256" loading="lazy">
<figcaption>The alert: a warning about what might go wrong.</figcaption>
</figure>

<p class="media-credit">Images cropped from Griggio, Gorman and Tigwell, <a href="https://doi.org/10.1145/3641014">Party Face Congratulations!</a> (2024), <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>

## What can you do?

Use fewer of them, one 😂 gets the joke across. Put them at the end of your sentence, so “It is sunny today ☀️”. Say the important bit in words, and don’t leave an emoji to do that job for you. And keep them out of your username, or at least stick them after your name.

If you make apps, it would really help to show people an emoji’s name while they’re choosing it.

*A few things to bear in mind. These were small studies based on what people told us, and screen readers keep changing. Some of them will now say “three grinning face” rather than reading each one out.*

<p class="footnote" id="emoji-plural" tabindex="-1"><sup>1</sup> Yes, this is a bug bear of mine. The plural of emoji is emoji, just like it’s Lego and not Legos. I’ve used “emojis” in the headings and opening because that’s how lots of people say it. <a href="#emoji-plural-ref" aria-label="Back to the opening">↩</a></p>
