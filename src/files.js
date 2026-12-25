/* ===== 메시지: 새 대화, 파일 보내기, 파일 다시 찾기 (매뉴얼 27쪽, 29~33쪽) ===== */
const F1='회의안_최종.pdf',F0='회의안_초안.pdf',FI={[F1]:{kb:'30KB',size:'30.27KB'},[F0]:{kb:'28KB',size:'28.10KB'}};
const fMsg=(n,at,read)=>({me:true,f:n,t:n,at,read,till:'2029. 12. 20. '+at});
const MATES=[{id:'m1',n:'교사 B',org:'연구부',job:'교사'},{id:'m2',n:'교사 B',org:'교무부',job:'교사'},{id:'m3',n:'교사 C',org:'교육정보부',job:'부장교사'},{id:'m4',n:'교사 D',org:'생활안전부',job:'기획'}],fMe={id:'me',n:'교사 A',org:'교무부',job:'부장교사'},fOrgs=['교무부','연구부','생활안전부','교육정보부','인성상담부','행정실','부장회의','학년부장','담임','교직원'];
const newFiles=ready=>({mk:false,mem:null,clip:false,win:null,send:null,pf:false,panel:'사진/동영상',hit:null,by:'',mate:ready==='file'||ready==='find'?'교무부':''});
const fRoom=()=>chat.fx.mate?[{id:'mate',name:chat.fx.pal||'교사 B',sub:chat.fx.mate,av:'교',time:'오후 2:20',last:chat.msgs.mate.at(-1)?.t||''}]:[];
const fPdf=(w,h)=>'<svg width="'+w+'" height="'+h+'" viewBox="0 0 20 '+(w===20||w===16?20:27)+'" aria-hidden="true">'+(w===20||w===16?'<rect width="20" height="20" rx="3" fill="#dc2f1f"/>':'<path fill="#dc2f1f" d="M2.500 0H14l6 6v18.500a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 0 24.500v-22A2.500 2.500 0 0 1 2.500 0z"/><path fill="#f3a49b" d="m14 0 6 6h-4.500A1.500 1.500 0 0 1 14 4.500z"/>')+'<path transform="translate(0 '+(w===20||w===16?0:4)+')" fill="none" stroke="#fff" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round" d="M9.500 4.500c1.500 0 .500 4-1 7S5 15.500 5 14.500s3-2.300 5.500-2.500 4.500.300 4.500 1.200-2.500.300-4-1.700-2.500-7-1.500-7z"/></svg>';
const fBody=m=>'<span class="w-fb">'+fPdf(16,16)+'<span>'+html(m.f)+'<small>기간 : ~ '+m.till+'<br>크기 &nbsp;: '+FI[m.f].size+'</small></span></span>';
const fPanels=['사진/동영상','파일','링크','템플릿'];
function fAside(){
 const x=chat.fx,l=(chat.msgs[chat.room]||[]).map((m,i)=>({m,i})).filter(o=>o.m.f).reverse();
 return '<div class="w-tabs"><button type="button" class="w-pnl'+(x.pf?' on':'')+'" data-w="pf" data-v="" aria-haspopup="menu" aria-expanded="'+x.pf+'">'+x.panel+caret+'</button>'+wi('redo')+'</div>'+
  (x.pf?'<div class="w-pfm" role="menu" aria-label="자료 종류">'+fPanels.map(n=>'<button type="button" role="menuitem" class="'+(n===x.panel?'on':'')+'" data-w="pf-at" data-v="'+n+'">'+n+'</button>').join('')+'</div>':'')+
  (x.panel==='파일'&&l.length?'<div class="w-files">'+'<p class="w-mon">2026. 12.</p>'+l.map(({m,i})=>'<div class="w-frow"><i></i>'+fPdf(36,48)+'<span><b>'+html(m.f)+'</b><small>기간 : ~'+m.till+' / '+FI[m.f].size+'</small><small>'+wBy(m,roomOf(chat.room))+' 등록</small></span>'+wBtn('go-msg',m.f+' 메시지로 이동','메시지로 이동','w-go',i)+wBtn('etc','더보기',wi('more'),'plain')+'</div>').join('')+'</div>':'<p>'+wBlank+(x.panel==='사진/동영상'?'사진 또는 동영상이':x.panel+(x.panel==='파일'||x.panel==='템플릿'?'이':'가'))+' 없습니다.</p>');
}
const fHits=()=>{const q=chat.query.replace(/\s/g,'');return q?wRooms(chat.who).flatMap(r=>chat.msgs[r.id].map((m,i)=>({r,m,i})).filter(o=>o.m.f&&o.m.f.includes(q))):[]};
const fOnly=()=>!!chat.results&&!chat.results.length&&fHits().length>0;
function fResults(){
 const l=fHits(),r=l[0].r;
 return '<div class="w-tabline w-ftab"><button type="button" class="w-tab on" data-w="etc" data-v="">파일</button></div><div class="w-hits"><div><div class="w-hit on">'+wAvatar(r)+'<span><b>'+html(r.name)+'</b><small>'+l.length+' 개의 메시지</small></span></div></div><div class="w-said"><h2>'+html(r.name)+'</h2>'+l.map(({m,i})=>'<div class="w-hit"><i class="w-av" aria-hidden="true">교</i><span><b>교사 A</b><button type="button" class="w-fhit" data-w="file-hit" data-v="'+r.id+':'+i+'"><svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true"><path fill="#73787f" d="M8 0l6 5.500L8 11V7.800C4 7.500 1.500 8.500 0 11c.300-4.500 3-7.500 8-7.800z"/></svg>'+wMark(m.f)+'</button></span><time>'+m.at+'</time></div>').join('')+'</div></div>';
}
const fPair=on=>'<svg width="20" height="17" viewBox="0 0 40 34" fill="none" stroke="'+(on?'#087fff':'#202124')+'" stroke-width="2.600" stroke-linejoin="round" aria-hidden="true"><path d="M16 3c4.500 0 6.500 3.500 6 7.500-.3 3-1.300 4.700-2.500 6v3c3.500 1.300 7 3 7.500 9.500H2c.5-6.500 4-8.200 7.500-9.500v-3c-1.200-1.300-2.200-3-2.500-6C6.500 6.500 8.500 3 13 3z"/><path d="M22 3.500c6-1.500 9.500 2 9 7-.3 3-1.300 4.700-2.500 6v3c3.500 1.300 7 3 7.500 9.500h-6"/></svg>';
function fMem(){
 const m=chat.fx.mem,find=!!m.q,q=m.q.replace(/\s/g,'').toLowerCase(),org=m.org||'교무부',l=find?[fMe,...MATES].filter(p=>(p.n+p.org).replace(/\s/g,'').toLowerCase().includes(q)):[fMe,...MATES].filter(p=>p.org===org),pal=MATES.find(p=>p.id===m.on);
 const row=p=>{const me=p.id==='me',on=me||m.on===p.id;return '<button type="button" class="f-row'+(on?' on':'')+'" role="checkbox" aria-checked="'+on+'" data-w="'+(me?'mem-me':'mem-at')+'" data-v="'+p.id+'"><i class="f-chk"></i><i class="w-av'+(me?'':' '+p.id)+'" aria-hidden="true">교</i><span>'+(find?'<b class="hit">'+p.n+'</b>':'<b>'+p.n+'</b>')+'<small><em>'+p.job+'</em> '+p.org+' 연습학교</small></span></button>'};
 return '<div class="w-dim"><section class="f-mem" role="dialog" aria-modal="true" aria-label="멤버 선택"><header><h2>멤버 선택</h2>'+wBtn('mem-x','닫기',wi('x'),'plain')+'</header><div class="f-find"><input id="fFind" type="text" autocomplete="off" aria-label="이름, 부서, 이메일 검색" placeholder="이름, 부서, 이메일 검색" value="'+html(m.t)+'">'+(m.t?wBtn('mem-clr','지우기',wi('clr'),'plain'):'')+'<i></i>'+wBtn('mem-find','검색',wi('find'),'plain f-go')+'</div>'+
  (find?'<div class="f-list">'+(l.map(row).join('')||'<p class="w-none">검색 결과가 없습니다.</p>')+'</div>':'<div class="f-tabs">'+['즐겨찾기','조직도','그룹','Bot'].map(t=>t==='조직도'?'<b>조직도</b>':wBtn('etc',t,t)).join('')+'</div><div class="f-two"><div class="f-tree">'+fOrgs.map(o=>'<button type="button" class="'+(o===org?'on':'')+'" aria-pressed="'+(o===org)+'" data-w="mem-org" data-v="'+o+'">'+fPair(o===org)+o+'</button>').join('')+'</div><div class="f-of"><header><i class="f-chk"></i><b>'+org+'</b><span>전체 <em>'+l.length+'</em></span><svg width="19" height="19" viewBox="0 0 36 36" aria-hidden="true"><path fill="#0c64e0" d="M18 1c10 0 17 6.500 17 15s-7 15-17 15H3c-1 0-1.500-1-1-2V16C2 7.500 8 1 18 1z"/><path stroke="#fff" stroke-width="4" stroke-linecap="round" d="M11 16h.010M18 16h.010M25 16h.010"/></svg></header><div>'+(l.map(row).join('')||'<p class="w-none">표시할 구성원이 없습니다.</p>')+'</div></div></div>')+
  '<div class="f-sel"><b>선택 '+(m.on?2:1)+'</b><span>교사 A</span>'+(pal?'<span>'+pal.n+wBtn('mem-off',pal.n+' 빼기',wi('x'),'plain')+'</span>':'')+'</div><footer>'+wBtn('mem-x','취소','취소')+wBtn('mem-ok','확인','확인','go')+'</footer></section></div>';
}
const fWin=(L=[[F0,'2026-12-18 오후 4:10'],[F1,'2026-12-21 오후 1:35']])=>'<div class="w-dim"><section class="f-win" role="dialog" aria-modal="true" aria-label="열기"><header><span>열기</span>'+wBtn('win-x','닫기',wi('x'),'plain')+'</header><p class="f-path">내 PC &nbsp;›&nbsp; 문서 &nbsp;›&nbsp; 연습 자료</p><div class="f-head"><span>이름</span><span>수정한 날짜</span><span>크기</span></div>'+L.map(([n,d])=>'<button type="button" class="f-item'+(chat.fx.win.on===n?' on':'')+'" data-w="win-at" data-v="'+n+'" aria-pressed="'+(chat.fx.win.on===n)+'"><span>'+fPdf(16,16)+n+'</span><span>'+d+'</span><span>'+FI[n].kb+'</span></button>').join('')+'<footer><label>파일 이름(N): <output>'+(chat.fx.win.on||'')+'</output></label>'+wBtn('win-ok','열기','열기(O)')+wBtn('win-x','취소','취소')+'</footer></section></div>';
const fSend=()=>'<div class="w-dim"><section class="f-send" role="dialog" aria-modal="true" aria-label="파일 전송"><header><h2>파일 전송</h2>'+wBtn('send-x','닫기',wi('x'),'plain')+'</header><div>'+fPdf(20,20)+'<span>'+chat.fx.send+'<small>'+FI[chat.fx.send].kb+'</small></span>'+wBtn('send-x','파일 빼기',wi('x'),'plain')+'</div><footer>'+wBtn('send-ok','확인 (1)','확인 (1)','go')+'</footer></section></div>';
const fDialog=()=>chat.view!=='message'?'':chat.fx.mem?fMem():chat.fx.win?fWin():chat.fx.send?fSend():'';
const fClip=()=>chat.fx.clip?'<div class="w-clip" role="menu" aria-label="파일 첨부"><button type="button" role="menuitem" data-w="my-pc" data-v="">내 PC</button><button type="button" role="menuitem" data-w="etc" data-v="드라이브">드라이브</button></div>':'';
const fMake=()=>chat.fx.mk?'<div class="w-mk" role="menu" aria-label="새로 만들기"><button type="button" role="menuitem" data-w="mk-in" data-v="">사내 구성원과 대화<small>같은 회사 사용자와 대화할 수 있습니다.</small></button><button type="button" role="menuitem" data-w="etc" data-v="외부">외부 사용자와 대화<small>다른 회사 또는 LINE 사용자와 대화할 수 있습니다.</small></button></div>':'';
function fGo(id,i,by){chat.room=id;chat.results=null;chat.query='';chat.fx.hit=i;chat.fx.by=by;render();main.querySelector('.w-bub.hit')?.scrollIntoView({block:'center'})}
const fShut=()=>{const x=chat.fx,was=x.mk||x.clip||x.pf;x.mk=x.clip=x.pf=false;return was};
/* 눌린 것이 파일·새 대화 화면의 것이면 처리하고 true */
function wFileClick(w,v){
 const x=chat.fx,foc=q=>main.querySelector(q)?.focus({preventScroll:true});
 if(w==='mk'){const o=!x.mk;fShut();x.mk=o;render()}
 else if(w==='mk-in'){fShut();x.mem={t:'',q:'',on:''};render();foc('#fFind')}
 else if(w==='mem-find'){x.mem.q=x.mem.t.trim();if(!x.mem.q)notify('이름이나 이메일을 입력하세요.');render()}
 else if(w==='mem-clr'){x.mem.t=x.mem.q='';render();foc('#fFind')}
 else if(w==='mem-at'){x.mem.on=x.mem.on===v?'':v;render()}
 else if(w==='mem-me')notify('나는 대화에서 뺄 수 없습니다.');
 else if(w==='mem-org'){x.mem.org=v;render()}
 else if(w==='mem-off'){x.mem.on='';render()}
 else if(w==='mem-x'){x.mem=null;render()}
 else if(w==='mem-ok'){if(!x.mem.on){notify('대화할 상대를 먼저 선택하세요.');return true}const pal=MATES.find(p=>p.id===x.mem.on);x.mate=pal.org;x.pal=pal.n;x.mem=null;x.made=true;wOpen('mate')}
 else if(w==='clip'){const o=!x.clip;fShut();x.clip=o;render()}
 else if(w==='my-pc'){fShut();x.win={on:''};render();foc('.f-item')}
 else if(w==='win-at'){x.win.on=v;render()}
 else if(w==='win-x'){x.win=null;render()}
 else if(w==='win-ok'){if(!x.win.on){notify('보낼 파일을 먼저 선택하세요.');return true}x.send=x.win.on;x.win=null;render();foc('.f-send .go')}
 else if(w==='send-x'){x.send=null;render()}
 else if(w==='send-ok'){const m=fMsg(x.send,'오후 2:52'),c=chat;x.sent={n:x.send,room:chat.room};x.send=null;chat.msgs[chat.room].push(m);render();setTimeout(()=>wArrive(c,()=>{m.read=true}),1500)}
 else if(w==='pf'){const o=!x.pf;fShut();x.pf=o;render()}
 else if(w==='pf-at'){x.pf=false;x.panel=v;render()}
 else if(w==='go-msg')fGo(chat.room,+v,'panel');
 else if(w==='file-hit'){const [r,i]=v.split(':');fGo(r,+i,'find')}
 else return false;
 return true;
}
