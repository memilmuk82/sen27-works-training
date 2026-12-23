/* 메시지 과제: 각 단계의 done()이 화면 상태를 보고, 끝나지 않은 첫 단계를 안내한다. */
const W=(w,v)=>'[data-w="'+w+'"]'+(v?'[data-v="'+v+'"]':'');
const sentTo=(id,quoted)=>chat.msgs[id].some(m=>m.me&&!m.gone&&(!quoted||m.q&&!m.own));
const quoting=()=>chat.quote!==null&&!chat.msgs[chat.room]?.[chat.quote]?.me,menuOf=()=>!!chat.menu&&!chat.menu.me;
const answered=()=>sentTo('direct',true);
const touch=matchMedia('(pointer:coarse)').matches;
Object.assign(tasks,{
 msgTeacher:{role:'교사',title:'학생에게 1:1 안내 보내기',desc:'담임이 학생 한 명에게 안내를 보내고 답장을 확인합니다.',end:'읽음 표시와 학생의 답장을 따로 확인했습니다.',
  wrong:()=>chat.strayed?chat.strayed+' 방에 보냈습니다. 그 방의 모든 멤버가 보게 됩니다. 보내기 전에 위쪽 상대 이름을 확인하세요.':'',
  steps:[
   {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',why:'다른 서비스로 갈 때도 여기서 시작합니다.',done:()=>chat.apps||chat.view==='message'},
   {target:'.w-apps '+W('app','메시지'),text:'초록색 메시지 아이콘을 누릅니다.',done:()=>chat.view==='message'},
   {target:W('room','direct'),text:'왼쪽 목록에서 학생 A의 1:1 방을 누릅니다.',why:'학급방에 보내면 15명 모두가 보게 됩니다.',done:()=>chat.seen||chat.room==='direct'&&!chat.results},
   {target:'.w-compose',text:'안내를 쓰고 Enter를 누릅니다.',why:'보내기 전에 위쪽 상대 이름을 확인하세요.\n예: '+NOTICE,done:()=>sentTo('direct')},
   {target:'.w-msg:not(.me):not(.old) .w-bub',text:'학생이 보낸 답장을 누릅니다.',why:'‘읽음’은 화면을 열었다는 뜻일 뿐, 답장이 아닙니다.',wait:'학생이 안내를 읽고 답장을 쓰고 있습니다. 잠시 기다리세요.',done:()=>chat.seen}]},
 msgStudent:{role:'학생',title:'학급방을 찾고 담임 안내에 답장하기',desc:'학급방을 검색해 열고, 담임의 1:1 안내에 답장합니다.',end:'어느 안내에 대한 답인지 선생님이 바로 알 수 있습니다.',
  wrong:()=>chat.strayed?chat.strayed+' 방에 보냈습니다. 개인 답장은 담임 선생님과의 1:1 방에서 보냅니다.':'',
  tip:()=>chat.plain&&!answered()&&chat.quote===null&&!chat.menu?'안내를 인용하지 않고 보냈습니다. 안내 말풍선에서 답장을 선택해 다시 보내세요.':'',
  steps:[
   {target:'.w-search',text:'검색창에 3학년 1반을 쓰고 Enter를 누릅니다.',done:()=>chat.found||!!chat.results?.includes('class')},
   {target:()=>main.querySelector(W('result','class'))?W('result','class'):W('res-tab','0'),text:'검색 결과에서 3학년 1반을 누릅니다.',done:()=>chat.found},
   {target:W('room','direct'),text:'왼쪽 목록에서 교사 A의 1:1 방을 누릅니다.',why:'나에게만 온 안내는 학급방이 아니라 여기에 있습니다.',done:()=>answered()||chat.room==='direct'&&!chat.results},
   {target:'.w-msg:not(.me) .w-bub',text:touch?'선생님의 안내 말풍선을 길게 누릅니다.':'선생님의 안내 말풍선을 마우스 오른쪽 버튼으로 누릅니다.',done:()=>answered()||menuOf()||quoting()},
   {target:()=>menuOf()?W('reply'):'.w-msg:not(.me) .w-bub',text:'메뉴에서 답장을 누릅니다.',why:'어느 안내에 대한 답인지 선생님이 바로 알 수 있습니다.',done:()=>answered()||quoting()},
   {target:'.w-compose',text:'답장을 쓰고 Enter를 누릅니다.',why:'예: '+ANSWER,done:answered}]}
});
