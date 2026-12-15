/* r20261130-superfunded-quarantine-b: show .pc-sf-migrate under the JS-rendered company name. body.company-route hides .detail-heading. */
(()=>{
  function place(){
    const src=document.querySelector('.detail-heading .pc-sf-migrate');
    if(!src)return;
    const dest=document.querySelector('#detail-root .detail-phase1-brand h2');
    if(!dest)return;
    const existing=document.querySelector('#detail-root .pc-sf-migrate');
    if(existing){
      if(existing.innerHTML!==src.innerHTML) existing.innerHTML=src.innerHTML;
      return;
    }
    const n=src.cloneNode(true);
    n.setAttribute('data-pc-sf-migrate-js','1');
    dest.after(n);
  }
  place();
  new MutationObserver(place).observe(document.documentElement,{childList:true,subtree:true});
})();
