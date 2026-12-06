# Appending lessons without rebuilding the website

## Editorial contract

Every published lesson should contain: objective and prerequisite; business scenario and driving problem; first-principles explanation; alternative design patterns and trade-offs; worked example; architecture diagram or trace; failure scenarios; independent validation; hands-on exercise; original practice questions with explanations; authoritative references; and an honest progress signal.

## File conventions

- Course overview: `index.html`.
- Lesson file: `lessons/XX-YY.html` where `XX` is two-digit domain and `YY` two-digit lesson within that domain.
- Manifest: `content/course-outline.json`, with explicit `status=published` only once the lesson is complete.
- Site-wide styling: `assets/styles.css`; Domain 1 additions: `assets/domain1.css`.
- Reusable behavior: `assets/app.js` (Lesson 1) and `assets/domain1.js` (Lessons 2–6 and overview progress). Namespace local state by unique lesson ID; do not upload students' local notes.

## Adding one lesson

1. For Domain 1, use `lessons/01-02.html`–`lessons/01-06.html` as the template for future static chapters; preserve the source content, sidebar, interaction semantics, responsive styles, and attribution.
2. Replace lesson content with a complete, evidence-checked original standalone teaching chapter.
3. Write exercises and quiz answers; verify them separately. Do not claim exam authenticity or use confidential exam-bank items.
4. Update the corresponding record in `course-outline.json` and overview hyperlink in `index.html`; keep all other lessons marked planned.
5. Ensure new JS state storage keys do not conflict with existing lessons.
6. Run `python3 tests/check_site.py` and browser-test at desktop/mobile widths. Domain 1 interactive UI is in `assets/domain1.js` and `assets/domain1.css`; it stores each lesson's notes and quiz answers by a distinct lesson key.
7. Commit the changed files. Do not alter the separate 27-domain `advanced-ai` taxonomy merely to add certification lessons.

## Content and rights

This repository contains independent teaching content. Avoid copying any confidential partner training pages, certification questions, or proprietary figures. It may name and paraphrase public/authorized exam objectives for navigation. If the current exam guide is updated, record the version and re-evaluate which objectives are covered.