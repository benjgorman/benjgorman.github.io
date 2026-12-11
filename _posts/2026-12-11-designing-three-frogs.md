---
title: "Behind the Frogs: how to lose a frog in 13 days"
date: "2026-12-11"
layout: post
article_class: frog-post
header_art: frog-hero.html
doodles: true
standfirst: "A PhD, a Post-it and a deadpan frog: how a concept document turned into a working app, and the jokes, arguments and changes of mind along the way."
categories: notebook
published: true
excerpt: "A PhD, a Post-it and a deadpan frog: a short tour of the UX thinking, and the jokes, behind Three Frogs."
---

<div class="fp-lede">
<p class="fp-lede-text">As a young boy growing up in Dundee, I would often gaze wistfully into ponds, unaware that my destiny lay in amphibian-based productivity software.</p>
<p class="fp-hand fp-lede-turn"><span class="fp-hl">None of this is true.</span> Here is what actually happened.</p>
<svg class="fp-arr fp-lede-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<p class="fp-paper fp-tear-b fp-smallprint"><span class="fp-tape fp-tape-yellow fp-tape-tl" aria-hidden="true"></span><b>Small print.</b> I built Three Frogs with Claude Code, which did a great deal of the typing. This notebook is about the design: the problems, the arguments and the changes of mind.</p>
<svg class="fp-reeds fp-lede-reeds" aria-hidden="true"><use href="#fp-reeds"/></svg>
</div>

<div class="fp-map" role="list">
<p class="fp-map-lead fp-hand">Three different jobs, easy to blur together:</p>
<div class="fp-map-step fp-m1" role="listitem"><span class="fp-stage fp-stage-concept">Concept</span><b>The idea</b><span>Philosophy, mechanics, the pond metaphor, the voice. Written down on 27 November, before any code.</span></div>
<div class="fp-map-step fp-m2" role="listitem"><span class="fp-stage fp-stage-explore">Exploration</span><b>The sketching</b><span>Turning the idea into screens, layouts and interactions I could argue with.</span></div>
<div class="fp-map-step fp-m3" role="listitem"><span class="fp-stage fp-stage-build">Built &amp; tested</span><b>The living with it</b><span>Building it, then using it on my own phone and finding out what I'd got wrong.</span></div>
</div>

<section class="fp-s fp-s1">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">1</span>Coming soon</h2>
<p>During my PhD, every new Avengers trailer reminded me that my submission deadline was getting closer.</p>
<p>To make headway, I wrote three tasks on a Post-it each day. Finish all three and the Post-it got launched into the bin. If I didn't, it stayed on my desk. Unfortunately, it also stayed in my head.</p>
<p>Years later, when final-year undergraduates asked me how to get started on their projects, I told them about my three-things-a-day approach. You don't need to finish your dissertation today. You just need to make some progress.</p>
<p>Somewhere between the PhD desk and the teaching room, a Post-it habit had turned into a piece of advice. It was about to turn into an app.</p>
</div>
<div class="fp-poster-wrap">
<div class="fp-poster" aria-hidden="true">
<span class="fp-poster-top">Coming soon</span>
<span class="fp-poster-title">PhD<br>submission</span>
<img src="/three-frogs/assets/frogs/big.svg" alt="" width="150" height="113">
</div>
<div class="fp-paper fp-postit"><div class="fp-postit-in"><s>Write 200 words. Any 200.</s><s>Read the supervisor comments.</s><span>Fix reference 47.</span></div></div>
<div class="fp-thought" aria-hidden="true"><img src="/three-frogs/assets/frogs/big.svg" alt=""></div>
<p class="fp-anno fp-s1-anno"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the unfinished one moved into my head</p>
</div>
<aside class="fp-margin fp-s1-margin"><b>Design note · context of use</b>This began as my own habit, not research into anyone else's needs. But it was the problem I knew best: not forgetting tasks, but the pressure of unfinished ones.</aside>
</section>

