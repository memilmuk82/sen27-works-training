/* 시작하기·메일·주소록 과제 (매뉴얼 7~8·19~23·98~99쪽) */
const ml=()=>chat.mail,mw=()=>chat.mail.w,went=v=>chat.went.includes(v),sentM=(f=()=>true)=>ml().sent.find(f),sameWho=(a,b)=>a.length===b.length&&b.every(x=>a.includes(x));
const names=l=>l.map(id=>pb(id).n+(pb(id).org?'('+pb(id).org+')':'')).join(', ');
const pickT=(k,id)=>()=>main.querySelector(W('m-pick',k+':'+id))?W('m-pick',k+':'+id):'[data-k="'+k+'"] .m-in';
const goSend=()=>mw()&&mw().body.trim().length>=2?W('m-send'):'#m_body';
const reply1=()=>sentM(m=>m.mode==='답장'),replyAll=()=>sentM(m=>m.mode==='전체답장'),fwd=()=>sentM(m=>m.mode==='전달'),reSend=()=>mw()?.mode==='다시보내기';
const backTo=(id,w,v)=>()=>mw()?W('m-quit'):main.querySelector(W(w,v)+':not(:disabled)')?W(w,v):main.querySelector(W('m-open',id))?W('m-open',id):W('m-box','all');
const openM=id=>()=>mw()?W('m-quit'):main.querySelector(W('m-open',id))?W('m-open',id):W('m-back');
const written=()=>!!sentM()||ml().w?.title.trim().length>=2,cancelled=id=>ml().off.includes(id);
const kGoal=id=>chat.view==='mail'&&!!mw()&&mw().to.includes(id);
Object.assign(tasks,{
 svcFind:{role:'교사',app:'home',ready:'tour',title:'전체 서비스에서 필요한 기능 열기',desc:'점 아홉 개 모양의 메뉴에서 메일, 메시지, 게시판을 차례로 엽니다.',end:'어느 화면에서든 같은 메뉴로 다른 서비스에 갈 수 있습니다.',wrong:()=>'',
  steps:[
   {target:W('grid'),text:'오른쪽 위 점 아홉 개 모양을 누릅니다.',why:'학교가 허용한 서비스가 모두 여기에 있습니다.',done:()=>chat.apps||went('메일')},
   {target:()=>chat.apps?'.w-apps '+W('app','메일'):W('grid'),text:'초록색 편지 모양 메일을 누릅니다.',why:'센스쿨메일과 같은 메일함이 열립니다.',done:()=>went('메일')},
   {target:W('grid'),text:'같은 메뉴를 다시 누릅니다.',done:()=>chat.apps&&went('메일')||went('메시지')},
   {target:()=>chat.apps?'.w-apps '+W('app','메시지'):W('grid'),text:'초록색 말풍선 모양 메시지를 누릅니다.',why:'동료나 학생과 대화할 때 사용합니다.',done:()=>went('메시지')},
   {target:()=>chat.apps?'.w-apps':W('grid'),text:'학교 공지와 필독 글은 어느 서비스에서 보나요?',ask:{id:'svc',no:'메뉴를 열어 아이콘 이름을 보세요. 글을 올리고 읽는 곳입니다.',a:[['드라이브'],['게시판',1],['프로젝트']]},done:()=>told('svc')||went('게시판')},
   {target:()=>chat.apps?'.w-apps '+W('app','게시판'):W('grid'),text:'메뉴에서 보라색 게시판을 누릅니다.',done:()=>went('게시판')}]},
 mailRead:{role:'교사',app:'mail',ready:'view',title:'받은 메일을 찾아 보낸 주소 확인하기',desc:'제목으로 메일을 찾고, 이름이 같은 사람인지 보낸 주소로 확인합니다.',end:'메일을 찾아 보낸 사람의 주소까지 확인했습니다.',wrong:()=>'',
  tip:()=>ml().res!==null&&!mRows().some(m=>m.id==='r1')?'찾는 메일이 없습니다. 검색어를 활동지로 바꾸고 Enter를 누르세요.':ml().sel==='r5'&&!told('from')?'축제 안내 메일입니다. 공개수업 활동지 메일을 누르세요.':'',
  steps:[
   {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view==='mail'},
   {target:'.w-apps '+W('app','메일'),text:'초록색 메일 아이콘을 누릅니다.',done:()=>chat.view==='mail'},
   {target:W('m-box','in'),text:'왼쪽에서 받은메일함을 누릅니다.',why:'전체메일에는 내가 보낸 메일도 함께 나옵니다.',done:()=>!!ml().saw.in},
   {target:'.w-search',text:'위쪽 메일 검색에 활동지를 쓰고 Enter를 누릅니다.',why:'보낸 사람 이름이나 제목의 일부로 찾을 수 있습니다.',done:()=>!!ml().saw.r1||ml().res!==null&&mRows().some(m=>m.id==='r1')},
   {target:openM('r1'),keep:'.m-row',text:'공개수업 활동지 검토 요청 메일을 누릅니다.',done:()=>!!ml().saw.r1},
   {target:()=>main.querySelector('.m-adr')?'.m-adr':W('m-open','r1'),text:'교사 B는 두 명입니다. 이 메일을 보낸 주소는 무엇인가요?',ask:{id:'from',no:'제목 아래 보낸사람 줄을 보세요.',a:[['teacher12@example.com'],['teacher02@example.com',1],['teacher01@example.com']]},done:()=>told('from')}]},
 mailTo:{role:'교사',app:'mail',ready:'write',title:'받는사람·참조·숨은참조 나누어 보내기',desc:'답할 사람, 진행 상황만 알 사람, 주소를 감출 사람을 구분해 넣습니다.',end:'받는사람과 참조는 서로 보이고, 숨은참조에 넣은 사람은 다른 사람에게 보이지 않습니다.',failTitle:'보낸 메일이 과제와 다릅니다',
  wrong:()=>{const m=sentM();return !m?'':sameWho(m.to,['m1'])&&sameWho(m.cc,['m3'])&&sameWho(m.bcc,['m4'])?'':[...m.to,...m.cc].includes('m4')?'교사 D의 주소가 다른 사람에게 보입니다. 주소를 감출 사람은 숨은참조에 넣어야 합니다.':'받는사람 '+(names(m.to)||'없음')+', 참조 '+(names(m.cc)||'없음')+', 숨은참조 '+(names(m.bcc)||'없음')+'(으)로 보냈습니다. 답할 교사 B(연구부)는 받는사람, 교사 C는 참조, 교사 D는 숨은참조에 넣어야 합니다.'},
  fix:()=>{const w=mw();if(!w)return null;const bad=[...w.to.map(x=>['to',x]),...w.cc.map(x=>['cc',x]),...w.bcc.map(x=>['bcc',x])].find(([k,x])=>({m1:'to',m3:'cc',m4:'bcc'})[x]!==k);return bad?[W('m-un',bad.join(':')),pb(bad[1]).n+'('+pb(bad[1]).org+')은 이 칸에 넣지 않습니다. 이름 옆 ×를 눌러 빼세요.']:null},
  steps:[
   {target:W('m-new'),text:'왼쪽 위 메일쓰기를 누릅니다.',done:()=>!!mw()||!!sentM()},
   {target:pickT('to','m1'),keep:'.w-drop button',text:'받는사람에 교사 B를 쓰고 연구부 교사 B를 고릅니다.',why:'자료를 검토하고 답할 사람입니다. 이름이 같으면 부서를 보세요.',done:()=>!!sentM()||mw()?.to.includes('m1')},
   {target:pickT('cc','m3'),keep:'.w-drop button',text:'참조에 교사 C를 쓰고 고릅니다.',why:'답할 필요는 없고 진행 상황만 알면 되는 사람입니다.',done:()=>!!sentM()||mw()?.cc.includes('m3')},
   {target:W('m-bcc'),text:'참조 옆 화살표를 눌러 숨은참조를 엽니다.',done:()=>!!sentM()||mw()?.bccOn},
   {target:pickT('bcc','m4'),keep:'.w-drop button',text:'숨은참조에 교사 D를 쓰고 고릅니다.',why:'다른 받는 사람에게 이름과 주소가 보이지 않습니다.',done:()=>!!sentM()||mw()?.bcc.includes('m4')},
   {target:'#m_title',text:'제목을 씁니다.',why:'예: [연습] 수업 자료 검토 부탁',done:written},
   {target:W('m-send'),keep:'.m-f .chip',text:'세 칸의 이름을 다시 보고 보내기를 누릅니다.',done:()=>!!sentM()}]},
 mailReply:{role:'교사',app:'mail',ready:'reply',title:'답장, 전체답장, 전달 구분하기',desc:'같은 메일에 세 가지 방법으로 회신하고, 보낸 메일을 다시 보내기까지 엽니다.',end:'답장, 전체답장, 전달, 다시보내기의 차이를 모두 확인했습니다.',failTitle:'보낸 메일이 과제와 다릅니다',
  wrong:()=>{const s=ml().sent,x=s.find(m=>m.ref!=='r1');if(x&&x.mode!=='다시보내기')return '다른 메일을 보냈습니다. 공개수업 활동지 메일에서 회신해야 합니다.';const a=reply1();if(!a&&s[0]?.mode==='전체답장')return '전체답장으로 보내 다른 받는 사람도 모두 보게 됩니다. 보낸 사람에게만 답할 때는 답장을 누릅니다.';if(!a&&s[0]?.mode==='전달')return '전달로 보냈습니다. 보낸 사람에게 답할 때는 답장을 누릅니다.';if(a&&!sameWho([...a.to,...a.cc,...a.bcc],['m1']))return '답장에 다른 사람을 더했습니다. 보낸 사람인 교사 B에게만 보내야 합니다.';const f=fwd();return f&&!f.to.includes('m4')?'교사 D가 아닌 사람에게 전달했습니다.':''},
  steps:[
   {target:openM('r1'),text:'공개수업 활동지 검토 요청 메일을 누릅니다.',done:()=>!!ml().saw.r1},
   {target:backTo('r1','m-re','답장'),keep:'.m-tools .grp button,'+W('m-send'),text:'위쪽 답장을 누릅니다.',why:'보낸 사람에게만 회신합니다.',done:()=>!!reply1()||mw()?.mode==='답장'},
   {target:goSend,keep:'.m-f .chip',text:'답을 쓰고 위쪽 보내기를 누릅니다.',why:'예: 오늘 안에 확인하겠습니다.',done:()=>!!reply1()},
   {target:backTo('r1','m-re','전체답장'),keep:'.m-tools .grp button,'+W('m-send'),text:'같은 메일에서 전체답장을 누릅니다.',why:'함께 받은 사람도 답변을 봐야 할 때 사용합니다.',done:()=>!!replyAll()||mw()?.mode==='전체답장'},
   {target:'[data-k="to"] .m-in',keep:'[data-k="cc"] .chip',text:'지금 보내면 누가 받나요? 받는사람과 참조를 보고 고르세요.',ask:{id:'all',no:'참조 칸에 있는 사람도 메일을 받습니다.',a:[['교사 B'],['교사 B와 교사 C'],['교사 B, 교사 C, 교사 E',1]]},done:()=>!!replyAll()||told('all')},
   {target:goSend,text:'답을 쓰고 보내기를 누릅니다.',why:'예: 협의회에서 함께 보겠습니다.',done:()=>!!replyAll()},
   {target:backTo('r1','m-re','전달'),keep:'.m-tools .grp button,'+W('m-send'),text:'같은 메일에서 전달을 누릅니다.',why:'이 메일을 받지 않은 다른 사람에게 보낼 때 사용합니다.',done:()=>!!fwd()||mw()?.mode==='전달'},
   {target:pickT('to','m4'),keep:'.w-drop button',text:'받는사람에 교사 D를 쓰고 고릅니다.',why:'전달은 받는사람이 비어 있습니다.',done:()=>!!fwd()||mw()?.to.includes('m4')},
   {target:W('m-send'),keep:'.m-orig',text:'원문에 공개하면 안 되는 내용이 없는지 보고 보내기를 누릅니다.',done:()=>!!fwd()},
   {target:W('m-box','sent'),text:'왼쪽 보낸메일함을 누릅니다.',done:()=>!!ml().saw.sent},
   {target:openM('t1'),text:'3월 학년 회의 자료 메일을 누릅니다.',done:()=>!!ml().saw.t1},
   {target:backTo('t1','m-re','다시보내기'),text:'위쪽 다시보내기를 누릅니다.',why:'보낸 메일의 내용이 그대로 들어간 새 메일이 열립니다.',done:reSend}]},
 mailFile:{role:'교사',app:'mail',ready:'file',title:'첨부파일이 있는 메일 보내기',desc:'회의 자료의 최종본을 첨부하고, 받는 사람과 파일을 다시 본 뒤 보냅니다.',end:'최종본을 첨부해 교사 C에게 보냈습니다. 보낸메일함에서 다시 볼 수 있습니다.',failTitle:'보낸 메일이 과제와 다릅니다',
  wrong:()=>{const m=sentM();return !m?'':!m.f?'파일을 첨부하지 않고 보냈습니다.':m.f!==F1?'초안을 첨부했습니다. 보내기 전에 파일 이름과 버전을 확인하세요.':!sameWho([...m.to,...m.cc,...m.bcc],['m3'])?'받는 사람이 '+names([...m.to,...m.cc,...m.bcc])+'입니다. 교사 C에게만 보내야 합니다.':m.body.trim().length<2?'본문 없이 보냈습니다. 무엇을 해 달라는지 함께 적어야 합니다.':''},
  fix:()=>mw()?.f===F0?[W('m-unf','1'),'초안을 첨부했습니다. 파일 이름 앞 ×를 눌러 빼고 최종본을 고르세요.']:null,
  steps:[
   {target:W('m-new'),text:'왼쪽 위 메일쓰기를 누릅니다.',done:()=>!!mw()||!!sentM()},
   {target:pickT('to','m3'),keep:'.w-drop button',text:'받는사람에 교사 C를 쓰고 소속을 확인해 고릅니다.',done:()=>!!sentM()||mw()?.to.includes('m3')},
   {target:'#m_title',text:'제목에 용건을 씁니다.',why:'예: [연습] 3월 학년 회의 자료',done:written},
   {target:'#m_body',text:'본문에 요청과 기한을 씁니다.',why:'예: 회의 전까지 2쪽을 읽어 주세요.',done:()=>!!sentM()||mw()?.body.trim().length>=2},
   {target:W('m-at'),text:'본문 위 파일첨부를 누릅니다.',done:()=>!!sentM()||!!ml().win||!!mw()?.f||!!mw()?.at},
   {target:()=>mw()?.at?W('m-pc'):W('m-at'),text:'내 PC를 누릅니다.',done:()=>!!sentM()||!!ml().win||!!mw()?.f},
   {target:W('win-at',F1),keep:'.f-item',text:'두 파일의 이름을 비교하고 최종본을 누릅니다.',done:()=>!!sentM()||ml().win?.on===F1||mw()?.f===F1},
   {target:W('win-ok'),text:'열기를 누릅니다.',done:()=>!!sentM()||mw()?.f===F1},
   {target:W('m-send'),keep:'.m-f .chip',text:'받는 사람과 첨부 파일을 다시 보고 보내기를 누릅니다.',done:()=>!!sentM()}]},
 mailCheck:{role:'교사',app:'mail',ready:'check',title:'읽었는지 확인하고 잘못 보낸 메일 취소하기',desc:'받는 사람별로 읽은 시간을 보고, 다른 부서로 잘못 보낸 메일을 취소합니다.',end:'읽지 않은 사람을 확인하고 잘못 보낸 메일을 취소했습니다. 외부 주소로 보낸 메일은 취소해도 상대 메일함에 남습니다.',failTitle:'결과가 과제와 다릅니다',
  wrong:()=>ml().off.some(x=>x!=='t2:m2')?'취소하면 안 되는 메일을 취소했습니다. 교육정보부 장비 점검표 메일만 취소해야 합니다.':'',
  steps:[
   {target:W('m-box','sent'),keep:W('m-box','check'),text:'왼쪽 보낸메일함을 누릅니다.',why:'보낸 메일의 제목과 시간을 확인합니다.',done:()=>!!ml().saw.sent},
   {target:W('m-box','check'),text:'왼쪽 수신확인을 누릅니다.',done:()=>!!ml().saw.check},
   {target:()=>main.querySelector('.m-check')?W('m-more','t1'):W('m-box','check'),text:'3월 학년 회의 자료 앞의 ‘3명 중 2명 읽음’을 눌러 펼칩니다.',done:()=>!!ml().saw.mt1},
   {target:()=>!main.querySelector('.m-check')?W('m-box','check'):main.querySelector('.m-subs')?'.m-subs':W('m-more','t1'),text:'아직 읽지 않은 사람은 누구인가요?',ask:{id:'read',no:'시간 대신 ‘읽지않음’이라고 적힌 사람을 찾으세요.',a:[['교사 B'],['교사 C'],['교사 D',1]]},done:()=>told('read')},
   {target:()=>main.querySelector('.m-check')?W('m-off','t2:m2'):W('m-box','check'),text:'교육정보부로 갈 점검표를 교무부에 보냈습니다. 그 메일의 발송취소를 누릅니다.',why:'보낸 지 24시간이 지났고 상대가 읽었다면 취소할 수 없습니다.',done:()=>ml().ask==='t2:m2'||cancelled('t2:m2')},
   {target:W('m-off-ok'),keep:'.m-ask p',text:'확인을 누릅니다.',why:'이 창에는 메일 제목이 나오지 않습니다. 발송취소를 누르기 전에 제목과 받는 사람을 봐야 합니다.',done:()=>cancelled('t2:m2')}]},
 bookOrg:{role:'교사',app:'book',ready:'org',title:'조직도에서 구성원을 찾아 메일 보내기',desc:'이름이 기억나지 않을 때 부서에서 사람을 찾습니다.',end:'교육정보부의 부장교사를 찾아 메일쓰기를 열었습니다.',wrong:()=>'',
  tip:()=>mw()&&chat.view==='mail'&&!mw().to.includes('m3')?'교사 C가 받는사람에 없습니다. 주소록으로 돌아가 교사 C를 선택하세요.':'',
  steps:[
   {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view==='book'||kGoal('m3')||!!chat.book.saw['교육정보부']},
   {target:'.w-apps '+W('app','주소록'),text:'청록색 주소록 아이콘을 누릅니다.',done:()=>chat.view==='book'||kGoal('m3')||!!chat.book.saw['교육정보부']},
   {target:W('k-org','교육정보부'),text:'왼쪽 조직도에서 교육정보부를 누릅니다.',done:()=>!!chat.book.saw['교육정보부']},
   {target:()=>main.querySelector('.k-tb')&&chat.book.org==='교육정보부'?'.k-tb':W('k-org','교육정보부'),text:'이 부서의 부장교사는 누구인가요?',ask:{id:'job',no:'직책/직급 칸을 보세요.',a:[['교사 C',1],['교사 E'],['교사 F']]},done:()=>told('job')},
   {target:()=>main.querySelector(W('k-tick','m3'))?W('k-tick','m3'):W('k-org','교육정보부'),keep:'.nm',text:'교사 C 이름 앞의 네모를 누릅니다.',done:()=>chat.book.tick.includes('m3')||kGoal('m3')},
   {target:W('k-mail'),text:'위쪽 메일을 누릅니다.',why:'받는사람이 채워진 메일쓰기가 열립니다.',done:()=>kGoal('m3')}]},
 bookFind:{role:'교사',app:'book',ready:'find',title:'이름으로 검색하고 같은 이름 구별하기',desc:'이름이 같은 두 사람을 부서와 이메일로 구별하고 프로필에서 메시지를 엽니다.',end:'연구부 교사 B를 찾아 1:1 메시지방을 열었습니다.',wrong:()=>'',
  tip:()=>chat.view==='book'&&chat.book.res!==null&&!kList().some(p=>p.id==='m1')?'찾는 사람이 없습니다. 검색어를 교사 B로 바꾸고 Enter를 누르세요.':chat.view==='book'&&chat.book.sel==='m2'?'교무부 교사 B입니다. 연구부 교사 B를 누르세요.':chat.view==='message'&&chat.fx.mate!=='연구부'?'다른 사람과의 대화방입니다. 주소록으로 돌아가 연구부 교사 B를 고르세요.':'',
  steps:[
   {target:'.w-search',text:'위쪽 검색창에 교사 B를 쓰고 Enter를 누릅니다.',why:'이름 대신 부서명으로도 찾을 수 있습니다.',done:()=>!!chat.book.saw.pm1||chat.book.res!==null&&kList().some(p=>p.id==='m1')},
   {target:'.k-tb',text:'이름이 같은 사람이 두 명입니다. 둘을 구별하려면 무엇을 보나요?',ask:{id:'who',no:'두 줄에서 서로 다른 칸을 찾으세요.',a:[['직책/직급'],['부서와 이메일',1],['소속 학교']]},done:()=>told('who')},
   {target:()=>main.querySelector(W('k-open','m1'))?W('k-open','m1'):'.w-search',keep:'.k-r span',text:'연구부 교사 B의 이름을 누릅니다.',done:()=>!!chat.book.saw.pm1},
   {target:()=>chat.book.sel==='m1'?'.k-prof '+W('k-go','message'):main.querySelector(W('k-open','m1'))?W('k-open','m1'):'.w-search',keep:'.k-prof h2,.k-prof dd',text:'오른쪽 프로필의 이름과 소속을 확인하고 메시지를 누릅니다.',done:()=>chat.view==='message'&&chat.room==='mate'&&chat.fx.mate==='연구부'}]}
});
