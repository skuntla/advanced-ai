# Lesson 2 — End-to-End Policy Assistant Reference Lab

**Domain 1 · Objective 2: design the complete input → processing → output → feedback architecture.**

This folder contains an **executable, synthetic, read-only architecture demonstration**, not a bank-grade application. It intentionally uses plain Python and a deterministic offline model by default. No API key, model connection, network call, or external dependency is needed to study the control flow.

## Run it

From this directory:

```sh
python3 policy_pipeline.py
python3 policy_pipeline.py --fault fabricated_citation
python3 policy_pipeline.py --fault stale_index
python3 policy_pipeline.py --fault forged_approval
python3 policy_pipeline.py --fault timeout
python3 policy_pipeline.py --fault access_denied
python3 -m unittest discover -s tests -v
```

### Optional: connect a real Claude model

```sh
python3 -m pip install anthropic
export ANTHROPIC_API_KEY="YOUR_KEY_FROM_A_SECURE_ENVIRONMENT"
export CLAUDE_MODEL="A_MODEL_ID_YOU_HAVE_VERIFIED_IS_AVAILABLE"
python3 policy_pipeline.py --live
```

**Do not commit keys or real financial data.** The real API path may incur usage charges. The code deliberately treats a live Claude response as **untrusted JSON** that must pass the same deterministic validation as the offline model. It uses the documented Python SDK `Anthropic(...).messages.create(...)` interface, but real production deployments should additionally implement authenticated request origins, enterprise secret management, network and timeout policies, rate-limit handling, retries with idempotency, structured output settings, privacy policies, and comprehensive evaluation.

If the model returns malformed JSON or an unsupported structure, the app **escalates** rather than treating the answer as authoritative.

## What happens at each boundary

1. **Input validation**: a test-only identity fixture represents an already authenticated caller. This is **not** a real authentication implementation. A production app must verify sessions and role/tenant context in trusted middleware.
2. **Authorized retrieval**: filter by tenant, region, and roles before exposing snippets to the model. Also require the canonical policy version and valid effective date. Historical and confidential records are excluded.
3. **Model generation**: the offline stub or optional Claude adapter receives **only authorized current evidence** and drafts a *read-only* explanation. No action tools are exposed.
4. **Independent output validation**: verify exact expected response keys, datatypes, citation-ID membership, and `approval_status="NOT_AUTHORIZED"`. Note that **citation membership is not proof that a textual claim is truly supported**.
5. **Approval boundary**: the demo does not implement trade-approval operations. Consequential decisions require separate, accountable human authorization.
6. **Trace**: stage names, coarse outcomes, timings, and harmless error categories can be logged without raw prompts, keys, or policy text. The trace supports diagnosis but is not a full production observability system.
7. **Feedback**: the *lesson* describes how reviewed mistakes become versioned evaluation cases; this demo does not auto-train models or upload student data.

### Fault injection matrix

| CLI option | Expected result | What it teaches |
|---|---|---|
| default | `REVIEW_REQUIRED` | Clear, evidence-backed read-only answer |
| `--fault stale_index` | `ESCALATED` | A stale document must not reach Claude |
| `--fault fabricated_citation` | `ESCALATED` | Model-provided citation IDs need independent checking |
| `--fault forged_approval` | `ESCALATED` | Approval authority cannot come from model text |
| `--fault timeout` | `ESCALATED` | Failure path and bounded-response behavior |
| `--fault access_denied` | `ESCALATED` | Identity/tenant enforcement outside the model |

All data, case names, policy excerpts, and roles are invented for training.

## Important limits

- The identity source is a **test fixture**, not authentication. Do not copy it into production.
- Policy index is an in-memory list and "canonical version" is a trusted application configuration, not a full document lifecycle.
- Citation membership is a necessary but **insufficient** factual-grounding control.
- No exposure of write tools means Claude cannot approve a trade **through this program**; a real system must also enforce permissions at downstream services and investigate any other action paths.
- The offline stub cannot estimate Claude quality, actual cost, runtime latency, hallucination rates, or security posture.
- Synthetic unit tests cannot prove a system has zero future failures.
- The demo has no UI, persistence, concurrency controls, real observability exporter, PII-retention policy, or actual evaluation dataset. These are next engineering steps, not silently assumed capabilities.

## Challenge extensions

1. Implement a fake document refresh that accidentally leaves stale and current versions in the same index. Add a test proving canonical version selection.
2. Add an independent **claim-to-source** factual grader; compare it with the simple citation-ID membership validator.
3. Design an authorization test matrix covering tenant, desk, region, role, and document effective date.
4. Create a privacy-respecting trace format with request/correlation IDs and per-stage latency.
5. Write a pilot evaluation specification covering grounded accuracy, unresolved questions, human verification minutes, latency percentiles, costs, and failure categories.

## Official references

- [Claude Python SDK](https://platform.claude.com/docs/en/api/python/messages/create)
- [Claude tool-use boundaries](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Structured output options](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Claude evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)

*Independent educational work; not Anthropic-endorsed or official certification content.*
