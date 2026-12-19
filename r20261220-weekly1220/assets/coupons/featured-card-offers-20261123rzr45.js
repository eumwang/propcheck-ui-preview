/* トップのおすすめ業者カード「特典」の期間限定差し替え（2026-10-31 YAMAAN 依頼・プレビュー・未承認）
   RZR Funded：2026-11-27T23:59:59Z（11/28 08:59 JST）まで GOLDRUSH（形は Propr の SPOOKY と同じ）。期限を過ぎたら元のカード表示（NEW35）に戻す。
   Propr：期限まで差し替え。期限を過ぎたら元のカード表示に戻す。 */
(()=>{'use strict';
const lang=document.documentElement.lang.startsWith('ko')?'ko':document.documentElement.lang.startsWith('en')?'en':'ja';
const T={ja:['特典','コード'],en:['Perk','Code'],ko:['혜택','코드']}[lang];
/* 日替わりコードごとの表示（[説明, 短い説明]）。新しい日のコードはここに足す。無いコードの日は元に戻る */
const RZR_SHORT={RZRUNDEAD:{ja:['全チャレンジ 50%OFF · 11/1（日）16:00まで（日本時間）','全チャレンジ 50%OFF'],en:['50% off all challenges · Until 11/1 07:00 UTC','50% off all challenges'],ko:['모든 챌린지 50% 할인 · 11/1(일) 16:00까지(한국 시간)','모든 챌린지 50% 할인']}};
function rzr(){const now=Date.now();const o=(window.RZR_DAILY_OFFERS||[]).filter(x=>x&&x.code&&Date.parse(x.start)<=now&&now<Date.parse(x.start)+864e5).sort((a,b)=>Date.parse(b.start)-Date.parse(a.start))[0];
 const s=o&&RZR_SHORT[o.code];return s?{code:o.code,l:s[lang]||s.ja}:null;}
const nb=s=>s.split(/( )|\|/).map(t=>t===undefined?'':t===' '?t:[...t].join('\u2060')).join('');
const LIST={
 'hantec-fx-cfd':()=>Date.now()<Date.parse('2026-12-21T09:00:00+09:00')?{code:'RZR3',l:{ja:[nb('25%OFF＋|1つ購入で|もう1つ無料 · 12/21（月）|08:59まで|（日本時間）'),nb('25%OFF＋|1つ購入で|もう1つ無料')],en:['25% off + buy one get one free · Until 12/20 23:59 UTC','25% off + buy one get one free'],ko:[nb('25% 할인 + 1개 구매 시 1개 무료 · 12/21(월) 08:59까지(한국 시간)'),nb('25% 할인 + 1개 구매 시 1개 무료')]}[lang]}:(Date.now()<Date.parse('2026-11-30T00:00:00Z')?{code:'BLACK1869',l:{ja:['全チャレンジ 50%OFF · 11/30（月）08:59まで（日本時間）','全チャレンジ 50%OFF'],en:['50% off RZR Funded challenges · Until 11/29 23:59 UTC','50% off challenges'],ko:['RZR Funded 챌린지 50% 할인 · 11/30(월) 08:59까지(한국 시간)','챌린지 50% 할인']}[lang]}:null),
 'propr-onchain':()=>Date.now()<Date.parse('2026-12-24T09:00:00+09:00')?{code:'SANTA20',l:{ja:[nb('全チャレンジ 20%OFF · 12/24（木）|08:59まで|（日本時間）'),nb('全チャレンジ 20%OFF')],en:['20% off all challenges · Until 12/23 23:59 UTC','20% off all challenges'],ko:[nb('전 챌린지 20% 할인 · 12/24(목) 08:59까지(한국 시간)'),nb('전 챌린지 20% 할인')]}[lang]}:(Date.now()<Date.parse('2026-12-01T09:00:00+09:00')?{code:'BF20',l:{ja:['全チャレンジ 20%OFF · 12/1（火）8:59まで（日本時間）','全チャレンジ 20%OFF'],en:['20% off all challenges · Until 11/30 23:59 UTC','20% off all challenges'],ko:['전 챌린지 20% 할인 · 12/1(화) 8:59까지(한국 시간)','전 챌린지 20% 할인']}[lang]}:null)
};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let busy=false;
function update(){if(busy)return;busy=true;try{
 document.querySelectorAll('.featured-card[data-company-id]').forEach(card=>{
  const f=LIST[card.dataset.companyId];if(!f)return;const box=card.querySelector('.fc-offer');if(!box)return;
  if(!('pcOrig' in box.dataset)){box.dataset.pcOrig=box.innerHTML;box.dataset.pcOrigClass=box.className;}
  const o=f();const key=o?o.code+'|'+o.l[0]:'';if(box.dataset.pcKey===key)return;box.dataset.pcKey=key;
  if(!o){box.innerHTML=box.dataset.pcOrig;box.className=box.dataset.pcOrigClass;box.removeAttribute('aria-hidden');if(box.classList.contains('fc-offer-empty'))box.setAttribute('aria-hidden','true');return;}
  box.className='fc-offer';box.removeAttribute('aria-hidden');
  box.innerHTML=`<span class="fc-offer-content"><small>${esc(T[0])}</small><span class="fc-offer-label">${esc(o.l[0])}</span><span class="fc-offer-short">${esc(o.l[1])}</span></span><span class="fc-offer-code"><small>${esc(T[1])}</small><strong${o.code.length>8?' style="font-size:12px;white-space:nowrap;overflow-wrap:normal"':''}>${esc(o.code)}</strong></span>`;
 });}finally{busy=false;}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
new MutationObserver(()=>update()).observe(document.documentElement,{childList:true,subtree:true});
setInterval(update,60000);
})();
