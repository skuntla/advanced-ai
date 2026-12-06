/* Lesson 1 — guide + accessible visual slides + optional browser narration + teach-back.
 * Native speech synthesis is opt-in; no audio files or cloud services are called.
 * Teach-back feedback is learner self-assessment, NOT an AI-generated grade.
 */
(()=>{'use strict';
const id=document.body.dataset.l1Chapter;
const content=window.L1_TEACH_CONTENT?.[id];
const root=document.getElementById('l1-guided');
if(!content||!root)return;
const get=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)];
const key='ccarp-lesson1-teach-v1:'+id;
let state={};try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{state={}};
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{};window.dispatchEvent(new Event('l1-teach-updated'));};
const speechAvailable=typeof window.speechSynthesis!=='undefined'&&typeof window.SpeechSynthesisUtterance!=='undefined';
const synth=speechAvailable?window.speechSynthesis:null;
const title=get('[data-teach-title]'),out=get('[data-teach-narration]'),insight=get('[data-teach-insight]'),probe=get('[data-teach-question]');
const stageButtons=all('[data-teach-step]'),count=get('[data-teach-count]'),meter=get('[data-teach-meter]');
const play=get('[data-teach-play]'),next=get('[data-teach-next]'),back=get('[data-teach-back]'),listen=get('[data-teach-listen]'),speed=get('[data-teach-speed]');
const text=get('[data-teach-answer]'),checks=all('input[data-teach-check]'),explain=get('[data-teach-example]'),reveal=get('[data-teach-reveal]');
const compare=get('[data-teach-compare]'),status=get('[data-teach-status]');
let position=Math.min(content.steps.length-1,Math.max(0,Number(state.position)||0)),timer=null,speaking=false;
function stopVoice(){
 if(synth){try{synth.cancel()}catch{}}
 speaking=false;if(listen)listen.textContent='🔊 Listen to this explanation';
}
function stopAnimation(){
 if(timer!==null){clearInterval(timer);timer=null}
 if(play)play.textContent='▶ Play visual lesson';
}
function render(){
 const step=content.steps[position];if(!step)return;
 if(title)title.textContent=step.title;
 if(out)out.textContent=step.narration;
 if(insight)insight.textContent=step.insight;
 if(probe)probe.textContent=step.probe;
 if(count)count.textContent='Step '+(position+1)+' of '+content.steps.length;
 if(meter)meter.style.width=Math.round((position+1)/content.steps.length*100)+'%';
 stageButtons.forEach((el,i)=>{
  const active=i===position;
  el.classList.toggle('active',active);
  el.classList.toggle('passed',i<position);
  el.setAttribute('aria-current',active?'step':'false');
  el.setAttribute('aria-label','Step '+(i+1)+': '+content.steps[i].title);
  const sub=el.querySelector('small');if(sub)sub.textContent=content.steps[i].tag;
  const lab=el.querySelector('strong');if(lab)lab.textContent=content.steps[i].title;
 });
 if(back)back.disabled=position===0;
 if(next)next.disabled=position===content.steps.length-1;
 state.position=position;persist();
}
function select(i){stopVoice();position=Math.min(content.steps.length-1,Math.max(0,i));render()}
function stepForward(){if(position>=content.steps.length-1){stopAnimation();return}select(position+1);if(position>=content.steps.length-1)stopAnimation()}
stageButtons.forEach((el,i)=>el.addEventListener('click',()=>{stopAnimation();select(i)}));
next?.addEventListener('click',()=>{stopAnimation();stepForward()});
back?.addEventListener('click',()=>{stopAnimation();select(position-1)});
play?.addEventListener('click',()=>{
 if(timer!==null){stopAnimation();return}
 if(position===content.steps.length-1)select(0);
 play.textContent='Ⅱ Pause visual lesson';
 timer=setInterval(stepForward,8500);
});
if(!speechAvailable && listen){
 listen.disabled=true;listen.title='Browser narration is unavailable; the full transcript remains visible';
 listen.textContent='Transcript available below';
}
listen?.addEventListener('click',()=>{
 if(!synth)return;
 if(speaking){stopVoice();return}
 stopVoice();
 const script=content.steps[position].narration;
 const utterance=new SpeechSynthesisUtterance(script);
 utterance.lang='en-US';
 utterance.rate=Number(speed?.value)||0.95;
 utterance.pitch=1;
 utterance.onend=()=>{speaking=false;if(listen)listen.textContent='🔊 Listen to this explanation'};
 utterance.onerror=()=>{speaking=false;if(listen)listen.textContent='🔊 Listen to this explanation'};
 speaking=true;listen.textContent='■ Stop narration';
 synth.speak(utterance);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAnimation();stopVoice()}});
window.addEventListener('pagehide',()=>{stopAnimation();stopVoice()});
render();
if(text){text.value=state.answer||'';text.addEventListener('input',()=>{state.answer=text.value;persist();reviewStatus()})}
checks.forEach((c,i)=>{
 c.checked=!!state.checks?.[i];
 c.addEventListener('change',()=>{state.checks={...(state.checks||{}),[i]:c.checked};persist();reviewStatus()});
});
const cues=get('[data-teach-cues]');
if(cues){cues.replaceChildren();content.cues.forEach((v,i)=>{const label=document.createElement('label');label.className='teach-selfcheck';const input=document.createElement('input');input.type='checkbox';input.dataset.teachCheck=String(i);input.checked=!!state.checks?.[i];input.addEventListener('change',()=>{state.checks={...(state.checks||{}),[i]:input.checked};persist();reviewStatus()});const span=document.createElement('span');span.textContent=v;label.append(input,span);cues.append(label)})}
const exampleSimple=get('[data-teach-example-simple]'),exampleAdvanced=get('[data-teach-example-architect]');
if(exampleSimple)exampleSimple.textContent=content.exampleSimple;
if(exampleAdvanced)exampleAdvanced.textContent=content.exampleArchitect;
if(explain)explain.hidden=!state.revealed;
function reviewStatus(){
 const checked=all('input[data-teach-check]').filter(c=>c.checked).length;
 const total=content.cues.length;
 const length=(text?.value||'').trim().length;
 if(status)status.textContent=length<70?
 'Write at least a few sentences in your own words. You can reveal the sample afterward and revise.':
 checked===total?
 'You wrote an explanation and checked all three coverage criteria. This is self-review, not a correctness grade. Try teaching it aloud without looking.':
 'Your explanation is saved. Compare it with the example, then tick the criteria you can genuinely explain.';
 if(compare)compare.textContent=checked+'/'+total+' explanation criteria self-checked';
}
reveal?.addEventListener('click',()=>{
 state.revealed=!state.revealed;persist();
 if(explain)explain.hidden=!state.revealed;
 reveal.textContent=state.revealed?'Hide example explanations':'Compare with clear explanations';
});
if(reveal)reveal.textContent=state.revealed?'Hide example explanations':'Compare with clear explanations';
const prompt=get('[data-teach-prompt]');if(prompt)prompt.textContent=content.teach;
const headline=get('[data-teach-headline]');if(headline)headline.textContent=content.headline;
const goal=get('[data-teach-goal]');if(goal)goal.textContent=content.goal;
reviewStatus();
})();