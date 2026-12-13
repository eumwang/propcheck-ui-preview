/* isolation-company-r20261116b: hide current overall score/rank on isolated firm pages; show isolation wording in the hero */
(()=>{const ISO=[{"service_id":"fundedtradingplus-fx-cfd","name":"Funded Trading Plus","overall_v6":61.13,"rank_v6":12,"penalty":0,"last_review_date":"2025-11-21","people_firsthand_90d":0,"return_threshold_people_90d":3,"wording":{"ja":"Funded Trading Plus：直近の口コミが少ないため、順位から外して別枠で表示しています（最後の口コミ：2025-11-21）。直近90日に本人の体験の口コミを書いた人が3人以上になったら順位に戻します。","en":"Funded Trading Plus: Shown separately and not ranked because there are few recent reviews (last review: 2025-11-21). It returns to the ranking once 3 or more people have posted first-hand reviews in the last 90 days.","ko":"Funded Trading Plus: 최근 리뷰가 적어 순위에서 제외하고 별도로 표시합니다(마지막 리뷰: 2025-11-21). 최근 90일 동안 직접 경험 리뷰를 쓴 사람이 3명 이상이 되면 순위로 돌아갑니다."},"last_review_label":{"ja":"最後の口コミ","en":"Last review","ko":"마지막 리뷰"},"score_shown":false},{"service_id":"thinkcapital-fx-cfd","name":"ThinkCapital","overall_v6":59.26,"rank_v6":15,"penalty":0,"last_review_date":"2026-02-09","people_firsthand_90d":0,"return_threshold_people_90d":3,"wording":{"ja":"ThinkCapital：直近の口コミが少ないため、順位から外して別枠で表示しています（最後の口コミ：2026-02-09）。直近90日に本人の体験の口コミを書いた人が3人以上になったら順位に戻します。","en":"ThinkCapital: Shown separately and not ranked because there are few recent reviews (last review: 2026-02-09). It returns to the ranking once 3 or more people have posted first-hand reviews in the last 90 days.","ko":"ThinkCapital: 최근 리뷰가 적어 순위에서 제외하고 별도로 표시합니다(마지막 리뷰: 2026-02-09). 최근 90일 동안 직접 경험 리뷰를 쓴 사람이 3명 이상이 되면 순위로 돌아갑니다."},"last_review_label":{"ja":"最後の口コミ","en":"Last review","ko":"마지막 리뷰"},"score_shown":false},{"service_id":"superfunded-fx-cfd","name":"SuperFunded","overall_v6":54.26,"rank_v6":20,"penalty":0,"wording":{"ja":"SuperFunded：Eightcap Challenges に統合したため、順位から外して別枠で表示しています（統合：2026-11-18）。こちらの点数は Eightcap Challenges の点数と混ぜていません。新規の申し込みと現行のルールは Eightcap Challenges のページで確認してください。","en":"SuperFunded: Shown separately and not ranked because it is now part of Eightcap Challenges (integration: 18 November 2026). PROP CHECK scores for SuperFunded and Eightcap Challenges are kept separate. For new purchases and current rules, see the Eightcap Challenges page.","ko":"SuperFunded: Eightcap Challenges로 통합되어 순위에서 제외하고 별도로 표시합니다(통합: 2026-11-18). 이 사이트의 SuperFunded 점수와 Eightcap Challenges 점수는 합치지 않았습니다. 신규 신청과 현재 규칙은 Eightcap Challenges 페이지에서 확인해 주세요."},"score_shown":false,"reason":"integration","integrated_into":"eightcapchallenges-fx-cfd","integrated_on":"2026-11-18"}];
const L=document.documentElement.lang.startsWith('ko')?'ko':document.documentElement.lang.startsWith('en')?'en':'ja';
const sid=document.body.dataset.initialCompany||location.pathname.split('/').filter(Boolean).at(-1);
const row=ISO.find(x=>x.service_id===sid);if(!row)return;
const st=document.createElement('style');
st.textContent='.pc-iso-page{margin:12px 0 0;padding:12px 14px;border:1px solid #d1d5db;border-radius:10px;background:#f9fafb;font-size:14px;line-height:1.65;max-width:36rem}.pc-iso-hide-score .detail-phase1-score,.pc-iso-hide-score [data-column="score"],.pc-iso-hide-score .table-score,.pc-iso-hide-score .pc-rd-pos,.pc-iso-hide-score .pc-rd-diff,.pc-iso-hide-score .detail-score,.pc-iso-hide-score .hero-score,.pc-iso-hide-score .overall-score{display:none!important}';
document.head.appendChild(st);document.body.classList.add('pc-iso-hide-score');
function place(){
  const slot=document.querySelector('.detail-phase1-score');
  const existing=document.querySelector('.pc-iso-page');
  const dest=slot||document.querySelector('#detail-title, .detail-phase1-brand h2, h1');
  if(!dest)return;
  if(existing){
    if(slot && existing.previousElementSibling!==slot && existing.parentElement!==slot.parentElement){slot.after(existing)}
    return;
  }
  const d=document.createElement('div');d.className='pc-iso-page';d.setAttribute('role','note');d.textContent=row.wording[L];
  if(slot)slot.after(d);else dest.after(d);
}
place();new MutationObserver(place).observe(document.body,{childList:true,subtree:true});
})();
