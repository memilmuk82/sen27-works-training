// 휴대폰에서만 생기는 일: 화면 자판, 길게 누르기, 빗나간 손가락, 첫 화면. node tests/phone_touch.js <주소> [그림폴더]
const {chromium}=require('playwright-core');const [,,U,out]=process.argv;let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'PASS':'FAIL',n,v?'':x)};
(async()=>{const b=await chromium.launch({channel:'chrome'});const open=async(k,w=360,h=650)=>{const x=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:'ko-KR'}),p=await x.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>ok('오류 없음 '+k,false,e.message));await p.goto(U+(k?'#'+k:''));await p.waitForTimeout(500);return p};
const step=p=>p.locator('#trailPanel .b-top span').innerText().catch(()=>'');
/* 첫 화면 */
for(const [w,h] of [[344,752],[360,650],[440,776],[616,686],[816,486]]){const p=await open('',w,h);const r=await p.evaluate(()=>({x:document.documentElement.scrollWidth-document.documentElement.clientWidth,n:document.querySelectorAll('.guided-task').length,min:Math.min(...[...document.querySelectorAll('.guided-task,.task-manual,.role-card')].map(e=>e.getBoundingClientRect().height))}));ok(`첫 화면 ${w}: 가로로 넘치지 않고 78개가 보인다`,r.x<=0&&r.n===78,JSON.stringify(r));ok(`첫 화면 ${w}: 누를 곳 높이 24 이상`,r.min>=24,r.min);if(out)await p.screenshot({path:`${out}/home_${w}.png`});await p.context().close()}
/* 화면 자판: 안드로이드는 창이 줄고, 아이폰은 보이는 부분만 준다 */
const seen=(p,top,bot)=>p.evaluate(([t,b])=>{const q=document.querySelector('#trailPanel').getBoundingClientRect();return [q.top>=t-1&&q.bottom<=b+1,Math.round(q.top),Math.round(q.bottom)]},[top,bot]);
for(const k of ['msgTeacher','mailTo','calMake','org','projTask'])
 {const p=await open(k);await p.setViewportSize({width:360,height:360});await p.waitForTimeout(150);let r=await seen(p,0,360);ok(k+' 안드로이드 자판: 말풍선이 보이는 곳에 있다',r[0],r);await p.context().close();
 const q=await open(k,390,664);await q.evaluate(()=>{Object.defineProperty(visualViewport,'height',{get:()=>330,configurable:true});Object.defineProperty(visualViewport,'offsetTop',{get:()=>120,configurable:true});visualViewport.dispatchEvent(new Event('resize'))});r=await seen(q,120,450);ok(k+' 아이폰 자판: 말풍선이 보이는 곳에 있다',r[0],r);await q.context().close()}
/* 안내 문구와 빗나간 손가락 */
{const p=await open('driveLink',390,664);await p.tap('[data-trail=path]');const t=await p.locator('.trail-sequence').innerText();ok('순서에 마우스 오른쪽 버튼이 나오지 않는다',!/오른쪽 버튼/.test(t),t);await p.context().close()}
{const p=await open('msgRooms',390,664);await p.evaluate(()=>{window.hits=0;const m=document.createElement('button');m.textContent='x';m.style.cssText='position:fixed;left:200px;top:400px;width:18px;height:18px;min-height:0;padding:0;z-index:40';m.onclick=()=>hits++;document.body.append(m);document.querySelectorAll('.trail-target').forEach(e=>e.classList.remove('trail-target'));m.classList.add('trail-target')});
 const at=async(x,y)=>{await p.evaluate(()=>{hits=0;document.querySelector('body>button').classList.add('trail-target');document.querySelectorAll('.works .trail-target').forEach(e=>e.classList.remove('trail-target'))});await p.touchscreen.tap(x,y);await p.waitForTimeout(80);return p.evaluate(()=>hits)};
 ok('작은 단추: 한가운데는 한 번만 눌린다',await at(209,409)===1);const n=await at(209,390);ok('작은 단추: 9px 빗나가도 한 번 눌린다',n===1,n);const f=await at(209,372);ok('작은 단추: 멀리 누르면 눌리지 않는다',f===0,f);await p.context().close()}
console.log('문제',bad);await b.close()})();
