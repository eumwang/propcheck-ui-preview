/* トップ31社比較表：新しく入った3社（Tradeify FX・Eightcap Challenges・Upcomers）に「公式HP ↗」を足す（ほかの会社と同じ a.company-official。紹介リンクではないので PR なし）。
   URL はサイトのデータ（perf-data の各社 links.official、affiliate は null）から取り、公式サイトを開いて確かめたもの。collapse-*.js は変えずに後から足す。【K】PROPCHECK 2026-11-30 YAMAAN依頼 */
(()=>{'use strict';
const URLS={'tradeifyfx-fx-cfd':'https://www.tradeifyfx.co/','eightcapchallenges-fx-cfd':'https://challenges.eightcap.com/','upcomers-fx-cfd':'https://www.upcomers.com/'};
const lang=(document.documentElement.lang||'ja').slice(0,2);
const T=({ja:['公式HP ↗','公式HP'],en:['Official ↗','Official website'],ko:['공식 HP ↗','공식 홈페이지']})[lang]||['公式HP ↗','公式HP'];
function update(){q=false;
 Object.entries(URLS).forEach(([id,url])=>{
  document.querySelectorAll('#comparison-body tr[data-company-id="'+id+'"] .company-actions').forEach(box=>{
   if(box.querySelector('a.company-official'))return;
   const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.className='company-official';a.textContent=T[0];a.title=T[1];box.append(a);
  });
 });}
let q=false;function schedule(){if(q)return;q=true;queueMicrotask(update);}
const body=document.querySelector('#comparison-body');
if(body)new MutationObserver(schedule).observe(body,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
})();
