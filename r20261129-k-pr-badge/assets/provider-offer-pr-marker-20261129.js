/* 各社の評価ページ：PR マークを足す（既存の JS は変えずに後から足す）。【K】PROPCHECK 2026-11-29 YAMAAN依頼
   1) 特典枠の「特典」ラベルの横（RZR Funded・FundedHive・Hypernova・Propr・Moneta Funded・Fundora・IC Funded、枠がある場合だけ）
   2) 紹介リンク・報酬の入るコードにつながる「公式サイト ↗」「公式サイトで登録する ↗」ボタンのすぐそば（ボタン名は変えない） */
(()=>{'use strict';
const IDS=['hantec-fx-cfd','rzr-funded','fundedhive-onchain','hypernova-onchain','propr-onchain','monetafunded-fx-cfd','fundora-fx-cfd','icfunded-fx-cfd'];
const PAID=/affiliateId=2907|hn\.xyz\/r\/|app\.propr\.xyz\/r\/|partners\.fundora-trading\.com\/click|checkout\.icfunded\.com\/products\?aff=ponchai|^https:\/\/fundedhive\.com\/$|monetafunded\.com\/\?coupon=PONCHAI/i;
function mk(cls){const s=document.createElement(cls?'small':'span');s.className=cls||'kp-fc-pr';s.textContent='PR';return s;}
function update(){
 const sid=(location.pathname.match(/\/companies\/([^/]+)/)||[])[1];
 if(!IDS.includes(sid))return;
 document.querySelectorAll('[data-provider-offer]').forEach(sec=>{
  const k=sec.querySelector('.pc19-coupon-row .pc19-coupon-benefit>.pc19-coupon-kicker:not([hidden])');
  if(k&&!k.querySelector('.kp-fc-pr'))k.appendChild(mk());
 });
 document.querySelectorAll('.af-cta').forEach(box=>{
  const a=box.querySelector('.af-buttons a.af-register');
  if(!a||!PAID.test(a.getAttribute('href')||'')||box.querySelector(':scope>.af-pr-marker'))return;
  box.insertBefore(mk('af-pr-marker'),box.firstChild);
 });
 document.querySelectorAll('.detail-phase1-actions>a.link-button:not(.affiliate)').forEach(a=>{
  if(!PAID.test(a.getAttribute('href')||''))return;
  const prev=a.previousElementSibling;if(prev&&prev.classList.contains('kp-btn-pr'))return;
  a.before(mk('af-pr-marker kp-btn-pr'));
 });}
let q=false;function schedule(){if(q)return;q=true;queueMicrotask(()=>{q=false;update();});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
})();
