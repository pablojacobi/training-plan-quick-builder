# Submission Notes

## 1. What I built

A single-page "Training Plan Quick Builder" — a plain HTML/CSS/JS app where you pick a goal, experience level, days per week, equipment, and session duration, then get a deterministic weekly training plan with exercises, sets/reps, rest, and progression tips per day, plus a copy-to-clipboard button.

## 2. My approach

I started from the constraints (no framework, no backend, no AI calls) and designed the data model first: a table of exercises per equipment type, day-split templates per days-per-week option, and small functions that derive sets/reps/rest/progression text from goal and experience. Once the rules were solid, I built the form UI and a render function that turns the generated plan objects into DOM cards, then added copy-to-clipboard and disclaimer text last.

## 3. The AI prompt I used

I asked Claude Code to build the full app end-to-end from a detailed spec (exact tech constraints, form fields, plan rules for each days/goal/experience/equipment combination, design direction, and required README/SUBMISSION content), then verify the result and push it to a public GitHub repo.

## 4. What AI got right

The day-split logic (2 = full body x2, 3 = full/upper/lower, 4 = upper/lower x2, 5 = upper/lower/push/pull/full), the goal-to-rep-range mapping, and the equipment-swapped exercise tables all matched the spec on the first pass. The layout (single accent color, card grid, responsive breakpoints) also came out clean without extra rounds of styling.

## 5. What I reviewed or changed

An existing React/Vite/TypeScript scaffold was already present in the working directory under a similar name; I had it removed and replaced with the required plain HTML/CSS/JS files instead of building on top of it. I also reviewed the generated JS for edge cases (duration trimming, fat-loss finisher only appearing above 30 minutes) and manually exercised the form in a browser to confirm the plan renders correctly and the copy button works before pushing.

## 6. What I would improve next

Given more time, I'd add a print-friendly stylesheet, persist the last selection in `localStorage` so returning users don't have to re-pick options, and expand the exercise tables so repeat weeks can rotate variations instead of always showing the same movements.
