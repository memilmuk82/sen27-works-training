// 프로젝트 실습 12개: 순서, 말풍선 자리(화면 크기 5가지), 잘못 누른 경우. node tests/regress_proj.js <주소> [이름]
const {chromium}=require('playwright-core');
const fs=require('fs'),path=require('path');const URL_=process.argv[2],only=process.argv[3],out=path.join(__dirname,'r9_proj');fs.mkdirSync(out,{recursive:true});
const w=(a,v)=>`[data-w="${a}"]`+(v!==undefined?`[data-v="${v}"]`:''),c=(a,v)=>p=>p.click(w(a,v)),ans=n=>p=>p.click(`[data-trail=ans][data-v="${n}"]`),rc=i=>p=>p.click(w('bubble',i),{button:'right'});
const ty=(...l)=>async p=>{for(const [s,v] of l)await p.fill(s,v);await p.waitForTimeout(950)},say=t=>async p=>{await p.fill('#wText',t);await p.press('#wText','Enter')},save=p=>p.click('.c-top '+w('cal-save'));
const to=(k,q,id)=>async p=>{await p.fill('#m_'+k,q);await p.click(w('m-pick',k+':'+id))},find=t=>async p=>{await p.fill('#wFind',t);await p.press('#wFind','Enter')},body=t=>async p=>{await p.fill('#m_body',t);await p.waitForTimeout(950);await p.click(w('m-send'))},app=n=>p=>p.click('.w-apps '+w('app',n));
const pop=v=>c('j-pop',v),TB='교실 B 예비 케이블 확인',nm=(n,s)=>ty(['#'+n,s]);
const S={
projOpen:[c('grid'),app('프로젝트'),c('j-nav','join'),c('j-proj','p1'),ans(1),c('j-tab','board'),c('j-tab','time'),ans(1)],
projTask:[c('j-new'),nm('jNew','[연습] 교실 B 점검표 갱신'),ans(1),c('j-me'),pop('due|mk'),c('j-day','12-28'),nm('jNb','점검표에 결과를 적으면 완료'),c('j-mk'),c('j-open','n1')],
projDone:[c('j-open','t1'),c('j-file'),ans(1),c('j-vx'),nm('jCom','교실 B 케이블 1개를 확인했습니다.'),c('j-com'),p=>p.click('.pj-dt '+w('j-done')),c('j-shut'),ans(0)],
projLink:[ans(1),c('j-open','t2'),pop('rel|t2'),c('j-relq'),c('j-rel','t1'),c('j-go','t1'),ans(0),c('j-go','t2')],
projFind:[nm('jq','교실 B'),c('j-find'),c('j-open','t1'),ans(1),ans(1),c('j-shut'),c('j-qx')],
projMember:[c('j-info'),c('j-itab','멤버'),nm('jMem','교사 B'),c('j-pick','m1'),c('j-add'),p=>p.click('.pj-i h2 '+w('j-info')),c('j-open','t1'),p=>p.click('.pj-dt '+w('j-pop','who|t1')),c('j-who','m1'),c('j-unwho','me')],
projMaster:[async p=>{await p.click(w('j-info'));await p.click(w('j-itab','멤버'))},pop('role|m1'),c('j-role','m1|마스터'),ans(1),pop('role|me'),c('j-role','me|x'),ans(0)],
projField:[pop('addf'),c('j-cf','단일 선택'),nm('jFn','학년도'),async p=>{for(const [i,y] of ['2025','2026','2027'].entries()){if(i)await p.click(w('j-oa'));await p.fill('#jO'+i,y)}await p.waitForTimeout(950)},c('j-cfo'),p=>p.locator('[data-v^="cell|t1|"]').click(),p=>p.locator('[data-w=j-cell][data-v$="|2026"]').click(),p=>p.locator('[data-v^="cell|t2|"]').click(),p=>p.locator('[data-w=j-cell][data-v$="|2027"]').click()],
projFilter:[pop('grp'),c('j-grp','y'),pop('flt'),c('j-fadd'),c('j-ff','y'),c('j-fv','2027'),p=>p.click('.pj-h h1'),ans(1),c('j-fx'),ans(1)],
projJoin:[c('j-nav','space'),c('j-space','s1'),c('j-proj','p4'),c('j-join'),ans(1),ans(2)],
projNew:[ans(1),c('j-nav','space'),c('j-space','s1'),pop('newp'),p=>p.click('.pj-pop '+w('j-np')),nm('jNp','[연습] 2027 교내 행사'),pop('kind'),c('j-kind','승인제'),c('j-npo')],
projCopy:[pop('pm'),p=>p.click('.pj-pop '+w('j-cp')),nm('jCp','[연습] 별도 점검 사업'),c('j-ct','job'),c('j-cpo'),ans(1),ans(0)]};
const prog=async p=>{const x=await p.locator('#trailPanel').innerText();const m=x.match(/따라하기 (\d+) \//);return m?+m[1]:x.includes('실습 완료')?'DONE':'END:'+x.replace(/\n+/g,' | ').slice(0,110)};
const txt=p=>p.innerText('#trailPanel'),toast=p=>p.innerText('#toast');
const geo=p=>p.evaluate(()=>{const t=document.querySelector('.trail-target'),q=document.querySelector('#trailPanel').getBoundingClientRect();if(!t)return 'NO_MARK';const a=t.getBoundingClientRect(),r=[];if(a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top)r.push('COVERS');if(q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight)r.push('PANEL_OUT');if(a.bottom>innerHeight+1||a.right>innerWidth+1||a.top<0||a.left<0)r.push('TARGET_OUT');const e=document.elementFromPoint(a.left+a.width/2,a.top+a.height/2);if(!t.contains(e))r.push('HIDDEN:'+(e?.className||e?.tagName));if(document.documentElement.scrollWidth>innerWidth)r.push('HSCROLL');return r.join(',')||'ok'});
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true}),res=[],jobs=[];
const open=async(v,fn,name)=>{const x=await b.newContext({viewport:v,locale:'ko-KR'}),p=await x.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('request',r=>{if(!r.url().startsWith(URL_))errs.push('ext '+r.url())});p.setDefaultTimeout(4000);p.setDefaultNavigationTimeout(30000);try{const r=await fn(p);res.push({name,...r,...(errs.length?{status:'FAIL',errs}:{})})}catch(e){res.push({name,status:'FAIL',err:e.message.split('\n')[0],at:await prog(p).catch(()=>'?'),errs});await p.screenshot({path:out+'/FAIL_'+name.replace(/[^\w가-힣]+/g,'_')+'.png'}).catch(()=>{})}await x.close()};
const begin=async(p,k)=>{await p.goto(URL_);await p.click(`[data-trail-start="${k}"]`)},run=async(p,k,n=99)=>{await begin(p,k);for(const f of S[k].slice(0,n))await f(p)};
for(const [W,H] of [[1366,768],[1920,1080],[1024,600],[768,1024],[375,812]])for(const k in S)jobs.push([k,()=>open({width:W,height:H},async p=>{const g=[];await begin(p,k);for(let i=0;i<S[k].length;i++){if(await prog(p)!==i+1)throw Error('expected '+(i+1)+' got '+await prog(p));g.push(await geo(p));await p.screenshot({path:`${out}/${k}_${i+1}_${W}.png`});await S[k][i](p)}await p.screenshot({path:`${out}/${k}_done_${W}.png`});const e=await prog(p),bad=g.map((x,i)=>x==='ok'?'':(i+1)+':'+x).filter(Boolean);return {status:e==='DONE'&&!bad.length?'PASS':'CHECK',end:e,bad:bad.join(' ')}},`${k} ${W}x${H}`)]);
const X=(k,n,f)=>jobs.push([k,()=>open({width:1366,height:768},async p=>{const [got,want]=await f(p);return {status:JSON.stringify(got)===JSON.stringify(want)?'PASS':'CHECK',got}},'X '+n)]);
const says=(k,n,steps,word)=>X(k,n,async p=>{await begin(p,k);for(const f of steps)await f(p);const t=await txt(p);return [[t.includes(word),t.includes(word)?'':t.slice(0,200)],[true,'']]});
const upto=(k,n,...x)=>[...S[k].slice(0,n),...x];
says('projTask','생성만 먼저 누름',upto('projTask',2,c('j-mk')),'담당자나 기한이 과제와');
says('projTask','다른 사람을 담당자로',upto('projTask',3,pop('who|mk'),c('j-who','m3')),'교사 C');
says('projTask','다른 프로젝트로 감',[c('j-nav','join'),c('j-proj','p3')],'참여 중 프로젝트를');
says('projLink','복제본을 연결',upto('projLink',4,c('j-rel','t9')),'제목은 같지만');
says('projLink','다른 업무를 엶',upto('projLink',1,c('j-open','t4')),'이번에 볼 업무가');
says('projFind','다른 연도를 엶',upto('projFind',2,c('j-open','t3')),'이번에 볼 업무가');
says('projMember','교무부 교사 B',upto('projMember',3,c('j-pick','m2')),'교무부');
says('projMember','뷰어로 추가',upto('projMember',4,pop('arole'),c('j-arole','뷰어'),c('j-add')),'뷰어 권한으로');
says('projMaster','후임자를 제외',upto('projMaster',2,c('j-role','m1|x')),'후임자인 교사 B를');
says('projField','옵션을 빠뜨림',upto('projField',3,nm('jO0','2025'),c('j-cfo')),'옵션이 2025');
says('projFilter','뷰 저장을 누름',upto('projFilter',2,c('j-save')),'모든 멤버의 화면이');
says('projFilter','2026을 고름',upto('projFilter',5,c('j-fv','2026')),'2026을 골랐');
says('projJoin','공개 프로젝트에 참여',upto('projJoin',2,c('j-proj','p6'),c('j-join')),'승인 없이 바로');
says('projNew','보안으로 만듦',upto('projNew',7,c('j-kind','보안'),c('j-npo')),'바꿀 수 없습니다');
says('projCopy','업무까지 복제',upto('projCopy',3,c('j-cpo')),'그대로 들어왔습니다');
X('projMaster','유일한 마스터는 나갈 수 없다',async p=>{await run(p,'projMaster',1);await p.click(w('j-pop','role|me'));await p.click(w('j-role','me|x'));return [[(await toast(p)).includes('한 명 이상'),await p.locator('.pj-no').count()],[true,0]]});
X('projDone','업무를 켜고 복제하면 댓글만 빠진다',async p=>{await begin(p,'projDone');await p.click('[data-trail=stop]');await p.click(w('j-pop','pm'));await p.click('.pj-pop '+w('j-cp'));await p.click(w('j-cpo'));await p.locator('.pj-r .nm').first().click();const t=await p.innerText('.pj-dt');return [[t.includes('점검표_1218.txt'),t.includes('12. 28.'),t.includes('댓글이 없습니다')],[true,true,true]]});
X('projLink','한쪽에서 빼면 양쪽에서 빠진다',async p=>{await run(p,'projLink',5);await p.click(w('j-unrel','t1'));await p.click(w('j-shut'));await p.click(w('j-open','t1'));return [await p.locator('.pj-dt .re').count(),0]});
X('projTask','제목 없이 생성 거절, Escape로 닫기',async p=>{await run(p,'projTask',1);await p.click(w('j-mk'));const t=(await toast(p)).includes('제목');await p.keyboard.press('Escape');return [[t,await p.locator('.pj-mk').count()],[true,0]]});
X('projTask','바깥을 누르면 상자가 닫힌다',async p=>{await begin(p,'projTask');await p.click(w('j-pop','sort'));const a=await p.locator('.pj-pop').count();await p.click('.pj-cr');const b1=await p.locator('.pj-pop').count();await p.click(w('j-pop','sort'));await p.click(w('j-pop','sort'));return [[a,b1,await p.locator('.pj-pop').count()],[1,0,0]]});
X('projFind','없는 말 검색',async p=>{await begin(p,'projFind');await p.fill('#jq','급식');await p.press('#jq','Enter');return [(await p.innerText('.pj-b')).includes('검색 결과가 없습니다'),true]});
X('projTask','HTML 입력',async p=>{const h='<img src=x onerror=alert(1)>';await begin(p,'projTask');await p.click(w('j-new'));await p.fill('#jNew',h);await p.fill('#jNb',h);await p.press('#jNew','Enter');await p.locator('.pj-r .nm',{hasText:'<img'}).click();await p.fill('#jCom',h);await p.press('#jCom','Enter');await p.click(w('j-shut'));await p.fill('#jq','<img');await p.press('#jq','Enter');return [[await p.locator('.works img').count(),await p.locator('.pj-r .nm').count()],[0,1]]});
X('projField','없는 유형은 안내만 한다',async p=>{await run(p,'projField',1);await p.click(w('j-cf','날짜'));return [[(await toast(p)).includes('단일 선택'),await p.locator('.pj-d').count()],[true,0]]});
const q=jobs.filter(j=>!only||j[0]===only).map(j=>j[1]);await Promise.all([...Array(6)].map(async()=>{while(q.length)await q.shift()()}));
for(const r of res)console.log(JSON.stringify(r));console.log('PASS',res.filter(r=>r.status==='PASS').length,'/',res.length);await b.close()})();
