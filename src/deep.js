/* ===== 메시지·게시판·캘린더·할 일·설문의 깊은 기능 (매뉴얼 26·34·40~42·55~57·66~72·74·81~82·96쪽)
   실제 화면을 보지 못한 부분에는 '추정 화면' 표시를 붙인다. 이름과 내용은 모두 가상이다. ===== */
const dGuess=t=>'<p class="w-guess">추정 화면: '+t+'</p>';
const dMonday='2026. 12. 21. (월)';
/* --- 시작 상태 --- */
const newDeep=ready=>({plus:false,dots:false,people:false,crew:false,tab:ready==='n-write'?1:0,td:-1,fd:newFold(),wide:['tools','room'].includes(ready)||nOn(ready),edit:null,ask:null,at:null,tags:[],evs:[],saw:{},invited:0,conf:{at:'게시판',sub:false,main:true,on:{b1:false,b2:true,a1:true},folds:['행정실','학급게시판']},from:''});
const dClass=ready=>ready==='mention'?[{by:'학생 C',t:'[연습] 청소 당번표를 확인했습니다.',at:'오후 2:25'},{by:'학생 B',t:'[연습] 내일 실습 준비물은 무엇인가요?',at:'오후 2:30'}]:ready==='tools'?[{by:'학생 A',t:'[연습] 교실 청소 도구가 부족합니다.',at:'오후 2:30'}]:[];
const dDirect=ready=>ready==='fix'?[{me:true,t:'[연습] 내일 3교시 수업 장소는 과학실입니다.',at:'오후 2:48',read:true},{me:true,t:'[연습] 교직원 협의회 자료를 확인해 주세요.',at:'오후 2:50'}]:[];
const dCal=ready=>ready==='edit'?{ev:{title:'[연습] 학급 상담 시간',start:'오후 03:00',end:'오후 04:00',priv:false,who:['s1'],reply:'',rooms:[],rep:{l:'매주 월요일',u:'매주',n:1,w:[0],end:false},days:[14,21,28],alt:{}}}:{};
const dKinds=()=>[{title:'[연습] 발표회 마이크 점검',body:'발표회 전에 마이크 두 개의 소리를 확인해 주세요.',due:'내일',who:['me'],from:'교사 B',done:false},{...TODO,due:'내일',who:['s1'],done:false},{title:'[연습] 발표 순서표 인쇄',body:'순서표를 열 부 인쇄해 주세요.',due:'오늘',who:['me'],from:'교사 C',done:true,by:'me'},{...TODO2,due:'다음 주',who:['s3'],done:false}];
const dBoard=ready=>ready==='notice'?{sel:'b1',mode:'edit',title:POST.title,body:POST.body,titleOk:true,bodyOk:true}:{};
const dSurvey=ready=>ready==='weekly'?{v:'edit',title:'[연습] 주간 학급 의견',desc:'이번 주 학급 활동에 대한 의견을 알려 주세요.',q0:'이번 주 활동은 어땠나요?',o0:'좋았어요',o1:'바꾸고 싶어요',ok:{title:true,desc:true,q0:true,o0:true,o1:true},qc:true,all:false,who:['s1','s3'],seenSet:true}:{};
/* --- 메시지 --- */
const wBy=(m,r)=>m.me?chat.who+' A':m.by||r.name;
const dTagged=m=>(m.tags||[]).reduce((h,n)=>h.split('@'+n).join('<em class="w-tag">@'+n+'</em>'),html(m.t));
const dCrew=r=>r.id==='fest'?['A','B','C'].map(c=>({n:'교사 '+c,d:fOrgs['ABC'.indexOf(c)],av:'교'})):r.id==='class'?[{n:'교사 A',d:'담임',av:'교'},...[...'ABCDEFGHIJKLMN'].map(c=>({n:'학생 '+c,d:'3학년 1반',av:'학'}))]:[...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c,i)=>({n:'교사 '+c,d:fOrgs[i%5],av:'교'})),...[...'ABCDEFGHIJKLMNOP'].map(c=>({n:'직원 '+c,d:'행정실',av:'직'}))];
const dMenu=(cls,label,l)=>'<div class="w-menu '+cls+'" role="menu" aria-label="'+label+'">'+l.map(x=>x?'<button type="button" role="menuitem" data-w="'+(x[1]||'etc')+'" data-v="'+x[0]+'">'+x[0]+'</button>':'<hr>').join('')+'</div>';
const dPlus=()=>chat.dx.plus?dMenu('w-plus','추가 메뉴',[['할 일 쓰기','p-todo'],['설문','p-survey'],['템플릿'],0,['메시지 예약']]):'';
const dDots=r=>!chat.dx.dots?'':r.count?dMenu('w-dotm','메시지방 메뉴',[['새 메시지방 만들기'],['화상회의 설정'],['메시지방 설정','people'],0,['Bot 초대'],['통역'],['메일'],['약속 초대','invite'],0,['알림 설정'],['핀 고정'],['배경 바꾸기'],['채널 ID']]):dMenu('w-dotm','메시지방 메뉴',[['초대하기'],['통역'],['메일'],['약속 초대','invite'],0,['알림 설정'],['핀 고정'],['배경 바꾸기'],0,['나가기'],['채널 ID']]);
function dPeople(r){const l=dCrew(r);return '<div class="w-tabs"><strong>메시지방 설정</strong>'+wBtn('people-x','닫기',wi('x'),'plain')+'</div><div class="w-crew" tabindex="0" role="group" aria-label="멤버 목록"><div class="hd">'+wAvatar(r)+'<b>'+html(r.name)+'</b></div><h2>멤버 ('+l.length+')</h2><small>조직의 멤버는 관리자만 변경할 수 있습니다.</small>'+l.map(p=>'<div><i class="w-av'+(p.av==='학'?' g':'')+'" aria-hidden="true">'+p.av+'</i><span>'+p.n+'<em>'+p.d+'</em></span></div>').join('')+'</div>'}
const dTabs=['노트','일정','할 일','폴더','콘텐츠'];
function dSide(r){
 const d=chat.dx,evs=d.evs.filter(e=>e.room===r.id),its=chat.todo.items.map((x,i)=>[x,i]).filter(([x])=>x.room===r.name);
 return '<div class="w-tabs w-stabs">'+dTabs.map((n,i)=>'<button type="button" class="'+(d.tab===i?'on':'')+'" aria-pressed="'+(d.tab===i)+'" data-w="side-tab" data-v="'+i+'">'+n+'</button>').join('')+'</div>'+
 (d.tab===1?'<div class="w-rcal"><header><span>오늘</span><b>2026.12</b>'+wBtn('room-ev','새 일정','새 일정','pri')+'</header><div class="g">'+[...'일월화수목금토'].map(x=>'<u>'+x+'</u>').join('')+[...Array(35)].map((_,i)=>{const n=i-1;return '<span class="'+(n<1||n>31?'off':'')+(n===21?' now':'')+(n===21&&evs.length?' has':'')+'">'+(n<1?30+n:n>31?n-31:n)+'</span>'}).join('')+'</div><h2>12.21 월</h2>'+(evs.map(e=>'<div class="ev"><i></i><span>'+e.s+' - '+e.e+'</span><b>'+html(e.t)+'</b></div>').join('')+(evs.length?dGuess('저장한 일정이 나오는 모습은 실제와 다를 수 있습니다.'):'<small>등록된 일정이 없습니다.</small>'))+'</div>':
 d.tab===0?nList(r):d.tab===3?dFolder(r):d.tab===4?fAside():d.tab===2&&its.some(([,i])=>i===d.td)?nTodo(chat.todo.items[d.td]):d.tab===2?'<div class="w-rcal"><header><span>전체'+caret+'</span>'+wBtn('p-todo','할 일 쓰기','할 일 쓰기','pri')+'</header><h2>미분류 할 일 ('+its.filter(([x])=>x.done).length+'/'+its.length+')</h2>'+(its.map(([x,i])=>'<button type="button" class="ev" data-w="n-td" data-v="'+i+'"><i></i><b>'+html(x.title)+'</b></button>').join('')||'<small>등록된 할 일이 없습니다.</small>')+'</div>':
 '<p>'+['등록된 노트가','','','등록된 폴더가','등록된 콘텐츠가'][d.tab]+' 없습니다.</p>');
}
const dNorm=t=>t.replace(/\s/g,'').toUpperCase();
function dMention(){const d=chat.dx,r=roomOf(chat.room);if(d.at===null||!r?.count)return '';const l=dCrew(r).filter(p=>p.n!==chat.who+' A'&&dNorm(p.n).includes(dNorm(d.at))).slice(0,4);return l.length?'<div class="w-atl" role="group" aria-label="멘션 후보">'+l.map(p=>wBtn('at-pick',p.n+' '+p.d,'<i class="w-av'+(p.av==='학'?' g':'')+'">'+p.av+'</i><span>'+p.n+'<small>'+p.d+'</small></span>','',p.n)).join('')+dGuess('후보 목록의 모습은 실제와 다를 수 있습니다.')+'</div>':''}
document.addEventListener('input',e=>{if(e.target.id!=='wText'||page!=='works')return;const t=e.target,d=chat.dx,m=t.value.slice(0,t.selectionStart).match(/@([^@\n]{0,8})$/),q=m?m[1]:null;d.at=q===null||d.tags.some(n=>q.startsWith(n+' ')||q===n)?null:q;const box=main.querySelector('.w-atbox');if(box)box.innerHTML=dMention()});
function dSaveEdit(text){const d=chat.dx;if(d.edit===null)return false;const m=chat.msgs[chat.room][d.edit];if(text===m.t){notify('바뀐 내용이 없습니다. 내용을 고친 뒤 Enter를 누르세요.');return true}m.t=text;m.ed=true;d.edit=null;chat.drafts[chat.room]='';render();wFocusText();return true}
/* 메시지방에서 다른 서비스의 쓰기 창으로 넘어간다 */
function dToTodo(title,link){if(chat.who!=='교사'){notify('학생의 할 일 쓰기는 이 실습에서 다루지 않습니다.');return}const r=roomOf(chat.room);chat.view='todo';Object.assign(chat.todo,{dlg:true,room:r?.count&&(link||r.id==='class')?r.name:'',link:link||null,back:link?'message':'',title:title||'',ok:title?{title:true}:{}});render();$('#tTitle').focus({preventScroll:true})}
function dToCal(all){if(chat.who!=='교사'){notify('학생의 일정쓰기는 이 실습에서 다루지 않습니다.');return}const r=roomOf(chat.room),c=chat.cal;c.ret='';dCalReset(c);Object.assign(c,{mode:'edit',det:false,ret:'message',box:all?'':r.id,who:!all?[]:r.id==='direct'?['s1']:r.id==='class'?['s1','s3','s4']:[],more:!all||!r.count?0:r.id==='class'?r.count-4:r.count-1});if(all)chat.dx.invited++;chat.view='cal';render();$('#cTitle').focus({preventScroll:true})}
/* --- 환경설정 --- */
const dNavs=['개인정보','보안','알림','게시판','메시지','메일','캘린더','주소록','드라이브'];
const dRows=[['게시판','게시판 별 알림 설정이 가능합니다.'],['메시지','PC웹 팝업 알림 사용 중에 PC앱과 모바일앱의 알림 중복 수신 여부를 확인합니다.'],['메일','메일함별 또는 즐겨찾는 연락처로부터 수신된 메일의 알림을 설정합니다.'],['캘린더','약속 관련 알림 및 캘린더 별 미리알림을 설정합니다.'],['할 일','할 일 할당/완료/변경, 리마인드 관련 알림을 설정합니다.'],['드라이브','파일 잠금 해제, 멤버 초대 관련 알림을 설정합니다.'],['설문','생성한 설문과 참여한 설문에 대한 알림을 설정합니다.'],['프로젝트','업무, 댓글, 멘션 관련 알림을 설정합니다.']];
function dConf(){
 const x=chat.dx.conf,tree=chat.who==='교사'?wTree:wTree.filter(t=>t[0]==='학급게시판');
 const body=x.at!=='알림'?'<h1>'+x.at+'</h1>'+dGuess('이 실습에서는 알림 메뉴만 다룹니다. 왼쪽에서 알림을 누르세요.'):!x.sub?'<h1>알림</h1><h2>간단 알림 설정</h2><div class="d-card"><div class="d-row"><span><b>알림 일시 정지</b></span>'+wBtn('etc','시간 선택','시간 선택')+'</div><div class="d-row"><span><b>알림 수신 시간 설정</b></span><em>사용함 ›</em></div></div><h2>서비스별 알림</h2><div class="d-card">'+dRows.map(([n,t])=>'<button type="button" class="d-row" data-w="'+(n==='게시판'?'conf-sub':'etc')+'" data-v="'+n+'"><span><b>'+n+'</b><small>'+t+'</small></span><i class="w-tri"></i></button>').join('')+'</div>':
 '<h1>'+wBtn('conf-back','뒤로','‹','plain')+'게시판 알림</h1><div class="d-card"><div class="d-row"><span><b>게시판 알림</b> '+cQ+'</span>'+sTog('conf-main',x.main,'게시판 알림')+'</div></div><h2>알림 받을 게시판 '+cQ+'</h2><div class="d-card d-tree'+(x.main?'':' off')+'"><div class="d-row hd"><span>게시판</span><em>설정</em></div>'+tree.map(([g,o])=>{const op=x.folds.includes(g);return '<button type="button" class="d-row fo" aria-expanded="'+op+'" data-w="conf-fold" data-v="'+g+'"><span><i class="w-tri'+(op?' open':'')+'"></i> '+g+'</span></button>'+(op?Object.entries(o).map(([k,n])=>'<div class="d-row lf"><span>'+n+'</span><button type="button" class="d-on'+(x.on[k]?' on':'')+'" role="switch" aria-checked="'+!!x.on[k]+'" aria-label="'+n+' 알림" data-w="conf-on" data-v="'+k+'">'+(x.on[k]?'ON':'OFF')+'</button></div>').join(''):'')}).join('')+'</div>';
 return '<header class="d-bar">'+wLogo+'<b>환경설정</b>'+wBtn('conf-x','환경설정 닫기','닫기')+'</header><div class="w-body d-body"><nav class="w-side d-nav" aria-label="환경설정 메뉴">'+dNavs.map(n=>'<button type="button" class="w-nav'+(x.at===n?' on':'')+'" data-w="conf-at" data-v="'+n+'">'+n+'</button>').join('')+'</nav><section class="w-page d-page" aria-label="'+(x.sub?'게시판 알림':x.at)+'">'+body+'</section></div>';
}
/* --- 게시판: 등록예약과 필독/공지 --- */
const dRad=(w,v,on,l)=>'<button type="button" class="c-radio '+(on?'on':'')+'" role="radio" aria-checked="'+on+'" data-w="'+w+'" data-v="'+v+'"><i></i>'+l+'</button>',dTwo=(w,on)=>'<div role="radiogroup">'+dRad(w,'0',!on,'사용안함')+dRad(w,'1',on,'사용함')+'</div>',dFoot=(ok,x)=>'<footer>'+wBtn(x,'취소','취소')+wBtn(ok,'확인','확인','pri')+'</footer>';
const dOpts=(id,l,v,label,off)=>'<span class="c-sel"><select id="'+id+'" aria-label="'+label+'"'+(off?' disabled':'')+'>'+l.map(x=>'<option'+(x===v?' selected':'')+'>'+x+'</option>').join('')+'</select>'+caret+'</span>';
const dNotice=b=>b.pop?.k!=='no'?'':'<section class="w-pop" role="dialog" aria-label="필독/공지"><h2>필독 등록</h2><p>필독글은 &#39;게시판 서비스&#39; 첫화면 상단에 노출되며, 최대 30일까지 설정할 수 있습니다.</p>'+dTwo('pop-must',b.pop.must)+'<p class="d'+(b.pop.must?'':' off')+'"><span class="c-box">2026. 12. 28. (월)</span>일까지 노출 (최대 30일)</p><hr><h2>공지등록</h2><p>공지로 등록하면 이 게시판의 상단에 노출됩니다.</p>'+dTwo('pop-note',b.pop.no)+dFoot('pop-ok','pop-x')+'</section>';
const dWhen=b=>b.pop?.k!=='when'?'':'<section class="w-pop" role="dialog" aria-label="등록예약"><p>예약한 시간에 게시글을 등록할 수 있습니다.</p>'+dTwo('pop-on',b.pop.on)+'<div class="d'+(b.pop.on?'':' off')+'"><span class="c-box">'+dMonday+'</span>'+dOpts('pH',[...Array(24)].map((_,i)=>i+'시'),b.pop.h,'예약 시',!b.pop.on)+dOpts('pM',[0,10,20,30,40,50].map(i=>i+'분'),b.pop.m,'예약 분',!b.pop.on)+'<small>GMT+09:00</small></div>'+dFoot('pop-ok','pop-x')+'</section>';
/* --- 캘린더: 반복, 빈 시간, 설비, 수정·삭제 --- */
const dReps=[{l:'매일',u:'매일'},{l:'매주 월~금',u:'매주',w:[0,1,2,3,4]},{l:'매주 월요일',u:'매주',w:[0]},{l:'매월 3번째 월요일',u:'매월'},{l:'매년 12월 21일',u:'매년'}],dDow='월화수목금토일',dTills=['2026. 12. 28. (월)','2027. 1. 4. (월)','2027. 1. 18. (월)','2027. 1. 25. (월)'];
const dUnit={매일:'일',매주:'주',매월:'개월',매년:'년'};
const dRepText=r=>(r.l||(r.n>1?r.n+dUnit[r.u]+'마다':r.u)+(r.u==='매주'?' '+r.w.map(i=>dDow[i]).join(', ')+'요일':''))+(r.end?', '+r.till+'까지':'');
const dDays=r=>{if(!r)return [21];const last=r.end&&r.till===dTills[0]?28:31,n=r.n||1;return [...Array(31)].map((_,i)=>i+1).filter(d=>d>=21&&d<=last&&(d===21||(r.u==='매일'?(d-21)%n===0:r.u==='매주'&&r.w.includes((d-21)%7)&&Math.floor((d-21)/7)%n===0)))};
const dRepeat=c=>'<span class="c-repw"><button type="button" class="c-fake" style="width:'+(c.rep?250:146)+'px" aria-haspopup="menu" aria-expanded="'+c.repm+'" data-w="cr-open" data-v=""><span>'+(c.rep?dRepText(c.rep):'반복 안 함')+'</span>'+caret+'</button>'+(c.repm?'<div class="w-menu c-repm" role="menu" aria-label="반복">'+['반복 안 함','','상세 설정',...dReps.map(r=>r.l)].map(l=>l?'<button type="button" role="menuitem" data-w="'+(l==='상세 설정'?'cr-more':'cr-at')+'" data-v="'+l+'">'+l+'</button>':'<hr>').join('')+'</div>':'')+'</span>';
const dRepDlg=r=>'<section class="d-dlg" role="dialog" aria-modal="true" aria-label="반복 설정"><header><b>반복 설정</b>'+wBtn('rd-x','닫기',wi('x'),'plain')+'</header><div class="d-in"><div class="d-f"><b>반복 주기</b><div><p class="t-due">'+Object.keys(dUnit).map(u=>wBtn('rd-u',u,u,r.u===u?'on':'',u)).join('')+'</p><div class="d-grey"><input id="rdN" type="number" min="1" max="30" aria-label="반복 간격" value="'+r.n+'">'+dUnit[r.u]+'마다'+(r.u==='매주'?'<div>'+[...dDow].map((x,i)=>'<button type="button" class="d-ck" role="checkbox" aria-checked="'+r.w.includes(i)+'" data-w="rd-w" data-v="'+i+'"><i class="c-chk'+(r.w.includes(i)?' on':'')+'"></i>'+x+'</button>').join('')+'</div>':'')+'</div></div></div><div class="d-f"><b>종료일</b><div role="radiogroup" aria-label="종료일">'+dRad('rd-end','0',!r.end,'없음')+dRad('rd-end','1',r.end,'있음')+(r.end?dOpts('rdTill',dTills,r.till,'종료 날짜'):'')+'</div></div>'+(r.end?dGuess('종료 날짜를 고르는 칸의 모습은 실제와 다를 수 있습니다.'):'')+'</div>'+dFoot('rd-ok','rd-x')+'</section>';
/* 설비: n 이름, k 인원, y 예약된 반시간 칸 */
const dRooms=[{n:'시청각실',k:120,y:[18,19],star:1},{n:'회의실',k:12,y:[32,33]},{n:'컴퓨터실',k:30,y:[26,27]},{n:'상담실',k:6,y:[20,21]}],dHit=(y,c)=>{const a=cMin(c.start)/30,b=cMin(c.end)/30;return y.some(i=>i+1>a&&i<b)};
const dRoomDlg=c=>{const row=r=>{const on=c.rooms.includes(r.n),off=!on&&dHit(r.y,c);return '<button type="button" class="d-room'+(off?' off':'')+'" role="checkbox" aria-checked="'+on+'"'+(off?' aria-disabled="true"':'')+' data-w="room-pick" data-v="'+r.n+'"><i class="c-chk'+(on?' on':'')+'"></i><span class="s'+(r.star?' y':'')+'">★</span>'+r.n+'<em>'+r.k+'명</em></button>'};return '<section class="d-dlg d-rooms" role="dialog" aria-modal="true" aria-label="설비 예약"><header><b>설비 예약</b>'+wBtn('rooms-x','닫기',wi('x'),'plain')+'</header><p class="hint">예약이 불가능한 설비는 회색으로 표시됩니다.</p><div class="d-list"><h2><i class="w-tri open"></i>즐겨찾기</h2>'+dRooms.filter(r=>r.star).map(row).join('')+'<h2><i class="w-tri open"></i>연습학교</h2>'+dRooms.filter(r=>!r.star).map(row).join('')+'</div>'+dGuess('설비를 고른 뒤의 모습은 실제와 다를 수 있습니다.')+'</section>'};
const dBusy=id=>id==='me'?[17,18,19,20]:id==='s3'?[30,31]:[];
/* 오른쪽 '빈 시간' 표. 모두 비어 있는 칸(추천시간)을 누르면 약속 시간이 바뀐다. */
function cFree(){
 const c=chat.cal,a=cMin(c.start)/30,b=cMin(c.end)/30,rows=[...['me',...c.who].map(id=>[sMan+' '+wFolkOf(id).n,dBusy(id)]),...c.rooms.map(n=>[n,dRooms.find(r=>r.n===n).y])],busy=i=>rows.some(r=>r[1].includes(i));
 return '<aside class="c-free" aria-label="빈 시간"><header><i class="w-tri l"></i><i class="w-tri"></i><b>'+cDate(c.edit||21)+'</b>'+sRe+'<span><i class="c-chk"></i>설정시간</span><span><i class="c-chk r"></i>추천시간</span><span><i class="c-chk y"></i>일정있음</span>'+wi('x')+'</header><div class="c-tb"><div class="h" aria-hidden="true"><b></b>'+[...Array(19)].map((_,i)=>'<i class="'+(i<8||i>17?'':'w')+'">'+i+'</i>').join('')+'<i>~24</i></div>'+rows.map(([n,y],k)=>'<div><b>'+n+'</b>'+[...Array(38)].map((_,i)=>'<i class="'+(y.includes(i)?'y':busy(i)?'':'r')+(i+1>a&&i<b?' s':'')+'" data-w="free-at" data-v="'+i+'"'+(k||i%2||i<16||busy(i)?'':' role="button" tabindex="0" aria-label="'+cTimes[i*3]+' 시작"')+'></i>').join('')+'</div>').join('')+'</div><p>- 원하는 시간을 클릭하여 약속시간을 변경하세요.<br>- 일정있음 영역에 마우스를 올리면 일정 제목이 노출됩니다.<br>- 약속 참석자가 100명이 넘을 경우 설비의 빈 시간만 확인할 수 있습니다.</p></aside>';
}
document.addEventListener('keydown',e=>{if(page==='works'&&(e.key==='Enter'||e.key===' ')&&e.target.matches?.('i[data-w=free-at]')){e.preventDefault();e.target.click()}});
const dScopes={edit:['이 일정만 수정','이 일정부터 이후 일정 모두 수정','전체 반복일정 수정'],del:['이 일정만 삭제','이후 일정 모두 삭제','전체 반복 일정 삭제']};
const dScopeDlg=s=>'<section class="d-dlg d-small" role="dialog" aria-modal="true" aria-label="'+(s.k==='del'?'일정 삭제':'일정 수정')+'"><header><b>'+(s.k==='del'?'일정 삭제':'일정 수정')+'</b>'+wBtn('scope-x','닫기',wi('x'),'plain')+'</header><div class="d-in">'+(s.one?'<p>이 일정을 삭제할까요?</p>':'<p>반복 일정입니다. '+(s.k==='del'?'삭제':'수정')+'할 범위를 선택하세요.</p><div role="radiogroup" aria-label="적용 범위">'+dScopes[s.k].map((l,i)=>dRad('scope-at',i,s.v===i,l)).join('')+'</div>')+dGuess('범위를 고르는 창의 모습은 실제와 다를 수 있습니다.')+'</div><footer>'+wBtn('scope-x','취소','취소')+wBtn('scope-ok',s.k==='del'?'삭제':'확인',s.k==='del'?'삭제':'확인','pri')+'</footer></section>';
function dCalReset(c){const back=c.ret;Object.assign(c,{mode:'month',det:false,title:'',q:'',place:'',memo:'',ok:{},who:[],priv:false,start:'오후 03:00',end:'오후 04:00',rep:null,repm:false,rd:null,rooms:[],rdlg:false,box:'',more:0,edit:0,scope:null,ret:''});if(back)chat.view=back}
function dCalSave(c){
 if(c.box){chat.dx.evs.push({room:c.box,t:c.title.trim(),s:c.start,e:c.end});chat.dx.tab=1;chat.dx.people=false;dCalReset(c);render();notify('메시지방 일정에 저장했습니다.');return true}
 if(!c.edit)return false;
 if(c.ev.rep){c.scope={k:'edit',v:0};render();return true}
 dApply(c,2);return true;
}
function dApply(c,n){
 const d=c.edit,ev=c.ev,p={title:c.title.trim(),start:c.start,end:c.end,priv:c.priv,who:[...c.who],rooms:[...c.rooms]};ev.alt??={};
 if(n===2){if(JSON.stringify(ev.rep)!==JSON.stringify(c.rep)){ev.rep=c.rep;ev.days=dDays(c.rep)}Object.assign(ev,p,{alt:{}})}else for(const x of ev.days)if(x===d||n===1&&x>d)ev.alt[x]=p;
 c.did.edit={d,n,start:p.start,end:p.end};dCalReset(c);render();notify('일정을 수정했습니다.');
}
function dDelete(c){const {v:n,one}=c.scope,d=c.sel,ev=c.ev;c.did.del={d,n};ev.days=one||n===2?[]:ev.days.filter(x=>n===0?x!==d:x<d);if(!ev.days.length)c.ev=null;c.scope=null;c.det=false;render();notify('일정을 삭제했습니다.')}
/* --- 할 일: 메시지방과 완료 조건 --- */
const dPickBox=(k,v,l,w)=>{const on=chat.todo.drop===k;return '<span class="t-pick"><button type="button" class="c-fake'+(on?' on':'')+'" style="width:'+w+'px" aria-haspopup="listbox" aria-expanded="'+on+'" data-w="t-drop" data-v="'+k+'">'+v+caret+'</button>'+(on?'<span class="t-opts">'+l.map(x=>wBtn('t-'+k,x,x,x===v?'on':'',x)).join('')+(k==='room'?dGuess('방 이름이 나오는 모습은 실제와 다를 수 있습니다.'):'')+'</span>':'')+'</span>'};
/* --- 설문: 공동 관리와 반복 --- */
const dCoop=s=>'<section class="v-card v-gap"><div class="v-r"><span>설문 공동 관리 사용</span>'+sTog('coop',s.coop,'설문 공동 관리 사용')+'</div></section><p class="v-n">공동 관리자와 함께 설문을 수정, 공유, 결과 조회 할 수 있습니다.</p>'+(s.coop?dGuess('켠 뒤에는 공동 관리자를 고르는 칸이 나옵니다. 그 모습은 실제와 다를 수 있습니다.'):'');
const dSvRep=s=>sBar('반복','rep-back')+'<div class="v-scroll w-page" aria-label="반복"><div class="v-wrap v-set"><h2>반복 주기 설정</h2><section class="v-card v-reps" role="radiogroup" aria-label="반복 주기">'+['반복 안 함','매일','매주 월요일','매월 21일'].map(l=>dRad('rep-at',l,s.rep===l,l)).join('')+'<button type="button" class="c-radio" data-w="etc" data-v="직접 설정"><i></i>직접 설정<b class="w-tri"></b></button></section><p class="v-n">설정한 주기에 맞춰 동일한 설문이 자동으로 생성됩니다.<br>이 설문의 시작일을 기준으로 설정한 주기마다 설문이 반복됩니다.</p></div></div>';
/* --- 창과 누르기 --- */
function dDialog(){
 const c=chat.cal,d=chat.dx,b=chat.view==='cal'?c.scope?dScopeDlg(c.scope):c.rd?dRepDlg(c.rd):c.rdlg?dRoomDlg(c):'':chat.view==='message'&&d.ask!==null?'<section class="d-dlg d-small" role="dialog" aria-modal="true" aria-label="메시지 회수"><div class="d-in"><p>이 메시지를 회수할까요?</p><p class="q">'+html(chat.msgs[chat.room][d.ask].t)+'</p>'+dGuess('회수할 때 나오는 확인 창은 실제와 다를 수 있습니다.')+'</div>'+dFoot('recall-ok','recall-x')+'</section>':'';
 return b?'<div class="w-dim">'+b+'</div>':'';
}
/* 펼친 메뉴의 바깥을 누르면 닫는다 */
function dShut(w,t){
 if(t.closest('#trailPanel'))return false;const vd=chat.dr;const d=chat.dx,c=chat.cal,o=chat.todo;let was=false;
 const off=(on,keep,fn)=>{if(on&&!t.closest(keep)){fn();was=true}};
 off(d.plus,'.w-plus,[data-w=plus]',()=>d.plus=false);off(d.dots,'.w-dotm,[data-w=dots]',()=>d.dots=false);off(d.fd.nm,'.fd-nm,[data-w=fd-new]',()=>d.fd.nm=false);off(d.fd.more,'.w-menu.fd-more,[data-w=fd-more]',()=>d.fd.more=false);off(d.fd.sort,'.w-menu.fd-sort,[data-w=fd-sort]',()=>d.fd.sort=false);off(c.cm,'.c-cm,[data-w=cal-more]',()=>c.cm=null);off(c.mk,'.c-add,[data-w=ca-plus]',()=>c.mk=null);off(c.set?.pal,'.ca-pal,.ca-col',()=>c.set.pal=false);off(c.set?.pm,'.cs-pop,[data-w=cs-pm]',()=>c.set.pm='');off(c.repm,'.c-repw',()=>c.repm=false);off(o.drop,'.t-pick',()=>o.drop='');off(vd.nm,'.dv-nm,[data-w=dv-new]',()=>vd.nm=false);off(vd.sh,'.dv-sh,[data-w=dv-sh]',()=>vd.sh=false);off(vd.ctx,'.dv-ctx,[data-w=dv-more]',()=>vd.ctx=null);
 return was;
}
function dEsc(){
 const d=chat.dx,c=chat.cal,v=chat.view;
 if(v==='message'){if(d.ask!==null)d.ask=null;else if(d.at!==null)d.at=null;else if(d.plus||d.dots)d.plus=d.dots=false;else if(d.edit!==null){d.edit=null;chat.drafts[chat.room]=''}else return false}
 else if(v==='cal'){if(c.scope)c.scope=null;else if(c.rd)c.rd=null;else if(c.rdlg)c.rdlg=false;else if(c.repm)c.repm=false;else return false}
 else if(v==='todo'&&chat.todo.drop)chat.todo.drop='';
 else if(v==='board'&&chat.board.pop)chat.board.pop=null;
 else return false;
 render();return true;
}
document.addEventListener('change',e=>{if(page!=='works')return;const p=chat.board.pop,r=chat.cal.rd,v=e.target.value;if(e.target.id==='pH'&&p)p.h=v;else if(e.target.id==='pM'&&p)p.m=v;else if(e.target.id==='rdTill'&&r)r.till=v;else if(e.target.id==='rdN'&&r){r.n=Math.max(1,Math.min(30,Math.floor(+v)||1));e.target.value=r.n}else return;onWorks()});
function wDeepClick(w,v){
 const d=chat.dx,c=chat.cal,b=chat.board,x=d.conf,foc=q=>main.querySelector(q)?.focus({preventScroll:true});
 if(w==='conf'){d.from=chat.view;x.at=chat.view==='board'?'게시판':'개인정보';x.sub=false;chat.view='conf';render()}
 else if(w==='conf-x'){chat.view=d.from||'home';render()}
 else if(w==='conf-at'){x.at=v;x.sub=false;render()}
 else if(w==='conf-sub'){x.sub=true;render()}
 else if(w==='conf-back'){x.sub=false;render()}
 else if(w==='conf-main'){x.main=!x.main;render()}
 else if(w==='conf-fold'){x.folds=x.folds.includes(v)?x.folds.filter(g=>g!==v):[...x.folds,v];render()}
 else if(w==='conf-on'){if(!x.main){notify('위쪽 게시판 알림을 먼저 켜세요.');return true}x.on[v]=!x.on[v];render()}
 else if(w==='plus'){d.plus=!d.plus;d.dots=false;render();foc('.w-plus button')}
 else if(w==='dots'){d.dots=!d.dots;d.plus=false;render();foc('.w-dotm button')}
 else if(w==='p-todo'){d.plus=false;dToTodo()}
 else if(w==='to-todo'){if(chat.who!=='교사'){chat.menu=null;render();notify('학생의 할 일 쓰기는 이 실습에서 다루지 않습니다.');return true}nPick('todo')}
 else if(w==='p-survey'){d.plus=false;if(chat.who!=='교사'){notify('학생의 설문 만들기는 이 실습에서 다루지 않습니다.');render();return true}chat.view='survey';chat.survey.v='list';chat.survey.kind=true;render()}
 else if(w==='people'){d.dots=false;d.people=true;d.crew=chat.room;render();foc('.w-crew')}
 else if(w==='people-x'){d.people=false;render()}
 else if(w==='side-tab'){d.tab=+v;d.td=-1;d.saw[v]=true;render()}
 else if(w==='room-ev')dToCal(false);
 else if(w==='invite'){d.dots=false;dToCal(true)}
 else if(w==='at-pick'){const t=$('#wText'),p=t.selectionStart,a=t.value.slice(0,p).replace(/@[^@\n]*$/,'@'+v+' ');chat.drafts[chat.room]=a+t.value.slice(p);if(!d.tags.includes(v))d.tags.push(v);d.at=null;render();wFocusText()}
 else if(w==='msg-edit'){d.edit=chat.menu.i;chat.menu=null;chat.quote=null;chat.drafts[chat.room]=chat.msgs[chat.room][d.edit].t;render();wFocusText()}
 else if(w==='edit-x'){d.edit=null;chat.drafts[chat.room]='';render();wFocusText()}
 else if(w==='recall'){d.ask=chat.menu.i;chat.menu=null;render()}
 else if(w==='recall-x'){d.ask=null;render()}
 else if(w==='recall-ok'){chat.msgs[chat.room][d.ask].gone=true;if(d.edit===d.ask){d.edit=null;chat.drafts[chat.room]=''}if(chat.quote===d.ask)chat.quote=null;d.ask=null;render()}
 else if(w==='cr-open'){c.repm=!c.repm;render();foc('.c-repm button')}
 else if(w==='cr-at'){const r=dReps.find(r=>r.l===v);c.rep=r?{n:1,w:[],end:false,...r}:null;c.repm=false;render()}
 else if(w==='cr-more'){c.repm=false;c.rd={u:'매주',n:1,w:[0],end:false,till:dTills[0],...(c.rep||{})};delete c.rd.l;render()}
 else if(w==='rd-u'){c.rd.u=v;if(v==='매주'&&!c.rd.w.length)c.rd.w=[0];render()}
 else if(w==='rd-w'){const l=c.rd.w,i=+v;c.rd.w=l.includes(i)?l.filter(k=>k!==i):[...l,i].sort((p,q)=>p-q);render()}
 else if(w==='rd-end'){c.rd.end=v==='1';render()}
 else if(w==='rd-x'){c.rd=null;render()}
 else if(w==='rd-ok'){if(c.rd.u==='매주'&&!c.rd.w.length){notify('반복할 요일을 하나 이상 선택하세요.');return true}c.rep=c.rd;c.rd=null;render()}
 else if(w==='rooms'){c.rdlg=true;render()}
 else if(w==='rooms-x'){c.rdlg=false;render()}
 else if(w==='room-pick'){const r=dRooms.find(r=>r.n===v);if(c.rooms.includes(v))c.rooms=c.rooms.filter(n=>n!==v);else if(dHit(r.y,c)){notify(v+'은 이 시간에 이미 예약되어 있습니다.');return true}else c.rooms.push(v);render()}
 else if(w==='free-at'){const i=+v;if([...['me',...c.who].map(dBusy),...c.rooms.map(n=>dRooms.find(r=>r.n===n).y)].some(y=>y.includes(i))){notify('이미 일정이 있는 시간입니다. 하늘색 추천시간을 누르세요.');return true}wCalTime('start',cTimes[i*3]);render()}
 else if(w==='ev-edit'){const e=evOf(c.sel),d0=c.sel;dCalReset(c);Object.assign(c,{mode:'edit',edit:d0,title:e.title,ok:{title:true},start:e.start,end:e.end,priv:e.priv,who:[...e.who],rooms:[...(e.rooms||[])],rep:e.rep||null});render();foc('#cTitle')}
 else if(w==='ev-del'){c.scope={k:'del',v:0,one:!c.ev.rep};render()}
 else if(w==='scope-at'){c.scope.v=+v;render()}
 else if(w==='scope-x'){c.scope=null;render()}
 else if(w==='scope-ok'){if(c.scope.k==='del')dDelete(c);else dApply(c,c.scope.v)}
 else if(w==='pop-when'||w==='pop-no'){wCommit();const k=w==='pop-when'?'when':'no';b.pop=b.pop?.k===k?null:k==='when'?{k,on:!!b.when,h:b.when?.split(' ')[0]||'17시',m:b.when?.split(' ')[1]||'50분'}:{k,no:b.no,must:b.must};render();foc('.w-pop button')}
 else if(w==='pop-on'){b.pop.on=v==='1';render()}
 else if(w==='pop-must'){b.pop.must=v==='1';render()}
 else if(w==='pop-note'){b.pop.no=v==='1';render()}
 else if(w==='pop-x'){b.pop=null;render()}
 else if(w==='pop-ok'){const p=b.pop;if(p.k==='when'&&p.on&&parseInt(p.h)*60+parseInt(p.m)<=14*60+52){notify('지금(오후 2:52)보다 뒤의 시간을 고르세요.');return true}if(p.k==='when')b.when=p.on?p.h+' '+p.m:null;else{b.no=p.no;b.must=p.must}b.pop=null;render()}
 else return false;
 return true;
}
