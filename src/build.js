// admin_only(관리자 결함 수정본) + 메시지 실습 + 말풍선 안내 -> ../dist
const fs=require('fs'),p=require('path');const rd=f=>fs.readFileSync(p.join(__dirname,f),'utf8'),out=(f,s)=>fs.writeFileSync(p.join(__dirname,'../dist',f),s);
let s=rd('admin_only/app.js');
const rep=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(n+' matches: '+a.slice(0,70));s=s.replace(a,()=>b)};
const line=(start,b)=>{const L=s.split('\n'),i=L.filter(x=>x.startsWith(start));if(i.length!==1)throw Error(i.length+' lines: '+start);L[L.indexOf(i[0])]=b;s=L.join('\n')};
rep('/* Guided practice: wait for meaningful UI actions',rd('board.js')+rd('messages.js')+rd('files.js')+rd('calendar.js')+rd('todo.js')+rd('survey.js')+rd('home.js')+rd('deep.js')+rd('mail.js')+rd('note.js')+rd('drive.js')+rd('share.js')+rd('proj.js')+"chat=newChat('교사');\n/* Guided practice: wait for meaningful UI actions");
rep('let trail=null,typing=0;',rd('message_tasks.js')+rd('board_tasks.js')+rd('plan_tasks.js')+rd('survey_tasks.js')+rd('files_tasks.js')+rd('deep_tasks.js')+rd('mail_tasks.js')+rd('note_tasks.js')+rd('drive_tasks.js')+rd('share_tasks.js')+rd('proj_tasks.js')+rd('manual.js')+'let trail=null,typing=0;');
rep("function render(){\n","function render(){\n if(page==='portal')document.querySelector('.training .m-link')?.remove();\n if(page==='works'){renderWorks();return}\n");
rep("case 'reset-yes':db=initial();close();choosePage('org');","case 'reset-yes':close();if(page==='works'){chat=newChat(chat.who,chat.app,chat.ready);render();notify('실습을 초기화했습니다.');break}db=initial();choosePage('org');");
rep('이번 실습에서 변경한 가상 조직, 그룹, 권한, 게시판 및 설비를 모두 초기 상태로 되돌릴까요?','이번 실습에서 바꾼 가상 데이터와 메시지를 모두 처음 상태로 되돌릴까요?');
rep("const guides={","const guides={\n works:['교사·학생 실습','오른쪽 위 서비스 모음에서 메시지, 게시판, 캘린더, 할 일, 설문을 엽니다.','메시지: 상대 이름을 확인하고 Enter로 보냅니다. Shift+Enter는 줄바꿈입니다. 받은 메시지를 마우스 오른쪽 버튼으로 누르면 답장할 수 있습니다.','게시판: 왼쪽에서 게시판을 고른 뒤 글쓰기를 누릅니다. 고르지 않으면 게시판 선택 창이 열립니다.','캘린더: 일정쓰기에서 시간과 참석자를 정합니다. 초대받은 사람은 일정을 열어 응답합니다.','할 일: 담당자를 한 명으로 맞추고 저장합니다. 담당자는 담당 할 일에서 완료합니다.','설문: 대상 멤버를 확인하고 완료한 뒤 공유합니다. 받은 설문에서 응답합니다.'],");
rep('현재는 관리자의 대표 업무 중간본입니다. ','');
rep("[k,g])=>'<button data-go=","[k,g])=>k==='works'?'':'<button data-go=");
rep('/*ADMIN_INFO*/',rd('admin_info.js')+rd('admin_more.js')+rd('admin_settings.js')+rd('admin_lists.js')+rd('admin_stats.js')+rd('admin_real.js'));rep('/*ADMIN_INFO_TASKS*/',rd('admin_info_tasks.js'));
/* 안내 창 -> 말풍선 */
line(" panel.innerHTML='<div class=\"trail-top\">",` const doneText=t.end||'변경된 가상 데이터를 화면에서 확인하세요.';panel.classList.add('balloon');panel.classList.toggle('center',done||!!trail.fail);
 const H=trail.fail?'<p class="trail-fail" role="status">'+(t.failTitle||t.role&&'보낸 곳이 과제와 다릅니다'||'저장했지만 과제와 결과가 다릅니다')+'</p><p>'+html(trail.fail)+'</p><div class="trail-bottom"><button data-trail="restart">처음부터 다시</button><button data-trail="pick">다른 실습 선택</button></div>':done?'<p class="trail-done" role="status">실습 완료</p><p>'+html(doneText)+'</p><div class="trail-bottom"><button data-trail="pick">다른 실습 선택</button><button data-trail="restart">다시 하기</button><button data-trail="look">화면 보기</button></div>':'<i class="b-arrow"></i><div class="b-top"><span>따라하기 '+(trail.i+1)+' / '+t.steps.length+'</span><button data-trail="path">전체 순서</button><button data-trail="restart">다시 시작</button><button data-trail="stop" aria-label="따라하기 종료">✕</button></div>'+(trail.hint?'<p class="trail-hint" role="status">'+html(trail.hint)+'</p>':'')+'<p role="status">'+html(waiting?step.wait:step.text)+'</p>'+(step.why&&!waiting?'<p class="b-why">'+html(step.why)+'</p>':'')+(step.ask&&!waiting?'<div class="b-ask"><small>아래에서 답을 누르세요.</small>'+step.ask.a.map(([l],n)=>'<button data-trail="ans" data-v="'+n+'">'+l+'</button>').join('')+'</div>':'')+'<div id="trailMissing" hidden></div>';if(H!==panel.h)panel.innerHTML=panel.h=H;else if($('#trailMissing'))$('#trailMissing').hidden=true;`);
