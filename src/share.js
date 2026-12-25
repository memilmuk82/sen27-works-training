/* ===== 캘린더 공유(매뉴얼 153~154쪽), 메시지방 폴더 탭(155쪽), 콘텐츠 탭(156쪽)
   더보기 메뉴, 캘린더 설정, 권한 목록, 폴더·콘텐츠 탭의 메뉴는 실제 화면을 보고 맞췄다. 보지 못한 곳에는 '추정 화면' 표시를 붙였다. ===== */
/* --- 캘린더 공유 --- */
const csPal=[{id:'m1',n:'교사 B',d:'연구부',m:'teacher12@example.com'},{id:'m2',n:'교사 B',d:'교무부',m:'teacher02@example.com'},{id:'m3',n:'교사 C',d:'교육정보부',m:'teacher03@example.com'},{id:'m4',n:'교사 D',d:'생활안전부',m:'teacher04@example.com'},...wFolk],csOf=id=>csPal.find(p=>p.id===id);
const csPerm={all:['캘린더 및 일정 관리','캘린더 관리 및 일정 생성/수정 가능'],edit:['일정 관리','일정 생성/수정 가능'],view:['일정 상세 정보 조회','공개 일정의 상세정보 조회 가능'],time:['일정의 일시만 조회','모든 일정의 한가함/바쁨 조회 가능']};
const newShare=ready=>({cm:null,set:null,mk:null,made:[],share:{mem:ready==='unshare'?[{id:'m2',perm:'view'},{id:'m3',perm:'edit'}]:[],pub:false},shared:false});
const csColor=['#ff4b4b','#ff5a7c','#ff8f9e','#ffc6d6','#ffe8ef','#d65427','#ff6547','#ff9770','#ffc2ad','#ffe8e4','#d79a3c','#fba626','#fcc12f','#ffe585','#fff5cf'];
const cMenu=()=>chat.cal.cm?'<div class="w-menu c-cm" role="menu" aria-label="캘린더 메뉴"><button type="button" role="menuitem" data-w="etc" data-v="일정 미리 알림">일정 미리 알림<b>ON</b></button><button type="button" role="menuitem" data-w="etc" data-v="가져오기/내보내기">가져오기/내보내기</button><button type="button" role="menuitem" data-w="cs-open" data-v="">캘린더 설정</button><hr><p>'+csColor.map(k=>'<i style="background:'+k+'"></i>').join('')+'</p></div>':'';
/* 메뉴는 누른 점 3개의 오른쪽 아래에 뜬다 */
const cAdd=()=>chat.cal.mk?'<div class="w-menu c-cm c-add" role="menu" aria-label="내 캘린더 추가"><button type="button" role="menuitem" data-w="ca-open" data-v="">캘린더 추가</button><button type="button" role="menuitem" data-w="etc" data-v="외부 캘린더 구독하기">외부 캘린더 구독하기</button></div>':'';
function cmPlace(){const m=main.querySelector('.c-cm'),b=main.querySelector(chat.cal.mk?'[data-w=ca-plus]':'[data-w=cal-more]');if(!m||!b)return;const r=b.getBoundingClientRect();m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.right+2))+'px';m.style.top=Math.max(48,Math.min(innerHeight-m.offsetHeight-8,r.top+r.height/2))+'px'}
const csMark=(n,q)=>{const i=n.toUpperCase().indexOf(q.toUpperCase());return i<0?html(n):html(n.slice(0,i))+'<em>'+html(n.slice(i,i+q.length))+'</em>'+html(n.slice(i+q.length))};
const csLook=()=>{const s=chat.cal.set,k=dNorm(s?.q||'');return k.length<2?null:csPal.filter(p=>!s.mem.some(m=>m.id===p.id)&&dNorm(p.n+p.d+p.m).includes(k))};
const csDrop=()=>{const q=chat.cal.set.q.trim(),l=csLook();return !l?'': '<div class="cs-drop">'+(l.map(p=>wBtn('cs-pick',p.n+' '+p.d,'<b>'+csMark(p.n,q)+'</b><span>'+p.d+'</span><span>연습학교</span><span>'+p.m+'</span>','',p.id)).join('')||'<p>검색 결과가 없습니다.</p>')+'</div>'};
/* 캘린더 추가: 실제 화면(2026-12-25)에는 색, 메모, 일정 미리 알림이 있고 외부 공유와 공개 범위는 없다 */
const caColor=[...csColor,'#0aa04f','#13b55b','#4bc06d','#c3eba9','#e8efbd','#5151e5','#4a7bf0','#72aef9','#b9ddfb','#d9eff0','#8f3fe8','#a355f3','#bb76f0','#e2c6f8','#ecdff9','#6e7f8e','#8895a3','#aab2c2','#dbe0e8','#ebeef3'],caNew=()=>({add:true,name:'',memo:'',col:4,pal:false,svc:true,mail:false,ask:false,mem:[],pub:false,q:'',pm:'',did:false}),caDirty=s=>!!(s.name||s.memo||s.mem.length||s.col!==4||!s.svc||s.mail);
const caTop=s=>{const ck=(k,l)=>'<button type="button" class="d-ck" role="checkbox" aria-checked="'+s[k]+'" data-w="ca-ck" data-v="'+k+'"><i class="c-chk'+(s[k]?' on':'')+'"></i>'+l+'</button>';
 return '<section><h2>캘린더명</h2><div class="ca-nm"><button type="button" class="ca-col" aria-label="캘린더 색" aria-haspopup="true" aria-expanded="'+s.pal+'" data-w="ca-col" data-v=""><i style="background:'+caColor[s.col]+'"></i>'+caret+'</button><div class="cs-find cs-name"><input id="csName" type="text" autocomplete="off" aria-label="캘린더명" placeholder="캘린더명을 입력하세요." value="'+html(s.name)+'"></div>'+(s.pal?'<div class="ca-pal" role="group" aria-label="캘린더 색 고르기">'+caColor.map((k,i)=>'<button type="button" aria-label="색 '+(i+1)+'" aria-pressed="'+(i===s.col)+'" data-w="ca-set" data-v="'+i+'" style="background:'+k+'">'+(i===s.col?wIcon('<path stroke-width="3" d="m5 12.500 5 5L19.500 7"/>'):'')+'</button>').join('')+'</div>':'')+'</div></section><section><h2>메모</h2><div><textarea id="csMemo" aria-label="메모" placeholder="메모를 입력하세요.">'+html(s.memo)+'</textarea></div></section><section><h2>일정 미리 알림</h2><div>'+wBtn('etc','일정 미리 알림','ON','ca-on')+'<small>이 캘린더에 등록된 일정에 대해 미리 알림을 받습니다. 미리 알림을 어떻게 받을지 설정할 수 있습니다.</small><p class="ca-al"><span>일정</span>'+cFake('10분 전',130)+'<span>종일 일정</span>'+cFake('하루 전 정오',130)+ck('svc','서비스 알림')+ck('mail','메일 알림')+'</p></div></section>'};
