---
layout: project
date: 2026-12-10
title: "Three Frogs"
image: "/three-frogs/assets/feature-graphic.png"
card_image: "/assets/images/thumbs/feature-graphic.webp"
thumb_alt: "Three Frogs: a reasonable amount of productivity. Three smiling frogs bob in a pond."
excerpt: "A reasonable amount of productivity."
home_excerpt: "A to-do app with a limit: pick three tasks a day, and then you’ve done enough."
category: "Personal Projects"
role: "Concept, product design, development and testing"
technologies: "React Native, Expo, TypeScript, SQLite, Claude Code"
description: "Three Frogs is a playful to-do app for Android. Pick three tasks each day, finish them and enjoy your day."
hero: false
intro: false
---

<div class="app-intro">
<div class="app-intro-text">
<p>Three Frogs is a to-do app with a limit. You pick three tasks each day, and each one becomes a frog on its own lily pad. Finish a task and its frog jumps into the pond. Finish all three and the sun sets: you’ve done enough.</p>
<p>Keep putting a task off and its frog gets bigger. You can tackle a Big Frog in one go, or divide it into smaller tasks.</p>
<p>There are no streaks, scores or accounts. It’s out now on <a href="https://play.google.com/store/apps/details?id=com.benjgorman.threefrogs">Google Play</a>, for Android.</p>
</div>
<figure class="app-intro-video">
<video id="frogs-demo" src="/three-frogs/assets/videos/done.mp4" poster="/three-frogs/assets/videos/done.jpg" width="590" height="1344" muted loop playsinline controls preload="metadata" aria-label="Screen recording: three frogs are ticked off one at a time, each jumps into the pond, and the sky turns to sunset with “You’ve done enough.”"></video>
<figcaption>Three tasks done, and that’s the day finished.</figcaption>
</figure>
<div class="app-cards">
<a class="service-card work-card app-card" href="{% post_url 2026-12-14-designing-three-frogs %}">
<span class="service-art"><img src="/assets/images/thumbs/behind-the-frogs.webp" alt=""></span>
<span class="service-copy">
<strong class="app-card-title">Behind the Frogs</strong>
<span class="work-card-foot"><span class="work-card-text">How to build a frog in 13 days.</span><span class="work-card-arrow" aria-hidden="true">→</span></span>
</span>
</a>
<a class="service-card work-card app-card" href="/three-frogs/">
<span class="service-art"><img src="/assets/images/thumbs/feature-graphic.webp" alt=""></span>
<span class="service-copy">
<strong class="app-card-title">Visit the Three Frogs website</strong>
<span class="work-card-foot"><span class="work-card-text">See how it works and play with the pond.</span><span class="work-card-arrow" aria-hidden="true">→</span></span>
</span>
</a>
</div>
</div>
<script>
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.getElementById('frogs-demo').play().catch(function () {});
</script>
