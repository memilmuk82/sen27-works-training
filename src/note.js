/* ===== 노트와 메시지 보내기 (매뉴얼 137~148쪽)
   노트 목록, 글쓰기, 방 안 검색, 메시지 선택, 보내기 창, 카드는 실제 화면을 보고 맞췄다. 보지 못한 창에는 '추정 화면' 표시를 붙였다. ===== */
const NR='[연습] 축제 준비물 기록',NM='[연습] 축제 준비물로 안내판 2개와 색지 10장을 준비하기로 했습니다. 다음 회의에서 수량을 확인합니다. (가상 자료)',NM2='[연습] 수량 확인 결과: 안내판 2개, 색지 12장으로 바꿉니다. (가상 자료)',NT1='[연습] 축제 준비물 대화 기록',NT2='[연습] 축제 준비물 점검표';
const nOn=r=>typeof r==='string'&&r.startsWith('n-');
const nMsgs=ready=>!nOn(ready)?[]:ready==='n-cont'?[{by:'교사 B',f:F0,t:F0,at:'오전 9:12',till:'2029. 12. 20. 오전 9:12'},{by:'교사 B',t:'[연습] 초안입니다. 빠진 준비물이 있는지 봐 주세요.',at:'오전 9:13'},{me:true,past:true,rd:2,t:'[연습] 안내판 수량을 넣어 주세요.',at:'오전 9:30'},{by:'교사 C',f:F1,t:F1,at:'오전 9:45',till:'2029. 12. 20. 오전 9:45'},{by:'교사 C',t:'[연습] 수량을 넣은 최종본입니다. 금요일까지 의견을 주세요.',at:'오전 9:46'},{by:'교사 B',t:'[연습] 색지는 제가 준비하겠습니다.',at:'오전 9:55'},{me:true,past:true,rd:2,t:'[연습] 안내판은 제가 맡겠습니다.',at:'오전 9:58'},{by:'교사 C',t:'[연습] 테이프와 끈도 필요합니다.',at:'오전 10:04'},{by:'교사 B',t:'[연습] 테이프는 교무실에 있습니다.',at:'오전 10:06'},{by:'교사 C',t:'[연습] 확인했습니다. 고맙습니다.',at:'오전 10:10'}]:[{by:'교사 B',t:'[연습] 준비물은 무엇으로 정했나요?',at:'오전 10:05'},{me:true,past:true,rd:2,t:NM,at:'오전 10:08'},...(ready==='n-reply'?[{me:true,past:true,rd:2,t:NM2,at:'오전 11:20'}]:[]),{by:'교사 C',t:'[연습] 확인했습니다. 고맙습니다.',at:ready==='n-reply'?'오전 11:22':'오전 10:10'}];
const nPosts=ready=>{const p=(id,title,body,by,at)=>({id,room:'fest',title,body,by,at,read:2,like:0,cm:[]});return ready==='n-find'||ready==='n-reply'?[p(2,NT2,'안내판 2개, 색지 10장. 다음 회의에서 수량 확인. (가상 실습 자료)','교사 B','12. 20. 20:16'),p(1,NT1,NM,'교사 A','12. 20. 20:13')]:[]};
const newNote=ready=>({on:nOn(ready),posts:nPosts(ready),w:null,ask:null,win:null,post:0,com:'',pick:null,to:null,find:null,pj:null,works:[],work:-1,did:{read:{}}});
const nRoom=()=>chat.nt.on?[{id:'fest',name:NR,count:3,time:'오전 10:10',last:(m=>m.gone?'메시지가 회수되었습니다.':m.t)(chat.msgs.fest.at(-1))}]:[];
const nOut='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#676e77" aria-hidden="true"><path d="M6 2H2v10h10V8M8.500 1.500h4v4M12.500 1.500 6.500 7.500"/></svg>',nCm='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" aria-hidden="true"><path d="M12 4c5 0 9 3.200 9 7.500S17 19 12 19c-1 0-2-.100-3-.400L4.500 20.500l1-3.500A7 7 0 0 1 3 11.500C3 7.200 7 4 12 4z"/><path stroke-width="2.400" stroke-linecap="round" d="M8 11.500h.010M12 11.500h.010M16 11.500h.010"/></svg>',nHt='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" aria-hidden="true"><path d="M12 20C5 15.500 3 12.500 3 9a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11z"/></svg>';
const nOf=id=>chat.nt.posts.find(p=>p.id===+id),nMeta=p=>'<small>'+p.by+' · '+p.at+' · 읽음 '+p.read+' · '+nHt+' '+p.like+' · '+nCm+' '+p.cm.length+'</small>';
/* --- 오른쪽 노트 탭 --- */
const nList=r=>{const l=chat.nt.posts.filter(p=>p.room===r.id);return '<div class="n-hd"><b>전체'+caret+'</b>'+wi('redo')+wi('sort')+caret+(chat.who==='교사'?wBtn('n-new','글쓰기','글쓰기','pri'):'')+'</div><div class="n-ls">'+l.map(p=>'<button type="button" class="n-it" data-w="n-post" data-v="'+p.id+'"><b>'+html(p.title)+' '+nOut+'</b>'+nMeta(p)+'</button>').join('')+'<button type="button" class="n-it" data-w="etc" data-v="노트 활용 가이드"><b>노트 활용 가이드 '+nOut+'</b><small>NOTE</small></button></div>'};
/* --- 방 안 검색 --- */
function nFindBox(r){
 const f=chat.nt.find,q=f.q,re=q&&wHitRe(q),has=t=>re.test(t),ps=chat.nt.posts.filter(p=>p.room===r.id);
 const ms=q?wSaid(r).filter(m=>has(m.t)):[],by=[p=>has(p.title)||has(p.body),p=>has(p.by),p=>!!p.f&&has(p.f),p=>p.cm.some(c=>has(c.t))],ns=q?ps.filter(p=>by.some(t=>t(p))):[],l=q?ps.filter(by[f.chip]):[];
 return '<div class="n-find"><div class="f-find"><input id="nFind" data-n="find" type="text" autocomplete="off" aria-label="메시지방 내부 검색" placeholder="메시지방 내부 검색" value="'+html(f.t)+'"><i></i>'+wBtn('n-search','검색',wi('find'),'plain f-go')+'</div>'+wBtn('n-find-x','검색 닫기',wi('x'),'plain')+'</div>'+
 (q?'<div class="w-tabs w-stabs n-ft">'+[['메시지',ms.length],['노트',ns.length],['폴더',0]].map(([n,c],i)=>'<button type="button" class="'+(f.tab===i?'on':'')+'" aria-pressed="'+(f.tab===i)+'" data-w="n-ftab" data-v="'+i+'">'+n+' '+c+'</button>').join('')+'</div>'+
 (f.tab===1?'<div class="n-chips">'+['게시글','작성자','파일','댓글'].map((n,i)=>'<button type="button" class="'+(f.chip===i?'on':'')+'" aria-pressed="'+(f.chip===i)+'" data-w="n-chip" data-v="'+i+'">'+n+'</button>').join('')+'<span>'+wi('sort')+caret+'</span></div>':'')+
 '<div class="n-ls">'+(f.tab===0?ms.map(m=>'<div class="n-it"><b>'+html(m.by)+'</b><p>'+wMark(m.t,q)+'</p><small>'+m.at+'</small></div>').join(''):f.tab===1?l.map(p=>'<button type="button" class="n-it" data-w="n-post" data-v="'+p.id+'"><b>'+wMark(p.title,q)+' '+nOut+'</b><span class="t">'+wMark(f.chip===3?p.cm.find(c=>has(c.t)).t:p.body,q)+'</span><small>'+wMark(p.by,q)+' · '+p.at+' · '+nCm+' '+p.cm.length+'</small></button>').join(''):'')+((f.tab===0?ms:f.tab===1?l:[]).length?'':'<p class="w-none">검색 결과가 없습니다.</p>')+'</div>':'');
}
/* --- 대화에 남는 카드와 메시지 고르기 --- */
const nCard=(m,i)=>'<div class="w-bub n-card" data-v="'+i+'"'+(chat.nt.pick?' inert':'')+'><b class="k">'+m.card+'</b>'+(m.card==='업무 생성'?'<b class="t">'+html(m.title)+'</b><p>담당자 <span>'+m.who+'</span></p><hr><p><i>by</i> 교사 A</p>'+wBtn('n-work','업무 자세히 보기','업무 자세히 보기','',''+m.ref):'<small>'+html(m.title)+'</small><hr><span>'+html(m.t)+'</span>'+wBtn('n-card','노트 바로가기','노트 바로가기','',''+m.ref))+'</div>';
const nTick=i=>{const p=chat.nt.pick;return p?'<button type="button" class="n-ck" role="checkbox" aria-checked="'+p.on.includes(i)+'" aria-label="메시지 선택" data-w="n-tick" data-v="'+i+'"><i class="f-chk"></i></button>':''},nCls=i=>{const p=chat.nt.pick;return !p?'':p.on.includes(i)?' n-sel on':' n-sel'};
const nKind={note:'노트로 보내기',todo:'할 일로 보내기',proj:'프로젝트로 보내기'};
const nBar=()=>{const p=chat.nt.pick;return '<div class="n-bar">'+wBtn('n-go',nKind[p.k],nKind[p.k]+' ('+p.on.length+')','pri'+(p.on.length?'':' off'))+wBtn('n-pick-x','취소','취소')+'</div>'};
const nPicked=()=>{const r=roomOf(chat.room);return chat.nt.pick.on.map(i=>chat.msgs[chat.room][i]).map(m=>({room:r.name,by:wBy(m,r),t:m.t}))};
const nLinks=l=>'<div class="n-lnk">'+l.map(x=>'<div><b>[메시지] '+html(x.room)+'</b><span>'+html(x.by+': '+x.t)+'</span></div>').join('')+'</div>';
/* --- 방 할 일 탭의 상세 --- */
const nTodo=it=>'<div class="w-rcal n-td">'+wBtn('n-td-x','뒤로가기','‹ 뒤로가기','plain')+'<h2>'+html(it.title)+'</h2><p>'+html(it.body)+'</p>'+(it.link?nLinks(it.link):'')+'<dl><dt>기한</dt><dd>'+tDue[it.due][1]+'</dd><dt>요청자</dt><dd><u>'+(it.from||'교사 A')+'</u></dd><dt>담당자</dt><dd>'+it.who.map(id=>'<u>'+wFolkOf(id).n+'</u>').join(' ')+'</dd></dl></div>';
/* --- 글쓰기, 게시글, 업무 상세 --- */
const nTb=l=>'<div>'+l.map(x=>x?'<button type="button" data-w="etc" data-v="'+x[0]+'" aria-label="'+x[0]+'"'+(x[2]?' style="'+x[2]+'"':'')+'>'+(x[1]||x[0])+'</button>':'<i></i>').join('')+'</div>';
const nWrite=w=>'<div class="n-top">'+wBtn('n-save','등록','등록','pri')+wBtn('n-keep','임시 저장','임시 저장')+wBtn('n-quit','취소','취소')+'<button type="button" class="d-ck" role="checkbox" aria-checked="'+w.notice+'" data-w="n-set" data-v="notice"><i class="c-chk'+(w.notice?' on':'')+'"></i>노트 공지 등록</button><button type="button" class="d-ck n-ed" role="checkbox" aria-checked="'+w.edit+'" data-w="n-set" data-v="edit"><i class="c-chk'+(w.edit?' on':'')+'"></i>편집 허용</button>'+cQ+'</div><div class="n-in"><div class="n-ti"><b>제목</b><input id="nTitle" data-n="title" maxlength="200" autocomplete="off" aria-label="제목" value="'+html(w.title)+'"></div><div class="n-tb">'+nTb([['글꼴','맑은 고딕 '+caret],['글자 크기','14px '+caret],0,['굵게','B','font-weight:700'],['기울임','I','font-style:italic'],['밑줄','U','text-decoration:underline'],['취소선','S','text-decoration:line-through'],0,['정렬','≡'],['목록','☰'],['링크','∞']])+'<div>'+wBtn('n-file','파일 첨부',wi('clip')+'파일 첨부')+['표','이미지','이미지 편집','스티커','동영상','번역','설문','템플릿','에디터'].map(x=>wBtn('etc',x,x)).join('')+'</div></div>'+(w.f?'<p class="n-f">'+fPdf(16,16)+w.f+' <small>'+FI[w.f].kb+'</small>'+wBtn('n-unf','첨부 파일 빼기',wi('x'),'plain')+'</p>':'')+'<textarea id="nBody" data-n="body" aria-label="본문">'+html(w.body)+'</textarea></div>';
const nView=p=>'<div class="n-in n-rd"><h1>'+html(p.title)+'</h1><p class="by"><i class="w-av">교</i><span>'+p.by+'<small>'+p.at+' · 읽음 '+p.read+'</small></span></p>'+(p.f?'<p class="n-f">'+fPdf(16,16)+p.f+' <small>'+FI[p.f].kb+'</small></p>':'')+'<div class="tx">'+html(p.body)+'</div><p class="ct">'+wBtn('n-like','좋아요',nHt+' '+p.like,'plain'+(p.mine_like?' on':''))+'<span>'+nCm+' '+p.cm.length+'</span></p><div class="cs">'+p.cm.map(c=>'<div><i class="w-av">교</i><span><b>'+c.by+'</b> <small>'+c.at+'</small><br>'+html(c.t)+'</span></div>').join('')+'</div><textarea id="nCom" data-n="com" rows="2" maxlength="1000" aria-label="댓글" placeholder="댓글을 남겨주세요.">'+html(chat.nt.com)+'</textarea>'+dGuess('게시글과 댓글 입력란의 배치는 실제와 다를 수 있습니다.')+'</div>';
const nWork=k=>'<div class="n-top"><span class="n-mn">'+wi('menu')+'</span>'+wBtn('n-done','완료로 표시',(k.done?'✓ 완료됨':'○ 완료로 표시'),k.done?'ok':'')+'<small>내 업무</small></div><div class="n-in n-wk"><h1>'+html(k.title)+'</h1><p>'+wi('people')+'<i class="w-av">교</i>교사 A <em>담당자</em></p><p>'+wi('clip')+'<span class="g">파일 추가</span></p><p class="rs">'+wi('pic')+'<span>'+k.link.map(x=>'<b class="n-res">'+nCm+' [메시지] '+html(x.room+' | '+x.by+': '+x.t)+'</b>').join('')+'<span class="g">+ 관련 리소스 추가</span></span></p></div>';
function renderNote(){const n=chat.nt,k=n.works[n.work];return '<header class="d-bar">'+wLogo+'<b>'+(k?'프로젝트':'노트')+'</b>'+(n.w?'':wBtn('n-shut','닫고 메시지방으로','닫기'))+'</header><section class="n-page" aria-label="'+(n.w?'노트 글쓰기':k?'업무 상세':'노트 게시글')+'">'+(n.w?nWrite(n.w):k?nWork(k):nView(nOf(n.post)))+'</section>'}
/* --- 창 --- */
function nDialog(){
 const n=chat.nt;let b='';
 if(n.win)return fWin2(n);
 if(n.ask)b='<section class="d-dlg d-small" role="dialog" aria-modal="true" aria-label="게시글 등록"><header><b>게시글 등록</b>'+wBtn('n-ask-x','닫기',wi('x'),'plain')+'</header><div class="d-in"><p>게시글을 등록하시겠습니까?</p><button type="button" class="d-ck" role="checkbox" aria-checked="'+n.ask.on+'" data-w="n-alarm" data-v=""><i class="c-chk'+(n.ask.on?' on':'')+'"></i>메시지방에 알림 보내기</button>'+dGuess('알림을 고르는 창의 모습은 실제와 다를 수 있습니다.')+'</div>'+dFoot('n-ok','n-ask-x')+'</section>';
 else if(n.to){const q=wNorm(n.to.q),row=(v,h)=>'<button type="button" class="n-opt'+(n.to.v===v?' on':'')+'" role="radio" aria-checked="'+(n.to.v===v)+'" data-w="n-to" data-v="'+v+'"><i></i><span>'+h+'</span></button>';b='<section class="d-dlg n-to" role="dialog" aria-modal="true" aria-label="노트로 보내기"><header><b>노트로 보내기</b>'+wBtn('n-to-x','닫기',wi('x'),'plain')+'</header><p>메시지를 노트 새 게시글 또는 게시글의 댓글로 저장할 수 있습니다.</p><div class="f-find"><input id="nTo" data-n="to" type="text" autocomplete="off" aria-label="노트 게시글 검색" placeholder="노트 게시글 검색" value="'+html(n.to.t)+'"><i></i>'+wBtn('n-to-find','검색',wi('find'),'plain f-go')+'</div><div class="ls" role="radiogroup" aria-label="보낼 곳">'+row('new','<b>새 게시글로 보내기</b>')+n.posts.filter(p=>p.room===chat.room&&wNorm(p.title).includes(q)).map(p=>row(''+p.id,html(p.title)+' '+nOut+nMeta(p))).join('')+'</div>'+dFoot('n-to-ok','n-to-x')+'</section>'}
 else if(n.pj)b='<section class="d-dlg" role="dialog" aria-modal="true" aria-label="업무 만들기"><header><b>업무 만들기</b>'+wBtn('n-pj-x','닫기',wi('x'),'plain')+'</header><div class="d-in n-pj"><div class="d-f"><b>업무 제목</b><div><input id="nPj" data-n="pj" maxlength="100" autocomplete="off" aria-label="업무 제목" placeholder="업무 제목을 입력해주세요." value="'+html(n.pj.title)+'"></div></div><div class="d-f"><b>담당자</b><div>'+(n.pj.me?'<u>교사 A'+wBtn('n-me','담당자 빼기',wi('x'),'plain','0')+'</u>':wBtn('n-me','본인에게 할당','본인에게 할당','bt','1'))+'</div></div><div class="d-f"><b>프로젝트</b><div>'+wBtn('etc','프로젝트 선택','선택 안 함 (개인 업무) '+caret,'bt')+'</div></div><div class="d-f"><b>메시지</b><div>'+nLinks(n.pj.link)+'</div></div>'+dGuess('업무를 만드는 창의 모습은 실제와 다를 수 있습니다. 항목은 매뉴얼과 공식 도움말을 따랐습니다.')+'</div><footer>'+wBtn('n-pj-x','취소','취소')+wBtn('n-pj-ok','생성','생성','pri')+'</footer></section>';
 return b?'<div class="w-dim">'+b+'</div>':'';
}
const nEsc=()=>{const n=chat.nt;for(const k of ['win','ask','to','pj'])if(n[k]){n[k]=null;render();return true}if(chat.view!=='message')return false;if(chat.menu)return false;if(n.pick)n.pick=null;else if(n.find)n.find=null;else return false;render();return true};
const nPick=k=>{const i=chat.menu?.i;chat.menu=null;chat.quote=null;chat.dx.edit=null;chat.nt.pick={k,on:i===undefined?[]:[i]};render();$('.n-bar button')?.focus({preventScroll:true})};
const nBack=()=>{const n=chat.nt;n.w=null;n.post=0;n.work=-1;n.com='';chat.view='message';chat.results=null};
const nOpen=id=>{const n=chat.nt;n.w=null;n.work=-1;n.post=+id;n.did.read[id]=true;chat.view='note'};
let nWait=0;
document.addEventListener('input',e=>{const k=e.target.dataset?.n,n=chat?.nt;if(!k||!n||page!=='works')return;const v=e.target.value;if(k==='find')n.find.t=v;else if(k==='to')n.to.t=v;else if(k==='pj')n.pj.title=v;else if(k==='com')n.com=v;else n.w[k]=v;clearTimeout(nWait);const c=chat;nWait=setTimeout(()=>{if(chat===c&&page==='works')onWorks()},800)});
document.addEventListener('keydown',e=>{
 if(page!=='works'||!overlay.hidden||e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return;
 const w={nFind:'n-search',nTo:'n-to-find',nCom:'n-com'}[e.target.id];if(w){e.preventDefault();wNoteClick(w,'');onWorks()}
});
function wNoteClick(w,v){
 const n=chat.nt,msgs=chat.msgs[chat.room],foc=q=>main.querySelector(q)?.focus({preventScroll:true});
 if(w==='n-new'){n.w={title:'',body:'',notice:false,edit:true,f:'',src:false};chat.view='note';render();foc('#nTitle')}
 else if(w==='n-set'){n.w[v]=!n.w[v];render()}
 else if(w==='n-keep')notify('임시 저장했습니다. 연습 화면에서는 새로고침하면 사라집니다.');
 else if(w==='n-quit'||w==='n-shut'){nBack();render()}
 else if(w==='n-file'){n.win={on:''};render()}
 else if(w==='n-unf'){n.w.f='';render()}
 else if(w==='win-at'){n.win.on=v;render()}
 else if(w==='win-x'){n.win=null;render()}
 else if(w==='win-ok'){if(!n.win.on){notify('첨부할 파일을 선택하세요.');return}n.w.f=n.win.on;n.win=null;render()}
 else if(w==='n-save'){if(n.w.title.trim().length<2){notify('제목을 두 글자 이상 입력하세요.');foc('#nTitle');return}if(n.w.body.trim().length<2){notify('본문을 입력하세요.');foc('#nBody');return}n.ask={on:true};render()}
 else if(w==='n-alarm'){n.ask.on=!n.ask.on;render()}
 else if(w==='n-ask-x'){n.ask=null;render()}
 else if(w==='n-ok'){const x=n.w,p={id:Math.max(10,...n.posts.map(p=>p.id))+1,room:chat.room,title:x.title.trim(),body:x.body.trim(),by:'교사 A',at:'방금',read:0,like:0,cm:[],f:x.f,edit:x.edit,mine:true,src:x.src};n.posts.unshift(p);if(n.ask.on)msgs.push({me:true,at:'오후 2:52',card:'노트 게시글',title:p.title,t:p.body,ref:p.id});n.ask=null;nBack();chat.dx.tab=0;n.find=null;chat.dx.people=false;render();notify('게시글을 등록했습니다.')}
 else if(w==='n-post'){nOpen(v);render()}
 else if(w==='n-card'){n.did.card=+v;nOpen(v);render()}
 else if(w==='n-like'){const p=nOf(n.post);p.mine_like=!p.mine_like;p.like+=p.mine_like?1:-1;render()}
 else if(w==='n-com'){const t=n.com.trim();if(t.length<2){notify('댓글을 두 글자 이상 입력한 뒤 Enter를 누르세요.');return}const p=nOf(n.post);p.cm.push({by:'교사 A',t,at:'방금',me:true,src:!!n.did.src});n.did.src=false;n.com='';msgs.push({me:true,at:'오후 2:52',card:'노트 댓글',title:p.title,t,ref:p.id});render();foc('#nCom');$('#nCom').scrollIntoView({block:'nearest'})}
 else if(w==='n-find'){n.find=n.find?null:{t:'',q:'',tab:0,chip:0};chat.dx.people=false;render();foc('#nFind')}
 else if(w==='n-find-x'){n.find=null;render()}
 else if(w==='n-search'){const q=n.find.t.trim();if(!q){notify('찾을 말을 입력하세요.');return}n.find.q=q;render()}
 else if(w==='n-ftab'){n.find.tab=+v;render()}
 else if(w==='n-chip'){n.find.chip=+v;render()}
 else if(w==='n-send')nPick('note');
 else if(w==='n-proj')nPick('proj');
 else if(w==='n-tick'){const l=n.pick.on,i=+v;n.pick.on=l.includes(i)?l.filter(x=>x!==i):[...l,i].sort((a,b)=>a-b);render()}
 else if(w==='n-pick-x'){n.pick=null;render()}
 else if(w==='n-go'){if(!n.pick.on.length){notify('보낼 메시지를 하나 이상 선택하세요.');return}const k=n.pick.k;if(k==='note')n.to={t:'',q:'',v:''};else if(k==='proj')n.pj={title:'',me:false,link:nPicked()};else{const l=nPicked();n.pick=null;dToTodo('',l);return}render();foc(k==='proj'?'#nPj':'.n-opt')}
 else if(w==='n-to'){n.to.v=v;render()}
 else if(w==='n-to-find'){n.to.q=n.to.t.trim();render()}
 else if(w==='n-to-x'){n.to=null;render()}
 else if(w==='n-to-ok'){if(!n.to.v){notify('새 게시글 또는 기존 게시글을 선택하세요.');return}const t=nPicked().map(x=>x.t).join('\n'),to=n.to.v;n.to=n.pick=null;if(to==='new'){n.w={title:'',body:t,notice:false,edit:true,f:'',src:true};chat.view='note';render();foc('#nTitle')}else{nOpen(to);n.com=t;n.did.src=true;render();foc('#nCom');$('#nCom').scrollIntoView({block:'nearest'})}}
 else if(w==='n-me'){n.pj.me=v==='1';render()}
 else if(w==='n-pj-x'){n.pj=null;render()}
 else if(w==='n-pj-ok'){const p=n.pj;if(p.title.trim().length<2){notify('업무 제목을 두 글자 이상 입력하세요.');foc('#nPj');return}if(!p.me){notify('담당자나 프로젝트를 정하세요.');return}n.works.push({title:p.title.trim(),link:p.link,done:false});msgs.push({me:true,at:'오후 2:52',card:'업무 생성',title:p.title.trim(),t:p.title.trim(),who:'교사 A',ref:n.works.length-1});n.pj=n.pick=null;render();notify('업무를 만들었습니다.')}
 else if(w==='n-work'){n.w=null;n.post=0;n.work=+v;n.did.work=true;chat.view='note';render()}
 else if(w==='n-done'){const k=n.works[n.work];k.done=!k.done;render()}
 else if(w==='n-td'){chat.dx.td=+v;n.did.td=true;render()}
 else if(w==='n-td-x'){chat.dx.td=-1;render()}
}