function cSet(){
 const s=chat.cal.set,ti=s.add?'캘린더 추가':'캘린더 설정',row=(t,h)=>'<section><h2>'+t+'</h2><div>'+h+'</div></section>',lk=t=>wBtn('etc',t,t,'cs-lk');
 return '<section class="c-month cs'+(s.add?' ca':'')+'" aria-label="'+ti+'"><div class="cs-in" tabindex="0" role="group" aria-label="'+ti+' 내용"><h1>'+ti+'</h1>'+(s.add?caTop(s):'')+
 row('공유 멤버','<div class="cs-find"><input id="csQ" type="text" autocomplete="off" aria-label="공유 멤버" placeholder="이름, 부서, 이메일 주소를 입력하세요." value="'+html(s.q)+'"><i></i>'+wi('find')+'<div class="cs-box">'+csDrop()+'</div></div><div class="cs-mem"><p><span><b>교사 A</b> 교무부 연습학교</span><em>'+(s.add?csPerm.all[0]:'캘린더 마스터')+'</em></p>'+s.mem.map(m=>{const p=csOf(m.id),on=s.pm===m.id;return '<p data-m="'+m.id+'"><span><b>'+p.n+'</b> '+p.d+' 연습학교</span><em><button type="button" class="cs-pm" aria-haspopup="menu" aria-expanded="'+on+'" aria-label="'+p.d+' '+p.n+' 권한 '+csPerm[m.perm][0]+'" data-w="cs-pm" data-v="'+m.id+'">'+csPerm[m.perm][0]+caret+'</button>'+(on?'<span class="cs-pop" role="menu" aria-label="권한">'+Object.entries(csPerm).map(([k,[a,b]])=>'<button type="button" role="menuitemradio" aria-checked="'+(m.perm===k)+'" class="'+(m.perm===k?'on':'')+'" data-w="cs-to" data-v="'+k+'">'+a+'<small>'+b+'</small></button>').join('')+'</span>':'')+'</em>'+wBtn('cs-off',p.d+' '+p.n+' 공유 끊기',wi('x'),'plain',m.id)+'</p>'}).join('')+'</div>'+lk('캘린더 공유 가이드 보기'))+
 (s.add?'':row('외부 공유','<p class="cs-pub"><button type="button" class="d-ck" role="checkbox" aria-checked="'+s.pub+'" data-w="cs-pub" data-v=""><i class="c-chk'+(s.pub?' on':'')+'"></i>캘린더 공개</button><button type="button" class="c-fake'+(s.pub?'':' off')+'" style="width:203px" data-w="etc" data-v="외부 공유 권한">일정 상세 정보 조회'+caret+'</button></p><small>캘린더를 공개하면 <em>URL</em> 전달로 일정을 공유할 수 있고 <em>HTML</em>을 이용하여 웹 페이지에 캘린더를 노출할 수 있습니다.</small>'+lk('외부 공유 가이드 보기'))+
 row('일정 공개 범위 '+cQ,'<p><u>사내 구성원(동일 도메인)이 조회 시</u>일정 상세 정보 조회</p><p class="ln"><u>다른 계열사에서 조회 시</u>일정의 일시만 조회</p>')+
 row('사용 설정','<p>\'환경설정 &gt; 캘린더 &gt; 캘린더 목록 관리 &gt; 내 캘린더 목록\'에서 캘린더를 관리할 수 있습니다.</p>'+wBtn('etc','[내 캘린더 목록] 바로가기','[내 캘린더 목록] 바로가기')))+
 '<footer>'+wBtn('cs-save','저장','저장','pri')+wBtn('cs-x','취소','취소')+'</footer></div></section>';
}
/* --- 메시지방 폴더. 자료는 드라이브의 '메시지방 폴더'와 같은 목록에 둔다. hid: 드라이브 목록에 나오지 않는 방 --- */
const fdIds={class:'c1',fest:'rf',staff:'rs'},FD='[연습] 준비물 자료';
const newFold=()=>({at:'',nm:false,more:false,sort:false,by:'수정한 날짜순',mk:null,win:null,sel:[],pin:false});
const fdSeed=ready=>{const d=(id,n,p,at,x)=>({id,n,k:'dir',p,at,kb:'-',...x});return [...(nOn(ready)?[d('rf',NR,'room','26.12.18 10:12',{hid:true})]:[]),d('rs','교직원 (연습학교)','room','26.12.11 09:20',{hid:true}),...(ready==='n-view'?[d('rf1',FD,'rf','26.12.21 11:20'),{id:'rf2',n:F1,k:'pdf',p:'rf1',kb:FI[F1].kb,at:'26.12.21 11:21'}]:[])]};
const fdSorts=['이름순','크기순','수정한 날짜순'];
function dFolder(r){
 const f=chat.dx.fd,root=fdIds[r.id],at=f.at||root,l=chat.dr.items.filter(x=>x.p===at&&!x.bin).sort((a,b)=>(b.k==='dir')-(a.k==='dir')||(f.by==='이름순'?a.n.localeCompare(b.n):f.by==='크기순'?parseFloat(b.kb)-parseFloat(a.kb)||0:b.at.localeCompare(a.at))),all=l.length&&l.every(x=>f.sel.includes(x.id)),room=dvOf(root);
 return '<div class="fd"><div class="fd-hd"><b>'+(f.at?wBtn('fd-at',room.n+'(으)로 돌아가기',html(room.n),'plain','')+'<i class="w-tri"></i>'+html(dvName(at)):html(r.name))+'</b>'+wBtn('fd-re','새로고침',wi('redo'),'plain')+wBtn('fd-sort','정렬',wi('sort')+caret,'plain'+(f.sort?' on':''))+wBtn('fd-more','폴더 더보기',wi('more'),'plain'+(f.more?' on':''))+
 (f.more?'<div class="w-menu fd-more" role="menu" aria-label="폴더 더보기"><button type="button" role="menuitemcheckbox" aria-checked="'+!room.hid+'" data-w="fd-pin" data-v=""><i class="c-chk'+(room.hid?'':' on')+'"></i>드라이브에서 보기 '+cQ+'</button></div>':'')+(f.sort?'<div class="w-menu fd-sort" role="menu" aria-label="정렬">'+fdSorts.map(t=>'<button type="button" role="menuitemradio" aria-checked="'+(f.by===t)+'" class="'+(f.by===t?'on':'')+'" data-w="fd-by" data-v="'+t+'">'+t+'</button>').join('')+dGuess('정렬 목록의 모습은 실제와 다를 수 있습니다.')+'</div>':'')+'</div>'+
 '<div class="fd-bar"><button type="button" class="fd-all" role="checkbox" aria-checked="'+!!all+'" aria-label="모두 선택" data-w="fd-all" data-v=""><i class="dv-c'+(all?' on':'')+'"></i></button>'+(f.sel.length?'<em>'+f.sel.length+'개 선택됨</em>':wBtn('fd-new','새로 만들기','<b>+</b> 새로 만들기','pri'))+
 (f.nm?'<div class="w-menu fd-nm" role="menu" aria-label="새로 만들기">'+['새 폴더 만들기','','파일 올리기','폴더 올리기'].map(t=>t?'<button type="button" role="menuitem" data-w="fd-do" data-v="'+t+'">'+t+'</button>':'<hr>').join('')+'</div>':'')+'</div>'+
 '<div class="fd-ls">'+l.map(x=>'<div class="fd-r'+(f.sel.includes(x.id)?' on':'')+'"><button type="button" class="dv-c'+(f.sel.includes(x.id)?' on':'')+'" role="checkbox" aria-checked="'+f.sel.includes(x.id)+'" aria-label="'+html(x.n)+' 선택" data-w="fd-tick" data-v="'+x.id+'"></button>'+dvIcon(x)+'<button type="button" class="nm" data-w="fd-open" data-v="'+x.id+'">'+html(x.n)+'<small>'+x.at+(x.k==='dir'?'':' · '+x.kb)+'</small></button></div>').join('')+(l.length?dGuess('폴더와 파일이 줄지어 나오는 모습은 실제와 다를 수 있습니다.'):'')+'</div></div>';
}
function shDialog(){
 const f=chat.dx.fd;if(chat.view==='cal'&&chat.cal.set?.ask)return '<div class="w-dim ca-dim"><section class="ca-ask" role="alertdialog" aria-modal="true" aria-label="저장하지 않고 종료"><h2>변경사항을 저장하지 않고 종료하시겠습니까?</h2><footer>'+wBtn('ca-stay','취소','취소')+wBtn('ca-leave','확인','확인','pri')+'</footer></section></div>';if(chat.view!=='message')return '';if(f.win)return fWin2(f);if(!f.mk)return '';
 return '<div class="w-dim"><section class="d-dlg d-small dv-mk" role="dialog" aria-modal="true" aria-label="새 폴더 만들기"><header><b>새 폴더 만들기</b>'+wBtn('fd-mk-x','닫기',wi('x'),'plain')+'</header><div class="d-in"><input id="fdName" maxlength="255" autocomplete="off" aria-label="폴더 이름" value="'+html(f.mk.t)+'"><small><em>'+f.mk.t.length+'</em>/255</small>'+dGuess('메시지방에서 여는 이 창은 드라이브의 창을 따라 만들었습니다.')+'</div>'+dFoot('fd-mk-ok','fd-mk-x')+'</section></div>';
}
/* --- 누르기 --- */
const shEsc=()=>{const c=chat.cal,f=chat.dx.fd;if(chat.view==='cal'){if(c.cm||c.mk)c.cm=c.mk=null;else if(c.set?.ask)c.set.ask=false;else if(c.set?.pal)c.set.pal=false;else if(c.set?.pm)c.set.pm='';else if(c.set?.q)c.set.q='';else return false}else if(chat.view==='message'){const k=['win','mk','nm','more','sort'].find(k=>f[k]);if(!k)return false;f[k]=k==='win'||k==='mk'?null:false}else return false;render();return true};
let shWait=0;
document.addEventListener('input',e=>{if(page!=='works')return;const id=e.target.id,v=e.target.value;
 if(id==='csName'){chat.cal.set.name=v;clearTimeout(shWait);const c=chat;shWait=setTimeout(()=>{if(chat===c&&page==='works')onWorks()},800)}
 else if(id==='csMemo')chat.cal.set.memo=v;
 else if(id==='csQ'){chat.cal.set.q=v;main.querySelector('.cs-box').innerHTML=csDrop();onWorks()}
 else if(id==='fdName'){chat.dx.fd.mk.t=v;const n=main.querySelector('.dv-mk em');if(n)n.textContent=v.length;clearTimeout(shWait);const c=chat;shWait=setTimeout(()=>{if(chat===c&&page==='works')onWorks()},800)}});
