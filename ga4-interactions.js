/* Privacy-safe successful action tracking. Loaded explicitly by each tool page. */
(function(){'use strict';
const tool=document.currentScript?.dataset.toolName;if(!tool)return;
const $=id=>document.getElementById(id);
function emit(event){if(typeof window.gtag==='function')window.gtag('event',event,{tool_name:tool});}
function ready(){
if(tool==='text_studio_creative_hub'){
$('surprise')?.addEventListener('click',()=>queueMicrotask(()=>{if($('prompt')?.value.trim())emit('prompt_generated');}));
}else if(tool==='sassy_prompt_studio'){
for(const id of ['generate','random'])$(id)?.addEventListener('click',()=>queueMicrotask(()=>{if($('output')?.value.trim())emit('prompt_generated');}));
}else if(tool==='premium_pinball'){
const out=$('output');if(out)new MutationObserver(()=>{if(out.textContent.trim()&&!$('copy')?.disabled)emit('prompt_generated');}).observe(out,{childList:true,characterData:true,subtree:true});
}else if(tool==='prompt_scrabble'){
const result=$('result'),out=$('prompt');if(result&&out){let last='';const check=()=>{const value=out.value.trim();if(!result.classList.contains('hidden')&&value&&value!==last){last=value;emit('prompt_generated');}};new MutationObserver(check).observe(result,{attributes:true,attributeFilter:['class']});for(const id of ['demo','demoFromStart','reroll'])$(id)?.addEventListener('click',()=>queueMicrotask(check));}
}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
