// 시작하기·메일·주소록 실습 8개: 순서, 말풍선 자리(화면 크기 5가지), 잘못 누른 경우. node tests/regress_mail.js <주소> [이름]
const {chromium}=require('playwright-core');
const fs=require('fs'),path=require('path');const URL_=process.argv[2],only=process.argv[3],out=path.join(__dirname,'r7_mail');fs.mkdirSync(out,{recursive:true});
const w=(a,v)=>`[data-w="${a}"]`+(v!==undefined?`[data-v="${v}"]`:''),c=(a,v)=>p=>p.click(w(a,v)),ans=n=>p=>p.click(`[data-trail=ans][data-v="${n}"]`),rc=i=>p=>p.click(w('bubble',i),{button:'right'});
const ty=(...l)=>async p=>{for(const [s,v] of l)await p.fill(s,v);await p.waitForTimeout(950)},say=t=>async p=>{await p.fill('#wText',t);await p.press('#wText','Enter')},save=p=>p.click('.c-top '+w('cal-save'));
const to=(k,q,id)=>async p=>{await p.fill('#m_'+k,q);await p.click(w('m-pick',k+':'+id))},find=t=>async p=>{await p.fill('#wFind',t);await p.press('#wFind','Enter')},body=t=>async p=>{await p.fill('#m_body',t);await p.waitForTimeout(950);await p.click(w('m-send'))},app=n=>p=>p.click('.w-apps '+w('app',n));
const S={
svcFind:[c('grid'),app('메일'),c('grid'),app('메시지'),async p=>{await p.click(w('grid'));await ans(1)(p)},app('게시판')],
mailRead:[c('grid'),app('메일'),c('m-box','in'),find('활동지'),c('m-open','r1'),ans(1)],
mailTo:[c('m-new'),to('to','교사 B','m1'),to('cc','교사 C','m3'),c('m-bcc'),to('bcc','교사 D','m4'),ty(['#m_title','[연습] 수업 자료 검토 부탁']),c('m-send')],
mailReply:[c('m-open','r1'),c('m-re','답장'),body('오늘 안에 확인하겠습니다.'),c('m-re','전체답장'),ans(2),body('협의회에서 함께 보겠습니다.'),c('m-re','전달'),to('to','교사 D','m4'),c('m-send'),c('m-box','sent'),c('m-open','t1'),c('m-re','다시보내기')],
mailFile:[c('m-new'),to('to','교사 C','m3'),ty(['#m_title','[연습] 3월 학년 회의 자료']),ty(['#m_body','회의 전까지 2쪽을 읽어 주세요.']),c('m-at'),c('m-pc'),c('win-at','회의안_최종.pdf'),c('win-ok'),c('m-send')],
mailCheck:[c('m-box','sent'),c('m-box','check'),c('m-more','t1'),ans(2),c('m-off','t2:m2'),c('m-off-ok')],
bookOrg:[c('grid'),app('주소록'),c('k-org','교육정보부'),ans(0),c('k-tick','m3'),c('k-mail')],
bookFind:[find('교사 B'),ans(1),c('k-open','m1'),c('k-go','message')]};
const prog=async p=>{const x=await p.locator('#trailPanel').innerText();const m=x.match(/따라하기 (\d+) \//);return m?+m[1]:x.includes('실습 완료')?'DONE':'END:'+x.replace(/\n+/g,' | ').slice(0,110)};
const txt=p=>p.innerText('#trailPanel'),toast=p=>p.innerText('#toast');
const geo=p=>p.evaluate(()=>{const t=document.querySelector('.trail-target'),q=document.querySelector('#trailPanel').getBoundingClientRect();if(!t)return 'NO_MARK';const a=t.getBoundingClientRect(),r=[];if(a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top)r.push('COVERS');if(q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight)r.push('PANEL_OUT');if(a.bottom>innerHeight+1||a.right>innerWidth+1||a.top<0||a.left<0)r.push('TARGET_OUT');const e=document.elementFromPoint(a.left+a.width/2,a.top+a.height/2);if(!t.contains(e))r.push('HIDDEN:'+(e?.className||e?.tagName));if(document.documentElement.scrollWidth>innerWidth)r.push('HSCROLL');return r.join(',')||'ok'});
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),res=[],jobs=[];
const open=async(v,fn,name)=>{const x=await b.newContext({viewport:v,locale:'ko-KR'}),p=await x.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!r.url().startsWith(URL_))errs.push('ext '+r.url())});p.setDefaultTimeout(4000);p.setDefaultNavigationTimeout(30000);try{const r=await fn(p);res.push({name,...r,...(errs.length?{status:'FAIL',errs}:{})})}catch(e){res.push({name,status:'FAIL',err:e.message.split('\n')[0],at:await prog(p).catch(()=>'?'),errs});await p.screenshot({path:out+'/FAIL_'+name.replace(/[^\w가-힣]+/g,'_')+'.png'}).catch(()=>{})}await x.close()};
const begin=async(p,k)=>{await p.goto(URL_);await p.click(`[data-trail-start="${k}"]`)},run=async(p,k,n=99)=>{await begin(p,k);for(const f of S[k].slice(0,n))await f(p)};
for(const [W,H] of [[1366,768],[1920,1080],[1024,600],[768,1024],[375,812]])for(const k in S)jobs.push([k,()=>open({width:W,height:H},async p=>{const g=[];await begin(p,k);for(let i=0;i<S[k].length;i++){if(await prog(p)!==i+1)throw Error('expected '+(i+1)+' got '+await prog(p));g.push(await geo(p));await p.screenshot({path:`${out}/${k}_${i+1}_${W}.png`});await S[k][i](p)}await p.screenshot({path:`${out}/${k}_done_${W}.png`});const e=await prog(p),bad=g.map((x,i)=>x==='ok'?'':(i+1)+':'+x).filter(Boolean);return {status:e==='DONE'&&!bad.length?'PASS':'CHECK',end:e,bad:bad.join(' ')}},`${k} ${W}x${H}`)]);
const X=(k,n,f)=>jobs.push([k,()=>open({width:1366,height:768},async p=>{const [got,want]=await f(p);return {status:JSON.stringify(got)===JSON.stringify(want)?'PASS':'CHECK',got}},'X '+n)]);
const says=(k,n,steps,word)=>X(k,n,async p=>{await begin(p,k);for(const f of steps)await f(p);const t=await txt(p);return [[t.includes(word),t.includes(word)?'':t.slice(0,200)],[true,'']]});
says('mailTo','감출 사람을 참조에',[c('m-new'),to('to','교사 B','m1'),to('cc','교사 C','m3'),to('cc','교사 D','m4')],'이 칸에 넣지 않습니다');
says('mailTo','감출 사람을 참조로 보냄',[c('m-new'),to('to','교사 B','m1'),to('cc','교사 C','m3'),to('cc','교사 D','m4'),ty(['#m_title','[연습] 부탁']),c('m-send')],'주소가 다른 사람에게 보입니다');
says('mailTo','동명이인을 고름',[c('m-new'),to('to','교사 B','m2')],'교사 B(교무부)');
says('mailReply','답장 대신 전체답장',[c('m-open','r1'),c('m-re','전체답장'),body('확인하겠습니다.')],'다른 받는 사람도 모두');
says('mailReply','다른 메일에 답장',[c('m-open','r3'),c('m-re','답장'),body('확인하겠습니다.')],'다른 메일을 보냈습니다');
says('mailFile','초안을 첨부',[...S.mailFile.slice(0,6),c('win-at','회의안_초안.pdf'),c('win-ok')],'초안을 첨부했습니다');
says('mailFile','첨부 없이 보냄',[...S.mailFile.slice(0,4),c('m-send')],'파일을 첨부하지 않고');
says('mailCheck','다른 메일을 취소',[c('m-box','check'),c('m-more','t1'),c('m-off','t1:m4'),c('m-off-ok')],'취소하면 안 되는 메일');
says('mailCheck','여러 명에게 보낸 메일을 한꺼번에 취소',[c('m-box','check'),c('m-off','t1:*'),c('m-off-ok')],'취소하면 안 되는 메일');
X('mailFile','모두 삭제로 첨부 빼기',async p=>{await run(p,'mailFile',8);await p.click(w('m-unf','all'));return [[await p.locator('.m-atl').count(),await prog(p)],[0,5]]});
says('mailRead','없는 말로 검색',[...S.mailRead.slice(0,3),find('급식')],'찾는 메일이 없습니다');
says('bookFind','교무부 교사 B',[find('교사 B'),ans(1),c('k-open','m2')],'교무부 교사 B입니다');
says('bookFind','다른 사람과 대화',[find('교사'),ans(1),c('k-open','m4'),c('k-go','message')],'다른 사람과의 대화방');
X('mailTo','받는사람 없이 보내기 거절',async p=>{await run(p,'mailTo',1);await p.click(w('m-send'));return [[(await toast(p)).includes('받는사람'),await p.locator('.m-write').count()],[true,1]]});
X('mailFile','임시저장 뒤 이어 쓰기',async p=>{await run(p,'mailFile',4);await p.click(w('m-keep'));await p.locator('.m-tt').first().click();return [[await p.inputValue('#m_title'),await prog(p)],['[연습] 3월 학년 회의 자료',5]]});
X('mailReply','삭제하면 휴지통으로',async p=>{await begin(p,'mailReply');await p.click(w('m-tick','r3'));await p.click(w('m-del','삭제'));const n=await p.locator(w('m-open','r3')).count();await p.click(w('m-box','bin'));return [[n,await p.locator(w('m-open','r3')).count()],[0,1]]});
X('mailReply','외부로 답장하면 안내, 위아래 메일, 목록',async p=>{await begin(p,'mailReply');await p.click(w('m-open','r4'));await p.click(w('m-re','답장'));const a=(await p.innerText('.m-ex')).includes('1/500');await p.click(w('m-quit'));await p.click(w('m-step','1'));const b=await p.innerText('.m-view h1');await p.click(w('m-back'));return [[a,b.includes('축제'),await p.locator('.m-view').count(),await p.locator('.m-ex').count()],[true,true,0,0]]});
X('mailFile','Escape로 파일첨부 목록 닫기',async p=>{await run(p,'mailFile',5);await p.keyboard.press('Escape');return [[await p.locator('.m-atm').count(),await p.locator('.m-write').count(),await prog(p)],[0,1,5]]});
X('mailCheck','외부 메일과 이미 읽은 지난 메일은 취소 단추가 없다',async p=>{await run(p,'mailCheck',2);return [[await p.locator(w('m-off','t3:x1')).count(),await p.locator(w('m-off','t4:m6')).count(),await p.locator(w('m-off','t2:m2')).count()],[0,0,1]]});
X('mailTo','HTML 입력',async p=>{await run(p,'mailTo',1);const h='<img src=x onerror=alert(1)>';await p.fill('#m_title',h);await p.fill('#m_body',h);await p.fill('#m_to',h);await p.click(w('m-keep'));return [await p.locator('.works img').count(),0]});
X('mailCheck','Escape로 확인 창 닫기',async p=>{await run(p,'mailCheck',5);await p.keyboard.press('Escape');return [[await p.locator('.w-dim').count(),await prog(p)],[0,5]]});
const q=jobs.filter(j=>!only||j[0]===only).map(j=>j[1]);await Promise.all([...Array(6)].map(async()=>{while(q.length)await q.shift()()}));
for(const r of res)console.log(JSON.stringify(r));console.log('PASS',res.filter(r=>r.status==='PASS').length,'/',res.length);await b.close()})();
