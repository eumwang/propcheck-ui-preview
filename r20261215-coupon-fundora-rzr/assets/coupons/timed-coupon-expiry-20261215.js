/* 期限つきクーポン表示：data-pc-until（ISO 8601）を過ぎたら非表示にする（2026-12-15 RZR3。ガイド用） */
(()=>{'use strict';
function update(){const now=Date.now();document.querySelectorAll('[data-pc-until]').forEach(e=>{const t=Date.parse(e.getAttribute('data-pc-until'));if(t&&now>=t)e.style.display='none';});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
setInterval(update,60000);
})();
