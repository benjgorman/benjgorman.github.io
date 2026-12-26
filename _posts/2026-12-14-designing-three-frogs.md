---
title: "Behind the Frogs: how to build a frog in 13 days"
date: "2026-12-14"
layout: post
article_class: frog-post
header_art: frog-hero.html
script: /assets/js/frog-moves.js
image:
  path: /assets/images/post_images/threefrogs-share.png
  width: 1200
  height: 627
  alt: "An enormous, unimpressed frog squashing a tiny lily pad while two small frogs look on. A red note reads: Same pad. Bigger frog."
doodles: true
standfirst: "A peek at the development of my slightly froggy to-do app and why some of the design decisions weren't quite as simple as I thought they'd be."
categories: notebook
published: true
excerpt: "A peek at the development of my slightly froggy to-do app and why some of the design decisions weren't quite as simple as I thought they'd be."
---

<!-- <p class="fp-paper fp-tear-b fp-smallprint"><span class="fp-tape fp-tape-yellow fp-tape-tl" aria-hidden="true"></span><b>Small print.</b> I built Three Frogs with Claude Code, which did a great deal of the typing. This notebook is about the design: the problems, the arguments and the changes of mind.</p>
<svg class="fp-reeds fp-lede-reeds" aria-hidden="true"><use href="#fp-reeds"/></svg> -->

<!-- <div class="fp-map" role="list">
<p class="fp-map-lead fp-hand">Three different jobs, easy to blur together:</p>
<div class="fp-map-step fp-m1" role="listitem"><span class="fp-stage fp-stage-concept">Concept</span><b>The idea</b><span>Philosophy, mechanics, the pond metaphor, the voice. Written down on 27 November, before any code.</span></div>
<div class="fp-map-step fp-m2" role="listitem"><span class="fp-stage fp-stage-explore">Exploration</span><b>The sketching</b><span>Turning the idea into screens, layouts and interactions I could argue with.</span></div>
<div class="fp-map-step fp-m3" role="listitem"><span class="fp-stage fp-stage-build">Built &amp; tested</span><b>The living with it</b><span>Building it, then using it on my own phone and finding out what I'd got wrong.</span></div>
</div> -->

<section class="fp-s fp-s1">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">1</span>Coming soon</h2>
<p>During my PhD, every new Marvel trailer at the cinema reminded me that my submission deadline was getting closer.</p>

<p>To manage my anxiety, I'd write three tasks on a Post-it each day. Once I'd finished all three, it was launched into the bin. Otherwise, it stayed on my desk. Unfortunately, that unfinished Post-it also stayed in my head.</p>
</div>
<div class="fp-poster-wrap">
<div class="fp-poster" aria-hidden="true">
<span class="fp-poster-top">Coming soon</span>
<span class="fp-poster-title">PhD<br>submission</span>
<img src="/three-frogs/assets/frogs/big.svg" alt="" width="150" height="113">
</div>
<div class="fp-paper fp-postit"><div class="fp-postit-in"><s>Recruit 15 participants.</s><s>Write up the data analysis.</s><span>Explain why the results aren't significant.</span></div></div>
</div>
<p>I still share this approach with my students. You don't need to finish everything today. You just need to make some progress.</p>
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
<p>I'd heard of the concept before (Brian Tracy wrote a whole book about it), but I'd never thought of my tasks as frogs.</p>
<p>My head has been fairly froggy ever since.</p>
</div>
</section>

