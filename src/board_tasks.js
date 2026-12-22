/* 게시판 과제 */
const posted=()=>chat.board.posts.some(p=>p.mine);
/* 게시판 선택 창이 열려 있거나 폴더를 접었을 때는 그곳을 먼저 가리킨다. */
const atBoard=t=>()=>{const k=chat.board.pick;return chat.board.res!==null?W('search-end'):k?k.tab?W('ptab','0'):k.v==='b1'?W('pick-ok'):k.folds.includes('학급게시판')?W('pick','b1'):W('pfold','학급게시판'):t===W('board','b1')&&!chat.board.folds.includes('학급게시판')?W('fold','학급게시판'):t};
const openBoard=[
 {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view==='board'},
 {target:'.w-apps '+W('app','게시판'),text:'보라색 게시판 아이콘을 누릅니다.',done:()=>chat.view==='board'}];
const fnd=()=>told('at')||chat.board.res!==null&&wNorm('[연습] 2027학년도 학사일정').includes(wNorm(chat.board.res));
Object.assign(tasks,{
 boardFind:{role:'교사',app:'board',title:'게시판에서 필요한 글 찾기',desc:'최신글과 필독을 보고, 검색어로 글을 찾습니다.',end:'최신글, 필독, 검색 세 가지 방법으로 글을 찾았습니다.',wrong:()=>'',
  tip:()=>chat.board.res!==null&&!fnd()?'찾는 글이 없습니다. 검색어를 학사일정으로 바꾸고 Enter를 누르세요.':'',
  steps:[...openBoard,
   {target:atBoard(W('pile','최신글')),text:'왼쪽 위 최신글을 누릅니다.',why:'파란 숫자는 아직 읽지 않은 새 글의 수입니다.',done:()=>!!chat.board.saw?.최신글||fnd()},
   {target:atBoard(W('pile','필독')),text:'필독을 누릅니다.',why:'반드시 읽어야 할 글이 모여 있습니다.',done:()=>!!chat.board.saw?.필독||fnd()},
   {target:'.w-search',text:'위쪽 게시글 검색에 학사일정을 쓰고 Enter를 누릅니다.',done:fnd},
   {target:'.w-fi',keep:'.w-fi>span:first-child,.w-fi>b',text:'‘[연습] 2027학년도 학사일정’이 올라온 게시판을 고르세요.',ask:{id:'at',no:'제목 바로 위의 작은 글씨가 게시판 이름입니다.',a:[['교육연구부(일반)'],['공지사항',1]]},done:()=>told('at')}]},
 boardTeacher:{role:'교사',app:'board',title:'우리 반 게시판에 안내 올리기',desc:'게시판을 고르고 글을 써서 미리보기로 확인한 뒤 등록합니다.',get end(){return chat.board.posts.some(p=>p.mine&&p.pre)?'글이 등록되었고, 내 게시글에서 확인했습니다.':'글은 등록되었지만 미리보기를 거치지 않았습니다. 실제로 올릴 때는 미리보기에서 제목과 본문을 먼저 확인하세요.'},failTitle:'올린 곳이 과제와 다릅니다',
  wrong:()=>chat.board.wrong?chat.board.wrong+' 게시판에 등록했습니다. 우리 반 학생은 이 글을 볼 수 없습니다. 글쓰기 전에 위쪽 게시판 이름을 확인하세요.':'',
  tip:()=>chat.board.pick?'게시판 선택 창에서 3학년 1반을 고르고 확인을 누릅니다.':chat.board.draft&&!posted()?'임시저장한 글은 아직 등록되지 않았습니다. 미리보기에서 등록까지 눌러야 합니다.':'',
  steps:[...openBoard,
   {target:atBoard(W('board','b1')),text:'학급게시판에서 3학년 1반을 누릅니다.',why:'게시판을 먼저 고르면 다른 반에 잘못 올리는 일을 줄일 수 있습니다.',done:()=>posted()||chat.board.sel==='b1'},
   {target:atBoard('.w-new'+W('write')),keep:'.w-page h1',text:'왼쪽 위 글쓰기를 누릅니다.',why:'누르기 전에 위쪽 게시판 이름을 확인하세요.',done:()=>posted()||chat.board.mode==='edit'},
   {target:atBoard('#wTitle'),text:'제목을 입력합니다.',why:'예: '+POST.title,done:()=>posted()||chat.board.titleOk},
   {target:atBoard('#wBody'),text:'준비물과 날짜를 본문에 입력합니다.',why:'학생 개인정보가 들어가지 않았는지 확인하세요.\n예: '+POST.body,done:()=>posted()||chat.board.bodyOk},
   {target:atBoard(W('preview')),text:'위쪽 미리보기를 누릅니다.',done:()=>posted()||chat.board.preview},
   {target:'.w-dlg '+W('post-save'),keep:'.w-dlg footer button,.w-dlg h2,.w-dlg-body p',text:'제목과 본문을 읽고 등록을 누릅니다.',why:'고칠 곳이 있으면 수정을 누릅니다.',done:posted},
   {target:atBoard(W('mine')),text:'왼쪽 내 게시글을 누릅니다.',why:'같은 제목이 보이고 ‘작성중’ 표시가 없으면 등록된 것입니다.',done:()=>chat.board.seen}]},
 boardStudent:{role:'학생',app:'board',title:'우리 반 게시판에서 글 읽기',desc:'우리 반 게시판을 찾아 준비물 안내를 읽습니다.',end:'우리 반 게시판에서 준비물 안내를 읽었습니다.',wrong:()=>'',
  steps:[...openBoard,
   {target:W('all'),text:'왼쪽 전체 게시판을 누릅니다.',done:()=>chat.board.open||!!chat.board.sel},
   {target:atBoard(W('board','b1')),text:'학급게시판에서 3학년 1반을 누릅니다.',done:()=>chat.board.sel==='b1'},
   {target:W('post'),text:'준비물 안내 글의 제목을 누릅니다.',why:'글이 안 보이면 담임 선생님께 읽기 권한을 확인해 달라고 합니다.',done:()=>chat.board.seen}]}
});
