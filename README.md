# Training Plan Quick Builder

A tiny static web app that generates a personalized weekly strength training plan from five simple choices: goal, experience level, days per week, equipment, and session duration.

## What it does

Pick your goal (strength, muscle gain, fat loss, general fitness), experience level, training days (2-5), equipment (full gym, dumbbells, bodyweight), and session length. Click **Generate plan** to get one card per training day, each with a session focus, 4-5 exercises with sets/reps, a rest recommendation, and short progression guidance. Use **Copy plan** to copy the whole plan as plain text.

All plan logic is deterministic, rule-based JavaScript — no AI API calls, no backend, no database.

## How to run it

Just open `index.html` in any modern browser. No build step, no install, no server required.

## How to publish with GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Save — the app will be live at `https://<username>.github.io/<repo>/` within a minute or two.

## Design and scope decisions

- **Plain HTML/CSS/JS only** — no framework, bundler, or package manager, per the exercise constraints. Everything runs directly from the filesystem or a static host.
- **Rule-based plan generation** — day splits (full body / upper-lower / push-pull) and exercise selection are looked up from static tables keyed by days-per-week and equipment, so results are deterministic and reproducible.
- **Goal and experience shape volume, not exercise choice** — sets scale down for beginners and up for advanced lifters; rep ranges and rest periods shift by goal (strength = low reps/long rest, muscle gain = moderate reps/moderate rest, fat loss = higher reps/short rest plus an optional finisher).
- **Session duration trims the exercise list** rather than changing exercise selection logic, keeping shorter sessions realistic.
- **One accent color** (orange) on a neutral off-white background, generous spacing, and system fonts for a clean, professional look without custom assets.
- **Accessibility** — all inputs have associated `<label>` elements, focus states are clearly visible, and the plan output uses `aria-live` so generated content is announced to screen readers.