<section class="fp-s fp-s2">
<div class="fp-monitor-wrap">
<img class="fp-monitor-frog" src="/three-frogs/assets/frogs/plain.svg" alt="" width="150" height="109">
<div class="fp-monitor" aria-hidden="true"><div class="fp-screen"><i></i><i></i><i></i><i></i></div></div>
<div class="fp-sticker">Eat the big frog first.</div>
<p class="fp-anno fp-s2-anno">spotted on Mel's monitor</p>
</div>
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">2</span>Thanks, Mel</h2>
<p>When I became Deputy Head of Department, my colleague Mel had a silly sticker on her computer.</p>
<p>I'd heard of the concept. I'd just never called my tasks frogs.</p>
<p>I have mentally called them frogs ever since.</p>
</div>
</section>

<section class="fp-s fp-s3">
<div class="fp-panel">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">3</span>What if they actually were frogs? <span class="fp-stage fp-stage-concept">Concept</span></h2>
<p>By 27 November the idea was already written down: ten pages I'd titled <i>Project 01</i> in my Portfolio of Madness. Three frogs a day. A Big Frog that gets bigger the longer you avoid something. Frogspawn for the task that turns out to be several smaller ones. Bonus frogs, a way to stop for the day, and a deadpan amphibian with a dry line for every occasion.</p>
<p>So the app didn't start from a blank page. The thirteen days were about something else: finding out which of those ideas survived contact with a phone.</p>
</div>
<div class="fp-concept-fan">
<figure class="fp-paper fp-page fp-pg1"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-concept-01.jpg" width="992" height="1404" loading="lazy" alt="Cover of the original concept document: 'Three Frogs. A reasonable amount of productivity.' with three smiling frogs in a pond."></figure>
<figure class="fp-paper fp-page fp-pg2"><span class="fp-tape fp-tape-yellow fp-tape-tr" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-concept-02.jpg" width="992" height="1404" loading="lazy" alt="Concept page 'Enough is enough', with a table setting conventional to-do lists against Three Frogs: manage everything versus choose what matters, chase overdue work versus make avoidance amusing, track unfinished tasks versus collect accomplishments, do more versus know when to stop."></figure>
<p class="fp-anno fp-s3-anno"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the original pitch, 27 Nov</p>
</div>
</div>
<aside class="fp-margin fp-s3-margin"><b>Design note · scope and conceptual models</b>The three-task limit was the point, so I removed options instead of asking you to configure them. A work-hours mode went. I refused to define what counts as a "bonus". Every rule I added made it a little more like a to-do list.</aside>
<div class="fp-pond">
<div class="fp-pond-wave" aria-hidden="true"></div>
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></span>
<span class="fp-spot fp-big"><img class="fp-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-frog" src="/three-frogs/assets/frogs/big.svg" alt=""><svg class="fp-ring-r" aria-hidden="true"><use href="#fp-ring"/></svg></span>
<p class="fp-anno fp-pond-anno">Same pad.<br>Bigger frog.<svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg></p>
<p class="fp-pond-text">The concept had the frog growing with every deferral. Drawing it, I added a refinement of my own: the lily pad stays exactly the same size. It's much funnier if it does.</p>
</div>
</section>

