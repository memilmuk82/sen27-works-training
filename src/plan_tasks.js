/* 캘린더와 할 일 과제. ask: 화면을 읽고 말풍선에서 답을 고르는 단계 */
const told=k=>!!trail?.ok?.[k];
const openApp=(view,name)=>[
 {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view===view},
 {target:'.w-apps '+W('app',name),text:'보라색 '+name+' 아이콘을 누릅니다.',done:()=>chat.view===view}];
const has=(st,id)=>st.who.includes(id),calSaved=()=>!!chat.cal.ev,todoSaved=()=>chat.todo.items.length>0;
/* 다른 보기에 있으면 월간으로, 검색 중이면 검색 종료로 안내한다 */
const atEv=()=>main.querySelector(W('ev'))?W('ev'):chat.cal.res!==null?W('search-end'):W('cal-v','월간');
const calView=v=>()=>chat.cal.res!==null?W('search-end'):W('cal-v',v),looked=()=>told('day')||chat.cal.res!==null&&cAll().filter(e=>wNorm(e.t).includes(wNorm(chat.cal.res))).some(e=>e.d===28);
const odd=(st,ok)=>st.who.find(x=>!ok.includes(x)),oddFix=(st,ok)=>{const x=odd(st,ok);return x?[W('unpick',x),'고른 사람은 '+wFolkOf(x).d+' '+wFolkOf(x).n+'입니다. 이름 옆 ×를 눌러 빼고 3학년 1반 학생 A를 고르세요.']:null};
const only1=who=>who.length===1&&who[0]==='s1';
Object.assign(tasks,{
 calView:{role:'교사',app:'cal',ready:'view',title:'캘린더 화면 익히기와 일정 찾기',desc:'날짜를 고르고, 보기를 바꾸고, 제목으로 일정을 찾습니다.',end:'날짜 고르기, 보기 바꾸기, 일정 검색을 모두 해 보았습니다.',wrong:()=>'',
  tip:()=>chat.cal.res!==null&&!looked()?'찾는 일정이 없습니다. 검색어를 협의회로 바꾸고 Enter를 누르세요.':'',
  steps:[...openApp('cal','캘린더'),
   {target:()=>main.querySelector('.c-mini')?.getClientRects().length?W('mini','24'):'#none',text:'왼쪽 작은 달력에서 24일을 누릅니다.',why:'누른 날짜를 기준으로 주간과 일간 화면이 열립니다.',done:()=>chat.cal.at===24||(trail.vw??0)>0||looked()},
   {target:calView('주간'),text:'위쪽 개인에서 주간을 누릅니다.',done:()=>{if(chat.cal.v==='주간')trail.vw=Math.max(1,trail.vw||0);return (trail.vw||0)>=1||looked()}},
   {target:calView('일간'),text:'개인에서 일간을 누릅니다.',why:'고른 날의 일정만 크게 보여 줍니다.',done:()=>{if(chat.cal.v==='일간'&&trail.vw>=1)trail.vw=Math.max(2,trail.vw);return (trail.vw||0)>=2||looked()}},
   {target:calView('목록'),text:'개인에서 목록을 누릅니다.',why:'한 달 일정을 날짜 순서로 보여 줍니다.',done:()=>{if(chat.cal.v==='목록'&&trail.vw>=2)trail.vw=3;return trail.vw===3||looked()}},
   {target:'.w-search',text:'위쪽 내 일정 검색에 협의회를 쓰고 Enter를 누릅니다.',done:looked},
   {target:'.k-res .k-rl:not(.k-rt)',text:'검색 결과를 보고, 학년 협의회가 언제인지 고르세요.',ask:{id:'day',no:'날짜 칸과 시간 칸을 보세요.',a:[['12월 24일 오전 11:20'],['12월 28일 오후 03:30',1]]},done:()=>told('day')}]},
 calTeacher:{role:'교사',app:'cal',title:'상담 일정을 잡고 학생 초대하기',desc:'비공개 일정에 학생을 초대하고, 응답을 확인합니다.',end:'비공개 일정을 저장하고 참석자의 응답을 확인했습니다.',failTitle:'저장한 일정이 과제와 다릅니다',
  wrong:()=>{const e=chat.cal.ev;return !e?'':!e.who.length?'참석자를 추가하지 않고 저장했습니다. 학생에게 초대가 가지 않습니다.':!only1(e.who)?'초대한 사람이 다릅니다. 3학년 1반 학생 A 한 명만 초대해야 합니다.':!e.priv?'공개 일정으로 저장했습니다. 상담 내용이 다른 사람에게 보일 수 있습니다.':e.start!=='오후 03:30'||e.end!=='오후 03:40'?'시간이 다릅니다. 오후 3시 30분부터 3시 40분까지로 정해야 합니다.':''},
  fix:()=>calSaved()||chat.cal.mode!=='edit'?null:oddFix(chat.cal,['me','s1']),
  steps:[...openApp('cal','캘린더'),
   {target:W('cal-new'),text:'왼쪽 위 일정쓰기를 누릅니다.',done:()=>calSaved()||chat.cal.mode==='edit'},
   {target:'#cTitle',text:'일정 제목을 입력합니다.',why:'예: '+EVENT,done:()=>calSaved()||chat.cal.ok.title},
   {target:'.c-time',text:'시작과 종료 시간을 고릅니다.',why:'오후 3시 30분부터 3시 40분까지로 바꿉니다.',done:()=>calSaved()||chat.cal.start==='오후 03:30'&&chat.cal.end==='오후 03:40'},
   {target:'#cWho',text:'참석자 칸에 학생 A를 입력합니다.',done:()=>calSaved()||has(chat.cal,'s1')||wLook(chat.cal.q).some(p=>p.id==='s1')},
   {target:W('pick','s1'),keep:'.w-drop button',text:'검색 결과에서 3학년 1반 학생 A를 누릅니다.',why:'이름이 같은 사람이 있으면 학급을 확인하세요.',done:()=>calSaved()||has(chat.cal,'s1')},
   {target:W('priv','1'),text:'비공개를 누릅니다.',why:'상담 일정의 내용을 다른 사람이 보지 못하게 합니다.',done:()=>calSaved()||chat.cal.priv},
   {target:W('cal-save'),top:true,keep:'#cTitle,.c-time,.c-card',text:'제목, 시간, 참석자를 보고 저장합니다.',done:calSaved},
   {target:atEv,text:'21일에 있는 일정 제목을 누릅니다.',done:()=>chat.cal.seen||chat.cal.det},
   {target:W('ppl'),keep:'.c-all~span,.c-all~em,.c-all~small',text:'전체 2명을 누릅니다.',why:'‘대기’는 아직 답하지 않았다는 뜻이며 ‘미정’과 다릅니다.',done:()=>chat.cal.seen}]},
 calStudent:{role:'학생',app:'cal',title:'초대받은 일정에 응답하기',desc:'초대받은 상담 일정을 열고 수락합니다.',end:'초대받은 일정에 수락으로 응답했습니다.',wrong:()=>'',
  tip:()=>chat.cal.det&&['미정','거절'].includes(chat.cal.ev.reply)?'‘'+chat.cal.ev.reply+'’으로 응답했습니다. 이 연습에서는 수락을 눌러 응답을 바꿔 보세요.':'',
  steps:[...openApp('cal','캘린더'),
   {target:atEv,text:'21일에 있는 일정 제목을 누릅니다.',done:()=>chat.cal.det||chat.cal.ev.reply==='수락'},
   {target:W('reply-ev','수락'),keep:'.c-ans button,.c-all,.c-all~span,.c-all~small',text:'참석할 수 있으면 수락을 누릅니다.',why:'아직 모르면 미정, 갈 수 없으면 거절을 누릅니다.',done:()=>chat.cal.ev.reply==='수락'}]},
 todoTeacher:{role:'교사',app:'todo',title:'학생에게 할 일 요청하기',desc:'담당자와 기한을 정해 할 일을 저장하고 확인합니다.',end:'요청 할 일에서 담당자와 기한을 확인했습니다.',failTitle:'저장한 할 일이 과제와 다릅니다',
  wrong:()=>{const i=chat.todo.items[0];return !i?'':has(i,'me')?'내 이름도 담당자로 남았습니다. 저장하기 전에 내 이름의 ×를 눌러 빼야 합니다.':!only1(i.who)?'담당자가 다릅니다. 3학년 1반 학생 A 한 명만 지정해야 합니다.':i.due!=='내일'?'기한이 다릅니다. 기한을 내일로 정해야 합니다.':''},
  fix:()=>todoSaved()||!chat.todo.dlg?null:oddFix(chat.todo,['me','s1']),
  steps:[...openApp('todo','할 일'),
   {target:W('todo-new'),text:'왼쪽 위 할 일 쓰기를 누릅니다.',done:()=>todoSaved()||chat.todo.dlg},
   {target:'#tTitle',text:'할 일의 제목을 입력합니다.',why:'예: '+TODO.title,done:()=>todoSaved()||chat.todo.ok.title},
   {target:'#tBody',text:'필요한 결과와 전달 방법을 적습니다.',why:'예: '+TODO.body,done:()=>todoSaved()||chat.todo.ok.body},
   {target:W('due','내일'),text:'기한에서 내일을 누릅니다.',done:()=>todoSaved()||chat.todo.due==='내일'},
   {target:W('unpick','me'),keep:'.t-chips',text:'담당자에 있는 내 이름의 ×를 누릅니다.',why:'빼지 않으면 나도 담당자로 남습니다.',done:()=>todoSaved()||!has(chat.todo,'me')},
   {target:'#tWho',text:'담당자 칸에 학생 A를 입력합니다.',done:()=>todoSaved()||has(chat.todo,'s1')||wLook(chat.todo.q).some(p=>p.id==='s1')},
   {target:W('pick','s1'),keep:'.w-drop button',text:'검색 결과에서 3학년 1반 학생 A를 누릅니다.',done:()=>todoSaved()||has(chat.todo,'s1')},
   {target:W('todo-save'),keep:'.t-chips u',text:'담당자가 한 명인지 확인하고 저장을 누릅니다.',why:'저장하면 담당자에게 알림이 갑니다.',done:todoSaved},
   {target:W('todo-at','2'),text:'왼쪽 요청 할 일을 누릅니다.',done:()=>chat.todo.seen||chat.todo.at===2},
   {target:W('todo-open'),text:'방금 만든 제목을 누릅니다.',why:'학생이 완료하면 작업 내역에 기록이 남습니다.',done:()=>chat.todo.seen}]},
 todoCheck:{role:'교사',app:'todo',ready:true,title:'요청한 할 일의 완료 여부 확인하기',desc:'완료 표시와 작업 내역을 보고 누가 끝냈는지 확인합니다.',end:'누가 완료했는지 확인했습니다. 실제 수량은 학생에게 따로 전달받아야 합니다.',wrong:()=>'',
  tip:()=>chat.todo.at===2&&chat.todo.sel===1?'의자 배치 확인은 아직 끝나지 않았습니다. 완료 표시가 있는 제목을 누르세요.':'',
  steps:[
   {target:W('todo-at','2'),text:'왼쪽 요청 할 일을 누릅니다.',done:()=>chat.todo.at===2},
   {target:W('todo-open','0'),text:'완료 표시가 있는 제목을 누릅니다.',done:()=>chat.todo.sel===0},
   {target:'.t-log',keep:'.t-det header span',text:'작업 내역을 보고, 할 일을 완료한 사람을 고르세요.',why:'완료 표시만 믿지 말고 결과를 실제로 전달받았는지도 확인하세요.',ask:{id:'who',no:'작업 내역에서 ‘할 일을 완료했습니다’라고 적힌 줄을 보세요.',a:[['교사 A'],['학생 A',1],['학생 B']]},done:()=>told('who')}]},
 todoStudent:{role:'학생',app:'todo',title:'요청받은 할 일 완료하기',desc:'담당 할 일에서 요청을 읽고 완료로 표시합니다.',end:'할 일을 완료로 표시했습니다. 수량은 선생님께 따로 알려야 합니다.',wrong:()=>'',
  steps:[...openApp('todo','할 일'),
   {target:W('todo-at','1'),keep:'[data-w=todo-at],[data-w=todo-new]',text:'왼쪽 담당 할 일을 누릅니다.',done:()=>chat.todo.items[0].done||chat.todo.at===1},
   {target:W('todo-open'),text:'할 일 제목을 누릅니다.',done:()=>chat.todo.items[0].done||chat.todo.sel===0},
   {target:W('todo-done'),keep:'.t-det h2,.t-det>p',text:'내용과 기한을 읽고 완료하기를 누릅니다.',why:'완료 표시와 별도로, 수량은 선생님께 직접 알려야 합니다.',done:()=>chat.todo.items[0].done}]}
});
