# Milestone 4: A three-question quiz

A simple, responsive HTML, CSS, and JavaScript quiz app that reads the supplied three-question array, displays one question at a time with answer buttons, counts each question only once, gives immediate correct/incorrect feedback, and shows the final score out of three.

## Files
- [index.html](index.html) — Clean semantic markup with progress label, question heading, answer button group, live feedback region (`role="status"`), Next button, and score summary.
- [style.css](style.css) — Readable card layout with spacing, hover/focus states, visual correct/incorrect highlights, and mobile responsiveness.
- [app.js](app.js) — Question rendering using `textContent`, single-answer guard, immediate feedback, unanswered-Next validation, and final score display.
- [PASS-CHECKLIST.md](PASS-CHECKLIST.md) — Verified checklist for all required checks.

## How to run
Open `index.html` in a browser (or serve this folder locally with `python -m http.server`).

## Test results

### 1. All-correct run (`3 / 3`)
- Q1: *Which tag is a heading?* → Selected **h1** → `"Correct!"`
- Q2: *Which language styles a page?* → Selected **CSS** → `"Correct!"`
- Q3: *How many days in a week?* → Selected **7** → `"Correct!"`
- **Result:** `Final score: 3 / 3` displayed immediately after the final answer, and **Next** updated to disabled **Completed**.

### 2. Mixed-answer run (`2 / 3`)
- Q1: *Which tag is a heading?* → Selected **h1** → `"Correct!"`
- Q2: *Which language styles a page?* → Selected **SQL** → `"Incorrect. Correct answer: CSS."` (selected choice highlighted red, correct choice highlighted green)
- Q3: *How many days in a week?* → Selected **7** → `"Correct!"`
- **Result:** `Final score: 2 / 3` displayed immediately after the final answer.

### 3. Boundary / failure checks
- Clicked **Next** before selecting an answer on Q1 → stayed on Q1 and showed `"Please select an answer first."`.
- Clicked additional answer buttons (and re-clicked the selected button) after answering Q1 → all choice buttons were disabled and the `answered` guard prevented the score from changing more than once.

## What I changed
- Formatted and cleaned up `index.html`, `style.css`, and `app.js` from the minified starter files.
- Implemented answer button rendering with `document.createElement('button')` and `textContent`.
- Added single-answer enforcement (`answered` flag + disabling all buttons after selection) and color/text feedback (`Correct!` or `Incorrect. Correct answer: ...`).
- Connected the **Next** button to block advancing until answered, update the label to **Show Score** on the final question, and show `Final score: X / 3` as soon as the final answer is selected.
- Added a `Question X of 3` progress line and responsive card styling.

## One thing I learned
Combining a state flag (`answered`) with disabling the buttons guarantees each question is counted only once while giving the user clear visual feedback that their choice is locked in.
