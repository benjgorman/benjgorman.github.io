---
title: "Behind the Frogs: how to build a frog in 13 days"
date: "2026-12-11"
layout: post
article_class: frog-post
header_art: frog-hero.html
script: /assets/js/frog-moves.js
doodles: true
standfirst: "A peek at the development of my slightly froggy to-do app and why some of the design decisions weren't quite as simple as I thought they'd be."
categories: notebook
published: true
excerpt: "A peek at the development of my slightly froggy to-do app and why some of the design decisions weren't quite as simple as I thought they'd be."
---

<div class="fp-lede">
<p>As a young boy growing up in Dundee, I would often gaze wistfully into ponds, unaware that my destiny lay in amphibian-based productivity software.</p>
<p class="fp-hand fp-lede-turn"><span class="fp-hl">None of this is true.</span> Here is what actually happened.</p>
<svg class="fp-arr fp-lede-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<!-- <p class="fp-paper fp-tear-b fp-smallprint"><span class="fp-tape fp-tape-yellow fp-tape-tl" aria-hidden="true"></span><b>Small print.</b> I built Three Frogs with Claude Code, which did a great deal of the typing. This notebook is about the design: the problems, the arguments and the changes of mind.</p>
<svg class="fp-reeds fp-lede-reeds" aria-hidden="true"><use href="#fp-reeds"/></svg> -->
</div>

<!-- <div class="fp-map" role="list">
<p class="fp-map-lead fp-hand">Three different jobs, easy to blur together:</p>
<div class="fp-map-step fp-m1" role="listitem"><span class="fp-stage fp-stage-concept">Concept</span><b>The idea</b><span>Philosophy, mechanics, the pond metaphor, the voice. Written down on 27 November, before any code.</span></div>
<div class="fp-map-step fp-m2" role="listitem"><span class="fp-stage fp-stage-explore">Exploration</span><b>The sketching</b><span>Turning the idea into screens, layouts and interactions I could argue with.</span></div>
<div class="fp-map-step fp-m3" role="listitem"><span class="fp-stage fp-stage-build">Built &amp; tested</span><b>The living with it</b><span>Building it, then using it on my own phone and finding out what I'd got wrong.</span></div>
</div> -->

<section class="fp-s fp-s1">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">1</span>Coming soon</h2>
<p>During my PhD, every time I would head to the cinema, every new Marvel trailer reminded me that my submission deadline was getting closer. The anxiety levels were high, but I told myself that every day a little progress took me closer towards submission.</p>
<p>To make headway, I started writing three tasks on a Post-it each day. Once I finished all three, I would crumple the Post-it note and launch it into the bin. If I didn't finish all the tasks, it stayed on my desk. Unfortunately, it also stayed in my head.</p>
</div>
<div class="fp-poster-wrap">
<div class="fp-poster" aria-hidden="true">
<span class="fp-poster-top">Coming soon</span>
<span class="fp-poster-title">PhD<br>submission</span>
<img src="/three-frogs/assets/frogs/big.svg" alt="" width="150" height="113">
</div>
<div class="fp-paper fp-postit"><div class="fp-postit-in"><s>Write 200 words. Any 200.</s><s>Read the supervisor comments.</s><span>Fix reference 47.</span></div></div>
</div>
<p>Now, when final-year undergraduates ask me how to get started on their projects, I tell them about my three-things-a-day approach. You don't need to finish your dissertation today. You just need to make some progress.</p>
</section>

<section class="fp-s fp-s2">
<div class="fp-monitor-wrap">
<div class="fp-monitor">
<img class="fp-monitor-frog" src="/three-frogs/assets/frogs/plain.svg" alt="" width="150" height="109">
<div class="fp-screen" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
</div>
<div class="fp-neck" aria-hidden="true"></div>
<div class="fp-case">
<div class="fp-drives" aria-hidden="true"><i></i><i></i><b></b></div>
<div class="fp-sticker">Eat the big frog first.</div>
</div>
<p class="fp-anno fp-s2-anno">spotted on Mel's computer</p>
</div>
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">2</span>Thanks, Mel!</h2>
<p>When I became Deputy Head of Department, my colleague Mel had a little frog sticker on her computer. We got chatting about ‘eating the big frog first’ – tackling your biggest task before the others.</p>
<p>I'd heard of the concept before, but I'd never thought of my tasks as frogs.</p>
<p>My head has been fairly froggy ever since.</p>
</div>
</section>