<section class="fp-s fp-s3">
<div class="fp-panel">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">3</span>What if my tasks were frogs? <span class="fp-stage fp-stage-concept">Concept</span></h2>
<p>Between my PhD, my task anxiety and Mel's frog sticker, I had a slightly silly idea.</p>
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
<h2 class="fp-h"><span class="fp-num">4</span>Sketch first, code later</h2>
<div class="fp-nb-open">
<p>I've built apps before, but I was curious how working with Claude would change my design process. I asked him to produce whiteboard-style sketches so I could explore a few different ways of arranging my frogs before committing to an interface.</p>
<div class="fp-nb-milestone">
<p>When we moved on to writing code, Claude did a great deal of the typing. He started by building an entire task engine. Impressive, but a little premature.</p>
<div class="fp-receipt"><span class="fp-receipt-head">Milestone 1</span><span>✓ 52 tests passing</span><span>✗ 0 things to look at</span></div>
</div>
</div>
<h3>Nine buttons. For three frogs?!</h3>
<p class="fp-measure">Three Big Frogs, three actions each. Nine buttons felt a little excessive. I wanted people to focus on their frogs, not the buttons around them.</p>
<div class="fp-nb-stages">
<figure class="fp-snap fp-tl"><div class="fp-marked"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-squeeze-3.jpg"><img src="/assets/images/post_images/threefrogs-board-squeeze-3.jpg" width="292" height="580" loading="lazy" alt="Sketch with three small Big Frogs, nine stacked buttons and a shortened task name."></a><svg class="fp-mark" style="left:-4%;top:78%;width:108%;height:20%" aria-hidden="true"><use href="#fp-ring"/></svg></div><figcaption class="fp-redpen">Three frogs, nine buttons</figcaption></figure>
<svg class="fp-arr fp-go" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<figure class="fp-snap fp-tr"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-board-huddle.jpg"><img src="/assets/images/post_images/threefrogs-board-huddle.jpg" width="290" height="576" loading="lazy" alt="Sketch with one Big Frog in front with one set of buttons and two smaller ones waiting behind."></a><figcaption>One in front, two waiting</figcaption></figure>
<svg class="fp-arr fp-go" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<div class="fp-nb-built">
<p class="fp-scrawl">Much better.</p>
<figure class="fp-snap fp-tl"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-bigfrog-select.jpg"><img src="/assets/images/post_images/threefrogs-nb-bigfrog-select.jpg" width="393" height="277" loading="lazy" alt="The app at night with three Big Frogs. The middle one, Tax Return, is in front with Vanquish, Divide and more buttons."></a><figcaption>Built: tap a frog and the buttons follow. 4 December.</figcaption></figure>
</div>
</div>
<div class="fp-nb-deadpan">
<div class="fp-dp-copy">
<h3>Deadpan, on purpose</h3>
<p>I wanted the Big Frog to look slightly unimpressed, but not disappointed in you. There's a difference.</p>
</div>
<div class="fp-nb-looks">
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-1.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-1.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog with heavy eyelids, noted: it has seen your excuses."></a></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-2.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-2.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog with enormous eyes and tiny pupils, noted: it is staring at you."></a></figure>
<figure class="fp-snap fp-tr"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-3.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-3.jpg" width="560" height="420" loading="lazy" alt="Sketched extra wide Big Frog with a double chin, noted: it has settled in."></a></figure>
<figure class="fp-snap fp-tl"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-look-4.jpg"><img src="/assets/images/post_images/threefrogs-nb-look-4.jpg" width="560" height="420" loading="lazy" alt="Sketched Big Frog wearing a lily pad as a hat, noted: it hasn’t noticed."></a></figure>
</div>
<svg class="fp-arr fp-go" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<figure class="fp-snap fp-tr fp-nb-real"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><div class="fp-real-stage" role="img" aria-label="The finished Big Frog, sitting on a lily pad with wide eyes and a flat straight mouth."><img src="/three-frogs/assets/frogs/pad.svg" alt=""><img src="/three-frogs/assets/frogs/big.svg" alt=""></div><figcaption>The one that got the job</figcaption></figure>
</div>
<div class="fp-nb-atoms">
<aside class="fp-stick">
<div>
<h3>Side quest: the two-headed frog</h3>
<p>I'd briefly considered making the Big Frog grow another head if you added a second big task. Funny, but why would two unrelated tasks share a body?</p>
<p class="fp-obsessed"><b>I'd moved on. Claude had not.</b> The two-headed frog lived on in <code>requirements.md</code>, <code>status.md</code> and <code>openquestions.md</code> for another two days.</p>
</div>
<img class="fp-doodle" src="/assets/images/post_images/threefrogs-doodle-two-heads.jpg" width="764" height="412" loading="lazy" alt="Crayon drawing of one wide frog with two heads, four eyes and two flat, unimpressed mouths.">
</aside>
<div class="fp-atoms-copy">
<h3>From atoms to amphibians</h3>
<p>Once I had a functional app, I spent much of my time fiddling with how it looked and felt. I used to teach Atomic Design, so I'd built a little developer gallery where I could experiment with the individual components before seeing them together on my phone.</p>
<p>By this point I was having remarkably serious conversations about whether a frog should be able to wear a Christmas hat and carry a shopping bag at the same time. Of course he should.</p>
</div>
<div class="fp-cast">
<div class="fp-pond-wave" aria-hidden="true"></div>
<figure class="fp-cast-frog fp-cast-chef"><div class="fp-cast-art"><img class="fp-cast-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-cast-body" src="/three-frogs/assets/frogs/cook.svg" alt="Frog on a lily pad wearing a chef’s hat and holding a wooden spoon."></div><figcaption>Cooking dinner</figcaption></figure>
<svg class="fp-arr fp-go" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<figure class="fp-cast-frog fp-cast-done"><div class="fp-cast-art"><img class="fp-cast-under" src="/three-frogs/assets/frogs/cook.svg" alt=""><img class="fp-cast-ring" src="/three-frogs/assets/frogs/ripple.svg" alt=""><img class="fp-cast-body" src="/three-frogs/assets/frogs/cook.svg" alt="A chef’s hat and two eyes sinking into rings on the pond."></div><figcaption>Dinner: done</figcaption></figure>
<figure class="fp-cast-frog fp-cast-xmas"><div class="fp-cast-art"><img class="fp-cast-body" src="/assets/images/post_images/threefrogs-nb-frog-christmas-cutout.png" alt="A deadpan Big Frog wearing a Santa hat and holding a bag of shopping."></div><figcaption>Christmas presents</figcaption></figure>
</div>
<div class="fp-paper fp-tear-b fp-lined fp-nb-eyes">
<span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span>
<p class="fp-quote">Those are eyeballs.</p>
<figure class="fp-spawn"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-spawn-before.jpg"><img src="/assets/images/post_images/threefrogs-nb-spawn-before.jpg" width="470" height="256" loading="lazy" alt="A lily pad holding three large white eyes with black pupils, one replaced by a tick, labelled Car Insurance, 1 of 3."></a><figcaption>30 November. Eyeballs.</figcaption></figure>
<svg class="fp-arr fp-go" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<figure class="fp-spawn"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-spawn-after.jpg"><img src="/assets/images/post_images/threefrogs-nb-spawn-after.jpg" width="470" height="256" loading="lazy" alt="The same lily pad holding three pale green, see-through eggs with small dark centres, labelled Car Insurance, 0 of 3."></a><figcaption>3 December. Frogspawn.</figcaption></figure>
</div>
</div>
</div>
</section>

