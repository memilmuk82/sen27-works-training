// 매뉴얼 링크 시험: node tests/manual.js <사이트 주소> [open]  open을 붙이면 링크를 눌러 열린 매뉴얼의 쪽까지 확인한다
const {chromium}=require('playwright-core');const U=process.argv[2],open=process.argv[3]==='open';
const want={msgTeacher:[25,'메시지 찾기'],msgNew:[27,'대화 시작하기'],msgFile:[29,'파일 첨부하기'],msgFind:[31,'파일명으로'],msgStudent:[36,'학급방을 찾아'],boardFind:[49,'필요한 글 찾기'],boardStudent:[50,'우리 반 게시판'],boardTeacher:[51,'작성할 게시판'],calView:[59,'화면 익히기'],calTeacher:[60,'제목과 시간'],calStudent:[64,'응답하기'],todoTeacher:[75,'내용과 기한'],todoStudent:[78,'요청 확인'],todoCheck:[80,'완료 여부'],surveyMake:[84,'새 설문'],surveyShare:[91,'응답 요청'],surveyStudent:[92,'받은 설문']};
(async()=>{const b=await chromium.launch({channel:'chrome'}),x=await b.newContext({viewport:{width:1366,height:768}}),p=await x.newPage(),bad=[];let n=0;const ok=(c,m)=>{n++;if(!c)bad.push(m)};p.on('pageerror',e=>bad.push(e.message));
await p.goto(U);const keys=await p.$$eval('[data-trail-start]',a=>a.map(e=>e.dataset.trailStart));
for(const k of keys){const w=want[k];await p.goto('about:blank');await p.goto(U);const card=p.locator('.task-box',{has:p.locator(`[data-trail-start="${k}"]`)}).locator('.task-manual');ok(await card.count()===(w?1:0),k+' 선택 화면 링크 수');
 if(w)ok((await card.getAttribute('href')).endsWith('=id.p'+w[0]),k+' 선택 화면 쪽');
 for(const [vw,vh] of [[1366,768],[911,512],[375,740]]){await p.setViewportSize({width:vw,height:vh});await p.goto('about:blank');await p.goto(U+'#'+k);const bar=p.locator('.training .m-link');ok(await bar.count()===(w?1:0),k+' 막대 링크 수');
  const g=await p.evaluate(()=>{const m=document.querySelector('.m-link');const with_=[document.querySelector('.training').offsetHeight,document.documentElement.scrollWidth];if(m)m.style.display='none';const r=[...with_,document.querySelector('.training').offsetHeight,document.documentElement.scrollWidth];if(m)m.style.display='';return r});
  ok(g[0]===g[2]&&g[1]===g[3],`${k} ${vw} 막대 크기 ${g}`);if(!w)continue;ok(await bar.isVisible(),k+' '+vw+' 안 보임')}
 await p.setViewportSize({width:1366,height:768});
 if(w&&open){const [q]=await Promise.all([x.waitForEvent('page'),p.click('.training .m-link')]);let t='';for(let i=0;i<30&&!t.includes('/152')||i<30&&!t.includes(w[1]);i++){await q.waitForTimeout(500);t=await q.evaluate(()=>[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')).join(' ')).catch(()=>'')}
  ok(t.includes(`슬라이드 ${w[0]}/152`)&&t.includes(w[1]),k+' 열린 쪽: '+t.slice(0,120));await q.close();ok(/^1 \/ /.test((await p.locator('#trailPanel .b-top span').innerText()).replace('따라하기 ','')),k+' 실습이 그대로 남아야 함')}
 await p.click('[data-action=portal]');ok(await p.locator('.m-link').count()===0,k+' 나가면 막대 링크 없음')}
console.log('실습',keys.length,'확인',n,'문제',bad.length);bad.forEach(m=>console.log(m));await b.close()})();
