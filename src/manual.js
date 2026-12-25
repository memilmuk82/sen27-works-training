/* 실습에 맞는 매뉴얼 쪽(첫 쪽). 매뉴얼 판이 바뀌면 여기와 docs/매뉴얼_매핑표.md를 함께 고친다.
   교사·학생 실습은 공통 매뉴얼, 관리자 실습은 관리자 매뉴얼을 연다. 주소나 쪽이 비면 링크가 나오지 않는다. */
const manualBase={공통:'https://docs.google.com/presentation/d/1lSfq8OCu61m0b20svnbDXE3dMaA9yJfkLXAyQHjJUGk/preview?slide=id.p',관리자:'https://docs.google.com/presentation/d/19_YmL-RH2DpdTpdwqvkVCutCqM22zfUglv5F02A16Bs/preview?slide=id.p'};
/* 뒤에 끼운 쪽은 주소가 id.p쪽번호가 아니다 */
const manualSlide={153:'h1408c5d27c15b468_0_0',154:'h1408c5d27c15b468_0_28',155:'h3fd577fce8576dfd_0_0',156:'h3fd577fce8576dfd_0_28'};
const manualPage={calShare:153,calUnshare:154,msgFolder:155,msgDrive:155,msgContent:156,
 msgTeacher:25,msgNew:27,msgFile:29,msgFind:31,msgStudent:36,boardFind:49,boardStudent:50,boardTeacher:51,calView:59,calTeacher:60,calStudent:64,todoTeacher:75,todoStudent:78,todoCheck:80,surveyMake:84,surveyShare:91,surveyStudent:92,
 msgRooms:34,msgTools:40,msgMention:41,msgFix:42,boardNotice:55,boardAlarm:57,calRepeat:66,calFree:68,calRoom:70,calEdit:72,todoKinds:74,todoRoom:81,surveyRepeat:96,
 svcFind:8,mailRead:19,mailTo:20,mailReply:21,mailFile:22,mailCheck:23,bookOrg:98,bookFind:99,
 noteWrite:137,noteFind:140,noteSend:142,noteReply:144,msgTodo:145,msgProject:147,driveFolder:100,driveShare:104,driveLink:107,
 projOpen:112,projTask:116,projDone:118,projLink:120,projFind:124,projMember:125,projMaster:127,projField:130,projFilter:131,projJoin:132,projNew:133,projCopy:134,
 org:4,member:6,leader:7,group:8,groupInfo:9,perm:10,lookup:11,category:12,board:13,limit:14,calMake:15,calFind:16,calendar:17,booking:18};
const manualUrl=k=>{const t=tasks[k],all=t.role&&t.by!=='관리자',b=manualBase[all?'공통':'관리자'],n=manualPage[k];return b&&n?(manualSlide[n]&&all?b.slice(0,-1)+manualSlide[n]:b+n):''};
const manualTag=(k,cls)=>{const u=manualUrl(k);return u?'<a class="'+cls+'" href="'+u+'" target="_blank" rel="noopener" aria-label="'+html(tasks[k].title)+' 매뉴얼 '+manualPage[k]+'쪽, 새 탭에서 열림">매뉴얼 '+manualPage[k]+'쪽 보기</a>':''};
/* 실습하는 동안 맨 위 막대에 보이는 링크 */
function manualBar(k){document.querySelector('.training .m-link')?.remove();document.querySelector('.training-actions').insertAdjacentHTML('afterbegin',manualTag(k,'m-link').replace('쪽 보기<','쪽<i> 보기</i><'))}
