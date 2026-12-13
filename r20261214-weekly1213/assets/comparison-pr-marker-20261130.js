/* トップ31社比較表：紹介リンク・クーポン付きURLの「公式HP ↗」の後ろに PR マーク（並び：業者詳細 → | 公式HP ↗ | PR）（collapse-v197.js / collapse-v198-*.js は変えずに後から足す）。
   対象6社：RZR Funded（hantec-fx-cfd）・Hypernova・Propr・Fundora・IC Funded・Moneta Funded。スマホ用の複製リンク（.mc-official）にも付ける。【K】PROPCHECK 2026-11-29 YAMAAN依頼／2026-11-30 位置を後ろへ（YAMAAN依頼） */
(()=>{'use strict';
const IDS=['hantec-fx-cfd','hypernova-onchain','propr-onchain','fundora-fx-cfd','icfunded-fx-cfd','monetafunded-fx-cfd'];
const PAID=/affiliateId=2907|hn\.xyz\/r\/|app\.propr\.xyz\/r\/|partners\.fundora-trading\.com\/click|checkout\.icfunded\.com\/products\?aff=ponchai|monetafunded\.com\/\?coupon=PONCHAI/i;
function update(){
 document.querySelectorAll('#comparison [data-company-id]').forEach(row=>{
  if(!IDS.includes(row.dataset.companyId))return;
  row.querySelectorAll('.company-actions a.company-official,.mc-official a').forEach(a=>{
   if(!PAID.test(a.getAttribute('href')||''))return;
   const nx=a.nextElementSibling;if(nx&&nx.classList.contains('kp-cmp-pr'))return;
   const s=document.createElement('span');s.className='kp-cmp-pr';s.textContent='PR';a.after(s);
  });
 });}
let q=false;function schedule(){if(q)return;q=true;queueMicrotask(()=>{q=false;update();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
})();