<section class="fp-s fp-nbs">
<h2 class="fp-h"><span class="fp-num">5</span>A froggy state of mind</h2>
<div class="fp-nb-motion">
<div>
<p>I wanted people to understand what had happened to their task by watching what happened to their frog.</p>
<p>Swimming away was the hardest. First, the rings around the frogs made them look like UFOs. Then the frog looked like it was being sucked down a plughole. Eventually I remembered they were frogs. They should just sink.</p>
<p>Now he sinks, the water settles and an empty pad appears.</p>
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
<figure class="fp-paper fp-model fp-model-yes"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><a class="fp-zoom" href="/assets/images/post_images/threefrogs-model-current.svg"><img src="/assets/images/post_images/threefrogs-model-current.svg" width="380" height="282" loading="lazy" alt="The approved model: user, active_task and completed_task. A user has many active and completed tasks, and a completed task can be the parent of many active or completed tasks."></a><span class="fp-stamp fp-stamp-yes">Ben approved<small>no frogs in the database</small></span><figcaption>3. The one we use now</figcaption></figure>
</div>
<div class="fp-nb-verdict">
<p class="fp-quote">No I think it is still incorrect. I believe you are getting the metaphor and db model mixed up.</p>
<div>
<p>A frog is just how I visualise a task. The database doesn't need to know it's a frog.</p>
<p>It took four drafts from Claude, then one of my own. Underneath the pond, it's just a to-do list. The task rules are typed and tested (287 tests at the last count).</p>
</div>
</div>
</section>