<section class="fp-s fp-s-ledger">
<div class="fp-paper fp-lined fp-tear-b fp-ledger">
<span class="fp-tape fp-tape-blue fp-tape-tl" aria-hidden="true"></span>
<h2 class="fp-h fp-h-hand">What survived the move to a phone</h2>
<div class="fp-ledger-cols">
<div class="fp-l-col fp-l-keep"><h3><span aria-hidden="true">✓</span> Kept</h3><ul><li>Three frogs a day</li><li>The Big Frog, and its growing</li><li>Hop along and Release</li><li>Frogspawn, for the too-big task</li><li>Bonus frogs, celebrated never expected</li><li>No points. No XP. Deadpan, not shaming</li></ul></div>
<div class="fp-l-col fp-l-change"><h3><span aria-hidden="true">↻</span> Changed</h3><ul><li>"Go enjoy your day!" became "You've done enough. Anything else today is a bonus."</li><li>The Pond for past frogs became the Lake, because two ponds was one too many</li><li>"His face fills the screen" became "at most half the pond", so the controls stay reachable</li><li>"Make progress" became Divide: progress is splitting the frog up</li><li>A golden bonus frog became a green frog with a sparkle</li></ul></div>
<div class="fp-l-col fp-l-drop"><h3><span aria-hidden="true">✗</span> Left behind</h3><ul><li>The crown</li><li>A work-hours mode</li><li>Double-tap to complete</li><li>Anything that decides what counts as a bonus</li></ul></div>
</div>
</div>
<div class="fp-then-now">
<figure class="fp-paper fp-tn-a"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-concept-03.jpg" width="992" height="1404" loading="lazy" alt="Concept page 'Today's frogs': a mock-up showing three frogs, three tasks, a progress bar reading '2 of 3 frogs in the pond' and a Big Frog card, with the line 'You've done enough. Go enjoy your day!'."></figure>
<svg class="fp-arr fp-tn-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<figure class="fp-tn-b"><div class="fp-phone"><img src="/three-frogs/assets/videos/divide.jpg" width="590" height="1344" loading="lazy" alt="The finished Today screen: three lily pads with task frogs, three round progress dots, and a Big Frog on a small pad."></div></figure>
<p class="fp-anno fp-tn-anno">27 November: the mock-up.<br>Today: the app.<br>Same idea, much less progress bar.</p>
</div>
</section>

<section class="fp-s fp-s4">
<div class="fp-paper fp-tear-b fp-sheet">
<span class="fp-tape fp-tape-blue fp-tape-tl" aria-hidden="true"></span>
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">4</span>Sorry, tokens <span class="fp-stage fp-stage-explore">Exploration</span></h2>
<p class="fp-subhead fp-hand">(or: sketch first, code later)</p>
<p>I asked Claude for whiteboard-style sketches so we could argue about layouts before committing to anything. We refined them, and then Claude went away and built an entire task engine with 52 passing tests.</p>
<p>There was nothing on the screen. I asked it to roll back.</p>
<p>There was nothing wrong with building the logic first. But the interesting problem wasn't how to store and update tasks. It was how it would feel to use three of them. So the screens came first.</p>
<div class="fp-receipt" aria-label="Test results: 52 tests passing, 0 things to look at"><span>✓ 52 tests passing</span><span>✗ 0 things to look at</span></div>
<aside class="fp-margin fp-margin-inline"><b>Design note · sketching and uncertainty</b>Rough sketches keep decisions open (Buxton, 2007). I borrowed the spirit of Sprint (Knapp et al., 2016), not a formal five-day sprint. Code is cheap now; the right interaction still isn't obvious. The tests weren't wrong, they just answered a different question from the one I had.</aside>
</div>
</div>
<div class="fp-pair">
<figure class="fp-sk fp-sk-a"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-sketch-a-pond-screen.png" width="345" height="635" loading="lazy" alt="Whiteboard sketch of a phone screen with three lily pads scattered down it, each with a tick box and task name."><figcaption class="fp-hand">A: the pond is the screen</figcaption></figure>
<figure class="fp-sk fp-sk-b"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-sketch-b-cover-triangle.png" width="362" height="635" loading="lazy" alt="A second whiteboard sketch where the pads sit inside one large blue oval, two at the back and one larger at the front."><figcaption class="fp-hand">B: the cover triangle</figcaption></figure>
<p class="fp-anno fp-pair-anno"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the app grew from A. B is still in the notebook.</p>
</div>
</section>