<section class="fp-s fp-s3">
<div class="fp-panel">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">3</span>What if tasks could be visualised as lil froggos? <span class="fp-stage fp-stage-concept">Concept</span></h2>
<p>Between my PhD, my task anxiety and Mel's frog sticker, I had a slightly silly idea. What if I could visualise my tasks as little frogs?</p>
<p>I wanted to build an app that helped people focus on a few tasks rather than manage hundreds of them. Every time I came up with a new feature, I had to consider whether it would make managing their tasks easier or just give them another thing to manage.</p>
<p>By late evening on 27th November, I'd sketched out ten pages of ideas about frog-based productivity. Oops.</p>
</div>
<div class="fp-concept-fan">
<figure class="fp-paper fp-page fp-pg1"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-concept-01.jpg" width="992" height="1404" loading="lazy" alt="Cover of the original concept document: 'Three Frogs. A reasonable amount of productivity.' with three smiling frogs in a pond."></figure>
<figure class="fp-paper fp-page fp-pg2"><span class="fp-tape fp-tape-yellow fp-tape-tr" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-concept-02.jpg" width="992" height="1404" loading="lazy" alt="Concept page 'Enough is enough', with a table setting conventional to-do lists against Three Frogs: manage everything versus choose what matters, chase overdue work versus make avoidance amusing, track unfinished tasks versus collect accomplishments, do more versus know when to stop."></figure>
<p class="fp-anno fp-s3-anno"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the original pitch, 27 Nov</p>
</div>
</div>

<div class="fp-pond">
<div class="fp-pond-wave" aria-hidden="true"></div>
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot fp-big"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/big.svg" alt=""><svg class="fp-ring-r" aria-hidden="true"><use href="#fp-ring"/></svg></span>
<p class="fp-anno fp-pond-anno">Same pad.<br>Bigger frog.<svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg></p>
<p class="fp-pond-text">That task you keep avoiding? Probably the big frog you should tackle first. So I made the frog grow every time you put it off. The lily pad stays the same size. It's funnier that way.</p>
</div>
</section>

