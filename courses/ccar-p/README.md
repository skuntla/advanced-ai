# Enterprise Claude Architect — independent CCAR-P preparation

A **dependency-free, portable static course site** designed to collect original lessons as they are completed in conversation, version them in GitHub, and eventually hand them to the AI Bytes website coding agent for integration.

This is **independent educational material**. It is not an Anthropic-endorsed course, a copy of private partner materials, or an official practice exam.

## Visual-first teaching standard and design language

- **Lesson 1 — Learn → See → Explore → Explain:** Every chapter now opens with a four-stage, learner-controlled visual walkthrough, an optional browser text-to-speech explanation with selectable speed, full written transcript, clear takeaways, and an explicit question to test understanding. A **teach-back** prompt asks learners to explain the idea in their own words and compare against both everyday and architect-level examples. A transparent, learner-controlled three-criterion rubric supports self-review; it is **not automatic AI grading**.
- **Two independent progress indicators:** one for chapters marked studied and another for explanations a learner has written and self-reviewed. Both persist locally in the same browser. The latter is not certification or verified mastery.
- **Premium visual system:** bright editorial white surfaces, blue/violet accents, subtle multicolor highlights, strong typography, improved focus states, and reduced-motion support. The style is inspired by contemporary high-quality learning products but uses no Google logos or proprietary branding. `assets/academy-polish.css` is applied across the catalog and lesson pages.
- **Teaching files:** `assets/lesson1-teach-content.js`, `assets/lesson1-teacher.js`, and `assets/lesson1-teacher.css`. Optional narration uses the local browser voice; no pre-recorded audio, microphone access, API key, or audio upload is required. Availability/voice quality depends on browser and device.

## Lesson 1 / Topic 1 — Simplified teaching pilot

Only **Topic 1: Start with the business problem** is being redesigned first. Its learner-facing page, `lessons/01/01-problem-framing.html`, now teaches five progressive concepts with detailed prose, one optional thinking question and immediate revealable simple/interview-ready explanations per step. Only one step is visible at a time. There is a single Next action, an unobtrusive Previous action, optional browser narration, and automatic local progress/response persistence. Learners are never required to write, reveal, or pass a quiz to continue. Finishing Topic 1 updates the existing chapter-completion key and proceeds to Topic 2. The complete older lesson remains accessible at `lessons/01/foundation-reference.html`.

This is a **pilot** to review the teaching experience before changing the eight other Lesson 1 chapters or Lesson 2. Assets: `assets/lesson1-topic1-simple.css` and `assets/lesson1-topic1-simple.js`. The previous visual/interview chapter UI and course styling have not been removed from the other chapters. Progress means content visited, not a graded mastery claim.

## Domain 1 quality upgrade — one lesson at a time

- **Lesson 1: Architect Mastery v2** now has a concise landing dashboard plus **nine short linked chapters** covering problem framing, discovery, architecture selection, trust boundaries, business value, pilot design, two separate original practice assessments (6 + 8 questions), and an exportable architect decision record. The complete prior long-form page—with foundational content, worked examples, six reviewed Q&As, simulations and worksheet—is preserved at `lessons/01/foundation-reference.html` and linked from the dashboard.
- Lesson 1 reuses the original `assets/lesson1-mastery.js` / `.css` and `assets/app.js` for existing exercises and quiz-answer persistence; `assets/lesson1-course.js` / `.css` add independent nine-chapter progress and click-through diagrams. It is a static site with browser-local storage; user drafts and scores are not sent to GitHub.
- **Lesson 2: Architect Mastery v3 — interview-ready pedagogy:** Each of eight short chapters has a four-step guided explanation with text transcript, optional browser Listen narration and speed control, synchronized moving architecture timeline, a teach-back exercise with clear and technical model answers, and a 90-second interview question with a probing follow-up. A three-part rubric offers learner self-review—not automatic AI grading. The original six-stage animated request journey, authorization simulation, context inspector, output checks, latency waterfall, ten-question quiz, exportable ADR and 12-test Python lab are all preserved. Progress is tracked separately for reading, self-explained concepts and interview rehearsal; all answers stay in browser-local storage. Supporting assets: `assets/lesson2-teach-content.js`, `assets/lesson2-teacher.js`, `assets/lesson2-teacher.css` (plus shared `lesson1-teacher.css`). No voice recording or API key required.
- **Lesson 2: Architect Mastery v2** is organized as a short dashboard plus **eight small linked chapters**, not one long page. It adds an animated request journey with fault injection, identity/ACL simulator, context assembly exercise, output-validation sandbox, adjustable latency waterfall, feedback triage, an executable Python reference with 12 fault/permission tests, ten advanced practice questions, a six-field exportable architecture review, and cross-page browser-local progress. Original Lesson 2 source is preserved at `lessons/02/foundation-reference.html`. Lessons 3–6 remain at their original published versions until upgraded sequentially.

