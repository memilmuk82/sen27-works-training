/* ===== 할 일 화면 ===== */
const TODO={title:'[연습] 케이블 수량 확인',body:'발표회 여분 케이블의 수량을 확인하고 요청자에게 알려주세요.'};
const tDue={없음:['없음','없음',''],오늘:['오늘','2026. 12. 21. 월요일','2026. 12. 21. (월)'],내일:['내일','2026. 12. 22. 화요일','2026. 12. 22. (화)'],'다음 주':['다음 주','2026. 12. 28. 월요일','2026. 12. 28. (월)']};
const TODO2={title:'[연습] 의자 배치 확인',body:'발표회장 의자 배치를 확인하고 요청자에게 알려주세요.'};
const newTodo=(who,ready)=>({at:0,dlg:false,title:'',body:'',q:'',ok:{},due:'없음',who:['me'],sel:-1,seen:false,wrong:'',items:who==='학생'?[{...TODO,due:'내일',who:['s1'],done:false}]:ready?[{...TODO,due:'내일',who:['s1'],done:true,by:'s1'},{...TODO2,due:'내일',who:['s3'],done:false}]:[]});
const tI={all:'<path d="M20.500 11a8.500 8.500 0 1 1-4-6.200"/><path d="m8 11 4 4 8.500-9"/>',mine:'<path d="M13 19.500H3c.3-3.500 2-4.600 4.300-5.500v-1.700C6.500 11.400 6 10 6 8c0-2.500 1.300-4 3.500-4S13 5.500 13 8c0 2-.5 3.400-1.300 4.300V14M21.500 17h-7M17 14.500 14.500 17l2.500 2.500"/>',ask:'<path d="M12 19.500H3c.3-3.500 2-4.600 4.300-5.500v-1.700C6.500 11.400 6 10 6 8c0-2.500 1.300-4 3.500-4S13 5.500 13 8c0 2-.5 3.400-1.300 4.300V14M14 17h7M18.500 14.500 21 17l-2.500 2.500"/>',open:'<path d="M12 5H4.500v14.500H19V12M14 3.500h6.500V10M20 4l-9 9"/>',cal:cI.cal},ti=k=>wIcon(tI[k]);
const wTip=t=>'<button type="button" class="w-tip" data-w="etc" data-v="TIP"><b>TIP</b>'+t+'<i class="w-tri"></i></button>';
const tNames=it=>it.who.map(id=>wFolkOf(id).n).join(', ')||'없음';
function tDetail(it){
 const row=(l,v)=>'<div class="t-row"><span>'+l+'</span><div>'+v+'</div></div>',me=chat.who==='학생'?'s1':'me';
 return '<aside class="t-det" aria-label="할 일 상세"><header><span class="'+(it.done?'ok':'')+'">'+(it.done?wIcon('<path stroke-width="2.600" d="m4 12.500 5.500 5.500L20.500 6"/>')+'완료된 할 일':'미완료된 할 일')+'</span>'+wBtn('etc','새 창으로 열기',ti('open'),'plain')+wBtn('etc','수정',ci('pen'),'plain')+wBtn('etc','더보기',wi('more'),'plain')+'</header><h2>'+html(it.title)+'</h2><p>'+html(it.body)+'</p><hr>'+row('기한',tDue[it.due][1])+row('요청자','<u class="'+(me==='me'?'me':'')+'">교사 A</u>')+row('담당자',it.who.map(id=>'<u class="'+(id===me?'me':'')+'">'+wFolkOf(id).n+'</u>').join(''))+
  wBtn('todo-done',it.done?'미완료로 변경':'완료하기',it.done?'미완료로 변경':'완료하기',it.done?'t-wide':'t-wide pri')+'<div class="t-log"><b>작업 내역 <em>'+(it.done?2:1)+'</em></b>'+(it.done?'<div><small>2026. 12. 21. 오후 02:52</small>'+wFolkOf(it.by).n+'님이 할 일을 완료했습니다.</div>':'')+'<div><small>2026. 12. 21. 오후 02:40</small>교사 A님이 '+tNames(it)+'님을 담당자로 할 일을 <b>생성</b>했습니다.</div></div></aside>';
}
function tDialog(){
 const t=chat.todo,row=(l,v,q)=>'<div class="t-f"><b>'+l+(q?cQ:'')+'</b><div>'+v+'</div></div>',chip=(id,l)=>'<u class="'+(id==='me'?'me':'')+'">'+l+wBtn(id==='ask'?'etc':'unpick',l+' 빼기',wi('x'),'plain',id==='ask'?'요청자':id)+'</u>';
 return '<div class="w-dim"><section class="t-dlg" role="dialog" aria-modal="true" aria-label="할 일 쓰기"><header><b>할 일 쓰기</b>'+wBtn('todo-x','닫기',wi('x'),'plain')+'</header><div class="t-body">'+row('제목','<input data-f="title" id="tTitle" maxlength="100" autocomplete="off" aria-label="제목" placeholder="제목을 입력해주세요." value="'+html(t.title)+'">')+row('내용','<textarea data-f="body" id="tBody" maxlength="1000" aria-label="내용" placeholder="내용을 입력해주세요.">'+html(t.body)+'</textarea>')+
  row('기한','<p class="t-due">'+Object.keys(tDue).map(k=>wBtn('due',k,k,t.due===k?'on':'',k)).join('')+'</p><span class="c-box'+(t.due==='없음'?' hint':'')+'">'+(tDue[t.due][2]||'날짜 선택')+'</span>')+row('메시지방',cFake('선택 안 함',240),1)+row('요청자','<u class="me">교사 A'+wBtn('etc','요청자 빼기',wi('x'),'plain','요청자')+'</u>',1)+
  row('담당자','<div class="c-who"><input data-f="q" id="tWho" autocomplete="off" aria-label="담당자" placeholder="이름, 부서, 이메일 검색" value="'+html(t.q)+'"><div class="w-dropbox">'+wDrop(t)+'</div></div>'+wBtn('etc','주소록','주소록')+'<div class="t-chips">'+t.who.map(id=>chip(id,wFolkOf(id).n)).join('')+'</div>',1)+
  row('파일첨부<i class="w-tri"></i>',wBtn('etc','내 PC','내 PC')+wBtn('etc','드라이브','드라이브')+'<small>첨부파일 <em>0</em>개 0KB</small>')+'</div><footer>'+wBtn('todo-x','취소','취소')+wBtn('todo-save','저장','저장','pri'+(t.title.trim()?'':' off'))+'</footer></section></div>';
}
function renderTodo(){
 const t=chat.todo,me=chat.who==='학생'?'s1':'me',shown=t.items.map((it,i)=>[it,i]).filter(([it])=>t.at===0||(t.at===1?it.who.includes(me):me==='me')),open=shown.filter(([it])=>!it.done).length,it=shown.some(([,i])=>i===t.sel)?t.items[t.sel]:null;
 const news=t.items.filter(x=>!x.done&&!x.read).length;
 const nav=[['all','전체 할 일'],['mine','담당 할 일'],['ask','요청 할 일']].map(([k,l],i)=>'<button type="button" class="w-nav '+(t.at===i?'on':'')+'" data-w="todo-at" data-v="'+i+'">'+ti(k)+l+(chat.who==='학생'&&i<2&&news?' <u>'+news+'</u>':'')+'</button>').join('');
 return '<div class="w-body"'+(t.dlg?' inert':'')+'><aside class="w-side t-side">'+wBtn('todo-new','할 일 쓰기','할 일 쓰기','w-new')+'<p class="w-cap">내 할 일</p><div class="w-navs">'+nav+'</div><p class="w-cap">메시지방 할 일</p><p class="w-info">메시지방의 할 일에서 &#39;할 일에서 보기&#39; 설정을 켜면 이 목록에서도 볼 수 있습니다.</p>'+wTip('할 일 활용팁 보기')+'<p class="w-copy">© NAVER CLOUD Corp.</p><p class="w-tz">Timezone: Asia/Seoul</p></aside><section class="t-main" aria-label="할 일 목록"><div class="t-bar'+(it?'':' none')+'"><span class="b"><i class="c-chk"></i>'+caret+'</span><span class="b">카테고리 추가</span><span class="b">카테고리 이동'+caret+'</span><span class="b">기한 변경'+caret+'</span><span class="b">삭제</span><b>미완료 <em>'+open+'</em></b><span class="n">/ 전체 '+shown.length+'</span>'+(it?'<em class="r">1개의 할 일 선택됨</em>':chat.who==='학생'?'<span class="r s">카테고리순'+caret+'</span>':'')+'</div><div class="t-split"><div class="t-list"><div class="t-quick"><span>새로운 할 일을 생성해보세요.'+ti('cal')+'</span>'+wBtn('etc','빠른 저장','저장','pri')+'</div><div class="t-cat"><i class="w-tri open"></i>미분류 할 일 ('+(shown.length-open)+'/'+shown.length+')'+wi('more')+'</div>'+
  shown.map(([x,i])=>'<button type="button" class="t-item '+(x===it?'on ':'')+(x.done?'done':'')+'" data-w="todo-open" data-v="'+i+'"><i class="c-chk'+(x===it?' on':'')+'"></i><i class="t-c">'+(x.done?wIcon('<path stroke-width="2.600" d="m3 12.500 6 6L21.500 5.500"/>'):'')+'</i><span><b'+(chat.who==='학생'&&!x.read&&!x.done?' class="new"':'')+'>'+html(x.title)+'</b><small>'+(x.due==='없음'?'기한 없음':'기한 : '+tDue[x.due][0])+(t.at===1?' · 요청자 : 교사 A':' · 담당자 : '+tNames(x))+'</small></span>'+ci('star')+'</button>').join('')+'</div>'+(it?tDetail(it):chat.who==='학생'?'<aside class="t-det t-nil"><svg width="32" height="36" viewBox="0 0 32 36" aria-hidden="true"><path fill="#e6e8eb" d="M12 0h14a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V12z"/><path fill="#fff" d="M3 13 13 3v7a3 3 0 0 1-3 3z"/></svg><b>선택된 할 일이 없습니다.</b><p>할 일을 선택하면 할 일의 상세 내용을 확인할 수 있습니다.</p></aside>':'')+'</div></section></div>'+(t.dlg?tDialog():'');
}
function wTodoClick(w,v){
 const t=chat.todo;
 if(w==='todo-new'){if(chat.who!=='교사'){notify('학생의 할 일 쓰기는 이 실습에서 다루지 않습니다.');return}t.dlg=true;render();$('#tTitle').focus({preventScroll:true})}
 else if(w==='todo-x'){t.dlg=false;render()}
 else if(w==='due'){t.due=v;render()}
 else if(w==='pick'){if(!t.who.includes(v))t.who.push(v);t.q='';render();$('#tWho').focus({preventScroll:true})}
 else if(w==='unpick'){t.who=t.who.filter(x=>x!==v);render();$('#tWho').focus({preventScroll:true})}
 else if(w==='todo-save'){wKeep();if(!t.ok.title){notify('제목을 두 글자 이상 입력하세요.');$('#tTitle').focus();return}if(!t.who.length){notify('담당자를 한 명 이상 선택하세요.');$('#tWho').focus();return}
  t.items.push({title:t.title.trim(),body:t.body.trim(),due:t.due,who:[...t.who],done:false});Object.assign(t,{dlg:false,title:'',body:'',q:'',ok:{},due:'없음',who:['me']});render();notify('할 일을 저장했습니다.')}
 else if(w==='todo-at'){t.at=+v;t.sel=-1;render()}
 else if(w==='todo-open'){t.items[+v].read=true;t.sel=+v;if(t.at===2)t.seen=true;render()}
 else if(w==='todo-done'){const it=t.items[t.sel],me=chat.who==='학생'?'s1':'me';if(!it.who.includes(me)){notify('담당자가 완료해야 하는 할 일입니다.');return}it.done=!it.done;it.by=me;render()}
}
