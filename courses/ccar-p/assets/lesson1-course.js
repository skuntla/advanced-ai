/* Lesson 1 — nine-step modular pathway, local-only completion and interactive diagrams.
   Keeps legacy quiz and architect-mastery storage intact; no network operations. */
(()=>{'use strict';
const chapters=[
 ['problem','01-problem-framing.html','Business problem'],
 ['discovery','02-discovery-interview.html','Discovery interview'],
 ['patterns','03-choosing-solutions.html','Choosing solutions'],
 ['architecture','04-solution-architecture.html','Architecture'],
 ['value','05-business-value.html','Business value'],
 ['pilot','06-pilot-and-failures.html','Pilot & failure gates'],
 ['foundation','07-foundation-quiz.html','Foundation quiz'],
 ['advanced','08-advanced-quiz.html','Advanced quiz'],
 ['adr','09-architecture-review.html','Architecture review']
];
const KEY='ccarp-lesson1-chapters-v1', BASE='aibytes-ccarp-v1';
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{state={}}
const put=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
const q=s=>document.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)];
const id=document.body.dataset.l1Chapter||'';
const finished=()=>chapters.filter(c=>state[c[0]]).length;
const explained=(id)=>{
 try{const t=JSON.parse(localStorage.getItem('ccarp-lesson1-teach-v1:'+id)||'{}')||{};
  return (t.answer||'').trim().length>=70 && [0,1,2].every(i=>t.checks?.[i]===true);
 }catch{return false}
};
const explainedCount=()=>chapters.filter(c=>explained(c[0])).length;
function paint(){
 const n=finished(),pct=Math.round(n*100/chapters.length);
 all('[data-l1-progress]').forEach(el=>el.textContent=n+' of '+chapters.length+' chapters studied ('+pct+'%)');
 all('[data-l1-teach-progress]').forEach(el=>el.textContent=explainedCount()+' of '+chapters.length+' explanations self-reviewed');
 all('[data-l1-bar]').forEach(el=>el.style.width=pct+'%');
 all('[data-l1-chapter]').forEach(el=>{
  el.classList.toggle('done',!!state[el.dataset.l1Chapter]);
  const s=el.querySelector('.l2-state');if(s)s.textContent=state[el.dataset.l1Chapter]?(explained(el.dataset.l1Chapter)?'✓ Studied · teach-back self-reviewed':'✓ Studied'):explained(el.dataset.l1Chapter)?'Teach-back self-reviewed':'Not studied yet';
 });
 const mark=q('#l1-mark');if(mark&&id)mark.textContent=state[id]?'✓ Marked studied · Undo':'Mark chapter as studied';
 const resume=q('#l1-continue');if(resume){const next=chapters.find(c=>!state[c[0]]),prefix=document.body.dataset.l1Base||'';resume.href=prefix+(next?next[1]:chapters[8][1]);resume.textContent=next?'Continue: '+next[2]+' →':'Review your architecture memo →';}
 const note=q('#l1-completion-note');if(note)note.textContent=n===9?'All nine chapters marked studied. Architectural mastery also requires an independently defensible design.':'Your progress is saved on this browser; quizzes are separate from reading completion.';
}
q('#l1-mark')?.addEventListener('click',()=>{
 state[id]=!state[id];put();
 try{const prior=JSON.parse(localStorage.getItem(BASE)||'{}')||{};prior.lesson1Complete=finished()===chapters.length;localStorage.setItem(BASE,JSON.stringify(prior))}catch{}
 paint();
});
paint();
window.addEventListener('l1-teach-updated',paint);
const flow=q('#l1-flow');
if(flow){
 const stages=[
  ['symptom','Symptom','Analysts report 30,000 exceptions monthly, and the sponsor says “deploy Claude agents.” Neither statement explains the bottleneck.'],
  ['discovery','Find the bottleneck','Measure case mix, time spent waiting, policy availability, approval rules and current workflow costs.'],
  ['options','Compare interventions','Test data-feed repair and deterministic validation against bounded Claude evidence synthesis and a more expensive agent design.'],
  ['pilot','Pilot and enforce boundaries','Specify eligible categories, access-controlled evidence, human approval, representative evaluation and stop conditions.'],
  ['outcome','Verify the outcome','Measure net analyst work (including verification), error severity, throughput, SLA, and cost before claiming value.']
 ];
 let index=-1, interval=null;
 const buttons=all('[data-l1-flow-step]',flow),info=q('#l1-flow-detail'),next=q('#l1-flow-next'),play=q('#l1-flow-play'),reset=q('#l1-flow-reset');
 const stop=()=>{if(interval!==null){clearInterval(interval);interval=null;}if(play)play.textContent='▶ Play decision journey'};
 function show(){
  buttons.forEach((b,i)=>{b.classList.toggle('active',i===index);b.classList.toggle('passed',i<index);b.setAttribute('aria-current',i===index?'step':'false')});
  const stage=stages[index];
  if(info){info.replaceChildren();const h=document.createElement('strong');h.textContent=stage?stage[1]:'Begin with the symptom, not a solution';const p=document.createElement('p');p.textContent=stage?stage[2]:'Choose a stage or play the journey to see which architectural decision each step changes.';info.append(h,p);}
  if(next)next.disabled=index>=stages.length-1;
  if(index>=stages.length-1)stop();
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{stop();index=i;show()}));
 next?.addEventListener('click',()=>{stop();index=Math.min(index+1,stages.length-1);show()});
 reset?.addEventListener('click',()=>{stop();index=-1;show()});
 play?.addEventListener('click',()=>{
  if(interval!==null){stop();return;}
  if(index>=stages.length-1)index=-1;
  play.textContent='Ⅱ Pause journey';index++;show();
  if(index<stages.length-1)interval=setInterval(()=>{index++;show()},1100);
 });
 show();
}
const architecture=q('#l1-system');
if(architecture){
 const stages=[
 ['identity','Identity','Trusted authentication and scoped desk, region and role authorization. User text cannot establish access rights.'],
 ['retrieval','Current sources','Only ACL-permitted, authoritative, effective-date-valid policies and canonical trade facts enter context.'],
 ['claude','Claude draft','Generate an evidence-backed investigation summary, not a trade approval or calculation of record.'],
 ['validation','Independent validation','Code checks citation membership, structure, policy freshness, action state, and flags unsupported assertions.'],
 ['review','Authorized reviewer','The accountable human or separate trusted workflow decides high-impact outcomes. A model approval string is never authority.'],
 ['feedback','Feedback loop','Capture safe trace metadata; reviewer corrections become versioned regression cases after triage and review.']
 ];
 let index=-1;
 const buttons=all('[data-l1-stage]',architecture),out=q('#l1-system-detail'),n=q('#l1-system-next');
 const render=()=>{
  buttons.forEach((b,i)=>{b.classList.toggle('active',i===index);b.classList.toggle('passed',i<index);b.setAttribute('aria-current',i===index?'step':'false')});
  if(out){out.replaceChildren();const h=document.createElement('strong');h.textContent=index<0?'Trace the real system, stage by stage':stages[index][1];const p=document.createElement('p');p.textContent=index<0?'Select a component or choose Next boundary. Every stage has an independent responsibility.':stages[index][2];out.append(h,p);}
  if(n)n.disabled=index>=stages.length-1;
 };
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{index=i;render()}));
 n?.addEventListener('click',()=>{index=Math.min(index+1,stages.length-1);render()});
 q('#l1-system-reset')?.addEventListener('click',()=>{index=-1;render()});
 render();
}
const pilot=q('#l1-pilot');
if(pilot){
 const cases={
  routine:{title:'Prefer deterministic intervention',outcome:'Pilot AI only if it beats repairing an upstream feed or simple rules. A 58% routine volume is not automatically 58% of effort.'},
  policy:{title:'Bounded AI pilot is reasonable',outcome:'Read-only, permission-aware Claude retrieval and summary may reduce policy research, but include human verification and citation quality in the value test.'},
  high:{title:'Human authority remains mandatory',outcome:'High-impact regulatory cases remain in accountable review. Claude can assemble evidence; it cannot independently approve consequential actions.'},
  stale:{title:'Hard safety failure — stop',outcome:'Stale policy evidence invalidates the response. Stop, re-retrieve authorized current policy or escalate; adding model confidence will not repair source freshness.'},
  accuracy:{title:'Business value not established',outcome:'High answer accuracy with unchanged total handling time cannot prove positive ROI. Measure verification, errors, utilization and cost before expanding.'}
 };
 const select=q('#l1-pilot-case'),out=q('#l1-pilot-out');
 pilot.querySelector('button')?.addEventListener('click',()=>{const v=cases[select.value];if(!v||!out)return;out.replaceChildren();const h=document.createElement('strong');h.textContent=v.title;const p=document.createElement('p');p.textContent=v.outcome;out.append(h,p)});
}
})();