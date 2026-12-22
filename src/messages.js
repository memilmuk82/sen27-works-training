/* ===== 교사·학생 메시지 화면. 모든 이름과 대화는 가상이며 새로고침하면 사라진다. ===== */
const wIcon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const wI={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',plus1:'<path d="M12 4v16M4 12h16"/>',find:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',
 home:'<path d="m4 11 8-7 8 7v9h-5v-5H9v5H4z"/>',chat:'<path d="M12 4c5 0 9 3 9 7.5S17 19 12 19c-1 0-2-.1-3-.4L4.5 21l.8-4.200C3.8 15.5 3 13.6 3 11.5 3 7 7 4 12 4z"/><path d="M8 11.500h.01M12 11.500h.01M16 11.500h.01" stroke-width="2.6"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M8 3v4M16 3v4"/>',board:'<rect x="5" y="4" width="14" height="17" rx="1"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',drive:'<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.5 8-4.500M12 12v9"/>',task:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',survey:'<rect x="5" y="4" width="14" height="17" rx="1"/><path d="m8 10 1.5 1.500L12 9M14 10h2M8 16h8"/>',project:'<path d="m12 3 9 9-9 9-9-9z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',book:'<rect x="5" y="3" width="14" height="18" rx="1"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c.5-2.5 7.5-2.5 8 0"/>',apps:'<path d="M9 6a2.5 2.5 0 0 1 5 0h4v5a2.5 2.5 0 0 1 0 5v4H5v-5a2 2 0 0 0 0-4V6z"/>',
 grid:'<path d="M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01" stroke-width="3.6"/>',bell:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 1.500h-15zM10 21h4"/>',org:'<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 8.500V12M6 15.500V12h12v3.5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.5 2.300c-.7.3-1 .8-1 1.700M12 17h.01"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="m10.200 3-.600 2.600-1.800 1-2.500-.800-1.800 3.100 1.900 1.900v2.400l-1.900 1.900 1.800 3.100 2.500-.800 1.800 1 .600 2.600h3.600l.600-2.600 1.800-1 2.500.800 1.800-3.100-1.900-1.900v-2.400l1.900-1.900-1.800-3.100-2.500.800-1.800-1-.600-2.600z"/>',
 more:'<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="3.4"/>',side:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M15 4v16M8 9.500l3 2.5-3 2.500z"/>',plus:'<circle cx="12" cy="12" r="12" fill="#dadde0" stroke="none"/><path d="M12 6v12M6 12h12"/>',clip:'<path d="m19 11-8 8a5 5 0 0 1-7-7l9-9a3.3 3.3 0 0 1 5 5l-9 9a1.5 1.5 0 0 1-2.2-2.200l8-8"/>',pic:'<path d="M11 21.500H4.500a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2V11M3 15.500l5.500-5.500 8 7M16 7.500h.010"/><path stroke-width="4.500" stroke-linecap="butt" d="m14.500 21 7.500-7"/>',face:'<circle cx="12" cy="12" r="9.700"/><path d="M8 13.500h8c0 4.500-8 4.500-8 0zM8.700 9.500h.010M15.300 9.500h.010"/>',people:'<circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.3"/><path d="M3.5 19c.5-6 10.5-6 11 0zM16 14c2.5 0 4 1.6 4.5 4h-3"/>',sort:'<path d="M7.500 4v16M3.500 16l4 4 4-4M16.500 20V4M12.500 8l4-4 4 4"/>',redo:'<path d="M19 9a8 8 0 1 0 .800 4.500M19.500 4v5h-5"/>',flt:'<path d="M7 3v12M7 19v2M17 3v2M17 9v12"/><circle cx="7" cy="17" r="2.200"/><circle cx="17" cy="7" r="2.200"/>',clr:'<circle cx="12" cy="12" r="9" fill="#73787f" stroke="none"/><path stroke="#fff" d="m8.800 8.800 6.400 6.400M15.200 8.800l-6.400 6.400"/>',back:'<path d="M9 6 4 11l5 5M4 11h10a6 6 0 0 1 6 6"/>'};
const wi=k=>wIcon(wI[k]);
const wS=(d,n=20)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 20 20" aria-hidden="true">'+d+'</svg>';
/* 상단 막대의 채워진 아이콘 */
const wTop={home:'<path fill="currentColor" d="M10 1.500 1.800 7.700V18.500h5.400v-4.700a2.800 2.800 0 0 1 5.600 0v4.700h5.400V7.700z"/>',chat:'<path fill="currentColor" d="M10 1.800c5 0 9 3.500 9 8s-4 8-9 8c-1.200 0-2.300-.2-3.300-.5L1 18.300l1.300-3.800A7.500 7.500 0 0 1 1 9.800c0-4.500 4-8 9-8z"/><path fill="#1b75bc" d="M5.200 8.900h1.900v1.900H5.200zm3.900 0H11v1.900H9.100zm3.900 0h1.900v1.900H13z"/>',mail:'<path fill="currentColor" d="M1 5.500 3 2h14l2 3.500v12.700H1z"/><path fill="none" stroke="#1b75bc" stroke-width="1.300" d="M3.800 4h12.400M4.500 6.300h11M3.500 6 10 11.500 16.500 6"/>',cal:'<path fill="currentColor" d="M1.500 1.800h17v3h-17zM1.500 6h17v12.300h-17z"/><text x="10" y="15.500" text-anchor="middle" font-size="9" font-weight="600" fill="#1b75bc">31</text>',board:'<rect x="2.200" y="1.500" width="15.600" height="17" rx="1.500" fill="currentColor"/><path stroke="#1b75bc" stroke-width="1.300" d="M5.500 8.500h9M5.500 11.500h9M5.500 14.500h6"/><circle cx="10" cy="4.800" r="1" fill="#1b75bc"/>',drive:'<path fill="currentColor" d="m10 .800 8 4.200-8 4.300-8-4.300zM1.500 6.300l7.800 4.200v8.700l-7.800-4.300zM18.500 6.300l-7.800 4.200v8.700l7.800-4.300z"/>',task:'<circle cx="10" cy="10" r="9" fill="currentColor"/><path fill="none" stroke="#1b75bc" stroke-width="2" d="m5.800 9.800 3 3 5.400-6"/>'};
const wC=(k,n=36)=>'<svg class="w-ci" width="'+n+'" height="'+n+'" viewBox="-18 -18 36 36" aria-hidden="true">'+wColor[k]+'</svg>';
const wColor={
 home:'<path fill="#0b8fff" d="M-1.500-14.500a2.500 2.500 0 0 1 3 0L13-6.500a3 3 0 0 1 1.200 2.400V12a2.500 2.500 0 0 1-2.500 2.500H4.500v-12h-9v12h-7.200A2.500 2.500 0 0 1-14.200 12V-4.100A3 3 0 0 1-13-6.500z"/>',
 chat:'<path fill="#03d160" d="M-15.700 17V-.300A14.500 14.500 0 0 1-1.200-14.800H1.200a14.500 14.500 0 0 1 0 29H-7c-3.500 0-6 1.300-8.700 2.800z"/><path stroke="#fff" stroke-width="4" stroke-linecap="round" d="M-7 0h.010M0 0h.010M7 0h.010"/>',
 mail:'<rect x="-16.500" y="-9" width="33" height="24.500" rx="2.500" fill="#03d160"/><path fill="#04ad58" d="M16.500-3v16a2.500 2.500 0 0 1-2.500 2.500h-1L-1 6z"/><path fill="#e0edf4" d="M-14.200-11.300a2.200 2.200 0 0 1 2.200-2.200h24a2.200 2.200 0 0 1 2.200 2.200v8L0 6.500-14.200-3.300z"/><path stroke="#2aa3ff" stroke-width="1.700" stroke-linecap="round" d="M-8-8H8M-8-3.500H2.500"/>',
 cal:'<rect x="-14.500" y="-13.500" width="29" height="29" rx="2.500" fill="#7e64ff"/><path fill="#5a3fdc" d="M-14.500-6v-5a2.500 2.500 0 0 1 2.500-2.500h24a2.500 2.500 0 0 1 2.500 2.500v5z"/><path stroke="#fff" stroke-width="3.300" stroke-linecap="round" d="M-8.300-9.800h.010M8.300-9.800h.010"/><text x="-.200" y="10" text-anchor="middle" font-size="16" fill="#fff">31</text>',
 board:'<rect x="-13.500" y="-14.500" width="27" height="30" rx="2.500" fill="#ba66fa"/><circle cy="-9.800" r="2" fill="#fff"/><path stroke="#7f29be" stroke-width="1.700" stroke-linecap="round" d="M-8.300-3.300H8.300M-8.300 2.400H8.300M-8.300 8.200H2.700"/>',
 drive:'<path fill="#70f763" d="M0-16.500V0l-14.500-8z"/><path fill="#2ce862" d="M0-16.500 14.500-8 0 0z"/><path fill="#7f57ff" d="M14.500-8V8.500L0 0z"/><path fill="#5f3fff" d="M14.500 8.500 0 16.700V0z"/><path fill="#158cff" d="M-14.500 8.500 0 0v16.700z"/><path fill="#27bdff" d="M-14.500-8 0 0l-14.500 8.500z"/>',
 task:'<circle r="15.800" fill="#7e64ff"/><path fill="none" stroke="#5a2fdc" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" d="M-8-3 0 6 14.700-10.500"/>',
 survey:'<rect x="-12.500" y="-13.500" width="25" height="28" rx="1.500" fill="#fff" stroke="#ba66fa" stroke-width="2.200"/><path fill="#ba66fa" d="M-12.500 12h25v3.500h-25z"/><rect x="-6.600" y="-16" width="13.300" height="5" rx="1" fill="#8536c4"/><path fill="none" stroke="#8536c4" stroke-width="1.900" d="m-4-6.500 4 4.500L5-8.500M-3.600 2H3.600v7H-3.600z"/>',
 project:'<path fill="#0b8fff" d="M-1.800-15.100a2.500 2.500 0 0 1 3.600 0l13.300 13.300a2.500 2.500 0 0 1 0 3.600L1.800 15.100a2.500 2.500 0 0 1-3.600 0L-15.100 1.800a2.500 2.500 0 0 1 0-3.600z"/><path fill="none" stroke="#2c31cf" stroke-width="5" d="M-7.300-2.500 0 4.800 11-6.200"/><path stroke="#7e64ff" stroke-width="5" d="m10.700-5.900 3.500-3.500"/>',
 book:'<path fill="#00a0ab" d="M10-15.700h3.700a2 2 0 0 1 2 2v8H10z"/><path fill="#00829a" d="M10-6.500h5.700V2H10z"/><path fill="#00637f" d="M10 1.500h5.700V5a3 3 0 0 1-2 2.500L10 8.500z"/><rect x="-15.700" y="-15.700" width="27" height="31.500" rx="2.500" fill="#00bfc6"/><path fill="#fff" d="M-2.200-8.800c3 0 4 2.300 3.800 4.900C1.400-1.800.600-.700-.100.200v2.300C2.300 3.700 5.400 4.500 5.400 8.200H-9.800c0-3.700 3.100-4.500 5.500-5.700V.200C-5-.700-5.800-1.800-6-3.900c-.200-2.600.800-4.900 3.800-4.900z"/>',
 apps:'<path fill="#03d160" d="M-12.500-7A2 2 0 0 1-10.500-9h5.300a1.500 1.500 0 0 0 1.300-2.200 4.300 4.300 0 1 1 7.800 0A1.500 1.500 0 0 0 5.200-9h5.300a2 2 0 0 1 2 2v20.700a2 2 0 0 1-2 2h-21a2 2 0 0 1-2-2V8a1.200 1.200 0 0 1 1.800-1 4.300 4.300 0 1 0 0-7.500A1.200 1.200 0 0 1-12.500-1.500z"/>',
 admin:'<circle r="15.800" fill="#7f8494"/><path fill="#fff" d="M0-10.700c3.900 0 5.300 3 5.100 6.300C4.900-1.700 4-.200 2.800 1v3c2.700 1.200 6.900 2.300 7.500 5.800C8.500 12 4 14.500 0 14.500S-8.500 12-10.300 9.800C-9.700 6.300-5.500 5.200-2.800 4V1C-4-.200-4.900-1.700-5.100-4.400c-.200-3.300 1.200-6.300 5.100-6.300z"/>'};
const wPeople='<svg class="w-ppl" viewBox="0 0 40 40" aria-hidden="true"><path fill="#fff" d="M23.500 9.500c4 0 6 2.700 5.700 6.500-.2 2.600-1.200 4.300-2.200 5.300v2.200c3.500 1 6.300 1.900 6.500 6.500H22c0-2.500-1-4.500-3-5.800.500-1 .800-2.200.800-2.200s-1.300-2-1.600-4.900c-.400-4.600 1.500-7.600 5.300-7.600z"/><path fill="#fff" d="M15 9c3 0 4.200 1.200 4.200 1.200-2.700 2.700-2.500 8 .300 11.800v1.700c-1 .5-1.500 1.300-1.500 1.300 2 .8 2.800 2.500 3 5H6.500c.2-4.600 3-5.500 6.500-6.500v-2.200c-1-1-2-2.700-2.200-5.300C10.500 11.700 11.500 9 15 9z"/></svg>';
const NOTICE='[연습] 내일 3교시 수업 장소가 컴퓨터실로 변경되었습니다.',ANSWER='[연습] 확인했습니다.';
const wRooms=who=>who==='교사'?[...fRoom(),{id:'class',name:'3학년 1반',count:15,time:'오후 2:12',last:'[연습] 이번 주 청소 당번을 확인하세요.'},{id:'direct',name:'학생 A',sub:'3학년 1반',av:'학',time:'오후 2:09',last:'[연습] 과제를 제출했습니다.'},{id:'staff',name:'교직원 (연습학교)',count:42,time:'오전 9:20',last:'[연습] 오늘 협의회는 4시입니다.'}]:[{id:'class',name:'3학년 1반',count:15,time:'오후 2:12',last:'[연습] 이번 주 청소 당번을 확인하세요.'},{id:'direct',name:'교사 A',sub:'3학년 1반 담임',av:'교',time:'오후 2:52',last:NOTICE}];
const newChat=(who,app='message',ready=false)=>({who,app,ready,survey:newSurvey(who,ready),board:newBoard(who),cal:newCal(who),todo:newTodo(who,ready),view:ready&&ready!=='view'?app:who==='교사'||app!=='message'?'home':'message',apps:false,room:null,query:'',results:null,menu:null,quote:null,found:false,seen:false,strayed:'',plain:false,drafts:{},fx:newFiles(ready),msgs:{class:[],staff:[],mate:ready==='find'?[fMsg(F0,'오전 11:05',true),fMsg(F1,'오후 2:20',true),{me:true,t:NOTICE,at:'오후 2:21',read:true}]:ready==='file'?[{t:'[연습] 회의안을 보내 주세요.',at:'오후 2:20'}]:[],direct:who==='교사'?[]:[{t:NOTICE,at:'오후 2:52'}]}});
let chat=null,onWorks=()=>{};
const caret='<i class="w-caret" aria-hidden="true"></i>';
const roomOf=id=>wRooms(chat.who).find(r=>r.id===id);
const wBtn=(w,label,body,cls='',v='')=>'<button type="button" class="'+cls+'" data-w="'+w+'" data-v="'+html(v)+'" aria-label="'+html(label)+'">'+body+'</button>';
const wAvatar=r=>'<i class="w-av '+(r.count?'grp':'')+'" aria-hidden="true">'+(r.count?wPeople+'<b class="w-badge">'+wPeople+'</b>':html(r.av))+'</i>';
const wRoomBtn=(r,w)=>{const l=chat.msgs[r.id]?.at(-1);if(l?.me&&l.t&&w==='room')r={...r,last:l.t,time:l.at};return '<button type="button" class="w-room '+(w==='room'&&chat.room===r.id&&!chat.results?'on':'')+'" data-w="'+w+'" data-v="'+r.id+'">'+wAvatar(r)+'<span class="w-name">'+html(r.name)+(r.count?' <em>'+r.count+'</em>':'')+(w==='room'&&r.last?'<small>'+html(r.last)+'</small>':'')+'</span><time>'+r.time+'</time></button>'};
function wMsgs(){
 const list=chat.msgs[chat.room],r=roomOf(chat.room),old=(r.count||chat.who==='교사'&&r.id==='direct')&&r.last;
 return (list.length||old?'<div class="w-date">2026. 12. 21. (월)</div>':'<p class="w-none">아직 주고받은 메시지가 없습니다.</p>')+(old?(mine=>'<div class="w-msg old '+(mine?'me':'')+'">'+(mine?'<small>'+r.time+'</small>':'')+'<div class="w-bub"><span>'+html(r.last)+'</span></div>'+(mine?'':'<small>'+r.time+'</small>')+'</div>')(chat.who==='교사'&&r.id==='class'):'')+list.map((m,i)=>{
  const body=(m.q?'<span class="w-q"><i class="w-av" aria-hidden="true">'+html(m.qn[0])+'</i><b>'+html(m.qn)+'</b><u>'+html(m.q)+'</u></span>':'')+(m.f?fBody(m):'<span>'+html(m.t)+'</span>');
  const meta='<small>'+(m.me&&m.read?'읽음<br>':'')+m.at+'</small>';
  return '<div class="w-msg '+(m.me?'me':'')+(m.f?' file':'')+'">'+(m.me?meta:'')+'<button type="button" class="w-bub'+(chat.fx.hit===i&&chat.room==='mate'?' hit':'')+'" data-w="bubble" data-v="'+i+'"'+(m.me?'':' aria-haspopup="menu"')+'>'+body+'</button>'+(m.f?'<span class="w-fact" aria-hidden="true">전달<i></i>저장</span>':'')+(m.me?'':meta)+'</div>'}).join('');
}
/* 검색 결과: 찾은 낱말은 파란색으로 표시한다. 띄어쓰기가 달라도 찾는다. */
const wHitRe=()=>new RegExp([...chat.query.replace(/\s/g,'')].map(c=>c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s*'),'i');
const wMark=t=>{const m=chat.query&&t.match(wHitRe());return m?html(t.slice(0,m.index))+'<mark>'+html(m[0])+'</mark>'+html(t.slice(m.index+m[0].length)):html(t)};
const wSaid=r=>{const l=(chat.msgs[r.id]||[]).map(m=>({by:m.me?'교사 A':r.name,av:m.me?chat.who[0]:r.av,t:m.t,at:m.at}));l.forEach((m,i)=>{if(chat.msgs[r.id][i].me&&chat.who==='학생')m.by='학생 A'});if(!l.some(m=>m.t===r.last))l.unshift({by:r.count?r.id==='class'?'교사 A':'교사 B':r.name,av:r.count?'교':r.av,t:r.last,at:r.time});return l.reverse()};
function wResults(){
 if(fOnly())return '<section class="w-res" aria-label="검색 결과"><div class="w-res-head"><h1>검색 결과</h1>'+wBtn('search-end','검색 종료하기',wi('x')+'검색 종료하기','plain')+'</div>'+fResults()+'</section>';
 const t=chat.rtab||0,none='<p class="w-none">‘'+html(chat.query)+'’ 검색 결과가 없습니다. 이름을 다시 확인하세요.</p>',cnt=r=>r.count?'<em>'+r.count+'</em>':'';let body;
 if(!t)body=chat.results.length?chat.results.map(id=>{const r=roomOf(id);return '<button type="button" class="w-hit" data-w="result" data-v="'+id+'">'+wAvatar(r)+'<span><b>'+wMark(r.name)+cnt(r)+'</b><small>'+html(r.last)+'</small></span><time>'+r.time+'</time></button>'}).join(''):none;
 else{const l=wRooms(chat.who).map(r=>({r,m:wSaid(r).filter(m=>wHitRe().test(m.t))})).filter(x=>x.m.length),on=l.find(x=>x.r.id===chat.rsel)||l[0];
  body=l.length?'<div class="w-hits"><div>'+l.map(x=>'<button type="button" class="w-hit '+(x===on?'on':'')+'" data-w="res-room" data-v="'+x.r.id+'">'+wAvatar(x.r)+'<span><b>'+html(x.r.name)+cnt(x.r)+'</b><small>'+x.m.length+' 개의 메시지</small></span><i class="w-tri"></i></button>').join('')+'</div><div class="w-said"><h2>'+html(on.r.name)+'</h2>'+on.m.map(m=>'<div class="w-hit"><i class="w-av" aria-hidden="true">'+html(m.av)+'</i><span><b>'+html(m.by)+'</b><small>'+wMark(m.t)+'</small></span><time>'+m.at+'</time></div>').join('')+'</div></div>':none.replace(' 이름을 다시 확인하세요.','')}
 return '<section class="w-res" aria-label="검색 결과"><div class="w-res-head"><h1>검색 결과</h1>'+wBtn('search-end','검색 종료하기',wi('x')+'검색 종료하기','plain')+'</div><div class="w-tabline">'+['메시지방/멤버 이름','메시지'].map((n,i)=>'<button type="button" class="w-tab '+(t===i?'on':'')+'" data-w="res-tab" data-v="'+i+'">'+n+'</button>').join('')+(t?'':'<span>최신순 '+caret+'</span>')+'</div>'+body+'</section>';
}
function wConversation(){
 if(chat.results)return wResults();
 const r=roomOf(chat.room);
 if(!r)return '<section class="w-conv empty"><p class="w-none">왼쪽 목록에서 메시지방을 선택하세요.</p></section>';
 const q=chat.quote===null?null:chat.msgs.direct[chat.quote];
 return '<section class="w-conv'+(chat.ready==='find'?' pf':'')+'" aria-label="'+html(r.name)+' 메시지방"><header class="w-title">'+wAvatar(r)+'<div><h1>'+html(r.name)+'</h1><small>'+(r.count?'멤버 <em>'+r.count+'</em>':chat.who==='학생'?'<em>담임</em> 교무부 연습학교':html(r.sub))+'</small></div><div class="w-title-tools">'+wBtn('etc','대화 검색',wi('find'),'plain')+wBtn('etc','더보기',wi('more'),'plain')+wBtn('etc','자료 영역',wi('side'),'plain')+'</div></header><div class="w-split"><div class="w-talk"><div class="w-list" tabindex="-1" role="log" aria-label="대화 내용">'+wMsgs()+'</div><div class="w-compose"><i class="w-dots" aria-hidden="true"></i>'+
  (q?'<div class="w-quote"><i class="w-av" aria-hidden="true">'+html(r.av)+'</i><div><b>'+html(r.name)+'</b><span>'+html(q.t)+'</span></div>'+wBtn('quote-x','답장 취소',wi('x'),'plain')+'</div>':'')+
  '<div class="w-inp">'+(q?'<span class="w-arrow">'+wi('back')+'</span>':'')+'<textarea id="wText" rows="2" maxlength="500" aria-label="메시지 입력" placeholder="메시지를 입력해주세요. (Enter: 전송 / Shift + Enter: 줄바꿈)">'+html(chat.drafts[chat.room]||'')+'</textarea><div>'+['plus:추가','clip:파일 첨부','pic:사진','face:이모티콘'].map(x=>{const [k,l]=x.split(':');return wBtn(k==='clip'?'clip':'etc',l,wi(k),'plain')}).join('')+'</div>'+fClip()+'</div></div></div>'+
  '<aside class="w-file">'+(r.count?'<div class="w-tabs"><b>노트</b><span>일정</span><span>할 일</span></div><p>등록된 노트가 없습니다.</p>':fAside())+'</aside></div></section>';
}
const wPin='<svg class="w-pin" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8.700" fill="#fff" stroke="#e1e3e6" stroke-width=".600"/><path fill="#0c64e0" d="M6.800 4.100 4 6.900c-.200.200-.200.500 0 .700l1.200 1c.300 1.400.700 2.400 1.700 3.300l.800.800c.300.200.500.200.700 0l1.800-1.800 1.900-1.800c.200-.200.200-.500 0-.700l-.800-.700c-.900-.600-1.800-.900-2.800-1l-1-1.900c-.200-.300-.500-.900-.700-.700z"/><path stroke="#0c64e0" stroke-width="1.200" stroke-linecap="round" d="m10.500 10.500 3 3"/></svg>',wLogo='<svg class="w-logo" width="26" height="25" viewBox="0 0 27 26" aria-hidden="true"><path fill="#fff" d="M13.500 0C21 0 26 5 26.500 11c-4-2.500-8-.500-10 4-1.800 4.200-5 7-9.500 7C3 20 0 17 0 12 0 5 6 0 13.500 0z"/><path fill="#9fe3ff" d="M26.500 10.500C27.500 18 22 25.500 13 25.500c-4 0-8 .500-11 .200 2-.700 3.500-1.700 4.500-3.200 5 .5 8.200-3 10-7.500 2-4.700 6-7 10-4.500z"/></svg>';
const wBlank='<svg width="36" height="34" viewBox="0 0 36 34" aria-hidden="true"><rect width="36" height="34" rx="5" fill="#e4e6ea"/><rect x="3.500" y="3.500" width="29" height="27" rx="2" fill="#fff"/><path fill="#e4e6ea" d="M3.500 26.500 14 15l8 8.500 4-3.500 6.500 6v4.500h-29zM28 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/></svg>';
const wApps=[['home','홈'],['chat','메시지'],['mail','메일'],['cal','캘린더'],['board','게시판'],['drive','드라이브'],['task','할 일'],['survey','설문'],['project','프로젝트'],['book','주소록'],['apps','Apps']];
let wKeys=[]; /* 최근에 누른 곳. 창을 닫으면 여기로 초점을 돌린다 */
function renderWorks(){
 const had=!!main.querySelector('.works .w-dim,.w-dim');
 const act=document.activeElement,name=wNames[chat.view],find={home:'검색',board:'게시글 검색',message:'메시지 검색',cal:'내 일정 검색',todo:'내 할 일 검색'}[chat.view],mine=wNames[chat.app],key=act?.id&&act.closest('.works')&&/^(INPUT|TEXTAREA)$/.test(act.tagName)?'#'+act.id:act?.tagName==='SELECT'&&act.dataset.f?'select[data-f="'+act.dataset.f+'"]':act?.dataset?.w?'[data-w="'+act.dataset.w+'"][data-v="'+act.dataset.v+'"]':'';
 const top=(k,l,w='etc',v='')=>wBtn(w,l,wTop[k]?wS(wTop[k]):wi(k),'plain'+(w==='app'&&v===name?' now':'')+(k==='bell'?' bell':''),v);
 $('.admin .appbar').hidden=true;$('.workspace').classList.add('portal-mode');sidebar.hidden=true;main.className='works'+(chat.who==='학생'?' stu':'');
 const kTop=main.querySelector('.k-scroll')?.scrollTop;
 const tops=['.w-bside','.w-scroll','.w-page','.t-body','.v-kbody'].map(q=>[q,main.querySelector(q)?.getAttribute('aria-label'),main.querySelector(q)?.scrollTop]);
 const bare=chat.view==='survey'&&chat.survey.v!=='list';
 main.innerHTML=(bare?'':'<header class="w-bar'+(chat.view==='home'?' home':'')+'">'+(chat.view==='home'?'':wBtn('etc','메뉴',wi('menu'),'plain'))+wLogo+'<b>'+name+'</b>'+(['survey','home'].includes(chat.view)?'':'<div class="w-search">'+wi('find')+'<input id="wFind" type="text" autocomplete="off" aria-label="'+find+'" placeholder="'+find+'" value="'+html(chat.query)+'">'+(chat.query?wBtn('search-end','검색어 지우기',wi('clr'),'plain'):'')+(['board','cal','todo'].includes(chat.view)?'<span class="w-flt">'+wi('flt')+'</span>':'')+'</div>')+'<div class="w-tools"><span class="w-short">'+top('home','홈','app','홈')+top('chat','메시지',mine==='메시지'?'app':'etc','메시지')+top('mail','메일')+top('cal','캘린더',mine==='캘린더'?'app':'etc','캘린더')+top('board','게시판',mine==='게시판'?'app':'etc','게시판')+(chat.who==='교사'?top('drive','드라이브'):top('task','할 일',mine==='할 일'?'app':'etc','할 일'))+'</span>'+wBtn('grid','서비스 모음',wi('grid'),'plain grid')+'<span class="w-extra">'+top('bell','알림')+top('org','조직도')+top('help','도움말')+top('gear','설정')+'</span><i class="w-av" aria-hidden="true">'+chat.who[0]+'</i></div></header>')+
  (chat.apps?'<div class="w-apps" role="group" aria-label="서비스 모음">'+[...wApps,...(chat.who==='교사'?[['admin','Admin']]:[])].map(([k,l],i)=>wBtn(l===mine||k==='home'?'app':'etc',l,(i<6?wPin:'')+wC(k)+l,'plain',l)).join('')+'<span class="w-favset">즐겨찾기 설정 <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="4" fill="none" stroke="#85898f" stroke-width="3.800"/><path stroke="#85898f" stroke-width="3" d="M7 .600v2M7 11.400v2M1.500 3.800l1.700 1M10.800 9.200l1.700 1M1.500 10.200l1.700-1M10.800 4.800l1.700-1"/></svg></span>'+(chat.who==='교사'?'<div class="w-links" aria-hidden="true"><b>바로가기</b>'+hLinks.map(([l,c])=>'<span>'+hIcon(c)+l+'</span>').join('')+'</div>':'')+'</div>':'')+
  (chat.view==='home'?renderHome():chat.view==='board'?renderBoardWorks():chat.view==='cal'?renderCal():chat.view==='todo'?renderTodo():chat.view==='survey'?renderSurvey():'<div class="w-body"><aside class="w-side'+(chat.results&&!fOnly()?' slim':'')+'">'+wBtn('mk','새로 만들기',chat.results&&!fOnly()?wi('plus1'):'새로 만들기 '+caret,'w-new'+(chat.fx.mk?' on':''))+fMake()+'<div class="w-lh"><b>메시지방</b><span>'+wi('sort')+caret+'</span></div><div class="w-rooms">'+wRooms(chat.who).map(r=>wRoomBtn(r,'room')).join('')+'</div>'+(chat.who==='학생'?'<p class="w-copy">© NAVER CLOUD Corp.</p>':'')+'</aside>'+wConversation()+'</div>')+
  (chat.menu?'<div class="w-menu" role="menu" aria-label="메시지 메뉴">'+['복사','답장','번역','','공지','','전달','할 일로 보내기','프로젝트로 보내기'].map(x=>x?'<button type="button" role="menuitem" data-w="'+(x==='답장'?'reply':'etc')+'" data-v="'+x+'">'+x+'</button>':'<hr>').join('')+'</div>':'')+fDialog();
 cPlace();const menu=main.querySelector('.w-menu');
 if(menu){const w=menu.offsetWidth,h=menu.offsetHeight;menu.style.left=Math.max(8,Math.min(innerWidth-w-8,chat.menu.x))+'px';menu.style.top=Math.max(48,Math.min(innerHeight-h-8,chat.menu.y))+'px'}
 const list=main.querySelector('.w-list');if(list)list.scrollTop=list.scrollHeight;
 {const k=main.querySelector('.k-scroll');if(k)k.scrollTop=kTop??(chat.who==='학생'?29:0)}
 tops.forEach(([q,l,y])=>{const el=main.querySelector(q);if(el&&y&&el.getAttribute('aria-label')===l)el.scrollTop=y});
 if(key)main.querySelector(key)?.focus({preventScroll:true});
 const dim=main.querySelector('.w-dim');if(!had&&key)wKeys=[...wKeys.filter(k=>k!==key),key].slice(-5);
 if(dim){for(const x of dim.parentElement.children)if(x!==dim)x.inert=true;if(!dim.contains(document.activeElement))wTabs(dim)[0]?.focus({preventScroll:true})}
 else if(had&&(document.activeElement===document.body||!document.activeElement))for(const k of [...wKeys].reverse()){const el=main.querySelector(k);if(el){el.focus({preventScroll:true});break}}
}
const wTabs=box=>[...box.querySelectorAll('button,input,select,textarea,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);
const wFocusText=()=>{const t=$('#wText');if(t){t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length)}};
const wFit=()=>document.documentElement.style.setProperty('--train',$('.training').offsetHeight+'px');wFit();window.addEventListener('resize',wFit);
/* 도착한 메시지는 대화 목록만 다시 그려, 입력 중인 글을 건드리지 않는다. */
function wArrive(c,change){if(chat!==c||page!=='works')return;change();const list=main.querySelector('.w-list');if(list&&!chat.results){list.innerHTML=wMsgs();list.scrollTop=list.scrollHeight}onWorks()}
function wSend(){
 const text=($('#wText')?.value||'').trim();if(text.length<2){notify('두 글자 이상 입력한 뒤 Enter를 누르세요.');return}
 const id=chat.room,q=chat.quote===null?null:chat.msgs.direct[chat.quote];
 const m={me:true,t:text,at:'오후 2:52'};if(q){m.q=q.t;m.qn=roomOf('direct').name}
 chat.msgs[id].push(m);chat.drafts[id]='';chat.quote=null;
 if(id!=='direct')chat.strayed=roomOf(id).name;else if(chat.who==='학생')chat.plain=!m.q;
 render();wFocusText();
 if(id==='direct'&&chat.who==='교사'&&!chat.msgs.direct.some(x=>!x.me)){const c=chat;setTimeout(()=>wArrive(c,()=>{m.read=true}),900);setTimeout(()=>wArrive(c,()=>{if(!c.msgs.direct.some(x=>!x.me))c.msgs.direct.push({t:ANSWER,q:m.t,qn:'교사 A',at:'오후 2:53'})}),2000)}
}
function wOpen(id){chat.fx.hit=null;fShut();chat.fx.panel='사진/동영상';chat.room=id;chat.results=null;chat.query='';chat.quote=null;chat.menu=null;render();wFocusText()}
function wMenu(b,x,y){const m=chat.msgs[chat.room]?.[+b.dataset.v];if(!m)return;if(m.me){notify('내가 보낸 메시지의 메뉴는 이 실습에서 다루지 않습니다.');return}chat.menu={i:+b.dataset.v,x,y};render();main.querySelector('.w-menu button')?.focus({preventScroll:true});onWorks()}
document.addEventListener('click',e=>{
 if(page!=='works'||!overlay.hidden)return;
 const b=e.target.closest('[data-w]'),w=b?.dataset.w,v=b?.dataset.v;
 if(chat.menu&&w!=='reply'&&!e.target.closest('.w-menu')&&!e.target.closest('#trailPanel')){chat.menu=null;render()}
 if(!['mk','clip','pf'].includes(w)&&(chat.fx.mk||chat.fx.clip||chat.fx.pf)&&!e.target.closest('.w-mk,.w-clip,.w-pfm,#trailPanel')){fShut();render()}
 if(!b){if(chat.apps&&!e.target.closest('.w-apps')&&!e.target.closest('#trailPanel')){chat.apps=false;render()}return}
 if(w==='grid'){chat.apps=!chat.apps;render()}
 else if(w==='app'){chat.apps=false;chat.view=Object.keys(wNames).find(k=>wNames[k]===v)||'home';chat.results=chat.cal.res=chat.board.res=null;chat.query='';render()}
 else if(w==='room')wOpen(v);
 else if(w==='result'){if(v==='class')chat.found=true;wOpen(v)}
 else if(w==='res-tab'){chat.rtab=+v;render()}
 else if(w==='res-room'){chat.rsel=v;render()}
 else if(w==='search-end'){chat.results=chat.cal.res=chat.board.res=null;chat.query='';render();$('#wFind').focus()}
 else if(w==='reply'){chat.quote=chat.menu.i;chat.menu=null;render();wFocusText()}
 else if(w==='quote-x'){chat.quote=null;render();wFocusText()}
 else if(w==='bubble'){const m=chat.msgs[chat.room][+v];if(!m.me&&chat.who==='교사')chat.seen=true}
 else if(chat.view==='message'&&wFileClick(w,v));
 else if(w!=='etc')({board:wBoardClick,cal:wCalClick,todo:wTodoClick,survey:wSurveyClick}[chat.view])?.(w,v);
 else if(w==='etc')notify('이 실습에서는 다루지 않는 기능입니다.');
});
document.addEventListener('contextmenu',e=>{
 if(page!=='works'||!overlay.hidden)return;const b=e.target.closest('.w-bub');if(!b)return;e.preventDefault();
 const r=b.getBoundingClientRect(),key=!e.clientX&&!e.clientY||e.button!==2;wMenu(b,key?r.left+40:e.clientX,key?r.bottom+4:e.clientY);
});
/* 길게 누르기로 contextmenu가 생기지 않는 터치 기기용 */
let wHold=0;document.addEventListener('touchstart',e=>{clearTimeout(wHold);const b=page==='works'&&e.target.closest('.w-bub');if(!b)return;wHold=setTimeout(()=>{if(b.isConnected&&!chat.menu){const r=b.getBoundingClientRect();wMenu(b,r.left+40,r.bottom+4)}},650)},{passive:true});
for(const n of ['touchend','touchmove','touchcancel'])document.addEventListener(n,()=>clearTimeout(wHold),{passive:true});
document.addEventListener('input',e=>{if(e.target.id==='wText')chat.drafts[chat.room]=e.target.value;if(e.target.id==='wFind')chat.query=e.target.value;if(e.target.id==='fFind')chat.fx.mem.t=e.target.value});
document.addEventListener('keydown',e=>{
 if(page!=='works'||!overlay.hidden)return;
 const dim=main.querySelector('.w-dim');
 if(e.key==='Tab'&&dim){const l=[...wTabs(dim),...($('#trailPanel').hidden?[]:wTabs($('#trailPanel')))],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+(i<0&&e.shiftKey?1:0)+l.length)%l.length]?.focus();return}
 if(e.key==='Escape'&&chat.view==='board'&&chat.board.pick){wBoardClick('pick-x');onWorks();return}
 if(e.key==='Escape'&&chat.board.preview){wBoardClick('edit-again');onWorks();return}
 if(e.key==='Escape'&&chat.view==='cal'&&(chat.cal.list||chat.cal.det)){wCalClick(chat.cal.list?'ppl-x':chat.cal.mode==='info'?'info-x':'det-x');onWorks();return}
 if(e.key==='Escape'&&chat.view==='survey'){const s=chat.survey,x=s.csv?'csv-x':s.share?'share-x':s.book?'book-x':s.comp?'comp-x':s.kind?'kind-x':s.menu?'sv-new':'';if(x){wSurveyClick(x);onWorks();return}}
 if(e.key==='Escape'&&chat.view==='todo'&&chat.todo.dlg){wTodoClick('todo-x');onWorks();return}
 if(e.key==='Escape'&&chat.view==='message'){const x=chat.fx,k=x.mem?'mem-x':x.win?'win-x':x.send?'send-x':'';if(k){wFileClick(k);onWorks();return}if(fShut()){render();onWorks();return}}
 if(e.key==='Escape'&&(chat.menu||chat.apps)){chat.menu=null;chat.apps=false;render();onWorks();return}
 if(chat.menu&&(e.key==='ArrowDown'||e.key==='ArrowUp')){const l=[...main.querySelectorAll('.w-menu button')];e.preventDefault();l[(l.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+l.length)%l.length].focus();return}
 if(e.key!=='Enter'||e.shiftKey||e.isComposing||e.keyCode===229)return; /* 한글 조합 중 Enter는 글자 확정 */
 if(e.target.id==='fFind'){e.preventDefault();chat.fx.mem.t=e.target.value;wFileClick('mem-find');onWorks()}
 if(e.target.id==='wText'){e.preventDefault();wSend();onWorks()}
 if(e.target.id==='wFind'){e.preventDefault();const q=e.target.value.trim();if(!q)return;if(chat.view==='cal'||chat.view==='board'){const s=chat[chat.view];chat.query=s.res=q;if(chat.view==='cal'){s.mode='month';s.det=false}render();onWorks();return}if(chat.view!=='message'){notify('이 화면의 검색은 이 실습에서 다루지 않습니다.');return}const k=q.replace(/\s/g,'');chat.query=q;chat.menu=null;fShut();chat.fx.hit=null;chat.rtab=0;chat.rsel='';chat.results=wRooms(chat.who).filter(r=>r.name.replace(/\s/g,'').includes(k)).map(r=>r.id);render();onWorks()}
});
