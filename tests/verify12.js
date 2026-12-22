// 지시문 12번: 창 안 초점, Escape, 초기화 복원, 새로고침, 글자 잘림, 화면 배율. 두 해상도에서 실행
const fs=require('fs'),path=require('path');const {chromium}=require('playwright-core');
const URL_=process.argv[2],D=__dirname,rd=f=>fs.readFileSync(path.join(D,f),'utf8');
const w=(a,v)=>`[data-w="${a}"]`+(v!==undefined?`[data-v="${v}"]`:''),c=(a,v)=>p=>p.click(w(a,v)),app=n=>[c('grid'),p=>p.click('.w-apps '+w('app',n))];
const grab=(f,a)=>{const s=rd(f),i=s.indexOf(a),j=s.indexOf('\nconst prog=',i);if(i<0||j<0)throw Error(f);return s.slice(i,j)};
const ty=(...l)=>async p=>{for(const [s,v] of l)await p.fill(s,v);await p.waitForTimeout(950)};
const N='[연습] 내일 3교시 수업 장소가 컴퓨터실로 변경되었습니다.';
const ev=(t,name)=>new Function('w','c','app','ty','N',t+`;return ${name}`)(w,c,app,ty,N);
let S={...ev(grab('regress_plan.js','const S={'),'S'),...ev(grab('regress_msg.js','const S={'),'S')};
{const s=rd('regress_files.js'),i=s.indexOf('const S={'),j=s.indexOf('\n`;',i);Object.assign(S,ev(s.slice(i,j),'S'))}
{const L=rd('regress_board.js').split('\n'),i=L.findIndex(l=>l.startsWith('const S='));let j=i+1;while(!/^const /.test(L[j]))j++;const a=L.findIndex(l=>l.startsWith('const w='));Object.assign(S,new Function(L.slice(a,j).join('\n')+'\n;return S')())}
const cs=rd('regress_cancel.js');const A=a=>`[data-action="${a}"]`;
const T=new Function(cs.slice(cs.indexOf('const A='),cs.indexOf('(async()=>'))+';return T')();
const act=([t,s,v])=>async p=>{const l=p.locator(s+':visible').first();if(t==='click')await l.click();if(t==='fill'){await l.fill(v);await p.waitForTimeout(750)}if(t==='check')await l.check();if(t==='select')await l.selectOption(v)};
/* 시험할 때만 내부 상태를 읽는 창구를 끼운다. 배포 파일에는 없다 */
const APP=rd('../dist/app.js').replace('let wKeys=',()=>"window.__st=()=>JSON.stringify(page==='works'?chat:db);window.__init=()=>JSON.stringify(initial());let wKeys=");
const all={...S};for(const k in T)all[k]=T[k][0].map(act);
(async()=>{const b=await chromium.launch({channel:'chrome'}),res=[];const jobs=[];
const job=(group,name,v,fn)=>jobs.push(Object.assign(async()=>{const x=await b.newContext({viewport:{width:v[0],height:v[1]},locale:'ko-KR'}),p=await x.newPage(),errs=[];p.setDefaultTimeout(5000);await p.route('**/app.js',r=>r.fulfill({contentType:'text/javascript',body:APP}));p.on('pageerror',e=>errs.push(e.message));let r;try{r=await fn(p)}catch(e){r={bad:'실행 오류 '+e.message.split('\n')[0]}}if(errs.length)r.bad=(r.bad||'')+' JS '+errs[0];res.push({group,name,size:v.join('x'),status:r.bad?'FAIL':'PASS',...r});await x.close()},{g:group}));
const begin=async(p,k)=>{await p.goto(URL_);await p.click(`[data-trail-start="${k}"]`)},run=async(p,k,n)=>{await begin(p,k);for(const f of all[k].slice(0,n))await f(p);await p.waitForTimeout(100)};
const inBox=p=>p.evaluate(()=>{const a=document.activeElement,o=document.querySelector('#overlay');const d=!o.hidden?o:document.querySelector('.w-dim');return !d?'NO_DIALOG':d.contains(a)?'in':a.closest('#trailPanel')?'panel':'OUT:'+(a.dataset.w||a.dataset.action||a.tagName)});
const sizes=[[1366,768],[1920,1080]];
/* 1. 모든 실습의 모든 단계에서 창이 열려 있으면 초점 검사 (단계별로 창 이름이 처음 나올 때만) */
for(const v of sizes)for(const k in all)job('창 초점',k,v,async p=>{await begin(p,k);const seen={},bad=[];
 const dlg=()=>p.evaluate(()=>{const o=document.querySelector('#overlay');const d=!o.hidden?o.querySelector('[role=dialog],.dialog')||o:document.querySelector('.w-dim [role=dialog],.w-dim');return d?(d.getAttribute('aria-label')||d.querySelector('h2')?.textContent||d.textContent.slice(0,14)):''});
 for(let i=0;i<all[k].length;i++){await all[k][i](p);await p.waitForTimeout(60);const n=await dlg();if(!n||seen[n])continue;seen[n]=1;
  const mark=await p.evaluate(()=>{const a=document.activeElement;window.__f=a;return 1});const at=await inBox(p);if(at!=='in')bad.push(n+' 열림: '+at);
  for(const key of ['Tab','Shift+Tab']){for(let q=0;q<22;q++){await p.keyboard.press(key);const z=await inBox(p);if(z.startsWith('OUT')){bad.push(`${n} ${key} ${z}`);break}}}
  await p.evaluate(()=>window.__f?.isConnected&&window.__f.focus({preventScroll:true}))}
 return {dialogs:Object.keys(seen).join(', '),...(bad.length?{bad:bad.join(' / ')}:{})}});
/* 2. Escape로 닫고 초점이 돌아오는지 */
const esc=[['msgNew',2],['msgFile',3],['msgFile',5],['calTeacher',12],['todoTeacher',3],['surveyMake',7],['surveyShare',3],['surveyShare',7],['org',3],['group',4],['category',5],['board',5],['calendar',4],['lookup',5],['leader',5],['leader',6],['groupInfo',5],['limit',4],['limit',5],['limit',7],['calFind',6],['booking',5]];
for(const v of sizes)for(const [k,n] of esc)job('Escape',k+' '+n+'단계 뒤',v,async p=>{await run(p,k,n);const a=await inBox(p);if(a==='NO_DIALOG')return {bad:'창이 없음'};await p.keyboard.press('Escape');await p.waitForTimeout(80);for(let q=0;q<4&&await inBox(p)!=='NO_DIALOG';q++){if(await p.locator('[data-action=lead-drop]:visible').count())await p.click('[data-action=lead-drop]');else if(await p.locator('[data-action=ask-yes]:visible').count())break;else if(!await p.locator('.a-ask').count()&&q)await p.keyboard.press('Escape');else if(await p.locator('.a-ask').count())await p.keyboard.press('Escape');await p.waitForTimeout(80)}if(await p.locator('[data-action=ask-yes]:visible').count()){await p.click('[data-action=ask-yes]');await p.waitForTimeout(80)}const z=await inBox(p),f=await p.evaluate(()=>{const e=document.activeElement;return e.dataset.w||e.dataset.action||e.id||e.tagName});return {focus:f,...(z!=='NO_DIALOG'?{bad:'닫히지 않음'}:f==='BODY'?{bad:'초점이 사라짐'}:{})}});
/* 3. 끝까지 한 뒤 초기화, 새로고침 */
for(const v of sizes)for(const k in all)job('초기화',k,v,async p=>{await begin(p,k);const st=()=>p.evaluate(()=>__st());const a=await st(),fresh=await p.evaluate(()=>__init());const adm=!!T[k];
 for(const f of all[k])await f(p);await p.waitForTimeout(100);const m=await st();await p.click('.training [data-action=reset]');await p.click('[data-action=reset-yes]');await p.waitForTimeout(100);const z=await st();
 const ok=z===(adm?fresh:a);await p.reload();const home=await p.locator('[data-trail-start]').count();return {changed:m!==a,...(!ok?{bad:'처음 상태와 다름'}:home!==Object.keys(all).length?{bad:'새로고침 뒤 '+home}:{})}});
/* 4. 글자 잘림과 가로 넘침: 배율 80/100/125/150% (화면 폭으로 환산) */
for(const [z,v] of [['80%',[1708,960]],['100%',[1366,768]],['100% FHD',[1920,1080]],['125%',[1093,614]],['150%',[911,512]]])for(const k in all)job('배율 '+z,k,v,async p=>{const bad=new Set(),cut=new Set();await begin(p,k);const chk=async()=>{const r=await p.evaluate(()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('H가로 넘침');for(const e of document.querySelectorAll('#main button,#main b,#main h1,#main h2,#main label,#overlay button,#overlay h2,#overlay label,#trailPanel p,#trailPanel button')){if(!e.getClientRects().length||!e.textContent.trim())continue;const s=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>1&&!/메시지방/.test(e.closest('.slim .w-lh')?.textContent||'')&&s.overflowX!=='visible')o.push((s.textOverflow==='ellipsis'?'…':'X')+(e.dataset.w||e.dataset.action||e.className)+':'+e.textContent.trim().slice(0,18))}return o});for(const x of r)(x[0]==='…'?cut:bad).add(x.slice(1))};
 await chk();for(const f of all[k]){await f(p);await chk()}return {ellipsis:[...cut].slice(0,4).join(' | '),...(bad.size?{bad:[...bad].slice(0,5).join(' | ')}:{})}});
