/* GA4 interactions for the four standalone tools. No prompt text is transmitted. */
(function(){
'use strict';
const names={
 'Its_a_Bing_Thing_Text_Studio_Creative_Hub.html':'text_studio_creative_hub',
 'Its_a_Bing_Thing_Prompt_Scrabble.html':'prompt_scrabble',
 'Its_a_Bing_Thing_Sassy_Prompt_Studio.html':'sassy_prompt_studio',
 'premium-pinball-prompt-creater.html':'premium_pinball_prompt_creator'
};
const page=decodeURIComponent(location.pathname.split('/').pop()||'');
const tool=names[page];if(!tool)return;
function emit(event){if(typeof window.gtag==='function')window.gtag('event',event,{tool_name:tool});}
function recordReady(button,output,event){
 const el=document.getElementById(button);if(!el)return;
 el.addEventListener('click',()=>{
   queueMicrotask(()=>{const field=document.getElementById(output);const value=field && ('value' in field?field.value:field.textContent);if(value && value.trim())emit(event);});
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
function init(){
 if(tool==='text_studio_creative_hub')recordReady('surprise','prompt','prompt_generated');
 else if(tool==='prompt_scrabble')for(const id of ['demoFromStart','demo','reroll'])recordReady(id,'prompt','prompt_generated');
 else if(tool==='sassy_prompt_studio')for(const id of ['generate','random','again'])recordReady(id,'output','prompt_generated');
 else if(tool==='premium_pinball_prompt_creator'){
  const output=document.getElementById('output');
  if(output){const observer=new MutationObserver(()=>{if(output.textContent.trim()&&!document.getElementById('copy')?.disabled){observer.disconnect();emit('prompt_generated');}});observer.observe(output,{childList:true,characterData:true,subtree:true});}
 }
}
})();