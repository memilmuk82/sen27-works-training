// 실습별 주소 시험: node tests/links.js <주소>
const {chromium}=require('playwright-core');const U=process.argv[2].replace(/#.*/,'');
(async()=>{const b=await chromium.launch({channel:'chrome'}),p=await b.newPage({viewport:{width:1366,height:768}});const bad=[];let n=0;const ok=(c,m)=>{n++;if(!c)bad.push(m)};
p.on('pageerror',e=>bad.push(e.message));
await p.goto(U);const T=await p.$$eval('[data-trail-start]',a=>a.map(x=>[x.dataset.trailStart,x.querySelector('b').textContent,parseInt(x.querySelector('small').textContent)]));
const at=async()=>{const l=p.locator('#trailPanel');return await l.isVisible()?(await l.innerText()).replace(/\s+/g,' '):''};
for(const [k,,s] of T){await p.goto('about:blank');await p.goto(U+'#'+k);ok((await at()).includes(`1 / ${s}`),k+': '+await at())}
await p.evaluate(()=>{location.hash='boardFind'});await p.waitForTimeout(200);ok((await at()).includes('1 / 6'),'열린 채 주소 바꾸기');
await p.click('[data-action=portal]');ok(!p.url().includes('#')&&await p.locator('[data-trail-start]').count()===T.length,'실습 선택으로 나가기');
await p.click('[data-trail-start=msgTeacher]');await p.reload();ok(await p.locator('[data-trail-start]').count()===T.length,'새로고침');
for(const h of ['없는실습','constructor','__proto__']){await p.goto('about:blank');await p.goto(U+'#'+h);ok(await p.locator('[data-trail-start]').count()===T.length,'모르는 주소 '+h)}
console.log('실습',T.length,'확인',n,'문제',bad.length);bad.forEach(x=>console.log(x));await b.close()})();
