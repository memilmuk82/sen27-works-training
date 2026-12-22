const {chromium}=require('playwright-core');
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'r5_cancel');fs.mkdirSync(out,{recursive:true});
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

/* 확인 실습은 마지막 창을 어떻게 닫아도 끝난다 */const VIEW=['leader','groupInfo','calFind','booking'];
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}),res=[];
 const doStep=async(p,[t,s,v])=>{const l=p.locator(s+':visible').first(),q={timeout:4000};if(t==='click')await l.click(q);if(t==='fill')await l.fill(v,q);if(t==='check')await l.check(q);if(t==='uncheck')await l.uncheck(q);if(t==='select')await l.selectOption(v,q)};
 const prog=async p=>{const x=await p.locator('#trailPanel').innerText(),m=x.match(/따라하기 (\d+) \/ (\d+)/);return m?+m[1]:x.includes('실습 완료')?'DONE':x.slice(0,60)};
 const begin=async(p,k)=>{await p.goto(URL_);await p.locator(`[data-trail-start="${k}"]`).click()};
 const settle=p=>p.waitForTimeout(1000);
 const seen=p=>p.evaluate(()=>{const t=document.querySelector('.trail-target');if(!t)return 'NO_MARK';const a=t.getBoundingClientRect(),q=document.querySelector('#trailPanel').getBoundingClientRect();return a.width&&!(a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top)?'ok':'COVERED'});
 const page=async(name,fn,w=1366,h=768)=>{const c2=await b.newContext({viewport:{width:w,height:h}}),p=await c2.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));let r;try{r=await fn(p)}catch(e){r={bad:'ERR '+e.message.split('\n')[0]}}if(errs.length)r.bad=(r.bad||'')+' JS '+errs[0];res.push({name,...r});await c2.close()};
 const jobs=[];
 for(const [k,[steps]] of Object.entries(T))for(let n=1;n<steps.length;n++)for(const how of ['취소','Esc'])jobs.push([`${k} ${n}단계 뒤 ${how}`,async p=>{
  await begin(p,k);for(const s of steps.slice(0,n))await doStep(p,s);await settle(p);
  const open=await p.locator('#overlay').isVisible(),edit=await p.locator(A('perm-cancel')).count();if(!open&&!(edit&&how==='취소'))return {skip:1};
  for(let left;(left=await p.locator('.a-ask.pick').count());){if(how==='Esc')await p.keyboard.press('Escape');else await p.locator('.a-ask.pick').last().locator('.pick-foot '+A('ask-no')+',.pick-foot '+A('ask-back')).first().click();if(await p.locator(A('lead-drop')).count())await p.locator(A('lead-drop')).click();if(await p.locator('.a-ask.pick').count()>=left||!await p.locator('.dialog').isVisible())return {bad:'고르는 창만 닫히지 않음'}}
  if(how==='Esc')await p.keyboard.press('Escape');else await p.locator(open?'#overlay '+A('close'):A('perm-cancel')).last().click();if(await p.locator(A('ask-yes')).count())await p.locator(A('ask-yes')).click();
  const at=await prog(p),mark=await seen(p);if(at==='DONE'&&VIEW.includes(k)&&n===steps.length-1)return {at,end:at};if(typeof at!=='number')return {bad:'안내 '+at};if(await p.locator('#overlay').isVisible())return {bad:'창이 닫히지 않음'};
  const total=+((await p.locator('#trailPanel').innerText()).match(/\/ (\d+)/)||[])[1];let end=at;if(total!==steps.length){for(const s of steps.slice(at-1)){await doStep(p,s);if(s[0]==='fill')await settle(p)}end=await prog(p)}else for(let q=0;q<30&&typeof end==='number';q++){const s=steps[end-1];await doStep(p,s);if(s[0]==='fill')await settle(p);end=await prog(p)}return {at,mark,end,bad:end!=='DONE'||mark!=='ok'?'확인 필요':undefined}}]);
 /* 잘못된 값 → 저장 시도: 오류가 보이고, 저장되지 않고, 안내가 끝나지 않고, 고치면 끝나야 한다 */
 const nm='#entryName',bad=(k,at,vals,field,good)=>vals.forEach(([label,v])=>jobs.push([`${k} 입력 오류: ${label}`,async p=>{
  const steps=T[k][0],btn=steps.at(-1);await begin(p,k);for(const s of steps.slice(0,at))await doStep(p,s);
  await p.fill(field,v).catch(()=>{});await settle(p);const mid=await prog(p);
  const go=k==='org'||k==='group'?A('structure-next'):btn[1];await p.locator(go+':visible').click();
  const msg=await p.evaluate(()=>{const e=[...document.querySelectorAll('[id$="-error"]')].find(x=>x.textContent&&x.getClientRects().length),t=document.querySelector('#toast');const el=e||(!t.hidden&&t);if(!el)return null;const a=el.getBoundingClientRect(),q=document.querySelector('#trailPanel').getBoundingClientRect();return {text:el.textContent,inline:!!e,covered:a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top}});
  const after=await prog(p),still=await p.locator('#overlay').isVisible();
  await p.fill(field,good);await settle(p);const i=await prog(p);let end=i;if(typeof i==='number'){for(const s of steps.slice(i-1)){await doStep(p,s);if(s[0]==='fill')await settle(p)}end=await prog(p)}
  return {mid,msg,after,end,bad:!msg?'오류 문구 없음':msg.covered?'오류를 말풍선이 가림':!still?'창이 닫힘':end!=='DONE'?'고친 뒤 끝나지 않음':undefined}}]));
 const names=d=>[['빈 이름',''],['공백만','   '],['이미 있는 이름',d]];
 bad('org',3,names('교무부'),nm,'교육정보부');bad('group',4,names('교육 연구회'),nm,'디지털 교육 연구회');bad('category',8,names('학교 공지'),nm,'교육정보부');bad('board',9,names('교직원 공지'),nm,'교무 협의');bad('calendar',6,names('2층 회의실'),nm,'3층 회의실');
 bad('calendar',6,[['인원 음수','-1'],['인원 소수','1.5'],['인원 초과','10000']],'#capacity','12');
 jobs.push(['group 마스터 없이 다음',async p=>{await begin(p,'group');for(const s of T.group[0].slice(0,5))await doStep(p,s);await settle(p);await p.locator(A('structure-next')).click();return {text:await p.evaluate(()=>[...document.querySelectorAll('[id$="-error"]')].map(x=>x.textContent).join('|')+' toast:'+(document.querySelector('#toast').hidden?'':document.querySelector('#toast').textContent)),step2:await p.locator('[name=feature0]').count(),at:await prog(p),bad:await p.locator('[name=feature0]').count()?'마스터 없이 넘어감':undefined}}]);
 jobs.push(['category 마스터 없이 저장',async p=>{await begin(p,'category');for(const s of T.category[0].slice(0,6))await doStep(p,s);await settle(p);await p.locator(A('category-save')).click();return {open:await p.locator('#overlay').isVisible(),at:await prog(p),panel:(await p.locator('#trailPanel').innerText()).slice(0,120)}}]);
 let i=0;const t0=Date.now();await Promise.all(Array.from({length:12},async()=>{while(i<jobs.length){const [n,f]=jobs[i++];await page(n,f)}}));
 await b.close();const run=res.filter(r=>!r.skip);fs.writeFileSync(out+'/results.json',JSON.stringify(run,null,1));
 console.log('실행',run.length,'문제',run.filter(r=>r.bad).length,Math.round((Date.now()-t0)/1000)+'초');for(const r of run)if(r.bad||/마스터/.test(r.name))console.log(JSON.stringify(r));
 console.log([...new Set(run.filter(r=>r.msg).map(r=>r.name.replace(/.*: /,'')+' → '+r.msg.text+(r.msg.inline?' (칸 아래)':' (알림)')))].join('\n'));
})();
