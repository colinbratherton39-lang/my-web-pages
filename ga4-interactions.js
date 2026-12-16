/* Privacy-safe, success-only GA4 interaction hooks for Bing Thing tools. */
(function(){'use strict';
const pages={
'Its_a_Bing_Thing_Text_Studio_Creative_Hub.html':'text_studio_creative_hub',
'Its_a_Bing_Thing_Prompt_Scrabble.html':'prompt_scrabble',
'Its_a_Bing_Thing_Sassy_Prompt_Studio.html':'sassy_prompt_studio',
'premium-pinball-prompt-creater.html':'premium_pinball'
};
const page=decodeURIComponent(location.pathname.split('/').pop());const tool=pages[page];if(!tool)return;
const $=id=>document.getElementById(id);
function emit(event){if(typeof window.gtag==='function')window.gtag('event',event,{tool_name:tool});}
function ready(){
if(tool==='text_studio_creative_hub'){
$('surprise')?.addEventListener('click',()=>queueMicrotask(()=>{if($('prompt')?.value.trim())emit('prompt_generated');}));
// Copy success is observed through the application's existing status update after writeText resolves.
}else if(tool==='sassy_prompt_studio'){
for(const id of ['generate','random'])$(''+id)?.addEventListener('click',()=>queueMicrotask(()=>{if($('output')?.value.trim())emit('prompt_generated');}));
}else if(tool==='prompt_scrabble'){
// Prompt becomes available at game completion, demonstration and reroll.
const output=$('prompt');if(output){let old='';new MutationObserver(()=>{if(!$('result')?.classList.contains('hidden')&&output.value.trim()&&output.value!==old){old=output.value;emit('prompt_generated');}}).observe($('result'),{attributes:true,attributeFilter:['class']});}
}else if(tool==='premium_pinball'){
const output=$('output');if(output){new MutationObserver(()=>{if(output.textContent.trim()&&!$('#copy')?.disabled)emit('prompt_generated');}).observe(output,{childList:true,characterData:true,subtree:true});}
}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