/* 5. 키보드만으로 처음부터 끝까지: 누르기는 Tab으로 찾아가 Enter/Space, 입력은 타자로 바꿔 실행 */
const kb=p=>{const at=s=>p.evaluate(s=>document.activeElement.matches(s),s),K=p.keyboard;
 const go=async s=>{const css=s.replace(/ >> nth=\d+| >> visible=true|:visible/g,''),nth=+(s.match(/nth=(\d+)/)?.[1]??-1);const ok=()=>p.evaluate(([c,n])=>{const a=document.activeElement;return n<0?a.matches(c):document.querySelectorAll(c)[n]===a},[css,nth]);for(let i=0;i<160;i++){if(await ok())return;await K.press('Tab')}throw Error('Tab으로 못 찾음 '+s)};
 const click=async(s,o)=>{if(s.includes('data-w="mini"')){await go('[data-w="mini"][tabindex="0"]');for(let i=0;i<31&&!await at(s);i++)await K.press('ArrowRight')}else await go(s);await K.press(o?.button==='right'?'Shift+F10':'Enter');await p.waitForTimeout(40)};
 const fill=async(s,v)=>{await go(s);await K.press('Control+A');await K.press('Delete');await K.type(v)};
 const check=async s=>{const css=s.replace(':visible','');const info=await p.evaluate(c=>{const e=document.querySelector(c);return [e.type,e.name]},css);if(info[0]!=='radio'){await go(s);await K.press('Space');return}await go('[name="'+info[1]+'"]');if(await at(css))await K.press('Space');for(let i=0;i<40;i++){if(await p.evaluate(c=>document.querySelector(c).checked,css))return;await K.press('ArrowDown')}throw Error('라디오 '+s)};
 const selectOption=async(s,v)=>{await go(s);for(let i=0;i<100;i++){const [cur,want]=await p.evaluate(v=>{const e=document.activeElement;return [e.selectedIndex,[...e.options].findIndex(o=>o.value===v||o.text===v)]},v);if(cur===want)return;await K.press(cur<want?'ArrowDown':'ArrowUp')}throw Error('목록 '+s)};
 const loc=s=>({first:()=>loc(s),click:()=>click(s),fill:v=>fill(s,v),check:()=>check(s),selectOption:v=>selectOption(s,v)});
 return {click,fill,check,selectOption,press:(s,k)=>K.press(k),waitForTimeout:n=>p.waitForTimeout(n),waitForSelector:(...a)=>p.waitForSelector(...a),locator:loc,keyboard:K}};