rep("else{const [b,msg]=wayBack();","else if(!waiting){const [b,msg]=wayBack();");
line("function arrange(){",`/* 말풍선 자리: 오른쪽·아래·위·왼쪽 중 누를 곳을 가리지 않고 다른 버튼을 가장 적게 덮는 곳 */
/* 강조 테두리. 목록 상자에 잘리거나 옆 단추에 덮이지 않게 화면 맨 위에 따로 그린다. */
const ringBox=document.createElement('i');ringBox.id='trailRing';ringBox.hidden=true;document.body.append(ringBox);
function ring(m){ringBox.hidden=true;if(!m)return;const q=m.getBoundingClientRect();let a=q.left,b=q.top,c=q.right,d=q.bottom;for(let p=m.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/auto|scroll/.test(s.overflowY+s.overflowX)){const w=p.getBoundingClientRect();a=Math.max(a,w.left);b=Math.max(b,w.top);c=Math.min(c,w.right);d=Math.min(d,w.bottom)}if(s.position==='fixed')break}if(c-a<4||d-b<4)return;ringBox.hidden=false;ringBox.style.cssText='left:'+(a-5)+'px;top:'+(b-5)+'px;width:'+(c-a+10)+'px;height:'+(d-b+10)+'px;border-radius:'+(Math.min(14,parseFloat(getComputedStyle(m).borderTopLeftRadius)||0)+5)+'px'}
function arrange(){
 if(!trail||panel.hidden)return ring(null);const arrow=panel.querySelector('.b-arrow');panel.style.left=panel.style.top='';if(!arrow)return ring(null);
 const dock=dockAsk(),mark=document.querySelector('.trail-target'),W=panel.offsetWidth,H=panel.offsetHeight,vw=document.documentElement.clientWidth,[vt,vh]=seenBox(),gap=17;arrow.hidden=!mark;
 ring(mark);if(!mark){const w=tasks[trail.key].steps[trail.i]?.wait;panel.style.left=(w?vw-W-12:(vw-W)/2)+'px';panel.style.top=(w?104:Math.max(100,vh*.3))+'px';return}
 const r=mark.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const near=v=>clamp(v,8,vw-W-8),nearY=v=>clamp(v,vt+(vt?8:44),vh-H-8);
 const spots=[['right',r.right+gap,nearY(cy-30)],['below',near(cx-W/2),r.bottom+gap],['above',near(cx-W/2),r.top-gap-H],['left',(mark.closest('.w-apps')||mark).getBoundingClientRect().left-gap-W,nearY(cy-30)]].map(([side,x,y],n)=>{const X=near(x),Y=nearY(y);return {side,x:X,y:Y,cost:(Math.abs(X-x)+Math.abs(Y-y))*50+n}});
 if(dock)for(const y of [vh-H-8,vt+(vt?8:44)])spots.push({side:'dock',x:(vw-W)/2,y,cost:y>99?-9:0});
 const hit=(s,q)=>Math.max(0,Math.min(s.x+W,q.right)-Math.max(s.x,q.left))*Math.max(0,Math.min(s.y+H,q.bottom)-Math.max(s.y,q.top));
 const others=[...(overlay.hidden?document:overlay).querySelectorAll('button,input,select,textarea,.w-bub,h1,h2')].filter(el=>!panel.contains(el)&&!mark.contains(el)).map(el=>el.getBoundingClientRect()).filter(q=>q.width&&q.bottom>0&&q.top<vh);
 /* keep: 이 단계에서 읽거나 눌러야 해서 가리면 안 되는 곳 */
 const keep=[tasks[trail.key].steps[trail.i]?.keep,tasks[trail.key].fix?.()?.[2],'#overlay .a-ask button','#overlay .a-ask h2','#overlay .error-msg:not(:empty)'].filter(Boolean).join(','),kept=keep?[...document.querySelectorAll(keep)].filter(el=>!mark.contains(el)).map(el=>{const g=document.createRange();g.selectNodeContents(el);return el.matches('button')?el.getBoundingClientRect():g.getBoundingClientRect()}):[];
 /* 좁은 화면에서는 맨 위 막대가 두 줄 이상이라 말풍선이 그 단추를 덮을 수 있다 */
 const bar=document.querySelector('.training').getBoundingClientRect();
 for(const s of spots)s.cost+=hit(s,bar)*3+kept.reduce((a,q)=>a+hit(s,q),0)*10+hit(s,r)*20+(hit(s,r)?3e5:0)+others.reduce((a,q)=>a+hit(s,q),0)/20;
 const b=spots.sort((a,c)=>a.cost-c.cost)[0];panel.style.left=b.x+'px';panel.style.top=b.y+'px';
 arrow.hidden=hit(b,r)>0||b.side==='dock';arrow.style.left=b.side==='right'?'-6px':b.side==='left'?W-8+'px':clamp(cx-b.x-7,12,W-26)+'px';arrow.style.top=b.side==='below'?'-6px':b.side==='above'?H-8+'px':clamp(cy-b.y-7,12,H-26)+'px';
}`);
rep("guide.hidden=true;document.querySelector('.training [data-action=guide]').setAttribute('aria-expanded','false');choosePage('org');Object.keys(opened)","guide.hidden=true;document.querySelector('.training [data-action=guide]').setAttribute('aria-expanded','false');manualBar(k);if(tasks[k].role){chat=newChat(tasks[k].role,tasks[k].app,tasks[k].ready);page='works';clearTimeout(typing);trail=null;render();scrollTo(0,0);trail={key:k,i:0,max:0,hint:'',fail:''};paint(touchy);main.focus({preventScroll:true});return}choosePage('org');Object.keys(opened)");
rep('function broken(){',`function track(e){
 const t=tasks[trail.key],was=t.steps[trail.i];if(!was||trail.fail)return;
 trail.fail=t.wrong();const i=t.steps.findIndex(s=>!s.done()),to=i<0?t.steps.length:i,from=trail.i;trail.i=to;
 trail.hint=to<from?'앞 단계가 바뀌어 '+(to+1)+'단계로 돌아왔습니다.':to>from?'':e?.type==='click'&&!was.ask&&e.target.closest('button')&&!e.target.closest('.training,#trailPanel')&&!hitMark&&!e.target.closest(sel(was))&&!t.steps.some((s,n)=>(n>from||s.again)&&e.target.closest(sel(s)))?'지금 순서가 아닌 곳을 눌렀습니다. 강조된 곳을 눌러 주세요.':e?.type==='input'?trail.hint:'';
 trail.hint=t.tip?.()||trail.hint;paint(to!==from);
}
onWorks=()=>{if(trail&&tasks[trail.key].role)track()};
function broken(){`);
rep("function advance(e){\n if(!trail||trail.fail)return;","function advance(e){\n if(!trail||trail.fail)return;if(tasks[trail.key].role){if(overlay.hidden)track(e);return}");
rep("function commitInput(){if(!trail||trail.fail)return;","function commitInput(){if(!trail||trail.fail||tasks[trail.key].role)return;");
rep("if(e.key==='Escape'&&trail&&!trail.fail&&","if(e.key==='Escape'&&trail&&!trail.fail&&!tasks[trail.key].role&&");
rep("$('#trailMissing').hidden=false}if(scroll){","$('#trailMissing').hidden=false}if(scroll&&page==='works'&&step.top){main.querySelectorAll('*').forEach(el=>{if(el.scrollTop)el.scrollTop=0});if(touchy)scrollTo(0,0)}else if(scroll&&page==='works'){mark.scrollIntoView({block:'nearest',behavior:'instant'})}else if(scroll){");
rep("el.scrollIntoView({block:'center',behavior:'instant'})}","el.scrollIntoView({block:'center',behavior:'instant'});}");
rep("}else if(!waiting){const [b,msg]=wayBack();","showStep(mark)}else if(!waiting){const [b,msg]=wayBack();");
/* 누르는 동안에는 화면을 옮기지 않는다. 옮기면 뗄 때 다른 곳에 놓여 클릭이 사라진다 */
rep("function paint(scroll=false){","let pressing=false;for(const [n,v] of [['pointerdown',true],['pointerup',false],['pointercancel',false]])document.addEventListener(n,()=>{pressing=v},true);\nfunction paint(scroll=false){if(pressing)scroll=false;");
rep("window.addEventListener('resize',arrange);","window.addEventListener('resize',arrange);document.addEventListener('scroll',e=>{if(!panel.contains(e.target))arrange()},true);");
/* 실습 선택 화면 */
const a=s.indexOf(" const list=main.querySelector('.unit-list');"),z=s.indexOf(" const intro=main.querySelector('.intro');");if(a<0||z<a)throw Error('portal');
s=s.slice(0,a)+` const box=who=>Object.entries(tasks).filter(([,t])=>(t.by||t.role||'관리자')===who).map(([k,t])=>'<div class="task-box"><button class="guided-task" data-trail-start="'+k+'"><b>'+html(t.title)+'</b><span>'+html(t.desc)+'</span><small>'+t.steps.length+'단계 · 초기 상태로 시작</small></button>'+manualTag(k,'task-manual')+'</div>').join('');
 main.querySelector('h2').remove();main.querySelector('.unit-list').remove();
 const about={관리자:'조직·그룹·서비스 권한·게시판·설비 설정',교사:'메시지·노트·메일·게시판·캘린더·할 일·설문·드라이브·프로젝트로 안내하고 요청하기',학생:'안내에 답장하고, 일정·할 일·설문에 응답하기'};
 main.querySelectorAll('.role-card').forEach(c=>{const who=c.querySelector('b').textContent;c.disabled=false;c.removeAttribute('data-go');c.dataset.role=who;c.querySelector('p').textContent=about[who]});
 main.insertAdjacentHTML('beforeend',['교사','학생','관리자'].map(who=>'<h2 class="t-role" id="tasks-'+who+'" tabindex="-1">'+who+' 따라하기</h2><div class="unit-list">'+box(who)+'</div>').join(''));
`+s.slice(z);
line("document.addEventListener('click',e=>{if(e.target.closest('[data-action=admin-tasks]'))","document.addEventListener('click',e=>{const c=e.target.closest('[data-role]');if(c){const h=$('#tasks-'+c.dataset.role);h.scrollIntoView({block:'start'});h.focus({preventScroll:true})}});");
/* 실습별 주소: 주소 끝에 #boardFind처럼 실습 이름표를 붙이면 그 실습이 바로 열린다. 이름표는 매뉴얼 링크가 쓰므로 바꾸지 말 것 */
rep("page='portal';render();\n})();",rd('phone.js')+"page='portal';render();\nconst fromLink=()=>{const k=location.hash.slice(1);if(Object.hasOwn(tasks,k))start(k)};\nconst dropLink=()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search)};\ndocument.addEventListener('click',e=>{const t=e.target.closest('[data-trail-start],[data-action=portal]');if(t&&t.dataset.trailStart!==location.hash.slice(1))dropLink()},true);\naddEventListener('hashchange',fromLink);fromLink();\n})();");
const face=url=>[['Regular',400],['Medium',500],['SemiBold',600],['Bold',700]].map(([n,w])=>'@font-face{font-family:"SEN27 UI";font-weight:'+w+';font-display:swap;src:url('+url(n)+') format("woff2")}').join('\n')+'\n';
fs.mkdirSync(p.join(__dirname,'../dist/font'),{recursive:true});for(const f of fs.readdirSync(p.join(__dirname,'font')))fs.copyFileSync(p.join(__dirname,'font',f),p.join(__dirname,'../dist/font',f));
let css=rd('admin_only/style.css')+rd('messages.css')+rd('board.css')+rd('plan.css')+rd('survey.css')+rd('views.css')+rd('deep.css')+rd('mail.css')+rd('note.css')+rd('drive.css')+rd('proj.css')+rd('share.css')+rd('admin_info.css')+rd('admin_more.css')+rd('admin_settings.css')+rd('admin_lists.css')+rd('admin_stats.css')+rd('admin_real.css')+rd('phone.css');css=css.replace(/max-width:600px/g,'max-width:640px').replace(/(\d+)vh/g,(_,n)=>n==='100'?'var(--vh,100vh)':'calc(var(--vh,100vh)*'+n/100+')').replace('--vh:100dcalc(var(--vh,100vh)*1)','--vh:100dvh');out('app.js',s);out('style.css',face(n=>'font/ui-'+n+'.woff2')+css);
const page=(rd('admin_only/index.html').replace('관리자 실습 R4','R5').replace('SEN스쿨 관리자 교육용','SEN스쿨 교육용').replace('initial-scale=1','initial-scale=1,interactive-widget=resizes-content'));out('index.html',page);
/* 내려받아 바로 여는 확인용 한 파일 */
if(s.includes('</script'))throw Error('script tag');
fs.writeFileSync(p.join(__dirname,'../SEN27_모의실습_R5_확인용.html'),page.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+face(n=>'data:font/woff2;base64,'+fs.readFileSync(p.join(__dirname,'font/ui-'+n+'.woff2')).toString('base64'))+css+'</style>').replace('<script src="app.js" defer></script>','').replace('</body>',()=>'<script>'+s+'</script></body>'));
