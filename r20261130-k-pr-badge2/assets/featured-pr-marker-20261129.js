/* トップ注目4社カード：特典枠の「特典」ラベルの横に PR マークを付ける（既存JSは変えずに後から足す）。
   PC は「特典」ラベルの横、スマホ（ラベルが隠れる幅）は短い説明の前に出す。【K】PROPCHECK 2026-11-29 YAMAAN依頼 */
(()=>{'use strict';
function mk(){const s=document.createElement('span');s.className='kp-fc-pr';s.textContent='PR';return s;}
function update(){
 document.querySelectorAll('.featured-card[data-company-id] .fc-offer:not(.fc-offer-empty) .fc-offer-content').forEach(c=>{
  const lab=c.querySelector(':scope>small');
  if(lab&&!lab.querySelector('.kp-fc-pr'))lab.appendChild(mk());
  const sh=c.querySelector(':scope>.fc-offer-short');
  if(sh&&!sh.querySelector('.kp-fc-pr'))sh.insertBefore(mk(),sh.firstChild);
 });}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
new MutationObserver(()=>update()).observe(document.documentElement,{childList:true,subtree:true});
})();