<section class="fp-s fp-nbs">
<h2 class="fp-h"><span class="fp-num">7</span>Living with the frogs</h2>
<h3>What testing told me</h3>
<p class="fp-measure">I'd try something in the browser, try it on my phone, change it and repeat. Having my actual tasks on the screen made quite a difference to how I looked at the interface.</p>
<div class="fp-nb-days">
<figure class="fp-day">
<figcaption>29 November</figcaption>
<div class="fp-day-phone"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-today-1.jpg"><img src="/assets/images/post_images/threefrogs-shot-today-1.jpg" width="480" height="947" loading="lazy" alt="Today screen with three smiling frogs on lily pads named Gym, Food shop and Ironing, and Lake and Plan tomorrow buttons."></a><svg class="fp-mark" style="left:50%;top:0%;width:50%;height:9%" aria-hidden="true"><use href="#fp-ring"/></svg></div>
<div class="fp-day-notes"><p class="fp-day-note" style="top:1%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Tomorrow is a button.</p><p class="fp-day-note" style="top:58%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>The pond is very flat.</p></div>
</figure>
<figure class="fp-day">
<figcaption>4 December</figcaption>
<div class="fp-day-phone"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-shot-today-4.jpg"><img src="/assets/images/post_images/threefrogs-shot-today-4.jpg" width="480" height="947" loading="lazy" alt="Today screen with Today and Tomorrow tabs, hills, reeds, small frogs and three Big Frogs with their labels."></a><svg class="fp-mark" style="left:0%;top:1%;width:54%;height:8%" aria-hidden="true"><use href="#fp-ring"/></svg></div>
<div class="fp-day-notes"><p class="fp-day-note" style="top:2%">Now it’s a tab.</p><p class="fp-day-note" style="top:24%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Hills, reeds.</p><p class="fp-day-note" style="top:70%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>One Big Frog in front.</p></div>
</figure>
<figure class="fp-day">
<figcaption>7 December</figcaption>
<div class="fp-day-phone"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-today-dec07.jpg"><img src="/assets/images/post_images/threefrogs-nb-today-dec07.jpg" width="480" height="959" loading="lazy" alt="Today screen with a blue sky, clouds, frogs carrying a phone and a shopping bag, and two Big Frogs holding paperwork and a suitcase."></a><svg class="fp-mark" style="left:58%;top:36%;width:36%;height:12%" aria-hidden="true"><use href="#fp-ring"/></svg></div>
<div class="fp-day-notes"><p class="fp-day-note" style="top:15%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>A real sky.</p><p class="fp-day-note" style="top:37%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Frogs dressed for the job.</p><p class="fp-day-note" style="top:83%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Clearer labels.</p></div>
</figure>
</div>
<div class="fp-nb-lake">
<div class="fp-pond-wave" aria-hidden="true"></div>
<h4 class="fp-hand">The Lake, where finished frogs live</h4>
<figure class="fp-day">
<figcaption>2 December</figcaption>
<div class="fp-day-phone"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-lake-early.jpg"><img src="/assets/images/post_images/threefrogs-nb-lake-early.jpg" width="540" height="1061" loading="lazy" alt="Early Lake screen: rows of tiny frogs on flat water, grouped by day, under a count of 15 frogs and 8 bonus frogs."></a></div>
<div class="fp-day-notes"><p class="fp-day-note" style="top:57%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Rows of tiny frogs. Very tidy.</p></div>
</figure>
<figure class="fp-day">
<figcaption>13 December</figcaption>
<div class="fp-day-phone"><a class="fp-zoom" href="/assets/images/post_images/threefrogs-nb-lake-now.jpg"><img src="/assets/images/post_images/threefrogs-nb-lake-now.jpg" width="375" height="812" loading="lazy" alt="Current Lake screen with mountains, pine trees and reeds, frogs grouped by day, and a count of frogs living there."></a></div>
<div class="fp-day-notes"><p class="fp-day-note" style="top:36%"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>Now with scenery and a head count.</p></div>
</figure>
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
<p>My first message for finishing all three frogs was ‘You’ve done enough. Go enjoy your day!’ Lovely, until I finished mine by lunchtime on a workday. I couldn’t exactly go home. Now it just says ‘You’ve done enough’, which works at any hour.</p>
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
<h3>Things I'm still not sure about</h3>
<div class="fp-doubts">
<div class="fp-doubts-text">
<h4>Where do the accessories stop?</h4>
<p>I got a family member to try the app, and the dressed-up frogs were one of his favourite parts. The original draft had 24 of them, and only nine made it into the first version. There are now 35. The gardening frog has a watering can, the meeting frog has a laptop, and the lecture frog has a book, unless you're the one giving the lecture. They're all cute, but working out the right one from a task name is still hard. In testing, ‘Agree launch date with Ben’ got a love letter.</p>
<h4>Will anyone find the growing frogs?</h4>
<p>You can turn any task into a Big Frog yourself, and that's clear enough. But frogs also grow when you skip them, and I'm not sure people will discover that. It's a core part of the idea, so that's a bit of a problem.</p>
<h4>Is three really three?</h4>
<p>If you do something extra, you can add a Bonus Frog. Everything you finish ends up in the Lake. Both compete with the idea of doing just three things, but it was a compromise. People do other useful things in a day, and I didn't want the app to pretend they hadn't.</p>
</div>
<figure class="fp-draft-frogs">
<div class="fp-draft-grid">
<div class="fp-snap fp-tl"><img src="/assets/images/post_images/threefrogs-draft-date.jpg" width="176" height="244" loading="lazy" alt="The first draft of the Date frog, with a flat mouth, holding an envelope sealed with a red heart."></div>
<div class="fp-snap fp-tr"><img src="/assets/images/post_images/threefrogs-new-date.jpg" width="176" height="244" loading="lazy" alt="The Date frog in the app now, just as deadpan, holding its love letter in one paw, with a lipstick kiss on its cheek."></div>
<div class="fp-snap fp-tr"><img src="/assets/images/post_images/threefrogs-draft-rest.jpg" width="176" height="244" loading="lazy" alt="The first draft of the Rest frog, in a pale green nightcap that covers one eye, behind a big pillow."></div>
<div class="fp-snap fp-tl"><img src="/assets/images/post_images/threefrogs-new-rest.jpg" width="176" height="244" loading="lazy" alt="The Rest frog in the app now, in a blue nightcap with both eyes showing, hugging a smaller pillow."></div>
</div>
<figcaption>Before and after</figcaption>
</figure>
</div>
</section>