for(const k in all)job('키보드만',k,[1366,768],async p=>{await p.goto(URL_);const q=kb(p);await q.click('[data-trail-start="'+k+'"]');let n=0;try{for(const f of all[k]){if(k==='msgTeacher'&&n===4)await p.waitForSelector('.w-msg:not(.me):not(.old)');await f(q);n++}}catch(e){return {bad:(n+1)+'단계: '+e.message.split('\n')[0]}}await p.waitForTimeout(900);const t=await p.locator('#trailPanel').innerText();return t.includes('실습 완료')?{}:{bad:t.replace(/\n+/g,' ').slice(0,120)}});
const part=process.argv[3];const use=part?jobs.filter(j=>j.g.startsWith(part)):jobs;let i=0;const t=Date.now();await Promise.all(Array.from({length:10},async()=>{while(i<use.length)await use[i++]()}));await b.close();
fs.mkdirSync(D+'/verify12',{recursive:true});fs.writeFileSync(D+'/verify12/results'+(part?'_part':'')+'.json',JSON.stringify(res,null,1));
const g={};for(const r of res){(g[r.group]??={PASS:0,FAIL:0})[r.status]++}console.log(Object.keys(all).length+'개 실습',Math.round((Date.now()-t)/1000)+'초',JSON.stringify(g));for(const r of res)if(r.bad)console.log(r.group,r.name,r.size,r.bad.slice(0,260));
console.log('바뀐 뒤 초기화 확인 아님:',res.filter(r=>r.changed===false).map(r=>r.name).join(','));console.log('창:',[...new Set(res.filter(r=>r.dialogs).flatMap(r=>r.dialogs.split(', ')))].join(' / '));
})();
