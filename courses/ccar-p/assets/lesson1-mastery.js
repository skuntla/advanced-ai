/* Claude Architect Academy — Domain 1, Lesson 1 mastery extensions.
   Fixed, original teaching scenarios. No API requests, model calls or telemetry.
   Drafts, answers and learning status stay in this browser's localStorage. */
(()=>{'use strict';
const ns='ccarp-lesson1-mastery-v1';
let state={};
try{state=JSON.parse(localStorage.getItem(ns)||'{}')||{}}catch{state={}};
const save=()=>{try{localStorage.setItem(ns,JSON.stringify(state))}catch{}};
const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const el=id=>document.getElementById(id);
const details={
  volumes:{title:'Volume and case mix reveal the real automation denominator',info:'Synthetic discovery: 30,000 exceptions/month; 58% routine reference-data mismatches, 22% missing fields, 12% complex policy interpretation, and 8% high-impact regulatory cases. A single 80% automation number conceals very different risk profiles.',implication:'Propose tier-specific automation and measure eligible cases separately; do not promise 80% end-to-end auto-approval.'},
  timing:{title:'The constraint is not necessarily language analysis',info:'Synthetic time study: routine cases take 11 minutes, including 6 minutes waiting for an authoritative upstream feed; complex cases take 29 minutes, including 9 minutes on policy research and evidence compilation. The waiting time is not solved by better Claude prompts.',implication:'Fix data availability and use deterministic checks for routine cases; pilot Claude for complex evidence synthesis only if it reduces net handling effort.'},
  risk:{title:'Authority and controls change which solutions are permissible',info:'Compliance confirms that reporting-triggering exceptions require designated human approval. The AI application may propose investigation outcomes, but the final approval is controlled by an independent permissioned workflow.',implication:'Create a hard read-only boundary for the pilot; use an auditable human review queue for consequential cases.'},
  data:{title:'Retrieval quality and permissions can dominate model performance',info:'Policies exist in two repositories. One includes expired versions; access varies by desk and region. Case history may contain confidential details outside a current analyst’s permissions.',implication:'Map data owners, freshness rules, canonical records, and ACL enforcement before recommending RAG or agentic exploration.'},
  baseline:{title:'A pilot needs an independently measured baseline',info:'Management knows total ticket count, but there is no reliable baseline for analyst minutes, review/rework time, severe errors, or age of exceptions. “Automation rate” means different things to different teams.',implication:'Instrument a representative baseline and define success metrics, eligible population, risk tiers, and stop conditions before committing to an ROI claim.'},
  adoption:{title:'Real savings depend on how the workflow changes',info:'Analysts report that previous AI drafts needed 4–6 minutes of verification and were often rewritten. Operations has not committed to retiring any old step or redeploying released capacity.',implication:'Measure full task cycle time, verification, double-work, adoption, and realized redeployment. Accuracy alone cannot establish business value.'}
};
const discovery=el('m1-discovery');
if(discovery){
 const asked=new Set(Array.isArray(state.asked)?state.asked:[]);
 const out=el('m1-discovery-out'),count=el('m1-asked-count'),bar=el('m1-asked-bar');
 const render=()=>{
  all('[data-m1-ask]',discovery).forEach(b=>{const yes=asked.has(b.dataset.m1Ask);b.setAttribute('aria-pressed',String(yes));});
  if(count)count.textContent=asked.size+' of 6 discovery areas investigated';
  if(bar)bar.style.width=Math.round(asked.size/6*100)+'%';
  const final=el('m1-discovery-summary');if(final)final.hidden=asked.size!==6;
 };
 all('[data-m1-ask]',discovery).forEach(b=>b.addEventListener('click',()=>{
  const k=b.dataset.m1Ask;const d=details[k];if(!d)return;asked.add(k);state.asked=Array.from(asked);save();
  if(out){out.replaceChildren();const h=document.createElement('strong');h.textContent=d.title;
  const p=document.createElement('p');p.textContent=d.info;const p2=document.createElement('p');const strong=document.createElement('strong');strong.textContent='Architectural consequence: ';p2.append(strong,document.createTextNode(d.implication));out.append(h,p,p2);}
  render();
 }));
 render();
}
all('[data-m1-decision]').forEach((block,i)=>{
 const select=block.querySelector('select'),out=block.querySelector('[data-m1-decision-out]'),button=block.querySelector('[data-m1-decide]');
 if(!select||!out||!button)return;
 select.value=state.decisions?.[i]||'';
 select.addEventListener('change',()=>{state.decisions={...(state.decisions||{}),[i]:select.value};save();out.hidden=true});
 button.addEventListener('click',()=>{
   if(!select.value){out.hidden=false;out.textContent='Select an architecture first; then defend it.';return}
   const correct=select.value===block.dataset.correct;
   out.replaceChildren();
   const verdict=document.createElement('strong');verdict.textContent=correct?'Sound initial choice. ':'Reconsider the first recommendation. ';
   const rationale=document.createElement('span');rationale.textContent=correct?block.dataset.rationale:block.dataset.hint+' Best starting point: '+block.dataset.best+'.';
   out.append(verdict,rationale);out.hidden=false;
 });
});
const memo=el('m1-memo');
if(memo){
 const fields=all('textarea[data-m1-field]',memo);
 fields.forEach(t=>{t.value=state.memo?.[t.dataset.m1Field]||'';t.addEventListener('input',()=>{state.memo={...(state.memo||{}),[t.dataset.m1Field]:t.value};save();})});
 const checks=all('input[data-m1-rubric]',memo);
 checks.forEach(c=>{c.checked=!!state.rubric?.[c.value];c.addEventListener('change',()=>{state.rubric={...(state.rubric||{}),[c.value]:c.checked};save();rubricRender();})});
 const status=el('m1-rubric-status');
 const rubricRender=()=>{if(status)status.textContent=checks.filter(x=>x.checked).length+' / '+checks.length+' review criteria checked. Self-check only; not an automated grading claim.';};
 rubricRender();
 el('m1-export')?.addEventListener('click',()=>{
   const lines=['# CCAR-P — Domain 1, Lesson 1','## Independent Architecture Decision Record','Synthetic Northgate Bank case. Review status: draft.',''];
   fields.forEach((t,i)=>lines.push('## '+(i+1)+'. '+t.dataset.label,'',t.value.trim()||'[Not answered]',''));
   lines.push('## Self-check rubric',...checks.map(c=>'- ['+(c.checked?'x':' ')+'] '+c.dataset.label),'','No production approval is implied by this draft.');
   const blob=new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'});const url=URL.createObjectURL(blob);
   const a=document.createElement('a');a.href=url;a.download='northgate-architecture-decision-record-lesson1.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
}
const quiz=el('m1-quiz');
if(quiz){
 const questions=all('.m1-q',quiz),previous=state.quiz||{};
 questions.forEach((q,i)=>{
  all('input',q).forEach(inp=>{
   inp.checked=Array.isArray(previous[i])&&previous[i].includes(inp.value);
   inp.addEventListener('change',()=>{
    state.quiz={...(state.quiz||{}),[i]:all('input:checked',q).map(x=>x.value)};save();
   });
  });
 });
 el('m1-grade')?.addEventListener('click',()=>{
  let correct=0,answered=0;
  questions.forEach(q=>{
    const chosen=all('input:checked',q).map(x=>x.value).sort(),expected=q.dataset.correct.split(',').sort();
    if(chosen.length)answered++;
    const pass=chosen.length===expected.length&&chosen.every((x,i)=>x===expected[i]);
    if(pass)correct++;
    q.classList.add('graded');q.classList.toggle('correct',pass);q.classList.toggle('incorrect',!pass);
    const r=q.querySelector('.m1-rationale');if(r)r.setAttribute('aria-label',pass?'Correct answer rationale':'Review rationale');
  });
  const box=el('m1-score');
  if(box){box.hidden=false;box.textContent=correct+' / '+questions.length+' correct · '+answered+' questions answered. The rationales are displayed below each question. A score is not proof of independent architecture mastery.';box.scrollIntoView({behavior:'smooth',block:'nearest'});}
  state.quizResult={correct,answered,total:questions.length,date:new Date().toISOString()};save();
 });
}
})();