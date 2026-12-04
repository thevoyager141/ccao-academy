/* D3 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "ts": "3.1",
  "lvl": "기초",
  "q": "Hassan, a sales enablement manager, needs a one-page comparison of the company's three service plans, built from internal plan sheets he will attach. Sales reps will open the page, adjust the wording for their own clients, and reuse it in future deals. He also wants to keep refining the page with Claude over the next few days as plan details are finalized. Which way of receiving Claude's output BEST fits this need?",
  "ko": "영업 지원 매니저 Hassan은 첨부할 내부 요금제 자료로 회사 서비스 요금제 세 가지를 비교하는 한 쪽짜리 자료를 만들어야 함. 영업 담당자들은 이 자료를 열어 고객에 맞게 문구를 고치고 다음 계약에도 다시 씀. Hassan은 요금제 세부 내용이 확정되는 며칠 동안 Claude와 함께 이 자료를 계속 다듬고 싶어 함. Claude의 결과를 받는 방식으로 가장 알맞은 것은 무엇인가?",
  "opts": [
   {
    "t": "Ask for the comparison as an inline chat answer, so reps can copy it into their own files, edit it, and reuse it.",
    "ko": "비교 자료를 대화 속 답변으로 요청해 영업 담당자들이 각자 파일에 복사해 고치고 다시 쓰게 하기"
   },
   {
    "t": "Ask for the comparison to be saved to memory, so reps can bring it back in their own chats, edit it, and reuse it.",
    "ko": "비교 자료를 메모리에 저장하게 해서 영업 담당자들이 각자 채팅에서 불러와 고치고 다시 쓰게 하기"
   },
   {
    "t": "Ask for the comparison through Research, so the plan details are checked against outside sources before reuse.",
    "ko": "연구 기능으로 비교 자료를 요청해 다시 쓰기 전에 요금제 내용을 외부 출처와 대조하게 하기"
   },
   {
    "t": "Ask for the comparison as an artifact, so it opens beside the chat and can be edited, refined, and reused.",
    "ko": "비교 자료를 아티팩트로 요청해 대화 옆에 따로 열어 두고 고치고 다듬고 다시 쓸 수 있게 하기",
    "ok": true
   }
  ],
  "hint": "결과물을 누가 열어 보고 얼마나 오래 고쳐 쓰는지 볼 것.",
  "explain": {
   "good": "영업 담당자들이 열어서 고치고 다시 쓸 결과물이고, Hassan도 며칠 동안 계속 다듬을 예정임. 대화 답변과 분리되어 열어 둔 채 수정을 요청할 수 있는 아티팩트가 맞음.",
   "wrongs": [
    "<b>A:</b> <b>대화 속 답변</b>은 다른 답변 사이에 섞여서 계속 다듬기 어렵고, 사람마다 복사본이 따로 생김.",
    "<b>B:</b> <b>메모리</b>는 업무 관련 사실과 선호를 다음 대화로 이어 주는 기능임. 문서를 보관했다가 다른 사람의 채팅에서 불러오는 용도로 쓸 수 없음.",
    "<b>C:</b> 요금제 정보는 첨부한 <b>내부 자료</b>에 있음. 외부 출처를 조사할 일이 아니고, 결과물을 받는 형태 문제도 해결하지 못함."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "ts": "3.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Ines, a public relations consultant, must prepare by Friday a client briefing on how a data-privacy rule announced last month is being interpreted. She wants to cover industry association statements, law firm commentary, and news coverage, with a source for each point. The client's communications team will edit the briefing directly before sharing it internally, and Ines will verify key quotes before sending it. Which TWO choices BEST fit this task? (Select TWO.)",
  "ko": "홍보 컨설턴트 Ines는 지난달 발표된 개인정보 규정이 어떻게 해석되고 있는지 금요일까지 고객사 브리핑으로 정리해야 함. 업계 협회 성명, 로펌 논평, 뉴스 보도를 다루고 항목마다 출처를 달고 싶어 함. 고객사 커뮤니케이션팀은 브리핑을 직접 고친 뒤 내부에 공유할 예정이고, Ines는 보내기 전에 주요 인용을 확인할 예정임. 이 일에 가장 잘 맞는 선택 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Use Research to gather and compare association statements, law firm commentary, and news coverage, with a source for each point.",
    "ko": "연구 기능으로 업계 협회 성명, 로펌 논평, 뉴스 보도를 모아 비교하고 항목마다 출처를 붙이게 하기",
    "ok": true
   },
   {
    "t": "Use web search once to find one recent article on the rule, and build the briefing from that single source.",
    "ko": "웹 검색을 한 번 써서 규정에 관한 최근 기사 하나를 찾고 그 출처 하나로 브리핑을 만들기"
   },
   {
    "t": "Deliver the briefing as an artifact that the client's team can open, edit, and revise before sharing it internally.",
    "ko": "고객사 팀이 열어서 고치고 다듬은 뒤 내부에 공유할 수 있도록 브리핑을 아티팩트로 전달하기",
    "ok": true
   },
   {
    "t": "Deliver the briefing as an inline chat answer that the client's team can copy, edit, and revise before sharing it internally.",
    "ko": "고객사 팀이 복사해서 고치고 다듬은 뒤 내부에 공유할 수 있도록 브리핑을 대화 속 답변으로 전달하기"
   },
   {
    "t": "Use Claude's existing knowledge to cover association statements, law firm commentary, and news coverage, with a source for each point.",
    "ko": "Claude가 이미 아는 내용으로 업계 협회 성명, 로펌 논평, 뉴스 보도를 다루고 항목마다 출처를 붙이게 하기"
   }
  ],
  "hint": "필요한 정보가 언제 나온 것인지와 결과물을 누가 고치는지 각각 볼 것.",
  "explain": {
   "good": "지난달 발표된 규정에 대한 해석은 학습 기준 시점 이후의 정보이고 여러 종류의 출처를 비교해야 하므로 연구 기능이 맞음. 고객사 팀이 직접 고칠 결과물이므로 아티팩트로 전달함.",
   "wrongs": [
    "<b>B:</b> <b>출처 하나</b>로 결론을 내림. 여러 종류의 출처를 비교해야 하는 조사를 웹 검색 한 번으로 마칠 수 없음.",
    "<b>D:</b> 전달 형식이 <b>대화 속 답변</b>임. 고객사 팀이 직접 고칠 결과물은 대화와 분리된 아티팩트가 맞음.",
    "<b>E:</b> <b>Claude가 이미 아는 내용</b>에는 지난달 발표된 규정에 대한 해석이 없음. 출처를 붙여도 최신 정보가 되지 않음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "ts": "3.2",
  "lvl": "기초",
  "q": "Mei, an HR team lead, wants to set one default model for her team's everyday work: drafting job postings, summarizing meeting notes, and reviewing internal policy documents. The team has no high-volume batch work, and speed matters for these daily tasks. Genuinely complex cases, such as an ambiguous employee-relations dispute, come up only a few times a quarter. Which approach is MOST appropriate?",
  "ko": "HR 팀장 Mei는 팀의 일상 업무에 쓸 기본 모델 하나를 정하려 함. 일상 업무는 채용 공고 초안, 회의록 요약, 내부 정책 문서 검토임. 팀에는 대량 일괄 작업이 없고, 이런 일상 업무에서는 속도도 중요함. 판단이 모호한 노사 분쟁 같은 정말 복잡한 사례는 한 분기에 몇 번만 생김. 가장 적절한 방법은 무엇인가?",
  "opts": [
   {
    "t": "Set Opus as the default for everyday drafting and summaries, so the occasional complex case is never handled poorly.",
    "ko": "가끔 생기는 복잡한 사례를 놓치지 않도록 일상 초안과 요약까지 Opus를 기본으로 쓰기"
   },
   {
    "t": "Set Sonnet as the default for everyday drafting and summaries, and move to Opus for the occasional complex case.",
    "ko": "일상 초안과 요약은 Sonnet을 기본으로 쓰고, 가끔 생기는 복잡한 사례에만 Opus로 바꾸기",
    "ok": true
   },
   {
    "t": "Set Haiku as the default for everyday drafting and summaries, and move to Sonnet for the occasional complex case.",
    "ko": "일상 초안과 요약은 Haiku를 기본으로 쓰고, 가끔 생기는 복잡한 사례에는 Sonnet으로 바꾸기"
   },
   {
    "t": "Set Sonnet as the default for everything, including the occasional complex case, to keep one model across the team.",
    "ko": "팀 전체가 한 모델을 쓰도록 가끔 생기는 복잡한 사례까지 모든 일에 Sonnet을 기본으로 쓰기"
   }
  ],
  "hint": "대부분의 일과 가끔 생기는 일을 나눠 각각 어떤 등급이 맞는지 볼 것.",
  "explain": {
   "good": "팀 업무 대부분은 속도도 중요한 건별 초안, 요약, 문서 검토라 Sonnet의 조건에 맞음. 미묘한 판단이 필요한 복잡한 사례만 Opus로 올리면 품질과 사용량을 함께 맞출 수 있음.",
   "wrongs": [
    "<b>A:</b> <b>일상 업무까지</b> 최상위 등급을 씀. 일상 작업이 느려지고 사용 한도만 더 씀.",
    "<b>C:</b> 일상 기본값을 <b>Haiku</b>로 낮추고 복잡한 사례도 Sonnet까지만 올림. 정책 문서 검토와 모호한 분쟁 판단에는 각각 더 높은 등급이 맞음.",
    "<b>D:</b> 기본값은 맞음. 그런데 <b>복잡한 사례까지</b> Sonnet에 묶어 두면 미묘한 판단이 필요한 건에서 품질이 모자람."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "ts": "3.2",
  "lvl": "실전",
  "q": "Ahmed, a program director at a foundation, used Opus to turn an exported budget spreadsheet into a quarterly cost summary with growth percentages for a board presentation. The summary reads well and is neatly organized. His manager says, \"We used a top model, so we can skip checking the numbers this time.\" The deck goes to the board on Thursday. What is the MOST appropriate next step?",
  "ko": "재단의 프로그램 디렉터 Ahmed는 Opus로 내보낸 예산 스프레드시트를 정리해 이사회 발표용 분기 비용 요약과 증가율을 만들었음. 요약은 읽기 좋고 깔끔하게 정리되어 있음. 상사는 \"최상위 모델을 썼으니 이번에는 숫자 확인을 건너뛰어도 되겠다\"고 말함. 발표 자료는 목요일에 이사회로 감. 다음에 할 일로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Regenerate the growth figures from the spreadsheet with Opus a second time, and accept them if both versions match before the board.",
    "ko": "스프레드시트로 Opus에게 증가율을 한 번 더 만들게 하고, 이사회 전에 두 버전이 같으면 그대로 받아들이기"
   },
   {
    "t": "Ask Opus to review its own growth figures against the spreadsheet, and mark the deck as verified before it goes to the board.",
    "ko": "Opus에게 자기가 만든 증가율을 스프레드시트와 대조하게 하고, 이사회에 가기 전에 발표 자료에 '검증 완료'를 표시하기"
   },
   {
    "t": "Recalculate the growth figures from the spreadsheet with code execution, and compare them with the deck before it goes to the board.",
    "ko": "스프레드시트로 증가율을 코드 실행으로 다시 계산하고, 이사회에 가기 전에 발표 자료의 수치와 대조하기",
    "ok": true
   },
   {
    "t": "Send the deck to the board as planned, since a top-tier model produced the growth figures from the spreadsheet.",
    "ko": "상위 등급 모델이 스프레드시트로 증가율을 만들었으므로 예정대로 발표 자료를 이사회에 보내기"
   }
  ],
  "hint": "수치를 다시 확인하는 방법이 실제 계산인지, 같은 모델의 판단에 다시 기대는 것인지 볼 것.",
  "explain": {
   "good": "모델 등급은 오류 가능성을 줄일 뿐 없애지 못하고, 상위 등급도 틀린 수치를 매끄럽게 씀. 이사회 자료의 재무 수치는 위험도가 높으므로 코드 실행으로 원자료에서 다시 계산해 보내기 전에 대조해야 함.",
   "wrongs": [
    "<b>A:</b> 같은 방식으로 <b>한 번 더 생성</b>해 맞춰 보는 것은 실제 계산이 아님. 두 버전이 똑같이 틀릴 수도 있음.",
    "<b>B:</b> 확인하는 주체가 <b>Claude 자신</b>이라 독립된 확인이 아님. '검증 완료' 표시는 근거 없이 신뢰만 더함.",
    "<b>D:</b> <b>모델 등급</b>을 근거로 검증을 건너뜀. 상위 등급도 틀린 내용을 확신 있게 씀."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증"
 },
 {
  "ts": "3.2",
  "lvl": "기초",
  "q": "Lucía runs operations at a marketing agency on usage-based billing. Three recurring jobs all run on Opus: labeling social media mentions as positive, neutral, or negative; drafting weekly client reports; and writing an annual brand strategy proposal. Monthly spending went over budget, so she first turned off unused connectors and web search across the account. Spending dropped only slightly. Which change is MOST appropriate next?",
  "ko": "Lucía는 사용량만큼 요금을 내는 마케팅 에이전시의 운영을 맡고 있음. 반복 작업 세 가지를 모두 Opus로 처리함. 소셜 미디어 언급에 긍정, 중립, 부정 라벨 붙이기, 고객 주간 보고서 초안 쓰기, 연간 브랜드 전략 제안서 쓰기임. 월 지출이 예산을 넘어서 먼저 계정 전체에서 쓰지 않는 커넥터와 웹 검색을 껐는데 지출은 조금만 줄었음. 다음에 할 변경으로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Move the mention labeling to Haiku, and keep the annual brand strategy proposal on Opus.",
    "ko": "소셜 언급 라벨 작업은 Haiku로 옮기고, 연간 브랜드 전략 제안서는 Opus에 그대로 두기",
    "ok": true
   },
   {
    "t": "Move the mention labeling, weekly reports, and annual brand strategy proposal all to Haiku.",
    "ko": "소셜 언급 라벨 작업, 주간 보고서, 연간 브랜드 전략 제안서를 모두 Haiku로 옮기기"
   },
   {
    "t": "Move the annual brand strategy proposal to Haiku, and keep the mention labeling on Opus.",
    "ko": "연간 브랜드 전략 제안서는 Haiku로 옮기고, 소셜 언급 라벨 작업은 Opus에 그대로 두기"
   },
   {
    "t": "Keep all three jobs on Opus, and cut the weekly client reports to every other week.",
    "ko": "세 작업 모두 Opus에 그대로 두고, 고객 주간 보고서를 격주로 줄이기"
   }
  ],
  "hint": "이미 해 본 조치를 빼고, 세 작업 중 어떤 일이 상위 등급을 필요로 하는지 볼 것.",
  "explain": {
   "good": "필요 없는 도구를 끄는 조치는 이미 했고 효과가 작았음. 남은 원인은 세 가지 라벨로 대량 분류하는 정형 작업까지 Opus로 처리하는 등급 배정임. 라벨 작업은 Haiku로 옮기고 미묘한 판단이 필요한 전략 제안서는 Opus를 유지해 품질은 지키고 낭비만 줄임.",
   "wrongs": [
    "<b>B:</b> <b>전략 제안서까지</b> 가장 빠른 등급으로 내림. 판단 단계의 품질이 떨어져 다시 작업하게 됨.",
    "<b>C:</b> 등급 배정이 <b>거꾸로</b>임. 정형 작업에는 계속 비용을 쓰고, 판단이 필요한 제안서의 품질은 떨어짐.",
    "<b>D:</b> 등급 배정은 그대로 두고 <b>고객에게 주는 결과물</b>을 줄임. 낭비의 원인은 남고 서비스만 줄어듦."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "ts": "3.2",
  "lvl": "실전",
  "q": "Ji-ho, a communications lead, must give the CEO, within two hours, a summary of 15 leadership meeting transcripts that highlights decisions and disagreements. The first summary, made with Haiku, listed the decisions correctly but missed disagreements that were only implied. Ji-ho's request already asked explicitly for implied disagreements and named the CEO as the audience. What is the BEST next step?",
  "ko": "커뮤니케이션 리드 Ji-ho는 2시간 안에 경영진 회의록 15건을 요약해 CEO에게 줘야 하고, 요약에는 결정 사항과 이견이 드러나야 함. Haiku로 만든 첫 요약은 결정 사항은 정확히 뽑았는데 간접적으로만 드러난 이견은 놓쳤음. Ji-ho의 요청에는 간접적인 이견을 찾으라는 말과 독자가 CEO라는 점이 이미 들어 있었음. 다음에 할 일로 가장 좋은 것은 무엇인가?",
  "opts": [
   {
    "t": "Rerun the same request on Haiku three more times, since implied disagreements may surface in some versions, and merge them all.",
    "ko": "간접적인 이견이 일부 버전에서는 나올 수 있으므로 같은 요청을 Haiku로 세 번 더 실행하고 나온 이견을 모두 합치기"
   },
   {
    "t": "Rerun the same request on Haiku with a stronger line added, since implied disagreements need the instruction 'be very thorough.'",
    "ko": "간접적인 이견에는 '아주 철저히 찾아 줘'라는 지시가 필요하므로 그 문장을 강조해 덧붙이고 같은 요청을 Haiku로 다시 실행하기"
   },
   {
    "t": "Rerun the same request on Haiku across several chats, since two hours allows splitting the transcripts into quicker batches.",
    "ko": "2시간이면 회의록을 나눠 빠르게 처리할 수 있으므로 여러 채팅에서 같은 요청을 Haiku로 다시 실행하기"
   },
   {
    "t": "Rerun the same request on Opus, since implied disagreements need interpretation and two hours allows slower replies.",
    "ko": "간접적인 이견은 해석이 필요하고 2시간이면 느린 응답을 감수할 수 있으므로 같은 요청을 Opus로 다시 실행하기",
    "ok": true
   }
  ],
  "hint": "요청이 충분했는지, 어떤 종류의 내용만 빠졌는지, 남은 시간이 얼마인지 볼 것.",
  "explain": {
   "good": "요청은 이미 충분하고 결정 사항은 정확히 뽑았음. 놓친 것은 간접적으로 드러난 이견을 해석하는 깊이이므로 속도 위주 등급을 고른 데서 온 증상임. 2시간이면 느린 응답을 감수할 수 있어 Opus로 다시 실행함.",
   "wrongs": [
    "<b>A:</b> 같은 Haiku로 <b>여러 번 실행</b>해도 해석의 깊이는 그대로임. 합치는 과정에서 근거 없는 이견까지 섞일 수 있음.",
    "<b>B:</b> 요청에 이미 있는 내용을 <b>더 세게</b> 반복함. 명세는 이미 충분해서 지시를 강조해도 깊이가 생기지 않음.",
    "<b>C:</b> <b>속도</b>를 더 높이는 조치임. 회의록을 나누면 여러 회의에 걸친 이견을 보기가 더 어려워짐."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정"
 },
 {
  "ts": "3.3",
  "lvl": "기초",
  "q": "Professor Lindqvist, a university department head, wants to brainstorm, in a standalone chat outside any Project, how to word a sensitive announcement about restructuring two teams. University policy allows this content to be used in Claude. The professor does not want this conversation saved to chat history or used to shape future suggestions. All other chats should keep using memory as usual. Which option BEST fits?",
  "ko": "대학 학과장 Lindqvist 교수는 프로젝트 밖의 별도 채팅에서 두 팀 개편에 관한 민감한 공지 문구를 브레인스토밍하려 함. 대학 정책상 이 내용을 Claude에 쓰는 것은 허용됨. 교수는 이 대화가 대화 기록에 저장되거나 이후 제안에 쓰이길 원하지 않음. 다른 채팅은 지금처럼 메모리를 계속 써야 함. 가장 잘 맞는 방법은 무엇인가?",
  "opts": [
   {
    "t": "Start the brainstorm in a new chat and turn off memory for that chat before the first message, so it is not remembered.",
    "ko": "새 채팅에서 첫 메시지를 보내기 전에 그 채팅의 메모리를 꺼서 기억되지 않게 한 뒤 브레인스토밍 시작하기"
   },
   {
    "t": "Start the brainstorm in a new Project created just for it, so it stays apart from other chats and is not used for their memory.",
    "ko": "이 공지만을 위한 새 프로젝트를 만들어 다른 채팅과 분리하고 그 채팅들의 메모리에 쓰이지 않게 한 뒤 브레인스토밍 시작하기"
   },
   {
    "t": "Start the brainstorm in an incognito chat, so it stays out of chat history and is not used for memory.",
    "ko": "시크릿 채팅에서 브레인스토밍을 시작해 대화 기록에 남지 않고 메모리에도 쓰이지 않게 하기",
    "ok": true
   },
   {
    "t": "Start the brainstorm in a regular chat, then turn off memory for the whole account so the chat is not used for memory.",
    "ko": "일반 채팅에서 브레인스토밍을 한 뒤 이 대화가 메모리에 쓰이지 않도록 계정 전체의 메모리를 끄기"
   }
  ],
  "hint": "막아야 하는 것이 대화 기록인지, 메모리인지, 둘 다인지 확인할 것.",
  "explain": {
   "good": "정책상 사용은 허용되고, 이 대화 하나만 대화 기록과 메모리에 남기지 않으면 되는 상황임. 프로젝트 밖의 새 대화라 시크릿 채팅을 쓸 수 있고, 시크릿 채팅은 대화 기록과 메모리에 모두 남지 않음. 조직의 데이터 보관 정책은 그대로 적용됨.",
   "wrongs": [
    "<b>A:</b> 대화별 메모리 끄기는 메모리만 막음. 이 대화는 <b>대화 기록에는 그대로 남음</b>.",
    "<b>B:</b> 프로젝트는 업무를 나눌 뿐 이 대화가 <b>대화 기록에 남는 것</b>은 막지 못함.",
    "<b>D:</b> <b>계정 전체</b>의 메모리를 꺼서 다른 채팅도 메모리를 쓰지 못함. 이 대화도 대화 기록에 그대로 남음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선"
 },
 {
  "ts": "3.3",
  "lvl": "실전",
  "multi": 2,
  "q": "Tariq, a market research analyst, is starting a three-day competitive analysis in his team's research Project, and the work needs Opus throughout. On a similar project last month, he worked in one very long conversation, hit his usage limit halfway through, and lost time working out where he had stopped. Late in that conversation, Claude also stopped following some of his early formatting rules. Which TWO practices BEST prevent these problems this time? (Select TWO.)",
  "ko": "시장 조사 분석가 Tariq는 팀의 조사 프로젝트에서 사흘짜리 경쟁 분석을 시작하려 하고, 이 일에는 처음부터 끝까지 Opus가 필요함. 지난달 비슷한 일을 할 때는 아주 긴 대화 하나로 작업하다가 중간에 사용 한도에 걸렸고, 어디까지 했는지 파악하느라 시간을 잃었음. 그 대화 후반에는 Claude가 초반에 정한 형식 규칙 일부를 지키지 않았음. 이번에 이런 문제를 가장 잘 막는 방법 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Divide the analysis into stages, and keep each stage's interim findings in one conversation so no earlier context is lost.",
    "ko": "분석을 구간으로 나누고, 이전 맥락을 잃지 않도록 구간마다의 중간 결과를 한 대화 안에 계속 두기"
   },
   {
    "t": "Begin each new stage in a fresh conversation that opens with the full text of every earlier conversation.",
    "ko": "새 구간마다 이전 대화 전체를 붙여넣은 새 대화로 시작하기"
   },
   {
    "t": "Switch the entire analysis to Haiku, so the usage limit is not reached before the three days are over.",
    "ko": "사흘이 끝나기 전에 사용 한도에 걸리지 않도록 분석 전체를 Haiku로 바꾸기"
   },
   {
    "t": "Divide the analysis into stages, and save each stage's interim findings to the Project's knowledge base.",
    "ko": "분석을 구간으로 나누고 구간마다 중간 결과를 프로젝트 지식 기반에 저장하기",
    "ok": true
   },
   {
    "t": "Begin each new stage in a fresh conversation that opens with a summary of decisions and open questions.",
    "ko": "새 구간마다 결정 사항과 남은 질문의 요약으로 시작하는 새 대화를 열기",
    "ok": true
   }
  ],
  "hint": "한도에 걸리는 문제와 긴 대화에서 규칙이 약해지는 문제를 각각 무엇이 막는지 볼 것.",
  "explain": {
   "good": "상위 등급으로 오래 할 일은 시작 전에 구간을 나누고 중간 결과를 지식 기반에 저장하면 한도에 걸려도 이어 갈 수 있음. 새 구간을 요약으로 시작하면 긴 대화에서 초반 규칙이 약해지는 문제도 피할 수 있음.",
   "wrongs": [
    "<b>A:</b> 구간을 나누고도 <b>한 대화</b>를 계속 씀. 대화가 길어질수록 사용량이 커지고 초반 규칙이 약해짐.",
    "<b>B:</b> 새 대화를 열면서 <b>이전 대화 전체</b>를 붙여넣음. 새 대화도 처음부터 분량이 차서 같은 문제가 되풀이됨.",
    "<b>C:</b> 한도를 아끼려고 <b>판단이 필요한 분석</b>을 가장 빠른 등급으로 내림. 분석 품질이 떨어짐."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화"
 },
 {
  "ts": "3.2",
  "lvl": "기초",
  "q": "Fatima, a policy analyst, uses her team's default model for weekly briefing memos, and the results are usually good. This week's memo compares three overlapping regulations, and Claude's draft misses subtle interactions between the rules. Her request already lists the regulations, the audience, and the questions to answer. The deadline is two days away, and the other memos this week are routine. Which adjustment is MOST appropriate to try first?",
  "ko": "정책 분석가 Fatima는 주간 브리핑 메모에 팀 기본 모델을 쓰고, 평소 결과는 대체로 좋음. 이번 주 메모는 서로 겹치는 규정 세 개를 비교하는데, Claude의 초안이 규정 사이의 미묘한 상호작용을 놓침. 요청에는 규정 목록, 독자, 답해야 할 질문이 이미 들어 있음. 마감은 이틀 뒤이고 이번 주 다른 메모는 일상적인 내용임. 먼저 해 볼 조정으로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Raise the effort level for every weekly memo from now on, keeping the team's default model for the routine ones too.",
    "ko": "팀 기본 모델은 그대로 두고 일상 메모를 포함해 앞으로 모든 주간 메모의 노력 수준을 올리기"
   },
   {
    "t": "Raise the effort level for this memo only, keeping the team's default model for the comparison.",
    "ko": "팀 기본 모델은 그대로 두고 이번 메모에만 노력 수준을 올리기",
    "ok": true
   },
   {
    "t": "Lower the effort level for this memo only, so she can run more attempts before the deadline.",
    "ko": "마감 전에 더 여러 번 시도할 수 있도록 이번 메모에만 노력 수준을 낮추기"
   },
   {
    "t": "Switch from the team's default model to Opus for this memo and for every weekly memo from now on.",
    "ko": "이번 메모와 앞으로의 모든 주간 메모를 팀 기본 모델 대신 Opus로 처리하기"
   }
  ],
  "hint": "모델이 평소에는 잘 맞는지, 깊이가 필요한 일이 이번 한 건인지 볼 것.",
  "explain": {
   "good": "요청은 충분하고 평소 결과도 좋으므로 모델 선택 자체는 맞음. 이번 메모만 깊은 분석이 필요하므로 모델을 바꾸기 전에 먼저 조절할 수 있는 노력 수준을 이 작업에서만 올리는 것이 가장 좁고 맞는 조정임. 마감까지 이틀이라 느린 응답도 감당할 수 있음.",
   "wrongs": [
    "<b>A:</b> 올리는 <b>범위</b>가 앞으로의 모든 메모임. 일상 메모까지 느려지고 사용 한도를 더 씀.",
    "<b>C:</b> 노력 수준을 <b>낮추는</b> 방향임. 깊이가 모자란 문제에 응답만 더 얕아짐.",
    "<b>D:</b> 모델 변경을 <b>먼저</b> 하고 범위도 모든 메모로 넓힘. 모델을 바꾸기 전에 노력 수준부터 조절해 볼 수 있음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택"
 },
 {
  "ts": "3.2",
  "lvl": "실전",
  "q": "Ben, a marketing coordinator, got a strong result on a complex campaign analysis after setting the effort level to its maximum, and he left it there for all of his chats. Now he reaches his usage limit by midweek, and simple tasks such as rewording social media posts take a long time to come back. His model choice suits his work, and he has no other settings problems. What is the BEST change?",
  "ko": "마케팅 코디네이터 Ben은 노력 수준을 최대로 올려 복잡한 캠페인 분석에서 좋은 결과를 얻은 뒤 모든 채팅에 그 설정을 그대로 두었음. 이제는 주 중간이면 사용 한도에 걸리고, 소셜 미디어 게시물 문구 수정 같은 간단한 일도 답이 오래 걸림. 모델 선택은 업무에 맞고 다른 설정 문제는 없음. 가장 좋은 변경은 무엇인가?",
  "opts": [
   {
    "t": "Use a low or medium effort level for routine rewording, and raise it only for complex campaign analysis.",
    "ko": "문구 수정 같은 일상 작업은 노력 수준을 낮음이나 중간으로 두고, 복잡한 캠페인 분석에서만 올리기",
    "ok": true
   },
   {
    "t": "Use a low or medium effort level for every task, including the complex campaign analysis that went well.",
    "ko": "결과가 좋았던 복잡한 캠페인 분석까지 포함해 모든 작업의 노력 수준을 낮음이나 중간으로 두기"
   },
   {
    "t": "Keep the maximum effort level for routine rewording and complex campaign analysis, and spread requests across more chats.",
    "ko": "일상 문구 수정과 복잡한 캠페인 분석 모두 최대 노력 수준을 유지하고, 요청을 더 많은 채팅으로 나눠 보내기"
   },
   {
    "t": "Keep the maximum effort level for routine rewording and complex campaign analysis, and turn off web search to save usage.",
    "ko": "일상 문구 수정과 복잡한 캠페인 분석 모두 최대 노력 수준을 유지하고, 사용량을 아끼기 위해 웹 검색 끄기"
   }
  ],
  "hint": "느려진 작업과 결과가 좋았던 작업에 각각 어떤 설정이 필요한지 나눠 볼 것.",
  "explain": {
   "good": "노력 수준이 높을수록 응답이 철저해지는 대신 오래 걸리고 사용 한도에 빨리 도달함. 원인은 모든 작업에 최대 수준을 쓴 데 있으므로 작업의 난도에 맞춰 수준을 나눠 씀.",
   "wrongs": [
    "<b>B:</b> <b>복잡한 분석까지</b> 낮춤. 깊은 추론이 필요한 작업의 품질을 잃음.",
    "<b>C:</b> 최대 노력 수준을 그대로 둠. 채팅을 나눠도 <b>요청마다 드는 사고의 양</b>은 줄지 않음.",
    "<b>D:</b> 필요 없는 도구를 끄면 도움이 될 수는 있음. 그런데 <b>최대 노력 수준</b>이라는 원인이 그대로 남아 느린 응답과 한도 소진이 계속됨."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정"
 }
]));
