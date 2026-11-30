/* トップ31社比較表：「比較データを開く ▾」の行（tr.fold-footer）が2本続くのを直す（collapse-v197.js / collapse-v198-*.js は変えずに後から足す）。
   原因：collapse-*.js が各社の行の直後に fold-footer を作ったあと、rank-delta-h20261123v77.js の hideIsolated() が順位から外す会社（ThinkCapital・Funded Trading Plus）の行だけを消すため、その2社の fold-footer が残る（本番でも同じ）。
   直し方：会社の行（tr[data-company-id]）の直後にない fold-footer（＝持ち主の行がいない残りもの。押しても何も開かない）だけ見えなくする（hidden＋display:none !important。スマホ用CSSが display:block !important のため。要素は消さないので表の行数は本番と同じ）。【K】PROPCHECK 2026-11-30 YAMAAN依頼 */
(()=>{'use strict';
const body=document.querySelector('#comparison-body');if(!body)return;
function clean(){q=false;
 body.querySelectorAll(':scope>tr.fold-footer').forEach(f=>{
  let p=f.previousElementSibling;while(p&&p.dataset.kpOrphan)p=p.previousElementSibling;
  const orphan=!p||!p.matches('tr[data-company-id]');
  if(orphan&&!f.hidden){f.hidden=true;f.style.setProperty('display','none','important');f.setAttribute('aria-hidden','true');f.dataset.kpOrphan='true';}
  else if(!orphan&&f.dataset.kpOrphan){f.hidden=false;f.style.removeProperty('display');f.removeAttribute('aria-hidden');delete f.dataset.kpOrphan;}
 });}
let q=false;function schedule(){if(q)return;q=true;queueMicrotask(clean);}
new MutationObserver(schedule).observe(body,{childList:true});
clean();
})();