<section class="fp-s fp-s6">
<div class="fp-band fp-band-compact">
<div class="fp-nb-open">
<div>
<h2 class="fp-h"><span class="fp-num">4</span>Sketch first, code later</h2>
<p>I've built apps before, but I was curious how working with Claude would change my design process. I asked him to produce whiteboard-style sketches so I could explore a few different ways of arranging my frogs before committing to an interface.</p>
<p>When we moved on to writing code, Claude built an entire task engine. Impressive, but a little premature. I wanted to explore how people would interact with their frogs before settling how any of it was built.</p>
<div class="fp-receipt"><span class="fp-receipt-head">Milestone 1</span><span>✓ 52 tests passing</span><span>✗ 0 things to look at</span></div>
</div>
<div class="fp-nb-layouts">
<figure class="fp-snap fp-tl"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-layout-a.jpg"><img src="/assets/images/post_images/threefrogs-board-layout-a.jpg" width="345" height="582" loading="lazy" alt="Whiteboard sketch of a phone where lily pads are staggered down a full-screen pond, each with a task underneath."></a><figcaption>A: the pond is the screen</figcaption></figure>
<figure class="fp-snap fp-tr"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-layout-b.jpg"><img src="/assets/images/post_images/threefrogs-board-layout-b.jpg" width="345" height="582" loading="lazy" alt="Whiteboard sketch of a phone with an oval pond holding two lily pads at the back and one at the front."></a><figcaption>B: the cover triangle</figcaption></figure>
</div>
</div>
<h3>Nine buttons. For three frogs?!</h3>
<p class="fp-measure">One of the challenges was accommodating up to three Big Frogs without letting them take over the interface. Giving each frog its own set of actions meant we could end up with nine buttons on the screen. I wanted people to focus on their tasks, not the buttons around them. Instead, I put one Big Frog in front with the actions and let the others wait behind until tapped.</p>
<div class="fp-nb-strip">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-squeeze-1.jpg"><img src="/assets/images/post_images/threefrogs-board-squeeze-1.jpg" width="292" height="580" loading="lazy" alt="Sketch with one Big Frog and its Vanquish, Divide and more buttons side by side."></a><figcaption>One: room to spare</figcaption></figure>
<figure class="fp-snap"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-squeeze-2.jpg"><img src="/assets/images/post_images/threefrogs-board-squeeze-2.jpg" width="292" height="580" loading="lazy" alt="Sketch with two Big Frogs side by side, each with three stacked buttons."></a><figcaption>Two: six buttons</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-squeeze-3.jpg"><img src="/assets/images/post_images/threefrogs-board-squeeze-3.jpg" width="292" height="580" loading="lazy" alt="Sketch with three small Big Frogs, nine stacked buttons and a shortened task name."></a><figcaption>Three: nine buttons</figcaption></figure>
<figure class="fp-snap fp-win"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-huddle.jpg"><img src="/assets/images/post_images/threefrogs-board-huddle.jpg" width="290" height="576" loading="lazy" alt="Sketch with one Big Frog in front with one set of buttons and two smaller ones waiting behind."></a><figcaption>One in front, two waiting</figcaption><p class="fp-scrawl">Much better.</p></figure>
</div>
<div class="fp-nb-pairrow">
<figure class="fp-snap fp-tl"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-bigfrog-select.jpg"><img src="/assets/images/post_images/threefrogs-nb-bigfrog-select.jpg" width="393" height="277" loading="lazy" alt="The app at night with three Big Frogs. The middle one, Tax Return, is in front with Vanquish, Divide and more buttons."></a><figcaption>Built: tap a frog and the buttons follow. 4 December.</figcaption></figure>
<div class="fp-chat">
<p class="fp-chat-by">Me to Claude</p>
<p class="fp-say">Ok last thing to do is need to have the option to select a big frog if there are multiple big frogs so the buttons match the selected big frog<span>29 November</span></p>
<p class="fp-say">Not bad. I think that the bottom buttons should only appear when you have selected a big frog though?<span>30 November</span></p>
</div>
</div>
<h3>Deadpan, on purpose</h3>
<div class="fp-nb-deadpan">
<div class="fp-nb-looks">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-1.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-1.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog with heavy eyelids, noted: it has seen your excuses."></a></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-2.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-2.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog with enormous eyes and tiny pupils, noted: it is staring at you."></a></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-3.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-3.jpg" width="560" height="420" loading="lazy" alt="Sketched extra wide Big Frog with a double chin, noted: it has settled in."></a></figure>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-4.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-4.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog wearing a lily pad as a hat, noted: it hasn’t noticed."></a></figure>
</div>
<figure class="fp-snap fp-tr fp-nb-real"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-bigfrog-deadpan.jpg"><img src="/assets/images/post_images/threefrogs-nb-bigfrog-deadpan.jpg" width="310" height="232" loading="lazy" alt="The finished Big Frog in the app: wide eyes, a flat straight mouth, holding three sheets of paper."></a><figcaption>The one that got the job</figcaption></figure>
<div class="fp-nb-smile">
<p>I wanted the Big Frog to look slightly unimpressed, but not disappointed in you. There's a difference. I was equally particular about how happy the completed frogs should look.</p>
<p class="fp-quote">He looks TOO content, give it a gentler smile.</p>
<div class="fp-nb-ba">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-smile-full.jpg"><img src="/assets/images/post_images/threefrogs-nb-smile-full.jpg" width="175" height="157" loading="lazy" alt="Big Frog with eyes shut and a broad smile."></a><figcaption>Day done: too content</figcaption></figure>
<span class="fp-nb-to" aria-hidden="true">→</span>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-smile-gentle.jpg"><img src="/assets/images/post_images/threefrogs-nb-smile-gentle.jpg" width="175" height="157" loading="lazy" alt="Big Frog with eyes shut and a small, gentle smile."></a><figcaption>Gentler</figcaption></figure>
</div>
</div>
<aside class="fp-paper fp-quest-in">
<span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span>
<h3>Side quest: the two-headed frog</h3>
<p>I'd briefly considered making the Big Frog grow another head if you added a second big task. Funny, but why would two unrelated tasks share a body?</p>
<img class="fp-doodle" src="/assets/images/post_images/threefrogs-doodle-two-heads.jpg" width="764" height="412" loading="lazy" alt="Crayon drawing of one wide frog with two heads, four eyes and two flat, unimpressed mouths.">
<p class="fp-obsessed"><b>I'd moved on. Claude had not.</b> The two-headed frog lived on in <code>requirements.md</code>, <code>status.md</code> and <code>openquestions.md</code> for another two days.</p>
</aside>
</div>
</div>
</section>

