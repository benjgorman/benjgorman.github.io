---
layout: post
date: 2026-12-12
title: "Beyond the Output: Designing AI for Learning"
standfirst: "Higher education doesn’t have an AI problem. It has an output-generation problem."
excerpt: "What would it take for AI to make understanding more rewarding than simply getting an answer?"
description: "Dr Ben Gorman on assessment redesign, software engineering teaching and a concept for learning-aware AI assistance."
script: /assets/js/learning-demo.js
---

We have been rewarding outputs for decades: essays, reports, code, videos, dissertations. We assess the thing a student hands in and infer the learning behind it.

That inference was never safe. Producing something impressive has never guaranteed understanding. Generative AI makes the gap much harder to ignore, because an impressive output is now easy to come by.

## Changing what we assess

If the final output can’t carry the whole judgement, we need to look at more than the output. I think of this as two lanes:

- **Secure assessments**, such as exams and vivas, where students demonstrate their understanding independently, without AI.
- **Open assessments**, where AI use is permitted, but we fundamentally rethink what we award marks for.

Simply permitting AI in coursework is not assessment redesign. In the open lane, more of the marks need to go to understanding, decision-making, critical evaluation and justification, rather than just the quality of the final output.

Two examples from where I teach:

- **Across the School:** half of the assessment for the final-year dissertation is now a presentation or viva-style evaluation.
- **In my Software Engineering unit:** students demonstrate their architecture, implementation decisions, user experience and engineering judgement, and we assess those as a whole.

The output still matters. It just isn’t enough.

## What are our students telling us?

I ran an exploratory poll with my Level 5 Software Engineering students. These are their mean ratings, from 1 (strongly disagree) to 5 (strongly agree):

| Statement | Mean |
|---|---|
| I’ve accepted code suggested by AI because it worked, rather than because I understood what it was doing. | 2.9 |
| Understanding JavaScript fundamentals makes me more confident using AI to help with React development. | 3.2 |
| I feel better equipped to spot mistakes or problems in AI-generated React code now that I understand the fundamentals. | 3.4 |

*Exploratory Mentimeter poll, 20 October 2026, with 58–69 responses per question. These are self-reported perceptions, not a measure of what students can do.*

## Same AI, similar output, different understanding

Picture two students using the same AI tool and handing in much the same piece of software.

For one without the foundations, AI helps to produce the output. The open question is whether they can explain it, evaluate it or improve it.

For one with the foundations, AI speeds up the production of something they can explain, evaluate and improve.

That second student is the one we want: someone who can look at what AI produces, challenge it and make it better.

## What if the assistant helped with this?

Much of the discussion is about what teachers and universities should change. I’m also interested in what the tool could change.

What if an AI assistant noticed when a student was repeatedly handing over a skill they were supposed to be developing, and adapted its help to build understanding, rather than generating one more answer?

## Borrowing from game design

Good games keep us playing by balancing challenge with ability. As our skills develop, the challenge develops with them.

An assistant could work the same way: less answer generation, more guided challenges, feedback and progression. The reward isn’t completing the task. It’s mastering it.

## Try the concept

Here is a small version of the idea. A student has asked for help with a React component, not for the first time. Choose how you would like to be helped.

{% include learning_demo.html %}

Two things matter to me in this design. The support lives in the everyday conversation, not in a separate study mode that a student has to remember to switch on. And the answer is still there for the asking: the learner chooses.

## Won’t students just skip it?

Some will, some of the time. Students will always find shortcuts. But games have always had cheats, and players still choose the challenge.

That leaves me with the question I care most about: **can we design AI experiences that make developing understanding more rewarding than simply producing the answer?**

## The slides

{% include slide_viewer.html deck="beyond-the-output" %}

<p class="slides-note">Use the buttons, swipe, or select the slides and use the arrow keys. For a copy of the slides, {% include email.html label="email me" %}.</p>

---

*Adapted from a talk for the Google for Education Higher Education Faculty AI Fellowship. The views are my own. The demonstration is an unofficial concept, not a Google product or feature: it is scripted, uses no AI and stores nothing you choose.*
