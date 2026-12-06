/* Claude Architect Academy — original modular guided teaching scripts.
   Synthetic scenarios. Narration is text-first with optional native browser voice.
   No API requests, telemetry or external content. */
window.L1_TEACH_CONTENT = Object.freeze({
problem:{
 headline:"From a symptom to a real business problem",goal:"Explain why a request for AI is not yet an architecture requirement.",
 steps:[
  {tag:"THE REQUEST",title:"The sponsor asks for agents",narration:"A bank says it handles thirty thousand trade exceptions every month and wants Claude agents to automate eighty percent. That tells us what the sponsor wants to buy, but not what is actually slowing employees down.",insight:"Volume is not a root cause. Eighty percent has no defined eligibility or meaning.",probe:"What exactly does automated mean?"},
  {tag:"INVESTIGATE",title:"Find the hidden bottleneck",narration:"Watch real cases being handled. Some people wait for a delayed feed. Others repeat exact checks. Others interpret long policies. These problems demand different solutions.",insight:"Separate wait time, hands-on work, errors, review time and required approvals.",probe:"Where does avoidable time go?"},
  {tag:"COMPARE",title:"Match the intervention",narration:"A late data feed needs a better integration. Stable calculations belong in software. Varied policy interpretation may benefit from Claude. You do not need a large agent team to fix every category.",insight:"An excellent architect sometimes recommends a non-AI fix.",probe:"What is the simplest adequate solution?"},
  {tag:"PROVE",title:"Measure a real outcome",narration:"A pilot must show less total analyst work, acceptable risk and correct decisions after verification. A beautiful demo or high model accuracy alone is not evidence of business value.",insight:"Define baseline, eligible cases, ownership, quality and a stop condition.",probe:"What evidence would make you change course?"}
 ],
 teach:"Explain to a COO why “automate 80% with Claude agents” is not a complete problem statement.",
 cues:["Distinguish the business symptom from the real cause.","Name one credible non-AI alternative.","Define a measurable outcome and who retains approval rights."],
 exampleSimple:"Many cases don't tell us where the delay comes from. First measure whether people are waiting for data, doing exact checks, or reading complicated policies. Fix each cause with the simplest tool and prove the result without removing mandatory human approvals.",
 exampleArchitect:"Treat the proposed 80% automation as an unvalidated target. Segment the workload, establish observed bottlenecks and action constraints, compare deterministic remediation against bounded Claude synthesis, then pilot on a defined eligible denominator with end-to-end quality, effort, cost and safety gates."
},
discovery:{
 headline:"Ask questions that can change the design",goal:"Teach someone why discovery must involve multiple stakeholders and evidence.",
 steps:[
  {tag:"STAKEHOLDERS",title:"Talk to the people doing the work",narration:"The executive knows the business priority. Analysts know the daily frustrations. Data owners know source quality. Compliance knows which decisions require approval. A single meeting rarely reveals the whole system.",insight:"Different stakeholders provide different, sometimes contradictory, evidence.",probe:"Whose voice is missing?"},
  {tag:"OBSERVE",title:"Follow a real case",narration:"Observe a case from arrival through resolution. Count research, waiting, checking, escalation and rework time. Do not assume that generating a faster summary eliminates the total delay.",insight:"Measure the complete workflow, not just the AI-sized task.",probe:"Which numbers are observed rather than guessed?"},
  {tag:"BOUNDARIES",title:"Check data and action rights",narration:"Ask which documents are current and who may see them. Ask what the AI can suggest and which operations only trusted software or authorized reviewers may perform.",insight:"A technically correct answer can still violate data permissions.",probe:"What must never be automated?"},
  {tag:"HYPOTHESIS",title:"Turn unknowns into experiments",narration:"Separate measured facts from stakeholder claims and hypotheses. Define which pilot outcome would support a Claude solution and what result would cause a switch to a simpler non-AI option.",insight:"A discovery finding should be capable of changing the design.",probe:"What evidence would falsify your recommendation?"}
 ],
 teach:"Explain why you interview analysts, data owners and compliance before designing the Claude solution.",
 cues:["Identify three distinct stakeholder perspectives.","Explain why observing the current workflow matters.","Show how source access or approval requirements change architecture."],
 exampleSimple:"The manager describes the goal, but the people doing the work show where time is lost. Data owners know if the documents can be trusted, and compliance knows what must remain under human control. Without all three, we could build the wrong tool.",
 exampleArchitect:"Triangulate sponsor goals with observed task decomposition, source provenance, role-based authorization and regulatory decision boundaries. Convert unresolved assumptions into representative, falsifiable pilot hypotheses with an explicit baseline."
},
patterns:{
 headline:"Choose code, retrieval, a workflow or an agent",goal:"Explain when Claude is useful and when simpler engineering wins.",
 steps:[
  {tag:"EXACT",title:"Use code for exact operations",narration:"If a calculation follows a stable formula or an API already provides an exact result, use normal software. A language model adds uncertainty to a job that already has a reliable answer.",insight:"Deterministic facts, arithmetic and permissions stay in tested services.",probe:"Is the correct answer precisely defined?"},
  {tag:"LANGUAGE",title:"Use Claude for interpretation",narration:"When analysts must read varied policy wording and combine sources into a clear explanation, Claude may help. Retrieve current, permitted sources first and insist on citations and review.",insight:"Permission-aware RAG grounds language reasoning in authorized evidence.",probe:"Can we verify the source?"},
  {tag:"WORKFLOW",title:"Keep predictable steps in code",narration:"If the process always follows the same stages, application code should control them. Claude can perform one interpretation step while routing, validation and approvals remain explicit.",insight:"A workflow may contain Claude without granting it control of the whole process.",probe:"Who decides the next step?"},
  {tag:"AUTONOMY",title:"Add agents only when justified",narration:"When the investigation path cannot be known upfront, a bounded agent might choose diagnostic tools. It also adds latency, cost and failure opportunities. Prove its value against a simpler baseline.",insight:"Autonomy must earn its complexity and remain permissioned.",probe:"What measurable advantage requires an agent?"}
 ],
 teach:"Explain how you decide between deterministic code, RAG, a fixed workflow and an autonomous agent.",
 cues:["Contrast exact computation with natural-language interpretation.","Explain control-flow ownership in workflow versus agent.","State why unnecessary autonomy adds cost or risk."],
 exampleSimple:"Use code to do exact calculations. Use Claude with approved documents to explain complicated wording. If the steps are known, a workflow should control them. Use an agent only when the system genuinely needs to discover which steps to take.",
 exampleArchitect:"Select patterns using determinism, evidence needs, task variability and action risk. Baseline APIs/rules first, apply ACL-aware retrieval for policy synthesis, keep stable execution code-directed, and justify bounded agents only through comparative end-to-end evaluation."
},
architecture:{
 headline:"Separate model intelligence from business authority",goal:"Explain the complete safe boundary of a read-only Claude policy assistant.",
 steps:[
  {tag:"IDENTITY",title:"Verify the person, not their claim",narration:"A trusted service validates the employee's actual session, desk and role. A chat message saying 'I am the compliance officer' does not give the employee access to confidential files.",insight:"Authentication and authorization happen before model context.",probe:"Who may read the document?"},
  {tag:"EVIDENCE",title:"Filter the sources",narration:"The system retrieves only permitted documents that are current for the relevant transaction date. Expired or restricted sources must not be inserted into the model prompt.",insight:"Semantic relevance never overrides document access or effective dates.",probe:"Is this source both authorized and current?"},
  {tag:"EXPLANATION",title:"Claude drafts the answer",narration:"Claude can summarize the verified material, cite its source identifiers and state uncertainty. The draft must then pass external schema, citation and evidence checks.",insight:"A well-written response is not automatically a verified one.",probe:"Can each important claim be supported?"},
  {tag:"AUTHORITY",title:"People own consequential approval",narration:"An authorized reviewer or permissioned workflow makes the decision. The model cannot invent a trade approval by returning the word approved. Corrections enter a reviewed evaluation loop.",insight:"Model recommendations and action permissions are different systems.",probe:"Who can actually authorize the transaction?"}
 ],
 teach:"Explain the journey from an analyst's question to a reviewed answer, including where the model is deliberately powerless.",
 cues:["Permission and source freshness before Claude.","External validation after Claude.","A separate accountable approval authority and controlled feedback."],
 exampleSimple:"First verify the employee. Find a current policy they are allowed to see. Claude reads that evidence and drafts an explanation. Software checks the citations and rules, and the authorized person makes any real approval.",
 exampleArchitect:"Authenticate the principal, enforce tenant/desk ACLs and canonical effective-date retrieval before context assembly, obtain a bounded read-only model draft, validate structure/provenance and grounding, then route to separately authorized review with auditable versioned feedback."
},
value:{
 headline:"Measure the full workflow, not just model accuracy",goal:"Explain why capacity saved is not automatically cash saved.",
 steps:[
  {tag:"BASELINE",title:"Measure the old process",narration:"Before deploying anything, measure how long cases take, how often mistakes occur and what the current system costs. Otherwise you cannot prove improvement.",insight:"Baseline must reflect representative cases and their real outcomes.",probe:"What do we compare against?"},
  {tag:"NET TIME",title:"Count verification and rework",narration:"If a manual case takes eight minutes, and AI takes five plus two minutes of employee checking, only one minute of human time is potentially saved—not three.",insight:"Human time after AI includes checking, correcting and escalation.",probe:"How much work actually disappears?"},
  {tag:"COST",title:"Differentiate capacity and savings",narration:"One thousand cases saving one minute each release about sixteen point seven hours of capacity. But employees may still be paid the same amount. The benefit becomes monetary only if work is redeployed or expenses are actually avoided.",insight:"Capacity-equivalent value is not proven payroll or profit.",probe:"What happens to the released hours?"},
  {tag:"RISK",title:"Include the cost of being wrong",narration:"A rare compliance mistake can outweigh many quick answers. Define safety gates separately instead of averaging them with productivity. Compare all operating and review costs with demonstrable benefits.",insight:"Business success = measurable outcomes under required constraints.",probe:"Would the pilot still be worth it?"}
 ],
 teach:"Explain why a Claude assistant that is 95% accurate might still have no positive business ROI.",
 cues:["Include human verification and rework in net savings.","Distinguish capacity from realized cash value.","Mention operating cost and severe-error risk."],
 exampleSimple:"A model can answer correctly most of the time and still waste time if staff have to double-check everything. We measure total minutes and mistakes before and after. Time freed is useful, but it is not automatically money saved.",
 exampleArchitect:"Evaluate the full work cycle—including review, escalation, error severity, operating costs and adoption—against a representative baseline. Report labor-capacity equivalent distinctly from realized savings, and make authorization and severe-error controls hard rollout gates."
},
pilot:{
 headline:"Pilot safely, learn from failures and expand carefully",goal:"Explain how to test an AI architecture before production rollout.",
 steps:[
  {tag:"SCOPE",title:"Define who and what is eligible",narration:"Start with a specific class of exceptions that has current, accessible evidence and acceptable risk. The total thirty thousand monthly tickets are not all necessarily candidates for autonomous resolution.",insight:"Define an eligible denominator and a bounded pilot population.",probe:"Which case classes are in scope?"},
  {tag:"COMPARE",title:"Use an honest baseline",narration:"Compare the AI-assisted process with the existing workflow on representative cases. Count answer correctness, total reviewer minutes, errors, latency and operating costs.",insight:"An easy-case demo cannot prove high-risk readiness.",probe:"What does better look like?"},
  {tag:"BREAK IT",title:"Inject failures before users do",narration:"Try stale policy documents, unauthorized access attempts, fabricated citations, malicious instructions in retrieved text and timeouts. A safe system must stop, report uncertainty or escalate.",insight:"Safe failures are part of the product, not an afterthought.",probe:"What happens when the model or source fails?"},
  {tag:"DECIDE",title:"Ship only after gates pass",narration:"Begin with offline tests, then shadow mode, then a read-only assisted pilot. Expand only when owners approve safety, economics and reliability. Keep monitoring and rollback ready.",insight:"A pilot decision is evidence-based, reversible and accountable.",probe:"What would trigger a stop or rollback?"}
 ],
 teach:"Describe a safe three-phase pilot and the failure conditions that should stop expansion.",
 cues:["Name eligible cases and baseline comparisons.","Describe at least two failure-injection tests.","Keep a no-go gate, human approval and rollback."],
 exampleSimple:"Test a small group of appropriate cases first. Check the answers against real policy and see whether analysts save time after reviewing them. Deliberately try bad documents and timeouts. Only expand if safety and useful results are proven.",
 exampleArchitect:"Use stratified offline replay, shadow mode and read-only assisted rollout. Predefine authorization/citation/freshness hard gates, representative quality and net-time measures, fault injection, observability, owner approval and rollback triggers."
},
foundation:{
 headline:"Explain why the foundation answers work",goal:"Move from picking an answer to teaching its reasoning.",
 steps:[
  {tag:"READ",title:"Identify the real decision",narration:"Before looking at the choices, restate the decision in everyday language. Is the problem about choosing AI, controlling access, approving actions or proving business value?",insight:"Recognize the architectural question rather than matching a phrase.",probe:"What is actually being tested?"},
  {tag:"CHOOSE",title:"Pick the least risky sufficient option",narration:"Look for the option that satisfies the verified requirements without inventing authority or unnecessary complexity. Avoid being impressed by the longest or most futuristic answer.",insight:"Simplicity is valuable when it meets the constraints.",probe:"Which requirement rules out alternatives?"},
  {tag:"EXPLAIN",title:"Defend and reject",narration:"Say why your chosen option works. Then say why the strongest distractor fails. This is more meaningful than just remembering which letter was correct.",insight:"An architect must explain trade-offs, not just answer letters.",probe:"Why would a tempting alternative be wrong?"},
  {tag:"TRANSFER",title:"Change the scenario",narration:"Imagine a new constraint such as stale data or a legally required human approval. Ask whether your recommendation still holds. This tests genuine understanding.",insight:"Concept transfer is stronger evidence than recognition.",probe:"What change would reverse your choice?"}
 ],
 teach:"Explain why a simple policy assistant might use permission-aware RAG rather than a multi-agent system.",
 cues:["Mention the requirement for current, permitted evidence.","Explain why agents add unnecessary complexity.","Identify what new requirement might justify autonomy."],
 exampleSimple:"The question mostly asks us to find and explain current policy. We can retrieve authorized documents and have Claude explain them. A complex agent team is unnecessary unless the task needs unpredictable steps or real tools.",
 exampleArchitect:"A read-only, permission-aware RAG workflow is the minimum sufficient architecture for current policy Q&A. Benchmark grounded accuracy and access controls; escalate to bounded agentic planning only if variable tool-driven investigation produces measurable additional value."
},
advanced:{
 headline:"Think like an architect when options all sound plausible",goal:"Defend architecture decisions under imperfect information.",
 steps:[
  {tag:"CONSTRAINTS",title:"Find the hidden hard requirement",narration:"Certification-style scenarios often include a powerful model alongside a quiet requirement: private documents, exact calculations, current policy, or approval authority. The hard requirement usually drives the architecture.",insight:"Extract invariants before comparing technologies.",probe:"What cannot be traded away?"},
  {tag:"TRADE-OFFS",title:"Compare alternatives on evidence",narration:"One option may be faster, another more accurate, another safer. Do not choose solely by sophistication. Decide which approach meets the business and risk conditions with the least unsupported assumptions.",insight:"Use quality, complexity, latency, cost and authority together.",probe:"Which facts support this choice?"},
  {tag:"FAILURE",title:"Predict what breaks next",narration:"Imagine a plausible model answer using a stale source or valid citation that does not support the claim. Ask which independent control must catch it and which component owns the fix.",insight:"Different failures demand different safeguards.",probe:"How could a correct-looking answer still fail?"},
  {tag:"DEFENSE",title:"State the final recommendation",narration:"Give a concise decision, a reason it wins, the most important rejected alternative, and the evidence you would gather before rollout. Now you are reasoning rather than remembering.",insight:"Good decisions remain revisable when new evidence appears.",probe:"What data would make you change your mind?"}
 ],
 teach:"Explain a difficult AI architecture decision using constraints, trade-offs, failure paths and evidence.",
 cues:["State one non-negotiable constraint.","Compare at least two realistic designs.","Describe a safe failure and an evaluation gate."],
 exampleSimple:"First find the rule we cannot break, such as permission or approval. Compare solutions using that rule plus speed and cost. Then ask what might fail and what evidence we need before launch.",
 exampleArchitect:"Identify hard invariants, rank feasible candidate architectures against representative outcomes and failure surfaces, assign enforcement to trusted boundaries, then recommend a bounded pilot with explicit falsification and go/no-go criteria."
},
adr:{
 headline:"Teach it back as a complete architecture decision",goal:"Give an independent design explanation another architect can challenge.",
 steps:[
  {tag:"PROBLEM",title:"Define the outcome",narration:"State the business need without naming Claude. Explain the current bottleneck, eligible population and measurable desired improvement. Distinguish evidence from assumptions.",insight:"A technology-neutral problem statement proves discovery.",probe:"What outcome are we trying to improve?"},
  {tag:"OPTIONS",title:"Show the real alternatives",narration:"Compare a non-AI repair, a bounded Claude workflow and an agentic option. Explain why the selected design is sufficient and why rejected options lose for this workload.",insight:"A recommendation needs trade-offs, not a product pitch.",probe:"Why this rather than the simpler alternative?"},
  {tag:"CONTROLS",title:"Assign independent authority",narration:"Specify identity, permitted evidence, current versions, output verification, safe failure and the human approval boundary. Do not write 'Claude will be careful' as your only security control.",insight:"Controls should be testable outside the model.",probe:"Who prevents an unauthorized action?"},
  {tag:"EVIDENCE",title:"Propose a measurable pilot",narration:"Describe representative test cases, quality and time baselines, cost measures, risk gates, escalation, owner sign-off and rollback. Finish with conditions that would change your recommendation.",insight:"An ADR is defensible when assumptions and no-go gates are explicit.",probe:"How do we know the design worked?"}
 ],
 teach:"Explain your recommended Northgate Bank architecture to a CTO in two minutes, including why you rejected an agent-first design.",
 cues:["Business outcome and simplest suitable architecture.","Permission/approval and failure boundaries.","Representative pilot evidence and revisit criteria."],
 exampleSimple:"Find where analysts really waste time, fix simple data problems with code, and use Claude to summarize complex permitted policies. Keep trade approval with authorized people. Run a pilot that measures accuracy, review effort and cost before expanding.",
 exampleArchitect:"Recommend a segmented remediation strategy: deterministic upstream validation for routine cases, bounded permission-aware evidence synthesis for policy-heavy exceptions, and independent human compliance review for consequential outcomes. Pilot on stratified cases with hard ACL/freshness/action gates, net analyst time, groundedness, cost, SLOs, traceability and rollback."
}
});