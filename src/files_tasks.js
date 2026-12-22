/* 새 대화·파일 과제 (매뉴얼 27쪽, 29~30쪽, 31~33쪽) */
const fx=()=>chat.fx,fHitOk=()=>fx().hit!==null&&chat.msgs.mate[fx().hit]?.f===F1&&chat.room==='mate';
const fTipX=()=>{const x=fx();return x.hit!==null&&chat.msgs.mate[x.hit]?.f===F0?'회의안_초안.pdf를 열었습니다. 이름이 비슷한 회의안_최종.pdf를 찾으세요.':''};
Object.assign(tasks,{
 msgNew:{role:'교사',ready:'new',title:'동료 한 명과 새 대화 시작하기',desc:'이름이 같은 동료 가운데 교무부 교사 B를 골라 새 방을 엽니다.',end:'교무부 교사 B와의 새 방이 열렸습니다. 이미 대화한 적이 있으면 기존 방을 여는 편이 빠릅니다.',failTitle:'연 방이 과제와 다릅니다',
  wrong:()=>fx().made&&(fx().mate!=='교무부'||fx().pal!=='교사 B')?fx().mate+' '+fx().pal+'와의 방을 열었습니다. 확인을 누르기 전에 소속을 확인하세요.':'',
  tip:()=>fx().mem?.on&&fx().mem.on!=='m2'?(p=>p.org+' '+p.n+'입니다. 교무부 교사 B를 고르세요.')(MATES.find(p=>p.id===fx().mem.on)):'',
  steps:[
   {target:W('mk'),text:'왼쪽 위 새로 만들기를 누릅니다.',done:()=>fx().mk||!!fx().mem||!!fx().made},
   {target:W('mk-in'),text:'사내 구성원과 대화를 누릅니다.',done:()=>!!fx().mem||!!fx().made},
   {target:'.f-find',text:'검색창에 교사 B를 쓰고 Enter를 누릅니다.',done:()=>!!fx().made||!!fx().mem?.on||/교사\s*B/i.test(fx().mem?.q||'')},
   {target:()=>main.querySelector(W('mem-at','m2'))?W('mem-at','m2'):fx().mem?.q?W('mem-clr'):W('mem-org','교무부'),keep:'.f-row span',text:'교무부 교사 B를 선택합니다.',why:'이름이 같은 사람이 두 명입니다. 이름 아래의 소속을 확인하세요.',done:()=>!!fx().made||fx().mem?.on==='m2'},
   {target:W('mem-ok'),keep:'.f-sel b',text:'선택 2를 확인하고 확인을 누릅니다.',why:'나와 상대를 합해 2명이어야 1:1 방이 됩니다.',done:()=>!!fx().made}]},
 msgFile:{role:'교사',ready:'file',title:'파일을 보내고 읽음 확인하기',desc:'교무부 교사 B에게 내 PC의 회의안을 보내고 읽음 표시를 봅니다.',end:'파일을 보내고 읽음 표시를 확인했습니다. 실제 파일은 전송하지 않았습니다.',failTitle:'보낸 내용이 과제와 다릅니다',
  wrong:()=>{const s=fx().sent;return !s?'':s.room!=='mate'?roomOf(s.room).name+' 방에 보냈습니다. 보내기 전에 위쪽 상대 이름을 확인하세요.':s.n!==F1?'회의안_초안.pdf를 보냈습니다. 보내기 전에 파일 이름을 확인하세요.':''},
  fix:()=>fx().sent?null:fx().win?.on===F0?[W('win-at',F1),'회의안_초안.pdf를 골랐습니다. 회의안_최종.pdf를 선택하세요.']:fx().send===F0?['.f-send>div '+W('send-x'),'회의안_초안.pdf입니다. 파일 옆 ×를 눌러 빼고 다시 고르세요.','.f-send span']:null,
  steps:[
   {target:W('room','mate'),text:'왼쪽 목록에서 교사 B의 1:1 방을 누릅니다.',done:()=>!!fx().sent||chat.room==='mate'&&!chat.results},
   {target:W('clip'),text:'입력창 아래 클립을 누릅니다.',done:()=>fx().clip||!!fx().win||!!fx().send||!!fx().sent},
   {target:W('my-pc'),text:'내 PC를 누릅니다.',done:()=>!!fx().win||!!fx().send||!!fx().sent},
   {target:W('win-at',F1),keep:'.f-item',text:'회의안_최종.pdf를 선택합니다.',why:'파일 선택 창의 모양은 컴퓨터마다 다릅니다.',done:()=>fx().win?.on===F1||!!fx().send||!!fx().sent},
   {target:W('win-ok'),keep:'.f-item',text:'열기를 누릅니다.',done:()=>!!fx().send||!!fx().sent},
   {target:W('send-ok'),keep:'.f-send span',text:'파일 이름과 개수를 확인하고 확인 (1)을 누릅니다.',done:()=>!!fx().sent},
   {target:()=>chat.msgs.mate.at(-1)?.read?'.w-msg.me:last-child .w-bub':'#none',keep:'.w-msg.me:last-child>small',text:'시각 위에 읽음이 생겼습니다. 무슨 뜻인가요?',wait:'교사 B가 방을 열면 읽음이 표시됩니다. 잠시 기다리세요.',ask:{id:'read',no:'읽음은 방을 열었다는 표시입니다. PDF를 열었는지는 알 수 없습니다.',a:[['방을 열었다',1],['PDF를 열었다']]},done:()=>told('read')}]},
 msgFind:{role:'교사',ready:'find',title:'보낸 파일을 다시 찾아 원문 확인하기',desc:'파일 이름으로 검색하고, 대화방의 파일 목록에서도 원문을 찾습니다.',end:'검색과 파일 목록, 두 가지 방법으로 원문을 찾았습니다.',wrong:()=>'',tip:()=>fTipX()||(chat.query&&chat.results&&!fHits().some(o=>o.m.f===F1)?'찾는 파일이 없습니다. 검색어를 회의안_최종.pdf로 바꾸고 Enter를 누르세요.':''),
  steps:[
   {target:'.w-search',text:'위쪽 검색창에 회의안_최종.pdf를 쓰고 Enter를 누릅니다.',done:()=>told('size')||!!fx().by||fOnly()},
   {target:()=>{const b=[...main.querySelectorAll('.w-fhit')].find(x=>x.textContent.includes(F1));return b?W('file-hit',b.dataset.v):'.w-search'},keep:'.w-fhit',get text(){return main.querySelector('.w-fhit')?'검색 결과에서 회의안_최종.pdf를 누릅니다.':'위쪽 검색창에 회의안_최종.pdf를 쓰고 Enter를 누릅니다.'},done:()=>told('size')||fHitOk()},
   {target:'.w-bub.hit',text:'표시된 파일이 원문입니다. 파일 크기를 고르세요.',why:'이름이 같은 파일이 여러 개면 상대, 보낸 시각, 크기로 구분합니다.',ask:{id:'size',no:'표시된 파일의 ‘크기’ 줄을 보세요.',a:[['28.10KB'],['30.27KB',1]]},done:()=>told('size')},
   {target:W('pf'),text:'이번에는 파일 목록에서 찾습니다. 오른쪽 사진/동영상을 누릅니다.',done:()=>fx().pf||fx().panel==='파일'||fx().by==='panel'},
   {target:W('pf-at','파일'),text:'파일을 누릅니다.',done:()=>fx().panel==='파일'||fx().by==='panel'},
   {target:'.w-files [aria-label^="회의안_최종"]',keep:'.w-frow b',text:'회의안_최종.pdf 줄에서 메시지로 이동을 누릅니다.',why:'실제 화면에서는 파일 줄에 마우스를 올려야 단추가 보입니다.',done:()=>fx().by==='panel'&&fHitOk()}]},
});
