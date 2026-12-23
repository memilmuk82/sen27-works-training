/* 프로젝트 과제 (매뉴얼 112~135쪽) */
const jN1='[연습] 교실 B 점검표 갱신',jN2='[연습] 2027 교내 행사',jN3='[연습] 별도 점검 사업',jY3=['2025','2026','2027'],jMine=()=>jS().tasks.find(t=>t.mine),jMade=()=>jS().projs.find(p=>p.made),jCopy=()=>jS().projs.find(p=>p.copy),jPk=k=>jS().pop?.k===k;
const jFound=()=>wNorm(jS().did.q||'').includes('교실b');
const jCom=()=>jT('t1').cm.some(c=>c.mine),jInf='.pj-h '+W('j-info'),jShutI='.pj-i h2 '+W('j-info');
/* 상자가 열려 있으면 그 안을, 아니면 상자를 여는 단추를 가리킨다 */
const jIn=(k,id,q)=>()=>jPk(k)?q():W('j-pop',k+(id?'|'+id:''));
/* 엉뚱한 화면으로 갔을 때 돌아오는 길. o.open 열어도 되는 업무, o.dlg 써도 되는 창, o.list 목록 보기가 필요함 */
const jBack=(pid,o={})=>{const s=jS();if(chat.view!=='proj')return null;
 for(const [k,x] of [['mk','j-mkx'],['np','j-npx'],['cp','j-cpx'],['cf','j-cfx']])if(s[k]&&k!==o.dlg)return [W(x),'지금은 쓰지 않는 창입니다. 취소를 누릅니다.'];
 if(s.view&&!o.view)return [W('j-vx'),'미리보기를 닫습니다.'];
 if(s.nav!=='proj'||s.at!==pid)return s.fly?[W('j-proj',pid),jOf(pid).n+'을 누릅니다.'.replace('을',(jOf(pid).n.charCodeAt(jOf(pid).n.length-1)-44032)%28?'을':'를')]:[W('j-nav','join'),'다른 화면입니다. 왼쪽 참여 중 프로젝트를 누릅니다.'];
 if(s.open&&!(o.open||[]).includes(s.open))return ['.pj-dt '+W('j-shut'),'이번에 볼 업무가 아닙니다. 오른쪽 위 ×를 눌러 닫습니다.'];
 if(o.list&&s.tab!=='list')return [W('j-tab','list'),'목록 탭을 누릅니다.'];
 return null};