<section class="fp-s fp-nbs">
<h2 class="fp-h"><span class="fp-num">5</span>A froggy state of mind</h2>
<div class="fp-nb-motion">
<div>
<p>I wanted people to understand what had happened to their task by watching what happened to their frog. Getting the frogs to behave like frogs was surprisingly difficult.</p>
<p class="fp-hand fp-nb-label">Some of my feedback to Claude:</p>
<ul class="fp-feedback">
<li class="fp-fb1">“Their rings make em look like ufos.”</li>
<li class="fp-fb2">“The frog basically looks like it gets sucked down a plughole.”</li>
<li class="fp-fb3">“Actually they are frogs, they should just sink into their rings.”</li>
</ul>
<p>Each move means something: right is tomorrow, left is letting it go, into the water is done, and under the surface is off to the Lake.</p>
</div>
<div class="fp-nb-play">
<p class="fp-scrawl fp-nb-go" aria-hidden="true">Go on, make him move ↓</p>
<div class="fp-try" role="group" aria-label="Try the four frog moves">
<div class="fp-try-stage" aria-hidden="true">
<span class="fp-try-splash"><img src="/three-frogs/assets/frogs/ripple.svg" alt=""></span><span class="fp-try-splash"><img src="/three-frogs/assets/frogs/ripple.svg" alt=""></span>
<div class="fp-try-raft"><img class="fp-try-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><div class="fp-try-sit"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div>
<div class="fp-try-wet"><span class="fp-try-rings"><img class="fp-try-ring" src="/three-frogs/assets/frogs/ripple.svg" alt=""></span><div class="fp-try-above"><div class="fp-try-sink"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div><div class="fp-try-under"><div class="fp-try-sink"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div><span class="fp-try-rings fp-try-front"><img class="fp-try-ring" src="/three-frogs/assets/frogs/ripple.svg" alt=""></span></div>
</div>
<button type="button" class="fp-try-btn fp-try-t" data-move="tick" disabled>Tick</button>
<button type="button" class="fp-try-btn fp-try-l" data-move="drift" disabled><span aria-hidden="true">← </span>Release</button>
<button type="button" class="fp-try-btn fp-try-r" data-move="hop" disabled>Hop along<span aria-hidden="true"> →</span></button>
<button type="button" class="fp-try-btn fp-try-d" data-move="swim" disabled><span aria-hidden="true">↓ </span>Swim away</button>
<p class="fp-try-foot fp-hand"><span class="fp-try-status" role="status"></span> <button type="button" class="fp-try-reset" hidden>Put it back</button></p>
</div>
</div>
</div>
</section>

