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
<img class="fp-monitor-frog" src="/three-frogs/assets/frogs/plain.svg" alt="" width="150" height="109">
<div class="fp-monitor" aria-hidden="true"><div class="fp-screen"><i></i><i></i><i></i><i></i></div></div>
<div class="fp-sticker">Eat the big frog first.</div>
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
<h2 class="fp-h"><span class="fp-num">4</span>Sketch first, code later</h2>
<p>I've built apps before, but I was curious how working with Claude would change my design process. I asked him to produce whiteboard-style sketches so I could explore a few different ways of arranging my frogs before committing to an interface.</p>
<p>When we moved on to writing code, Claude built an entire task engine. Impressive, but a little premature. I wanted to work out how people would interact with their frogs first.</p>
<div class="fp-receipt"><span>✓ 52 tests passing</span><span>✗ 0 things to look at</span></div>
<div class="fp-shots fp-shots-two fp-shots-small">
<figure><img src="/assets/images/post_images/threefrogs-board-layout-a.jpg" width="345" height="582" loading="lazy" alt="Whiteboard sketch of a phone where lily pads are staggered down a full-screen pond, each with a task underneath."><figcaption>A: the pond is the screen</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-layout-b.jpg" width="345" height="582" loading="lazy" alt="Whiteboard sketch of a phone with an oval pond holding two lily pads at the back and one at the front."><figcaption>B: the cover triangle</figcaption></figure>
</div>
<h3>Nine buttons. For three frogs?!</h3>
<p>One of the challenges was accommodating up to three Big Frogs without letting them take over the interface. Giving each frog its own set of actions meant we could end up with nine buttons on the screen. I wanted people to focus on their tasks, not the buttons around them.</p>
<p>Instead, I put one Big Frog in front with the actions and let the others wait behind until tapped.</p>
<div class="fp-shots fp-shots-four">
<figure><img src="/assets/images/post_images/threefrogs-board-squeeze-1.jpg" width="292" height="580" loading="lazy" alt="Sketch with one Big Frog and its Vanquish, Divide and more buttons side by side."><figcaption>One: room to spare</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-squeeze-2.jpg" width="292" height="580" loading="lazy" alt="Sketch with two Big Frogs side by side, each with three stacked buttons."><figcaption>Two: six buttons</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-squeeze-3.jpg" width="292" height="580" loading="lazy" alt="Sketch with three small Big Frogs, nine stacked buttons and a shortened task name."><figcaption>Three: nine buttons</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-huddle.jpg" width="290" height="576" loading="lazy" alt="Sketch with one Big Frog in front with one set of buttons and two smaller ones waiting behind."><figcaption>One in front, two waiting</figcaption></figure>
</div>
<h3>Deadpan, on purpose</h3>
<div class="fp-shots fp-shots-four">
<figure><img src="/assets/images/post_images/threefrogs-board-look-1.jpg" width="242" height="468" loading="lazy" alt="Sketch of a Big Frog with heavy eyelids."><figcaption>Heavy lids</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-look-2.jpg" width="242" height="468" loading="lazy" alt="Sketch of a Big Frog with enormous eyes and tiny pupils."><figcaption>Enormous eyes</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-look-3.jpg" width="242" height="468" loading="lazy" alt="Sketch of an extra wide Big Frog with a double chin."><figcaption>Settled in</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-board-look-4.jpg" width="242" height="468" loading="lazy" alt="Sketch of a Big Frog wearing a lily pad as a hat."><figcaption>Lily pad hat</figcaption></figure>
</div>
<div class="fp-float">
<aside class="fp-paper fp-quest-in">
<h3>Side quest: the two-headed frog</h3>
<p>I'd briefly considered making the Big Frog grow another head if you added a second big task. Funny, but why would two unrelated tasks share a body?</p>
<div class="fp-shots fp-shots-one fp-shots-doodle">
<figure><img src="/assets/images/post_images/threefrogs-doodle-two-heads.jpg" width="764" height="412" loading="lazy" alt="Crayon drawing of one wide frog with two heads, four eyes and two flat, unimpressed mouths."></figure>
</div>
<p class="fp-obsessed"><b>I'd moved on. Claude had not.</b> The two-headed frog lived on in <code>requirements.md</code>, <code>status.md</code> and <code>openquestions.md</code> for another two days.</p>
</aside>
<p>I wanted the Big Frog to look slightly unimpressed, but not disappointed in you. There's a difference. I was equally particular about how happy the completed frogs should look.</p>
<p class="fp-quote">He looks TOO content, give it a gentler smile.</p>
</div>
</div>
</section>

