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

## Q2 — An executive requests a Claude agent because support is slow

**Scenario:** A customer-support executive asks for an AI agent to address slow ticket resolution, without identifying the source of delays.

**Best first action:** Perform structured discovery: map the support workflow, inspect ticket volumes, elapsed handling and waiting time, escalation reasons, repeat contacts, approval dependencies, and baseline service-level results. Define measurable business outcomes before selecting models, agents, or infrastructure.

**Why not alternatives?**
- **Selecting the most capable Claude model:** Model selection is premature without understanding which capabilities, if any, are needed.
- **Building multi-agent orchestration:** There is no evidence yet of a dynamic, multistep reasoning requirement that would justify agent coordination.
- **Buying a vector database:** Retrieval technology will not fix approval delays, staffing constraints, or broken processes if those are the underlying bottlenecks.

**Changed-assumption challenge:** Imagine 70% of support time is spent waiting for managerial approval, while agents already locate relevant policies quickly. A policy chatbot is unlikely to address the dominant delay. First investigate approval routing, authority, staffing, and the possibility of policy-compliant deterministic workflow automation. Decisions that require human approval must remain under approved human authority.

**Architecture rule:** *Diagnose and measure the underlying business bottleneck before prescribing Claude or infrastructure.*

**Exam alignment:** CCAR-P v1.0, Domain 1, Objective 1 — translating business problems into Claude-based AI solutions; this is an original study example, not a live exam question.

## Q3 — Should Claude independently approve flagged financial trades?

**Scenario:** A financial institution wants Claude to interpret complex trading rules and automatically approve every flagged trade, including trades with potential regulatory or financial consequences.

**Recommended initial architecture:** Claude produces **evidence-grounded policy interpretations and recommendations**. Separate deterministic validation and an authorized human or governed approval workflow controls any consequential trade approval and execution. AI output alone does not grant approval authority.

**Why the alternatives are weaker:**
- **A comprehensive prompt** influences model behavior but does not enforce business authorization or eliminate model errors.
- **A more capable model** may improve reasoning quality but does not replace independently enforced authorization, auditability, or compliance safeguards.
- **Removing required approvals** undermines governance and may create regulatory and financial exposure.

### Harder extension — stale governing policy

An AI investigation of a fictional $25 million flagged trade recommends approval with high confidence, but the policy was revised yesterday while the retrieval index still contains the older version.

**Design response:** Verify the governing policy version and provenance before relying on the model recommendation. If freshness cannot be established, stop automated progression, flag the evidence gap, and escalate to authorized reviewers. Model confidence is not proof of document currency or permission to execute.

**Design invariant:** *Intelligence is not authority*. Sensitive operations require enforceable authorization outside the model; unknown or conflicting policy status should fail safely.

**Exam alignment:** Domain 1, Objective 1 (problem-to-solution mapping); related deeper treatment in Domain 3 (authentication/authorization) and Domain 5 (human-in-the-loop validation). This is original study material, not a live certification question.

## Q4 — Does 95% answer accuracy establish business success?

**Scenario:** A policy assistant achieves 95% correct answers, but employees spend almost as much time verifying answers as they previously spent finding answers.

**Best conclusion:** The business-value hypothesis **has not yet been established**. Measure the entire employee workflow, including AI response latency, verification and rework effort, total cost, serious-error rate, escalation, auditability, and operational impact. A single high accuracy number does not prove net productivity or value.

**Why the other options fail:**
- **Declare success from 95% accuracy:** A useful technical measure, not a standalone business outcome.
- **Make accuracy the sole KPI:** Ignores time, cost, errors, risk, and user impact.
- **Introduce more specialized agents:** Adds coordination and maintenance complexity without diagnosing why employees still spend time verifying output.

**Nuance:** The project could still provide material value through fewer consequential errors, stronger records, or auditability. Neither success nor failure can be concluded without quantifying these effects.

**Deeper exercise (fictional):** 10,000 monthly cases; previous handling 8 minutes per case; with AI handling takes 5 minutes plus 2 minutes of verification; serious errors drop from 30 to 5 monthly; loaded staff cost is $60 per hour and AI operating cost is $12,000 per month. Calculate net labor capacity, compare the gross value of time saved to operational costs, and identify what additional evidence is needed to value avoided errors and decide whether to scale.

**Architecture principle:** *Optimize measurable business outcomes, not model metrics in isolation.*

**Blueprint alignment:** Domain 1 (business-value-aligned design), with deeper coverage in Domain 4 (evaluation, testing, optimization). Original study material, not official exam content.
