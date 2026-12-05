# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One person: the owner, a Spanish speaker (Chile) who studies English on their own, in short daily sessions on desktop or phone. The same person built and uses Michi, the sibling app for Japanese, and judges Path against it.

## Product Purpose

Teach English from Spanish by explaining each grammar rule before asking for it, practising it in isolation, then inside sentences, then in the learner's own words. Success is that the learner understands why an answer is right, not that they guessed it, and comes back the next day.

## Positioning

A grammar-first path written for Spanish speakers: explanations name the mistakes a Spanish speaker makes (dropping the subject, the missing *a* before a job, *not* before the verb), and the answer checker accepts contracted and full forms and points at the word that failed. It is the Michi engine with English content.

## Operating Context

Study happens in short sessions (a lesson is 15–20 minutes, split into parts of about five). The learner reads explanations, answers exercises with the keyboard (1–4 for options, Enter to check), listens through the browser's English voices, reviews words on a spaced schedule and reads graded texts. Progress lives in the browser and moves between devices with an export code.

## Capabilities and Constraints

- Static site: plain HTML, CSS and JavaScript modules, no dependencies and no build step. Content lives in `js/data/` and is checked by `tools/validate.mjs`.
- Screens: profile picker, path (units and lessons), lesson player, unit test, review (vocabulary and grammar), readings list and reader, my words, profile and settings, method.
- The full A1–A2 path is written: 16 units, 56 lessons, about 620 words and 20 graded readings (see `docs/PLAN.md`).
- Speech uses pre-generated Kokoro audio (voices Heart and Fenrir, chosen by the owner by ear; misaki phonemes), falling back to the browser's speech synthesis.
- Published on GitHub Pages: https://benf29.github.io/english-path/

## Brand Commitments

- Name: Path. Main colour: blue (chosen by the owner on 2026-12-04, replacing Michi's orange).
- Kept by the owner in the 2026-12-04 redesign: the zigzag lesson path, XP with streak and daily goal, automatic dark mode, and emoji profile avatars chosen by the learner.
- Interface language: Spanish, with UI labels that switch to English as their words are learned.

## Evidence on Hand

No testimonials, user numbers or metrics exist; none may be invented.

## Product Principles

- Explain before asking: never request a form the lesson has not shown how to build.
- Feedback teaches: every answer says why, and a wrong written answer marks the word that failed.
- Sober over gamified: the owner finds Duolingo-style drilling and decoration boring; reward is understanding and steady progress.
- Short sessions, clean exits: progress is saved at every part so stopping is always safe.