<section class="fp-s">
<h2 class="fp-h"><span class="fp-num">5</span>A froggy state of mind</h2>
<p>If your tasks are frogs living in a pond, what should happen to a frog when you no longer need it? I wanted the animations to reinforce the mental model I'd established, so the way a frog moved would help explain what had happened to its task.</p>
<p>Getting a frog to swim away was surprisingly difficult. Some of my feedback to Claude:</p>
<ul class="fp-feedback">
<li class="fp-fb1">“Their rings make em look like ufos.”</li>
<li class="fp-fb2">“The frog basically looks like it gets sucked down a plughole.”</li>
<li class="fp-fb3">“Actually they are frogs, they should just sink into their rings.”</li>
</ul>
<div class="fp-try" role="group" aria-label="Try the four moves">
<div class="fp-try-stage" aria-hidden="true">
<span class="fp-try-splash"><img src="/three-frogs/assets/frogs/ripple.svg" alt=""></span><span class="fp-try-splash"><img src="/three-frogs/assets/frogs/ripple.svg" alt=""></span>
<div class="fp-try-raft"><img class="fp-try-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><div class="fp-try-sit"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div>
<div class="fp-try-wet"><span class="fp-try-rings"><img class="fp-try-ring" src="/three-frogs/assets/frogs/ripple.svg" alt=""></span><div class="fp-try-above"><div class="fp-try-sink"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div><div class="fp-try-under"><div class="fp-try-sink"><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div></div><span class="fp-try-rings fp-try-front"><img class="fp-try-ring" src="/three-frogs/assets/frogs/ripple.svg" alt=""></span></div>
</div>
<button type="button" class="fp-try-btn fp-try-t" data-move="tick" disabled>Tick</button>
<button type="button" class="fp-try-btn fp-try-l" data-move="drift" disabled>← Release</button>
<button type="button" class="fp-try-btn fp-try-r" data-move="hop" disabled>Hop along →</button>
<button type="button" class="fp-try-btn fp-try-d" data-move="swim" disabled>↓ Swim away</button>
<p class="fp-try-foot fp-hand"><span class="fp-try-status" role="status"></span> <button type="button" class="fp-try-reset" hidden>Put it back</button></p>
</div>
<p><strong>Hop along:</strong> moves right, towards tomorrow. <strong>Release:</strong> drifts left. <strong>Swim away:</strong> sinks below the surface. <strong>Tick:</strong> hops into the pond.</p>
<p>I did rather enjoy watching them jump. Possibly a little too much, given the purpose of the app.</p>
</section>

<section class="fp-s">
<h2 class="fp-h"><span class="fp-num">6</span>A frog is just a task, Claude</h2>
<p>The frogs had made their way into the database design too. I wanted to keep the metaphor in the interface, rather than build the underlying data model around amphibians.</p>
<p class="fp-quote">No I think it is still incorrect. I believe you are getting the metaphor and db model mixed up.</p>
<p>It took three attempts to get the model where I wanted it. Underneath the pond, it's just a to-do list. The task rules are typed and tested (261 tests at the last count).</p>
<div class="fp-models">
<figure class="fp-paper fp-model fp-model-yes"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><div class="fp-model-art"><a href="/assets/images/post_images/threefrogs-model-current.svg"><img src="/assets/images/post_images/threefrogs-model-current.svg" width="380" height="282" loading="lazy" alt="Simplified diagram of three tables: user, active task and completed task. A user has tasks, and a completed task can be the parent of other tasks."></a><span class="fp-stamp fp-stamp-yes">Ben approved<small>no frogs in the database</small></span></div><figcaption>The one we use now</figcaption></figure>
<figure class="fp-paper fp-tear-b fp-model fp-model-no"><div class="fp-model-art"><a href="/assets/images/post_images/threefrogs-model-claude.svg"><img src="/assets/images/post_images/threefrogs-model-claude.svg" width="380" height="440" loading="lazy" alt="Simplified diagram of five tables. A user owns frogs and big frogs. A big frog has one to three heads in the frog table. A frog can be put off, or split into a clutch of frogspawn."></a><span class="fp-stamp fp-stamp-no">Rejected</span></div><figcaption>Claude’s original model</figcaption></figure>
<figure class="fp-paper fp-tear-b fp-model fp-model-no"><div class="fp-model-art"><a href="/assets/images/post_images/threefrogs-model-gpt.svg"><img src="/assets/images/post_images/threefrogs-model-gpt.svg" width="396" height="536" loading="lazy" alt="Simplified diagram of a FROG table linked to placement, deferral, subdivision and resolution tables, plus reference tables including frog style."></a><span class="fp-stamp fp-stamp-no">Rejected</span></div><figcaption>ChatGPT’s proposed fix</figcaption></figure>
</div>
<p class="fp-model-key"><img src="/assets/images/post_images/threefrogs-model-key.svg" width="360" height="82" loading="lazy" alt="Key: two bars mean exactly one; a ring and bar mean zero or one; a foot and bar mean one or many; a ring and foot mean zero or many."></p>
</section>

