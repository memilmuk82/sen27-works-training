// 깊은 기능 실습 13개: 순서, 말풍선 자리(화면 크기 5가지), 잘못 누른 경우. node tests/regress_deep.js <주소> [이름]
const {chromium}=require('playwright-core');
const fs=require('fs'),path=require('path');const URL_=process.argv[2],only=process.argv[3],out=path.join(__dirname,'r6_deep');fs.mkdirSync(out,{recursive:true});
const w=(a,v)=>`[data-w="${a}"]`+(v!==undefined?`[data-v="${v}"]`:''),c=(a,v)=>p=>p.click(w(a,v)),ans=n=>p=>p.click(`[data-trail=ans][data-v="${n}"]`),rc=i=>p=>p.click(w('bubble',i),{button:'right'});
const ty=(...l)=>async p=>{for(const [s,v] of l)await p.fill(s,v);await p.waitForTimeout(950)},say=t=>async p=>{await p.fill('#wText',t);await p.press('#wText','Enter')},save=p=>p.click('.c-top '+w('cal-save'));
const S={
msgRooms:[c('room','class'),c('people'),ans(1),say('[연습] 안내입니다.')],
msgTools:[c('room','class'),c('plus'),ans(0),rc(0),ans(2),c('dots'),ans(0),c('side-tab','1'),c('side-tab','2')],
msgMention:[c('room','class'),rc(1),c('reply'),async p=>{await p.focus('#wText');await p.keyboard.type('@학생')},c('at-pick','학생 B'),async p=>{await p.keyboard.type('실습 노트를 가져오세요.');await p.keyboard.press('Enter')}],
msgFix:[c('room','direct'),rc(0),c('msg-edit'),say('[연습] 내일 3교시 수업 장소는 컴퓨터실입니다.'),rc(1),c('recall'),c('recall-ok')],
boardNotice:[c('pop-no'),c('pop-note','1'),c('pop-ok'),c('pop-when'),c('pop-on','1'),async p=>{await p.selectOption('#pH','21시');await p.selectOption('#pM','40분')},c('pop-ok'),c('preview'),p=>p.click('.w-dlg '+w('post-save')),c('mine')],
boardAlarm:[c('conf'),c('conf-at','알림'),c('conf-sub'),c('conf-on','b1'),c('conf-on','b2')],
calRepeat:[c('cal-new'),ty(['#cTitle','[연습] 학급 회의']),c('cr-open'),c('cr-more'),ans(0),c('rd-end','1'),p=>p.selectOption('#rdTill','2027. 1. 18. (월)'),c('rd-ok'),save],
calFree:[c('cal-new'),ty(['#cTitle','[연습] 발표회 준비']),p=>p.fill('#cWho','학생 B'),c('pick','s3'),p=>p.locator(w('free-at','32')).first().click(),c('rooms'),c('room-pick','시청각실'),c('rooms-x'),save],
calRoom:[c('room','class'),c('side-tab','1'),c('room-ev'),ans(1),ty(['#cTitle','[연습] 사진 촬영']),save,c('dots'),c('invite'),ans(2),p=>p.click('.c-top '+w('cal-cancel'))],
calEdit:[c('ev','my28'),c('ev-edit'),p=>p.selectOption('.c-time select >> nth=0','오후 04:00'),save,c('scope-ok'),c('ev','my'),c('ev-del'),c('scope-ok')],
todoKinds:[c('todo-at','1'),ans(0),c('todo-at','2'),ans(1),async p=>{await p.fill('#wFind','케이블');await p.press('#wFind','Enter')},c('todo-open','1')],
todoRoom:[c('todo-new'),ty(['#tTitle','[연습] 칠판 지우개']),c('t-drop','room'),c('t-room','3학년 1반'),c('unpick','me'),async p=>{await p.fill('#tWho','학생 A');await p.click(w('pick','s1'))},async p=>{await p.fill('#tWho','학생 B');await p.click(w('pick','s3'))},c('t-drop','cond'),c('t-cond','담당자 중 1명 완료'),c('todo-save')],
surveyRepeat:[c('sv-set'),c('sv-rep'),c('rep-at','매주 월요일'),c('rep-back'),c('fix'),c('set-tab','1'),ans(1),c('sv-edit'),c('sv-done')]};
const prog=async p=>{const x=await p.locator('#trailPanel').innerText();const m=x.match(/따라하기 (\d+) \//);return m?+m[1]:x.includes('실습 완료')?'DONE':'END:'+x.replace(/\n+/g,' | ').slice(0,110)};
const txt=p=>p.innerText('#trailPanel'),toast=p=>p.innerText('#toast');
const geo=p=>p.evaluate(()=>{const t=document.querySelector('.trail-target'),q=document.querySelector('#trailPanel').getBoundingClientRect();if(!t)return 'NO_MARK';const a=t.getBoundingClientRect(),r=[];if(a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top)r.push('COVERS');if(q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight)r.push('PANEL_OUT');if(a.bottom>innerHeight+1||a.right>innerWidth+1||a.top<0||a.left<0)r.push('TARGET_OUT');const e=document.elementFromPoint(a.left+a.width/2,a.top+a.height/2);if(!t.contains(e))r.push('HIDDEN:'+(e?.className||e?.tagName));if(document.documentElement.scrollWidth>innerWidth)r.push('HSCROLL');return r.join(',')||'ok'});
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),res=[],jobs=[];
const open=async(v,fn,name)=>{const x=await b.newContext({viewport:v,locale:'ko-KR'}),p=await x.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!r.url().startsWith(URL_))errs.push('ext '+r.url())});p.setDefaultTimeout(4000);p.setDefaultNavigationTimeout(30000);try{const r=await fn(p);res.push({name,...r,...(errs.length?{status:'FAIL',errs}:{})})}catch(e){res.push({name,status:'FAIL',err:e.message.split('\n')[0],at:await prog(p).catch(()=>'?'),errs});await p.screenshot({path:out+'/FAIL_'+name.replace(/[^\w가-힣]+/g,'_')+'.png'}).catch(()=>{})}await x.close()};
const begin=async(p,k)=>{await p.goto(URL_);await p.click(`[data-trail-start="${k}"]`)},run=async(p,k,n=99)=>{await begin(p,k);for(const f of S[k].slice(0,n))await f(p)};
for(const [W,H] of [[1366,768],[1920,1080],[1024,600],[768,1024],[375,812]])for(const k in S)jobs.push([k,()=>open({width:W,height:H},async p=>{const g=[];await begin(p,k);for(let i=0;i<S[k].length;i++){if(await prog(p)!==i+1)throw Error('expected '+(i+1)+' got '+await prog(p));g.push(await geo(p));await p.screenshot({path:`${out}/${k}_${i+1}_${W}.png`});await S[k][i](p)}await p.screenshot({path:`${out}/${k}_done_${W}.png`});const e=await prog(p),bad=g.map((x,i)=>x==='ok'?'':(i+1)+':'+x).filter(Boolean);return {status:e==='DONE'&&!bad.length?'PASS':'CHECK',end:e,bad:bad.join(' ')}},`${k} ${W}x${H}`)]);
const X=(k,n,f)=>jobs.push([k,()=>open({width:1366,height:768},async p=>{const [got,want]=await f(p);return {status:JSON.stringify(got)===JSON.stringify(want)?'PASS':'CHECK',got}},'X '+n)]);
const says=(k,n,steps,word)=>X(k,n,async p=>{await begin(p,k);for(const f of steps)await f(p);const t=await txt(p);return [[t.includes(word),t.includes(word)?'':t.slice(0,200)],[true,'']]});
says('msgRooms','교직원 방에 전송',[c('room','staff'),say('[연습] 안내')],'교직원 (연습학교) 방에 보냈습니다');
says('msgMention','인용만 하고 이름을 부르지 않음',[c('room','class'),rc(1),c('reply'),say('노트를 가져오세요')],'인용문과 @학생 B');
says('msgMention','다른 학생 글에 답장',[c('room','class'),rc(0),c('reply')],'학생 B의 질문이 아닙니다');
says('msgFix','고칠 글을 회수',[c('room','direct'),rc(0),c('recall'),c('recall-ok')],'고쳐야 할 메시지를 회수');
says('msgFix','고쳤지만 장소가 다름',[c('room','direct'),rc(0),c('msg-edit'),say('[연습] 장소는 음악실입니다.')],'아직 컴퓨터실이 아닙니다');
says('boardNotice','공지 없이 등록',[c('post-save')],'공지로 정하지 않고');
says('boardNotice','예약 없이 등록',[...S.boardNotice.slice(0,3),c('post-save')],'바로 올라갔습니다');
says('boardNotice','필독까지 켬',[c('pop-no'),c('pop-must','1'),c('pop-note','1'),c('pop-ok'),c('post-save')],'필독으로도');
says('calRepeat','종료일 없이 저장',[...S.calRepeat.slice(0,2),c('cr-open'),c('cr-at','매주 월요일'),save],'끝나는 날이 없어');
says('calRepeat','반복 없이 저장',[...S.calRepeat.slice(0,2),save],'반복하지 않는');
says('calFree','겹치는 시간에 저장',[...S.calFree.slice(0,4),save],'이미 일정이 있는 시간');
says('calFree','설비 없이 저장',[...S.calFree.slice(0,5),save],'시청각실을 예약하지');
says('calEdit','전체를 수정',[...S.calEdit.slice(0,4),c('scope-at','2'),c('scope-ok')],'다른 날의 일정까지 바뀌었습니다');
says('calEdit','이후를 모두 삭제',[...S.calEdit.slice(0,7),c('scope-at','1'),c('scope-ok')],'다른 날의 일정까지 지워졌습니다');
says('todoRoom','모두 완료로 저장',[...S.todoRoom.slice(0,7),c('todo-save')],'두 명이 모두 완료해야');
says('todoRoom','방 없이 저장',[c('todo-new'),ty(['#tTitle','[연습] 준비']),c('todo-save')],'메시지방을 고르지');
says('surveyRepeat','설정 없이 완료',[c('sv-done')],'반복 주기가 다릅니다');
says('surveyRepeat','공동 관리 켬',[c('sv-set'),c('set-tab','1'),c('coop')],'공동 관리가 켜져');
X('calFree','회색 시간은 거절',async p=>{await run(p,'calFree',4);await p.locator(w('free-at','30')).first().click();return [[(await toast(p)).includes('이미 일정'),await prog(p)],[true,5]]});
X('calEdit','하루만 바뀐다',async p=>{await run(p,'calEdit');return [await p.$$eval('.c-ev',a=>a.map(x=>x.dataset.v+' '+x.textContent.slice(0,8))),['my14 오후 03:00','my28 오후 04:00']]});
X('calRepeat','저장 뒤 달력과 상세',async p=>{await run(p,'calRepeat');const n=await p.locator('.c-ev').count();await p.click(w('ev','my28'));const t=await p.innerText('.c-det');return [[n,t.includes('12. 28.'),t.includes('매주 월요일')],[2,true,true]]});
X('msgFix','창 닫기와 Escape',async p=>{await run(p,'msgFix',6);await p.keyboard.press('Escape');const a=await p.locator('.w-dim').count();await rc(1)(p);await p.keyboard.press('Escape');return [[a,await p.locator('.w-menu').count(),await prog(p)],[0,0,5]]});
X('msgTools','할 일로 보내기로 창 열기',async p=>{await run(p,'msgTools',4);await p.click(w('to-todo'));await p.click(w('n-go'));const t=await p.innerText('.t-dlg');return [[t.includes('교실 청소 도구가 부족합니다.'),t.includes('3학년 1반')],[true,true]]});
X('boardNotice','지난 시간 예약 거절',async p=>{await run(p,'boardNotice',5);await p.selectOption('#pH','9시');await p.click(w('pop-ok'));return [[(await toast(p)).includes('뒤의 시간'),await p.locator('.w-pop').count()],[true,1]]});
X('msgMention','HTML 입력',async p=>{await run(p,'msgMention',5);await p.keyboard.type('<img src=x onerror=alert(1)>');await p.keyboard.press('Enter');return [await p.locator('.w-list img').count(),0]});
const q=jobs.filter(j=>!only||j[0]===only).map(j=>j[1]);await Promise.all([...Array(6)].map(async()=>{while(q.length)await q.shift()()}));
for(const r of res)console.log(JSON.stringify(r));console.log('PASS',res.filter(r=>r.status==='PASS').length,'/',res.length);await b.close()})();