<section class="fp-s fp-s5">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">5</span>Nine buttons. For three frogs. <span class="fp-stage fp-stage-explore">Exploration</span></h2>
<p>The concept gave every Big Frog a handful of actions. Put the pieces together on one screen and that was nine buttons, tiny and repetitive.</p>
<p>My reaction, roughly: what are we doing here? Just tap the frog and cycle through them like normal adults. Making every action available doesn't mean making every action visible.</p>
<p>Completion had a similar fate. My first idea was to double-tap a frog's name. Claude pointed out that double-tap is the screen reader's own gesture, has no visible cue and is easy to trigger by accident. It was right. Now it's a plain tick box and a visible •••.</p>
<aside class="fp-margin"><b>Design note · progressive disclosure</b>Fewer controls on screen at once (Krug, 2014), but discoverability still matters. That's why the actions live behind a visible ••• and not a clever hidden gesture.</aside>
</div>
<div class="fp-squeeze">
<figure class="fp-sq-main"><span class="fp-tape fp-tape-blue fp-tape-tl" aria-hidden="true"></span><a href="/assets/images/post_images/threefrogs-sketch-big-frog-squeeze.png" title="Open the full-size sketch"><img src="/assets/images/post_images/threefrogs-sketch-big-frog-squeeze.png" width="1150" height="630" loading="lazy" alt="Three whiteboard sketches of the Today screen: one Big Frog with room to spare, two side by side with stacked buttons, and three squeezed together with tiny buttons."></a></figure>
<figure class="fp-sq-side"><span class="fp-tape fp-tape-yellow fp-tape-tc" aria-hidden="true"></span><img src="/assets/images/post_images/threefrogs-sketch-frog-actions.png" width="275" height="535" loading="lazy" alt="Whiteboard sketch of the actions sheet opened from a long press or the ••• button: Rename, Hop along and Release into the wild."></figure>
<p class="fp-anno fp-sq-anno">the squeeze, in three frames<svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-flat"/></svg></p>
<p class="fp-anno fp-sq-anno2"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the fix: one tap, one sheet</p>
<img class="fp-side-frog" src="/three-frogs/assets/frogs/plain.svg" alt="" width="150" height="109">
</div>
</section>

<aside class="fp-quest">
<div class="fp-paper fp-tear-t fp-quest-in">
<span class="fp-tape fp-tape-yellow fp-tape-tr" aria-hidden="true"></span>
<h3 class="fp-hand">Side quest: how many heads?</h3>
<p>While thinking about what happens if someone collects several Big Frogs, I suggested a double-headed frog. I thought it was funny. Two days later Claude was still worrying about what two heads meant for the layout.</p>
<p class="fp-quote">"Don't worry about 3 or 4 for now, you get caught up on the twin head thing too often it was a funny idea that we can think about later."</p>
<p>Not every idea needs to become a requirement. A joke someone floats is not the same as a rule someone agreed to.</p>
</div>
<svg class="fp-twin" viewBox="0 0 160 90" aria-label="A doodle of a frog with two heads"><g color="#2f7d4a"><use href="#fp-dfrog" x="0" y="8" width="95" height="68"/><use href="#fp-dfrog-s" x="62" y="2" width="95" height="68"/></g></svg>
</aside>

