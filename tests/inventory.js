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
const out={};const grabAll=p=>p.evaluate(()=>{const root=!document.querySelector('#overlay').hidden?document.querySelector('#overlay'):(document.querySelector('.w-dim')||document.querySelector('#main'));
 const vis=e=>{const r=e.getClientRects();return r.length&&getComputedStyle(e).visibility!=='hidden'};const lab=e=>(e.getAttribute('aria-label')||e.title||e.innerText||'').trim().replace(/\s+/g,' ').slice(0,40);
 const zone=e=>{const z=e.closest('header,nav,aside,section,[class*=w-head],[class*=side],[class*=bar],[class*=tool]');return z?(z.className||z.tagName).toString().slice(0,24):''};
 const dead=[],dis=[],stat=[];
 for(const e of root.querySelectorAll('[data-w=etc],[data-action=na]'))if(vis(e))dead.push(lab(e)||'(이름 없음) '+e.className);
 for(const e of root.querySelectorAll('button:disabled'))if(vis(e))dis.push(lab(e)||e.className);
 for(const e of root.querySelectorAll('svg,span,b,small,i,em,p,li,u,label,a')){if(!vis(e)||e.closest('button,[data-w],[data-action],[data-go],a[href],#trailPanel'))continue;if(e.tagName!=='svg'&&(e.children.length&&![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())))continue;
  const t=e.tagName==='svg'?'[그림]'+(e.parentElement.innerText||e.parentElement.className||'').trim().replace(/\s+/g,' ').slice(0,24):lab(e);if(t)stat.push(zone(e)+' > '+t)}
 const dlg=root.id==='overlay'||root.className==='w-dim'?(root.querySelector('h2,h1,b')?.innerText||'창').slice(0,20):'';const st=JSON.parse(__st());
 const view=location.hash&&document.querySelector('.w-top,.w-head,[class^=w-]')?(st.view||st.app||'')+'':'';return {dead,dis,stat,dlg,view,h:document.querySelector('#main h1,#main h2')?.innerText?.slice(0,20)}});
const keys=Object.keys(all);await Promise.all(Array.from({length:6},async()=>{let k;while(k=keys.shift()){const x=await b.newContext({viewport:{width:1430,height:880},locale:'ko-KR'}),p=await x.newPage();p.setDefaultTimeout(8000);await p.route('**/app.js',r=>r.fulfill({contentType:'text/javascript',body:APP}));
 await p.goto(URL_+'#'+k);await p.waitForTimeout(200);const who=T[k]?'관리자':JSON.parse(await p.evaluate(()=>__st())).who;const take=async i=>{const g=await grabAll(p);const id=who+'|'+(g.view||g.h||'')+(g.dlg?'|창:'+g.dlg:'');const o=out[id]??={dead:{},dis:{},stat:{}};for(const t of ['dead','dis','stat'])for(const v of g[t])(o[t][v]??=k+':'+i)};
 try{await take(0);let i=0;for(const f of all[k]){await f(p);await p.waitForTimeout(120);await take(++i)}}catch(e){console.log('ERR',k,e.message.split('\n')[0])}await x.close()}}));await b.close();fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
for(const [k,v] of Object.entries(out).sort())console.log('##',k,'\n  반응없음:',Object.keys(v.dead).join(' | '),'\n  잠김:',Object.keys(v.dis).join(' | '))})();
