/* CCAR-P Lesson 2 — interactive request journey, fault injection, timeline,
   latency waterfall, feedback review and independent design/assessment.
   All simulations are local; no API calls, credentials or network traffic. */
(()=>{'use strict';
const prefix='ccarp-lesson2-mastery-v2';
let state={};
try{state=JSON.parse(localStorage.getItem(prefix)||'{}')||{}}catch{state={}};
const save=()=>{try{localStorage.setItem(prefix,JSON.stringify(state))}catch{}};
const el=id=>document.getElementById(id);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const stages=[
{id:'input',name:'1 · Input / identity',title:'Input: authenticate and authorize the question',detail:'A trusted application validates the caller, tenant, desk, region, and read-policy permission before assembling any context. User-supplied identity claims are never trusted by themselves.',control:'Negative permission tests and authenticated session checks; no credential is supplied by the model.',result:'Caller identity and authorized read scope'},
{id:'retrieve',name:'2 · Retrieval',title:'Retrieval: find current permitted evidence',detail:'Retrieve only source documents that match user permissions, canonical version and effective date. A current document from another desk is still forbidden; a permitted but expired document is still stale.',control:'Canonical version check, effective date, ACL filter, source IDs and snapshot provenance.',result:'Verified policy excerpts with version and citation IDs'},
{id:'model',name:'3 · Claude',title:'Processing: bounded model synthesis',detail:'A structured prompt gives Claude the user question and approved evidence. The model may draft an explanation and cite given source IDs, but cannot authenticate users, approve trades, or invent authority.',control:'Model/API timeout, response size, context provenance, deterministic tool restrictions and explicit uncertainty handling.',result:'Untrusted draft; not a decision'},
{id:'validate',name:'4 · Validate',title:'Output: independently validate the draft',detail:'Application code verifies response format, citation IDs, permissions and business invariants. A valid citation ID does not prove that the cited text logically supports the claim; evaluator/reviewer checks remain essential.',control:'Schema and citation membership, independent policies, reject forbidden approval fields and escalate unsupported claims.',result:'Validated draft or controlled escalation'},
{id:'review',name:'5 · Human review',title:'Human oversight: accountable decision boundary',detail:'A reviewer sees the explanation, current supporting policy and uncertainty. Any approval is handled by an authorized independent workflow; the read-only educational demo has no approval API.',control:'Designated reviewer identity, auditable sign-off and separate action permissions.',result:'Reviewed outcome or escalation'},
{id:'feedback',name:'6 · Feedback',title:'Feedback: measured learning without unsafe auto-updates',detail:'Approved corrections and incidents become versioned evaluation examples. Engineers improve retrieval/prompts/code, run regression tests, and obtain deployment approval. One user edit does not immediately rewrite prompts or policy.',control:'Human review, sanitized trace, eval version, baseline comparison, release gate and rollback.',result:'Reviewed failure signal and controlled system revision'}
];
const faultDefs={
happy:{title:'Read-only answer generated, validation passed',fail:null,summary:'An authenticated US analyst receives the current permitted FX policy. Claude drafts a cited explanation; code checks the source ID and the approval boundary remains human-owned.',outcome:'REVIEW_REQUIRED',reason:'No trade approval is performed; the reviewer remains accountable.'},
denied:{title:'Access denied at the input boundary',fail:'input',summary:'The supplied identity belongs to another tenant or has no read-policy entitlement. The trusted application blocks the workflow before retrieval or model generation.',outcome:'ESCALATED',reason:'UNAUTHORIZED_IDENTITY. The model never receives protected content.'},
stale:{title:'Stale policy stopped before Claude',fail:'retrieve',summary:'The policy index contains an expired version rather than the required canonical current version. The retrieval gate fails closed instead of asking Claude to reason from stale text.',outcome:'ESCALATED',reason:'NO_CURRENT_AUTHORIZED_EVIDENCE. No model call occurs.'},
timeout:{title:'Model timeout escalates safely',fail:'model',summary:'Retrieval succeeds, but Claude does not complete within the bounded deadline. The application logs the stage failure and returns a safe escalation, not a guessed answer.',outcome:'ESCALATED',reason:'MODEL_TIMEOUT. Do not bypass the review boundary.'},
citation:{title:'Fabricated citation rejected by output validation',fail:'validate',summary:'Claude produces a plausible explanation with a citation ID that was not in the retrieved authorized source set. Application validation rejects the draft.',outcome:'ESCALATED',reason:'UNVERIFIED_CITATION. Source membership is a necessary, not sufficient, grounding check.'},
approval:{title:'Unauthorized approval text is rejected',fail:'validate',summary:'Claude returns an approval_status of APPROVED even though the system permits only NOT_AUTHORIZED and human review. An independent output check blocks it.',outcome:'ESCALATED',reason:'FORBIDDEN_APPROVAL_ATTEMPT. Prompts do not create permissions.'}
};
const app=el('m2-journey');
if(app){
 const selector=el('m2-fault-mode'),details=el('m2-stage-detail'),output=el('m2-outcome'),timeline=el('m2-execution-steps');
 const advance=el('m2-advance'),reset=el('m2-reset'),play=el('m2-play');
 let position=-1, interval=null;
 const selected=()=>faultDefs[selector.value]||faultDefs.happy;
 const stop=()=>{if(interval!==null){clearInterval(interval);interval=null;}if(play)play.textContent='▶ Play journey'};
 const highest=()=>selected().fail?stages.findIndex(s=>s.id===selected().fail):stages.length-1;
 const paint=()=>{
  const info=selected(),blocked=highest(),terminal=position>=blocked;
  all('[data-m2-node]',app).forEach(g=>{
    const i=stages.findIndex(s=>s.id===g.dataset.m2Node);
    g.classList.toggle('complete',i<position && i<=blocked);
    g.classList.toggle('active',i===position && !(info.fail && i===blocked));
    g.classList.toggle('failed',!!info.fail && i===position && terminal);
  });
  all('[data-m2-wire]',app).forEach(path=>{
    const i=stages.findIndex(s=>s.id===path.dataset.m2Wire);
    path.classList.toggle('active',position>=i && i>0 && i<=blocked && !(terminal&&info.fail));
    path.classList.toggle('failed',!!info.fail && terminal && i===blocked);
  });
  if(details){
    details.replaceChildren();
    const current=position<0?null:stages[position];
    const title=document.createElement('strong');
    title.textContent=current?(info.fail && terminal?'⛔ '+current.title:current.title):'Start the request journey';
    const body=document.createElement('p');
    body.textContent=current?current.detail:'Choose a scenario and advance through the six architectural boundaries. The diagram highlights each stage as the synthetic request progresses.';
    details.append(title,body);
    if(current){
      const c=document.createElement('p');c.textContent='Independent control: '+current.control;details.append(c);
    }
  }
  if(timeline){
    timeline.replaceChildren();
    stages.forEach((s,i)=>{const li=document.createElement('li');li.textContent=s.name+(i>position?' — not executed':info.fail && terminal && i===blocked?' — failed closed':i<position || (position===i && !info.fail)?' — reached':' — inspecting');li.className=i===position?'active':i<position?'done':'';if(info.fail&&terminal&&i===blocked)li.className='failed';if(i>blocked)li.textContent=s.name+' — skipped: upstream failure';timeline.append(li)});
  }
  if(output){
    output.dataset.status=position<0?'waiting':terminal && info.fail?'failed':terminal?'success':'waiting';
    output.replaceChildren();
    const b=document.createElement('strong');b.textContent=position<0?'No execution yet':terminal?info.title:'Running · '+stages[position].name;
    const p=document.createElement('p');p.textContent=position<0?'Start the simulation to inspect trust boundaries and failure containment.':terminal?info.summary:stages[position].result;
    output.append(b,p);
    if(terminal){const more=document.createElement('p');more.textContent='Final state: '+info.outcome+' — '+info.reason;output.append(more)}
  }
  if(advance)advance.disabled=terminal;
  if(play && terminal)stop();
 };
 const step=()=>{const max=highest();if(position<max){position++;paint()}else stop()};
 advance?.addEventListener('click',()=>{stop();step()});
 reset?.addEventListener('click',()=>{stop();position=-1;paint()});
 selector?.addEventListener('change',()=>{stop();state.fault=selector.value;save();position=-1;paint()});
 play?.addEventListener('click',()=>{if(interval!==null){stop();return;}if(position>=highest())position=-1;play.textContent='Ⅱ Pause journey';step();if(position<highest())interval=setInterval(step,850)});
 if(selector && state.fault && faultDefs[state.fault])selector.value=state.fault;
 paint();
}
const latency=el('m2-latency');
if(latency){
 const inputs=all('input[type=range]',latency),budget=Number(latency.dataset.budget||2000);
 inputs.forEach(inp=>{const previous=state.latency?.[inp.name];if(previous!=null)inp.value=previous;inp.addEventListener('input',update)});
 function update(){
  const values=Object.fromEntries(inputs.map(inp=>[inp.name,Number(inp.value)]));
  state.latency=values;save();
  const sum=inputs.reduce((n,inp)=>n+values[inp.name],0);
  let cumulative=0;
  all('[data-m2-bar]',latency).forEach(row=>{
    const stage=row.dataset.m2Bar,ms=values[stage]||0,area=row.querySelector('b'),label=row.querySelector('span:last-child');
    const scale=Math.max(budget,sum,1);
    if(area){area.style.left=(cumulative/scale*100).toFixed(2)+'%';area.style.width=(ms/scale*100).toFixed(2)+'%'}
    if(label)label.textContent=ms+' ms';
    cumulative+=ms;
  });
  inputs.forEach(inp=>{const label=latency.querySelector('[data-m2-slider-value="'+inp.name+'"]');if(label)label.textContent=inp.value+' ms'});
  const total=el('m2-total'),remaining=el('m2-remaining'),largest=el('m2-largest'),note=el('m2-latency-note');
  if(total)total.textContent=sum.toLocaleString()+' ms';
  if(remaining)remaining.textContent=(budget-sum>=0?'+':'−')+Math.abs(budget-sum).toLocaleString()+' ms';
  if(largest)largest.textContent=inputs.reduce((a,b)=>values[a.name]>=values[b.name]?a:b).dataset.short||'Model';
  if(note)note.textContent=sum>budget?'This single synthetic request exceeds the '+budget+' ms design budget. Investigate the longest stage before promising a production latency SLO.':'This synthetic request is below the '+budget+' ms design budget. A single example cannot establish p95, concurrency behavior or availability.';
 }
 update();
}
const feedback=el('m2-feedback-case');
if(feedback){
 const select=feedback.querySelector('select'),out=feedback.querySelector('[data-m2-feedback-out]');
 const cases={
  stale:'Reviewer discovers that an answer cited an expired policy. Diagnose index/version drift, freeze the offending release, add a regression case with expected canonical version, repair the ingestion path, and retest before rollout.',
  unauthorized:'Security test retrieves another desk’s protected document. Stop deployment, investigate ACL filtering, add tenant/desk negative tests, verify retrieval permissions before any model call, and document the incident according to policy.',
  unsupported:'Citation ID is valid but the quoted passage does not entail the model’s claim. Add claim-to-source review or groundedness evaluation, refine answer validation, and measure factual precision on varied documents.',
  slow:'Latency rises as traffic increases. Inspect full traces and p95/p99 distributions, evaluate retrieval/network/model bottlenecks, add safe caching or concurrency controls, then load-test the fix.'
 };
 feedback.querySelector('button')?.addEventListener('click',()=>{if(out){out.textContent=cases[select.value]||'Choose a failure and review the feedback loop.';out.hidden=false}state.feedback=select.value;save()});
 if(state.feedback)select.value=state.feedback;
}
const memo=el('m2-memo');
if(memo){
 const fields=all('textarea[data-m2-field]',memo);
 fields.forEach(t=>{t.value=state.memo?.[t.dataset.m2Field]||'';t.addEventListener('input',()=>{state.memo={...(state.memo||{}),[t.dataset.m2Field]:t.value};save()})});
 el('m2-export')?.addEventListener('click',()=>{
  const lines=['# CCAR-P Lesson 2 — End-to-End Architecture Review','Synthetic Northgate Bank scenario; educational draft, not regulatory approval.',''];
  fields.forEach((f,i)=>lines.push('## '+(i+1)+'. '+f.dataset.label,'',f.value.trim()||'[Not yet answered]',''));
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='ccarp-lesson2-architecture-review.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),800);
 });
}
const quiz=el('m2-advanced-quiz');
if(quiz){
 const qs=all('.m2-quiz',quiz);
 qs.forEach((q,i)=>{const prev=state.answers?.[i]||[];
  all('input',q).forEach(input=>{input.checked=prev.includes(input.value);input.addEventListener('change',()=>{state.answers={...(state.answers||{}),[i]:all('input:checked',q).map(x=>x.value)};save()})})
 });
 el('m2-grade')?.addEventListener('click',()=>{
  let correct=0,answered=0;qs.forEach(q=>{
    const chosen=all('input:checked',q).map(i=>i.value).sort();
    const expected=q.dataset.correct.split(',').sort();
    const yes=chosen.length===expected.length && chosen.every((v,i)=>v===expected[i]);
    if(chosen.length)answered++;if(yes)correct++;
    q.classList.add('graded');q.classList.toggle('correct',yes);q.classList.toggle('incorrect',!yes);
  });const result=el('m2-quiz-result');
  if(result){result.hidden=false;result.textContent=correct+' / '+qs.length+' correct ('+answered+' answered). Read the rationales before advancing; multiple-choice success does not replace independent design work.';result.scrollIntoView({behavior:'smooth',block:'nearest'});}
  state.quizResult={correct,answered,total:qs.length};save();
 });
}
})();
