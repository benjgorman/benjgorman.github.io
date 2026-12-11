---
title: "Behind the Frogs: how to lose a frog in 13 days"
date: "2026-12-11"
layout: post
article_class: frog-post
categories: notebook
published: true
excerpt: "A PhD, a Post-it and a deadpan frog: a short tour of the UX thinking, and the jokes, behind Three Frogs."
---

<div class="fp-lede">
<p>As a young boy growing up in Dundee, I would often gaze wistfully into ponds, unaware that my destiny lay in amphibian-based productivity software.</p>
<p class="fp-hand">None of this is true. Here is what actually happened, in nine notes.</p>
</div>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">1</span>Coming soon</h2>
<p>During my PhD, every Avengers trailer ended with two words that now meant my submission deadline. To make headway I wrote three tasks on a Post-it each day. Finish all three and the Post-it got launched into the bin.</p>
<p>If I didn't finish, it stayed on my desk. Unfortunately, it also stayed in my head.</p>
</div>
<div class="fp-visual">
<div class="fp-notes">
<div class="fp-postit fp-tilt-l"><s>Write 200 words. Any 200.</s><s>Read the supervisor comments.</s><span>Fix reference 47.</span></div>
<div class="fp-thought" aria-hidden="true"><img src="/three-frogs/assets/frogs/big.svg" alt=""></div>
<p class="fp-cap">The unfinished one moved into my head.</p>
</div>
</div>
<p class="fp-lens"><b>Design lens</b> Context of use. This began as my own habit, not research into anyone else's needs.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">2</span>Thanks, Mel</h2>
<p>When I became Deputy Head of Department, my colleague Mel had a silly sticker on her computer.</p>
<p>I'd heard of the concept. I'd just never called my tasks frogs. I have mentally called them frogs ever since.</p>
</div>
<div class="fp-visual">
<div class="fp-sticker fp-tilt-r">Eat the big frog first.</div>
<p class="fp-cap">Spotted on Mel's monitor.</p>
</div>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">3</span>What if they actually were frogs?</h2>
<p>In November 2026 I decided to turn all this into an app, working with Claude Code. Three tasks, three lily pads. Finish them and you have done enough. Keep putting something off and the frog gets bigger. The lily pad does not. It is much funnier if it doesn't.</p>
</div>
<div class="fp-visual">
<div class="fp-pond" aria-hidden="true">
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot fp-big"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/big.svg" alt=""></span>
</div>
<p class="fp-cap">Same pad. Bigger frog.</p>
</div>
<p class="fp-lens"><b>Design lens</b> Scope. Three tasks is a deliberate limit. I removed options rather than asking you to configure them.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">4</span>Sketch first, then code</h2>
<p>I asked Claude for whiteboard sketches so we could compare layouts before committing. We refined them, and then Claude built a complete task engine with 52 passing tests.</p>
<p>There was nothing on the screen. I asked it to roll back. The tests were fine. They answered a different question from the one I had.</p>
</div>
<div class="fp-visual">
<div class="fp-pair">
<img src="/assets/images/post_images/threefrogs-sketch-a-pond-screen.png" width="345" height="635" loading="lazy" alt="Whiteboard sketch of a phone screen with three lily pads scattered down it, each with a tick box and task name.">
<img src="/assets/images/post_images/threefrogs-sketch-b-cover-triangle.png" width="362" height="635" loading="lazy" alt="A second whiteboard sketch where the pads sit inside one large blue oval, two at the back and one larger at the front.">
</div>
<p class="fp-cap">Two layouts, before any code.</p>
</div>
<p class="fp-lens"><b>Design lens</b> Sketching (Buxton, 2007) and the Sprint method (Knapp et al., 2016). AI makes code cheap. It does not make the right interaction obvious.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">5</span>Nine buttons. For three frogs.</h2>
<p>Each Big Frog came with three actions. Assembled on one screen, that was nine buttons, tiny and repetitive.</p>
<p>Claude, what are we doing here? Just tap the frog and cycle through them like normal adults. Making every action available does not mean making every action visible.</p>
</div>
<div class="fp-visual">
<a href="/assets/images/post_images/threefrogs-sketch-big-frog-squeeze.png" title="Open the full-size sketch"><img src="/assets/images/post_images/threefrogs-sketch-big-frog-squeeze.png" width="1150" height="630" loading="lazy" alt="Three whiteboard sketches of the Today screen: one Big Frog with room to spare, two side by side with stacked buttons, and three squeezed together with tiny buttons."></a>
<p class="fp-cap">The squeeze, in three frames.</p>
</div>
<p class="fp-lens"><b>Design lens</b> Progressive disclosure (Krug, 2014). I questioned whether the buttons were needed instead of polishing them.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">6</span>Deadpan, on purpose</h2>
<p>The Big Frog should make an unfinished task hard to ignore without making you feel terrible. Smaller frogs are happy. Completed frogs are content, though not that content:</p>
<blockquote class="fp-quote">He looks TOO content, give it a gentler smile.</blockquote>
<p>Bonus frogs were meant to wear a crown. It looked funny, but did it say "bonus"? On my phone, the sparkle won. The monarchy was abolished.</p>
</div>
<div class="fp-visual">
<a href="/assets/images/post_images/threefrogs-sketch-big-frog-looks.png" title="Open the full-size sketch"><img src="/assets/images/post_images/threefrogs-sketch-big-frog-looks.png" width="1150" height="520" loading="lazy" alt="Four sketches of a large straight-faced frog: heavy lids, huge eyes with tiny pupils, extra wide with a double chin, and wearing a lily pad as a hat."></a>
<p class="fp-cap">Four ways to be unimpressed.</p>
</div>
<p class="fp-lens"><b>Design lens</b> Affective feedback, and signifiers (Norman, 2013). A funny crown is not the same as a clear marker. These are design judgements, not tested findings.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">7</span>Can motion carry meaning?</h2>
<p>Getting a frog to swim away was surprisingly hard. My feedback along the way:</p>
<ul class="fp-quotes">
<li>"Their rings make em look like ufos."</li>
<li>"The frog basically looks like it gets sucked down a plughole."</li>
<li>"Actually they are frogs, they should just sink into their rings."</li>
</ul>
<p>It now sinks, the water settles and an empty pad appears.</p>
</div>
<div class="fp-visual">
<ul class="fp-moves">
<li><b>Tick</b> jump into the pond</li>
<li><b>Hop along</b> right, towards tomorrow</li>
<li><b>Swim away</b> sink below the surface</li>
<li><b>Release</b> a gentle breeze</li>
</ul>
</div>
<p class="fp-lens"><b>Design lens</b> Natural mapping and feedback (Norman, 2013). The animation should explain what happened, not just decorate it.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">8</span>Where my assumptions fell apart</h2>
<p>Using the app every day, on a real phone, turned up things the logic never would:</p>
</div>
<div class="fp-visual fp-wide">
<ul class="fp-sticky">
<li><b>Double-tap to complete.</b> No visible cue, and it clashes with assistive gestures. Now a plain tick box. <em>(Claude was right.)</em></li>
<li><b>"Go and enjoy your day."</b> Not if it is a 9 to 5 and you finish at noon. Now: "You've done enough. Anything else today is a bonus."</li>
<li><b>Undo with a full pond.</b> Instead of "no room", the frog waits off the pond until a pad frees up. I'd rather accommodate a correction than refuse it.</li>
<li><b>Accidentally unproductive.</b> I kept ticking and unticking tasks just to watch the frogs jump. Play should not change the task record.</li>
</ul>
</div>
<p class="fp-lens"><b>Design lens</b> Reflective practice (Schön, 1983), error recovery and accessibility. Screen reader and large-text testing are still outstanding.</p>
</section>

