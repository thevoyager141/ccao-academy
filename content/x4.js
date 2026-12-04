/* D4 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "ts": "4.1",
  "lvl": "기초",
  "q": "Fatima, a customer support lead at a home appliance retailer, has been asked to identify where Claude could help her eight-person team. The team answers email inquiries, writes weekly issue summaries, updates a help-center FAQ, and approves refund exceptions. Her manager wants a short proposal by the end of the month that explains why each chosen task suits Claude. What should Fatima do FIRST?",
  "ko": "가전 유통사의 고객지원 리드 파티마가 8명 팀에서 Claude가 도울 수 있는 곳을 찾으라는 요청을 받았음. 팀은 이메일 문의 응대, 주간 이슈 요약 작성, 고객센터 자주 묻는 질문 갱신, 환불 예외 승인을 함. 매니저는 고른 업무가 왜 Claude에 맞는지 설명하는 짧은 제안서를 월말까지 원함. 파티마가 가장 먼저 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "List each of her team's recurring tasks with its inputs, output format, frequency and cost of an error, then compare them.",
    "ko": "팀의 반복 업무마다 입력, 결과물 형식, 빈도, 틀렸을 때의 비용을 적은 뒤 서로 비교하기",
    "ok": true
   },
   {
    "t": "List the use cases Claude suggests for a typical support team with their inputs, frequency and cost of an error, then compare them.",
    "ko": "Claude가 일반적인 고객지원팀에 제안하는 사용 사례를 입력, 빈도, 틀렸을 때의 비용과 함께 적은 뒤 비교하기"
   },
   {
    "t": "Connect every available connector so that Claude can scan all of the team's tools and pick suitable use cases on its own.",
    "ko": "쓸 수 있는 커넥터를 모두 연결해 Claude가 팀의 도구를 전부 훑어보고 알맞은 사용 사례를 스스로 고르게 하기"
   },
   {
    "t": "List each of her team's recurring tasks with its inputs, output format and frequency, then hand the highest-volume one fully to Claude.",
    "ko": "팀의 반복 업무마다 입력, 결과물 형식, 빈도를 적은 뒤 처리량이 가장 많은 업무를 Claude에게 통째로 맡기기"
   }
  ],
  "explain": {
   "good": "사용 사례는 반복성, 입력 형태, 결과물 형식, 틀렸을 때의 비용 같은 조건으로 골라야 함. 팀의 실제 업무를 이 조건으로 비교하면 매니저에게 왜 그 업무를 골랐는지 설명할 수 있음.",
   "wrongs": [
    "<b>B:</b> 비교 대상이 <b>일반적인 팀의 사례</b>임. 이 팀이 실제로 하는 업무가 아니어서 제안의 근거가 되지 못함.",
    "<b>C:</b> 필요 이상으로 넓은 접근 권한을 주고 고르는 판단까지 Claude에게 넘김. 조건을 따져 비교하는 단계가 없음.",
    "<b>D:</b> 비교에서 <b>틀렸을 때의 비용</b>이 빠짐. 환불 예외 승인처럼 손해와 책임이 큰 업무까지 통째로 맡길 수 있음."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "비교 대상이 이 팀의 실제 업무인지, 틀렸을 때의 비용이 들어가는지 볼 것."
 },
 {
  "ts": "4.1",
  "lvl": "실전",
  "q": "Elena, a nonprofit program director, pasted a 25-page government grant call into Claude and asked for a summary. The summary reads well, and she planned to write the application from it. A colleague then reminds her that their last application was rejected for missing a required attachment that was mentioned only in the evaluation annex, not in the main text. What should Elena do next?",
  "ko": "비영리단체의 사업 책임자 엘레나가 25쪽짜리 정부 보조금 공모문을 Claude에 붙여넣고 요약을 요청했음. 요약은 읽기 좋았고, 엘레나는 그 요약을 보고 신청서를 쓸 계획이었음. 그런데 동료가 지난번 신청서는 본문이 아닌 평가 부록에만 언급된 필수 첨부 서류를 빠뜨려 탈락했다고 일러 줌. 엘레나가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Switch to the most capable model and ask for the summary again, since a stronger model will catch the details that were missed.",
    "ko": "더 강력한 모델이 놓친 내용을 잡아낼 것이므로 상위 모델로 바꿔 요약을 다시 요청하기"
   },
   {
    "t": "Ask Claude to cover every requirement, annexes included, in a longer narrative summary that says whether each one is mandatory.",
    "ko": "부록까지 포함해 모든 요구 사항을 더 긴 서술형 요약에 담고 각각 필수인지 적게 하기"
   },
   {
    "t": "Ask Claude to extract every requirement in the main text into a table with its source location and whether it is mandatory.",
    "ko": "본문에 있는 모든 요구 사항을 원문 위치와 필수 여부가 적힌 표로 Claude가 추출하게 하기"
   },
   {
    "t": "Ask Claude to extract every requirement, annexes included, into a table with its source location and whether it is mandatory.",
    "ko": "부록까지 포함해 모든 요구 사항을 원문 위치와 필수 여부가 적힌 표로 Claude가 추출하게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "서술형 요약에서는 빠진 요구 사항이 눈에 띄지 않고, 지난번 탈락 원인은 부록에만 있던 요구였음. 부록까지 포함해 원문 위치와 필수 여부가 적힌 표로 추출해야 항목마다 원문과 대조하며 빠짐을 확인할 수 있음.",
   "wrongs": [
    "<b>A:</b> 문제는 요청 형식이지 모델 역량이 아님. 요약을 다시 받아도 항목별로 대조할 수 없음.",
    "<b>B:</b> 범위는 넓혔지만 형식이 여전히 <b>서술형 요약</b>임. 문단 속에서는 빠진 항목을 대조하기 어려움.",
    "<b>C:</b> 추출 범위가 <b>본문만</b>임. 지난번 탈락 원인이었던 부록의 요구가 다시 빠짐."
   ]
  },
  "principle": "원칙 ① 요청의 구체화",
  "hint": "추출 범위에 부록이 들어가는지, 결과가 표인지 문단인지 볼 것."
 },
 {
  "ts": "4.1",
  "lvl": "기초",
  "q": "Lucas, an operations coordinator at a facilities management company, wants to find the bottlenecks in the monthly vendor payment process. He has a written description of the process and a six-month log showing when each invoice entered and left every step. His manager has asked him to back any proposed fix with measured times rather than impressions. Which approach BEST fits?",
  "ko": "시설 관리 회사의 운영 코디네이터 루카스가 월간 협력업체 대금 지급 절차의 병목을 찾으려 함. 절차를 적은 설명서와, 송장마다 각 단계에 들어가고 나온 시각이 적힌 6개월치 기록이 있음. 매니저는 개선안을 낼 때 느낌이 아닌 측정된 시간으로 뒷받침하라고 했음. 가장 잘 맞는 방식은 무엇인가?",
  "opts": [
   {
    "t": "Have Claude map the steps from the description, then estimate the time at each step from what is typical for similar companies.",
    "ko": "설명서로 Claude가 단계를 정리하게 한 뒤, 비슷한 회사에서 일반적인 수준으로 단계별 시간을 추정하기"
   },
   {
    "t": "Use Research to find a best-practice payment workflow from other companies and replace the current process with it.",
    "ko": "연구 기능으로 다른 회사의 모범 지급 절차를 찾아 지금 절차를 그것으로 바꾸기"
   },
   {
    "t": "Have Claude map the steps from the description, then compute the time spent at each step from the log with code execution.",
    "ko": "설명서로 Claude가 단계를 정리하게 한 뒤, 기록에서 단계별 소요 시간을 코드 실행으로 계산하기",
    "ok": true
   },
   {
    "t": "Have Claude map the steps from the description, then read through the log and describe which steps seem to take the longest.",
    "ko": "설명서로 Claude가 단계를 정리하게 한 뒤, 기록을 읽고 어느 단계가 가장 오래 걸리는 것 같은지 글로 설명하게 하기"
   }
  ],
  "explain": {
   "good": "단계 정리는 Claude가 잘하는 일이고, 단계별 시간은 기록이 있으므로 코드 실행으로 계산해야 측정값이 됨. 매니저가 측정된 시간으로 뒷받침하라고 했으므로 계산이 빠지면 안 됨.",
   "wrongs": [
    "<b>A:</b> 시간의 근거가 <b>다른 회사의 일반 수준</b>임. 이 회사의 기록을 두고 추측으로 병목을 정함.",
    "<b>B:</b> 지금 절차의 어디가 느린지 확인하지 않고 절차 전체를 바꿈. 측정 없는 개선임.",
    "<b>D:</b> 기록은 썼지만 결과가 <b>글로 된 인상</b>임. 계산하지 않은 판단이라 엉뚱한 단계를 고칠 수 있음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "단계별 시간을 어떤 방법으로 내는지 볼 것."
 },
 {
  "ts": "4.1",
  "lvl": "실전",
  "multi": 2,
  "q": "Nadia, a marketing director at a consumer electronics brand, is planning next year's content calendar with Claude's help. She has a spreadsheet of last year's post performance, needs to account for social platform policy changes announced in recent months, and must decide how much budget to risk on experimental formats. The calendar goes to the leadership team for approval. Which TWO approaches are MOST appropriate? (Select TWO.)",
  "ko": "가전 브랜드의 마케팅 디렉터 나디아가 Claude의 도움으로 내년 콘텐츠 일정을 짜고 있음. 작년 게시물 성과 스프레드시트가 있고, 최근 몇 달 사이 발표된 소셜 플랫폼 정책 변경을 반영해야 하며, 실험적 형식에 예산을 얼마나 걸지 정해야 함. 일정은 경영진 승인을 받음. 가장 적절한 접근 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Compute engagement trends from the spreadsheet with code execution, then have Claude decide how much budget to risk on experiments.",
    "ko": "스프레드시트로 코드 실행을 돌려 반응 추세를 계산한 뒤 실험적 형식에 걸 예산을 Claude가 정하게 하기"
   },
   {
    "t": "Use web search or Research to gather the recent platform changes, then check the key claims against the cited sources.",
    "ko": "웹 검색이나 연구 기능으로 최근 플랫폼 변경을 모은 뒤 핵심 주장을 인용된 출처와 대조하기",
    "ok": true
   },
   {
    "t": "Ask Claude to recall typical engagement rates for each platform and use them as the baseline numbers for planning.",
    "ko": "플랫폼별 일반적인 반응률을 Claude가 기억으로 말하게 하고 그 숫자를 계획의 기준으로 쓰기"
   },
   {
    "t": "Use web search or Research to gather the recent platform changes, then use Claude's summary as it is without opening the sources.",
    "ko": "웹 검색이나 연구 기능으로 최근 플랫폼 변경을 모은 뒤 출처는 열지 않고 Claude의 요약을 그대로 쓰기"
   },
   {
    "t": "Compute engagement trends from the spreadsheet with code execution, then have Claude build the calendar on those figures.",
    "ko": "스프레드시트로 코드 실행을 돌려 반응 추세를 계산한 뒤 그 수치 위에서 Claude가 일정을 짜게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "최근 정책 변경은 학습 기준 시점 이후일 수 있어 검색이나 연구로 출처를 확보하고 대조해야 함. 계획의 숫자는 가진 성과 데이터에서 코드 실행으로 계산해야 근거가 됨.",
   "wrongs": [
    "<b>A:</b> 예산 위험을 정하는 주체가 <b>Claude</b>임. 얼마나 위험을 감수할지는 디렉터가 책임지는 판단임.",
    "<b>C:</b> 가진 데이터를 두고 기억 속 일반 수치를 기준으로 삼음. 출처를 설명할 수 없는 숫자가 계획에 들어감.",
    "<b>D:</b> 출처를 모았지만 <b>열어서 대조하지 않음</b>. 출처와 다른 요약이 일정의 근거가 될 수 있음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "최신 정보와 숫자의 근거를 각각 어디서 확보하는지, 예산 위험은 누가 정하는지 볼 것."
 },
 {
  "ts": "4.1",
  "lvl": "기초",
  "q": "Seo-yeon, an HR coordinator at a manufacturing company, is asked to \"build a chatbot that connects to our HR system and answers policy questions for all 2,000 employees, around the clock.\" She is comfortable using Projects and artifacts but has no software development background, and the HR system has no connector. Her director wants an answer on how to proceed by Friday. What is the MOST appropriate action?",
  "ko": "제조 회사의 인사 코디네이터 서연이 \"인사 시스템과 연결되어 직원 2,000명의 정책 질문에 24시간 답하는 챗봇을 만들어 달라\"는 요청을 받았음. 서연은 프로젝트와 아티팩트는 익숙하지만 소프트웨어 개발 경험은 없고, 인사 시스템에는 커넥터가 없음. 본부장은 금요일까지 진행 방법에 대한 답을 원함. 가장 적절한 행동은 무엇인가?",
  "opts": [
   {
    "t": "Hand the policy documents and a requirements list to Claude, have it write the integration code, and deploy it herself.",
    "ko": "정책 문서와 요구 사항 목록을 Claude에게 주고 연동 코드를 쓰게 한 뒤 직접 배포하기"
   },
   {
    "t": "Hand the build to the IT or development team only after she builds an artifact version and shares it with all employees first.",
    "ko": "먼저 아티팩트 버전을 만들어 전 직원에게 공유한 뒤에야 IT나 개발 조직에 구축을 넘기기"
   },
   {
    "t": "Decline the request outright, because Claude cannot be used to answer employee questions about HR policy at all.",
    "ko": "Claude는 인사 정책 질문 응대에 전혀 쓸 수 없으므로 요청을 그대로 거절하기"
   },
   {
    "t": "Hand the build to the IT or development team, bringing the policy documents, a requirements list, and expected users and usage.",
    "ko": "정책 문서, 요구 사항 목록, 예상 사용자와 사용 빈도를 들고 IT나 개발 조직에 구축을 넘기기",
    "ok": true
   }
  ],
  "explain": {
   "good": "커넥터가 없는 사내 시스템 연동, 전 직원이 매일 쓰는 도구의 운영, 상시 가동은 개발 조직이 맡을 일임. 넘길 때 요구 사항, 사용할 사람과 빈도, 근거 문서를 함께 줘야 개발 조직이 바로 판단할 수 있음.",
   "wrongs": [
    "<b>A:</b> 구축 주체가 <b>본인과 Claude</b>임. 연동, 장애 대응, 보안 검토가 필요한 배포를 개발 경험 없이 직접 함.",
    "<b>B:</b> 넘기는 <b>시점이 전 직원 공유 뒤</b>임. 연동과 운영 검토 없이 2,000명이 쓰는 도구가 먼저 나감.",
    "<b>C:</b> 기술 구축을 넘기면 될 일을 아예 막음. 정책 질문 응대가 Claude로 불가능하다는 근거도 없음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "누가 구축하는지, 개발 조직에 넘기는 시점이 언제인지 볼 것."
 },
 {
  "ts": "4.1",
  "lvl": "실전",
  "q": "Andrew, a product marketing manager, is prototyping an internal pricing comparison page as an artifact for a sales training session next week. After two design rounds, he notices that several discount totals shown in the artifact do not match the totals in the pricing spreadsheet he uploaded. He still has two design rounds planned before the session. What should Andrew do next?",
  "ko": "제품 마케팅 매니저 앤드루가 다음 주 영업 교육에 쓸 내부 가격 비교 페이지를 아티팩트로 시안 작업하고 있음. 디자인을 두 차례 다듬은 뒤, 아티팩트에 표시된 할인 합계 몇 개가 올린 가격 스프레드시트의 합계와 다르다는 것을 발견함. 교육 전까지 디자인 작업이 두 차례 더 남아 있음. 앤드루가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Have Claude recheck the totals in the artifact against its own earlier arithmetic and confirm them before the next design round.",
    "ko": "다음 디자인 작업 전에 아티팩트의 합계를 Claude가 자기의 앞선 계산과 다시 맞춰 보고 확인하게 하기"
   },
   {
    "t": "Have the totals recalculated from the uploaded spreadsheet with code execution, but only after the last design round is done.",
    "ko": "올린 스프레드시트로 합계를 코드 실행으로 다시 계산하게 하되, 마지막 디자인 작업이 끝난 뒤에 하기"
   },
   {
    "t": "Switch to the most capable model for the remaining rounds so that the arithmetic in the artifact becomes more reliable.",
    "ko": "남은 작업에서는 아티팩트의 계산이 더 믿을 만해지도록 가장 강력한 모델로 바꾸기"
   },
   {
    "t": "Have the totals recalculated from the uploaded spreadsheet with code execution, and check them before the next design round.",
    "ko": "올린 스프레드시트로 합계를 코드 실행으로 다시 계산하게 하고, 다음 디자인 작업 전에 확인하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "숫자만 틀린 증상이라 계산 기능을 쓰지 않은 것이 원인임. 원자료에서 코드 실행으로 다시 계산하고, 틀린 숫자가 뒤 작업에 쌓이지 않도록 다음 디자인 작업 전에 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 방식으로 다시 보는 자기 점검은 계산 결과를 대신하지 못함.",
    "<b>B:</b> 확인 <b>시점이 마지막 작업 뒤</b>임. 틀린 합계 위에서 두 차례 디자인이 더 진행되어 고칠 곳이 늘어남.",
    "<b>C:</b> 숫자 오류는 계산 기능의 문제라 모델을 바꿔도 글로 쓴 숫자는 여전히 틀릴 수 있음."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "합계를 무엇으로 다시 내는지, 그 시점이 남은 작업 전인지 후인지 볼 것."
 },
 {
  "ts": "4.2",
  "lvl": "기초",
  "q": "Kwame, a team lead at an engineering consultancy, has used Claude to draft 50 meeting summaries, and all of them were accurate. A colleague now suggests letting Claude also assign action items to named people and send those assignments to the whole department automatically after each meeting, since the summaries have been so reliable. What is the MOST appropriate response?",
  "ko": "엔지니어링 컨설팅사의 팀장 콰메가 Claude로 회의 요약 50건을 썼고 모두 정확했음. 동료가 요약이 이렇게 믿을 만하니 회의가 끝날 때마다 Claude가 실행 과제를 사람별로 배정하고 부서 전체에 자동으로 보내게 하자고 제안함. 가장 적절한 대응은 무엇인가?",
  "opts": [
   {
    "t": "Judge the assign-and-send step on its own risks, and keep a person approving the assignments before they go out.",
    "ko": "배정하고 보내는 단계를 그 자체의 위험으로 판단하고, 배정 내용은 나가기 전에 사람이 승인하게 하기",
    "ok": true
   },
   {
    "t": "Stop all use of Claude in meetings, including the summaries, to avoid any risk of sending wrong assignments.",
    "ko": "잘못된 배정이 나갈 위험을 막도록 요약을 포함해 회의에서 Claude 사용을 모두 중단하기"
   },
   {
    "t": "Judge the assign-and-send step by the summary record, and let Claude send the assignments without a person approving them.",
    "ko": "배정하고 보내는 단계를 요약 성과로 판단하고, 사람 승인 없이 Claude가 배정 내용을 보내게 하기"
   },
   {
    "t": "Judge the assign-and-send step on its own risks, and let Claude send assignments with a note saying they are AI-generated.",
    "ko": "배정하고 보내는 단계를 그 자체의 위험으로 판단하되, AI가 만들었다는 문구를 붙여 Claude가 보내게 하기"
   }
  ],
  "explain": {
   "good": "사람에게 일을 배정해 부서 전체에 보내는 것은 책임이 걸리고 보낸 뒤 되돌리기 어려운 단계임. 요약이 정확했다는 사실은 이 단계의 위험을 낮추지 않으므로 따로 판단하고 발송 전 승인을 사람이 맡아야 함.",
   "wrongs": [
    "<b>B:</b> 정확하게 돌아가던 요약까지 버려 도입 효과를 잃음. 위험은 배정과 발송 단계에만 있음.",
    "<b>C:</b> 다음 단계를 <b>요약 성과</b>로 판단함. 앞 단계의 정확도를 근거로 넘기는 후광 위임임.",
    "<b>D:</b> 사람 승인 대신 <b>AI 생성 문구</b>를 붙임. 문구는 투명성을 높일 뿐 잘못된 배정이 나가는 것을 막지 못함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "새 단계를 앞 단계 성과로 판단하는지, 발송 전에 누가 확인하는지 볼 것."
 },
 {
  "ts": "4.2",
  "lvl": "실전",
  "multi": 2,
  "q": "A university admissions office is redesigning how it answers applicant emails. The steps are: classify each inquiry, check it against admissions policy rules, draft a reply, approve exceptions such as deadline extensions, and send the reply. Six staff members currently apply the policy rules slightly differently, and Dr. Laine, the director, wants every applicant treated the same way. Which TWO design choices are MOST appropriate? (Select TWO.)",
  "ko": "한 대학 입학처가 지원자 이메일 답변 방식을 다시 설계함. 단계는 문의 분류, 입학 정책 규칙 대조, 답변 초안 작성, 마감 연장 같은 예외 승인, 답변 발송임. 지금은 직원 여섯 명이 정책 규칙을 조금씩 다르게 적용하고 있고, 레인 처장은 모든 지원자가 같은 기준으로 대우받기를 원함. 가장 적절한 설계 선택 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Describe the review step as \"an officer may look at replies when available\" to keep the process flexible.",
    "ko": "흐름을 유연하게 유지하도록 검토 단계를 \"담당관이 시간 될 때 답변을 볼 수 있음\"으로 적기"
   },
   {
    "t": "Keep exception approvals with Claude as an explicit step before any reply is sent, whenever the policy wording looks clear.",
    "ko": "정책 문구가 분명해 보이면 예외 승인을 답변 발송 전의 명시적 단계로 두고 Claude가 맡게 하기"
   },
   {
    "t": "Package the policy-checking procedure as a Skill that each staff member writes separately in their own words.",
    "ko": "정책 대조 절차를 직원마다 자기 말로 따로 쓴 스킬로 만들기"
   },
   {
    "t": "Package the policy-checking procedure as one shared Skill so that every staff member's drafts apply the same rules.",
    "ko": "정책 대조 절차를 공유 스킬 하나로 만들어 모든 직원의 초안이 같은 규칙을 적용하게 하기",
    "ok": true
   },
   {
    "t": "Keep exception approvals with a named admissions officer as an explicit step before any reply is sent.",
    "ko": "예외 승인은 답변 발송 전의 명시적 단계로 두고 지정된 입학 담당관이 맡게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "직원마다 규칙 적용이 다른 것은 편차라 모두가 같은 공유 스킬을 쓰면 원인이 사라짐. 마감 연장 같은 예외 승인은 지원자에게 영향이 크고 책임이 걸린 결정이라 지정된 담당관이 발송 전에 맡아야 함.",
   "wrongs": [
    "<b>A:</b> 누가, 언제 확인하는지 정하지 않은 검토는 관문이 아님. 바쁜 날 가장 먼저 생략됨.",
    "<b>B:</b> 예외를 승인하는 주체가 <b>Claude</b>임. 문구가 분명해 보여도 예외 결정의 책임은 사람에게 있음.",
    "<b>C:</b> 스킬을 <b>직원마다 따로</b> 씀. 규칙 해석의 차이가 스킬 안으로 옮겨 갈 뿐 편차는 남음."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "규칙 대조 절차를 모두가 같게 쓰는지, 예외 승인을 누가 맡는지 볼 것."
 },
 {
  "ts": "4.4",
  "lvl": "기초",
  "q": "During a rollout meeting at an insurance company, a skeptical claims department head asks Ji-ho, the project manager: \"Won't Claude just make things up in these reports?\" The workflow includes a step where analysts check every figure against the source data before reports are shared, and errors found there are logged to improve the instructions. Which reply BEST builds trust?",
  "ko": "보험사의 도입 회의에서 회의적인 보상 부서장이 프로젝트 매니저 지호에게 \"Claude가 보고서 내용을 그냥 지어내지 않아요?\"라고 물음. 이 흐름에는 보고서를 공유하기 전에 분석가가 모든 수치를 원자료와 대조하는 단계가 있고, 거기서 찾은 오류는 기록해 지침 개선에 씀. 신뢰를 가장 잘 쌓는 답은 무엇인가?",
  "opts": [
   {
    "t": "Acknowledge the concern, and explain the step where Claude is told to check each figure against the source data before sharing.",
    "ko": "걱정을 인정하고, 공유 전에 Claude가 수치마다 원자료와 대조하도록 지시받는 단계를 설명하기"
   },
   {
    "t": "Acknowledge that Claude can produce wrong details, and explain the step where analysts check each figure against the source data.",
    "ko": "Claude가 틀린 내용을 만들 수 있다고 인정하고, 분석가가 수치마다 원자료와 대조하는 단계를 설명하기",
    "ok": true
   },
   {
    "t": "Acknowledge that Claude can produce wrong details, and explain that the latest models rarely do this, so the check step is kept light.",
    "ko": "Claude가 틀린 내용을 만들 수 있다고 인정하되, 최신 모델은 그런 일이 드물어 확인 단계는 가볍게 둔다고 설명하기"
   },
   {
    "t": "Offer to show the strongest reports from the pilot as proof that the made-up content problem has been solved for good.",
    "ko": "지어낸 내용 문제가 완전히 해결되었다는 증거로 시범 운영에서 가장 잘 나온 보고서를 보여 주겠다고 하기"
   }
  ],
  "explain": {
   "good": "회의적인 질문에는 한계를 먼저 인정하고 그 한계를 잡는 단계와 담당자를 바로 이어 말해야 신뢰가 생김. 이 흐름에는 분석가가 모든 수치를 원자료와 대조하는 실제 단계가 있으므로 그것을 설명하면 됨.",
   "wrongs": [
    "<b>A:</b> 대조하는 주체가 <b>Claude</b>로 바뀜. 실제 흐름과 다르고, 자기 점검은 독립된 확인이 아님.",
    "<b>C:</b> 한계를 인정한 뒤 <b>최신 모델은 드물다</b>며 확인 단계를 가볍게 둠. 첫 오류가 나오면 신뢰를 잃음.",
    "<b>D:</b> 골라낸 사례는 전체 성과를 대표하지 않음. 해결되었다는 주장도 과장임."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "한계를 인정한 다음 누가 그 한계를 잡는지 볼 것."
 },
 {
  "ts": "4.4",
  "lvl": "실전",
  "q": "Camille, a consultant, is preparing a business case for a Claude-assisted monthly reporting workflow to present to a client's CFO. She asked Claude to estimate the annual savings, and it replied: \"about 38% less effort, roughly 1,200 hours per year.\" The client also ran a six-week pilot and logged the time spent on every report during it. What should Camille do next, before using a savings figure?",
  "ko": "컨설턴트 카미유가 Claude를 활용한 월간 보고 흐름의 사업 타당성 자료를 고객사 CFO에게 발표하려고 준비함. Claude에게 연간 절감 효과를 추정하게 했더니 \"노력 약 38% 감소, 연간 약 1,200시간\"이라고 답함. 고객사는 6주간 시범 운영을 했고 그동안 보고서마다 걸린 시간을 기록했음. 절감 수치를 쓰기 전에 카미유가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Ask Claude for a more conservative version of the same estimate, and present the lower figure to the CFO to be on the safe side.",
    "ko": "같은 추정치를 더 보수적으로 다시 내게 하고, 안전하게 낮은 숫자를 CFO에게 제시하기"
   },
   {
    "t": "Calculate the savings from all of the pilot's logged times with code execution, and state the assumptions behind the annual figure.",
    "ko": "시범 운영에서 기록한 시간 전체로 코드 실행을 돌려 절감 효과를 계산하고, 연간 수치의 가정을 밝히기",
    "ok": true
   },
   {
    "t": "Use Claude's estimate as the annual figure, and state the assumptions behind it along with a note that Claude produced the number.",
    "ko": "Claude의 추정치를 연간 수치로 쓰고, 그 가정과 함께 Claude가 낸 숫자라는 주석을 달기"
   },
   {
    "t": "Calculate the savings from the pilot's best-performing reports with code execution, and state the assumptions behind the annual figure.",
    "ko": "시범 운영에서 가장 잘 나온 보고서들의 기록으로 코드 실행을 돌려 절감 효과를 계산하고, 연간 수치의 가정을 밝히기"
   }
  ],
  "explain": {
   "good": "Claude가 추정한 절감률은 측정 근거가 아니고, 고객사에는 실제로 잰 시간 기록이 있음. 기록 전체로 계산하고 연간 수치로 넓힐 때의 가정을 밝혀야 CFO 앞에서 숫자를 설명할 수 있음.",
   "wrongs": [
    "<b>A:</b> 낮춘 숫자도 같은 추정에서 나온 값이라 근거가 없음. 기록을 두고 쓰지 않음.",
    "<b>C:</b> 근거가 여전히 <b>Claude의 추정치</b>임. 주석을 달아도 측정하지 않은 숫자라는 사실은 바뀌지 않음.",
    "<b>D:</b> 계산 범위가 <b>가장 잘 나온 보고서</b>뿐임. 골라낸 기록은 전체 성과를 대표하지 않아 절감 효과가 부풀려짐."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "절감 수치를 어떤 자료의 어느 범위로 계산하는지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "4.2",
  "q": "Rosa, an operations coordinator at a property management company, sends a monthly maintenance notice to 400 tenants. Her steps are: gather the month's work orders from a shared folder, draft the notice, check the dates and building names against the maintenance schedule, and send the notice through the tenant portal. A wrong date sends tenants to the wrong building lobby. Which delegation plan is MOST appropriate?",
  "ko": "부동산 관리 회사의 운영 코디네이터 로사가 매달 입주민 400명에게 보수 공사 안내문을 보냄. 단계는 공유 폴더에서 그달의 작업 지시서 모으기, 안내문 초안 작성, 날짜와 건물명을 보수 일정표와 대조하기, 입주민 포털로 발송하기임. 날짜가 틀리면 입주민이 엉뚱한 날에 다른 건물 로비로 가게 됨. 가장 적절한 위임 계획은 무엇인가?",
  "opts": [
   {
    "t": "Claude gathers the work orders, drafts the notice and sends it through the portal; Rosa checks the sent notice afterward.",
    "ko": "Claude가 작업 지시서를 모으고 안내문 초안을 써서 포털로 발송하며, 로사는 발송된 안내문을 나중에 확인하기"
   },
   {
    "t": "Claude gathers the work orders and drafts the notice; Rosa sends it herself and checks the dates only if tenants report errors.",
    "ko": "Claude가 작업 지시서를 모으고 안내문 초안을 쓰며, 로사가 직접 발송하되 날짜는 입주민이 오류를 알릴 때만 확인하기"
   },
   {
    "t": "Claude gathers the work orders and drafts the notice; Rosa checks dates and names against the schedule and sends it herself.",
    "ko": "Claude가 작업 지시서를 모으고 안내문 초안을 쓰며, 로사가 날짜와 건물명을 일정표와 대조한 뒤 직접 발송하기",
    "ok": true
   },
   {
    "t": "Rosa does all four steps herself, because any mistake in the notice would reach all 400 tenants at the same time.",
    "ko": "안내문에 실수가 있으면 입주민 400명에게 한꺼번에 가므로 네 단계를 모두 로사가 직접 하기"
   }
  ],
  "explain": {
   "good": "작업 지시서 모으기와 초안 작성은 되돌릴 수 있어 맡길 수 있음. 400명에게 가는 발송은 되돌릴 수 없으므로 날짜와 건물명 대조를 발송 전 관문으로 두고 발송은 로사가 직접 해야 함.",
   "wrongs": [
    "<b>A:</b> 확인 시점이 <b>발송 뒤</b>임. 틀린 날짜는 이미 400명에게 나간 뒤라 되돌릴 수 없음.",
    "<b>B:</b> 확인이 <b>입주민 신고</b>에 달림. 오류를 팀보다 외부가 먼저 발견하는 구조라 과도한 위임의 신호와 같음.",
    "<b>D:</b> 위험이 낮은 모으기와 초안 작성까지 직접 해 도입 효과가 없음. 위험은 대조와 발송 단계에 있음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "날짜 대조가 발송 전에 오는지, 누가 확인하는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "4.2",
  "q": "Six months ago, a procurement team at a pharmaceutical distributor began having Claude draft vendor risk summaries, with an analyst reviewing each summary before it is filed. The manager, Viktor, now notices that reviewers approve most summaries within a minute of receiving them, and that twice in the last quarter a vendor pointed out a factual error before anyone on the team did. What should Viktor do FIRST?",
  "ko": "의약품 유통사 구매팀이 여섯 달 전부터 Claude로 공급업체 위험 요약 초안을 쓰고, 분석가가 요약마다 검토한 뒤 보관함. 매니저 빅토르는 검토자들이 대부분의 요약을 받은 지 1분 안에 승인하고, 지난 분기에 두 번이나 팀보다 공급업체가 먼저 사실 오류를 지적했다는 것을 알게 됨. 빅토르가 가장 먼저 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Treat these as signs of over-delegation and restore the review by sending a memo reminding the team to read each summary.",
    "ko": "이를 과도한 위임의 신호로 보고, 요약마다 꼭 읽으라고 팀에 메모를 보내 검토를 되살리기"
   },
   {
    "t": "Treat these as signs of over-delegation and restore the review by naming who reviews, what they verify, and when.",
    "ko": "이를 과도한 위임의 신호로 보고, 누가 검토하고 무엇을 확인하며 언제 하는지 정해 검토를 되살리기",
    "ok": true
   },
   {
    "t": "Treat these as signs of over-delegation and restore the review by having Claude flag unsure statements for reviewers to check.",
    "ko": "이를 과도한 위임의 신호로 보고, Claude가 확신 없는 문장을 표시하면 검토자가 그것만 확인하게 해 검토를 되살리기"
   },
   {
    "t": "Move the summaries to a more capable model, since the errors show that the current model is not accurate enough.",
    "ko": "오류가 지금 모델의 정확도가 부족하다는 뜻이므로 요약을 더 강력한 모델로 옮기기"
   }
  ],
  "explain": {
   "good": "열어 보는 시간도 없이 승인하고, 오류를 외부가 먼저 발견한 것은 과도한 위임의 신호임. 검토 관문은 누가(책임 있는 역할), 무엇을(확인할 위험), 언제(보관 전) 확인할지 정해야 실제로 작동함.",
   "wrongs": [
    "<b>A:</b> 메모로 <b>당부만</b> 함. 담당자와 확인 항목, 시점이 정해지지 않아 바쁜 날 다시 생략됨.",
    "<b>C:</b> 검토 범위를 <b>Claude가 표시한 문장</b>으로 좁힘. 같은 모델의 자기 점검이 사람 관문을 대신하게 됨.",
    "<b>D:</b> 문제는 검토가 형식만 남은 것임. 모델을 바꿔도 아무도 확인하지 않는 구조는 그대로임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "검토를 되살리는 방식이 누가, 무엇을, 언제를 정하는지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "4.3",
  "q": "A five-person sales operations team at a packaging supplier drafts client quotes in a shared Claude Project. Every analyst pastes the same price list into each chat and retypes the same discount rules, such as \"never combine a volume discount with a promotional discount.\" Some analysts occasionally forget a rule, so quotes vary. Which change BEST makes this workflow repeatable for the whole team?",
  "ko": "포장재 공급사의 영업 운영팀 다섯 명이 공유 Claude 프로젝트에서 고객 견적을 씀. 분석가마다 채팅마다 같은 가격표를 붙여넣고 \"수량 할인과 판촉 할인은 함께 적용하지 않음\" 같은 할인 규칙을 다시 입력함. 가끔 규칙을 빠뜨리는 사람이 있어 견적이 사람마다 달라짐. 이 흐름을 팀 전체가 반복할 수 있게 만드는 가장 좋은 변경은 무엇인가?",
  "opts": [
   {
    "t": "Ask one analyst to create every quote for the team, so the price list only needs to be pasted by one person.",
    "ko": "가격표를 한 사람만 붙여넣으면 되도록 분석가 한 명이 팀의 모든 견적을 쓰게 하기"
   },
   {
    "t": "Add the price list to the Project knowledge base and have each analyst ask Claude to keep the discount rules in memory.",
    "ko": "가격표는 프로젝트 지식 기반에 올리고 할인 규칙은 분석가마다 Claude에게 메모리로 기억해 달라고 하기"
   },
   {
    "t": "Add the discount rules to the Project knowledge base and write the full price list into the Project instructions.",
    "ko": "할인 규칙은 프로젝트 지식 기반에 올리고 가격표 전체는 프로젝트 지침에 적기"
   },
   {
    "t": "Add the price list to the Project knowledge base and write the discount rules into the Project instructions.",
    "ko": "가격표는 프로젝트 지식 기반에 올리고 할인 규칙은 프로젝트 지침에 적기",
    "ok": true
   }
  ],
  "explain": {
   "good": "가격표는 매번 확인할 참고 자료라 지식 기반에, 할인 규칙은 항상 지킬 행동 규칙이라 지침에 둠. 공유 프로젝트에 담으면 누가 새 대화를 열어도 같은 자료와 규칙이 적용됨.",
   "wrongs": [
    "<b>A:</b> 한 사람에게 일을 몰아 병목을 만들 뿐 반복 가능한 설정이 생기지 않음.",
    "<b>B:</b> 규칙을 <b>분석가마다 개인 메모리</b>에 둠. 사람마다 기억된 내용이 달라 편차가 남음.",
    "<b>C:</b> 담는 <b>위치가 서로 바뀜</b>. 가격표를 지침에 통째로 넣으면 모든 요청이 무거워지고, 규칙을 자료 사이에 두면 규칙으로 관리하기 어려움."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "가격표와 할인 규칙이 각각 참고 자료인지 규칙인지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "4.3",
  "q": "Every week, Zara, a social media analyst, sent four separate requests: Instagram metrics in a table, YouTube metrics in the same format, blog metrics in the same format, and next week's recommendations, which she wrote only after checking the combined numbers. Last week she merged all four into one request to save time, and the recommendations used a YouTube figure that later proved wrong. What should Zara do next?",
  "ko": "소셜 미디어 분석가 자라는 매주 네 가지를 따로 요청했음. 인스타그램 지표 표, 같은 형식의 유튜브 지표, 같은 형식의 블로그 지표, 그리고 합친 수치를 확인한 뒤에 받는 다음 주 권고안임. 지난주에는 시간을 아끼려고 네 요청을 하나로 합쳤는데, 권고안이 나중에 틀린 것으로 드러난 유튜브 수치를 근거로 썼음. 자라가 다음으로 해야 할 일은 무엇인가?",
  "opts": [
   {
    "t": "Combine the three channel summaries and the recommendations into one request again, asking Claude to check the table itself first.",
    "ko": "세 채널 요약과 권고안을 다시 요청 하나로 합치고, Claude가 먼저 표를 스스로 확인하게 하기"
   },
   {
    "t": "Combine the three channel summaries into one request for a single table, and request recommendations separately after she checks it.",
    "ko": "세 채널 요약은 표 하나를 받는 요청으로 합치고, 권고안은 그 표를 확인한 뒤 따로 요청하기",
    "ok": true
   },
   {
    "t": "Go back to four separate requests every week, since combining any steps always makes the results less accurate.",
    "ko": "단계를 합치면 언제나 결과가 덜 정확해지므로 매주 네 요청을 다시 따로 보내기"
   },
   {
    "t": "Combine the three channel summaries into one request for a single table, and have Claude write the recommendations in that same reply.",
    "ko": "세 채널 요약을 표 하나를 받는 요청으로 합치고, 권고안도 같은 답변 안에서 Claude가 쓰게 하기"
   }
  ],
  "explain": {
   "good": "세 채널 요약은 같은 형식이고 서로를 기다릴 필요가 없어 하나로 묶을 수 있음. 권고안은 수치를 확인한 뒤에 와야 하는 단계라 묶으면 지난주처럼 확인 전 수치가 권고에 들어감.",
   "wrongs": [
    "<b>A:</b> 확인하는 주체가 <b>Claude 자신</b>임. 자라의 수치 확인을 자기 점검 문장이 대신하지 못함.",
    "<b>C:</b> 함께 처리해도 되는 세 채널 요약까지 다시 나눠 아낄 수 있는 수고를 버림.",
    "<b>D:</b> 권고안을 <b>같은 답변 안에서</b> 받음. 확인 단계가 사라져 지난주와 같은 문제가 생김."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "무엇은 묶어도 되고, 무엇은 확인을 기다려야 하는지 볼 것."
 }
]));
