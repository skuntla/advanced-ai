# Domain 1, Lesson 1 — Architecture review notes

This page captures **curated, original study takeaways** from interactive CCAR-P preparation. No private candidate scores, personal assessment history, official partner materials, or actual exam questions are published.

## Q1 — Should a policy Q&A assistant use multiple agents?

**Scenario:** A retail company wants multiple agents for questions about current, searchable shipping policies. External actions are rarely required.

**Recommended first step:** Prototype a *permission-aware retrieval-augmented Claude assistant*, compare it with existing search, and measure quality, user effort, latency, cost, and authorization behavior.

**Why this fits:** The core task is retrieving and explaining authorized information, not open-ended planning or tool execution. Retrieval provides up-to-date sources; Claude can synthesize complex policy language. The system should enforce permissions independently of prompting.

**Why not alternatives?**
- **Multi-agent orchestration:** Additional coordination, complexity, cost, and failure modes are not yet justified by the task.
- **Fine-tuning as a first response:** Does not independently establish policy freshness, document permissions, or traceable evidence.
- **Unrestricted tool/system access:** Unnecessary privileges enlarge the risk surface and conflict with least privilege.

**Important nuance:** An LLM may not be needed at all if ordinary search already satisfies employee needs. Test an AI prototype against a reasonable non-AI baseline before investing further.

**Architecture rule:** *Start with the simplest design that satisfies verified business needs; increase autonomy only when it brings measurable value.*

**Source context:** Uploaded CCAR-P Exam Guide v1.0, Domain 1 (Solution Design & Architecture), objective “Translate business problems into Claude-based AI solutions.” Anthropic reference: https://www.anthropic.com/research/building-effective-agents

**Editorial status:** Reviewed study takeaway; not an official exam answer key. Remaining original practice questions and candidate follow-ups will be appended as they are discussed.