## Current state

- **All six Domain 1 lessons published**: [Start the complete Solution Design & Architecture pathway](index.html#domain-1), with a full lesson page for each of the six official blueprint objectives.
- All **38 lesson slots** mapped to seven domains in [`content/course-outline.json`](content/course-outline.json). Domain 1's six lessons are **published**, and the remaining 32 slots in Domains 2–7 are **planned**, not yet authored.
- Lesson 1 retains its complete foundational course and has 14 original practice questions. Lesson 2 is now modular with ten new advanced practice questions; its five original foundation questions are preserved in the archived reference page. Lessons 3–6 currently have five questions each. The main learning pathways contain 44 original questions across Domain 1 (14 + 10 + 20). All new lesson responses are browser-local and not synchronized across devices.
- No authentication, application network requests, data collection, subscription, or external runtime dependencies for the static teaching interactions. The interactive state is only stored in the browser's `localStorage`.

## Preview

Simplest: open `index.html` or `lessons/01-01.html` directly in a modern browser.

Optional local server (same directory):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Directory structure

```text
index.html                       Course catalog: 38 slots / 7 domains
assets/styles.css                Responsive styling and print view
assets/app.js                    Interactive calculator, form, quiz, local progress
lessons/01-01.html              Published Lesson 1, with all six curated follow-up explanations
lessons/01-02.html…01-06.html  Published Lessons 2–6, with interactive architecture labs
assets/domain1.css, domain1.js  Browser-side interactive learning components
content/course-outline.json     Machine-readable curriculum metadata
content/LESSON-AUTHORING.md     How to append and publish lessons
tests/check_site.py             Dependency-free structural tests
```

## Publishing workflow

1. Finish a lesson through discussion and architecture exercises.
2. Verify factual claims against current Anthropic primary documentation; preserve uncertainties.
3. Write a *standalone, original* lesson page using the established layout—not a pasted raw chat transcript.
4. Add the new lesson as `lessons/XX-YY.html`, modify that slot in `content/course-outline.json` to `published`, and update the course index link.
5. Test desktop/mobile layouts, accessibility basics, interactivity, references, and examples.
6. Commit a self-contained lesson with an explicit message such as `course(ccar-p): publish domain 1 lesson 2`.
7. Mark learning progress based on the learner's assessment; do not claim mastery just because HTML was published.

## Integration handoff for AI Bytes

The AI Bytes development agent can import pages and styles into a Next.js route, migrate the source into MDX as desired, and replace `localStorage` with authenticated persisted progress if needed. **Keep the existing lesson content and exercise semantics intact.** The `course-outline.json` manifest is a stable machine-readable handoff. Do not copy official proprietary exam items into public pages. User-submitted worksheets are local and must not be silently transmitted during migration.

## Official references

- [Anthropic Partner Academy certification portal](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [Claude Platform Docs](https://platform.claude.com/docs/en/home)
- [Claude Tool Use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)

**Syllabus source:** User-supplied *Claude Certified Architect – Professional Exam Guide, v1.0, effective July 2026*. The guide itself is **not included** in this repository. It is subject to updates; verify before changing the examination coverage statements.