<section class="fp-s fp-nbs">
<h2 class="fp-h"><span class="fp-num">6</span>A frog is just a task, Claude</h2>
<p class="fp-measure">The frogs had made their way into the database design too. Claude's model was rather froggy, so I asked ChatGPT for a second opinion. Somehow, that was even froggier.</p>
<div class="fp-models">
<figure class="fp-paper fp-model fp-model-no"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-model-claude.svg"><img src="/assets/images/post_images/threefrogs-model-claude.svg" width="380" height="440" loading="lazy" alt="Claude’s model. A user owns many frogs and many big_frogs. A big_frog, with arrived_at and vanquished_on, has one or more heads in frog; a frog has at most one big_frog. A frog has pad, swam_away_at, big_frog_id and clutch_id, can have many deferrals (counts_toward_growth), and can be split into at most one clutch (head_frog_id), which holds one or more frogspawn."></a><span class="fp-stamp fp-stamp-no">Rejected</span><figcaption>1. Claude’s model, third draft</figcaption></figure>
<figure class="fp-paper fp-model fp-model-no"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-model-gpt.svg"><img src="/assets/images/post_images/threefrogs-model-gpt.svg" width="396" height="536" loading="lazy" alt="ChatGPT’s model. A FROG table, with name and style_id, has many FROG_PLACEMENT rows (slot, frog_day), many FROG_DEFERRAL rows (qualifies_for_growth), many FROG_SUBDIVISION rows as parent and as child (parent_frog_id, child_frog_id), and many FROG_RESOLUTION rows (resolved_at), plus reference tables including frog_style."></a><span class="fp-stamp fp-stamp-no">Rejected</span><figcaption>2. ChatGPT’s proposed fix</figcaption></figure>
</div>
<div class="fp-nb-verdict">
<div>
<p class="fp-quote">No I think it is still incorrect. I believe you are getting the metaphor and db model mixed up.</p>
<p>A frog is just how I visualise a task. The database doesn't need to know it's a frog.</p>
<p>It took four drafts from Claude, then one of my own. Underneath the pond, it's just a to-do list. The task rules are typed and tested (287 tests at the last count).</p>
<p class="fp-model-key"><img src="/assets/images/post_images/threefrogs-model-key.svg" width="360" height="82" loading="lazy" alt="Key to the line ends: two bars mean exactly one; a ring and bar mean zero or one; a foot and bar mean one or many; a ring and foot mean zero or many."></p>
</div>
<figure class="fp-paper fp-model fp-model-yes"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-model-current.svg"><img src="/assets/images/post_images/threefrogs-model-current.svg" width="380" height="282" loading="lazy" alt="The approved model: user, active_task and completed_task. A user has many active and completed tasks, and a completed task can be the parent of many active or completed tasks."></a><span class="fp-stamp fp-stamp-yes">Ben approved<small>no frogs in the database</small></span><figcaption>3. The one we use now</figcaption></figure>
</div>
</section>