Object.assign(tasks,{
 projOpen:{role:'교사',app:'proj',ready:'view',title:'프로젝트를 열고 목록·보드·타임라인 보기',desc:'서비스 모음에서 프로젝트를 열어 업무 목록을 읽고 보기를 바꿉니다.',end:'참여 중인 프로젝트를 찾아 열고 세 가지 보기로 업무를 확인했습니다.',wrong:()=>'',
  fix:()=>jS().did.seen.p1?jBack('p1'):null,
  steps:[
   {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view==='proj'},
   {target:'.w-apps '+W('app','프로젝트'),text:'프로젝트 아이콘을 누릅니다.',done:()=>chat.view==='proj'},
   {target:W('j-nav','join'),text:'왼쪽 참여 중 프로젝트를 누릅니다.',done:()=>jS().fly||!!jS().did.seen.p1},
   {target:()=>W(jS().fly?'j-proj':'j-nav',jS().fly?'p1':'join'),keep:'.pj-fly button',text:P1+'를 누릅니다.',why:'자물쇠는 초대받은 멤버만 보는 보안 프로젝트입니다.',done:()=>!!jS().did.seen.p1},
   {target:'.pj-r[data-pj="a5"]',keep:'.pj-r .pj-ok',text:'이미 끝난 업무는 몇 개인가요?',ask:{id:'done',no:'왼쪽 동그라미가 보라색으로 채워진 업무를 세어 보세요.',a:[['없음'],['1개',1],['4개']]},done:()=>told('done')},
   {target:W('j-tab','board'),text:'보드 탭을 누릅니다.',why:'완료 상태 같은 기준별로 업무를 모아 봅니다.',done:()=>!!jS().did.board},
   {target:W('j-tab','time'),text:'타임라인 탭을 누릅니다.',why:'업무 기간을 날짜 막대로 봅니다. 프로젝트마다 보이는 탭은 다를 수 있습니다.',done:()=>!!jS().did.time},
   {target:'.pj-tl .rt header',text:'막대가 없는 업무는 무엇이 빠졌나요?',ask:{id:'bar',no:'목록 탭에서 그 업무의 기한 칸이 비어 있는지 떠올려 보세요.',a:[['담당자'],['기한',1],['첨부파일']]},done:()=>told('bar')}]},
 projTask:{role:'교사',app:'proj',ready:'p-make',title:'프로젝트에 새 업무 만들기',desc:'제목, 담당자, 기한, 내용을 정해 업무를 만들고 목록에서 확인합니다.',end:'담당자와 기한이 있는 업무를 만들고 다시 열어 확인했습니다.',failTitle:'만든 업무가 과제와 다릅니다',
  wrong:()=>{const t=jMine();return !t?'':t.p!=='p2'?'다른 프로젝트에 만들었습니다. 생성하기 전에 프로젝트 이름을 확인하세요.':!t.who.includes('me')||t.due!=='12-28'?'담당자나 기한이 과제와 다릅니다. 실제로는 업무를 열어 고칠 수 있습니다. 이번에는 처음부터 다시 만들어 보세요.':''},
  fix:()=>{const m=jS().mk,x=m?.who.find(w=>w!=='me');return x?[W('j-unwho',x),jP[x].n+' ('+jP[x].d+')을 담당자로 골랐습니다. 이름 옆 ×를 누릅니다.']:jBack('p2',{dlg:'mk',open:[jMine()?.id]})},
  steps:[
   {target:W('j-new'),text:'오른쪽 위 업무 생성을 누릅니다.',done:()=>!!jS().mk||!!jMine()},
   {target:'#jNew',text:'제목에 '+jN1+'을 씁니다.',why:'무엇을 할지 제목만 보고 알 수 있게 씁니다.',done:()=>!!jMine()||wNorm(jS().mk?.t||'')===wNorm(jN1)},
   {target:'.pj-mk .pc',text:'이 업무는 어느 프로젝트에 들어가나요?',ask:{id:'where',no:'제목 아래 파란 테두리 안의 이름을 보세요.',a:[[P1],[P2,1],[P3]]},done:()=>told('where')},
   {target:W('j-me'),text:'나에게 할당 아이콘을 누릅니다.',why:'왼쪽 사람 아이콘을 누르면 다른 멤버를 고릅니다.',done:()=>!!jMine()||!!jS().mk?.who.includes('me')},
   {target:W('j-pop','due|mk'),text:'달력 모양의 기한 아이콘을 누릅니다.',done:()=>!!jMine()||jPk('due')||jS().mk?.due==='12-28'},
   {target:jIn('due','mk',()=>W('j-day','12-28')),keep:'.pj-pop .cal button',text:'12월 28일을 누릅니다.',done:()=>!!jMine()||jS().mk?.due==='12-28'},
   {target:'#jNb',text:'내용에 할 일과 완료 기준을 적습니다.',why:'예: 점검표에 교실 B 결과를 적으면 완료',done:()=>!!jMine()||(jS().mk?.body.trim().length>=5)},
   {target:W('j-mk'),text:'생성을 누릅니다.',done:()=>!!jMine()},
   {target:()=>W('j-open',jMine()?.id),text:'목록에 새로 생긴 업무 제목을 누릅니다.',done:()=>!!jMine()&&jS().open===jMine().id}]},
 projDone:{role:'교사',app:'proj',ready:'p-log',title:'업무에 댓글을 남기고 완료하기',desc:'첨부파일을 확인하고 결정한 내용을 댓글로 남긴 뒤 업무를 완료합니다.',end:'업무를 완료했고 댓글과 첨부파일이 기록으로 남았습니다.',wrong:()=>'',
  fix:()=>jBack('p2',{open:['t1'],view:!told('left')}),
  steps:[
   {target:W('j-open','t1'),text:'업무 제목 '+TB+'을 누릅니다.',done:()=>!!jS().did.o_t1},
   {target:()=>jS().open?W('j-file',TF):W('j-open','t1'),text:'첨부파일을 눌러 엽니다.',done:()=>jS().did.file==='t1'},
   {target:'.dv-pv article p:last-child',text:'점검표에서 아직 남은 일은 무엇인가요?',ask:{id:'left',no:'점검표의 마지막 줄을 보세요.',a:[['교실 A 점검'],['교실 B 예비 케이블 확인',1],['점검표 인쇄']]},done:()=>told('left')},
   {target:W('j-vx'),text:'×를 눌러 미리보기를 닫습니다.',done:()=>!jS().view},
   {target:()=>jS().open?'#jCom':W('j-open','t1'),text:'댓글 쓰기에 확인한 내용을 적습니다.',why:'예: 교실 B 예비 케이블 1개를 확인했습니다.',done:()=>jCom()||jS().com.trim().length>=5},
   {target:()=>jS().open?W('j-com'):W('j-open','t1'),text:'등록을 누릅니다.',why:'담당자와 댓글에서 부른 멤버에게 알림이 갑니다.',done:jCom},
   {target:()=>jS().open?'.pj-dt '+W('j-done','t1'):W('j-done','t1'),text:'왼쪽 위 완료로 표시를 누릅니다.',done:()=>jT('t1').done},
   {target:'.pj-dt '+W('j-shut'),text:'×를 눌러 목록으로 돌아갑니다.',done:()=>!jS().open},
   {target:'.pj-r[data-pj="t1"]',text:'완료한 업무의 댓글과 첨부파일은 어떻게 되었나요?',ask:{id:'kept',no:'업무 제목을 다시 눌러 댓글과 첨부파일이 있는지 확인해 보세요.',a:[['그대로 남았다',1],['함께 지워졌다']]},done:()=>told('kept')}]},
 projLink:{role:'교사',app:'proj',ready:'p-link',title:'올해 업무와 지난해 업무 연결하기',desc:'올해 업무에 지난해 원본을 관련 업무로 연결하고 두 업무를 오갑니다.',end:'올해 업무에서 지난해 기록을 열어 읽고 다시 돌아왔습니다.',wrong:()=>'',
  fix:()=>{const l=jT('t2').rel,x=l.find(i=>i!=='t1'),b=jBack('p2',{open:l.includes('t1')?['t1','t2']:['t2']});return b||(x&&jS().open==='t2'?[W('j-unrel',x),(jT(x).p==='p3'?'제목은 같지만 '+P3+'에 있는 업무입니다.':'지난해 원본이 아닌 업무입니다.')+' 이름 옆 ×를 눌러 빼세요.']:null)},
  steps:[
   {target:'.pj-r[data-pj="t1"]',keep:'.pj-r .nm',text:'해마다 반복하는 업무는 어떻게 만드나요?',ask:{id:'how',no:'지난해 업무와 댓글이 그대로 남아 있는 방법을 고르세요.',a:[['지난해 업무를 고쳐 쓴다'],['같은 프로젝트에 학년도를 붙여 새로 만든다',1],['프로젝트를 해마다 복제한다']]},done:()=>told('how')},
   {target:W('j-open','t2'),text:'올해 업무 [2027] '+TB+'을 누릅니다.',done:()=>jS().open==='t2'||!!jS().did.g_t2_t1},
   {target:()=>jS().open?W('j-pop','rel|t2'):W('j-open','t2'),text:'아래쪽 관련 리소스 추가를 누릅니다.',done:()=>jPk('rel')||jPk('relq')||jT('t2').rel.includes('t1')},
   {target:()=>jS().open?jIn('rel','t2',()=>W('j-relq'))():W('j-open','t2'),text:'관련 업무 추가를 누릅니다.',done:()=>jPk('relq')||jT('t2').rel.includes('t1')},
   {target:()=>!jS().open?W('j-open','t2'):jPk('relq')?W('j-rel','t1'):jIn('rel','t2',()=>W('j-relq'))(),keep:'.pj-pop .rr',text:'오른쪽에 '+P2+'라고 적힌 업무를 누릅니다.',why:'제목이 같은 업무가 두 개입니다. 프로젝트 이름까지 확인하세요.',done:()=>jT('t2').rel.includes('t1')},
   {target:()=>jS().open==='t2'?W('j-go','t1'):W('j-open','t2'),text:'연결된 지난해 업무 제목을 누릅니다.',done:()=>!!jS().did.g_t2_t1},
   {target:()=>jS().open==='t1'?'.pj-dt .cm':W('j-open','t1'),text:'지난해 댓글에 남긴 판단은 무엇인가요?',ask:{id:'memo',no:'댓글 탭의 인계 메모를 읽어 보세요.',a:[['예비 케이블 1개만 확인',1],['모든 교실을 다시 점검'],['케이블을 새로 구입']]},done:()=>told('memo')},
   {target:()=>jS().open==='t1'?W('j-go','t2'):W('j-open','t1'),text:'관련 리소스에서 [2027] 업무를 눌러 돌아옵니다.',why:'한쪽에서 연결하면 상대 업무에도 자동으로 보입니다.',done:()=>!!jS().did.g_t1_t2}]},
 projFind:{role:'교사',app:'proj',ready:'p-find',title:'지난해 완료한 업무 다시 찾기',desc:'업무 검색으로 지난해 기록을 찾아 판단한 이유를 읽습니다.',end:'지난해 업무를 찾아 댓글을 읽고 검색을 종료했습니다.',wrong:()=>'',
  fix:()=>jBack('p2',{open:['t1']}),
  steps:[
   {target:'#jq',text:'오른쪽 업무 검색에 교실 B를 씁니다.',done:()=>jFound()||wNorm(jS().qt).includes('교실b')},
   {target:W('j-find'),text:'돋보기를 누릅니다.',done:jFound},
   {target:W('j-open','t1'),keep:'.pj-r .nm',text:'보라색 완료 표시가 있는 업무를 누릅니다.',why:'제목에 올해나 다른 연도가 붙은 업무와 구별하세요.',done:()=>!!jS().did.o_t1},
   {target:()=>jS().open?'.pj-dt .cm':W('j-open','t1'),text:'이 기록을 보면 올해 무엇부터 하면 되나요?',ask:{id:'first',no:'아래쪽 댓글의 인계 메모를 읽어 보세요.',a:[['교실 A 재점검'],['교실 B 예비 케이블 1개 확인',1],['점검표 새로 만들기']]},done:()=>told('first')},
   {target:()=>jS().open?'.pj-dt .cm':W('j-open','t1'),text:'댓글에만 적은 말로도 이 업무를 검색할 수 있을까요?',ask:{id:'title',no:'업무 검색은 제목과 화면에 보이는 필드 값에서만 찾습니다.',a:[['찾을 수 있다'],['찾기 어렵다. 제목에도 핵심 낱말을 남긴다',1]]},done:()=>told('title')},
   {target:'.pj-dt '+W('j-shut'),text:'×를 눌러 업무를 닫습니다.',done:()=>!jS().open},
   {target:W('j-qx'),text:'검색창 옆 ×를 눌러 검색을 종료합니다.',done:()=>!jS().q}]},
 projMember:{role:'교사',app:'proj',ready:'p-member',title:'후임자를 추가하고 담당자 바꾸기',desc:'교사 B(연구부)를 편집자로 추가하고 남은 업무의 담당자로 바꿉니다.',end:'후임자를 멤버로 추가하고 남은 업무의 담당자를 바꿨습니다.',wrong:()=>'',
  fix:()=>{const s=jS(),p=jOf('p2'),x=s.add.l.find(i=>i!=='m1'),b=jBack('p2',{open:p.mem.m1?['t1']:[]}),m=Object.keys(p.mem).find(i=>i!=='me'&&i!=='m1'),bad=m||(p.mem.m1&&p.mem.m1!=='편집자'?'m1':'');if(b)return b;
   if(bad&&(!s.info||s.itab!=='멤버'))return s.open?['.pj-dt '+W('j-shut'),'추가한 멤버를 고쳐야 합니다. ×를 누릅니다.']:!s.info?[jInf,'추가한 멤버를 고쳐야 합니다. 프로젝트 정보를 누릅니다.']:[W('j-itab','멤버'),'멤버 탭을 누릅니다.'];
   if(m)return [jIn('role',m,()=>W('j-role',m+'|x'))(),jP[m].n+' ('+jP[m].d+')을 추가했습니다. 권한 메뉴에서 제외하기를 누릅니다.'];
   if(bad)return [jIn('role','m1',()=>W('j-role','m1|편집자'))(),p.mem.m1+' 권한으로 추가했습니다. 권한 메뉴에서 편집자로 바꿉니다.'];
   if(x)return [W('j-unadd',x),jP[x].n+' ('+jP[x].d+')을 골랐습니다. 이름 옆 ×를 누릅니다.'];
   const w=jT('t1').who.find(i=>i!=='me'&&i!=='m1');return w&&s.open?[W('j-unwho',w),jP[w].n+' ('+jP[w].d+')이 담당자로 들어갔습니다. ×를 누릅니다.']:null},
  steps:(at=>[
   {target:jInf,text:'오른쪽 위 프로젝트 정보(ⓘ)를 누릅니다.',done:()=>at()||jS().info},
   {target:()=>jS().info?W('j-itab','멤버'):jInf,text:'멤버 탭을 누릅니다.',done:()=>at()||jS().info&&jS().itab==='멤버'},
   {target:'#jMem',text:'입력칸에 교사 B를 씁니다.',why:'부서 전체가 아니라 후임자 한 사람을 찾습니다.',done:()=>at()||jS().add.l.length>0||wNorm(jS().add.q)==='교사b'},
   {target:()=>jS().add.q?W('j-pick','m1'):'#jMem',keep:'.pj-sg button',text:'교사 B(연구부)를 누릅니다.',why:'이름이 같은 사람이 있습니다. 부서를 확인하세요.',done:()=>at()||jS().add.l.includes('m1')},
   {target:W('j-add'),keep:'.pj-i .ad .rl',text:'권한이 편집자인지 확인하고 추가를 누릅니다.',done:()=>at()},
   {target:jShutI,text:'×를 눌러 프로젝트 정보를 닫습니다.',done:()=>!jS().info||jT('t1').who.includes('m1')},
   {target:W('j-open','t1'),text:'남은 업무 '+TB+'을 누릅니다.',why:'멤버로 추가해도 업무 담당자는 바뀌지 않습니다.',done:()=>jS().open==='t1'||jT('t1').who.includes('m1')},
   {target:()=>jS().open?'.pj-dt '+W('j-pop','who|t1'):W('j-open','t1'),text:'담당자를 누릅니다.',done:()=>jPk('who')||jT('t1').who.includes('m1')},
   {target:()=>jS().open?jPk('who')?W('j-who','m1'):'.pj-dt '+W('j-pop','who|t1'):W('j-open','t1'),keep:'.pj-pop .pp',text:'교사 B(연구부)를 누릅니다.',done:()=>jT('t1').who.includes('m1')},
   {target:()=>jS().open?W('j-unwho','me'):W('j-open','t1'),keep:'.pj-dt .ch',text:'교사 A 이름 옆 ×를 누릅니다.',why:'후임자만 담당자로 남아야 합니다.',done:()=>jT('t1').who.join()==='m1'}])(()=>!!jOf('p2').mem.m1)},
 projMaster:{role:'교사',app:'proj',ready:'p-master',title:'마스터를 넘기고 프로젝트에서 나가기',desc:'후임자에게 마스터 권한을 주고 확인한 뒤 전임자인 나를 제외합니다.',end:'후임자가 마스터로 남았고, 전임자는 더 이상 이 프로젝트를 볼 수 없습니다.',failTitle:'후임자가 제외되었습니다',
  wrong:()=>jOf('p2').mem.m1?'':'후임자인 교사 B를 제외했습니다. 제외하면 바로 권한이 사라집니다. 누르기 전에 이름을 확인하세요.',
  fix:()=>{const s=jS();if(s.did.left?.me)return null;return jBack('p2')||(!s.info?[jInf,'오른쪽 위 프로젝트 정보(ⓘ)를 누릅니다.']:s.itab!=='멤버'?[W('j-itab','멤버'),'멤버 탭을 누릅니다.']:null)},
  steps:(ok=>[
   {target:()=>jS().info?W('j-itab','멤버'):jInf,text:'프로젝트 정보의 멤버 탭을 엽니다.',done:()=>jS().info&&jS().itab==='멤버'||!!jS().did.left?.me},
   {target:W('j-pop','role|m1'),text:'교사 B의 권한 메뉴를 누릅니다.',done:()=>jPk('role')&&jS().pop.id==='m1'||ok()},
   {target:()=>jS().pop?.id==='m1'?W('j-role','m1|마스터'):W('j-pop','role|m1'),keep:'.pj-pop button',text:'마스터를 누릅니다.',why:'업무 담당자와 마스터는 다릅니다. 프로젝트를 관리할 사람에게만 줍니다.',done:ok},
   {target:W('j-pop','role|m1'),keep:'.pj-i .mm',text:'내가 나가기 전에 누구 계정으로 원본 업무를 열어 봐야 하나요?',ask:{id:'who',no:'앞으로 이 기록을 볼 사람이 직접 열어 봐야 합니다.',a:[['내 계정'],['후임자 본인 계정',1],['학교 관리자 계정']]},done:()=>told('who')},
   {target:W('j-pop','role|me'),text:'내 이름(교사 A)의 권한 메뉴를 누릅니다.',why:'실제로는 후임자가 확인을 마친 뒤에 누릅니다.',done:()=>jPk('role')&&jS().pop.id==='me'||!!jS().did.left?.me},
   {target:()=>jS().pop?.id==='me'?W('j-role','me|x'):W('j-pop','role|me'),keep:'.pj-pop button',text:'제외하기를 누릅니다.',why:'바로 적용되고, 다시 들어오려면 마스터의 승인이 필요합니다.',done:()=>!!jS().did.left?.me},
   {target:'.pj-no b',text:'내가 만든 업무와 댓글은 어떻게 되나요?',ask:{id:'kept',no:'제외는 멤버만 빼는 일입니다. 업무 삭제와 다릅니다.',a:[['프로젝트에 그대로 남는다',1],['함께 삭제된다']]},done:()=>told('kept')}])(()=>jOf('p2').mem.m1==='마스터')},
 projField:{role:'교사',app:'proj',ready:'p-field',title:'학년도 필드 만들기',desc:'단일 선택 필드에 2025, 2026, 2027을 넣고 업무마다 학년도를 정합니다.',end:'학년도 필드를 만들고 지난해와 올해 업무에 값을 넣었습니다.',failTitle:'만든 필드가 과제와 다릅니다',
  wrong:()=>{const f=jOf('p2').fs[0];return !f?'':f.n!=='학년도'?'필드명이 학년도가 아닙니다. 확인을 누르기 전에 이름을 보세요.':f.o.join()!==jY3.join()?'옵션이 2025, 2026, 2027과 다릅니다. 실제로는 커스텀 필드 설정에서 고칠 수 있습니다. 이번에는 처음부터 다시 만들어 보세요.':''},
  fix:()=>jBack('p2',{dlg:'cf',list:true}),
  steps:(f=>[
   {target:W('j-pop','addf'),text:'열 제목 오른쪽의 +를 누릅니다.',done:()=>!!f()||!!jS().cf||jPk('addf')},
   {target:()=>jIn('addf','',()=>W('j-cf','단일 선택'))(),keep:'.pj-pop button',text:'단일 선택을 누릅니다.',why:'필드 유형은 만든 뒤에 바꿀 수 없습니다.',done:()=>!!f()||!!jS().cf},
   {target:'#jFn',text:'필드명에 학년도를 씁니다.',done:()=>!!f()||jS().cf?.n.trim()==='학년도'},
   {target:()=>{const o=jS().cf?.o||[],i=jY3.findIndex((y,n)=>o[n]?.trim()!==y);return i<0||i>=o.length?W('j-oa'):'#jO'+i},keep:'.pj-d .oi',text:'옵션에 2025, 2026, 2027을 한 줄에 하나씩 씁니다.',why:'옵션 추가를 누르면 다음 줄이 생깁니다.',done:()=>!!f()||jS().cf?.o.map(x=>x.trim()).filter(Boolean).join()===jY3.join()},
   {target:W('j-cfo'),text:'확인을 누릅니다.',done:()=>!!f()},
   {target:()=>W('j-pop','cell|t1|'+f()?.id),keep:'.pj-r .nm',text:'지난해 업무의 학년도 칸을 누릅니다.',why:'제목에 연도가 없고 완료 표시가 있는 업무입니다.',done:()=>jPk('cell')&&jS().pop.id.startsWith('t1|')||jT('t1').x[f()?.id]==='2026'},
   {target:()=>jS().pop?.id?.startsWith('t1|')?W('j-cell','t1|'+f().id+'|2026'):W('j-pop','cell|t1|'+f()?.id),keep:'.pj-pop button',text:'2026을 누릅니다.',done:()=>jT('t1').x[f()?.id]==='2026'},
   {target:()=>W('j-pop','cell|t2|'+f()?.id),keep:'.pj-r .nm',text:'[2027] '+TB+'의 학년도 칸을 누릅니다.',done:()=>jPk('cell')&&jS().pop.id.startsWith('t2|')||jT('t2').x[f()?.id]==='2027'},
   {target:()=>jS().pop?.id?.startsWith('t2|')?W('j-cell','t2|'+f().id+'|2027'):W('j-pop','cell|t2|'+f()?.id),keep:'.pj-pop button',text:'2027을 누릅니다.',done:()=>jT('t2').x[f()?.id]==='2027'}])(()=>jOf('p2').fs[0])},
 projFilter:{role:'교사',app:'proj',ready:'p-group',title:'학년도별로 묶고 올해 업무만 보기',desc:'학년도로 그룹을 나누고 필터로 2027년 업무만 남깁니다.',end:'학년도로 묶고 거른 뒤 필터를 해제해 전체 업무로 돌아왔습니다.',failTitle:'함께 쓰는 화면이 바뀌었습니다',
  wrong:()=>jS().did.saved?'뷰 저장을 눌러 모든 멤버의 화면이 바뀌었습니다. 혼자 볼 때는 저장하지 않습니다.':'',
  fix:()=>{const s=jS(),b=jBack('p2',{list:true}),x=s.fv.find(v=>v!=='2027');return b||((x!==undefined||s.quick.length)&&!s.did.clear?jPk('flt')?x!==undefined?['.pj-pop .op [aria-label="'+(x||'없음')+'"]',(x||'없음')+'을 골랐습니다. 다시 눌러 체크를 풉니다.']:[W('j-qk',s.quick[0]),'빠른 필터가 켜져 있습니다. 다시 눌러 끕니다.']:[W('j-pop','flt'),'필터를 다시 엽니다.']:null)},
  steps:(ok=>[
   {target:W('j-pop','grp'),text:'위쪽 그룹을 누릅니다.',done:()=>jPk('grp')||jS().grp.list==='y'},
   {target:jIn('grp','',()=>W('j-grp','y')),keep:'.pj-pop button',text:'학년도를 누릅니다.',done:()=>jS().grp.list==='y'},
   {target:W('j-pop','flt'),text:'필터를 누릅니다.',done:()=>jPk('flt')||ok()||told('n')},
   {target:jIn('flt','',()=>W('j-fadd')),text:'필터 추가를 누릅니다.',done:()=>jS().pop?.add||!!jS().ff||told('n')},
   {target:jIn('flt','',()=>W(jS().pop.add?'j-ff':'j-fadd',jS().pop.add?'y':'')),text:'학년도를 누릅니다.',done:()=>!!jS().ff||told('n')},
   {target:jIn('flt','',()=>W('j-fv','2027')),keep:'.pj-pop .op button',text:'2027을 누릅니다.',done:()=>ok()||told('n')},
   {target:'.pj-h h1',keep:'.pj-pop',text:'필터 창 바깥을 눌러 창을 닫습니다.',done:()=>!jPk('flt')||told('n')},
   {target:'.pj-r[data-pj="t2"]',keep:'.pj-r .nm',text:'2027년 업무는 몇 건인가요?',ask:{id:'n',no:'목록의 2027 옆에 적힌 숫자를 보세요.',a:[['1건'],['2건',1],['4건']]},done:()=>told('n')},
   {target:W('j-fx'),text:'필터 옆 ×를 눌러 해제합니다.',why:'해제하면 다른 연도 업무도 다시 보입니다.',done:()=>!jS().fv.length},
   {target:W('j-save'),text:'뷰 저장을 누르면 누구의 화면이 바뀌나요? 버튼은 누르지 마세요.',ask:{id:'view',no:'저장한 뷰는 프로젝트 멤버와 함께 씁니다.',a:[['내 화면만'],['모든 멤버의 화면',1]]},done:()=>told('view')}])(()=>jS().fv.join()==='2027')},
 projJoin:{role:'교사',app:'proj',ready:'p-join',title:'보이지 않는 프로젝트에 참여 요청하기',desc:'모든 스페이스에서 승인제 프로젝트를 찾아 참여를 요청합니다.',end:'승인제 프로젝트에 참여를 요청했고 보안 프로젝트는 초대가 필요하다는 것을 확인했습니다.',wrong:()=>'',
  fix:()=>{const s=jS();if(s.mk||s.np)return [W(s.mk?'j-mkx':'j-npx'),'지금은 쓰지 않는 창입니다. 취소를 누릅니다.'];return s.nav==='proj'&&s.at!=='p4'?[W('j-nav','space'),(s.did.join==='p6'?'공개 프로젝트라서 승인 없이 바로 참여했습니다. 이번에는 ':'')+P4+'를 찾습니다. 모든 스페이스를 누릅니다.']:s.nav==='one'&&s.sp!=='s1'?[W('j-nav','space'),'다른 스페이스입니다. 모든 스페이스를 누릅니다.']:null},
  steps:[
   {target:W('j-nav','space'),text:'왼쪽 모든 스페이스를 누릅니다.',done:()=>!!jS().did.space||jS().nav==='space'},
   {target:()=>jS().nav==='space'?W('j-space','s1'):W('j-nav','space'),text:PS+' 스페이스를 누릅니다.',done:()=>jS().nav==='one'&&jS().sp==='s1'||!!jS().did.seen.p4},
   {target:()=>jS().nav==='one'?W('j-proj','p4'):W('j-nav','space'),keep:'.pj-sr .nm',text:P4+'를 누릅니다.',done:()=>!!jS().did.seen.p4},
   {target:()=>jS().nav==='proj'?W('j-join'):W('j-nav','space'),text:'참여 요청을 누릅니다.',done:()=>!!jOf('p4').ask},
   {target:'.pj-no b',text:'이 프로젝트의 업무는 언제 볼 수 있나요?',ask:{id:'when',no:'승인제 프로젝트는 요청만으로 열리지 않습니다.',a:[['지금 바로'],['마스터가 승인한 뒤',1],['학교 관리자가 승인한 뒤']]},done:()=>told('when')},
   {target:'.pj-no b',text:'보안 프로젝트가 목록에 없을 때는 어떻게 하나요?',ask:{id:'lock',no:'보안 프로젝트는 멤버가 아니면 목록이나 검색에 나오지 않습니다.',a:[['검색으로 찾는다'],['참여 요청을 누른다'],['마스터에게 초대를 부탁한다',1]]},done:()=>told('lock')}]},
 projNew:{role:'교사',app:'proj',ready:'p-new',title:'새 프로젝트 만들기',desc:'새로운 사업을 위한 승인제 프로젝트를 만듭니다.',end:'승인제 프로젝트를 만들었습니다. 만든 사람이 마스터가 됩니다.',failTitle:'프로젝트 유형이 과제와 다릅니다',
  wrong:()=>{const p=jMade();return !p||p.kind==='승인제'?'':p.kind==='보안'?'보안 프로젝트로 만들었습니다. 보안 유형은 나중에 다른 유형으로 바꿀 수 없습니다.':'공개 프로젝트로 만들었습니다. 회사 멤버 누구나 바로 참여할 수 있습니다.'},
  fix:()=>{const s=jS();return s.mk||s.cp?[W(s.mk?'j-mkx':'j-cpx'),'지금은 쓰지 않는 창입니다. 취소를 누릅니다.']:s.nav==='one'&&s.sp!=='s1'&&!s.np?[W('j-nav','space'),'다른 스페이스입니다. 모든 스페이스를 누릅니다.']:null},
  steps:(one=>[
   {target:'.pj-m h1',keep:'.pj-rail',text:'어떤 때 새 프로젝트를 만드나요?',ask:{id:'when',no:'해마다 반복하는 업무는 쓰던 프로젝트에서 이어 갑니다.',a:[['학년도가 바뀔 때마다'],['새로운 사업을 시작할 때',1],['담당자가 바뀔 때']]},done:()=>told('when')},
   {target:W('j-nav','space'),text:'왼쪽 모든 스페이스를 누릅니다.',done:()=>!!jS().did.space||!!jS().np||!!jMade()},
   {target:()=>jS().nav==='space'?W('j-space','s1'):W('j-nav','space'),text:PS+' 스페이스를 누릅니다.',done:()=>one()||!!jS().np||!!jMade()},
   {target:()=>one()?W('j-pop','newp'):W('j-nav','space'),text:'오른쪽 위 프로젝트 생성을 누릅니다.',done:()=>jPk('newp')||!!jS().np||!!jMade()},
   {target:()=>one()?jIn('newp','',()=>'.pj-pop '+W('j-np'))():W('j-nav','space'),keep:'.pj-pop button',text:'빈 프로젝트로 생성을 누릅니다.',done:()=>!!jS().np||!!jMade()},
   {target:'#jNp',text:'프로젝트명에 '+jN2+'를 씁니다.',done:()=>!!jMade()||wNorm(jS().np?.n||'')===wNorm(jN2)},
   {target:W('j-pop','kind'),text:'프로젝트 유형을 누릅니다.',done:()=>!!jMade()||jPk('kind')||jS().np?.k==='승인제'},
   {target:jIn('kind','',()=>W('j-kind','승인제')),keep:'.pj-pop button',text:'승인제 프로젝트를 누릅니다.',why:'보안 유형은 만든 뒤 다른 유형으로 바꿀 수 없습니다.',done:()=>!!jMade()||jS().np?.k==='승인제'},
   {target:W('j-npo'),text:'확인을 누릅니다.',done:()=>!!jMade()}])(()=>jS().nav==='one'&&jS().sp==='s1')},
 projCopy:{role:'교사',app:'proj',ready:'p-copy',title:'프로젝트 설정만 복제하기',desc:'별도 사업에 쓸 틀만 필요할 때 업무를 빼고 복제합니다.',end:'업무 없이 설정만 복제했습니다. 해마다 반복하는 업무는 원본 프로젝트에서 이어 갑니다.',failTitle:'업무까지 복제했습니다',
  wrong:()=>jCopy()?.job?'프로젝트 업무를 켠 채 복제해 지난해 업무가 그대로 들어왔습니다. 틀만 필요하면 프로젝트 업무를 끄고 복제하세요.':'',
  fix:()=>jBack(jCopy()?.id||'p2',{dlg:'cp'}),
  steps:[
   {target:W('j-pop','pm'),text:'프로젝트 이름 옆 ···을 누릅니다.',done:()=>jPk('pm')||!!jS().cp||!!jCopy()},
   {target:jIn('pm','',()=>'.pj-pop '+W('j-cp')),keep:'.pj-pop button',text:'프로젝트 복제를 누릅니다.',why:'보안 프로젝트는 복제할 수 없어 이 메뉴가 없습니다.',done:()=>!!jS().cp||!!jCopy()},
   {target:'#jCp',text:'프로젝트명을 '+jN3+'으로 바꿉니다.',done:()=>!!jCopy()||wNorm(jS().cp?.n||'')===wNorm(jN3)},
   {target:W('j-ct','job'),text:'프로젝트 업무 스위치를 끕니다.',why:'설정에서도 멤버를 함께 옮길지 확인하세요.',done:()=>!!jCopy()||jS().cp?.job===false},
   {target:W('j-cpo'),text:'확인을 누릅니다.',done:()=>!!jCopy()},
   {target:'.pj-r.hd .t',keep:'.pj-nw button',text:'복제한 프로젝트에 업무가 있나요?',ask:{id:'empty',no:'목록에 업무 제목이 있는지 보세요.',a:[['있다'],['없다',1]]},done:()=>told('empty')},
   {target:'.pj-h h1',text:'업무까지 복제해도 옮겨지지 않는 기록은 무엇인가요?',ask:{id:'lost',no:'기한과 첨부파일은 복제 범위에 있었습니다.',a:[['댓글',1],['기한'],['첨부파일']]},done:()=>told('lost')}]}
});
