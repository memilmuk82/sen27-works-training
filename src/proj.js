/* ===== 프로젝트 (매뉴얼 112~135쪽)
   목록·보드·타임라인, 업무 상세, 업무 생성 창, 멤버, 단일 선택 필드, 필터, 접근 권한 안내, 프로젝트 생성·복제 창은 매뉴얼의 실제 화면을 보고 맞췄다.
   보지 못한 화면(모든 스페이스, 내 업무, 담당자 고르기 등)에는 '추정 화면' 표시를 붙였다. ===== */
const P1='[연습] 나의 학교 업무 정리',P2='[연습] 2026 교실 점검 인수인계',P3='[연습] 2027 교실 점검',P4='[연습] 교무실 비품 정리',P6='[연습] 학교 축제 운영',PS='[연습] 학교 업무 효율화';
const TB='교실 B 예비 케이블 확인',TF='점검표_1218.txt',TM='인계 메모 · 교실 B는 예비 케이블 1개만 확인하면 됩니다.';
const jP={me:{n:'교사 A',d:'교무부'},m1:{n:'교사 B',d:'연구부'},m2:{n:'교사 B',d:'교무부'},m3:{n:'교사 C',d:'교육정보부'},m4:{n:'교사 D',d:'생활안전부'}},jRoles=['마스터','편집자','댓글 작성자','뷰어'],jKinds={공개:'회사 멤버는 누구나 바로 참여할 수 있습니다.',승인제:'참여를 요청하고 마스터가 승인해야 볼 수 있습니다.',보안:'마스터가 초대한 멤버만 볼 수 있습니다. 만든 뒤 다른 유형으로 바꿀 수 없습니다.'},jTypes=['단일 선택','다중 선택','상태','날짜','텍스트','숫자','URL','체크박스','멤버'],jCols=['#fde5ea','#fde8df','#fdf3c4','#dff3e4','#dfeafc','#ece4fb'];
const newProj=ready=>{
 const p=(id,n,c,kind,mem,x)=>({id,n,c,kind,mem,sp:'s1',fs:[],...x}),t=(id,pid,n,x)=>({id,p:pid,t:n,done:false,who:[],due:'',from:'',body:'',f:[],cm:[],rel:[],x:{},...x});
 const fy=ready==='p-group';
 const old=t('t1','p2',TB,{done:!['p-log','p-member','p-master'].includes(ready),who:[ready==='p-master'?'m1':'me'],due:'12-28',body:'교실 A 점검 완료. 교실 B의 예비 케이블을 확인하고 점검표를 갱신합니다.',f:[TF],cm:[{by:ready==='p-log'?'m3':'me',t:TM,at:'12. 18. (금) 17:28'}],x:{y:'2026'}});
 const more=['p-group','p-find','p-field','p-link'].includes(ready)?[t('t2','p2','[2027] '+TB,{x:{y:'2027'}}),t('t3','p2','[2025] '+TB,{x:{y:'2025'}}),t('t4','p2','[2027] 교실 A 예비 케이블 확인',{x:{y:'2027'}})]:[];
 if(!fy)[old,...more].forEach(k=>k.x={});
 return {nav:ready&&ready!=='view'&&ready!=='tour'&&ready!=='p-join'&&ready!=='p-new'&&String(ready).startsWith('p-')?'proj':'mine',at:'p2',sp:'s1',fly:false,tab:'list',grp:{list:'cat',board:'done',time:'done'},sort:'',quick:[],ff:'',fv:[],q:'',qt:'',dirty:false,open:'',ctab:0,com:'',info:false,itab:'개요',add:{q:'',l:[],r:'편집자'},pop:null,was:null,mk:null,np:null,cp:null,cf:null,win:null,view:'',seq:0,did:{seen:{},asked:{}},
  projs:[p('p5','[가상] 학년 업무 자료 정리','#fa4b5f','공개',{m3:'마스터',me:'편집자'}),p('p1',P1,'#3f5fbe','보안',{me:'마스터',m3:'편집자'},{time:true}),p('p2',P2,'#3f5fbe','승인제',ready==='p-master'?{me:'마스터',m1:'편집자'}:{me:'마스터'},{fs:fy?[{id:'y',n:'학년도',o:['2025','2026','2027']}]:[]}),p('p3',P3,'#1a8f8a','승인제',{me:'편집자',m3:'마스터'}),p('p4',P4,'#ee7a00','승인제',{m3:'마스터'}),p('p6',P6,'#e8b92e','공개',{m4:'마스터'})],
  tasks:[t('a1','p1','연수 후 적용 결과 돌아보기'),t('a2','p1','다음 주 첫 실행일 정하기',{who:['me'],from:'12-22',due:'12-24'}),t('a3','p1','필요한 자료와 일정 연결하기',{who:['m3'],from:'12-28',due:'12-30'}),t('a4','p1','업무의 완료 기준 한 문장으로 쓰기'),t('a5','p1','현재 반복 업무 한 가지 고르기',{done:true,due:'9-8'}),old,...more,t('t9','p3',TB,{who:['me'],due:'12-28',body:old.body,f:[TF]}),t('b1','p5','학년 자료 목록 만들기'),t('c1','p6','무대 배치도 확인',{who:['m4']})]};
};
const jIc={planet:'<circle cx="12" cy="12" r="6.500"/><path d="M17.500 8.500c3-1.500 4.700-1.700 5-1 .700 1.500-4 5.300-10 8.300S1.500 19.500 1 18.200c-.300-.800 1-2.300 3.800-4.200"/>',pad:'<rect x="4.500" y="4.500" width="15" height="16.500" rx="2"/><path d="M9 3h6v3H9zM9 11h7M9 15.500h7M7.800 11h.010M7.800 15.500h.010"/>',my:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6.500 14.500v-5l2.500 3 2.500-3v5M14 9.500l2 2.500 2-2.500M16 12v2.500"/>',star:'<circle cx="12" cy="12" r="9"/><path d="m12 7.500 1.400 2.900 3.100.400-2.300 2.200.600 3.100-2.800-1.500-2.800 1.500.600-3.100-2.300-2.200 3.100-.400z"/>',link:'<path d="M10 14a4 4 0 0 0 5.700 0l3.600-3.600a4 4 0 0 0-5.700-5.700L12 6.300M14 10a4 4 0 0 0-5.700 0l-3.600 3.600a4 4 0 0 0 5.700 5.700l1.600-1.600"/>',dots:'<circle cx="12" cy="12" r="10" fill="#7f848b" stroke="none"/><path stroke="#fff" stroke-width="2.600" d="M7.700 12h.010M12 12h.010M16.300 12h.010"/>',info:'<circle cx="12" cy="12" r="9.500"/><path d="M12 11v5.500M12 7.500h.010"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.010M4 12h.010M4 18h.010"/>',brd:'<path d="M4 4h16v10h-7V4M4 4v16h9V4"/>',tl:'<path d="M3 6h9M9 12h12M5 18h9"/>',man:'<path d="M12 4a3.700 3.700 0 0 0-2 6.800c.500 2-4.500 2.200-4.500 7.200h13c0-5-5-5.200-4.500-7.200A3.700 3.700 0 0 0 12 4z"/>',me:'<path d="M9 4a3.700 3.700 0 0 0-2 6.800c.500 2-4.500 2.200-4.500 7.200H14M9 4a3.700 3.700 0 0 1 2 6.800M22 14h-6M18.500 11.500 16 14l2.500 2.500"/>',day:'<rect x="4" y="5" width="16" height="15" rx="1.500"/><path d="M4 9.500h16M8 13h.010M12 13h.010M16 13h.010M8 16.500h.010M12 16.500h.010"/>',doc:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 12.500h8M8 16h5"/>',sub:'<circle cx="6.500" cy="6.500" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6.500 9.500V15a3 3 0 0 0 3 3H15"/>',page:'<path d="M6 3h8l4.500 4.500V21H6zM14 3v5h4.500"/>',box:'<rect x="3" y="6" width="18" height="12" rx="1"/><path d="M13 6v12M15.500 11.500l1.300 1.300 2-2.300"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12.500 3 3 5-6"/>',lock:'<path fill="currentColor" stroke="none" d="M7 10V8a5 5 0 0 1 10 0v2h1.500v10h-13V10zm2.500 0h5V8a2.500 2.500 0 0 0-5 0z"/>',out:'<path d="M14 7V4H4v16h10v-3M9 12h12M17.500 8.500 21 12l-3.500 3.500"/>',tri:'<path fill="currentColor" stroke="none" d="m9 6 7 6-7 6z"/>',lay:'<rect x="3" y="6" width="18" height="12" rx="1.500"/><path fill="currentColor" d="M12 8.500h6.500v7H12z"/>'};
const ji=(k,n=18)=>wIcon(jIc[k]).replace('width="20" height="20"','width="'+n+'" height="'+n+'"');
const jS=()=>chat.pj,jOf=id=>jS().projs.find(p=>p.id===id),jT=id=>jS().tasks.find(t=>t.id===id),jNow=()=>jOf(jS().at),jCan=p=>['마스터','편집자'].includes(p?.mem.me),jSee=p=>!!p.mem.me||p.kind==='공개';
const jDate=d=>{if(!d)return '';const [m,n]=d.split('-').map(Number);return m+'. '+n+'. ('+'일월화수목금토'[new Date(2026,m-1,n).getDay()]+')'};
const jAv=(id,s='')=>'<i class="w-av pj-av '+id+s+'" aria-hidden="true">'+jP[id].n[0]+'</i>',jSq=c=>'<i class="pj-sq" style="background:'+c+'"></i>',jLock=p=>p.kind==='보안'?'<span class="lk" title="보안 프로젝트">'+ji('lock',14)+'</span>':'';
const jTag=(p,f,v)=>v?'<em class="pj-tag" style="background:'+jCols[f.o.indexOf(v)%6]+'">'+html(v)+'</em>':'-';
const jRing=t=>'<button type="button" class="pj-ok'+(t.done?' on':'')+'" data-w="j-done" data-v="'+t.id+'" aria-label="'+html(t.t)+(t.done?' 완료됨':' 완료로 표시')+'" aria-pressed="'+t.done+'"></button>';
const jB=(k,v,l,b,cls='')=>wBtn('j-pop',l,b,cls+(jS().pop?.k===k&&jS().pop.id===v?' act':''),k+(v?'|'+v:''));
/* --- 왼쪽 막대와 펼침 목록 --- */
const jRail=()=>{const s=jS(),r=(k,i,l,on)=>'<button type="button" class="'+(on?'on':'')+'" data-w="j-nav" data-v="'+k+'" aria-pressed="'+!!on+'">'+ji(i,20)+'<span>'+l+'</span></button>';return '<nav class="pj-rail" aria-label="프로젝트 메뉴">'+jB('plus','','새로 만들기',wi('plus1'),'pj-plus')+r('space','planet','모든<br>스페이스',['space','one'].includes(s.nav)&&!s.fly)+r('join','pad','참여 중<br>프로젝트',s.fly)+r('mine','my','내 업무',s.nav==='mine'&&!s.fly)+r('fav','star','즐겨찾기',s.nav==='fav'&&!s.fly)+'</nav>'};
const jFly=()=>'<div class="pj-fly" role="group" aria-label="참여 중 프로젝트">'+jS().projs.filter(p=>p.mem.me).map(p=>'<button type="button" class="'+(jS().nav==='proj'&&jS().at===p.id?'on':'')+'" data-w="j-proj" data-v="'+p.id+'">'+jSq(p.c)+'<span>'+html(p.n)+'</span>'+jLock(p)+'</button>').join('')+'</div>';
/* --- 보이는 업무 --- */
const jGrpN={cat:'카테고리',done:'완료 상태',who:'담당자'},jGrpT=k=>jGrpN[k]||jNow().fs.find(f=>f.id===k)?.n||'카테고리';
function jRows(){
 const s=jS(),p=jNow(),q=wNorm(s.q);let l=s.tasks.filter(t=>t.p===p.id);
 if(q)l=l.filter(t=>wNorm(t.t).includes(q)||t.who.some(w=>wNorm(jP[w].n).includes(q))||Object.values(t.x).some(v=>v&&wNorm(v).includes(q)));
 for(const k of s.quick)l=l.filter({mine:t=>t.who.includes('me'),todo:t=>!t.done,done:t=>t.done,today:t=>t.due==='12-21',week:t=>/^12-2[1-7]$/.test(t.due)}[k]);
 if(s.ff&&s.fv.length)l=l.filter(t=>s.fv.includes(t.x[s.ff]||''));
 const key={t:t=>t.t,who:t=>t.who[0]?jP[t.who[0]].n:'힣',due:t=>t.due?t.due.split('-').map(x=>x.padStart(2,'0')).join(''):'99'}[s.sort];return key?[...l].sort((a,b)=>key(a)<key(b)?-1:key(a)>key(b)?1:0):l;
}
function jGroups(l){const g=jS().grp[jS().tab],f=jNow().fs.find(f=>f.id===g);
 if(g==='done')return [['업무 미완료',l.filter(t=>!t.done)],['업무 완료',l.filter(t=>t.done)]];
 if(g==='who')return [...new Set(l.flatMap(t=>t.who))].map(w=>[jP[w].n,l.filter(t=>t.who.includes(w))]).concat([['담당자 없음',l.filter(t=>!t.who.length)]]);
 if(f)return [...f.o.map(o=>[jTag(jNow(),f,o),l.filter(t=>t.x[f.id]===o),{[f.id]:o}]),...(l.some(t=>!t.x[f.id])?[['없음',l.filter(t=>!t.x[f.id])]]:[])];
 return [['',l]]}
const jName=t=>'<button type="button" class="nm" data-w="j-open" data-v="'+t.id+'">'+wMark(t.t,jS().q)+'</button>'+(t.cm.length?'<span class="c">'+nCm+t.cm.length+'</span>':'')+(t.f.length?'<span class="c">'+wi('clip')+t.f.length+'</span>':'');
const jWho=(t,lab=true)=>jB('who',t.id,t.t+' 담당자',t.who.length?t.who.map(w=>jAv(w)).join('')+(lab&&t.who.length===1?'<span>'+jP[t.who[0]].n+'</span>':''):'<i class="pj-em">'+ji('man',14)+'</i>','cell'),jDue=t=>jB('due',t.id,t.t+' 기한',t.due?jDate(t.due):'<i class="pj-em">'+ji('day',14)+'</i>','cell'),jCell=(t,f)=>jB('cell',t.id+'|'+f.id,t.t+' '+f.n,jTag(jNow(),f,t.x[f.id]),'cell');
const jNew=(v='')=>jCan(jNow())?'<div class="pj-nw">'+wBtn('j-new','이 묶음에 업무 생성','<b>+</b> 업무 생성','plain',v)+'</div>':'';
function jList(){
 const p=jNow(),l=jRows(),cols='style="--c:'+(p.fs.length?'repeat('+p.fs.length+',var(--w))':'')+'"';
 return jGroups(l).map(([n,g,x])=>(n?'<h2 class="pj-g"><i class="w-caret"></i>'+n+' <small>'+g.length+'</small></h2>':'')+'<div class="pj-r hd" '+cols+'><span class="t">업무 제목</span><span>담당자</span><span>기한</span>'+p.fs.map(f=>'<span>'+html(f.n)+'</span>').join('')+(jCan(p)?jB('addf','','필드 추가','+','plain'):'<span></span>')+'</div>'+g.map(t=>'<div class="pj-r'+(jS().open===t.id?' on':'')+'" '+cols+' data-pj="'+t.id+'"><span class="t">'+jRing(t)+jName(t)+'</span>'+jWho(t)+jDue(t)+p.fs.map(f=>jCell(t,f)).join('')+'<span></span></div>').join('')+(jS().q&&!g.length?'<p class="w-none">검색 결과가 없습니다.</p>':'')+jNew(x?Object.entries(x)[0].join('|'):'')).join('');
}
const jBoard=()=>'<div class="pj-bd">'+jGroups(jRows()).map(([n,g,x])=>'<section aria-label="'+n.replace(/<[^>]+>/g,'')+'"><h2>'+(n||'카테고리 없음')+' <small>'+g.length+'</small></h2>'+g.map(t=>'<article data-pj="'+t.id+'"><p>'+jRing(t)+jName(t)+'</p><p>'+jWho(t,false)+jDue(t)+jNow().fs.map(f=>t.x[f.id]?jCell(t,f):'').join('')+'</p></article>').join('')+jNew(x?Object.entries(x)[0].join('|'):'')+'</section>').join('')+'</div>';
function jTime(){
 const d0=18,n=14,x=d=>{const [m,k]=d.split('-').map(Number);return m<12?-99:k-d0};
 return '<div class="pj-tl"><div class="lf"><header>12월</header>'+jGroups(jRows()).map(([g,l])=>'<h2><i class="w-caret"></i>'+(g||'카테고리 없음')+' <small>'+l.length+'</small></h2>'+l.map(t=>'<p>'+jRing(t)+jName(t)+'</p>').join('')).join('')+'</div><div class="rt" tabindex="0" aria-label="일정 막대"><header>'+[...Array(n)].map((_,i)=>'<span class="'+(d0+i===21?'now':'')+'">'+(d0+i)+'</span>').join('')+'</header>'+jGroups(jRows()).map(([,l])=>'<h2></h2>'+l.map(t=>{const a=x(t.from||t.due||'1-1'),b=t.due?x(t.due):-99;return '<p>'+(b>=0?'<i class="br'+(t.done?' dn':'')+'" style="left:calc('+Math.max(0,a)+'*100%/'+n+');width:calc('+(b-Math.max(0,a)+1)+'*100%/'+n+')" title="'+jDate(t.from||t.due)+' ~ '+jDate(t.due)+'"></i>':'')+'</p>'}).join('')).join('')+'<i class="nw" style="left:calc(3.500*100%/'+n+')"></i></div></div>';
}
/* --- 프로젝트 첫머리 --- */
const jHead=(c,n,p,btns)=>'<div class="pj-h">'+jSq(c)+'<h1>'+html(n)+'</h1>'+(p?wBtn('j-fav',p.fav?'즐겨찾기 해제':'즐겨찾기',ji('star'),'plain'+(p.fav?' on':'')):'<span class="ic">'+ji('star')+'</span>')+wBtn('j-link','링크 복사',ji('link'),'plain')+(p?jB('pm','','더보기',ji('dots'),'plain'):'')+'<span class="r">'+btns+'</span></div>';
function jProj(){
 const s=jS(),p=jNow(),me=p.mem.me,inf=wBtn('j-info','프로젝트 정보',ji('info',20),'plain'+(s.info?' on':''));
 if(!jSee(p))return '<section class="pj-m" aria-label="'+html(p.n)+'">'+jHead(p.c,p.n,p,inf)+'<div class="pj-no">'+ji('lock',56)+'<b>이 프로젝트에 접근 권한이 없습니다.</b><p>프로젝트에 참여해 보세요.</p>'+(p.kind==='보안'?'':wBtn('j-join',p.ask?'참여 요청 중':'참여 요청',p.ask?'참여 요청 중':'참여 요청','pri'+(p.ask?' off':'')))+(p.ask?dGuess('요청한 뒤의 단추 모양은 실제와 다를 수 있습니다.'):'')+'</div></section>'+(s.info?jInfo(p):'');
 const chg=s.dirty,tabs=[['list','list','목록'],['board','brd','보드'],...(p.time?[['time','tl','타임라인']]:[])],nf=s.quick.length+(s.ff&&s.fv.length?1:0);
 return '<section class="pj-m" aria-label="'+html(p.n)+'"><p class="pj-cr">연습학교 업무 <i>/</i> '+PS+'</p>'+jHead(p.c,p.n,p,(me?jCan(p)?wBtn('j-new','업무 생성','업무 생성<i class="w-caret"></i>','pri'):'':wBtn('j-join','참여하기','참여하기','pri'))+inf)+
 '<div class="pj-tabs">'+tabs.map(([k,i,n])=>'<button type="button" class="'+(s.tab===k?'on':'')+'" aria-pressed="'+(s.tab===k)+'" data-w="j-tab" data-v="'+k+'">'+ji(i,16)+n+(s.tab===k?' <i>···</i>':'')+'</button>').join('')+wBtn('etc','뷰 추가','<b>+</b> 뷰 추가','vw')+'</div>'+
 '<div class="pj-f"><span class="up"><i></i>상위 업무 기준</span>'+jB('grp','','그룹','그룹 : '+jGrpT(s.grp[s.tab])+caret)+jB('sort','','정렬','정렬'+(s.sort?' : '+{t:'업무 제목',who:'담당자',due:'마감일'}[s.sort]:'')+caret)+'<span class="fl'+(nf?' on':'')+'">'+jB('flt','','필터','필터'+(nf?' : '+nf:''))+(nf?wBtn('j-fx','필터 해제',wi('x'),'plain'):'')+'</span>'+wBtn('etc','필드 설정','필드 설정'+caret)+'<span class="r">'+(chg&&jCan(p)?wBtn('j-save','뷰 저장','뷰 저장'+caret):'')+'<span class="q"><input id="jq" data-j="qt" type="text" autocomplete="off" aria-label="업무 검색" placeholder="업무 검색" value="'+html(s.qt)+'">'+wBtn('j-find','검색',wi('find'),'plain')+'</span>'+(s.q?wBtn('j-qx','검색 종료',wi('x'),'plain'):'')+'</span></div>'+
 '<div class="pj-b" aria-label="업무">'+(s.tab==='board'?jBoard():s.tab==='time'?jTime():jList())+(me?'':dGuess('참여하지 않은 공개 프로젝트의 단추 배치는 실제와 다를 수 있습니다.'))+'</div></section>'+(s.info?jInfo(p):'');
}
/* --- 프로젝트 정보 --- */
function jInfo(p){
 const s=jS(),m=p.mem.me==='마스터',a=s.add,tabs=['개요','멤버',...(p.mem.me?['활동 내역']:[])],ids=Object.keys(p.mem);
 return '<aside class="pj-i" aria-label="프로젝트 정보"><h2>프로젝트 정보'+wBtn('j-info','프로젝트 정보 닫기',wi('x'),'plain')+'</h2><div class="pj-tabs">'+tabs.map(t=>'<button type="button" class="'+(s.itab===t?'on':'')+'" aria-pressed="'+(s.itab===t)+'" data-w="j-itab" data-v="'+t+'">'+t+'</button>').join('')+'</div>'+(s.itab==='멤버'?
 (m?'<div class="ad"><div class="bx">'+a.l.map(id=>'<span class="ch">'+jAv(id)+jP[id].n+' <small>'+jP[id].d+'</small>'+wBtn('j-unadd',jP[id].n+' 빼기',wi('x'),'plain',id)+'</span>').join('')+'<input id="jMem" data-j="mem" type="text" autocomplete="off" aria-label="추가할 멤버" placeholder="'+(a.l.length?'':'프로젝트 멤버를 추가하세요')+'" value="'+html(a.q)+'">'+(a.l.length?jB('arole','','추가할 멤버의 권한',a.r+caret,'plain rl'):'')+'</div>'+wBtn('j-add','추가','추가','pri'+(a.l.length?'':' off'))+'</div><div id="jSug" class="pj-sg">'+jSug(a.q)+'</div>':'')+
 '<p class="n">멤버 목록 <b>'+ids.length+'</b></p>'+ids.map(id=>'<div class="mm">'+jAv(id)+'<span><b>'+jP[id].n+(id==='me'?' <em>나</em>':'')+'</b><small>'+jP[id].d+'</small></span>'+(m||id==='me'&&p.mem.me?jB('role',id,jP[id].n+' '+jP[id].d+' 권한',p.mem[id]+caret,'plain rl'):'<u>'+p.mem[id]+'</u>')+'</div>').join(''):
 s.itab==='개요'?'<dl><dt>프로젝트 유형</dt><dd>'+p.kind+' 프로젝트</dd><dt>위치</dt><dd>'+PS+'</dd><dt>내 권한</dt><dd>'+(p.mem.me||'없음')+'</dd></dl>'+dGuess('개요의 항목은 실제와 다를 수 있습니다.'):'<p class="n">연습 화면에는 활동 내역이 없습니다.</p>')+'</aside>';
}
const jSug=(q,not=Object.keys(jNow().mem).concat(jS().add.l))=>{const k=wNorm(q);return k.length<2?'':Object.entries(jP).filter(([id,p])=>!not.includes(id)&&wNorm(p.n+p.d).includes(k)).map(([id,p])=>wBtn('j-pick',p.n+' '+p.d,jAv(id)+'<span>'+p.n+'<small>'+p.d+'</small></span>','',id)).join('')||'<p>찾는 멤버가 없습니다.</p>'};
const jPeople=(q,on)=>Object.entries(jP).filter(([,p])=>wNorm(p.n+p.d).includes(wNorm(q))).map(([id,p])=>'<button type="button" class="pp'+(on.includes(id)?' on':'')+'" aria-pressed="'+on.includes(id)+'" data-w="j-who" data-v="'+id+'">'+jAv(id)+'<span>'+p.n+(id==='me'?' (나)':'')+'<small>'+p.d+'</small></span></button>').join('')||'<p>찾는 멤버가 없습니다.</p>';
/* --- 업무 상세 --- */
const jTxt='<svg width="40" height="52" viewBox="0 0 40 52" aria-hidden="true"><path fill="#1889dc" d="M3 0h25l12 12v37a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"/><path fill="#8cc6f0" d="m28 0 12 12H28z"/><path stroke="#fff" stroke-width="3" d="M13 22h14M13 29h14M13 36h9"/></svg>';
function jDetail(t){
 const s=jS(),p=jOf(t.p),ed=jCan(p),r=(i,h,c='')=>'<div class="rw '+c+'">'+(i?ji(i):'<span></span>')+'<div>'+h+'</div></div>',field='<p>'+ji('box',14)+'카테고리<span>-</span></p>';
 return '<aside class="pj-dt" aria-label="업무 상세"><header>'+wBtn('j-done',t.done?'완료됨':'완료로 표시','<i class="pj-ok'+(t.done?' on':'')+'"></i>'+(t.done?'완료됨':'완료로 표시'),'st'+(t.done?' on':''),t.id)+'<span>'+wBtn('etc','즐겨찾기',ji('star'),'plain')+wBtn('j-link','링크 복사',ji('link'),'plain')+wBtn('etc','레이아웃',ji('lay'),'plain')+wBtn('etc','더보기','···','plain')+wBtn('j-shut','업무 닫기',wi('x'),'plain')+'</span></header><div class="pj-ds">'+
 '<input id="jTitle" class="ti" data-j="title" maxlength="500" autocomplete="off" aria-label="업무 제목" value="'+html(t.t)+'"'+(ed?'':' readonly')+'>'+
 r('man',t.who.map(w=>'<span class="ch" data-pw="'+w+'">'+jAv(w)+jP[w].n+' <small>'+jP[w].d+'</small>'+(ed?wBtn('j-unwho',jP[w].n+' '+jP[w].d+' 담당자 제외',wi('x'),'plain',w):'')+'</span>').join('')+(ed?t.who.length?jB('who',t.id,'담당자 추가','담당자','pl'):jB('who',t.id,'담당자 추가','담당자 추가','gr')+wBtn('j-me','나에게 할당','나에게 할당','pl'):''))+
 r('day',ed?jB('due',t.id,'기한',t.due?jDate(t.due):'기한 추가',t.due?'gr dk':'gr'):jDate(t.due)||'-')+
 r('pad','<span class="pc">'+jSq(p.c)+html(p.n)+' ···</span>'+(ed?wBtn('etc','프로젝트 추가','프로젝트','pl'):'')+'<div class="bx">'+field+p.fs.map(f=>'<p>'+ji('box',14)+html(f.n)+'<span>'+jB('cell',t.id+'|'+f.id,f.n,jTag(p,f,t.x[f.id]),'cell')+'</span></p>').join('')+'</div>')+
 (t.who.includes('me')?r('my','<div class="bx">'+field+'</div>'):'')+
 r('doc','<textarea id="jBody" data-j="body" rows="'+(t.body.length>44?2:1)+'" aria-label="내용" placeholder="내용 쓰기(\'/\'를 입력하면 서식 기능을 사용할 수 있습니다.)"'+(ed?'':' readonly')+'>'+html(t.body)+'</textarea>')+
 r('sub',wBtn('etc','하위 업무 생성','하위 업무 생성','gr'))+
 '<div class="rw">'+wi('clip')+'<div>'+(t.f.length?'<small>첨부파일 '+t.f.length+'개</small><div class="fs">'+t.f.map(f=>'<button type="button" class="pj-fi" data-w="j-file" data-v="'+f+'">'+(FI[f]?fPdf(40,52):jTxt)+'<span>'+f+'</span></button>').join('')+wBtn('j-att','파일 추가','+','ps')+'</div>':wBtn('j-att','파일 추가','파일 추가','gr'))+'</div></div>'+
 r('page',t.rel.map(id=>{const x=jT(id);return '<span class="re">'+wBtn('j-go',x.t+' 열기',ji('ok',16)+html(x.t),'',id)+wBtn('j-unrel',x.t+' 연결 빼기',wi('x'),'plain',id)+'</span>'}).join('')+jB('rel',t.id,'관련 리소스 추가',(t.rel.length?'+ ':'')+'관련 리소스 추가','gr'))+
 '<div class="pj-tabs"><button type="button" class="'+(s.ctab?'':'on')+'" aria-pressed="'+!s.ctab+'" data-w="j-ctab" data-v="0">댓글'+(t.cm.length?' '+t.cm.length:'')+'</button><button type="button" class="'+(s.ctab?'on':'')+'" aria-pressed="'+!!s.ctab+'" data-w="j-ctab" data-v="1">활동 내역</button></div>'+(s.ctab?'<p class="nc">연습 화면에는 활동 내역이 없습니다.</p>':t.cm.map(c=>'<div class="cm">'+jAv(c.by)+'<div><b>'+jP[c.by].n+'</b> <small>'+c.at+'</small><p>'+html(c.t)+'</p><small>답글 쓰기</small></div></div>').join('')||'<p class="nc">댓글이 없습니다.</p>')+
 '</div>'+(p.mem.me&&p.mem.me!=='뷰어'?'<footer><textarea id="jCom" data-j="com" rows="1" maxlength="1000" aria-label="댓글" placeholder="댓글 쓰기(\'/\'를 입력하면 서식 기능을 사용할 수 있습니다.)">'+html(s.com)+'</textarea>'+wBtn('j-com','댓글 등록','등록','pri'+(s.com.trim()?'':' off'))+'</footer>':'')+'</aside>';
}
/* --- 스페이스, 내 업무, 즐겨찾기 --- */
const jTable=(h,l)=>'<div class="pj-sr hd"><span>'+h+'</span><span>내 권한</span><span>진척률</span><span>시작일</span><span>마감일</span><span>진행 상태</span></div>'+l.map(p=>{const k=jS().tasks.filter(t=>t.p===p.id),n=k.length?Math.round(k.filter(t=>t.done).length/k.length*100):0;return '<div class="pj-sr"><button type="button" class="nm" data-w="j-proj" data-v="'+p.id+'">'+jSq(p.c)+html(p.n)+'</button><span>'+(p.mem.me||'-')+'</span><span><i class="pg"><i style="width:'+n+'%"></i></i>'+n+'%</span><span>-</span><span>-</span><span>-</span></div>'}).join('');
function jOther(){
 const s=jS();
 if(s.nav==='space')return '<section class="pj-m" aria-label="모든 스페이스"><div class="pj-h"><h1>모든 스페이스</h1></div><div class="pj-cards">'+[['s1',PS,'교사 C',s.projs.filter(p=>p.mem.me).length],['s2','[가상] 행정 업무','교사 D',0]].map(([k,n,m,c])=>'<button type="button" data-w="j-space" data-v="'+k+'">'+jSq('#3b3f46')+'<b>'+n+'</b><small>마스터 '+m+'</small><small>참여 중 프로젝트 '+c+'</small></button>').join('')+'</div>'+dGuess('스페이스 카드의 모습은 실제와 다를 수 있습니다. 항목은 공식 도움말을 따랐습니다.')+'</section>';
 if(s.nav==='one'){const l=s.projs.filter(p=>p.sp===s.sp&&(p.kind!=='보안'||p.mem.me));return '<section class="pj-m" aria-label="스페이스">'+jHead('#3b3f46',s.sp==='s1'?PS:'[가상] 행정 업무',null,wBtn('etc','폴더 생성','폴더 생성')+jB('newp','','프로젝트 생성','프로젝트 생성','pri')+'<span class="ic">'+ji('info',20)+'</span>')+'<div class="pj-f">'+wBtn('etc','정렬','정렬'+caret)+wBtn('etc','필터','필터')+'</div><div class="pj-b" aria-label="프로젝트 목록">'+jTable('프로젝트명',l.filter(p=>p.kind!=='보안'))+(l.length?'':'<p class="w-none">프로젝트가 없습니다.</p>')+'<div class="gap"></div>'+jTable('보안 프로젝트명',l.filter(p=>p.kind==='보안'))+'</div></section>'}
 if(s.nav==='fav'){const l=s.projs.filter(p=>p.fav&&jSee(p));return '<section class="pj-m" aria-label="즐겨찾기"><div class="pj-h"><h1>즐겨찾기</h1></div><div class="pj-b">'+(l.length?jTable('프로젝트명',l):'<p class="w-none">즐겨찾기한 프로젝트가 없습니다.</p>')+dGuess('즐겨찾기 화면의 모습은 실제와 다를 수 있습니다.')+'</div></section>'}
 return '<section class="pj-m" aria-label="내 업무"><div class="pj-h"><h1>내 업무</h1><span class="r">'+wBtn('j-new','업무 생성','업무 생성','pri')+'</span></div><div class="pj-b"><div class="pj-r hd" style="--c:"><span class="t">업무 제목</span><span>프로젝트</span><span>기한</span></div>'+s.tasks.filter(t=>t.who.includes('me')).map(t=>'<div class="pj-r" style="--c:"><span class="t">'+jRing(t)+jName(t)+'</span><span>'+html(jOf(t.p)?.n||'-')+'</span><span>'+(jDate(t.due)||'-')+'</span></div>').join('')+dGuess('내 업무의 모습과 처음 열리는 화면은 실제와 다를 수 있습니다.')+'</div></section>';
}
/* --- 단추 아래 뜨는 상자 --- */
const jM=(w,l)=>l.map(x=>x?'<button type="button" class="'+(x[2]||'')+'" data-w="'+(x[3]||w)+'" data-v="'+x[0]+'">'+x[1]+'</button>':'<hr>').join('');
const jCal=on=>'<div class="cal"><p><b>2026년 12월</b></p><div>'+[...'일월화수목금토'].map(x=>'<u>'+x+'</u>').join('')+[...Array(35)].map((_,i)=>{const n=i-1;return n<1||n>31?'<i></i>':'<button type="button" class="'+(on==='12-'+n?'on':n===21?'td':'')+'" aria-label="12월 '+n+'일" data-w="j-day" data-v="12-'+n+'">'+n+'</button>'}).join('')+'</div>'+wBtn('j-day','기한 없음','기한 없음','no','')+'</div>';
function jPopH(){
 const s=jS(),o=s.pop,p=jNow();if(!o)return '';const [id,fid]=(o.id||'').split('|'),t=o.id==='mk'?s.mk:jT(id);let h='',w=200,H=260,cls='';
 const tick=(on,x)=>'<i class="ck">'+(on?'✓':'')+'</i>'+x;
 if(o.k==='plus'){h=jM('',[['','업무 생성','','j-new'],['','빈 프로젝트로 생성','','j-np']]);H=100}
 else if(o.k==='newp'){h=jM('',[['','+ &nbsp;빈 프로젝트로 생성','','j-np'],['템플릿으로 생성','템플릿으로 생성','','etc'],['AI로 생성','AI로 생성','','etc']]);H=130}
 else if(o.k==='grp')h=jM('j-grp',[...Object.entries(jGrpN),...p.fs.map(f=>[f.id,html(f.n)])].map(([k,n])=>[k,tick(s.grp[s.tab]===k,n)]));
 else if(o.k==='sort')h=jM('j-sort',[['t','업무 제목'],['who','담당자'],['due','마감일'],['','정렬 안 함']].map(([k,n])=>[k,tick(s.sort===k,n)]));
 else if(o.k==='addf'){w=210;H=370;h='<p>커스텀 필드 추가</p>'+jM('j-cf',jTypes.map(x=>[x,ji('box',16)+' '+x]))}
 else if(o.k==='pm'){w=210;H=400;h=jM('etc',[['프로젝트 설정','프로젝트 설정'],['커스텀 필드 설정','커스텀 필드 설정'],['업무 템플릿 설정','업무 템플릿 설정'],0,['외부 캘린더에서 구독','외부 캘린더에서 구독'],['프로젝트 이메일','프로젝트 이메일'],['다른 스페이스로 이동','다른 스페이스로 이동'],...(p.kind==='보안'||!jCan(p)?[]:[['','프로젝트 복제','','j-cp']]),['보관','보관'],0,['프로젝트 삭제','프로젝트 삭제','red','j-del']])}
 else if(o.k==='role'){const me=id==='me',m=p.mem.me==='마스터';h=jM('j-role',[...(m?jRoles.map(r=>[id+'|'+r,tick(p.mem[id]===r,r),p.mem[id]===r?'on':'']).concat(0):[]),[id+'|x',ji('out',16)+' 제외하기','red']]);w=170;H=230}
 else if(o.k==='arole')h=jM('j-arole',jRoles.map(r=>[r,tick(s.add.r===r,r)]));
 else if(o.k==='who'){w=280;H=330;cls=' ps';h='<div class="q"><input id="jWho" data-j="wq" type="text" autocomplete="off" aria-label="담당자 검색" placeholder="이름, 조직 검색" value="'+html(o.q||'')+'"></div><div id="jPpl" class="ls">'+jPeople(o.q||'',t.who)+'</div>'+dGuess('담당자를 고르는 창은 실제와 다를 수 있습니다.')}
 else if(o.k==='due'){w=280;H=360;h=jCal(t.due)}
 else if(o.k==='cell'){const f=jOf(t.p).fs.find(f=>f.id===fid);h=jM('j-cell',[...f.o.map(v=>[id+'|'+fid+'|'+html(v),jTag(p,f,v)]),0,[id+'|'+fid+'|','선택 해제']]);w=170}
 else if(o.k==='rel'){h=jM('',[['',ji('ok',16)+' 관련 업무 추가','','j-relq'],['관련 링크 추가',ji('link',16)+' 관련 링크 추가','','etc']]);H=100;w=190}
 else if(o.k==='relq'){w=400;H=300;cls=' ps';h='<div class="q"><input id="jRel" data-j="rq" type="text" autocomplete="off" aria-label="업무 검색" placeholder="업무 검색" value="'+html(o.q||'')+'">'+wi('find')+'</div><div id="jRels" class="ls">'+jRels(o.q||'')+'</div>'}
 else if(o.k==='pick')h=jM('j-mkp',s.projs.filter(jCan).map(x=>[x.id,jSq(x.c)+' '+html(x.n)])),w=300;
 else if(o.k==='kind'){w=300;h=jM('j-kind',Object.keys(jKinds).map(k=>[k,'<b>'+k+' 프로젝트</b><small>'+jKinds[k]+'</small>','tw']))}
 else if(o.k==='flt'){w=460;H=s.ff?400:270;cls=' ps';const f=p.fs.find(f=>f.id===s.ff);h='<h2>필터</h2><small>빠른 필터</small><div class="qk">'+[['mine','내 담당 업무'],['todo','미완료 업무'],['done','완료된 업무'],['today','오늘 마감'],['week','이번 주 마감']].map(([k,n])=>'<button type="button" class="'+(s.quick.includes(k)?'on':'')+'" aria-pressed="'+s.quick.includes(k)+'" data-w="j-qk" data-v="'+k+'">'+n+'</button>').join('')+'</div>'+(f?'<small>적용된 필터</small><div class="ap"><span class="bx">'+ji('box',14)+html(f.n)+'</span><span class="bx">'+(s.fv.map(v=>v?jTag(p,f,v):'없음').join(' ')||'옵션을 고르세요')+'</span>'+wBtn('j-ffx','조건 삭제',wi('x'),'plain')+'</div><div class="op">'+['',...f.o].map(v=>'<button type="button" role="checkbox" aria-checked="'+s.fv.includes(v)+'" aria-label="'+(v||'없음')+'" data-w="j-fv" data-v="'+html(v)+'"><i class="c-chk'+(s.fv.includes(v)?' on':'')+'"></i>'+(v?jTag(p,f,v):'없음')+'</button>').join('')+'</div>':'')+(o.add?'<div class="op">'+(p.fs.length?p.fs.map(f=>wBtn('j-ff',f.n,ji('box',14)+html(f.n),'',f.id)).join(''):'<p>추가한 커스텀 필드가 없습니다.</p>')+'</div>':f?'':wBtn('j-fadd','필터 추가','필터 추가','fa'))}
 return '<div class="pj-pop'+cls+'" role="group" style="width:'+w+'px;left:max(6px,min('+o.x+'px,calc(100vw - '+(w+8)+'px)));--t:max(44px,min('+o.y+'px,calc(100vh - '+H+'px)));top:var(--t);max-height:calc(100vh - var(--t) - 8px)">'+h+'</div>';
}
const jRels=q=>{const s=jS(),l=s.tasks.filter(t=>t.id!==s.open&&!jT(s.open).rel.includes(t.id)&&jOf(t.p).mem.me&&wNorm(t.t).includes(wNorm(q)));l.sort((a,b)=>(b.t===TB)-(a.t===TB)||(b.p==='p3')-(a.p==='p3'));return '<small>'+(q?'검색 결과':'최근 접근한 업무')+'</small>'+l.slice(0,q?20:5).map(t=>'<button type="button" class="rr" data-w="j-rel" data-v="'+t.id+'">'+html(t.t)+' <span>'+html(jOf(t.p).n)+'</span></button>').join('')};
/* --- 창 --- */
const jDlg=(t,x,b,f,c='')=>'<div class="w-dim"><section class="d-dlg pj-d '+c+'" role="dialog" aria-modal="true" aria-label="'+t+'"><header><b>'+t+'</b>'+wBtn(x,'닫기',wi('x'),'plain')+'</header>'+b+'<footer>'+wBtn(x,'취소','취소')+f+'</footer></section></div>';
function jDialog(){
 if(chat.view!=='proj')return '';const s=jS();
 if(s.win)return fWin2(s);
 if(s.view)return '<div class="w-dim dv-pv" role="dialog" aria-modal="true" aria-label="'+s.view+' 미리보기"><header><b>'+s.view+'</b>'+wBtn('j-vx','미리보기 닫기',wi('x'),'plain')+'</header><div class="pg" tabindex="0"><article>'+(s.view===TF?'<p>[연습] 교실 점검표 (가상 자료)</p><p>교실 A: 점검 완료</p><p>교실 B: 예비 케이블 확인 필요</p>':'<p>가상 자료입니다.</p>')+'</article></div></div>';
 if(s.mk){const m=s.mk,p=jOf(m.p);return '<div class="w-dim"><section class="d-dlg pj-mk" role="dialog" aria-modal="true" aria-label="업무 생성"><div class="tp">'+wBtn('etc','템플릿으로 생성',ji('doc'),'plain')+wBtn('etc','트레이에 담기',ji('out'),'plain')+wBtn('j-mkx','닫기',wi('x'),'plain')+'</div><input id="jNew" class="ti" data-j="new" maxlength="500" autocomplete="off" aria-label="업무 제목" placeholder="업무 제목을 입력하세요" value="'+html(m.t)+'"><div class="pi">'+(m.who.map(w=>'<span class="ch">'+jAv(w)+jP[w].n+' <small>'+jP[w].d+'</small>'+wBtn('j-unwho',jP[w].n+' 담당자 제외',wi('x'),'plain',w)+'</span>').join(''))+'<span class="pr">'+jB('who','mk','담당자 추가',ji('man'),'')+wBtn('j-me','나에게 할당',ji('me'))+'</span>'+jB('due','mk','기한',m.due?ji('day')+' '+jDate(m.due):ji('day'),'du')+'</div><small>프로젝트</small><p>'+(p?'<span class="pc">'+jSq(p.c)+html(p.n)+' '+jLock(p)+' ···</span>':jB('pick','','프로젝트 선택','프로젝트 선택'+caret,'du'))+'</p>'+(p?'<div class="bx"><p>'+ji('box',14)+'카테고리<span>-</span></p></div>':'')+'<small>내용</small><textarea id="jNb" data-j="nb" rows="2" aria-label="내용" placeholder="내용 쓰기(\'/\'를 입력하면 서식 기능을 사용할 수 있습니다.)">'+html(m.body)+'</textarea>'+m.f.map(f=>'<p class="n-f">'+fPdf(16,16)+f+wBtn('j-unf','첨부 파일 빼기',wi('x'),'plain')+'</p>').join('')+'<footer><span>'+wBtn('etc','하위 업무',ji('sub'),'plain')+wBtn('j-att','파일 첨부',wi('clip'),'plain')+wBtn('etc','관련 리소스',ji('page'),'plain')+'</span>'+wBtn('j-mkx','취소','취소')+wBtn('j-mk','생성','생성','pri'+(m.t.trim()?'':' off'))+'</footer></section></div>'}
 if(s.np){const m=s.np;return jDlg('프로젝트 생성','j-npx','<small>색상 및 프로젝트명</small><div class="nl"><i class="sq" style="background:#0c8bff"></i><input id="jNp" data-j="np" maxlength="100" autocomplete="off" aria-label="프로젝트명" placeholder="프로젝트명을 입력하세요" value="'+html(m.n)+'"></div><small>프로젝트 위치</small><div class="fk">'+jSq('#3b3f46')+(s.nav==='one'&&s.sp==='s2'?'[가상] 행정 업무':PS)+'</div><small>프로젝트 유형</small>'+jB('kind','','프로젝트 유형',m.k+' 프로젝트'+caret,'fk')+dGuess('처음 정해져 있는 유형은 실제와 다를 수 있습니다.'),wBtn('j-npo','확인','확인','pri'))}
 if(s.cp){const m=s.cp,g=(k,t,l)=>'<p class="tg">'+t+' <button type="button" role="switch" aria-checked="'+m[k]+'" aria-label="'+t+'" class="pj-sw'+(m[k]?' on':'')+'" data-w="j-ct" data-v="'+k+'"><i></i></button></p><div class="bx'+(m[k]?'':' off')+'">'+l.map(x=>'<button type="button" role="checkbox" aria-checked="'+(m[k]&&!m.no.includes(x))+'" data-w="j-cc" data-v="'+x+'"'+(m[k]?'':' disabled')+'><i class="c-chk'+(m[k]&&!m.no.includes(x)?' on':'')+'"></i>'+x+'</button>').join('')+'</div>';return jDlg('프로젝트 복제','j-cpx','<small>프로젝트명</small><input id="jCp" data-j="cp" maxlength="100" autocomplete="off" aria-label="프로젝트명" value="'+html(m.n)+'"><small>프로젝트 위치</small><div class="fk">'+jSq('#3b3f46')+PS+'</div><small>복제 범위</small>'+g('set','프로젝트 설정',['프로젝트 정보','프로젝트 멤버','프로젝트 커스텀 필드','프로젝트 뷰'])+g('job','프로젝트 업무',['담당자','기한','업무별 커스텀 필드 값','업무 내용','하위 업무','관련 리소스','첨부파일']),wBtn('j-cpo','확인','확인','pri'),'cp')}
 if(s.cf){const m=s.cf;return jDlg('커스텀 필드 추가','j-cfx','<div class="two"><div><small>필드명</small><input id="jFn" data-j="fn" maxlength="50" autocomplete="off" aria-label="필드명" value="'+html(m.n)+'"></div><div><small>필드 유형</small><div class="fk">단일 선택</div></div></div><small>필드 옵션</small>'+m.o.map((o,i)=>'<div class="oi"><i class="pj-sq" style="background:'+['#f4c6cf','#fbd3c4','#fbe58a','#bfe5c8','#bcd4f8','#d8c8f6'][i%6]+'"></i><input id="jO'+i+'" data-j="fo" data-i="'+i+'" maxlength="50" autocomplete="off" aria-label="옵션 '+(i+1)+'" placeholder="옵션명" value="'+html(o)+'">'+wBtn('j-ox','옵션 '+(i+1)+' 삭제',wi('x'),'plain',''+i)+'</div>').join('')+wBtn('j-oa','옵션 추가','+ 옵션 추가','oa')+dGuess('옵션을 추가하는 단추의 자리는 실제와 다를 수 있습니다.'),wBtn('j-cfo','확인','확인','pri'),'cf')}
 return '';
}
/* 창이 열려 있으면 상자를 창 안에 넣는다. 창 밖은 눌리지 않기 때문이다 */
const jTop=()=>{if(chat.view!=='proj')return '';const d=jDialog(),q=jPopH();return d?d.replace(/<\/div>$/,()=>q+'</div>'):q};
function renderProj(){const s=jS();s.stale=false;return '<div class="w-body pj">'+jRail()+'<div class="pj-w">'+(s.nav==='proj'?jProj():jOther())+(s.open&&jT(s.open)?jDetail(jT(s.open)):'')+(s.fly?jFly():'')+'</div></div>'}
/* --- 움직임 --- */
const jGo=id=>{const s=jS();Object.assign(s,{nav:'proj',at:id,tab:'list',fly:false,open:'',info:!jSee(jOf(id))&&innerWidth>1100,itab:'멤버',grp:{list:'cat',board:'done',time:'done'},sort:'',quick:[],ff:'',fv:[],q:'',qt:'',dirty:false,add:{q:'',l:[],r:'편집자'}});s.did.seen[id]=true};
const jShow=id=>{const s=jS();Object.assign(s,{open:id,com:'',ctab:0,info:false});s.did['o_'+id]=true;render();const d=main.querySelector('.pj-ds');if(d)d.scrollTop=0};
const jEsc=()=>{if(chat.view!=='proj')return false;const s=jS();for(const k of ['pop','win','view','mk','np','cp','cf','open','fly','info'])if(s[k]){s[k]=['fly','info'].includes(k)?false:['view','open'].includes(k)?'':null;render();return true}return false};
const jLast=(p,id)=>p.mem[id]==='마스터'&&Object.values(p.mem).filter(r=>r==='마스터').length===1;
const jFit=(q,h)=>{const e=main.querySelector(q);if(e)e.innerHTML=h};
let jWait=0;
document.addEventListener('input',e=>{const k=e.target.dataset?.j,s=chat?.pj;if(!k||page!=='works')return;const v=e.target.value,off=(w,x)=>main.querySelector('[data-w='+w+']')?.classList.toggle('off',!x.trim());
 if(k==='qt')s.qt=v;else if(k==='title'){if(v.trim())jT(s.open).t=v}else if(k==='body')jT(s.open).body=v;else if(k==='com'){s.com=v;off('j-com',v)}else if(k==='new'){s.mk.t=v;off('j-mk',v)}else if(k==='nb')s.mk.body=v;else if(k==='np')s.np.n=v;else if(k==='cp')s.cp.n=v;else if(k==='fn')s.cf.n=v;else if(k==='fo')s.cf.o[+e.target.dataset.i]=v;
 else if(k==='mem'){s.add.q=v;jFit('#jSug',jSug(v))}else if(k==='wq'){s.pop.q=v;jFit('#jPpl',jPeople(v,(s.pop.id==='mk'?s.mk:jT(s.pop.id)).who))}else if(k==='rq'){s.pop.q=v;jFit('#jRels',jRels(v))}
 clearTimeout(jWait);const c=chat;jWait=setTimeout(()=>{if(chat===c&&page==='works')onWorks()},800)});
document.addEventListener('keydown',e=>{if(page!=='works'||!overlay.hidden||e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return;const o=/^jO\d+$/.test(e.target.id),w=o?'j-oa':{jq:'j-find',jCom:'j-com',jNp:'j-npo',jCp:'j-cpo',jNew:'j-mk',jTitle:'blur'}[e.target.id];if(w){e.preventDefault();if(w==='blur')render();else wProjClick(w,'');onWorks()}});
/* 상자 밖을 누르면 상자를 닫는다. 닫기만 한 경우에는 마지막에 다시 그린다 */
document.addEventListener('click',e=>{const s=chat?.pj;if(page!=='works'||chat.view!=='proj'||!overlay.hidden)return;s.was=null;if(e.target.closest('#trailPanel,.training,#guide'))return;if(s.pop&&!e.target.closest('.pj-pop')){s.was=s.pop;s.pop=null;s.stale=true}if(s.fly&&!e.target.closest('.pj-fly,.pj-rail')){s.fly=false;s.stale=true}},true);
document.addEventListener('click',()=>{if(page==='works'&&chat?.view==='proj'&&chat.pj.stale){render();onWorks()}});
function wProjClick(w,v){
 const s=jS(),p=jNow(),foc=q=>main.querySelector(q)?.focus({preventScroll:true}),cur=()=>s.mk||jT(s.open),pop=(k,id,b)=>{s.pop={k,id,x:Math.round(b.left),y:Math.round(b.bottom+4)}};
 if(w==='j-pop'){const i=v.indexOf('|'),k=i<0?v:v.slice(0,i),id=i<0?'':v.slice(i+1);if(s.was?.k===k&&s.was.id===id){render();return}
  if(['who','due','cell'].includes(k)&&id!=='mk'&&!jCan(jOf(jT(id.split('|')[0]).p))){render();notify('편집자 이상의 권한이 있어야 바꿀 수 있습니다.');return}
  const l=[...main.querySelectorAll('[data-w=j-pop]')].filter(x=>x.dataset.v===v);pop(k,id,(l.find(x=>x===document.activeElement)||l.at(-1)).getBoundingClientRect());render();foc('.pj-pop input,.pj-pop button')}
 else if(w==='j-nav'){if(v==='join')s.fly=!s.fly;else{s.fly=false;s.open='';s.info=false;s.nav=v;s.did[v]=true}render()}
 else if(w==='j-space'){s.nav='one';s.sp=v;render()}
 else if(w==='j-proj'){jGo(v);render()}
 else if(w==='j-tab'){s.tab=v;s.did[v]=true;s.open='';render()}
 else if(w==='j-open'||w==='j-go'){if(w==='j-go'){const from=s.open;s.did['g_'+from+'_'+v]=true;if(jT(v).p!==s.at&&s.nav==='proj'){jGo(jT(v).p)}}jShow(v);foc('.pj-dt .st')}
 else if(w==='j-shut'){s.open='';render()}
 else if(w==='j-done'){const t=jT(v);if(!jCan(jOf(t.p))){notify('편집자 이상의 권한이 있어야 바꿀 수 있습니다.');return}t.done=!t.done;render()}
 else if(w==='j-info'){s.info=!s.info;s.open='';render()}
 else if(w==='j-itab'){s.itab=v;render()}
 else if(w==='j-ctab'){s.ctab=+v;render()}
 else if(w==='j-fav'){p.fav=!p.fav;render();notify(p.fav?'즐겨찾기에 추가했습니다.':'즐겨찾기에서 뺐습니다.')}
 else if(w==='j-link')notify('연습 화면에서는 링크를 복사하지 않습니다.');
 else if(w==='j-del')notify('연습 화면에서는 프로젝트를 삭제하지 않습니다. 실제로 삭제하면 안에 있는 업무도 함께 휴지통으로 갑니다.');
 else if(w==='j-grp'){s.grp[s.tab]=v;s.dirty=true;s.pop=null;render()}
 else if(w==='j-sort'){s.sort=v;s.dirty=true;s.pop=null;render()}
 else if(w==='j-save'){s.dirty=false;s.did.saved=true;render();notify('뷰를 저장했습니다. 모든 멤버에게 이 화면으로 보입니다.')}
 else if(w==='j-qk'){s.quick=s.quick.includes(v)?s.quick.filter(x=>x!==v):[...s.quick,v];s.dirty=true;render()}
 else if(w==='j-fadd'){s.pop.add=true;render()}
 else if(w==='j-ff'){s.ff=v;s.fv=[];s.pop.add=false;render()}
 else if(w==='j-fv'){s.fv=s.fv.includes(v)?s.fv.filter(x=>x!==v):[...s.fv,v];s.dirty=true;render()}
 else if(w==='j-ffx'){s.ff='';s.fv=[];render()}
 else if(w==='j-fx'){s.quick=[];s.ff='';s.fv=[];s.did.clear=true;render()}
 else if(w==='j-find'){s.q=s.qt.trim();if(!s.q)notify('찾을 말을 입력하세요.');else s.did.q=s.q;render()}
 else if(w==='j-qx'){s.q=s.qt='';render()}
 else if(w==='j-new'){const x=v?v.split('|'):null;s.pop=null;s.mk={t:'',who:[],due:'',body:'',f:[],x:x?{[x[0]]:x[1]}:{},p:s.nav==='proj'?p.id:''};render();foc('#jNew')}
 else if(w==='j-mkp'){s.mk.p=v;s.pop=null;render()}
 else if(w==='j-mkx'){s.mk=null;render()}
 else if(w==='j-mk'){const m=s.mk;if(!m.t.trim()){notify('업무 제목을 입력하세요.');foc('#jNew');return}if(!m.p&&!m.who.length){notify('담당자나 프로젝트를 정하세요.');return}s.tasks.push({id:'n'+ ++s.seq,p:m.p||'p1',t:m.t.trim(),done:false,who:m.who,from:'',due:m.due,body:m.body.trim(),f:m.f,cm:[],rel:[],x:m.x,mine:true});s.mk=null;render();notify('업무를 생성했습니다.')}
 else if(w==='j-who'){const t=s.pop.id==='mk'?s.mk:jT(s.pop.id);t.who=t.who.includes(v)?t.who.filter(x=>x!==v):[...t.who,v];render()}
 else if(w==='j-me'){const t=cur();if(!t.who.includes('me'))t.who.push('me');render()}
 else if(w==='j-unwho'){const t=cur();t.who=t.who.filter(x=>x!==v);render()}
 else if(w==='j-day'){const t=s.pop.id==='mk'?s.mk:jT(s.pop.id);t.due=v;t.from='';s.pop=null;render()}
 else if(w==='j-cell'){const [id,f,...o]=v.split('|');jT(id).x[f]=o.join('|');s.pop=null;render()}
 else if(w==='j-att'){s.win={on:''};render()}
 else if(w==='win-at'){s.win.on=v;render()}
 else if(w==='win-x'){s.win=null;render()}
 else if(w==='win-ok'){if(!s.win.on){notify('첨부할 파일을 선택하세요.');return}const t=cur();if(!t.f.includes(s.win.on))t.f.push(s.win.on);s.win=null;render()}
 else if(w==='j-unf'){s.mk.f=[];render()}
 else if(w==='j-file'){s.view=v;s.did.file=s.open;render()}
 else if(w==='j-vx'){s.view='';render()}
 else if(w==='j-relq'){s.pop={...s.pop,k:'relq',q:''};render();foc('#jRel')}
 else if(w==='j-rel'){const t=jT(s.open);t.rel.push(v);jT(v).rel.push(t.id);s.pop=null;render()}
 else if(w==='j-unrel'){const t=jT(s.open);t.rel=t.rel.filter(x=>x!==v);jT(v).rel=jT(v).rel.filter(x=>x!==t.id);render()}
 else if(w==='j-com'){const t=s.com.trim();if(!t){notify('댓글을 입력하세요.');foc('#jCom');return}jT(s.open).cm.push({by:'me',t,at:'방금',mine:true});s.com='';render();foc('#jCom');const d=main.querySelector('.pj-ds');d.scrollTop=d.scrollHeight}
 else if(w==='j-pick'){s.add.l.push(v);s.add.q='';render();foc('#jMem')}
 else if(w==='j-unadd'){s.add.l=s.add.l.filter(x=>x!==v);render()}
 else if(w==='j-arole'){s.add.r=v;s.pop=null;render()}
 else if(w==='j-add'){if(!s.add.l.length){notify('추가할 멤버를 고르세요.');foc('#jMem');return}for(const id of s.add.l)p.mem[id]=s.add.r;s.add={q:'',l:[],r:'편집자'};render();notify('멤버를 추가했습니다.')}
 else if(w==='j-role'){const [id,r]=v.split('|');s.pop=null;if(jLast(p,id)&&r!=='마스터'){render();notify('프로젝트에는 마스터가 한 명 이상 있어야 합니다.');return}if(r==='x'){delete p.mem[id];s.did.left={...s.did.left,[id]:true};if(id==='me'){s.open='';s.info=innerWidth>1100;s.itab='멤버'}render();notify('멤버에서 제외했습니다.')}else{p.mem[id]=r;render()}}
 else if(w==='j-join'){if(p.kind==='공개'){p.mem.me='편집자';s.did.join=p.id;render();notify('프로젝트에 참여했습니다.')}else if(!p.ask){p.ask=true;s.did.join=p.id;render();notify('참여를 요청했습니다. 마스터가 승인하면 볼 수 있습니다.')}}
 else if(w==='j-np'){s.pop=null;s.np={n:'',k:'공개'};render();foc('#jNp')}
 else if(w==='j-kind'){s.np.k=v;s.pop=null;render()}
 else if(w==='j-npx'){s.np=null;render()}
 else if(w==='j-npo'){const m=s.np;if(!m.n.trim()){notify('프로젝트명을 입력하세요.');foc('#jNp');return}const id='q'+ ++s.seq;s.projs.push({id,n:m.n.trim(),c:'#0c8bff',kind:m.k,mem:{me:'마스터'},sp:s.nav==='one'?s.sp:'s1',fs:[],made:true});s.np=null;jGo(id);render();notify('프로젝트를 생성했습니다.')}
 else if(w==='j-cp'){s.pop=null;s.cp={n:p.n,set:true,job:true,no:[]};render();foc('#jCp')}
 else if(w==='j-ct'){s.cp[v]=!s.cp[v];render()}
 else if(w==='j-cc'){s.cp.no=s.cp.no.includes(v)?s.cp.no.filter(x=>x!==v):[...s.cp.no,v];render()}
 else if(w==='j-cpx'){s.cp=null;render()}
 else if(w==='j-cpo'){const m=s.cp,has=x=>!m.no.includes(x);if(!m.n.trim()){notify('프로젝트명을 입력하세요.');foc('#jCp');return}const id='q'+ ++s.seq,fs=m.set&&has('프로젝트 커스텀 필드');s.projs.push({id,n:m.n.trim(),c:p.c,kind:p.kind,time:p.time,mem:m.set&&has('프로젝트 멤버')?{...p.mem,me:'마스터'}:{me:'마스터'},sp:p.sp,fs:fs?structuredClone(p.fs):[],copy:true,job:m.job});
  if(m.job)for(const t of s.tasks.filter(t=>t.p===p.id))s.tasks.push({...structuredClone(t),id:'n'+ ++s.seq,p:id,cm:[],rel:[],who:has('담당자')?[...t.who]:[],due:has('기한')?t.due:'',from:has('기한')?t.from:'',body:has('업무 내용')?t.body:'',f:has('첨부파일')?[...t.f]:[],x:fs&&has('업무별 커스텀 필드 값')?{...t.x}:{}});
  s.cp=null;jGo(id);render();notify('프로젝트를 복제했습니다.')}
 else if(w==='j-cf'){s.pop=null;if(v!=='단일 선택'){render();notify('이 연습에서는 단일 선택만 만들 수 있습니다.');return}s.cf={n:'',o:['']};render();foc('#jFn')}
 else if(w==='j-oa'){if(s.cf.o.some(o=>!o.trim())){notify('빈 옵션에 이름을 먼저 쓰세요.');foc('#jO'+s.cf.o.findIndex(o=>!o.trim()));return}s.cf.o.push('');render();foc('#jO'+(s.cf.o.length-1))}
 else if(w==='j-ox'){if(s.cf.o.length>1)s.cf.o.splice(+v,1);else s.cf.o=[''];render()}
 else if(w==='j-cfx'){s.cf=null;render()}
 else if(w==='j-cfo'){const m=s.cf,o=m.o.map(x=>x.trim()).filter(Boolean);if(!m.n.trim()){notify('필드명을 입력하세요.');foc('#jFn');return}if(!o.length||new Set(o).size!==o.length){notify(o.length?'같은 이름의 옵션이 있습니다.':'옵션을 하나 이상 쓰세요.');return}if(p.fs.some(f=>f.n===m.n.trim())){notify('같은 이름의 필드가 이미 있습니다.');return}p.fs.push({id:'f'+ ++s.seq,n:m.n.trim(),o});s.cf=null;render()}
}