<section class="fp-finale">
<div aria-hidden="true" class="fp-finale-frogs"><img alt="" src="/three-frogs/assets/frogs/write.svg"/><img alt="" src="/three-frogs/assets/frogs/big.svg"/><img alt="" src="/three-frogs/assets/frogs/bonus.svg"/></div>
<div class="fp-paper fp-tear-t fp-tear-b fp-finale-sheet">
<span aria-hidden="true" class="fp-tape fp-tape-blue fp-tape-tc"></span>
<h2 class="fp-h fp-h-hand">Thirteen days later</h2>
<p>I wrote down those first ideas on 27th November. By 10th December, Three Frogs was in closed testing. I've thoroughly enjoyed building it. It's been a lovely excuse to explore some slightly ridiculous ideas, experiment with new ways of developing software and build something I genuinely enjoy using.</p>

<p>It turns out that making productivity software doesn't have to be quite so serious.</p>

<p><strong>Fancy making your task list a little froggier?</strong></p>

<p>Three Frogs is <a href="https://play.google.com/store/apps/details?id=com.benjgorman.threefrogs">out now on Android</a>.</p>

<p class="fp-cta"><a class="fp-button fp-button-pond" href="/three-frogs/">See how it works</a></p>

<p class="fp-finale-next"><strong>Imagine what I could do with something other than frogs.</strong></p>

<p>If you're interested in working with someone who enjoys bringing together design, technology and a little imagination, I'd love to hear from you.</p>

<p class="fp-cta"><a class="fp-button" href="/consultancy">Let's work together</a></p>
<details class="fp-reading" open>
<summary>Further reading</summary>
<ul>
<li>Buxton, B. (2007). <i>Sketching User Experiences</i>. Morgan Kaufmann.</li>
<li>Nielsen, J. (2006). <a href="https://www.nngroup.com/articles/progressive-disclosure/">Progressive Disclosure</a>.</li>
<li>Norman, D. A. (2013). <i>The Design of Everyday Things</i>, revised edition. Basic Books.</li>
<li>Tracy, B. (2001). <i>Eat That Frog!</i> Berrett-Koehler.</li>
</ul>
</details>
</div>
</section>
