/* Lesson 1 / Topic 1 — focused, accessible, single-step learning.
 * No telemetry or API calls. Optional browser voice; writing is never required.
 * Studied status is recorded in the existing Lesson 1 local progress key.
 */
(()=>{'use strict';
 const STORAGE='ccarp-lesson1-topic1-v1';
 const CHAPTERS='ccarp-lesson1-chapters-v1';
 let saved={};
 try{saved=JSON.parse(localStorage.getItem(STORAGE)||'{}')||{}}catch{saved={}}
 const persist=()=>{try{localStorage.setItem(STORAGE,JSON.stringify(saved))}catch{}};
 const steps=[...document.querySelectorAll('[data-t1-step]')];
 const stepCount=steps.length;
 if(stepCount!==5)return;
 const progress=document.getElementById('t1-progress');
 const progressText=document.getElementById('t1-progress-text');
 const progressBar=document.getElementById('t1-progress-bar');
 const prev=document.getElementById('t1-previous');
 const next=document.getElementById('t1-next');
 const note=document.getElementById('t1-saved');
 const voiceAvailable='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
 let current=Math.min(stepCount-1,Math.max(0,Number(saved.step)||0));
 let isSpeaking=false;
 let currentVoiceButton=null;
 function stopVoice(){
  if(voiceAvailable){try{window.speechSynthesis.cancel()}catch{}}
  isSpeaking=false;
  if(currentVoiceButton){currentVoiceButton.textContent='Listen to explanation';currentVoiceButton.setAttribute('aria-pressed','false')}
  currentVoiceButton=null;
 }
 function paint({focus=false}={}){
  steps.forEach((section,i)=>{section.hidden=i!==current;});
  const percent=Math.round((current+1)*100/stepCount);
  if(progressText)progressText.textContent='Step '+(current+1)+' of '+stepCount;
  if(progressBar){progressBar.style.width=percent+'%';progressBar.setAttribute('aria-valuenow',String(current+1));progressBar.setAttribute('aria-valuemax',String(stepCount))}
  if(prev)prev.hidden=current===0;
  if(next)next.textContent=current===stepCount-1?'Finish topic and continue →':'Next step →';
  if(note)note.textContent='Progress saves automatically on this browser. Writing and revealing answers are optional.';
  saved.step=current;persist();
  if(focus){
   const title=steps[current].querySelector('h2');
   if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true})}
   progress?.scrollIntoView({behavior:'auto',block:'start'});
  }
 }
 prev?.addEventListener('click',()=>{
  if(current===0)return;
  stopVoice();current--;paint({focus:true});
 });
 next?.addEventListener('click',()=>{
  stopVoice();
  if(current<stepCount-1){current++;paint({focus:true});return;}
  saved.completed=true;persist();
  try{
   const chapters=JSON.parse(localStorage.getItem(CHAPTERS)||'{}')||{};
   chapters.problem=true;
   localStorage.setItem(CHAPTERS,JSON.stringify(chapters));
  }catch{}
  window.location.assign('02-discovery-interview.html');
 });
 steps.forEach((section,i)=>{
  const textarea=section.querySelector('textarea[data-t1-response]');
  if(textarea){
   textarea.value=(saved.notes&&saved.notes[i])||'';
   textarea.addEventListener('input',()=>{
    saved.notes={...(saved.notes||{}),[i]:textarea.value};persist();
   });
  }
  const reveal=section.querySelector('[data-t1-reveal]');
  const answer=section.querySelector('[data-t1-answer]');
  if(reveal && answer){
   const open=Boolean(saved.revealed?.[i]);
   answer.hidden=!open;
   reveal.textContent=open?'Hide example answer':'Reveal explanation';
   reveal.setAttribute('aria-expanded',String(open));
   reveal.setAttribute('aria-controls',answer.id);
   reveal.addEventListener('click',()=>{
    const isOpen=answer.hidden;
    answer.hidden=!isOpen;
    reveal.textContent=isOpen?'Hide example answer':'Reveal explanation';
    reveal.setAttribute('aria-expanded',String(isOpen));
    saved.revealed={...(saved.revealed||{}),[i]:isOpen};
    persist();
   });
  }
  const listen=section.querySelector('[data-t1-listen]');
  if(listen){
   if(!voiceAvailable){
    listen.disabled=true;listen.textContent='Audio not available in this browser';
   }else{
    listen.setAttribute('aria-pressed','false');
    listen.addEventListener('click',()=>{
     if(isSpeaking && currentVoiceButton===listen){stopVoice();return;}
     stopVoice();
     const explanation=section.querySelector('[data-t1-explanation]');
     if(!explanation)return;
     const text=explanation.textContent.replace(/\s+/g,' ').trim();
     if(!text)return;
     const speech=new SpeechSynthesisUtterance(text);
     speech.lang='en-US';speech.rate=0.95;
     currentVoiceButton=listen;isSpeaking=true;
     listen.textContent='Stop listening';listen.setAttribute('aria-pressed','true');
     speech.onend=()=>{if(currentVoiceButton===listen){isSpeaking=false;currentVoiceButton=null;listen.textContent='Listen to explanation';listen.setAttribute('aria-pressed','false')}};
     speech.onerror=()=>{if(currentVoiceButton===listen){isSpeaking=false;currentVoiceButton=null;listen.textContent='Listen to explanation';listen.setAttribute('aria-pressed','false')}};
     try{window.speechSynthesis.speak(speech)}catch{stopVoice()}
    });
   }
  }
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});
 window.addEventListener('pagehide',stopVoice);
 paint();
})();