<section class="fp-card">
<div class="fp-text">
<h2><span class="fp-num">9</span>Who was steering?</h2>
<p>Claude sped up the building. The judgement stayed mine, and some of it was undoing Claude's tidy instincts:</p>
<ul class="fp-quotes">
<li>I suggested a double-headed frog. Two days later Claude was still worrying about the heads. "It was a funny idea that we can think about later."</li>
<li>Claude started modelling the database around the pond. "You are getting the metaphor and db model mixed up." The interface can be a pond. The database does not have to be.</li>
</ul>
<p>Claude challenged plenty of my ideas, and I challenged plenty of its. Sometimes we were both wrong.</p>
</div>
<div class="fp-visual fp-wide">
<ul class="fp-sticky fp-checks">
<li>Build faster</li>
<li>Try more variations</li>
<li>Not every idea becomes a requirement</li>
<li>Keep the judgement human</li>
</ul>
</div>
<p class="fp-lens"><b>Design lens</b> Requirements management. An idea someone floats is not the same as a requirement someone agreed.</p>
</section>

<section class="fp-finish">
<h2>What I take from this</h2>
<p>Three Frogs is in closed testing. Everything above comes from building it and using it myself, which is a starting point, not evidence that it works for you. I have enjoyed designing something that takes being silly quite seriously.</p>
<p class="fp-hand">The lily pad still hasn't grown.</p>
<p><a class="fp-button" href="/three-frogs/">Meet Three Frogs</a></p>
<details class="fp-reading">
<summary>Further reading</summary>
<ul>
<li>Buxton, B. (2007). <i>Sketching User Experiences</i>. Morgan Kaufmann.</li>
<li>Knapp, J., Zeratsky, J. and Kowitz, B. (2016). <i>Sprint</i>. Simon &amp; Schuster.</li>
<li>Krug, S. (2014). <i>Don't Make Me Think, Revisited</i>. New Riders.</li>
<li>Norman, D. A. (2013). <i>The Design of Everyday Things</i>, revised edition. Basic Books.</li>
<li>Schön, D. A. (1983). <i>The Reflective Practitioner</i>. Basic Books.</li>
</ul>
</details>
</section>
