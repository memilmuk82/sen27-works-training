/* 드라이브 과제 (매뉴얼 100~110쪽) */
const dr=()=>chat.dr,drF=()=>dr().items.find(x=>x.n===DF&&x.k==='dir'&&x.p==='my'&&!x.bin),drV=()=>dr().items.find(x=>(x.src||x.n)===V1&&!dvGone(x)&&x.p===drF()?.id),drSent=()=>dr().did.sent,drTo='teacher02@example.com';
/* 연습 폴더로 가는 길 */
const drWay=()=>drF()&&dr().at===drF().id&&dr().res===null?'':dr().at==='my'&&dr().res===null?W('dv-open',drF()?.id||'x'):W('dv-at','my'),drGoing=q=>()=>drWay()||q(),drBad=()=>dr().items.some(x=>x.mine&&x.src===V0&&!dvGone(x));
const drTwo='두 번 ';
Object.assign(tasks,{
 driveFolder:{role:'교사',app:'drive',ready:'view',title:'폴더를 만들어 파일 올리기',desc:'내 드라이브에 회의 자료 폴더를 만들고 배포용 PDF를 올려 확인합니다.',end:'폴더를 만들어 파일을 올리고, 열어서 배포본이 맞는지 확인했습니다.',wrong:()=>'',
  tip:()=>drF()&&drBad()&&!drV()?'작성 중인 파일을 올렸습니다. 새로 만들기에서 회의안건_배포용_v1.pdf를 다시 올리세요.':'',
  steps:[
   {target:W('grid'),text:'오른쪽 위 서비스 모음을 누릅니다.',done:()=>chat.apps||chat.view==='drive'},
   {target:'.w-apps '+W('app','드라이브'),text:'드라이브 아이콘을 누릅니다.',done:()=>chat.view==='drive'},
   {target:'.dv-side .m-boxes',text:'혼자 작업하는 자료는 어디에 보관하나요?',ask:{id:'where',no:'나만 쓰는 곳을 고르세요. 나머지 두 곳은 다른 사람도 함께 봅니다.',a:[['내 드라이브',1],['공용 드라이브'],['메시지방 폴더']]},done:()=>told('where')},
   {target:()=>dr().at==='my'?W('dv-new'):W('dv-at','my'),text:'내 드라이브에서 새로 만들기를 누릅니다.',done:()=>!!drF()||!!dr().mk||dr().at==='my'&&dr().nm},
   {target:W('dv-do','새 폴더 만들기'),text:'새 폴더 만들기를 누릅니다.',done:()=>!!drF()||dr().mk?.k==='dir'},
   {target:'#dvName',text:'폴더 이름에 '+DF+'를 씁니다.',why:'대괄호와 띄어쓰기까지 똑같이 씁니다.',done:()=>!!drF()||dr().mk?.t.trim()===DF},
   {target:W('dv-mk-ok'),text:'확인을 누릅니다.',done:()=>!!drF()},
   {target:()=>drWay()||'.dv-main h1',text:'만든 폴더를 '+drTwo+'눌러 엽니다.',done:()=>!!drV()||!!drF()&&dr().at===drF().id},
   {target:drGoing(()=>W('dv-new')),text:'새로 만들기를 누릅니다.',done:()=>!!drV()||dr().nm||!!dr().win},
   {target:W('dv-do','파일 올리기'),text:'파일 올리기를 누릅니다.',done:()=>!!drV()||!!dr().win},
   {target:W('win-at',V1),keep:'.f-item',text:'배포용 v1 파일을 고릅니다.',why:'이름이 비슷한 작성 중 파일과 구별하세요.',done:()=>!!drV()||dr().win?.on===V1},
   {target:W('win-ok'),text:'열기를 누릅니다.',done:()=>!!drV()},
   {target:()=>drWay()||W('dv-open',drV()?.id),keep:'.dv-up div',text:'올리기 완료를 확인하고 파일 이름을 '+drTwo+'누릅니다.',done:()=>!!drV()&&dr().did.pv===drV().id},
   {target:()=>dr().pv?'.dv-pv .vr':drWay()||W('dv-open',drV()?.id),text:'미리보기에 적힌 버전은 무엇인가요?',ask:{id:'ver',no:'문서 맨 아래 버전 줄을 보세요.',a:[['작성 중'],['v1 / 배포본',1],['v2 / 수정본']]},done:()=>told('ver')}]},
 driveShare:{role:'교사',app:'drive',ready:'d-share',title:'지정한 사람에게만 파일 링크 보내기',desc:'보안 OTP, 미리보기 권한, 7일 기한을 정해 교사 B(연구부)에게 보냅니다.',end:'지정한 사람만, 미리보기로, 7일 동안 볼 수 있는 링크를 보냈습니다.',failTitle:'보낸 링크가 과제와 다릅니다',
  wrong:()=>{const s=drSent();return !s?'':s.to.some(a=>a!==drTo)?'과제와 다른 주소로 보냈습니다. 메일을 받은 사람은 링크를 열어 볼 수 있으니, 보내기 전에 주소를 확인하세요.':s.perm!=='미리보기'?s.perm+' 권한으로 보냈습니다. 받은 사람이 파일을 내려받을 수 있습니다. 보내기 전에 미리보기로 바꿔야 합니다.':s.has!=='있음'||s.days!=='7일 후 만료'?'유효 기간이 과제와 다릅니다. 보내기 전에 있음, 7일 후 만료로 정해야 합니다.':''},
  fix:()=>{const l=dr().lk;return l?.on&&l.scope!=='otp'?[W('dv-del'),dvScopes[l.scope]+(l.scope==='all'?'이':'이면 누구나')+' 열 수 있는 링크입니다. 링크 삭제를 누르고 다시 만드세요.']:null},
  steps:(at=>[
   {target:()=>drWay()||'.dv-main h1',keep:'.dv-bar button',text:DF+' 폴더를 '+drTwo+'눌러 엽니다.',done:()=>at()||dr().at===drF()?.id},
   {target:drGoing(()=>W('dv-tick',drV()?.id)),text:'파일 이름 왼쪽의 동그라미를 누릅니다.',done:()=>at()||dr().sel.includes(drV()?.id)},
   {target:W('dv-sh'),text:'위쪽 공유를 누릅니다.',done:()=>at()||dr().sh},
   {target:'.dv-sh '+W('dv-do','링크 공유'),text:'링크 공유를 누릅니다.',done:at},
   {target:()=>dr().lk?W('dv-scope','otp'):drWay()||W('dv-more',drV()?.id),keep:'.dv-lk .c-radio,'+W('dv-make'),text:'지정한 사람만(보안 OTP 인증)을 고릅니다.',why:'모든 사람을 고르면 링크를 아는 누구나 열 수 있습니다.',done:()=>!!drSent()||dr().lk?.scope==='otp'},
   {target:W('dv-make'),text:'링크 생성을 누릅니다.',done:()=>!!drSent()||dr().lk?.scope==='otp'&&dr().lk.on},
   {target:'.dv-lk .c-sel:has(#dv_perm)',text:'권한을 미리보기로 바꿉니다.',why:'미리보기만 허용하면 내려받기 버튼이 나오지 않습니다.',done:()=>!!drSent()||dr().lk?.perm==='미리보기'},
   {target:()=>dr().lk?.has==='있음'?'.dv-lk .c-sel:has(#dv_days)':'.dv-lk .c-sel:has(#dv_has)',text:'유효 기간을 있음, 7일 후 만료로 정합니다.',done:()=>!!drSent()||dr().lk?.has==='있음'&&dr().lk.days==='7일 후 만료'},
   {target:'#dvTo',keep:W('dv-mail'),text:'메일 주소에 '+drTo+'을 씁니다.',done:()=>!!drSent()||(dr().lk?.q||'').trim()===drTo},
   {target:W('dv-mail'),keep:'.dv-lk .c-sel',text:'주소, 권한, 기한을 다시 보고 메일 발송을 누릅니다.',done:()=>!!drSent()},
   {target:()=>dr().lk?'.dv-rc':'.dv-main h1',text:'메일을 보냈습니다 표시로 알 수 있는 것은 무엇인가요?',ask:{id:'sent',no:'보냈다는 표시와 상대가 열어 본 것은 다릅니다.',a:[['메일이 발송되었다',1],['교사 B가 파일을 읽었다'],['OTP 인증이 끝났다']]},done:()=>told('sent')}])(()=>dr().lk?.id===drV()?.id&&!!drV()||!!drSent())},
 driveLink:{role:'교사',app:'drive',ready:'d-link',title:'공유 링크 삭제하고 원본 확인하기',desc:'내가 만든 링크를 찾아 삭제하고, 원본 파일은 남아 있는지 확인합니다.',end:'링크는 사라지고 원본 파일은 그대로 남았습니다. 상대가 이미 받아 둔 사본까지 회수되지는 않습니다.',failTitle:'삭제한 것이 과제와 다릅니다',
  wrong:()=>dr().items.some(x=>x.id==='f1'&&dvGone(x))||!dr().items.some(x=>x.id==='f1')?'파일 자체를 삭제했습니다. 공유만 멈추려면 링크 설정에서 링크 삭제를 눌러야 합니다.':dr().did.unlink&&dr().did.unlink!=='f1'?'다른 자료의 링크를 삭제했습니다. 삭제하기 전에 파일 이름을 확인하세요.':'',
  fix:()=>dr().lk&&dr().lk.id!=='f1'?[W('dv-lk-x'),'다른 자료의 링크입니다. 닫기를 누르고 '+V1+'를 고르세요.','.dv-lk .fi,'+W('dv-del')]:null,
  steps:(gone=>[
   {target:W('dv-at','link'),text:'왼쪽 공유 링크를 누릅니다.',done:()=>gone()||dr().at==='link'},
   {target:'[data-dv=f1]',text:V1+' 링크는 언제 만료되나요?',ask:{id:'end',no:'이 파일 줄의 맨 오른쪽, 링크 만료일을 보세요.',a:[['26.12.20 11:58'],['26.12.27 11:58',1],['만료일 없음']]},done:()=>gone()||told('end')},
   {target:()=>dr().at!=='link'?W('dv-at','link'):touch?W('dv-more','f1'):W('dv-open','f1'),keep:'.dv-ctx button',text:touch?'파일 오른쪽의 ···을 누릅니다.':'파일을 마우스 오른쪽 버튼으로 누릅니다.',done:()=>gone()||dr().lk?.id==='f1'||dr().ctx?.id==='f1'},
   {target:'.dv-ctx '+W('dv-do','링크 설정'),text:'링크 설정을 누릅니다.',done:()=>gone()||dr().lk?.id==='f1'},
   {target:W('dv-del'),keep:'.dv-lk .fi,.dv-rc span',text:'파일 이름과 받은 사람을 확인하고 링크 삭제를 누릅니다.',done:()=>gone()||dr().ask?.k==='link'},
   {target:W('dv-ask-ok'),text:'안내 문구를 읽고 삭제를 누릅니다.',done:gone},
   {target:W('dv-at','my'),text:'목록에서 링크가 사라졌습니다. 원본을 보러 내 드라이브를 누릅니다.',done:()=>dr().did.after||dr().at!=='link'&&(dr().did.after=true)},
   {target:()=>drWay()||'.dv-main h1',keep:'.dv-bar button',text:DF+' 폴더를 '+drTwo+'눌러 엽니다.',done:()=>dr().did.pv==='f1'||dr().at==='f0'},
   {target:drGoing(()=>W('dv-open','f1')),text:'파일 이름을 '+drTwo+'눌러 원본이 열리는지 확인합니다.',done:()=>dr().did.pv==='f1'}])(()=>dr().did.unlink==='f1')}
});
