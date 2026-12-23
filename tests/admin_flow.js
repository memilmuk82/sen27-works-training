// 관리자 1번 묶음: 값을 바꾸고 저장·삭제·복원했을 때 화면과 가상 자료가 맞는지 본다. node tests/admin_flow.js <주소>
const fs=require('fs'),{chromium}=require('playwright-core');const U=process.argv[2];
const APP=fs.readFileSync(__dirname+'/../dist/app.js','utf8').replace('let wKeys=',()=>"window.__db=()=>JSON.parse(JSON.stringify(db));let wKeys=");
const P=p=>`[data-parent="${p}"]`,G=g=>`[data-go="${g}"]`,T=t=>`[data-tab="${t}"]`,A=(a,v)=>`[data-action="${a}"]`+(v!==undefined?`[data-value="${v}"]`:'');
const top='#overlay .a-ask:last-child ',mem=[P('members'),G('member')],org=[P('members'),G('org')],grp=[P('members'),G('group')],bd=[P('services'),G('board')],cal=[P('services'),G('calendar')],pop=(k,i)=>[A('more',k),A('pop-pick',i)];
const F={
'구성원 추가':[[...mem,A('member-add'),['#maA','김'],['#maB','연습'],['#maId','newone'],['#maKey','newone'],A('ma-org'),'[name=ppick][value="교무부"]',A('pp-ok'),A('ma-save')],d=>d.members.some(m=>m.name==='김 연습'&&m.orgs[0]==='교무부')&&d.members.length===13],
'빈 칸이면 추가되지 않음':[[...mem,A('member-add'),A('ma-save')],async(d,p)=>d.members.length===12&&/이름을/.test(await p.textContent('#maB-error'))],
'구성원 삭제 후 복원':[[...mem,'[data-member="student1"]',A('member-del'),A('sure-yes'),...pop('state',5),A('member-undel','student1')],d=>d.members.length===12&&!d.gone.length],
'일시 정지 거르기':[[...mem,A('member-open','teacher2'),...pop('one',1),A('sure-yes'),A('member-back'),...pop('state',3)],async(d,p)=>await p.locator('.m-table tbody tr').count()===1],
'구성원 검색':[[...mem,A('find-open'),['#listSearch','교사']],async(d,p)=>await p.locator('.m-table tbody tr:visible').count()===4],
'구성원 이름 바꾸기':[[...mem,A('member-open','teacher1'),A('member-edit'),['#mx-B','Z'],['#mx-ext','1234'],A('me-save')],d=>d.members[0].name==='교사 Z'&&d.members[0].x.ext==='1234'&&d.organizations[1].boss==='교사 Z'&&d.groups[0].master==='교사 Z'&&d.members[0].orgs[0]==='교무부'],
'직책과 유형 바꾸기':[[...mem,A('member-open','teacher2'),A('member-edit'),...pop('me-job|0',2),...pop('me-type',2),A('me-save')],d=>d.members[1].job==='교감'&&d.members[1].type==='직원'],
'일괄 추가':[[...mem,A('sub','member-bulk'),A('up-pick'),A('form-ok'),A('up-run')],d=>d.members.length===14],
'일괄 수정':[[...mem,...pop('member',0),A('up-pick'),A('form-ok'),A('up-run')],d=>d.members[1].x?.ext==='102'],
'항목 추가':[[...mem,...pop('member',2),A('item-add'),['#itName','차량 번호'],A('form-ok')],d=>d.items.at(-1)[0]==='차량 번호'],
'항목 바꾸기':[[...mem,...pop('member',2),A('item-edit'),...pop('item|0|1',1),A('item-save')],d=>d.items[0][1]==='필수 항목'],
'정렬 순서 키보드':[[...mem,...pop('member',3),A('sort-edit'),async p=>{await p.focus('[data-grip="임원"]');await p.keyboard.press('ArrowDown')},A('sort-save')],d=>d.sorts[0].n==='조직장'],
'조직 순서 끌기':[[...org,A('org-move'),async p=>{const a=await p.locator('[data-grip="교무부"]').boundingBox(),b=await p.locator('[data-grip="AI컴퓨터과"]').boundingBox();await p.mouse.move(a.x+5,a.y+10);await p.mouse.down();await p.mouse.move(b.x+5,b.y+40,{steps:8});await p.mouse.up()},A('org-move-save')],d=>d.organizations[1].name==='AI컴퓨터과'],
'조직 삭제 후 복원':[[...org,'[data-row="교무부"]',A('rows-del'),A('sure-yes'),...pop('org',1),'[name=ppick]',A('pp-ok')],d=>d.organizations.length===3&&d.members[0].orgs[0]==='교무부'],
'조직 상세에서 삭제':[[...org,A('org-detail','교무부'),A('info-del'),A('sure-yes')],async(d,p)=>d.organizations.length===2&&!d.members[0].orgs.length&&await p.locator('#overlay').isHidden()],
'조직 멤버 수정':[[...org,A('org-detail','교무부'),A('info-mem'),'[name=ppick][value="학생 A"]',A('pp-ok')],d=>d.members[4].orgs.join()==='AI컴퓨터과,교무부'],
'조직 일괄 추가':[[...org,...pop('org',0),A('up-pick'),A('form-ok'),A('up-next'),A('up-run')],d=>d.organizations.length===5],
'외부 그룹':[[...grp,A('board-menu'),A('group-ext'),['#entryName','협력 학교'],A('master-book'),A('master-pick'),A('structure-next'),A('structure-save'),...pop('gkind',2)],async(d,p)=>d.groups[1].ext&&await p.locator('.a-table tbody tr').count()===1],
'그룹 마스터 지정':[[...grp,A('group-detail','교육 연구회'),A('more','mem|교사 B'),A('pop-pick',0)],d=>d.groups[0].masters.join()==='교사 A,교사 B'],
'직급 사용하기':[[P('members'),G('rank'),T('직급'),A('grade-on'),A('rank-save')],d=>d.grades.length===2],
'직급 취소':[[P('members'),G('rank'),T('직급'),A('grade-on'),A('rank-cancel')],d=>d.grades===null],
'사용자 유형 이름':[[P('members'),G('rank'),T('사용자 유형'),A('rank-edit'),['[data-rank="0"]','재학생'],A('rank-save')],d=>d.members[4].type==='재학생'&&!!d.lookup['사용자 유형']['재학생']],
'조회 제한 추가':[[P('security'),G('lookup'),A('board-menu'),A('look-add','조직'),'[name=ppick][value="교무부"]',A('pp-ok'),A('lookup-save')],d=>d.lookup['조직']['교무부'].scope==='조회 불가'],
'권한 추가':[[P('security'),G('perm'),A('perm-new'),['#pnName','방과후 강사'],A('form-ok'),A('perm-edit'),'[data-svc="드라이브"][data-index="0"]',A('perm-save')],d=>d.permissions['방과후 강사'].services['드라이브'][0]===false&&d.permissions['기본권한'].services['드라이브'][0]],
'게시판 설정 저장':[[...bd,A('set-open','make'),'[data-set="make"][value="모든 구성원"]',A('set-save')],d=>d.settings.board.make==='모든 구성원'],
'게시판 설정 취소':[[...bd,A('set-open','size'),...pop('set|size|g',0),A('set-cancel')],d=>d.settings.board.size==='2 GB'],
'게시판 메인':[[...bd,T('메인'),'[data-main="count"][value="1"]',...pop('slot|0',1),A('set-save')],d=>d.settings.main.count===1&&d.settings.main.slots[0].board==='자유게시판'&&d.settings.board.size==='2 GB'],
'게시판 순서와 보관':[[...bd,T('게시판 관리'),A('board-edit-list'),'[data-row="자유게시판"]',A('bed-top'),A('bed-save'),'[data-row="공지사항"]',A('rows-keep'),A('sure-yes')],d=>d.boards[0].name==='자유게시판'&&d.kept[0].name==='공지사항'],
'게시판 보관 해제':[[...bd,T('게시판 관리'),'[data-row="공지사항"]',A('rows-keep'),A('sure-yes'),A('kept-see'),'[name=ppick]',A('pp-ok')],d=>d.boards.length===3&&!d.kept.length],
'글 있는 카테고리는 삭제 안 됨':[[...bd,T('게시판 관리'),'[data-row="학교 공지"]',A('rows-del'),A('sure-yes')],d=>d.categories.length===2],
'하위에 게시판 추가':[[...bd,T('게시판 관리'),...pop('under|학급 공지',0),['#entryName','1반'],A('board-save')],d=>d.boards.at(-1).category==='학급 공지'],
'저장 후 계속 추가':[[...bd,T('게시판 관리'),A('board-menu'),A('board-add'),['#entryName','1반'],A('board-save-more')],async(d,p)=>d.boards.length===4&&await p.inputValue('#entryName')===''],
'게시글 정리':[[...bd,T('게시글 정리'),A('clean-board'),'[name=ppick][value="공지사항"]',A('pp-ok'),A('clean-see'),A('clean-next'),...pop('clean|dest',0),A('clean-run'),A('sure-yes')],d=>d.boards[0].posts===0&&d.boards[1].posts===15],
'게시글 백업':[[...bd,T('게시글 백업'),A('back-board'),'[name=ppick]',A('pp-ok'),A('back-run')],d=>d.backups[0]==='공지사항'],
'회사 캘린더 켜고 일정 쓰기':[[...cal,A('set-open','company'),'[data-set="company"]',A('set-save'),T('회사 캘린더'),A('cc-new'),['#ceT','개교기념일'],A('form-ok')],async(d,p)=>d.company.length===1&&/개교기념일/.test(await p.textContent('.cc'))],
'설비 카테고리':[[...cal,T('설비'),A('fac-cat-add'),['#fcName','회의 공간'],A('form-ok'),A('facility-add'),['#entryName','소회의실'],'[name=category]',A('facility-save'),A('fac-cat','회의 공간')],async(d,p)=>d.facilities[2].cat==='회의 공간'&&await p.locator('.fac-card tbody tr').count()===1],
'메뉴 검색':[[['#menuQ','회사 캘'],'#menuHits button'],async(d,p)=>await p.locator('.tabs .on').innerText()==='회사 캘린더'],
'초기화하면 되돌아감':[[...org,'[data-row="교무부"]',A('rows-del'),A('sure-yes'),'.training '+A('reset'),A('reset-yes')],d=>d.organizations.length===3&&!d.trash.org.length]
};
(async()=>{const b=await chromium.launch({channel:'chrome'}),q=Object.entries(F);let bad=0;await Promise.all(Array.from({length:6},async()=>{let j;while(j=q.shift()){const [n,[st,ok]]=j,p=await b.newPage({viewport:{width:1366,height:768},locale:'ko-KR'}),errs=[];p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.route('**/app.js',r=>r.fulfill({contentType:'text/javascript',body:APP}));let r='';try{await p.goto(U+'#org');await p.click('[data-trail=stop]');for(const s of st){if(typeof s==='function')await s(p);else if(Array.isArray(s))await p.fill(s[0],s[1]);else{const l=p.locator(top+s);await (await l.count()?l:p.locator(s)).first().click()}}if(!await ok(await p.evaluate(()=>__db()),p))r='결과가 다름'}catch(e){r=e.message.split('\n').slice(0,2).join(' ')+(errs[0]||'')}if(errs.length)r+=' JS '+errs[0];if(r)bad++;console.log(r?'FAIL':'PASS',n,r);await p.close()}}));await b.close();console.log('전체',Object.keys(F).length,'문제',bad)})();