<section class="fp-s">
<h2 class="fp-h"><span class="fp-num">7</span>What testing told me</h2>
<p>Once I had a functional app, I spent much of my time fiddling with how it looked and felt. I used to teach Atomic Design, so I'd built a little developer gallery where I could experiment with the individual components before seeing them together on my phone.</p>
<h3>From atoms to amphibians</h3>
<div class="fp-shots fp-shots-one">
<figure><img src="/assets/images/post_images/threefrogs-shot-gallery.jpg" width="720" height="1187" loading="lazy" alt="Developer gallery screen showing four frog shapes labelled deadpan, round, wide and shallow, and three moods: smile, flat and surprised."><figcaption>The developer gallery, 29 November: four shapes, three moods.</figcaption></figure>
</div>
<p>It was particularly useful for exploring the proportions of the frogs and their expressions. Some things needed a bit more work than others.</p>
<p class="fp-quote">Those are eyeballs.</p>
<div class="fp-shots fp-shots-two">
<figure><img src="/assets/images/post_images/threefrogs-shot-frogspawn-before.jpg" width="550" height="418" loading="lazy" alt="A lily pad holding three large white eyes with black pupils, one replaced by a tick, above the steps for Car Insurance."><figcaption>30 November. Eyeballs.</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-frogspawn-after.jpg" width="700" height="532" loading="lazy" alt="The same lily pad holding three small pale green eggs, above the steps for Car Insurance."><figcaption>3 December. Frogspawn.</figcaption></figure>
</div>
<h3>Living with the frogs</h3>
<p>I'd try something in the browser, try it on my phone, change it and repeat. Eventually I was installing builds and using the app throughout my day. Having my actual tasks on the screen made quite a difference to how I looked at the interface.</p>
<div class="fp-shots fp-shots-three">
<figure><img src="/assets/images/post_images/threefrogs-shot-today-1.jpg" width="480" height="947" loading="lazy" alt="Today screen with three smiling frogs on lily pads named Gym, Food shop and Ironing."><figcaption>29 November</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-today-2.jpg" width="480" height="947" loading="lazy" alt="Today screen with frogs, a Big Frog named Tax Return and frogspawn steps for Car Insurance."><figcaption>30 November</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-today-4.jpg" width="480" height="947" loading="lazy" alt="Today screen with Today and Tomorrow tabs, hills, reeds, small frogs and three Big Frogs."><figcaption>4 December</figcaption></figure>
</div>
<p>One of the first messages I'd written for completing your three tasks was ‘You've done enough. Go enjoy your day!’ Unfortunately, I was still employed at noon. ‘Anything else today is a bonus’ felt a bit more appropriate.</p>
<div class="fp-shots fp-shots-two">
<figure><img src="/assets/images/post_images/threefrogs-shot-message-first.jpg" width="720" height="593" loading="lazy" alt="Three of three frogs done, with the message: You’ve done enough. Go enjoy your day!"><figcaption>29 November, 12:30</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-message-later.jpg" width="720" height="593" loading="lazy" alt="Three of three frogs done, with the message: You’ve done enough. Anything else today is a bonus."><figcaption>4 December, 10:22</figcaption></figure>
</div>
<p>There were some less obvious things to consider too. What happens if you undo a Big Frog when the pond is already full? He waits until there's room. And if you don't particularly fancy learning a new vocabulary for managing your tasks, you can switch to plain-language labels.</p>
<h3>A few silly little details</h3>
<p>By this point I was having remarkably serious conversations about whether a frog should be able to wear a Christmas hat and carry a shopping bag at the same time. Of course he should.</p>
<div class="fp-shots fp-shots-four fp-shots-frogs">
<figure><img src="/assets/images/post_images/threefrogs-shot-frog-gym.jpg" width="420" height="360" loading="lazy" alt="Frog on a lily pad wearing a sweatband and holding a dumbbell."><figcaption>Gym</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-frog-chef.jpg" width="420" height="360" loading="lazy" alt="Frog on a lily pad wearing a chef’s hat and holding a wooden spoon."><figcaption>Cooking dinner</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-frog-chef-dive.jpg" width="420" height="360" loading="lazy" alt="A chef’s hat and two eyes sinking into rings on the night pond."><figcaption>Dinner: done</figcaption></figure>
<figure><img src="/assets/images/post_images/threefrogs-shot-frog-paperwork.jpg" width="420" height="360" loading="lazy" alt="Deadpan Big Frog holding three sheets of paper."><figcaption>Car insurance</figcaption></figure>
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