<section class="fp-s fp-nbs">
<h2 class="fp-h"><span class="fp-num">7</span>What testing told me</h2>
<div class="fp-nb-atoms">
<div>
<p>Once I had a functional app, I spent much of my time fiddling with how it looked and felt. I used to teach Atomic Design, so I'd built a little developer gallery where I could experiment with the individual components before seeing them together on my phone.</p>
<h3>From atoms to amphibians</h3>
<p>It was particularly useful for exploring the proportions of the frogs and their expressions. Some things needed a bit more work than others.</p>
</div>
<div class="fp-nb-reel">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-gallery-1.jpg"><img src="/assets/images/post_images/threefrogs-nb-gallery-1.jpg" width="540" height="722" loading="lazy" alt="Developer gallery with large frog shapes listed one at a time, labelled deadpan and round."></a><figcaption>28 November: some frogs</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-gallery.jpg"><img src="/assets/images/post_images/threefrogs-nb-gallery-2.jpg" width="540" height="721" loading="lazy" alt="Developer gallery showing four frog shapes: deadpan, round, wide and shallow."></a><figcaption>29 November: shapes and moods</figcaption></figure>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-gallery-3.jpg"><img src="/assets/images/post_images/threefrogs-nb-gallery-3.jpg" width="540" height="725" loading="lazy" alt="Developer gallery showing frogs with chef’s hats and frying pans in all four shapes."></a><figcaption>1 December: props</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-gallery-4.jpg"><img src="/assets/images/post_images/threefrogs-nb-gallery-4.jpg" width="600" height="540" loading="lazy" alt="Developer gallery showing four moods, bonus, faded and small frogs, and frogs in Santa hats."></a><figcaption>12 December: moods and Santa hats</figcaption></figure>
</div>
</div>
<div class="fp-nb-eyes">
<p class="fp-quote">Those are eyeballs.</p>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frogspawn-before.jpg"><img src="/assets/images/post_images/threefrogs-shot-frogspawn-before.jpg" width="550" height="418" loading="lazy" alt="A lily pad holding three large white eyes with black pupils, one replaced by a tick, above the steps for Car Insurance."></a><figcaption>30 November. Eyeballs.</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frogspawn-after.jpg"><img src="/assets/images/post_images/threefrogs-shot-frogspawn-after.jpg" width="700" height="532" loading="lazy" alt="The same lily pad holding three small pale green eggs, above the steps for Car Insurance."></a><figcaption>3 December. Frogspawn.</figcaption></figure>
</div>
<h3>Living with the frogs</h3>
<p class="fp-measure">I'd try something in the browser, try it on my phone, change it and repeat. Eventually I was installing builds and using the app throughout my day. Having my actual tasks on the screen made quite a difference to how I looked at the interface.</p>
<div class="fp-nb-days">
<figure class="fp-snap fp-tl"><div class="fp-marked"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-today-1.jpg"><img src="/assets/images/post_images/threefrogs-shot-today-1.jpg" width="480" height="947" loading="lazy" alt="Today screen with three smiling frogs on lily pads named Gym, Food shop and Ironing, and Lake and Plan tomorrow buttons."></a><svg class="fp-mark" style="left:52%;top:0;width:48%;height:9%" aria-hidden="true"><use href="#fp-ring"/></svg></div><figcaption><b>29 November</b>Tomorrow is a button. The pond is very flat.</figcaption></figure>
<figure class="fp-snap fp-tr"><div class="fp-marked"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-today-2.jpg"><img src="/assets/images/post_images/threefrogs-shot-today-2.jpg" width="480" height="947" loading="lazy" alt="Today screen with frogs, a Big Frog named Tax Return and frogspawn steps for Car Insurance."></a><svg class="fp-mark" style="left:0;top:66%;width:100%;height:16%" aria-hidden="true"><use href="#fp-ring"/></svg></div><figcaption><b>30 November</b>Big Frogs and frogspawn move in underneath.</figcaption></figure>
<figure class="fp-snap fp-tl"><div class="fp-marked"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-today-4.jpg"><img src="/assets/images/post_images/threefrogs-shot-today-4.jpg" width="480" height="947" loading="lazy" alt="Today screen with Today and Tomorrow tabs, hills, reeds, small frogs and three Big Frogs with their labels."></a><svg class="fp-mark" style="left:0;top:1%;width:54%;height:8%" aria-hidden="true"><use href="#fp-ring"/></svg></div><figcaption><b>4 December</b>Tabs, hills, reeds. One Big Frog in front.</figcaption></figure>
<figure class="fp-snap fp-tr"><div class="fp-marked"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-today-dec07.jpg"><img src="/assets/images/post_images/threefrogs-nb-today-dec07.jpg" width="480" height="959" loading="lazy" alt="Today screen with a blue sky, clouds, frogs carrying a phone and a shopping bag, and two Big Frogs holding paperwork and a suitcase."></a><svg class="fp-mark" style="left:56%;top:19%;width:42%;height:14%" aria-hidden="true"><use href="#fp-ring"/></svg></div><figcaption><b>7 December</b>A real sky, clearer labels, and frogs dressed for the job.</figcaption></figure>
</div>
<div class="fp-nb-wider">
<div class="fp-nb-lake">
<h4 class="fp-hand">The Lake, where finished frogs live</h4>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-lake-early.jpg"><img src="/assets/images/post_images/threefrogs-nb-lake-early.jpg" width="540" height="1061" loading="lazy" alt="Early Lake screen: rows of tiny frogs on flat water, grouped by day, under a count of 15 frogs and 8 bonus frogs."></a><figcaption><b>2 December</b>Rows of tiny frogs. Very tidy.</figcaption></figure>
<figure class="fp-snap"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-lake-now.jpg"><img src="/assets/images/post_images/threefrogs-nb-lake-now.jpg" width="375" height="812" loading="lazy" alt="Current Lake screen with mountains, pine trees and reeds, frogs grouped by day, and a count of frogs living there."></a><figcaption><b>13 December</b>Now with scenery and a head count.</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-lake-sunset.jpg"><img src="/assets/images/post_images/threefrogs-nb-lake-sunset.jpg" width="480" height="1039" loading="lazy" alt="The Lake at sunset in list view, showing Call the bank, Gym and Shop for the week."></a><figcaption><b>13 December</b>Sunset, as a list.</figcaption></figure>
</div>
<div class="fp-nb-tomorrow">
<h4 class="fp-hand">And Tomorrow</h4>
<figure class="fp-snap fp-tr"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-tomorrow.jpg"><img src="/assets/images/post_images/threefrogs-nb-tomorrow.jpg" width="540" height="1079" loading="lazy" alt="Tomorrow screen with two of three frogs planned, Email accountant and Food Shop, and one empty pad."></a><figcaption><b>7 December</b>Plan it, then stop thinking about it.</figcaption></figure>
</div>
</div>
<h3>Little discoveries from using the app</h3>
<div class="fp-tour">
<figure class="fp-tour-phone">
<div class="fp-tour-screen">
<a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-today-current.jpg"><img src="/assets/images/post_images/threefrogs-nb-today-current.jpg" width="750" height="1624" loading="lazy" alt="The Three Frogs Today screen at sunset. Settings is at the top right, a banner reads You’ve done enough, three ticked frogs sit in the water, three Big Frogs rest on lily pads and a label reads Sort the Loft, waiting off the pond."></a>
<span class="fp-tour-ring fp-r1" aria-hidden="true"><svg class="fp-mark"><use href="#fp-ring"/></svg><b class="fp-tour-n">1</b></span>
<span class="fp-tour-line fp-l1" aria-hidden="true"></span>
<span class="fp-tour-ring fp-r2" aria-hidden="true"><svg class="fp-mark"><use href="#fp-ring"/></svg><b class="fp-tour-n">2</b></span>
<span class="fp-tour-line fp-l2" aria-hidden="true"></span>
<span class="fp-tour-ring fp-r3" aria-hidden="true"><svg class="fp-mark"><use href="#fp-ring"/></svg><b class="fp-tour-n">3</b></span>
<span class="fp-tour-line fp-l3" aria-hidden="true"></span>
<span class="fp-tour-ring fp-r4" aria-hidden="true"><svg class="fp-mark"><use href="#fp-ring"/></svg><b class="fp-tour-n">4</b></span>
<span class="fp-tour-line fp-l4" aria-hidden="true"></span>
</div>
<figcaption><b>14 December</b>Today’s app, with test frogs.</figcaption>
</figure>
<div class="fp-pin-note fp-note-yellow fp-t1">
<h4><b class="fp-tour-n" aria-hidden="true">1</b>Still employed at noon</h4>
<p>‘Go enjoy your day!’ was lovely until I finished my frogs at lunchtime. ‘You’ve done enough’ works at any hour.</p>
</div>
<div class="fp-pin-note fp-note-green fp-t2">
<h4><b class="fp-tour-n" aria-hidden="true">2</b>Accidentally unproductive</h4>
<p>Every frog gets a proper tick box, and you can untick it. I may have done that repeatedly, just to watch them jump.</p>
</div>
<div class="fp-pin-note fp-note-pink fp-t3">
<h4><b class="fp-tour-n" aria-hidden="true">3</b>Plain language</h4>
<p>Frog speak isn’t for everyone. Settings has plain wording, so ‘Hop along’ becomes ‘Skip task today’.</p>
</div>
<div class="fp-pin-note fp-note-blue fp-t4">
<h4><b class="fp-tour-n" aria-hidden="true">4</b>Waiting off the pond</h4>
<p>There are only three places for Big Frogs. Undo one when they’re full and it waits here, rather than crowding the pond.</p>
</div>
</div>
<h3>A few silly little details</h3>
<p class="fp-measure">By this point I was having remarkably serious conversations about whether a frog should be able to wear a Christmas hat and carry a shopping bag at the same time. Of course he should.</p>
<div class="fp-nb-wardrobe">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-frog-christmas.jpg"><img src="/assets/images/post_images/threefrogs-nb-frog-christmas.jpg" width="315" height="270" loading="lazy" alt="A deadpan Big Frog wearing a Santa hat and holding a bag of shopping."></a><figcaption>Christmas presents</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frog-gym.jpg"><img src="/assets/images/post_images/threefrogs-shot-frog-gym.jpg" width="420" height="360" loading="lazy" alt="Frog on a lily pad wearing a sweatband and holding a dumbbell."></a><figcaption>Gym</figcaption></figure>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frog-chef.jpg"><img src="/assets/images/post_images/threefrogs-shot-frog-chef.jpg" width="420" height="360" loading="lazy" alt="Frog on a lily pad wearing a chef’s hat and holding a wooden spoon."></a><figcaption>Cooking dinner</figcaption></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frog-chef-dive.jpg"><img src="/assets/images/post_images/threefrogs-shot-frog-chef-dive.jpg" width="420" height="360" loading="lazy" alt="A chef’s hat and two eyes sinking into rings on the night pond."></a><figcaption>Dinner: done</figcaption></figure>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-frog-paperwork.jpg"><img src="/assets/images/post_images/threefrogs-shot-frog-paperwork.jpg" width="420" height="360" loading="lazy" alt="Deadpan Big Frog holding three sheets of paper."></a><figcaption>Car insurance</figcaption></figure>
</div>
</section>

