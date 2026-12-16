/* BingSpark GA4 successful-action instrumentation.
   No prompt, wording, cast, clipboard contents, or other user input is transmitted. */
(function(){
  'use strict';
  function hubTrack(event){
    if(typeof window.gtag==='function'){
      window.gtag('event',event,{tool_name:'bingspark_prompt_studio'});
    }
  }
  function ready(){
    const generateButton=document.getElementById('generate');
    const copyButton=document.getElementById('copy');
    const copyNegativeButton=document.getElementById('copyNegative');
    if(!generateButton || !copyButton || !copyNegativeButton) return;

    // The existing generate handler runs first; check its resulting output.
    generateButton.addEventListener('click',function(){
      if(document.getElementById('output')?.value.trim()) hubTrack('prompt_generated');
    });

    // Wrap the app's copy function to verify that copying actually succeeded.
    // The original implementation treats execCommand failure as success, so
    // perform a verified clipboard write and keep the existing status message.
    async function trackedCopy(id){
      const field=document.getElementById(id);
      const content=field?.value.trim();
      if(!content) return;
      let copied=false;
      try{
        await navigator.clipboard.writeText(content);
        copied=true;
      }catch(err){
        field.focus();
        field.select();
        try{copied=document.execCommand('copy')===true;}catch(e){copied=false;}
      }
      const status=document.getElementById('status');
      if(copied){
        if(status) status.textContent='Copied to clipboard.';
        hubTrack('prompt_copied');
      }else if(status){
        status.textContent='Select the text and copy it manually.';
      }
    }
    copyButton.onclick=function(){return trackedCopy('output');};
    copyNegativeButton.onclick=function(){return trackedCopy('negative');};
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready,{once:true});
  else ready();
})();