document.addEventListener('keydown',e=>{if(page!=='works'||!overlay.hidden||e.key!=='Enter'||e.isComposing||e.keyCode===229||e.target.id!=='fdName')return;e.preventDefault();wShareClick('fd-mk-ok','');onWorks()});
function wShareClick(w,v){
 const c=chat.cal,s=c.set,f=chat.dx.fd,foc=q=>main.querySelector(q)?.focus({preventScroll:true});
 if(w==='ca-plus'){c.mk=c.mk?null:true;c.cm=null;render();foc('.c-add button')}
 else if(w==='ca-open'){Object.assign(c,{mk:null,mode:'set',det:false,res:null,set:caNew()});chat.query='';render();foc('#csName')}
 else if(w==='cal-more'){c.mk=null;c.cm=c.cm?null:true;render();foc('.c-cm button')}
 else if(w==='cs-open'){if(chat.who!=='교사'){c.cm=null;render();notify('학생의 캘린더 설정은 이 실습에서 다루지 않습니다.');return true}Object.assign(c,{cm:null,mode:'set',det:false,res:null,set:{mem:c.share.mem.map(m=>({...m})),pub:c.share.pub,q:'',pm:'',did:false}});chat.query='';render();foc('.cs-in')}
 else if(w==='cs-pick'){s.mem.push({id:v,perm:'view'});s.q='';render();foc('#csQ')}
 else if(w==='cs-pm'){s.pm=s.pm===v?'':v;render();foc('.cs-pop button')}
 else if(w==='cs-to'){s.mem.find(m=>m.id===s.pm).perm=v;s.did=true;s.pm='';render()}
 else if(w==='cs-off'){s.mem=s.mem.filter(m=>m.id!==v);if(s.pm===v)s.pm='';render()}
 else if(w==='cs-pub'){s.pub=!s.pub;render()}
 else if(w==='ca-col'){s.pal=!s.pal;render();foc('.ca-pal [aria-pressed=true]')}
 else if(w==='ca-set'){s.col=+v;s.pal=false;render();foc('.ca-col')}
 else if(w==='ca-ck'){s[v]=!s[v];render();foc('[data-w=ca-ck][data-v='+v+']')}
 else if(w==='ca-stay'){s.ask=false;render();foc('#csName')}
 else if(w==='cs-x'&&s.add&&caDirty(s)){s.ask=true;s.pm='';s.pal=false;render();foc('[data-w=ca-stay]')}
 else if(w==='ca-leave'||w==='cs-x'){c.mode='month';c.set=null;render()}
 else if(w==='cs-save'&&s.add){const n=s.name.trim();if(!n){notify('캘린더명을 입력하세요.');foc('#csName');return true}c.made.push({n,mem:s.mem,col:caColor[s.col]+(s.col%5>2?';color:#5b6169':'')});c.mode='month';c.set=null;render();notify('저장했습니다.')}
 else if(w==='cs-save'){c.share={mem:s.mem,pub:s.pub};c.shared=true;c.mode='month';c.set=null;render();notify('저장했습니다.')}
 else if(f.win&&chat.view==='message'&&/^win-/.test(w)){
  if(w==='win-at')f.win.on=v;else if(w==='win-x')f.win=null;
  else{const n=f.win.on;if(!n){notify('올릴 파일을 먼저 선택하세요.');return true}const p=f.at||fdIds[chat.room],k=dvUniq(n,p);chat.dr.items.push({id:dvId(),n:k,src:n,k:'pdf',p,kb:FI[n].kb,at:dvNow,mine:true});f.win=null;notify(k+' 파일을 올렸습니다.')}
  render()}
 else if(w==='fd-new'){f.nm=!f.nm;render();foc('.fd-nm button')}
 else if(w==='fd-do'){f.nm=false;if(v==='새 폴더 만들기')f.mk={t:''};else if(v==='파일 올리기')f.win={on:''};else notify('연습 화면에는 올릴 폴더가 없습니다. 파일 올리기를 이용하세요.');render();foc('#fdName,.w-dim .f-item')}
 else if(w==='fd-mk-x'){f.mk=null;render()}
 else if(w==='fd-mk-ok'){const n=f.mk.t.trim(),p=f.at||fdIds[chat.room];if(!n){notify('이름을 입력하세요.');foc('#fdName');return true}if(!dvFree(n,p)){notify('같은 이름이 이미 있습니다. 다른 이름을 쓰세요.');foc('#fdName');return true}chat.dr.items.push({id:dvId(),n,k:'dir',p,kb:'-',at:dvNow,mine:true});f.mk=null;render()}
 else if(w==='fd-at'){f.at='';f.sel=[];render()}
 else if(w==='fd-open'){const x=dvOf(v);if(x.k==='dir'){f.at=v;f.sel=[];render()}else notify('이 연습에서는 드라이브에서 파일을 열어 볼 수 있습니다.')}
 else if(w==='fd-tick'){f.sel=f.sel.includes(v)?f.sel.filter(x=>x!==v):[...f.sel,v];render()}
 else if(w==='fd-all'){const l=chat.dr.items.filter(x=>x.p===(f.at||fdIds[chat.room])&&!x.bin);f.sel=f.sel.length?[]:l.map(x=>x.id);render()}
 else if(w==='fd-re'){render();notify('새로고침했습니다.')}
 else if(w==='fd-more'){f.more=!f.more;f.sort=false;render();foc('.w-menu.fd-more button')}
 else if(w==='fd-sort'){f.sort=!f.sort;f.more=false;render();foc('.w-menu.fd-sort button')}
 else if(w==='fd-by'){f.by=v;f.sort=false;render()}
 else if(w==='fd-pin'){const x=dvOf(fdIds[chat.room]);x.hid=!x.hid;render()}
 else return false;
 return true;
}
