/* '실제로 누르면?': 실제 네이버웍스에서 저장이나 삭제를 눌렀을 때 바뀌는 것과 되돌리는 방법.
   네이버웍스 공식 도움말(관리자 가이드)에서 2026-12-23에 확인한 내용만 적는다. 도움말에 없으면 없다고 적는다.
   화면을 흉내 낸 부분이 아니라 실습 설명이므로 색과 모양을 다르게 한다. */
const rlState={no:'되돌릴 수 없습니다',lim:'정해진 조건에서만 되돌릴 수 있습니다',yes:'되돌릴 수 있습니다',redo:'되돌리기 기능은 없고 다시 등록해야 합니다',q:'되돌리는 방법이 공식 도움말에 없습니다'};
const rlUrl='https://help.worksmobile.com/ko/admin-guides/',rlMem='manage-members/members/',rlOrg='manage-members/organizations/',rlSvc='manage-service/',rlSec='security/';
/* 이름: [누르는 것, 바뀌는 것, 되돌리기 상태, 되돌리는 방법, 도움말 쪽] */
const rl={
 /* 교사·학생: 제품 가이드(use-guides). 주소가 /로 시작한다 */
 mSend:['메일 보내기',['받는사람, 참조, 숨은참조에 넣은 사람 모두에게 메일이 갑니다.','외부 메일 주소가 있으면 보안에 유의하라는 안내가 쓰기 화면에 나옵니다.'],'lim','받는 사람이 같은 네이버웍스의 메일 계정일 때만 발송을 취소할 수 있습니다. 외부 주소로 보낸 메일은 취소할 수 없습니다.','/mail/sending-email/check-read-receipt-and-cancel-mail/'],
 mOff:['발송취소',['받는 사람의 메일함에서 그 메일이 삭제됩니다.','보낸 지 24시간 안에는 상대가 읽었어도 취소할 수 있습니다. 24시간이 지나면 읽지 않은 사람만 취소할 수 있습니다.','상대가 나를 수신 차단했거나 상대 계정이 삭제되었으면 취소할 수 없습니다.'],'q','취소한 메일을 되살리는 방법은 나와 있지 않습니다. 취소하기 전에 받는 사람과 제목을 확인하세요.','/mail/sending-email/check-read-receipt-and-cancel-mail/'],
 mKeep:['임시저장',['메일을 보내지 않고 임시보관함에 저장합니다.','모바일에서는 대용량 첨부파일이 저장되지 않습니다.'],'yes','임시보관함에서 열어 이어 쓰거나 삭제할 수 있습니다.','/mail/sending-email/draft-mail/'],
 mDel:['메일 삭제',['메일이 휴지통으로 옮겨집니다.','환경설정에서 ‘삭제 메일을 휴지통에 보관’을 꺼 두었다면 휴지통을 거치지 않고 바로 영구 삭제됩니다.'],'lim','휴지통에 있는 동안에는 다른 메일함으로 옮겨 되살릴 수 있습니다. ‘휴지통 메일 자동 삭제’를 켜 두었다면 정한 기간이 지난 메일은 영구 삭제됩니다.','/mail/settings/general/delete-save/'],
 mBin:['휴지통에서 삭제, 휴지통 비우기',['휴지통에서 삭제한 메일은 영구 삭제됩니다.','휴지통 비우기는 휴지통에 있는 모든 메일을 영구 삭제합니다.'],'no','영구 삭제한 메일은 복원할 수 없습니다.','/mail/check-mail/trash/'],
 mSpam:['스팸 신고',['신고한 메일은 스팸메일함으로 옮겨지거나 영구 삭제됩니다.','같은 스팸메일이 오지 않도록 네이버웍스 스팸 시스템에 자동으로 반영됩니다.'],'q','신고를 취소하는 방법은 나와 있지 않습니다. 학교 메일을 잘못 신고하지 않게 보낸 사람을 먼저 확인하세요.','/mail/check-mail/report-spam/'],
 kMem:['구성원 추가',['초대 링크나 QR 코드를 공유합니다. 받은 사람이 가입을 마치면 회사 구성원으로 등록됩니다.','관리자에게 초대 권한을 받은 사람만 할 수 있습니다.','최고관리자나 부관리자가 ‘운영 관리자로 초대’를 고르면 구성원 관리 권한까지 주어집니다.'],'q','이미 공유한 초대 링크를 거두는 방법은 나와 있지 않습니다. 링크를 보낼 사람을 먼저 확인하세요.','/contacts/company-members/invite-add-members/'],
 kExt:['외부 연락처 추가',['공개 범위에 든 동료가 그 연락처를 함께 봅니다. 연락처에는 개인정보가 들어가므로 공개 범위를 먼저 확인하세요.','‘편집 허용’을 켜면 공개 대상 모두가 연락처를 고칠 수 있습니다.'],'yes','공개 범위와 편집 권한은 나중에 바꿀 수 있습니다. 편집 권한은 연락처를 처음 등록한 사람(마스터)만 바꿉니다.','/contacts/external-contacts/authority-to-edit-contacts/'],
 kExtDel:['외부 연락처 삭제',['삭제한 연락처는 외부 연락처의 휴지통에 보관됩니다.','다른 멤버와 대화하는 외부 대화상대는 삭제할 수 없습니다.'],'lim','휴지통에서 ‘복원’할 수 있습니다. 휴지통에서 ‘영구삭제’를 누른 연락처를 되살리는 방법은 나와 있지 않습니다.','/contacts/external-contacts/add-edit-delete/'],
 kGrp:['그룹 추가',['만든 사람이 그룹 마스터가 되어 설정과 멤버를 관리합니다.','‘그룹 알림’을 켜면 그룹을 만들거나 바꾸거나 삭제할 때 모든 멤버에게 알림이 갑니다.','‘그룹 공개’를 켜면 멤버가 아닌 사람도 그룹 이름과 멤버를 볼 수 있습니다.'],'yes','그룹 마스터가 이름, 공개 여부, 멤버를 다시 바꿀 수 있습니다. 관리자가 막아 두었다면 바꿀 수 없습니다.','/contacts/group/internal-group/'],
 kGrpDel:['그룹 삭제',['그룹의 메시지, 노트, 일정, 폴더, 메일링리스트 자료가 모두 삭제됩니다.'],'no','삭제된 자료는 복구할 수 없습니다.','/contacts/group/internal-group/'],
 memDel:['구성원 삭제',['그 사람은 강제로 로그아웃되고 서비스를 쓸 수 없습니다.','참여하던 모든 메시지방에서 자동으로 나가고, 부재 설정은 영구 삭제됩니다.'],'lim','7일 안에는 삭제를 취소할 수 있습니다. 7일이 지나면 자료가 완전히 삭제되어 복원할 수 없습니다. 취소해도 ‘이전 대화 공개’가 켜진 그룹·조직 메시지방이 아니면 예전 대화를 볼 수 없습니다. ‘영구 삭제’를 누르면 7일을 기다리지 않고 바로 완전히 삭제됩니다.',rlMem+'delete-members/'],
 memStop:['일시 정지',['계정과 자료는 그대로 두고 접속만 막습니다.','부재 설정은 초기화됩니다.'],'yes','‘일시 정지 해제’를 누르면 다시 접속할 수 있습니다. 초기화된 부재 설정은 본인이 다시 해야 합니다.',rlMem+'update-member-information/'],
 memStart:['일시 정지 해제',['그 사람이 다시 접속할 수 있습니다.'],'yes','다시 일시 정지할 수 있습니다.',rlMem+'update-member-information/'],
 memPw:['비밀번호 변경',['최대 5분 안에 연결된 모든 서비스에서 로그아웃됩니다.','강제로 바꾼 비밀번호는 관리자가 본인에게 직접 알려 주어야 합니다.'],'q','이전 비밀번호로 되돌리는 방법은 나와 있지 않습니다. 새 비밀번호를 다시 정할 수는 있습니다.',rlMem+'update-member-information/'],
 memMove:['소속 조직 이동',['‘이동’을 고르면 원래 소속이 모두 지워지고 새로 고른 조직만 남습니다.','원래 소속을 유지하려면 ‘이동’이 아닌 방법으로 조직을 더해야 합니다.'],'redo','원래 소속을 적어 두었다가 다시 넣어야 합니다.',rlMem+'add-change-members-teams/'],
 memTwice:['구성원의 2단계 인증',['켜면 로그인할 때 개인 이메일이나 휴대폰 번호로 받은 인증번호가 필요합니다.'],'yes','계정 보안이 ‘선택’일 때는 구성원 정보에서 사용과 해제를 바꿀 수 있습니다.',rlMem+'members-information/'],
 memOp:['운영 관리자 권한',['부여하면 Admin에서 운영 관리자에게 정해진 메뉴에 들어갈 수 있습니다.'],'yes','관리자 권한 메뉴에서 부여하거나 해제할 수 있습니다.',rlSec+'administrator-authorities/manage-administrator-authorities/'],
 memSpace:['스페이스 변경(계열사 이동)',['지금 조직의 메시지방에서 모두 나가고, 5분 안에 모든 기기에서 로그아웃됩니다.','외부 사용자와 연동했다면 메시지 ID, 초대 링크, QR 코드가 바뀝니다.','옮긴 곳의 상품이 다르면 자료가 삭제될 수 있습니다.'],'q','원래대로 되돌리는 방법은 나와 있지 않으니 옮기기 전에 자료를 확인하세요.',rlMem+'members-information/'],
 memItem:['구성원 항목 삭제',['모든 구성원 정보에서 그 항목이 사라집니다.'],'no','삭제한 항목은 복원할 수 없습니다.',rlMem+'field-management/'],
 orgDel:['조직 삭제',['하위 조직도 함께 삭제됩니다.','구성원이 남아 있으면 삭제되지 않습니다. 먼저 모두 다른 조직으로 옮겨야 합니다.'],'lim','조직이 그대로 되살아나지는 않습니다. 30일 안에 ‘조직 데이터 복원’으로 메시지, 노트, 일정, 폴더 자료만 다른 조직이나 새 그룹으로 한 번 옮길 수 있습니다.',rlOrg+'delete-organizations/'],
 orgBack:['다른 조직으로 데이터 복원',['삭제한 조직의 자료를 고른 조직에 덮어씁니다.','받는 조직이 쓰던 메시지, 노트, 일정 자료는 삭제되어 볼 수 없습니다.'],'no','한 번 복원하면 다른 조직이나 새 그룹으로 다시 복원할 수 없습니다.',rlOrg+'recover-deleted-organization-data/'],
 orgNew:['새 그룹으로 데이터 복원',['삭제한 조직의 자료를 가진 새 내부 그룹이 만들어집니다.','마지막 조직장이 그룹 마스터가 됩니다. 조직장이 없었다면 직접 정해야 합니다.'],'no','한 번 복원하면 다른 조직이나 새 그룹으로 다시 복원할 수 없습니다.',rlOrg+'recover-deleted-organization-data/'],
 grpDel:['그룹 삭제',['멤버가 남아 있어도 삭제됩니다.','대화 이력, 노트, 일정, 폴더 자료와 그룹 메일 주소가 삭제됩니다.','외부 그룹이면 함께 쓰던 다른 회사에서도 삭제됩니다.'],'lim','30일 안에 ‘그룹 데이터 복원’으로 되살릴 수 있고, 한 번만 할 수 있습니다.','manage-members/groups/delete-groups/'],
 rankOff:['직책·직급·사용자 유형 사용 끄기',['‘사용’을 끄면 그동안 설정한 정보가 모두 초기화되어 삭제됩니다.'],'q','다시 켰을 때 지워진 정보가 돌아온다는 설명은 없습니다. 끄기 전에 목록을 적어 두세요.','manage-members/position-level-user-type/'],
 rankName:['이름 바꾸기',['바꾼 이름이 구성원 정보에 바로 반영됩니다.'],'yes','같은 화면에서 이름을 다시 고칠 수 있습니다.','manage-members/position-level-user-type/'],
 stOff:['상태 표시 끄기',['구성원이 설정해 둔 상태 정보가 모두 삭제됩니다.'],'q','다시 켰을 때 지워진 상태가 돌아온다는 설명은 없습니다.','manage-members/status/'],
 stDel:['추가한 상태 삭제',['그 상태로 설정했던 구성원이 ‘설정 안 함’으로 바뀝니다.'],'redo','상태를 다시 추가하고, 구성원도 다시 골라야 합니다.','manage-members/status/'],
 lookDel:['조직도 조회 제한 삭제',['제한이 풀립니다.','구성원, 조직, 사용자 유형 중 다른 쪽에도 제한이 있으면 그 제한은 우선순위에 따라 계속 적용됩니다.'],'redo','같은 제한이 필요하면 다시 등록하세요.',rlSec+'limit-visibility/'],
 lookSet:['조회 제한 저장',['조회할 수 있는 대상이 아닌 구성원의 프로필과 일정을 볼 수 없고, 주소록 검색에도 나오지 않습니다.'],'yes','같은 화면에서 범위를 바꾸거나 제한을 삭제할 수 있습니다.',rlSec+'limit-visibility/'],
 perm:['서비스 권한 저장',['권한이 줄어든 환경(모바일 웹, PC 웹, PC 앱)에서는 해당 구성원이 강제로 로그아웃됩니다.','마지막에 저장한 내용만 남고, 이전 내용은 삭제됩니다.'],'redo','이전 권한을 적어 두었다가 다시 설정해야 합니다.',rlSec+'authority/authority/'],
 brdDel:['게시판 삭제',['게시판의 글은 휴지통으로 옮겨집니다.'],'lim','삭제한 관리자 본인만 휴지통의 글을 다른 게시판으로 옮길 수 있습니다. 휴지통 보관 기간이 지나기 전에 해야 합니다.',rlSvc+'board/manage-board/'],
 catDel:['카테고리 삭제',['묶여 있던 게시판은 삭제되지 않고 카테고리에서 풀립니다.'],'redo','카테고리를 다시 만들고 게시판을 넣어야 합니다.',rlSvc+'board/manage-board/'],
 brdKeep:['게시판 보관',['모든 구성원의 화면에서 숨겨지지만 삭제되지는 않습니다.'],'yes','보관한 게시판을 활성화하면 다시 보입니다.',rlSvc+'board/manage-board/'],
 brdBin:['게시글 휴지통 보관 기간',['삭제한 글이 휴지통에 남아 있는 기간이 바뀝니다. 그 기간에만 글을 복구할 수 있습니다.'],'lim','관리자가 삭제한 글은 삭제한 관리자 본인만 복구할 수 있습니다.',rlSvc+'board/board-settings/'],
 postDel:['게시글 영구 삭제',['고른 게시글이 바로 삭제되고, 그만큼 공용 용량이 늘어납니다.'],'no','영구 삭제한 글은 휴지통에도 남지 않아 복구할 수 없습니다.',rlSvc+'board/cleanup-posts/'],
 postMove:['게시글 이동',['고른 글이 다른 게시판으로 옮겨집니다.','글이 많으면 시간이 걸리고, 끝나면 최고 관리자와 요청한 관리자에게 알림이 갑니다.'],'q','옮긴 글을 한 번에 원래 게시판으로 되돌리는 방법은 나와 있지 않습니다.',rlSvc+'board/cleanup-posts/'],
 calDel:['공유 캘린더 삭제',['참여자가 모두 탈퇴되고 캘린더에 등록한 일정이 모두 삭제됩니다.'],'no','삭제한 일정은 복구할 수 없습니다.',rlSvc+'calendar/common-calendar/'],
 facDel:['설비 삭제',['예약한 사람에게 알림이 갑니다.','일정은 그대로 남고, 일정에 예약된 설비만 빠집니다.'],'redo','설비를 다시 등록하고 예약도 다시 해야 합니다.',rlSvc+'calendar/resources/'],
 domDel:['보조 도메인 삭제',['모든 구성원의 보조 도메인 메일 주소가 바로 삭제되어 그 주소로 메일을 주고받을 수 없습니다.'],'q','되돌리는 방법은 나와 있지 않습니다. 기본 도메인은 삭제할 수 없습니다.','settings/additional-domains/additional-domains/'],
 domSet:['도메인 변경',['모든 구성원이 강제로 로그아웃되고, 새 도메인이 들어간 ID로 로그인해야 합니다.'],'lim','바꾼 뒤 24시간 안에는 다시 바꿀 수 없습니다.','settings/additional-domains/additional-domains/'],
 roleDel:['관리자 권한 삭제',['직접 만든 관리자 권한이 삭제됩니다. 기본으로 있는 최고관리자, 부관리자, 운영 관리자는 삭제할 수 없습니다.'],'redo','같은 권한이 필요하면 새로 만들어야 합니다.',rlSec+'administrator-authorities/manage-administrator-authorities/'],
 roleOff:['관리자 권한 해제',['그 사람에게 부여했던 관리자 권한이 없어집니다.'],'yes','같은 화면에서 다시 부여할 수 있습니다.',rlSec+'administrator-authorities/manage-administrator-authorities/'],
 roleTop:['최고관리자 권한 위임',['받는 사람이 수락하면 위임이 끝나고, 기존 최고관리자의 권한은 사라집니다. 최고관리자는 한 명뿐입니다.'],'lim','받는 사람이 수락하기 전에만 위임을 취소할 수 있습니다.',rlSec+'administrator-authorities/delegate-admin-authority/'],
 talkDel:['외부 대화 권한 삭제',['연동 사용자에서 빠져 외부 사용자와 메시지를 주고받는 권한이 없어집니다.'],'yes','같은 화면에서 다시 추가할 수 있습니다. 예전 대화방이 그대로 남는지는 도움말에 없습니다.',rlSec+'external-message-authority/'],
 talkUrl:['대화상대 추가 URL 재설정',['외부 대화상대를 추가할 때 쓰는 URL이 새 URL로 바뀝니다.'],'q','이전 URL로 되돌리는 방법은 나와 있지 않습니다. 이미 알려 준 URL이 있다면 새 URL을 다시 알려 주세요.',rlSvc+'message/message-with-external-users/'],
 devSend:['업데이트 안내 보내기',['고른 기기를 쓰는 구성원에게 서비스 알림이 갑니다.'],'q','보낸 알림을 취소하는 방법은 나와 있지 않습니다.',rlSec+'access-devices/'],
 trustDel:['신뢰하는 기기 삭제',['그 기기에서는 ‘휴대폰 잠금해제로 로그인’을 쓸 수 없습니다.'],'redo','구성원이 그 기기를 다시 신뢰하는 기기로 추가할 수 있습니다.',rlSec+'trusted-devices/'],
 linkDel:['공유 링크 삭제',['구성원이 만든 공유 링크가 삭제됩니다.'],'q','삭제한 링크를 되살리는 방법은 나와 있지 않습니다. 필요하면 링크를 새로 만들어 다시 알려야 합니다.',rlSec+'manage-shared-links/'],
 polWho:['보안 정책 그룹에서 빼기',['이 그룹을 조건으로 쓰는 메일·드라이브 모니터링 정책에도 자동으로 반영됩니다.'],'yes','같은 화면에서 다시 추가할 수 있습니다.',rlSec+'security-policy-group/'],
 polDel:['보안 정책 그룹 삭제',['이 그룹을 조건으로 쓰던 모니터링 정책에서도 빠져 모니터링이 중단됩니다.'],'redo','그룹을 다시 만들고 모니터링 정책에도 다시 넣어야 합니다.',rlSec+'security-policy-group/'],
 insSend:['설치 안내 보내기',['앱을 설치하지 않은 구성원의 개인 이메일로 설치 안내 메일이 갑니다.','‘전체 보내기’를 누르면 해당하는 모든 사람에게 한꺼번에 갑니다.'],'q','보낸 메일을 취소하는 방법은 나와 있지 않습니다.','statistics/install-status/'],
 appDel:['앱 삭제',['구성원이 더 이상 네이버웍스에서 그 앱을 쓸 수 없습니다.'],'q','앱에 있던 자료가 남는지, 되살릴 수 있는지는 나와 있지 않습니다.','apps/installed-app/'],
 botDel:['Bot 삭제',['구성원의 대화상대 목록에서 사라지고, 1:1 방에서는 더 이상 대화할 수 없습니다. 예전 대화 내용은 남습니다.','조직·그룹방이나 여러 명이 있는 방에 이미 들어가 있는 Bot과는 계속 대화할 수 있습니다.'],'yes','Developer Console에 등록된 Bot은 다시 추가할 수 있습니다.',rlSvc+'bot/'],
 conDel:['외부 연락처 삭제',['연락처가 주소록의 휴지통으로 옮겨집니다.','‘영구 삭제’를 고르거나 공개된 멤버가 없는 연락처를 삭제하면 바로 완전히 삭제됩니다.'],'lim','휴지통 보관 기간 안에는 복원할 수 있습니다. 영구 삭제한 연락처는 복원할 수 없습니다.',rlSvc+'contacts/manage-customers-clients/'],
 tmpDel:['설문 템플릿 삭제',['처음부터 있던 기본 템플릿도 삭제됩니다.'],'no','삭제한 템플릿은 복구할 수 없습니다.',rlSvc+'form/form-templates/'],
 surDel:['설문 삭제',['더 이상 그 설문에 들어갈 수 없습니다.'],'q','삭제한 설문을 되살리는 방법은 나와 있지 않습니다. 필요한 응답은 먼저 내려받으세요.',rlSvc+'form/view-form-list/'],
 surHand:['설문 작성자 위임',['기존 작성자는 그 설문을 더 이상 볼 수 없습니다.','받은 사람의 ‘내가 만든 설문’ 목록에 나타납니다.'],'q','위임을 취소하는 방법은 나와 있지 않습니다.',rlSvc+'form/delegate-creator-authority/'],
 fileMove:['파일 이전',['이전이 끝나면 원래 폴더의 파일은 삭제됩니다.','옮겨진 새 폴더 이름은 ‘TF_’로 시작합니다. 끝나기까지 시간이 걸립니다.'],'q','이전을 취소하는 방법은 나와 있지 않습니다.',rlSvc+'drive/transfer-drive-files/'],
 signDel:['공통 서명 삭제',['등록한 공통 서명 템플릿이 삭제됩니다.'],'redo','서명 내용을 복사해 두었다가 다시 등록하세요.',rlSvc+'mail/signature-templates/'],
 cusBack:['맞춤 설정 초기화',['네이버웍스 처음 설정값이 미리보기에 나타납니다. ‘저장’을 눌러야 적용됩니다.'],'redo','저장한 뒤에는 쓰던 컬러와 이미지를 다시 등록해야 합니다.','settings/customize/manage-theme-color/'],
 netIp:['접속 IP 제한과 해외 로그인 차단',['‘지정한 IP에서만 접속’으로 저장하거나 등록한 IP를 지우면 모바일 앱을 뺀 모든 곳에서 전체 구성원이 로그아웃됩니다.','해외 로그인 차단을 설정하면 전체 구성원이 로그아웃됩니다.','지정하지 않은 IP에서는 PC로 접속할 수 없습니다. 최고관리자는 설정과 상관없이 접속할 수 있습니다.'],'yes','같은 화면에서 설정을 되돌릴 수 있지만, 로그아웃된 구성원은 다시 로그인해야 합니다.',rlSec+'network-security/'],
 ac2:['2단계 인증 필수',['모든 구성원이 다음에 로그인할 때 인증 수단을 등록해야 합니다. 그다음부터 인증을 거쳐야 로그인됩니다.','저장하기 전에 구성원의 개인 이메일이나 휴대폰 번호가 등록되어 있는지 확인하세요.'],'yes','같은 화면에서 ‘선택’으로 되돌릴 수 있습니다.',rlSec+'account-security/'],
 moPin:['화면 잠금',['‘필수’로 저장하거나 PIN 형식을 바꾸면 구성원이 다음에 모바일 앱을 열 때 PIN을 새로 등록해야 합니다.','해제 시도 횟수는 다음 잠금 해제부터 적용됩니다.'],'yes','같은 화면에서 설정을 바꿀 수 있습니다.',rlSec+'mobile-security/mobile-security/'],
 moData:['모바일 데이터 저장 기간',['모바일 앱에서 정한 기간 안의 메시지, 메일, 게시글만 볼 수 있습니다.','내려받은 파일도 기간 안의 것만 기기에 남습니다.'],'yes','같은 화면에서 기간을 바꿀 수 있습니다. 기기에서 없어진 파일이 돌아오는지는 도움말에 없습니다.',rlSec+'mobile-security/mobile-security/'],
 moShot:['모바일 복사·캡처 제한',['복사 제한을 켜면 앱에서 이미지와 글을 복사할 수 없습니다.','캡처 제한을 켜면 Android는 캡처가 막힙니다. iPhone은 캡처되지만 경고가 뜨고 기록이 남습니다.'],'yes','같은 화면에서 끌 수 있습니다.',rlSec+'mobile-security/mobile-security/'],
 moMdm:['외부 MDM 연동 켜기',['최대 10분 안에 모든 구성원이 모바일 앱에서 강제로 로그아웃됩니다.','그 뒤에는 외부 MDM으로 값이 연동된 앱에서만 접속할 수 있습니다. 준비가 끝나기 전에는 켜지 마세요.'],'lim','연동을 꺼도 이미 연동된 값은 자동으로 해제되지 않습니다.',rlSec+'mobile-security/3rd-party-mdm/'],
 fiExt:['파일 확장자 차단',['고른 서비스에서 그 형식의 파일을 올리거나 보내거나 내려받을 수 없습니다.','이미 받은 메일의 첨부파일도 차단된 형식이면 열 수 없습니다.','저장한 뒤 적용까지 최대 1시간이 걸릴 수 있습니다.'],'yes','같은 화면에서 확장자를 뺄 수 있습니다.',rlSec+'file-security/'],
 mlvl:['메일 보안 등급',['유효기간이 지난 메일은 삭제됩니다.','‘유효기간 경과시 보낸 메일도 삭제’를 켜면 보낸 사람의 보낸메일함에서도 삭제됩니다.'],'q','삭제된 메일을 되살리는 방법은 나와 있지 않습니다.',rlSec+'mail-security/'],
 mgFile:['사진/파일 보관 기간',['이전에 올린 사진과 파일에도 바뀐 기간이 적용됩니다.','기간을 줄이면 줄어든 기간의 파일이 삭제됩니다.'],'no','기간을 다시 늘려도 삭제된 사진과 파일은 복구할 수 없습니다.',rlSvc+'message/general-settings/'],
 mgRoom:['메시지방 기능 끄기',['그룹, 조직을 포함한 모든 메시지방에 한꺼번에 적용됩니다.'],'yes','같은 화면에서 다시 켤 수 있습니다. 껐던 동안의 자료가 어떻게 되는지는 도움말에 없습니다.',rlSvc+'message/general-settings/'],
 mgOut:['외부 사용자와 대화 ‘허용 안 함’',['구성원의 메시지방 목록에서 그 외부 사용자와의 메시지방이 삭제됩니다.','상대방에게는 우리 구성원이 탈퇴한 사용자로 보입니다.'],'q','다시 허용했을 때 메시지방이 돌아오는지는 나와 있지 않습니다. 예전 대화는 Admin의 감사/로그에서 찾아볼 수 있습니다.',rlSvc+'message/message-with-external-users/'],
 maFoot:['메일 바닥글 사용',['모든 구성원이 보내는 메일 아래에 바닥글이 들어갑니다.'],'yes','같은 화면에서 끌 수 있습니다.',rlSvc+'mail/signature-templates/'],
 boMy:['MY 태그 ‘허용 안 함’',['구성원이 쓰던 MY 태그 정보가 모두 삭제됩니다.'],'q','다시 허용했을 때 태그가 돌아오는지는 나와 있지 않습니다. 끄기 전에 구성원에게 알리세요.',rlSvc+'contacts/contacts-settings/'],
 boBin:['연락처 휴지통 보관 기간',['구성원이 삭제한 연락처가 휴지통에 남아 있는 기간이 바뀝니다.'],'lim','보관 기간 안에만 연락처를 복원할 수 있습니다.',rlSvc+'contacts/contacts-settings/'],
 drLink:['드라이브 링크 공유 끄기',['이미 만든 링크로도 들어갈 수 없습니다.'],'q','다시 켰을 때 예전 링크가 살아나는지는 나와 있지 않습니다.',rlSvc+'drive/general-settings/'],
 drBin:['휴지통 자동 영구 삭제 기간',['모든 폴더에 적용됩니다. 기간이 지난 휴지통 파일은 자동으로 영구 삭제됩니다.'],'lim','휴지통에 있는 동안만 파일을 복구할 수 있습니다.',rlSvc+'drive/general-settings/'],
 drMy:['개인 폴더 ‘사용 안 함’',['바꾼 때부터 1개월 뒤 구성원의 개인 폴더 파일이 모두 삭제됩니다.'],'no','삭제된 파일은 복구할 수 없습니다. 저장하기 전에 구성원에게 알리고 파일을 옮기게 하세요.',rlSvc+'drive/personal-folder-settings/'],
 surSet:['설문 설정',['저장한 뒤에 만든 설문부터 적용됩니다.'],'yes','같은 화면에서 설정을 다시 바꿀 수 있습니다.',rlSvc+'form/form-settings/'],
 prBin:['프로젝트 휴지통 보관 기간',['보관 기간이 지난 스페이스, 프로젝트, 업무는 자동으로 영구 삭제됩니다.'],'lim','보관 기간이 지나면 복구할 수 없습니다.',rlSvc+'project/'],
 teOn:['템플릿 ‘사용 안 함’',['메시지, 노트, 게시판에서 템플릿을 쓸 수 없습니다.'],'yes','같은 화면에서 다시 켤 수 있습니다.',rlSvc+'template/'],
 calSet:['캘린더 기본 시간',['새로 추가되는 구성원의 캘린더에만 적용되고, 기존 구성원의 캘린더는 바뀌지 않습니다.'],'yes','같은 화면에서 다시 바꿀 수 있습니다.',rlSvc+'calendar/calendar-settings/']
};
/* 메뉴마다 보여 줄 설명 */
const rlPage={'w:mail':['mSend','mOff','mKeep','mDel','mBin','mSpam'],'w:book':['kMem','kExt','kExtDel','kGrp','kGrpDel'],member:['memDel','memStop','memPw','memMove','memTwice','memSpace','memItem'],org:['orgDel','orgBack','orgNew'],group:['grpDel'],rank:['rankOff','rankName'],'l:state':['stOff','stDel'],lookup:['lookSet','lookDel'],perm:['perm'],board:['brdDel','catDel','brdKeep','brdBin','postDel','postMove'],calendar:['facDel','calDel','calSet'],'l:domain':['domDel','domSet'],'l:admin':['roleOff','roleDel','roleTop'],'l:talk':['talkDel','talkUrl'],'l:device':['devSend'],'l:trust':['trustDel'],'l:link':['linkDel'],'l:pgroup':['polWho','polDel'],'l:install':['insSend'],'l:apps':['appDel'],'l:installed':['appDel'],'l:bot':['botDel'],'s:custom':['cusBack'],'s:acct':['ac2'],'s:net':['netIp'],'s:mobile':['moPin','moData','moShot','moMdm'],'s:file':['fiExt'],'s:mailsec':['mlvl'],'s:msg':['mgFile','mgOut','mgRoom'],'s:mail':['maFoot','signDel'],'s:book':['boMy','boBin','conDel'],'s:drive':['drMy','drLink','drBin','fileMove'],'s:surv':['surDel','tmpDel','surHand','surSet'],'s:proj':['prBin'],'s:tpl':['teOn']};
/* 저장할 때 바뀐 설정마다 보여 줄 설명 */
const rlSet={neIp:'netIp',neAbroad:'netIp',neIps:'netIp',ac2:'ac2',moLock:'moPin',moPin:'moPin',moTry:'moPin',moData:'moData',moCopy:'moShot',moShot:'moShot',moMdm:'moMdm',mgFile:'mgFile',mgL:'mgOut',mgN:'mgOut',mgRoom:'mgRoom',maFoot:'maFoot',maFootT:'maFoot',boMy:'boMy',boBin:'boBin',drLink:'drLink',drBin:'drBin',drMy:'drMy',prBin:'prBin',teOn:'teOn',trash:'brdBin',from:'calSet',to:'calSet'},rlSetKey=k=>rlSet[k]||(/^su/.test(k)?'surSet':/^fi(S\d|Ext|Add)$/.test(k)?'fiExt':/^g[A-D][ntd]?$/.test(k)?'mlvl':/^mgR\d$/.test(k)?'mgRoom':'');
const rlHtml=(k,top='h3')=>{const [t,does,s,back,url]=rl[k];return '<div class="rl" data-rl="'+k+'"><'+top+'>'+t+'</'+top+'><ul>'+does.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="rl-b '+s+'"><b>'+rlState[s]+'</b> '+back+'</p><a href="'+(url[0]==='/'?rlUrl.replace('admin-guides/','use-guides')+url:rlUrl+url)+'" target="_blank" rel="noopener">공식 도움말 보기<span class="sr"> (새 창)</span></a></div>'};
const rlFoot='<p class="rl-f">네이버웍스 공식 도움말에서 2026년 12월 23일에 확인한 내용입니다. 쓰는 상품에 따라 없는 기능이 있습니다.</p>';
/* 위쪽 '실제로 누르면?' 단추로 여는 설명 */
let asideMode='guide';
function asideShow(m){const same=!guide.hidden&&asideMode===m;asideMode=m;guide.hidden=same;asideAria();if(!same)renderGuide()}
function asideAria(){for(const m of ['guide','really'])document.querySelector('.training [data-action='+m+']')?.setAttribute('aria-expanded',String(!guide.hidden&&asideMode===m))}
new MutationObserver(asideAria).observe(guide,{attributes:true,attributeFilter:['hidden']});
const rlHere=()=>page==='works'?'w:'+chat.view:page;
/* 교사·학생 화면에서는 설명이 있는 앱(메일, 주소록)에서만 단추를 보인다 */
function rlWorks(){const b=document.querySelector('.training [data-action=really]'),off=!rlPage[rlHere()];b.hidden=off;if(asideMode!=='really'||guide.hidden)return;if(off)guide.hidden=true;else if(guide.dataset.rl!==rlHere())renderReal()}
function renderReal(){const l=rlPage[rlHere()]||[];guide.dataset.rl=rlHere();guide.setAttribute('aria-label','실제로 누르면');guide.innerHTML='<header><h2>실제로 누르면?</h2><button class="icon" data-action="really" aria-label="닫기">×</button></header>'+(l.length?'<p class="rl-i">이 실습에서는 아무 일도 생기지 않습니다. 실제 네이버웍스에서 누르면 이렇게 됩니다.</p>'+l.map(k=>rlHtml(k)).join('')+rlFoot:'<p class="rl-i">'+(page.startsWith('t:')?'보기만 하는 통계 메뉴입니다. 이 화면에는 저장이나 삭제가 없습니다.':page.startsWith('pending:')?'이 메뉴는 다른 서비스를 여는 메뉴라 안내만 있습니다.':page==='home'?'왼쪽에서 메뉴를 고르면 그 메뉴의 설명이 나옵니다.':'이 메뉴에서 저장했을 때 특별히 조심할 내용은 공식 도움말에서 찾지 못했습니다. 바꾸기 전 값을 적어 두면 같은 화면에서 다시 고칠 수 있습니다.')+'</p>')}
/* 자유롭게 눌러 볼 때, 저장한 뒤에 잠깐 보여 주는 설명 */
let rlCard=null;
function rlShut(){rlCard?.remove();rlCard=null}
function rlSaved(keys){rlShut();if(taskGuide()||!keys.length||!guide.hidden)return;rlCard=document.createElement('aside');rlCard.id='rlCard';rlCard.setAttribute('aria-label','실제로 저장하면');rlCard.innerHTML='<header><b>실제로 저장하면</b><button data-action="rl-shut" aria-label="설명 닫기">×</button></header>'+keys.map(k=>rlHtml(k,'h4')).join('');document.body.append(rlCard)}
addEventListener('pointerdown',e=>{if(rlCard&&!rlCard.contains(e.target))rlShut()},true);
addEventListener('keydown',e=>{if(rlCard&&(e.key==='Escape'||(e.key==='Enter'||e.key===' ')&&!rlCard.contains(e.target)))rlShut()},true);
function rlDiff(a,b){return [...new Set(Object.keys(b||{}).filter(k=>JSON.stringify(a?.[k])!==JSON.stringify(b[k])).map(rlSetKey).filter(Boolean))]}
/* 웨일 스페이스 메뉴: 다른 서비스라 따라 만들지 않고 안내만 한다. 세 개는 실제로 열어 보았고 네 개는 아직이다. */
function whaleHtml(n){const seen=['대기 사용자','Whalespace 관리 기기','Whalespace 액티브 유저'].includes(n);return '<div class="wh"><h2>웨일 스페이스에서 하는 일입니다</h2><p>실제 Admin에서 ‘'+html(n)+'’ 메뉴를 누르면 네이버웍스가 아닌 웨일 스페이스(Whalespace) 관리 화면이 '+(seen?'새 창으로 열립니다.':'새 창으로 열리는 것으로 보입니다. 이 메뉴는 이름으로 짐작한 것이고 직접 열어 확인하지는 못했습니다.')+'</p><p>이 실습에서는 새 창을 열지 않고, 웨일 스페이스 화면도 만들지 않았습니다.</p><p>네이버웍스 공식 도움말에는 이 메뉴에서 저장하거나 삭제했을 때의 설명이 없습니다. 실제로 쓰기 전에 웨일 스페이스 도움말이나 담당 부서에 먼저 확인하세요.</p></div>'}
