/* 휴대폰과 폴더블. PC 화면의 모양과 동작은 바꾸지 않는다. */
const touchy=matchMedia('(pointer:coarse)').matches;
/* 맨 위 안내 막대는 줄 수가 달라지므로 높이를 늘 다시 잰다 */
new ResizeObserver(()=>{wFit();arrange()}).observe($('.training'));document.fonts?.ready.then(()=>arrange());
if(touchy){
 guides.works=guides.works.map(s=>s.replace('마우스 오른쪽 버튼으로 누','길게 누'));
 /* 작은 누를 곳: 강조된 곳에서 조금 빗나간 손가락도 받아 준다 */
 window.addEventListener('click',e=>{
  const m=e.isTrusted&&document.querySelector('.trail-target');if(!m||m.contains(e.target)||e.target.closest('button,a,input,select,textarea,label,#trailPanel'))return;
  const r=m.getBoundingClientRect(),px=Math.max(0,(40-r.width)/2),py=Math.max(0,(40-r.height)/2);if(!px&&!py||e.clientX<r.left-px||e.clientX>r.right+px||e.clientY<r.top-py||e.clientY>r.bottom+py)return;
  e.preventDefault();e.stopImmediatePropagation();const f=m.matches('input,textarea,select')?m:m.querySelector('input:not([type=checkbox],[type=radio]),textarea');f?.focus();m.click();
 },true);
}
/* 화면 자판이 올라와 있으면 보이는 부분 안에 말풍선을 둔다 */
const seenBox=()=>{const v=window.visualViewport;return touchy&&v&&Math.abs(v.scale-1)<.02?[v.offsetTop,v.offsetTop+v.height]:[0,innerHeight]};
if(touchy&&window.visualViewport)for(const n of ['resize','scroll'])visualViewport.addEventListener(n,()=>arrange());
/* 누를 곳이 안쪽 목록이나 화면 밖에 있으면 보일 만큼만 옮긴다 */
const small=()=>touchy&&(innerWidth<=640||innerHeight<=600);
/* 질문 말풍선은 크므로 좁은 화면에서는 넓게 펴서 아래에 붙이고, 볼 내용을 그 위로 올린다 */
const dockAsk=()=>{const on=small()&&!!panel.querySelector('.b-ask');panel.classList.toggle('dock',on);return on};
/* 단계가 바뀐 뒤 누를 곳이 처음 나타났을 때 한 번만 옮긴다. 그 뒤에는 사용자가 민 자리를 지킨다 */
let shown=[];
/* PC에서도 누를 곳이 창 안쪽 아래에 가려 있으면 보이게 옮긴다 */
const hidIn=m=>{const d=m.closest('#overlay .dialog-body');if(!d)return false;const a=m.getBoundingClientRect(),b=d.getBoundingClientRect();return a.bottom>b.bottom||a.top<b.top};
function showStep(m){const id=trail.i+m.tagName+(m.dataset.w||m.dataset.action||m.id)+(m.dataset.v||'');if(!touchy&&!hidIn(m)||pressing||shown[0]===trail&&shown[1]===id)return;shown=[trail,id];reveal(m);
 /* 글을 쓰고 Enter를 누르면 화면을 두 번 그리므로, 다 그린 뒤 한 번 더 맞춘다 */
 requestAnimationFrame(()=>{const n=document.querySelector('.trail-target');if(n&&!pressing&&shown[1]===id){reveal(n);arrange()}})}
function reveal(m){
 const pad=14,room=dockAsk()?panel.offsetHeight+12:0;
 for(let p=m.parentElement;p;p=p.parentElement){
  const s=getComputedStyle(p),root=p===document.documentElement;
  if(!root&&(p===document.body||!/auto|scroll/.test(s.overflowY+s.overflowX)))  {if(s.position==='fixed')return;continue}
  const r=m.getBoundingClientRect(),q=p.getBoundingClientRect();let top=root?0:Math.max(0,q.top),bot=Math.min(innerHeight-room,root?1e5:q.bottom);
  if(root)for(const h of document.querySelectorAll('.training,.appbar'))if(getComputedStyle(h).position==='sticky')top=Math.max(top,h.getBoundingClientRect().bottom);
  if(bot-top>30){const tall=r.height+pad*2>bot-top;if(r.top<top+pad||tall)p.scrollTop+=tall&&r.top>=top&&r.top<top+(bot-top)/3?0:r.top-top-pad;else if(r.bottom>bot-pad)p.scrollTop+=r.bottom-bot+pad}
  if(!root&&p.scrollWidth>p.clientWidth+1){if(r.left<q.left)p.scrollLeft+=r.left-q.left-pad;else if(r.right>q.right)p.scrollLeft+=Math.min(r.left-q.left-pad,r.right-q.right+pad)}
  if(s.position==='fixed')return;
 }
}
/* 좁은 화면에서 넓은 표를 한 줄씩 묶어 세로로 보일 때 쓸 칸 이름 */
const wideT='.l-over table,.l-card .a-table,.l-role .a-table,.ts-own .a-table,.x-tbl .a-table,.bu .a-card table';
const nameCells=()=>{for(const t of document.querySelectorAll(wideT)){if(t.dataset.th)continue;t.dataset.th=1;const h=[...t.querySelectorAll('thead th')].map(e=>{const c=e.cloneNode(true);c.querySelectorAll('.tiny-q,input').forEach(x=>x.remove());c.querySelectorAll('i').forEach(x=>x.replaceWith(' · '));return c.textContent.replace(/[↓↑]/g,'').trim()});for(const r of t.tBodies[0]?.rows||[])[...r.cells].forEach((c,i)=>{if(h[i])c.dataset.th=h[i]})}};
new MutationObserver(nameCells).observe(document.body,{childList:true,subtree:true});nameCells();
