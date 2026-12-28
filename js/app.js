/* 啟動：圖片路徑、時段佈景、讀資料、開卡牌櫃 */
// 卡牌和卡冊資料（const 放在最外層，cards.js 和 binders.js 直接用這兩個名字）
const CD=[],CB=[];

// 資料裡寫的是 cards/檔名.jpg；實際存的是兩張 webp：檔名_thumb_400w.webp（列表）和 檔名_full_1200w.webp（大圖）
{const RE=/^(cards\/[\w-]+)\.(jpe?g|png)$/i;
window.fwImg=(u,k)=>{const m=typeof u==='string'&&RE.exec(u);return m?m[1]+(k==='f'?'_full_1200w.webp':'_thumb_400w.webp'):u};
window.fwImgA=(u,sizes)=>RE.test(u||'')?`src="${fwImg(u,'t')}" srcset="${fwImg(u,'t')} 400w, ${fwImg(u,'f')} 1200w" sizes="${sizes||'400px'}"`:`src="${u||''}"`}

// 佈景跟著台北時間換：3 凌晨 03–07、0 早上 07–15、1 傍晚 15–19、2 晚上 19–隔天 03
{const room=document.getElementById('cards');
const time=()=>{const h=+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:'Asia/Taipei'}).format(new Date());room.dataset.t=h<3||h>=19?2:h<7?3:h<15?0:1};
time();setInterval(time,60000)}

{const box=document.getElementById('cdroom');
const get=async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error(u+' '+r.status);return r.json()};
const start=async()=>{
  box.innerHTML='<p class="small">卡牌收藏櫃載入中……</p>';
  try{const [cards,binders]=await Promise.all([get('data/cards.json'),get('data/binders.json')]);CD.push(...cards);CB.push(...binders)}
  catch(e){console.error(e);box.innerHTML='<p class="small">卡牌資料載入失敗，<button type="button" class="btn" data-cdretry>再試一次</button></p>';return}
  FWcardsInit()};
box.addEventListener('click',e=>{if(e.target.closest('[data-cdretry]'))start()});
start()}
