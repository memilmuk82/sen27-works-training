// 교사 화면의 '실제로 누르면?' 설명. node tests/really_works.js <주소>
const {chromium}=require('playwright-core');const U=process.argv[2];
const go=async(p,n)=>{for(const s of ['[data-w=grid]','.w-apps [data-v="'+n+'"]'])await p.$eval(s,e=>e.click())}; // 설명 창이 서비스 모음을 덮으므로 코드로 누른다
(async()=>{const b=await chromium.launch({channel:'chrome'}),bad=[];let n=0;const ok=(c,m)=>{n++;if(!c)bad.push(m)},R='.training [data-action=really]';
for(const [w,h] of [[1366,768],[375,812]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>bad.push(e.message));
 for(const [k,keys] of [['mailCheck','mSend mOff mKeep mDel mBin mSpam'],['mailTo','mSend mOff mKeep mDel mBin mSpam'],['bookFind','kMem kExt kExtDel kGrp kGrpDel'],['msgTeacher',''],['noteWrite',''],['calTeacher',''],['driveShare','']]){
  await p.goto('about:blank');await p.goto(U+'#'+k);if(k==='bookFind'&&!await p.isVisible(R)){await go(p,'주소록')}
  ok(await p.isVisible(R)===!!keys,k+' 단추');if(!keys)continue;await p.click(R);const g=await p.$$eval('#guide [data-rl]',a=>a.map(x=>x.dataset.rl).join(' '));ok(g===keys,k+' 설명 '+g);
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),k+' '+w+' 넘침');ok(await p.isVisible('#trailPanel')===(w>620),k+' '+w+' 말풍선');ok(await p.getAttribute(R,'aria-expanded')==='true',k+' 펼침 표시');
  await p.screenshot({path:__dirname+'/r8_note/really_'+k+'_'+w+'.png'});await p.click('#guide [data-action=really]');ok(!await p.isVisible('#guide'),k+' 닫기');ok(await p.isVisible('#trailPanel'),k+' 말풍선 돌아옴')}
 await p.goto('about:blank');await p.goto(U+'#svcFind');ok(!await p.isVisible(R),'홈에는 단추 없음');await go(p,'메일');await p.click(R);await go(p,'주소록');ok((await p.textContent('#guide')).includes('그룹 삭제'),w+' 앱을 바꾸면 설명도 바뀜');
 await go(p,'메시지');ok(!await p.isVisible('#guide')&&!await p.isVisible(R),w+' 메시지에서는 닫힘');await p.close()}
const p=await b.newPage();await p.goto(U+'#svcFind');await go(p,'메일');await p.click(R);const l=await p.$$eval('#guide .rl a',a=>a.map(x=>x.href));await go(p,'주소록');l.push(...await p.$$eval('#guide .rl a',a=>a.map(x=>x.href)));
for(const u of new Set(l)){const r=await p.goto(u).catch(()=>null);ok(r?.status()===200,'도움말 '+u)}
console.log('확인',n,'문제',bad.length);bad.forEach(x=>console.log(x));await b.close()})();
