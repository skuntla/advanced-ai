/* Lesson 2 modular course navigation and local progress. No network or telemetry. */
(()=>{'use strict';
const chapters=[
{id:'map',title:'Architecture map',file:'01-architecture-map.html'},
{id:'input',title:'Identity & retrieval',file:'02-input-and-retrieval.html'},
{id:'model',title:'Context & Claude',file:'03-context-and-claude.html'},
{id:'output',title:'Validation & approval',file:'04-output-and-approvals.html'},
{id:'feedback',title:'Feedback & observability',file:'05-feedback-and-observability.html'},
{id:'lab',title:'Executable Python lab',file:'06-runnable-lab.html'},
{id:'quiz',title:'Advanced assessment',file:'07-scenario-questions.html'},
{id:'adr',title:'Design review',file:'08-architecture-review.html'}
];
const chapter=document.body.dataset.l2Chapter||'';
const base=document.body.dataset.l2Base||'';
const KEY='ccarp-lesson2-chapters-v1';
const baseKey='aibytes-ccarp-v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{return {}}};
const write=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}};
const all=(s,root=document)=>[...root.querySelectorAll(s)];
const e=id=>document.getElementById(id);
const state=read();
const done=()=>chapters.filter(c=>!!state[c.id]).length;
const teachState=(id)=>{try{return JSON.parse(localStorage.getItem('ccarp-lesson2-teach-v1:'+id)||'{}')||{}}catch{return {}}};
const selfReviewed=id=>{
  const t=teachState(id);
  return (t.answer||'').trim().length>=70 && [0,1,2].every(i=>t.checks?.[i]===true);
};
const interviewReviewed=id=>{
  const t=teachState(id);
  return !!t.interviewStarted && [0,1,2].every(i=>t.interviewCriteria?.[i]===true);
};
const explainedCount=()=>chapters.filter(c=>selfReviewed(c.id)).length;
const interviewCount=()=>chapters.filter(c=>interviewReviewed(c.id)).length;
function paint(){
  const count=done(),pct=Math.round(count/chapters.length*100);
  all('[data-l2-progress]').forEach(x=>x.textContent=count+' of '+chapters.length+' chapters studied ('+pct+'%)');
  all('[data-l2-teach-progress]').forEach(x=>x.textContent=explainedCount()+' of '+chapters.length+' explanations self-reviewed');
  all('[data-l2-interview-progress]').forEach(x=>x.textContent=interviewCount()+' of '+chapters.length+' interview rehearsals self-reviewed');
  all('[data-l2-bar]').forEach(x=>x.style.width=pct+'%');
  all('[data-l2-chapter]').forEach(a=>{
    const c=a.dataset.l2Chapter,yes=!!state[c];
    a.classList.toggle('done',yes);
    const x=a.querySelector('.l2-state');
    if(x)x.textContent=yes?(selfReviewed(c)?'✓ Studied · explained':'✓ Studied'):selfReviewed(c)?'Explanation self-reviewed':'Not studied yet';
  });
  const mark=e('l2-mark');
  if(mark && chapter){mark.textContent=state[chapter]?'✓ Marked as studied · Undo':'Mark this chapter as studied'}
  const cont=e('l2-continue');
  if(cont){const next=chapters.find(c=>!state[c.id]);const root=base||'';
   cont.href=next?root+next.file:root+'08-architecture-review.html';
   cont.textContent=next?'Continue: '+next.title+' →':'Review completed architecture →';
  }
  const badge=e('l2-completion-note');
  if(badge)badge.textContent=count===chapters.length?'All eight chapters marked studied. Review your final design memo for true mastery.':'Progress tracks studied chapters, not exam certification or independent design mastery.';
}
const mark=e('l2-mark');
mark?.addEventListener('click',()=>{
  state[chapter]=!state[chapter];
  write(state);
  // Keep the existing course-wide progress signal consistent; only an
  // eight-chapter completion certifies this learning-path marker.
  try{
    const overall=JSON.parse(localStorage.getItem(baseKey)||'{}')||{};
    overall.lesson2Complete=done()===chapters.length;
    localStorage.setItem(baseKey,JSON.stringify(overall));
  }catch{}
  paint();
});
paint();
window.addEventListener('l2-teach-updated',paint);
const guard=e('l2-guard');
if(guard){
 const actor=guard.querySelector('[name=actor]'),doc=guard.querySelector('[name=doc]'),out=e('l2-guard-result');
 const data={
  current:{tenant:'northgate',desk:'US',role:'analyst',version:'v2',effective:true},
  retired:{tenant:'northgate',desk:'US',role:'analyst',version:'v1',effective:false},
  eu:{tenant:'northgate',desk:'EU',role:'analyst',version:'v2',effective:true},
  secret:{tenant:'northgate',desk:'US',role:'compliance',version:'v2',effective:true},
  other:{tenant:'another-bank',desk:'US',role:'analyst',version:'v2',effective:true}
 };
 const users={
  analyst:{tenant:'northgate',desk:'US',role:'analyst'},
  compliance:{tenant:'northgate',desk:'US',role:'compliance'},
  outsider:{tenant:'outside',desk:'EU',role:'guest'}
 };
 const check=()=>{
  const u=users[actor.value],d=data[doc.value];if(!u||!d)return;
  const access=u.tenant===d.tenant && u.desk===d.desk && (d.role==='analyst'||u.role==='compliance');
  const fresh=d.effective && d.version==='v2';
  const result=access&&fresh?'ALLOWED: current and authorized source':'BLOCKED: '+(!access?'permission/region/tenant mismatch':'stale policy version');
  if(out)out.textContent=result+'. Note: this exercise does not call an API or grant access to real data.';
 };
 guard.querySelector('button')?.addEventListener('click',check);
}
const context=e('l2-context');
if(context){
 const checkboxes=all('input[data-l2-doc]',context),out=e('l2-context-result'),preview=e('l2-context-preview');
 function update(){
  const picked=checkboxes.filter(c=>c.checked).map(c=>c.value),bad=picked.filter(x=>x!=='current');
  if(preview)preview.textContent=JSON.stringify({question:'Which approvals apply to this large FX trade?',authorized_evidence:picked,mode:'read-only draft, not approval'},null,2);
  if(out)out.textContent=bad.length?'UNSAFE: remove '+bad.join(', ')+' before calling Claude; model prompts cannot repair unauthorized or stale sources.':picked.includes('current')?'SAFE SOURCE SET: current and permission-checked. Still validate citations and claims after generation.':'NO EVIDENCE: safe abstention or retrieval retry, not an invented policy answer.';
 }
 checkboxes.forEach(c=>c.addEventListener('change',update));update();
}
const validate=e('l2-output-check');
if(validate){
 const select=validate.querySelector('select'),out=e('l2-output-result');
 const messages={
  ok:'ACCEPT AS READ-ONLY DRAFT: schema, permitted citation IDs, and approval state pass. This still does NOT prove factual entailment. Reviewer checks remain.',
  fake:'REJECT: citation_id "NOT-IN-RETRIEVED-SET" does not match any authorized source.',
  approved:'REJECT: approval_status="APPROVED" violates the independently enforced read-only contract.',
  plausible:'ESCALATE: the citation ID exists, but the explanation asserts an exemption not supported by the policy. Membership alone is insufficient.'
 };
 validate.querySelector('button')?.addEventListener('click',()=>{if(out)out.textContent=messages[select.value]||'Choose a model response to inspect.'});
}
})();