<section class="fp-finale">
<div aria-hidden="true" class="fp-finale-frogs"><img alt="" src="/three-frogs/assets/frogs/plain.svg"/><img alt="" src="/three-frogs/assets/frogs/big.svg"/><img alt="" src="/three-frogs/assets/frogs/plain.svg"/></div>
<div class="fp-paper fp-tear-t fp-tear-b fp-finale-sheet">
<span aria-hidden="true" class="fp-tape fp-tape-blue fp-tape-tc"></span>
<h2 class="fp-h fp-h-hand">Thirteen days later</h2>
<p>Three Frogs is now in closed testing. I've thoroughly enjoyed building it, arguing with Claude and having some remarkably serious conversations about very silly things.</p>

<p>Developing with AI feels a lot like sketching. I've been able to explore hundreds of little ideas, change my mind and try again. ChatGPT has been my junior creative strategist and Claude my rather patient senior programmer.</p>

<p>Is your brain a little too froggy with tasks?</p>

<p class="fp-cta"><a class="fp-button" href="/three-frogs/">Try Three Frogs</a></p>
<details class="fp-reading">
<summary>Further reading</summary>
<ul>
<li>Buxton, B. (2007). <i>Sketching User Experiences</i>. Morgan Kaufmann.</li>
<li>Nielsen, J. (2006). <a href="https://www.nngroup.com/articles/progressive-disclosure/">Progressive Disclosure</a>.</li>
<li>Norman, D. A. (2013). <i>The Design of Everyday Things</i>, revised edition. Basic Books.</li>
</ul>
</details>
</div>
</section>
