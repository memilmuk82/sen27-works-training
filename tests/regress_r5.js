const {chromium}=require('playwright-core');
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,process.argv[3]||'r5_regression_b');fs.mkdirSync(out,{recursive:true});
const URL_=process.argv[2]||'http://127.0.0.1:8000/';
const A=a=>`[data-action="${a}"]`,G=a=>`[data-go="${a}"]`,P=a=>`[data-parent="${a}"]`;
const c=s=>['click',s],f=(s,v)=>['fill',s,v],k=s=>['check',s],u=s=>['uncheck',s],o=(s,v)=>['select',s,v];
const T={
leader:[[c(P('members')),c(G('rank')),c('[data-trail=ans][data-v="1"]'),c(G('org')),c(A('org-detail')+'[data-value="교무부"]'),c(A('lead-open')),k('[name=leadPick][value="교사 B"]'),c(A('lead-save')),c('#overlay '+A('close'))],'교사 B'],
groupInfo:[[c(P('members')),c(G('group')),c(A('group-detail')+'[data-value="교육 연구회"]'),c(A('info-tab')+'[data-value="설정"]'),c('[data-trail=ans][data-v="0"]'),c('[data-trail=ans][data-v="1"]'),c(A('info-tab')+'[data-value="그룹 마스터"]'),c(A('info-tab')+'[data-value="그룹 멤버"]'),c('#overlay '+A('close'))],'교육 연구회'],
limit:[[c(P('services')),c(G('board')),c('[data-tab="게시판 관리"]'),c(A('board-detail')+'[data-value="자유게시판"]'),c(A('limit-open')),c(A('limit-menu')),c(A('limit-type')),k('[name=limType][value="학생"]'),c(A('limit-pick')),c(A('limit-add')),c(A('board-save'))],'자유게시판'],
calFind:[[c(P('services')),c(G('calendar')),c('[data-tab="캘린더 관리"]'),f('#calQ','교사 A'),c(A('cal-pick')+'[data-value="teacher1"]'),c(A('cal-set')+'[data-value="연습학교 학사일정"]'),c('[data-trail=ans][data-v="1"]'),c('#overlay '+A('close'))],'연습학교 학사일정'],
booking:[[c(P('services')),c(G('calendar')),c('[data-tab="설비"]'),c('[data-trail=ans][data-v="0"]'),c(A('book-open')+'[data-value="2층 회의실"]'),c(A('book-go')+'[data-value="1"]'),c('[data-trail=ans][data-v="1"]'),c('#overlay '+A('close'))],'2층 회의실'],
org:[[c(P('members')),c(G('org')),c(A('org-add')),f('#entryName','교육정보부'),c(A('structure-next')),c(A('structure-save'))],'교육정보부'],
group:[[c(P('members')),c(G('group')),c(A('board-menu')),c(A('group-add')),f('#entryName','디지털 교육 연구회'),c(A('master-book')),c(A('master-pick')),c(A('structure-next')),c(A('structure-save'))],'디지털 교육 연구회'],
member:[[c(P('members')),c(G('member')),c(A('member-open')+'[data-value="teacher1"]'),c(A('member-edit')),c(A('me-add')),k('[name=pickOrg][value="AI컴퓨터과"]'),c(A('me-org')),c(A('me-save'))],'AI컴퓨터과'],
perm:[[c(P('security')),c(G('perm')),c('[data-action="perm-detail"][data-value="학생"]'),c('[data-trail=ans][data-v="0"]'),c(A('perm-edit')),c('[data-svc="메일"][data-index="1"]'),c(A('perm-save'))],null],
lookup:[[c(P('security')),c(G('lookup')),c('[data-tab="사용자 유형"]'),c('[data-trail=ans][data-v="0"]'),c(A('lookup-edit')+'[data-value="학생"]'),k('[name=lookupScope][value="소속된 조직만"]'),c(A('lookup-save'))],'소속된 조직만'],
category:[[c(P('services')),c(G('board')),c('[data-tab="게시판 관리"]'),c(A('board-menu')),c(A('category-add')),f('#entryName','교육정보부'),c(A('master-book')),c(A('master-pick')),c(A('category-save'))],'교육정보부'],
board:[[c(P('services')),c(G('board')),c('[data-tab="게시판 관리"]'),c(A('board-menu')),c(A('board-add')),f('#entryName','교무 협의'),k('[name=scope][value="멤버 공개"]'),f('#memberSearch','교사 A'),c(A('board-member-pick')+'[data-value="교사 A"]'),c(A('board-save'))],'교무 협의'],
calendar:[[c(P('services')),c(G('calendar')),c('[data-tab="설비"]'),c(A('facility-add')),f('#entryName','3층 회의실'),f('#capacity','12'),c(A('facility-save'))],'3층 회의실']};
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});const res=[];
 const doStep=async(p,[t,s,v])=>{const l=p.locator(s+':visible').first();if(t==='click')await l.click({timeout:4000});if(t==='fill')await l.fill(v,{timeout:4000});if(t==='check')await l.check({timeout:4000});if(t==='uncheck')await l.uncheck({timeout:4000});if(t==='select')await l.selectOption(v,{timeout:4000})};
 const prog=async p=>{const x=await p.locator('#trailPanel').innerText();const m=x.match(/따라하기 (\d+) \/ (\d+)/);return m?+m[1]:x.includes('실습 완료')?'DONE':x.slice(0,40)};
 const begin=async(p,key)=>{await p.goto(URL_);await p.locator(`[data-trail-start="${key}"]`).click()};
 const E=Object.entries(T);await Promise.all([[1366,768],[1920,1080]].flatMap(v=>[0,1,2,3,4,5,6].map(g=>[...v,E.slice(g*2,g*2+2)])).map(async([w,h,part])=>{
  const ctx=await b.newContext({viewport:{width:w,height:h},locale:'ko-KR'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));const ext=new Set();p.on('request',r=>{if(!r.url().startsWith(URL_))ext.add(r.url())});
  await p.goto(URL_);await p.screenshot({path:`${out}/portal_${w}.png`});
  for(const [key,[steps,expect]] of part){const r={key,w,steps:steps.length,status:'PASS',note:[]};try{
   await begin(p,key);
   for(let i=0;i<steps.length;i++){let n;for(let q=0;q<15;q++){n=await prog(p);if(n===i+1)break;await p.waitForTimeout(100)}if(n!==i+1)throw Error(`step ${i+1}: panel=${n}`);
    const g=await p.evaluate(()=>{const t=document.querySelector('.trail-target'),q=document.querySelector('#trailPanel');if(!t)return 'NO_MARK';const a=t.getBoundingClientRect(),b=q.getBoundingClientRect();return (a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)?'OVERLAP':(a.top<0||a.bottom>innerHeight)?'OFFSCREEN':'ok'});if(g!=='ok')r.note.push(`${i+1}:${g}`);
    await p.screenshot({path:`${out}/${key}_${String(i+1).padStart(2,'0')}_${w}.png`});await doStep(p,steps[i])}
   const e=await prog(p);if(e!=='DONE')throw Error('end='+e);await p.screenshot({path:`${out}/${key}_done_${w}.png`});
   if(expect&&!(await p.locator('#main').innerText()).includes(expect))throw Error('result not shown');
  }catch(e){r.status='FAIL';r.note.push(e.message.split('\n')[0])}res.push(r)}
  res.push({key:'console/external',w,status:errs.length||ext.size?'CHECK':'PASS',note:[...errs,...ext]});await ctx.close()}));
 // exception probes at 1366
 const probe=async(name,fn)=>{const ctx=await b.newContext({viewport:{width:1366,height:768}});const p=await ctx.newPage();try{res.push({key:'X '+name,result:await fn(p)})}catch(e){res.push({key:'X '+name,result:'ERR '+e.message.split('\n')[0]})}await ctx.close()};
 const run=async(p,key,n)=>{await begin(p,key);for(const s of T[key][0].slice(0,n))await doStep(p,s)};
 const missing=p=>p.locator('#trailMissing').isVisible();
 await Promise.all([
 probe('board: scope reverted to 전체 공개 before save',async p=>{await run(p,'board',9);await p.locator('[name=scope][value="전체 공개"]').check();await doStep(p,c(A('board-save')));return {panel:await prog(p),row:await p.locator('tr',{hasText:'교무 협의'}).innerText()}}),
 probe('perm: extra service also switched off',async p=>{await run(p,'perm',6);await p.locator('[data-svc="게시판"][data-index="0"]').click();await doStep(p,c(A('perm-save')));return {panel:await prog(p)}}),
 probe('member: original org row deleted',async p=>{await run(p,'member',7);await p.locator(A('me-del')).first().click();await doStep(p,c(A('me-save')));return {panel:await prog(p)}}),
 probe('member: saved without picking org',async p=>{await run(p,'member',5);await p.locator('.pick-foot '+A('ask-no')).click();await doStep(p,c(A('me-save')));return {panel:await prog(p)}}),
 probe('member: bulk 조직 변경 still works',async p=>{await run(p,'member',2);await p.locator('[data-member="teacher2"]').check();await p.locator(A('member-org')).click();await p.locator('[name=targetOrg][value="AI컴퓨터과"]').check();await p.locator(A('member-org-save')+'[data-value="복사"]').click();return {row:await p.locator('tr',{hasText:'교사 B'}).innerText()}}),
 probe('category: master removed before save',async p=>{await run(p,'category',8);await p.locator(A('master-remove')).click();await doStep(p,c(A('category-save')));return {panel:await prog(p)}}),
 probe('calendar: capacity cleared before save',async p=>{await run(p,'calendar',6);await p.fill('#capacity','');await doStep(p,c(A('facility-save')));return {panel:await prog(p),row:await p.locator('tr',{hasText:'3층 회의실'}).innerText()}}),
 probe('org: cancel dialog mid-way',async p=>{await run(p,'org',3);await p.keyboard.press('Escape');const a={panel:await prog(p),missing:await missing(p)};await p.locator(A('org-add')).click();a.afterReopen=[await prog(p),await missing(p)];return a}),
 probe('org: one character passes name step',async p=>{await run(p,'org',3);await p.locator('#entryName').pressSequentially('교');return {panel:await prog(p)}}),
 probe('org: wrong menu click',async p=>{await run(p,'org',1);await p.locator(G('group')).click();return {panel:await prog(p),text:await p.locator('#trailPanel').innerText()}}),
 probe('org: empty name',async p=>{await run(p,'org',3);await p.locator(A('structure-next')).click();return {err:await p.locator('#entryName-error').innerText(),panel:await prog(p)}}),
 probe('org: duplicate name',async p=>{await run(p,'org',3);await p.fill('#entryName','교무부');await p.locator(A('structure-next')).click();return {err:await p.locator('#entryName-error').innerText(),panel:await prog(p)}}),
 probe('reset restores',async p=>{await run(p,'org',6);await p.locator('.training '+A('reset')).click();await p.locator(A('reset-yes')).click();return {still:(await p.locator('#main').innerText()).includes('교육정보부')}}),
 probe('modal focus trap / Esc',async p=>{await run(p,'org',3);const s=[];for(let i=0;i<25;i++){await p.keyboard.press('Tab');s.push(await p.evaluate(()=>!!document.activeElement.closest('.dialog')))}await p.keyboard.press('Escape');return {trapped:s.every(Boolean),closed:await p.locator('#overlay').isHidden(),focusBack:await p.evaluate(()=>document.activeElement.dataset.action||document.activeElement.tagName)}}),
 ...[[375,812],[768,1024],[1024,600]].map(([w,h])=>probe(`viewport ${w}x${h}`,async p=>{await p.setViewportSize({width:w,height:h});await begin(p,'org');await p.screenshot({path:`${out}/small_${w}.png`});return p.evaluate(()=>({hscroll:document.documentElement.scrollWidth>innerWidth,mark:!!document.querySelector('.trail-target'),missing:!document.querySelector('#trailMissing')?.hidden}))})),
 probe('N org: full keyboard typing passes',async p=>{await run(p,'org',3);await p.locator('#entryName').pressSequentially('교육정보부',{delay:120});const mid=await prog(p);await p.waitForTimeout(1000);return {mid,after:await prog(p)}}),
 probe('N org: fix duplicate then finish',async p=>{await run(p,'org',3);await p.fill('#entryName','교무부');await p.locator(A('structure-next')).click();const a=await prog(p);await p.fill('#entryName','교육정보부');await p.locator(A('structure-next')).click();const b2=await prog(p);await p.locator(A('structure-save')).click();return [a,b2,await prog(p)]}),
 probe('N org: cancel, reopen, finish',async p=>{await run(p,'org',4);await p.locator('.dialog '+A('close')).last().click();const a=await p.locator('#trailPanel').innerText();for(const s of T.org[0].slice(2))await doStep(p,s);return [a,await prog(p)]}),
 probe('N member: wrong person then back, finish',async p=>{await run(p,'member',2);await p.locator(A('member-open')+'[data-value="teacher2"]').click();const a=await p.locator('#trailMissing').innerText(),m=await p.locator('.trail-target').getAttribute('data-action');await p.locator('.trail-target').click();for(const s of T.member[0].slice(2))await doStep(p,s);return [a,m,await prog(p)]}),
 probe('N perm: wrong role then back',async p=>{await run(p,'perm',2);await p.locator('[data-action="perm-detail"][data-value="학부모"]').click();const a=await p.locator('#trailPanel').innerText();const m=await p.locator('.trail-target').getAttribute('data-action');for(const s of T.perm[0].slice(2))await doStep(p,s);return [a,m,await prog(p)]}),
 probe('N board: wrong menu item then close',async p=>{await run(p,'board',4);await p.locator(A('category-add')).click();const a=await p.locator('#trailPanel').innerText();await p.locator('.trail-target').click();for(const s of T.board[0].slice(3))await doStep(p,s);return [a,await prog(p)]}),
 probe('N org: leave page mid-way',async p=>{await run(p,'org',2);await p.locator(G('group')).click();const a=await prog(p);for(const s of T.org[0].slice(1))await doStep(p,s);return [a,await prog(p)]}),
 probe('N restart after fail',async p=>{await run(p,'calendar',6);await p.fill('#capacity','');await doStep(p,c(A('facility-save')));const a=await p.locator('#trailPanel').innerText();await p.screenshot({path:`${out}/fail_state.png`});await p.locator('[data-trail=restart]').click();for(const s of T.calendar[0])await doStep(p,s);return [a,await prog(p)]}),
 probe('roles',async p=>{await p.goto(URL_);return p.locator('.role-card').evaluateAll(x=>x.map(e=>e.innerText.split('\n')[0]+':'+(e.disabled?'비활성':'활성')))})
 ]);
 await b.close();fs.writeFileSync(out+'/results.json',JSON.stringify(res,null,1));for(const r of res)console.log(JSON.stringify(r));
})();
