/* D5 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "lvl": "기초",
  "ts": "5.1",
  "q": "A school administrator needs a short thank-you note to a guest speaker after tomorrow's parent seminar. The school rarely invites outside speakers, and she does not expect to write a similar note again this year. A colleague suggests first creating a dedicated setup with instructions and files so the note comes out right. She knows the speaker's topic, the audience and the tone she wants. Which approach BEST fits this task?",
  "ko": "학교 행정 담당자가 내일 학부모 세미나가 끝난 뒤 초청 강연자에게 보낼 짧은 감사 편지가 필요함. 학교는 외부 강연자를 거의 초청하지 않고, 올해 비슷한 편지를 다시 쓸 일도 없을 것으로 봄. 한 동료는 편지가 잘 나오도록 지침과 파일을 갖춘 전용 설정부터 만들자고 함. 담당자는 강연 주제, 청중, 원하는 어조를 알고 있음. 이 작업에 가장 알맞은 방법은 무엇인가?",
  "opts": [
   {
    "t": "Write it in a new dedicated Project, giving the speaker's topic, the audience and the tone she wants in its instructions.",
    "ko": "새 전용 프로젝트를 만들어 강연 주제, 청중, 원하는 어조를 지침으로 주고 쓰기"
   },
   {
    "t": "Write it in a regular chat, giving the speaker's topic, the audience and the tone she wants in one clear request.",
    "ko": "일반 대화에서 강연 주제, 청중, 원하는 어조를 한 번의 분명한 요청으로 주고 쓰기",
    "ok": true
   },
   {
    "t": "Write it with a new account-level Skill, giving the speaker's topic, the audience and the tone she wants as its steps.",
    "ko": "계정 단위 스킬을 새로 만들어 강연 주제, 청중, 원하는 어조를 그 단계로 주고 쓰기"
   },
   {
    "t": "Use Research to gather background on the speaker from several sources, then ask Claude to draft the note from that report.",
    "ko": "연구 기능으로 여러 출처에서 강연자 배경을 조사한 뒤 그 보고서를 바탕으로 편지 초안을 요청하기"
   }
  ],
  "explain": {
   "good": "다시 쓸 일이 거의 없는 일회성 작업이라 반복, 같은 배경, 일정한 형식 가운데 해당하는 것이 없음. 필요한 정보는 담당자가 이미 알고 있으므로 일반 대화에서 한 번 분명하게 요청하면 됨.",
   "wrongs": [
    "<b>A:</b> 담을 내용은 같지만 <b>전용 프로젝트</b>를 만듦. 다시 쓸 일이 없어 설정에 든 시간을 회수할 기회가 없음.",
    "<b>C:</b> 담을 내용은 같지만 <b>계정 단위 스킬</b>로 만듦. 스킬은 여러 번 반복하는 여러 단계 절차에 맞고, 한 번 쓰고 마는 편지에는 맞지 않음.",
    "<b>D:</b> 담당자가 이미 강연 주제와 청중을 알고 있어 여러 출처를 깊이 조사할 필요가 없음. 짧은 감사 편지에 비해 과한 기능임."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이 편지가 다시 쓰일 일인지, 필요한 정보를 누가 이미 갖고 있는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "5.1",
  "multi": 2,
  "q": "Two trainers at a manufacturing company work in the same shared Project for onboarding materials. Yesterday Trainer A agreed on a new module order with Claude in one conversation. Today Trainer B opened a new conversation in the same Project, and Claude's suggestions ignore that order. The Project's instructions and files were not changed after yesterday's agreement. B suspects the Project is broken. Which TWO statements BEST explain the situation or fix it? (Select TWO.)",
  "ko": "제조업체 교육 담당자 두 명이 신입 교육 자료용 공유 프로젝트를 함께 씀. 어제 교육 담당자 A가 한 대화에서 Claude와 새 모듈 순서를 합의함. 오늘 교육 담당자 B가 같은 프로젝트에서 새 대화를 열었는데 Claude의 제안이 그 순서를 따르지 않음. 어제 합의 뒤 프로젝트 지침과 파일은 바뀌지 않음. B는 프로젝트가 고장 났다고 의심함. 상황을 가장 잘 설명하거나 해결하는 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Conversations in one Project share its instructions and files, and they also share the content of each other's chats.",
    "ko": "한 프로젝트 안의 대화들은 지침과 파일을 공유하고, 서로의 대화 내용도 함께 공유함"
   },
   {
    "t": "Conversations in one Project share its instructions and files, but not the content of each other's chats.",
    "ko": "한 프로젝트 안의 대화들은 지침과 파일을 공유하지만 서로의 대화 내용은 공유하지 않음",
    "ok": true
   },
   {
    "t": "Record the agreed module order again in Trainer A's original conversation, so every new conversation starts from it.",
    "ko": "합의한 모듈 순서를 A의 원래 대화에 다시 적어 모든 새 대화가 그 순서에서 시작하게 하기"
   },
   {
    "t": "The Project has a fault, so B should create a new Project and upload the same files there again.",
    "ko": "프로젝트에 결함이 있으므로 B가 새 프로젝트를 만들고 같은 파일을 다시 올려야 함"
   },
   {
    "t": "Record the agreed module order in the Project's instructions or files, so every new conversation starts from it.",
    "ko": "합의한 모듈 순서를 프로젝트 지침이나 파일에 기록해 모든 새 대화가 그 순서에서 시작하게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "합의는 A의 대화 안에만 있고, 지침과 파일은 바뀌지 않았음. 같은 프로젝트의 대화들은 지침과 지식 기반을 공유할 뿐 서로의 대화 내용은 보지 못하므로, 팀이 따라야 할 결정은 누구나 같은 문구로 읽는 지침이나 파일에 기록함.",
   "wrongs": [
    "<b>A:</b> 앞부분은 맞지만 <b>대화 내용도 공유한다</b>는 뒷부분이 틀림. 그렇다면 B의 대화가 순서를 따랐어야 함.",
    "<b>C:</b> 기록하려는 내용은 맞지만 위치가 <b>A의 대화</b>임. 대화 내용은 다른 대화에 공유되지 않으므로 B의 새 대화에는 여전히 보이지 않음.",
    "<b>D:</b> 프로젝트는 원래대로 작동하고 있음. 새 프로젝트를 만들어도 합의가 설정에 없으면 같은 일이 생김."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "어제 합의한 내용이 지금 어디에만 있는지, 같은 프로젝트의 대화들이 무엇을 공유하는지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "5.2",
  "q": "A corporate communications team's Project holds 14 files, including three versions of the same press kit (first draft, second draft and final) and a logo usage guide that was replaced last year by a newer guide also in the files. Claude sometimes quoted a CEO statement from the first draft that was rewritten before release. The team added an instruction to quote only the final press kit, but the old statement still appears now and then. What should the team do next?",
  "ko": "기업 커뮤니케이션팀 프로젝트에 파일 14개가 있음. 그중에는 같은 보도자료 키트의 세 버전(1차 초안, 2차 초안, 최종본)과, 작년에 새 가이드로 바뀐 예전 로고 사용 가이드가 있고 새 가이드도 함께 올라가 있음. Claude가 가끔 배포 전에 고쳐 쓴 1차 초안의 대표 발언을 인용함. 팀은 최종 보도자료 키트만 인용하라는 지침을 추가했지만 예전 발언이 여전히 가끔 나옴. 팀이 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Delete both press-kit drafts from the Project, and keep the replaced logo guide, since it is not the file behind the wrong quotes.",
    "ko": "두 보도자료 초안은 프로젝트에서 지우고, 잘못된 인용의 출처가 아니므로 바뀐 예전 로고 가이드는 남겨 두기"
   },
   {
    "t": "Keep both press-kit drafts and the replaced logo guide in the Project, and reword the instruction so each topic is quoted from the current file only.",
    "ko": "두 보도자료 초안과 바뀐 예전 로고 가이드를 프로젝트에 그대로 두고, 주제마다 현재 파일만 인용하도록 지침 문구를 고치기"
   },
   {
    "t": "Keep all the files in the Project, and rename the final press kit to \"FINAL_USE_THIS\" so Claude can tell which version to quote.",
    "ko": "모든 파일을 프로젝트에 두고, 최종 보도자료 키트 이름을 \"FINAL_USE_THIS\"로 바꿔 Claude가 인용할 버전을 알게 하기"
   },
   {
    "t": "Delete both press-kit drafts and the replaced logo guide from the Project, so that each topic is covered by one current file only.",
    "ko": "두 보도자료 초안과 바뀐 예전 로고 가이드를 프로젝트에서 지워 주제마다 현재 파일 하나만 남기기",
    "ok": true
   }
  ],
  "explain": {
   "good": "지침을 추가해도 예전 발언이 나온 것은 같은 문서의 여러 버전이 지식 기반에 함께 있기 때문임. 초안과 대체된 문서를 지워 주제마다 현재 파일 하나만 남겨야 이전 내용이 인용될 여지가 사라짐.",
   "wrongs": [
    "<b>A:</b> 초안 삭제는 맞지만 <b>대체된 로고 가이드를 남김</b>. 로고 주제에도 두 버전이 있어 같은 문제가 로고 안내에서 생길 수 있음.",
    "<b>B:</b> 이전 파일을 <b>지우지 않고 지침 문구만</b> 고침. 이미 지침으로 효과가 없었고, 지시는 이전 파일 인용을 확실히 막지 못함.",
    "<b>C:</b> 이름만 바꾸고 <b>모든 버전을 남김</b>. 초안과 예전 가이드가 그대로 있어 계속 인용될 수 있음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "지침을 추가해도 예전 발언이 나온 이유와, 같은 문제가 있는 주제가 보도자료 말고도 있는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "5.2",
  "multi": 2,
  "q": "A finance operations analyst wants to connect a shared mailbox so Claude can summarize open vendor invoice disputes each week. Many messages in that mailbox include vendors' bank account details and the personal phone numbers of their staff. The dispute summary only needs the dispute threads, but she could also connect her calendar and the team drive. Her manager is eager to start this week. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "재무 운영 분석가가 공용 메일함을 연결해 Claude가 매주 진행 중인 협력업체 송장 분쟁을 요약하게 하려 함. 이 메일함의 메일 상당수에 협력업체 계좌 정보와 직원 개인 전화번호가 들어 있음. 분쟁 요약에 필요한 것은 분쟁 관련 메일뿐이지만 분석가는 캘린더와 팀 드라이브도 연결할 수 있음. 매니저는 이번 주에 바로 시작하고 싶어 함. 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Check the organization's policy on connecting mailboxes that contain financial account details, after the first weekly summary.",
    "ko": "첫 주간 요약을 만든 뒤에 금융 계좌 정보가 든 메일함 연결에 관한 조직 정책을 확인하기"
   },
   {
    "t": "Limit what Claude keeps with an instruction not to retain account details, instead of limiting the connection to what the summary needs.",
    "ko": "연결 범위를 요약에 필요한 만큼으로 줄이는 대신, 계좌 정보를 기억하지 말라는 지침으로 Claude가 남기는 것을 제한하기"
   },
   {
    "t": "Run the weekly summary in an incognito chat, which makes the mailbox safe to connect without any further checks.",
    "ko": "주간 요약을 시크릿 채팅에서 실행하면 추가 확인 없이 메일함을 연결해도 안전하다고 보기"
   },
   {
    "t": "Check the organization's policy on connecting mailboxes that contain financial account details, before connecting it.",
    "ko": "연결하기 전에 금융 계좌 정보가 든 메일함 연결에 관한 조직 정책을 확인하기",
    "ok": true
   },
   {
    "t": "Limit the connection to what the dispute summary needs, instead of connecting every service she is able to access.",
    "ko": "접근할 수 있는 모든 서비스를 연결하지 않고 분쟁 요약에 필요한 범위로만 연결하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "메일함에 계좌 정보와 개인 전화번호가 있으므로 연결 전에 조직 정책부터 확인함. 연결할 때는 분쟁 요약에 필요한 범위만 연결해 노출을 줄임. 최소 권한은 작업에 비례해 접근을 주는 원칙임.",
   "wrongs": [
    "<b>A:</b> 확인 대상은 맞지만 시점이 <b>첫 요약을 만든 뒤</b>임. 그때는 민감한 메일이 이미 연결되어 읽힌 상태임.",
    "<b>B:</b> 제한 수단이 <b>지침 문구</b>임. 지시는 데이터가 전송되는 것을 막지 못하고, 연결 범위는 그대로 넓게 남음.",
    "<b>C:</b> 시크릿 채팅은 대화를 기록과 메모리에서 빼는 설정일 뿐 Claude가 읽는 내용은 그대로임. 데이터를 넣어도 되게 만들지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "민감한 정보를 확인하는 시점이 연결 전인지 후인지, 그리고 제한하는 것이 실제 연결 범위인지 문구인지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "5.3",
  "q": "A regional sales director at a B2B software company is writing the instruction for a Project that summarizes recorded sales calls. Account executives complain that summaries vary in structure and sometimes mention discount levels nobody actually offered on the call. Reviewers want to check each summary against its transcript in under a minute. Which instruction is MOST likely to meet these needs?",
  "ko": "B2B 소프트웨어 회사의 지역 영업 이사가 녹음된 영업 통화를 요약하는 프로젝트의 지침을 씀. 영업 담당자들은 요약 구조가 제각각이고, 통화에서 아무도 제시하지 않은 할인 수준이 가끔 들어간다고 불만을 말함. 검토자는 요약 하나를 녹취록과 1분 안에 대조하고 싶어 함. 이 요구를 충족할 가능성이 가장 높은 지침은 무엇인가?",
  "opts": [
   {
    "t": "\"Start with deal stage and next step, list objections in the customer's words, and mark any price not in the transcript as [unconfirmed].\"",
    "ko": "\"거래 단계와 다음 단계로 시작하고, 고객의 반대 의견은 고객이 한 말 그대로 나열하고, 녹취록에 없는 가격은 [미확인]으로 표시할 것.\"",
    "ok": true
   },
   {
    "t": "\"Start with deal stage and next step, list objections in the customer's words, and keep any discussion of price brief and careful.\"",
    "ko": "\"거래 단계와 다음 단계로 시작하고, 고객의 반대 의견은 고객이 한 말 그대로 나열하고, 가격 이야기는 짧고 신중하게 다룰 것.\""
   },
   {
    "t": "\"Start with whatever matters most for the deal, cover objections thoroughly, and mark any price not in the transcript as [unconfirmed].\"",
    "ko": "\"거래에 가장 중요한 내용으로 시작하고, 반대 의견을 꼼꼼히 다루고, 녹취록에 없는 가격은 [미확인]으로 표시할 것.\""
   },
   {
    "t": "\"Act as a world-class sales strategist with twenty years of experience, and produce sharp, insightful summaries every time.\"",
    "ko": "\"경력 20년의 세계적인 영업 전략가로서 매번 날카롭고 통찰력 있는 요약을 작성할 것.\""
   }
  ],
  "explain": {
   "good": "구조가 제각각인 문제에는 첫 줄 구성과 항목 순서 같은 고정 조건이, 없던 할인이 들어가는 문제에는 녹취록에 없는 가격을 표시하는 규칙이 필요함. 이런 조건은 검토자가 녹취록과 바로 대조할 수 있음.",
   "wrongs": [
    "<b>B:</b> 구조 조건은 맞지만 가격을 <b>'짧고 신중하게'라는 형용사</b>로 처리함. 녹취록에 없는 할인을 막는 확인 가능한 규칙이 없음.",
    "<b>C:</b> 가격 규칙은 맞지만 시작 부분이 <b>'가장 중요한 내용'</b>이라 사람마다 다르게 읽힘. 구조가 계속 달라짐.",
    "<b>D:</b> 역할과 형용사만 늘려 구조도 가격 문제도 다루지 않음. 길고 그럴듯해도 확인할 조건이 없음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "각 지침이 구조 문제와 없던 할인 문제를 각각 녹취록과 대조할 수 있는 조건으로 다루는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "5.3",
  "q": "A university admissions office uses one Project for weekly applicant reports. Over time its instruction field has grown to four pages: tone rules, a nine-step routine for building the statistics table, and the full list of 120 program codes, which change every year. Staff find it hard to edit, and Claude sometimes skips steps in the routine. Other offices at the university want to use the same routine. Which restructuring is MOST appropriate?",
  "ko": "한 대학 입학처가 주간 지원자 보고서용 프로젝트 하나를 씀. 시간이 지나며 지침 칸이 4쪽으로 늘어남. 어조 규칙, 통계표를 만드는 9단계 절차, 해마다 바뀌는 120개 학과 코드 전체 목록이 들어 있음. 직원들은 지침을 고치기 어렵다고 하고, Claude는 가끔 절차의 단계를 건너뜀. 학교의 다른 부서들도 같은 절차를 쓰고 싶어 함. 가장 적절한 재구성은 무엇인가?",
  "opts": [
   {
    "t": "Keep the tone rules in the instructions, turn the program codes into a Skill, and move the nine-step routine into an uploaded file.",
    "ko": "어조 규칙은 지침에 두고, 학과 코드는 스킬로 만들고, 9단계 절차는 파일로 올리기"
   },
   {
    "t": "Keep the tone rules and the nine-step routine in the instructions, and move only the program codes into an uploaded file.",
    "ko": "어조 규칙과 9단계 절차는 지침에 두고, 학과 코드만 파일로 올리기"
   },
   {
    "t": "Keep the tone rules in the instructions, move the program codes into an uploaded file, and turn the nine-step routine into a Skill.",
    "ko": "어조 규칙은 지침에 두고, 학과 코드는 파일로 올리고, 9단계 절차는 스킬로 만들기",
    "ok": true
   },
   {
    "t": "Move all four pages into one uploaded document, and leave the instruction field empty so editing happens in a single place.",
    "ko": "4쪽 내용을 모두 문서 하나로 만들어 올리고, 고치는 곳이 한 군데가 되도록 지침 칸은 비워 두기"
   }
  ],
  "explain": {
   "good": "어조는 매번 지킬 규칙이라 지침, 해마다 바뀌는 학과 코드는 참고 자료라 지식 기반, 9단계 절차는 순서가 있는 반복 작업이라 스킬에 둠. 스킬은 계정 단위라 다른 부서도 다시 쓸 수 있고, 코드가 바뀌면 파일만 교체하면 됨.",
   "wrongs": [
    "<b>A:</b> 세 내용을 나누는 것은 맞지만 <b>코드와 절차의 위치를 바꿔</b> 둠. 코드 목록은 절차가 아니고, 절차를 참고 파일로 올리면 단계가 지켜진다는 보장이 없음.",
    "<b>B:</b> 코드는 옮기지만 <b>9단계 절차를 지침에 남김</b>. 단계를 건너뛰는 문제가 그대로이고 다른 부서가 다시 쓸 수도 없음.",
    "<b>D:</b> 어조 규칙까지 참고 문서로 옮겨 매 대화에 적용된다는 보장이 사라짐. 절차 문제도 해결되지 않음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "4쪽 안에 든 세 가지를 규칙, 참고 자료, 순서가 있는 절차로 나눠 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "5.4",
  "q": "A freelance copywriter works in a Project for a long-term client and keeps other clients in separate Projects. For three months, drafts have kept addressing a marketing manager who moved to another team in the spring. That manager's name does not appear anywhere in the Project's instructions or files. Last week she added an instruction naming the new contact, yet drafts still sometimes use the former manager's name. What should the copywriter do next?",
  "ko": "프리랜서 카피라이터가 오래 함께한 고객사용 프로젝트에서 일하고, 다른 고객사는 별도 프로젝트로 관리함. 석 달째 초안이 봄에 다른 팀으로 옮긴 마케팅 매니저를 수신자로 적음. 그 매니저의 이름은 프로젝트 지침과 파일 어디에도 없음. 지난주 새 담당자 이름을 적은 지침을 추가했지만 초안에 여전히 가끔 예전 매니저 이름이 나옴. 카피라이터가 다음에 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Check what the Project has remembered about past contacts, then reset all memory on the account so that no old contact remains.",
    "ko": "프로젝트가 예전 담당자에 대해 기억한 내용을 확인하고, 예전 담당자가 남지 않도록 계정 메모리 전체를 재설정하기"
   },
   {
    "t": "Check what the Project's files say about past contacts, then upload a new contact list that names the current manager.",
    "ko": "프로젝트 파일에 예전 담당자에 관해 무엇이 있는지 확인하고, 현재 매니저 이름이 든 새 연락처 목록을 올리기"
   },
   {
    "t": "Switch the Project's conversations to incognito chats, so that names from earlier chats can no longer be carried forward.",
    "ko": "프로젝트 대화를 시크릿 채팅으로 바꿔 예전 대화의 이름이 더 이상 이어지지 않게 하기"
   },
   {
    "t": "Check what the Project has remembered about past contacts, then edit or delete the outdated entry about the former manager.",
    "ko": "프로젝트가 예전 담당자에 대해 기억한 내용을 확인하고, 예전 매니저에 관한 낡은 항목을 고치거나 지우기",
    "ok": true
   }
  ],
  "explain": {
   "good": "이름이 지침과 파일 어디에도 없고, 새 담당자를 지침에 적어도 예전 이름이 계속 나옴. 남은 위치는 프로젝트 메모리이므로 해당 항목을 찾아 고치거나 지움. 낡은 것이 한 프로젝트뿐이면 항목만 수정함.",
   "wrongs": [
    "<b>A:</b> 메모리를 보는 것은 맞지만 다음 단계가 <b>계정 메모리 전체 재설정</b>임. 다른 고객사 프로젝트의 메모리까지 영구 삭제되고 되돌릴 수 없음.",
    "<b>B:</b> 확인하는 위치가 <b>파일</b>임. 그 이름은 파일에 없으므로 새 목록을 올려도 메모리에 남은 항목은 그대로임.",
    "<b>C:</b> 시크릿 채팅은 프로젝트 밖의 대화 하나를 기록과 메모리에서 빼는 기능임. 이미 쌓인 메모리를 정리하는 수단이 아님."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "예전 이름이 지침과 파일에 없는데도 계속 나온다면 남은 위치가 어디인지, 그 위치를 고치는 범위가 어디까지여야 하는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "5.4",
  "multi": 2,
  "q": "A grants team lead at a university owns a proposal Project that she shares with eight staff members. Staff complain that the budget section it drafts is hard to follow, and several now add their own workaround prompts to fix it. The lead has drafted a new budget-section instruction but has not tested it on real proposals yet. Which TWO steps are MOST appropriate when rolling out the change? (Select TWO.)",
  "ko": "한 대학의 연구지원팀 리드가 직원 8명과 공유하는 제안서 프로젝트를 관리함. 직원들은 프로젝트가 쓰는 예산 부분이 이해하기 어렵다고 하고, 몇몇은 이를 고치려고 각자 보정 프롬프트를 덧붙임. 리드는 새 예산 부분 지침을 써 두었지만 아직 실제 제안서에 시험해 보지 않음. 변경을 적용할 때 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Try the new instruction on a few real proposals alongside the current one, before making it the default for everyone.",
    "ko": "모두의 기본값으로 정하기 전에 실제 제안서 몇 건에서 새 지침과 지금 지침을 함께 시험하기",
    "ok": true
   },
   {
    "t": "Tell the staff what changed and why, so they stop adding workaround prompts that could conflict with the new rule.",
    "ko": "무엇을 왜 바꿨는지 직원들에게 알려 새 규칙과 충돌할 수 있는 보정 프롬프트를 그만 쓰게 하기",
    "ok": true
   },
   {
    "t": "Try the new instruction on a few real proposals alongside the current one, and ask staff to keep their workaround prompts during the test.",
    "ko": "실제 제안서 몇 건에서 새 지침과 지금 지침을 함께 시험하고, 시험 기간에도 직원들이 각자 보정 프롬프트를 계속 쓰게 하기"
   },
   {
    "t": "Make the new instruction the default for everyone right away, then tell the staff what changed and why so they stop adding workaround prompts.",
    "ko": "새 지침을 바로 모두의 기본값으로 정한 뒤, 무엇을 왜 바꿨는지 직원들에게 알려 보정 프롬프트를 그만 쓰게 하기"
   },
   {
    "t": "Switch the Project to the most capable model at the same time, so that the new instruction is followed more closely.",
    "ko": "새 지침이 더 잘 지켜지도록 같은 시점에 프로젝트를 가장 성능 높은 모델로 바꾸기"
   }
  ],
  "explain": {
   "good": "공유 프로젝트의 설정을 바꾸면 모든 사용자의 결과가 바뀜. 새 규칙은 몇 번의 실제 작업에서 기존 방식과 비교한 뒤 기본값으로 정하고, 무엇을 왜 바꿨는지 알려야 각자 쓰던 보정 프롬프트와 충돌하지 않음.",
   "wrongs": [
    "<b>C:</b> 비교 시험은 맞지만 시험 중에 <b>보정 프롬프트를 계속 쓰게</b> 함. 보정 프롬프트가 섞이면 새 지침의 효과를 따로 볼 수 없음.",
    "<b>D:</b> 알리는 것은 맞지만 <b>비교 없이 바로 기본값</b>으로 정함. 새 지침이 잘못됐다면 그 손실이 직원 모두에게 쌓임.",
    "<b>E:</b> 지침과 모델을 동시에 바꾸면 무엇이 효과를 냈는지 알 수 없음. 한 번에 조정 지점 하나만 바꿔 비교함."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "공유 프로젝트의 변경을 언제 기본값으로 정하는지, 직원들의 보정 프롬프트를 시험 중에 어떻게 다루는지 볼 것."
 }
]));