<section class="fp-s fp-s6">
<div class="fp-band">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">6</span>Deadpan, on purpose <span class="fp-stage fp-stage-concept">Concept</span> <span class="fp-stage fp-stage-explore">Exploration</span></h2>
<p>Deadpan was in the brief from the start: a Big Frog that makes an unfinished task hard to ignore without making you feel terrible. The exploration was how deadpan, and how to draw it. Smaller frogs are happy. Completed frogs are content, though not <em>that</em> content:</p>
<p class="fp-quote">He looks TOO content, give it a gentler smile.</p>
</div>
<figure class="fp-looks"><span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span><a href="/assets/images/post_images/threefrogs-sketch-big-frog-looks.png" title="Open the full-size sketch"><img src="/assets/images/post_images/threefrogs-sketch-big-frog-looks.png" width="1150" height="520" loading="lazy" alt="Four sketches of a large straight-faced frog: heavy lids, huge eyes with tiny pupils, extra wide with a double chin, and wearing a lily pad as a hat."></a><figcaption class="fp-hand">Four ways to be unimpressed.</figcaption></figure>
<div class="fp-crown">
<div class="fp-crown-text">
<h3 class="fp-hand">His royal highness</h3>
<p>The concept said a bonus frog should be golden or otherwise distinctive. I tried a crown. It looked funny, but did it say "bonus"? After trying the alternatives on my phone, I went with the sparkle. The monarchy was abolished.</p>
<aside class="fp-margin"><b>Design note · signifiers</b>A funny crown isn't the same as a clear marker (Norman, 2013). A design judgement, not a tested finding.</aside>
</div>
<figure class="fp-markers"><img src="/assets/images/post_images/threefrogs-bonus-markers.png" width="1080" height="340" loading="lazy" alt="Five bonus-frog marker options: a star, a question mark, a sparkle, a sprout and a crown marked as rejected."><svg class="fp-ring-r fp-ring-spark" aria-hidden="true"><use href="#fp-ring"/></svg><p class="fp-anno fp-spark-anno"><svg class="fp-arr" aria-hidden="true"><use href="#fp-arr-curl"/></svg>the artwork preferred the star.<br>My phone voted sparkle.</p></figure>
</div>
</div>
</section>

<section class="fp-s fp-s7">
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">7</span>Actually, they are frogs <span class="fp-stage fp-stage-explore">Exploration</span></h2>
<p>Getting a frog to swim away was surprisingly hard. My feedback along the way:</p>
<ul class="fp-feedback">
<li class="fp-fb1">"Their rings make em look like ufos."</li>
<li class="fp-fb2">"The frog basically looks like it gets sucked down a plughole."</li>
<li class="fp-fb3">"Actually they are frogs, they should just sink into their rings."</li>
</ul>
<p>It now sinks on purpose, the water settles and an empty pad fades back in. Every move has to say what it means, and none of them should be dramatic. Releasing a task, for instance: <em>"it should not tumble, wind just blows the lilypad gently."</em></p>
<aside class="fp-margin"><b>Design note · mapping and feedback</b>Right means later, so Hop along goes right and Release drifts the other way (Norman, 2013). That mapping isn't universal; I'd revisit it for right-to-left languages. The animation should explain what happened, not just decorate it.</aside>
</div>
<div class="fp-moves" role="group" aria-label="The four moves">
<div class="fp-mv fp-mv-centre"><img class="fp-mv-pad" src="/three-frogs/assets/frogs/pad.svg" alt=""><img class="fp-mv-frog" src="/three-frogs/assets/frogs/plain.svg" alt=""></div>
<p class="fp-mv fp-mv-r fp-hand"><b>Hop along</b> →<br>towards tomorrow</p>
<p class="fp-mv fp-mv-l fp-hand">← <b>Release</b><br>a gentle breeze</p>
<p class="fp-mv fp-mv-d fp-hand">↓ <b>Swim away</b><br>sinks below the surface</p>
<p class="fp-mv fp-mv-t fp-hand"><b>Tick</b><br>a hop into the pond</p>
</div>
</section>

