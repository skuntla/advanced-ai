# Enterprise Claude Architect — independent CCAR-P preparation

A **dependency-free, portable static course site** designed to collect original lessons as they are completed in conversation, version them in GitHub, and eventually hand them to the AI Bytes website coding agent for integration.

This is **independent educational material**. It is not an Anthropic-endorsed course, a copy of private partner materials, or an official practice exam.

## Current state

- **One fully written lesson**: [Domain 1 / Lesson 1: Translate business problems into Claude-based AI solutions](lessons/01-01.html).
- All **38 lesson slots** mapped to seven domains in [`content/course-outline.json`](content/course-outline.json). Remaining 37 slots are **planned**, not written or completed.
- Lesson 1 includes detailed explanations, diagrams, source references, comparison tables, synthetic banking case study, interactive business-value calculator, browser-saved architecture worksheet, exported proposal, six original practice questions with scoring and rationales, and progress tracking.
- No authentication, network requests, data collection, subscription, or external runtime dependencies. The interactive state is only stored in the browser's `localStorage`.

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
lessons/01-01.html              Published full lesson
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