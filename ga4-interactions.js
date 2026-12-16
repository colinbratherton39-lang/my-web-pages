/* Privacy-safe GA4 actions. Each HTML page loads this with its explicit tool identity.
   No prompts, clipboard text, or user input are sent as event parameters. */
(function(){
'use strict';
const tool=document.currentScript?.dataset.toolName;
if(!['text_studio_creative_hub','prompt_scrabble','sassy_prompt_studio','premium_pinball'].includes(tool))return;
const $=id=>document.getElementById(id);
const emit=event=>{if(typeof window.gtag==='function')window.gtag('event',event,{tool_name:tool});};
const valueOf=el=>el?('value' in el?String(el.value):el.textContent||'').trim():'';
function observeAction(ids,outputId,ready){
 const out=$(outputId);if(!out)return;
 for(const id of ids){
  const btn=$(id);if(!btn)return;
  btn.addEventListener('click',()=>{
   const before=valueOf(out);
   queueMicrotask(()=>{
    const after=valueOf(out);
    if(after && (!before || after!==before) && (!ready || ready()))emit('prompt_generated');
   });
  });
 }
}
function init(){
 if(tool==='text_studio_creative_hub')observeAction(['surprise'],'prompt');
 if(tool==='sassy_prompt_studio')observeAction(['generate','random','again'],'output');
 if(tool==='prompt_scrabble'){
  const result=$('result'),out=$('prompt');if(!result||!out)return;
  let previous=valueOf(out);
  const check=()=>{
   const next=valueOf(out);
   if(next && next!==previous && !result.classList.contains('hidden'))emit('prompt_generated');
   previous=next;
  };
  const observer=new MutationObserver(check);
  observer.observe(result,{attributes:true,attributeFilter:['class']});
  for(const id of ['demo','demoFromStart','reroll'])$(id)?.addEventListener('click',()=>queueMicrotask(check));
 }
 if(tool==='premium_pinball'){
  const out=$('output');if(!out)return;
  let previous=valueOf(out);
  new MutationObserver(()=>{
   const next=valueOf(out);
   if(next && next!==previous && !($('copy')?.disabled))emit('prompt_generated');
   previous=next;
  }).observe(out,{childList:true,characterData:true,subtree:true});
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