<section class="fp-s fp-s8">
<div class="fp-text fp-s8-text">
<h2 class="fp-h"><span class="fp-num">8</span>From atoms to amphibians <span class="fp-stage fp-stage-build">Built &amp; tested</span></h2>
<p>I used to teach Atomic Design, so I built a developer-only gallery where I could look at frogs, lily pads and expressions one at a time before seeing how they behaved together. It turned out to be one of the most useful things in the project.</p>
<p>The loop was always the same: try it in the browser, try it on my phone, change it, repeat. Eventually I was installing real builds and using the app throughout my day. The phone told me things the browser never did. The first frogspawn, for instance: <em>"Those are eyeballs."</em> They were supposed to be eggs. Moving on.</p>
</div>
<ol class="fp-loop">
<li class="fp-lp1"><b>Sketch &amp; discuss</b>explore the interaction</li>
<li class="fp-lp2"><b>Build one feature</b>keep the scope small</li>
<li class="fp-lp3"><b>Browser prototype</b>rapid feedback</li>
<li class="fp-lp4"><b>Expo on my phone</b>touch, motion, layout</li>
<li class="fp-lp5"><b>Installed build</b>use it in everyday life</li>
</ol>
<p class="fp-hand fp-loop-back"><span>reflect, revise, repeat</span></p>
<div class="fp-eyeballs" aria-hidden="true">
<svg viewBox="0 0 120 70"><g color="#2f7d4a"><use href="#fp-dpad" x="10" y="38" width="100" height="30"/></g><g fill="#fffdf5" stroke="#2f3b4c" stroke-width="2.6"><circle cx="48" cy="38" r="10"/><circle cx="66" cy="33" r="10"/><circle cx="82" cy="39" r="10"/></g><g fill="#2f3b4c"><circle cx="50" cy="40" r="4"/><circle cx="68" cy="35" r="4"/><circle cx="84" cy="41" r="4"/></g></svg>
<p class="fp-anno">eggs? eyeballs.<br>(drawn from memory)</p>
</div>
<aside class="fp-margin fp-s8-margin"><b>Design note · component-led prototyping</b>Atomic Design (Frost, 2016) gave me a way to judge small things in isolation. The gallery was an aid to exploring, not a substitute for testing the assembled app.</aside>
</section>

<section class="fp-s fp-s9">
<div class="fp-split">
<div class="fp-split-a" aria-hidden="true"><p class="fp-hand">what you see</p><div class="fp-mini-pond"><img src="/three-frogs/assets/frogs/plain.svg" alt=""><img src="/three-frogs/assets/frogs/big.svg" alt=""></div></div>
<div class="fp-paper fp-lined fp-tear-r fp-split-b" aria-hidden="true"><p class="fp-hand">what's underneath</p><ul><li>☐ Sort out the bills</li><li>☑ Food shop</li><li>☐ Go for a run</li></ul></div>
</div>
<div class="fp-text">
<h2 class="fp-h"><span class="fp-num">9</span>It's just a to-do list <span class="fp-stage fp-stage-build">Built &amp; tested</span></h2>
<p>I'd spent days stopping Three Frogs from looking like a to-do list. Then we got to the database, and the frogs had moved in there too. It took three attempts to make it boring enough.</p>
<p class="fp-quote">No I think it is still incorrect. I believe you are getting the metaphor and db model mixed up.</p>
<p>The interface can be a pond full of frogs. The database doesn't have to be. Underneath, the rules are plain, typed and tested: 261 tests at the last count, written in the words of the requirements they check.</p>
<aside class="fp-margin"><b>Design note · separation of concerns</b>The metaphor lives in the interaction layer. Keeping storage boring makes task state and history easier to reason about, and the pond can change without dragging the database along.</aside>
</div>
</section>

