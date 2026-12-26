/* ===== 드라이브 (매뉴얼 100~110쪽)
   첫 화면, 새로 만들기, 올리기 완료, 선택했을 때의 단추, 링크 공유 창, 공유 링크 목록은 실제 화면을 보고 맞췄다. 이동·복사·휴지통 창은 보지 못해 '추정 화면' 표시를 붙였다.
   실제 파일은 읽지도 올리지도 않는다. ===== */
const V1='회의안건_배포용_v1.pdf',V0='회의안건_작성중.pdf',DF='[연습] 회의 자료';Object.assign(FI,{[V1]:{kb:'25.5 KB',size:'25.5KB'},[V0]:{kb:'24.1 KB',size:'24.1KB'}});
const dvRoots={my:'내 드라이브',pub:'공용 드라이브',room:'메시지방 폴더'},dvViews={recent:'최근 사용',star:'중요 표시',link:'공유 링크',bin:'휴지통'},dvScopes={all:'모든 사람',in:'사내 구성원',otp:'지정한 사람만(보안 OTP 인증)'},dvNow='26.12.21 14:52',dvEnds={'7일 후 만료':'26.12.28 14:52','30일 후 만료':'27.01.20 14:52','90일 후 만료':'27.03.21 14:52','180일 후 만료':'27.06.19 14:52'};
const dvNewLink=()=>({scope:'all',perm:'편집',has:'없음',days:'7일 후 만료',first:'설정 안 함',to:[],on:false});
const newDrive=ready=>{
 const d=(id,n,p,at,x)=>({id,n,k:'dir',p,at,kb:'-',...x}),f=(id,n,p,kb,at,x)=>({id,n,k:'pdf',p,kb,at,...x}),lk=(at,end,x)=>({link:{...dvNewLink(),on:true,at,end,...x}});
 const it=[d('a1','학교 홍보 예시','my','26.11.24 10:20'),d('a2','연수 자료 예시','my','26.10.16 15:02'),d('a3','기자재 참고자료','my','26.09.08 09:31'),d('b1','공통 자료','pub','26.06.16 07:59'),d('b2','자료','b1','26.06.16 07:59',ready==='d-link'?lk('26.06.14 17:42','-',{scope:'in',perm:'내려받기'}):{}),d('b3','연수 자료','pub','26.04.30 16:39'),f('b4','수업 운영 참고자료.pdf','b3','1.2 MB','26.04.30 16:39',ready==='d-link'?lk('26.04.30 16:41','-',{scope:'in',perm:'내려받기'}):{}),d('c1','3학년 1반','room','26.12.18 13:10')];
 if(ready==='d-share'||ready==='d-link')it.push(d('f0',DF,'my','26.12.20 11:01'),f('f1',V1,'f0','25.5 KB','26.12.20 11:02',ready==='d-link'?lk('26.12.20 11:58','26.12.27 11:58',{scope:'otp',perm:'미리보기',has:'있음',to:['teacher02@example.com']}):{}));
 it.push(...fdSeed(ready));return {at:'my',items:it,sel:[],nm:false,sh:false,ctx:null,mk:null,win:null,up:null,pv:'',lk:null,ask:null,mv:null,tab:0,tip:true,res:null,last:null,did:{}};
};
const dvOf=id=>chat.dr.items.find(x=>x.id===id),dvName=id=>dvRoots[id]||dvOf(id)?.n||'',dvPath=id=>{const l=[];for(let k=id;k;k=dvOf(k)?.p)l.unshift(k);return l},dvRoot=id=>dvPath(id)[0];
const dvIn=()=>!!dvRoots[chat.dr.at]||!!dvOf(chat.dr.at),dvGone=x=>x.bin||x.hid||dvPath(x.p).some(k=>dvOf(k)?.bin||dvOf(k)?.hid);
const dvRows=()=>{const s=chat.dr,l=s.items.filter(x=>!dvGone(x)),by=k=>(a,b)=>k(b).localeCompare(k(a));if(s.res!==null)return l.filter(x=>wNorm(x.n).includes(wNorm(s.res)));return s.at==='bin'?s.items.filter(x=>x.bin):s.at==='star'?l.filter(x=>x.star):s.at==='recent'?l.filter(x=>x.k!=='dir').sort(by(x=>x.at)):s.at==='link'?l.filter(x=>x.link?.on&&(s.tab||x.link.by===undefined)).sort(by(x=>x.link.at)):l.filter(x=>x.p===s.at).sort((a,b)=>(b.k==='dir')-(a.k==='dir')||by(x=>x.at)(a,b))};
const dvFo=(c='#ffc35a',n=26)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 26 26" aria-hidden="true"><path fill="#f5ae3d" d="M2 5.500A1.500 1.500 0 0 1 3.500 4h6l2.500 3h10.500A1.500 1.500 0 0 1 24 8.500V12H2z"/><path fill="'+c+'" d="M2 9h22v11.500a1.500 1.500 0 0 1-1.500 1.500h-19A1.500 1.500 0 0 1 2 20.500z"/></svg>';
const dvI={pub:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4ba3ff" d="M16 4a4 4 0 0 1 2 7.500c2.500.800 4.500 3 4.500 7.500H14z"/><path fill="#6b5bff" d="M9 4a4.300 4.300 0 0 1 2.300 8C14 13 16 15 16 20H2c0-5 2-7 4.700-8A4.300 4.300 0 0 1 9 4z"/></svg>',room:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1689ff" d="M12 3c5.500 0 10 3.700 10 8.500S17.500 20 12 20H3.500c-.800 0-1-.700-.600-1.200L4 17a8 8 0 0 1-2-5.500C2 6.700 6.500 3 12 3z"/><path stroke="#fff" stroke-width="2.500" stroke-linecap="round" d="M8 11.500h.010M12 11.500h.010M16 11.500h.010"/></svg>',recent:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.500l3.500 1.500"/>',star:'<path d="M6 3.500h12v17l-6-4.500-6 4.500z"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3.500-3.500a4 4 0 0 0-5.700-5.700L12 6.300M14 10a4 4 0 0 0-5.700 0l-3.500 3.500a4 4 0 0 0 5.700 5.700l1.500-1.500"/>',bin:mI.bin,down:'<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4.500 20h15"/>'};
const dvIcon=x=>x.k==='dir'?dvFo(dvRoot(x.id)==='room'?'#5bb2ff':undefined):x.k==='pdf'?fPdf(20,20):'<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect width="20" height="20" rx="3" fill="#7f8494"/><path stroke="#fff" stroke-width="1.500" d="M5 6h10M5 10h10M5 14h6"/></svg>';
const dvSide=()=>{const s=chat.dr,on=k=>s.res===null&&(s.at===k||dvIn()&&dvRoot(s.at)===k)?' on':'',b=(k,l,i,c='')=>wBtn('dv-at',l,i+l,'m-bx'+c+on(k),k);return '<aside class="w-side m-side dv-side"><div class="m-boxes">'+Object.entries(dvRoots).map(([k,l])=>b(k,l,'<i class="w-tri"></i>'+(k==='my'?dvFo(undefined,22):dvI[k]),' rt')).join('')+'<hr>'+Object.entries(dvViews).map(([k,l])=>b(k,l,wIcon(dvI[k]))).join('')+'<hr><p class="m-fd"><i class="w-tri open"></i>즐겨찾기 '+cQ+'</p></div><p class="w-copy">© NAVER CLOUD Corp.</p></aside>'};
const dvMenuL=x=>x.bin?['복원','영구 삭제']:['내려받기','','이름 바꾸기','이동','복사','삭제','',x.link?.on?'링크 설정':'링크 공유',x.star?'중요 표시 해제':'중요 표시'];
const dvMenuH=(l,cls,st='')=>'<div class="w-menu '+cls+'" role="menu"'+st+'>'+l.map(t=>t?'<button type="button" role="menuitem" data-w="dv-do" data-v="'+t+'">'+t+'</button>':'<hr>').join('')+'</div>';
const dvLine=x=>{const s=chat.dr,on=s.sel.includes(x.id),lv=s.at==='link'&&s.res===null,l=x.link||{};return '<div class="dv-r'+(on?' on':'')+(lv?' lk':'')+'" data-dv="'+x.id+'">'+'<button type="button" class="dv-c'+(on?' on':'')+'" role="checkbox" aria-checked="'+on+'" aria-label="'+html(x.n)+' 선택" data-w="dv-tick" data-v="'+x.id+'"></button><i>'+dvIcon(x)+'</i><button type="button" class="nm" data-w="dv-open" data-v="'+x.id+'"><span>'+html(x.n)+'</span>'+(l.on?wIcon(dvI.link):'')+(x.star?'<em>중요</em>':'')+'</button><span class="ac">'+(lv?'':wBtn('dv-down',x.n+' 내려받기',wIcon(dvI.down),'plain',x.id))+wBtn('dv-more',x.n+' 메뉴','···','plain',x.id)+'</span>'+(lv?'<span class="lo">'+html(dvName(x.p))+'</span>':'')+'<span class="sz">'+x.kb+'</span><span class="mo">'+x.at+'</span>'+(lv?'<span class="ca">'+l.at+'</span><span class="en">'+l.end+'</span>':'')+'</div>'};
const dvBar=l=>{const s=chat.dr,n=s.sel.length,all=n&&l.every(x=>s.sel.includes(x.id)),b=t=>wBtn('dv-do',t,t,'',t);return '<div class="dv-bar"><button type="button" class="dv-all" role="checkbox" aria-checked="'+(all?'true':n?'mixed':'false')+'" aria-label="모두 선택" data-w="dv-all" data-v=""><i class="dv-c'+(all?' on':n?' mx':'')+'"></i></button>'+(n?s.at==='bin'?b('복원')+b('영구 삭제'):b('내려받기')+b('이름 바꾸기')+b('이동')+b('복사')+b('삭제')+'<span class="w-popw">'+wBtn('dv-sh','공유','공유 '+caret,s.sh?'on':'')+(s.sh?dvMenuH(['링크 공유','메시지로 보내기','메일로 보내기'],'dv-sh'):'')+'</span>'+wBtn('dv-more','더보기','···','',s.sel[0]):s.res===null&&dvIn()?'<span class="w-popw">'+wBtn('dv-new','새로 만들기','<b>+</b> 새로 만들기','pri')+(s.nm?dvMenuH(['새 폴더 만들기','파일 올리기','폴더 올리기','','텍스트 파일 만들기'],'dv-nm'):'')+'</span>':'')+(n?'<em>'+n+'개 선택됨</em>':s.at==='link'?'<span class="so">링크 생성일순 '+caret+'</span>':'')+'</div>'};
function renderDrive(){
 const s=chat.dr,l=dvRows(),lv=s.at==='link'&&s.res===null,path=dvIn()?dvPath(s.at):[];
 return '<div class="w-body dv">'+dvSide()+'<section class="dv-main" aria-label="'+(s.res!==null?'검색 결과':dvViews[s.at]||html(dvName(s.at)))+'">'+(s.tip?'<p class="dv-tip">'+wTopCube+'<span>업그레이드로 동료와 실시간 문서 편집하고 이미지 내 글자를 검색해보세요. <u>기능 자세히 보기</u></span>'+wBtn('dv-tip','안내 닫기',wi('x'),'plain')+'</p>':'')+
 (s.res!==null?'<h1>검색 결과 <em>'+l.length+'</em>'+wBtn('search-end','검색 종료하기','검색 종료하기','plain')+'</h1>':lv?'<div class="k-tabs dv-tabs">'+['내가 생성한 링크','전체 링크'].map((t,i)=>'<button type="button" class="'+(s.tab===i?'on':'')+'" aria-pressed="'+(s.tab===i)+'" data-w="dv-tab" data-v="'+i+'">'+t+'</button>').join('')+'</div>':'<h1>'+(path.length?path.map((k,i)=>i<path.length-1?wBtn('dv-at',dvName(k),html(dvName(k)),'cr',k)+'<i class="w-tri"></i>':'<b>'+html(dvName(k))+'</b>').join(''):'<b>'+dvViews[s.at]+'</b>')+'</h1>')+
 (s.at==='bin'&&s.res===null?dGuess('휴지통 화면의 모습은 실제와 다를 수 있습니다.'):'')+dvBar(l)+'<div class="dv-ls"><div class="dv-r hd'+(lv?' lk':'')+'"><span></span><span>종류</span><span>이름</span><span class="ac"></span>'+(lv?'<span class="lo">위치</span>':'')+'<span class="sz">크기</span><span class="mo">수정한 날짜'+(lv?'':' ↓')+'</span>'+(lv?'<span class="ca">링크 생성일 ↓</span><span class="en">링크 만료일</span>':'')+'</div>'+(l.map(dvLine).join('')||'<p class="w-none">'+(s.res!==null?'검색 결과가 없습니다.':lv?'공유 중인 링크가 없습니다.':'파일이 없습니다.')+'</p>')+'</div></section></div>'+
 (s.ctx?dvMenuH(dvMenuL(dvOf(s.ctx.id)),'dv-ctx',' style="left:min('+s.ctx.x+'px,calc(100vw - 172px));top:max(48px,min('+s.ctx.y+'px,calc(100vh - 330px)))"'):'')+
 (s.up?'<section class="dv-up" role="status" aria-label="올리기 완료"><header><b>올리기 완료</b>'+wBtn('dv-up-f',s.up.fold?'펼치기':'접기','<i class="w-caret'+(s.up.fold?' u':'')+'"></i>','plain')+wBtn('dv-up-x','닫기',wi('x'),'plain')+'</header>'+(s.up.fold?'':'<i class="pr"></i><small><em>1</em>개 완료</small><div><b class="ok">✓</b>'+fPdf(20,20)+'<span>'+html(s.up.n)+'<small>'+html(s.up.d)+'</small></span></div>')+'</section>':'');
}
const wTopCube='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/></svg>';
/* --- 창 --- */
const dvDoc={[V1]:['[연습] 회의 안건 (배포용)','v1 / 배포본'],[V0]:['[연습] 회의 안건 (작성 중)','작성 중']};
const dvPv=x=>{const d=dvDoc[x.src||x.n];return '<div class="w-dim dv-pv" role="dialog" aria-modal="true" aria-label="'+html(x.n)+' 미리보기"><header>'+dvIcon(x)+'<b>'+html(x.n)+'</b>'+wBtn('dv-pv-x','미리보기 닫기',wi('x'),'plain')+'</header><div class="pg" tabindex="0">'+(d?'<article><h2>'+d[0]+'</h2><p>가상 교재 실습 자료입니다. 실제 학교나 학생 정보가 없습니다.</p><p>안건 1. 회의 자료 확인</p><p>안건 2. 준비 사항 점검</p><p class="vr">버전: '+d[1]+'</p></article>':'<article><p>'+(x.k==='txt'?'빈 텍스트 파일입니다.':'가상 자료입니다.')+'</p></article>')+'</div></div>'};
function dvLinkDlg(){
 const s=chat.dr,l=s.lk,x=dvOf(l.id),row=(t,h)=>'<div class="rw"><b>'+t+'</b><div>'+h+'</div></div>',perms=x.k==='dir'?['편집','올리기 및 내려받기','올리기','내려받기','미리보기']:['편집','내려받기','미리보기'];
 return '<section class="d-dlg dv-lk" role="dialog" aria-modal="true" aria-label="링크 공유"><header><b>링크 공유</b>'+wBtn('dv-lk-x','닫기',wi('x'),'plain')+'</header><div class="fi"><i>'+dvIcon(x)+'</i>'+html(x.n)+'</div>'+(!l.on?
 row('링크 공유 범위','<div role="radiogroup" aria-label="링크 공유 범위">'+Object.entries(dvScopes).map(([k,t])=>dRad('dv-scope',k,l.scope===k,t)).join('')+'<small>'+(l.scope==='otp'?'링크를 수신한 메일로 보안 OTP를 인증해야 접근 가능':l.scope==='all'?'링크를 아는 모든 사람이 접근 가능':'사내 구성원으로 등록된 모든 사람이 접근 가능')+'</small></div>')+'<footer>'+wBtn('dv-make','링크 생성','링크 생성','pri')+'</footer>':
 '<p class="st"><b>'+(l.scope==='otp'?'지정한 사람만':dvScopes[l.scope]+(l.scope==='all'?'이':'만'))+' '+l.perm+' 가능</b>'+wBtn('dv-del','링크 삭제','링크 삭제','un')+'</p>'+(l.scope==='otp'?'<div class="ad"><input id="dvTo" data-dvi="q" type="text" autocomplete="off" aria-label="메일 주소" placeholder="메일 주소를 입력해주세요" value="'+html(l.q||'')+'">'+wBtn('dv-mail','메일 발송','메일 발송','pri'+((l.q||'').trim()?'':' off'))+'</div>'+l.to.map(a=>'<div class="dv-rc"><span>'+html(a)+'</span>'+wBtn('dv-again',a+' 다시 보내기',wi('redo'),'plain',a)+wBtn('dv-off',a+' 빼기',wi('x'),'plain',a)+'</div>').join('')+'<small>* 링크는 메일로만 보낼 수 있습니다.</small>':'<div class="ad"><span class="url">https://drive.example.com/연습용-링크</span>'+wBtn('dv-copy','링크 복사','링크 복사','pri')+'</div>')+
 row('권한',dvSel('perm',perms,l.perm,'권한')+'<small>'+({미리보기:'미리보기만 가능합니다.<br>(내려받기 버튼이 노출되지 않습니다.)',내려받기:'내려받기와 미리보기가 가능합니다.',편집:x.k==='dir'?'올리기, 내려받기, 미리보기, 편집, 이동, 삭제가 가능합니다.':'내려받기, 미리보기, 편집, 삭제가 가능합니다.'}[l.perm]||'')+'</small>')+row('유효 기간',dvSel('has',['없음','있음'],l.has,'유효 기간')+(l.has==='있음'?dvSel('days',Object.keys(dvEnds),l.days,'만료일'):''))+(l.scope==='otp'?row('최초 인증한 브라우저에서만 접근',dvSel('first',['설정 안 함','설정함'],l.first,'최초 인증한 브라우저에서만 접근')):'')+dGuess('처음 정해져 있는 값과 설정 저장의 위치는 실제와 다를 수 있습니다.')+'<footer>'+wBtn('dv-save','설정 저장','설정 저장','pri')+'</footer>')+'</section>';
}
const dvSel=(k,l,v,a)=>'<span class="c-sel"><select id="dv_'+k+'" data-dvs="'+k+'" aria-label="'+a+'">'+l.map(x=>'<option'+(x===v?' selected':'')+'>'+x+'</option>').join('')+'</select>'+caret+'</span>';
function dvDialog(){
 const s=chat.dr;if(chat.view!=='drive')return '';let b='';
 if(s.pv)return dvPv(dvOf(s.pv));
 if(s.win)return fWin2(s,[[V0,'2026-12-18 오후 4:10'],[V1,'2026-12-20 오전 11:00']]);
 if(s.ask){const q=s.ask.k;b='<section class="d-dlg d-small dv-ask" role="alertdialog" aria-modal="true" aria-label="'+(q==='link'?'링크 삭제':'삭제')+'"><div class="d-in"><p><b>'+(q==='link'?'링크를 삭제하시겠습니까?':q==='bin'?'선택한 항목을 휴지통으로 옮길까요?':'선택한 항목을 영구 삭제할까요?')+'</b></p><p>'+(q==='link'?'링크를 삭제하면 더 이상 접근할 수 없습니다.':q==='bin'?'휴지통에서 복원할 수 있습니다.':'영구 삭제한 항목은 복원할 수 없습니다.')+'</p>'+(q==='link'?'':dGuess('확인 창의 문구는 실제와 다를 수 있습니다.'))+'</div><footer>'+wBtn('dv-ask-x','취소','취소')+wBtn('dv-ask-ok','삭제','삭제','pri')+'</footer></section>'}
 else if(s.lk)b=dvLinkDlg();
 else if(s.mk){const t={dir:'새 폴더 만들기',txt:'텍스트 파일 만들기',ren:'이름 바꾸기'}[s.mk.k];b='<section class="d-dlg d-small dv-mk" role="dialog" aria-modal="true" aria-label="'+t+'"><header><b>'+t+'</b>'+wBtn('dv-mk-x','닫기',wi('x'),'plain')+'</header><div class="d-in"><input id="dvName" data-dvi="name" maxlength="255" autocomplete="off" aria-label="이름" value="'+html(s.mk.t)+'"><small><em>'+s.mk.t.length+'</em>/255</small></div>'+dFoot('dv-mk-ok','dv-mk-x')+'</section>'}
 else if(s.mv){const no=s.mv.ids.flatMap(id=>[id]),l=[...Object.entries(dvRoots),...s.items.filter(x=>x.k==='dir'&&!dvGone(x)&&!dvPath(x.id).some(k=>no.includes(k))).map(x=>[x.id,dvPath(x.id).map(dvName).join(' > ')])];b='<section class="d-dlg n-to" role="dialog" aria-modal="true" aria-label="'+s.mv.t+'"><header><b>'+s.mv.t+'</b>'+wBtn('dv-mv-x','닫기',wi('x'),'plain')+'</header><p>'+(s.mv.t==='이동'?'옮길':'복사할')+' 위치를 선택하세요.</p><div class="ls" role="radiogroup" aria-label="위치">'+l.map(([k,n])=>'<button type="button" class="n-opt'+(s.mv.to===k?' on':'')+'" role="radio" aria-checked="'+(s.mv.to===k)+'" data-w="dv-to" data-v="'+k+'"><i></i><span>'+html(n)+'</span></button>').join('')+'</div>'+dGuess('위치를 고르는 창의 모습은 실제와 다를 수 있습니다.')+dFoot('dv-mv-ok','dv-mv-x')+'</section>'}
 return b?'<div class="w-dim">'+b+'</div>':'';
}
const dvEsc=()=>{if(chat.view!=='drive')return false;const s=chat.dr;for(const k of ['pv','win','ask','lk','mk','mv','ctx','sh','nm'])if(s[k]){s[k]=['nm','sh'].includes(k)?false:k==='pv'?'':null;render();return true}return false};
let dvWait=0;
document.addEventListener('input',e=>{const k=e.target.dataset?.dvi,s=chat?.dr;if(!k||page!=='works')return;const v=e.target.value;if(k==='q'){s.lk.q=v;main.querySelector('[data-w=dv-mail]').classList.toggle('off',!v.trim())}else{s.mk.t=v;const c=main.querySelector('.dv-mk em');if(c)c.textContent=v.length}clearTimeout(dvWait);const c=chat;dvWait=setTimeout(()=>{if(chat===c&&page==='works')onWorks()},800)});
document.addEventListener('change',e=>{const k=e.target.dataset?.dvs;if(!k||page!=='works')return;chat.dr.lk[k]=e.target.value;render();onWorks()});
document.addEventListener('keydown',e=>{if(page!=='works'||!overlay.hidden||e.key!=='Enter'||e.isComposing||e.keyCode===229)return;const w={dvName:'dv-mk-ok',dvTo:'dv-mail'}[e.target.id];if(w){e.preventDefault();wDriveClick(w,'');onWorks()}});
document.addEventListener('contextmenu',e=>{const r=page==='works'&&overlay.hidden&&chat.view==='drive'&&e.target.closest('.dv-r[data-dv]');if(!r)return;e.preventDefault();const b=r.getBoundingClientRect(),key=!e.clientX&&!e.clientY||e.button!==2;dvCtx(r.dataset.dv,key?b.left+60:e.clientX,key?b.bottom:e.clientY);onWorks()});
const dvCtx=(id,x,y)=>{const s=chat.dr;s.nm=s.sh=false;if(!s.sel.includes(id))s.sel=[id];s.ctx={id,x:Math.round(x),y:Math.round(y)};render();main.querySelector('.dv-ctx button')?.focus({preventScroll:true})};
const dvGo=k=>{const s=chat.dr;Object.assign(s,{at:k,res:null,sel:[],ctx:null,nm:false,sh:false});chat.query='';s.did[k]=true};
const dvId=()=>'n'+chat.dr.items.length+'_'+chat.dr.items.filter(x=>x.id[0]==='n').length,dvFree=(n,p,not)=>!chat.dr.items.some(x=>x.p===p&&x.n===n&&!x.bin&&x.id!==not);
const dvUniq=(n,p)=>{const m=n.match(/^(.*?)(\.[a-z]+)?$/);let k=n,i=1;while(!dvFree(k,p))k=m[1]+' ('+i+++')'+(m[2]||'');return k};
function dvDo(t){
 const s=chat.dr,ids=s.ctx&&!s.sel.includes(s.ctx.id)?[s.ctx.id]:[...s.sel],one=dvOf(ids[0]);Object.assign(s,{ctx:null,nm:false,sh:false});
 const single=()=>{if(ids.length===1)return true;render();notify('항목을 하나만 선택하세요.');return false};
 if(t==='새 폴더 만들기'||t==='텍스트 파일 만들기')s.mk={k:t[0]==='새'?'dir':'txt',t:''};
 else if(t==='파일 올리기')s.win={on:''};
 else if(t==='폴더 올리기'){render();notify('연습 화면에는 올릴 폴더가 없습니다. 파일 올리기를 이용하세요.');return}
 else if(t==='내려받기'){render();notify('연습 화면에서는 실제 파일을 내려받지 않습니다.');return}
 else if(t==='이름 바꾸기'){if(!single())return;s.mk={k:'ren',t:one.n,id:one.id}}
 else if(t==='이동'||t==='복사')s.mv={t,ids,to:''};
 else if(t==='삭제')s.ask={k:'bin',ids};
 else if(t==='영구 삭제')s.ask={k:'del',ids};
 else if(t==='복원'){for(const id of ids)dvOf(id).bin=false;s.sel=[];render();notify('원래 위치로 복원했습니다.');return}
 else if(t.startsWith('중요 표시')){one.star=!one.star}
 else if(t==='링크 공유'||t==='링크 설정'){if(!single())return;s.lk={id:one.id,q:'',...(one.link?{...one.link,to:[...one.link.to]}:dvNewLink())}}
 else if(t==='메일로 보내기'){if(!single())return;if(!FI[one.n]){render();notify('이 연습에서는 회의안건 파일만 메일에 붙일 수 있습니다.');return}mGo([]);chat.mail.w.f=one.n}
 else{render();notify('이 실습에서는 다루지 않는 기능입니다.');return}
 render();main.querySelector('#dvName,.w-dim .f-item')?.focus({preventScroll:true});
}
function wDriveClick(w,v){
 const s=chat.dr,l=s.lk,keep=()=>{const {id,q,...k}=l;dvOf(id).link={...k,to:[...l.to],end:l.has==='있음'?dvEnds[l.days]:'-'}};
 if(w==='dv-at'){dvGo(v);render()}
 else if(w==='dv-tab'){s.tab=+v;s.sel=[];s.did.tab=true;render()}
 else if(w==='dv-tip'){s.tip=false;render()}
 else if(w==='dv-new'){s.nm=!s.nm;render();main.querySelector('.dv-nm button')?.focus({preventScroll:true})}
 else if(w==='dv-sh'){s.sh=!s.sh;render();main.querySelector('.dv-sh button')?.focus({preventScroll:true})}
 else if(w==='dv-do')dvDo(v);
 else if(w==='dv-down')dvDo('내려받기');
 else if(w==='dv-more'){if(s.ctx){s.ctx=null;render();return}const b=main.querySelector('[data-w=dv-more][data-v="'+v+'"]').getBoundingClientRect();dvCtx(v,b.left-100,b.bottom+4)}
 else if(w==='dv-tick'){s.sel=s.sel.includes(v)?s.sel.filter(x=>x!==v):[...s.sel,v];render()}
 else if(w==='dv-all'){s.sel=s.sel.length?[]:dvRows().map(x=>x.id);render()}
 /* 이름을 한 번 누르면 선택, 이어서 한 번 더 누르면 연다 */
 else if(w==='dv-open'){const now=Date.now(),two=s.last?.id===v&&now-s.last.t<(matchMedia('(pointer:coarse)').matches?1500:1000),x=dvOf(v);s.last=two?null:{id:v,t:now};if(!two){s.sel=[v];render();return}if(x.bin){notify('휴지통의 항목은 복원한 뒤 열 수 있습니다.');return}if(x.k==='dir')dvGo(v);else{s.pv=v;s.did.pv=v}render()}
 else if(w==='dv-pv-x'){s.pv='';render()}
 else if(w==='dv-mk-x'){s.mk=null;render()}
 else if(w==='dv-mk-ok'){const m=s.mk;let n=m.t.trim(),p=m.k==='ren'?dvOf(m.id).p:s.at;if(!n){notify('이름을 입력하세요.');$('#dvName').focus();return}if(m.k==='txt'&&!/\.txt$/.test(n))n+='.txt';if(!dvFree(n,p,m.id)){notify('같은 이름이 이미 있습니다. 다른 이름을 쓰세요.');$('#dvName').focus();return}
  if(m.k==='ren'){const x=dvOf(m.id);x.src??=x.n;x.n=n}else s.items.push({id:dvId(),n,k:m.k,p,kb:m.k==='dir'?'-':'0 KB',at:dvNow,mine:true});s.mk=null;render()}
 else if(w==='win-at'){s.win.on=v;render()}
 else if(w==='win-x'){s.win=null;render()}
 else if(w==='win-ok'){const n=s.win.on;if(!n){notify('올릴 파일을 먼저 선택하세요.');return}const k=dvUniq(n,s.at);s.items.push({id:dvId(),n:k,src:n,k:'pdf',p:s.at,kb:FI[n].kb,at:dvNow,mine:true});s.win=null;s.up={n:k,d:dvName(s.at)};render()}
 else if(w==='dv-up-x'){s.up=null;render()}
 else if(w==='dv-up-f'){s.up.fold=!s.up.fold;render()}
 else if(w==='dv-to'){s.mv.to=v;render()}
 else if(w==='dv-mv-x'){s.mv=null;render()}
 else if(w==='dv-mv-ok'){const m=s.mv;if(!m.to){notify('위치를 선택하세요.');return}for(const id of m.ids){const x=dvOf(id);if(m.t==='이동'){if(x.p!==m.to){x.n=dvUniq(x.n,m.to);x.p=m.to}}else dvClone(x,m.to)}s.mv=null;s.sel=[];render();notify(m.t==='이동'?'이동했습니다.':'복사했습니다.')}
 else if(w==='dv-ask-x'){s.ask=null;render()}
 else if(w==='dv-ask-ok'){const a=s.ask;s.ask=null;if(a.k==='link'){dvOf(l.id).link=null;s.did.unlink=l.id;s.lk=null;s.sel=[];render();notify('링크를 삭제했습니다.');return}if(a.k==='bin'){for(const id of a.ids)dvOf(id).bin=true}else s.items=s.items.filter(x=>!dvPath(x.id).some(k=>a.ids.includes(k)));s.sel=[];render();notify(a.k==='bin'?'휴지통으로 옮겼습니다.':'영구 삭제했습니다.')}
 else if(w==='dv-scope'){l.scope=v;render()}
 else if(w==='dv-make'){l.on=true;l.at=dvNow;keep();render();$('#dvTo')?.focus({preventScroll:true})}
 else if(w==='dv-lk-x'){s.lk=null;render()}
 else if(w==='dv-copy')notify('연습 화면에서는 링크를 복사하지 않습니다.');
 else if(w==='dv-mail'){const a=(l.q||'').trim();if(!/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(a)){notify('메일 주소를 정확히 입력하세요.');$('#dvTo').focus();return}if(l.to.includes(a)){notify('이미 보낸 주소입니다.');return}l.to.push(a);l.q='';keep();s.did.sent={to:[...l.to],perm:l.perm,has:l.has,days:l.days};render();notify('메일을 보냈습니다.')}
 else if(w==='dv-again')notify('메일을 다시 보냈습니다.');
 else if(w==='dv-off'){l.to=l.to.filter(x=>x!==v);keep();render();notify('접근할 수 있는 사람에서 뺐습니다.')}
 else if(w==='dv-save'){keep();s.did.saved=true;s.lk=null;render();notify('설정을 저장했습니다.')}
 else if(w==='dv-del'){s.ask={k:'link'};render()}
}
function dvClone(x,p){const id=dvId(),kids=chat.dr.items.filter(k=>k.p===x.id&&!k.bin);chat.dr.items.push({...x,id,p,n:dvUniq(x.n,p),src:x.src||x.n,link:null,at:dvNow,star:false});kids.forEach(k=>dvClone(k,id))}