<section class="fp-s fp-s10">
<div class="fp-text fp-s10-intro">
<h2 class="fp-h"><span class="fp-num">10</span>What my phone told me <span class="fp-stage fp-stage-build">Built &amp; tested</span></h2>
<p>Using the app every day turned up things the logic never would.</p>
</div>
<div class="fp-board">
<div class="fp-note fp-n1">
<span class="fp-pin" aria-hidden="true"></span>
<h3 class="fp-hand">"Go enjoy your day!"</h3>
<img src="/assets/images/post_images/threefrogs-sketch-guilt-free.png" width="315" height="600" loading="lazy" alt="Whiteboard sketch of the all-done screen reading 'You've done enough. Go enjoy your day!'">
<p>This was straight from the concept. But if it's a 9 to 5 and you finish at noon, you are not heading home. Now: <b>"You've done enough. Anything else today is a bonus."</b></p>
</div>
<div class="fp-note fp-n2">
<span class="fp-pin" aria-hidden="true"></span>
<h3 class="fp-hand">Accidentally unproductive</h3>
<p>I kept ticking and unticking tasks just to watch the frogs jump. Concerning behaviour for someone designing a productivity app. Play shouldn't change the task record. Separating the two is still on my list.</p>
</div>
<div class="fp-phone fp-board-phone"><img src="/three-frogs/assets/videos/lake.jpg" width="590" height="1344" loading="lazy" alt="The Lake screen of the app, listing completed frogs by day."></div>
<div class="fp-note fp-n3">
<span class="fp-pin" aria-hidden="true"></span>
<h3 class="fp-hand">Waiting off the pond</h3>
<p>Undo, with three Big Frogs already on the pond. The obvious message was "no room to bring it back". I'd rather accommodate a correction than refuse it, so the frog waits off the pond until a place frees up. Claude asked whether that was meant to be a real mechanic. <b>"Make it a mechanic."</b></p>
</div>
<div class="fp-note fp-n4">
<span class="fp-pin" aria-hidden="true"></span>
<h3 class="fp-hand">Frogs, optionally</h3>
<p>Not everyone wants the metaphor. A setting swaps the frog verbs for plain ones: Hop along becomes <i>Skip task today</i>, Release into the wild becomes <i>Remove</i>. The humour can be switched off without losing a single feature.</p>
</div>
<svg class="fp-arr fp-bd-a1" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
<svg class="fp-arr fp-bd-a2" aria-hidden="true"><use href="#fp-arr-flat"/></svg>
</div>
<aside class="fp-margin fp-s10-margin"><b>Design note · reflective practice</b>This is me using my own app (Schön, 1983), which is not evidence about anyone else. Screen reader and large-text testing are still outstanding.</aside>
</section>

<section class="fp-finale">
<div class="fp-finale-frogs" aria-hidden="true"><img src="/three-frogs/assets/frogs/plain.svg" alt=""><img src="/three-frogs/assets/frogs/big.svg" alt=""><img src="/three-frogs/assets/frogs/plain.svg" alt=""></div>
<div class="fp-paper fp-tear-t fp-tear-b fp-finale-sheet">
<span class="fp-tape fp-tape-blue fp-tape-tc" aria-hidden="true"></span>
<h2 class="fp-h fp-h-hand">What I take from this</h2>
<ul class="fp-ticks">
<li>A limit only works if you can see it. Hence three pads.</li>
<li>Funny isn't enough. It has to communicate as well.</li>
<li>Test it where it lives: on the phone, across a real day.</li>
<li>Not every idea needs to become a requirement.</li>
</ul>
<p>Three Frogs is now in closed testing. The thirteen days since 27 November have been a lot of questioning requirements, throwing away code, changing my mind and having extremely serious conversations about frogs. Claude challenged some of my ideas and I challenged plenty of its. Sometimes we were both wrong.</p>
<p>Everything above comes from building it and using it myself, which makes it a starting point, not evidence that it works for you. There's still plenty to learn from people who aren't me. But I've thoroughly enjoyed designing something that takes being silly quite seriously.</p>
<p class="fp-hand fp-last">The lily pad still hasn't grown.</p>
<p class="fp-cta"><a class="fp-button" href="/three-frogs/">Meet Three Frogs</a></p>
<details class="fp-reading">
<summary>Further reading</summary>
<ul>
<li>Buxton, B. (2007). <i>Sketching User Experiences</i>. Morgan Kaufmann.</li>
<li>Frost, B. (2016). <i>Atomic Design</i>.</li>
<li>Knapp, J., Zeratsky, J. and Kowitz, B. (2016). <i>Sprint</i>. Simon &amp; Schuster.</li>
<li>Krug, S. (2014). <i>Don't Make Me Think, Revisited</i>. New Riders.</li>
<li>Norman, D. A. (2013). <i>The Design of Everyday Things</i>, revised edition. Basic Books.</li>
<li>Schön, D. A. (1983). <i>The Reflective Practitioner</i>. Basic Books.</li>
</ul>
</details>
</div>
</section>
