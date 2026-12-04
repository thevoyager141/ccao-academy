/* D6 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "lvl": "기초",
  "ts": "6.1",
  "q": "An event planner at a conference company, Nadia, is preparing next month's trade show. She has the approved project plan, signed vendor quotes, the venue's fire safety rules, and a log of attendee refund requests. She is deciding which tasks to give Claude and which to keep for herself or her director. Which task is MOST suitable to hand to Claude with only her routine checking?",
  "ko": "컨퍼런스 회사의 행사 기획자 Nadia가 다음 달 전시회를 준비함. 승인된 프로젝트 계획서, 서명된 업체 견적서, 행사장 소방 안전 규정, 참가자 환불 요청 기록이 있음. Nadia는 어떤 업무를 Claude에게 맡기고 어떤 업무를 자신이나 이사가 맡을지 정하는 중임. 평소 수준의 확인만 하고 Claude에게 맡기기에 가장 적합한 업무는 무엇인가?",
  "opts": [
   {
    "t": "Drafting the final crowd capacity plan from the fire rules and the project plan, submitted without her review",
    "ko": "소방 규정과 프로젝트 계획서로 최종 수용 인원 계획을 작성해 Nadia의 확인 없이 제출하기"
   },
   {
    "t": "Drafting the internal kickoff meeting agenda from the approved project plan for her own review",
    "ko": "승인된 프로젝트 계획서로 내부 착수 회의 안건 초안을 작성해 본인이 확인하기",
    "ok": true
   },
   {
    "t": "Drafting the vendor acceptance emails from the approved project plan and sending them without her review",
    "ko": "승인된 프로젝트 계획서로 업체 수락 이메일을 작성해 Nadia의 확인 없이 보내기"
   },
   {
    "t": "Deciding which attendee refund requests to approve from the refund log without staff review",
    "ko": "환불 요청 기록을 보고 어떤 환불을 승인할지 직원 검토 없이 결정하기"
   }
  ],
  "explain": {
   "good": "내부 착수 회의 안건은 승인된 자료로 만드는 사내용 초안이라 언제든 고칠 수 있음. 네 기준이 모두 낮으므로 평소 수준의 확인으로 충분함.",
   "wrongs": [
    "<b>A:</b> 결과물이 <b>확인 없이 제출되는 안전 계획</b>임. 오류의 결과가 크고 책임 있는 사람의 승인이 필요함.",
    "<b>C:</b> 다음 단계가 <b>확인 없이 발송</b>임. 계약 수락은 보내면 되돌리기 어려움.",
    "<b>D:</b> 사람 검토 없는 최종 결정임. 참가자에게 직접 영향을 주고 책임을 넘길 수 없음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "결과물이 내부용인지, 그리고 내보내기 전에 사람이 보는지 확인해 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "6.1",
  "q": "A finance coordinator at a nonprofit, Ben, wants Claude to draft the quarterly budget variance summary for the board packet, using code-executed analysis of the ledger export. A colleague objects that anything going to the board is too risky for AI. The finance director owns the board packet and has time to review it before it is sent. Which response BEST reflects sound use-case judgment?",
  "ko": "비영리 단체의 재무 코디네이터 Ben이 원장 내보내기 파일을 코드 실행으로 분석해 이사회 자료용 분기 예산 차이 요약 초안을 Claude로 쓰려 함. 동료는 이사회에 가는 자료는 AI에게 맡기기에 너무 위험하다고 반대함. 이사회 자료의 책임자는 재무 이사이고, 발송 전에 검토할 시간이 있음. 올바른 사용 사례 판단을 가장 잘 보여 주는 대응은 무엇인가?",
  "opts": [
   {
    "t": "Proceed, with Claude rechecking the figures through code execution and approving them before the board packet is sent.",
    "ko": "진행하되, 발송 전에 Claude가 코드 실행으로 수치를 다시 확인하고 승인하게 하기"
   },
   {
    "t": "Proceed, with the finance director checking the figures against the ledger after the board receives the packet.",
    "ko": "진행하되, 이사회가 자료를 받은 뒤 재무 이사가 수치를 원장과 대조하게 하기"
   },
   {
    "t": "Proceed, with the finance director checking the figures against the ledger and approving before the packet is sent.",
    "ko": "진행하되, 발송 전에 재무 이사가 수치를 원장과 대조하고 승인하게 하기",
    "ok": true
   },
   {
    "t": "Prepare the summary by hand instead, because anything that goes to the board is too high-stakes for Claude.",
    "ko": "이사회에 가는 자료는 Claude에게 맡기기엔 위험이 크므로 요약을 손으로 직접 작성하기"
   }
  ],
  "explain": {
   "good": "오류의 결과가 커도 지정된 검토자가 사용 전에 승인하면 쓸 수 있음. 이 상황에는 결과에 책임 있는 재무 이사가 있고 발송 전에 검토할 시간도 있으므로 안전장치 조건부 적절임.",
   "wrongs": [
    "<b>A:</b> 확인하고 승인하는 주체가 <b>Claude</b>임. 코드 실행은 계산을 정확하게 하지만 책임 있는 사람의 승인을 대신하지 않음.",
    "<b>B:</b> 확인 시점이 <b>이사회가 받은 뒤</b>임. 내보낸 뒤의 확인은 피해를 막지 못함.",
    "<b>D:</b> 위험 하나만 보고 결론 냄. 사전 승인 관문이 있으면 위험이 커도 쓸 수 있음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "재무 이사가 언제, 무엇을 할 수 있는 상황인지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "6.2",
  "q": "A project manager at a construction firm, Eun-ji, wants Claude to compare two versions of an internal subcontractor agreement. The documents are confidential but contain no regulated data. She opens a new Project and is about to attach both files when she remembers an email saying the company recently changed its claude.ai settings. She does not know how this entry point now retains uploaded files. What should she do next?",
  "ko": "건설 회사의 프로젝트 관리자 은지가 내부 하도급 계약서 두 버전을 Claude로 비교하려 함. 문서는 기밀이지만 규제 대상 데이터는 없음. 새 프로젝트를 열고 두 파일을 첨부하려던 순간, 회사가 최근 claude.ai 설정을 바꿨다는 이메일이 떠오름. 지금 이 경로가 올린 파일을 어떻게 보관하는지 은지는 모름. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Ask her administrator how this entry point retains uploaded files under the new settings, then decide whether to upload.",
    "ko": "새 설정에서 이 경로가 올린 파일을 어떻게 보관하는지 관리자에게 묻고, 그다음 올릴지 정하기",
    "ok": true
   },
   {
    "t": "Upload the files to the Project now, and ask her administrator later how it retains uploaded files under the new settings.",
    "ko": "지금 프로젝트에 파일을 올리고, 새 설정에서 올린 파일을 어떻게 보관하는지는 나중에 관리자에게 묻기"
   },
   {
    "t": "Move to an incognito chat and upload the files there, since incognito chats are not retained under any settings.",
    "ko": "시크릿 채팅은 어떤 설정에서도 보관되지 않으니 시크릿 채팅으로 옮겨 파일을 올리기"
   },
   {
    "t": "Upload the files to the Project now, and ask her administrator to delete them if the new settings retain uploaded files.",
    "ko": "지금 프로젝트에 파일을 올리고, 새 설정에서 올린 파일이 보관된다면 관리자에게 삭제를 요청하기"
   }
  ],
  "explain": {
   "good": "데이터 보관 방식은 조직 설정마다 다르고, 설정이 최근 바뀌었음. 보관 방식을 모르면 업로드 전에 관리자에게 확인하는 것이 순서임.",
   "wrongs": [
    "<b>B:</b> 확인 시점이 <b>업로드 후</b>임. 답을 듣기 전에 기밀 문서가 이미 올라감.",
    "<b>C:</b> 시크릿 채팅도 보관됨. 기본 보관 기간이 있고 조직의 보관 정책도 그대로 적용됨.",
    "<b>D:</b> 올린 다음 단계가 <b>사후 삭제 요청</b>임. 이미 올린 데이터는 전송된 상태라 보관 방식 확인은 업로드 전에 해야 함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "모르는 것이 무엇이고, 그것을 언제 확인해야 하는지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "6.2",
  "multi": 2,
  "q": "A customer support lead at an internet provider, Marcus, wants Claude to find billing errors by matching each customer's account number in a payment log against the billing system export. Company policy classifies account numbers as regulated financial data. A teammate suggests removing the account numbers before uploading so the files are safe to use. Which TWO actions are appropriate? (Select TWO.)",
  "ko": "인터넷 서비스 회사의 고객지원 리더 Marcus가 결제 기록의 고객 계좌번호를 청구 시스템 내보내기 파일과 하나씩 대조해 청구 오류를 찾으려 함. 회사 정책은 계좌번호를 규제 대상 금융 데이터로 분류함. 팀원은 올리기 전에 계좌번호를 지우면 안전하게 쓸 수 있다고 제안함. 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Recognize that removing account numbers would break the matching, and replace them with codes while uploading the lookup table too.",
    "ko": "계좌번호를 지우면 대조가 불가능하다는 점을 알고, 번호를 코드로 바꾸되 대응표도 함께 올리기"
   },
   {
    "t": "If no approved route for this data can be confirmed, stop and escalate to his manager instead of running the analysis.",
    "ko": "이 데이터에 승인된 경로를 확인할 수 없으면 분석을 하지 않고 중단해 관리자에게 에스컬레이션하기",
    "ok": true
   },
   {
    "t": "If no approved route for this data can be confirmed, run the analysis in an incognito chat so the numbers stay out of Memory.",
    "ko": "이 데이터에 승인된 경로를 확인할 수 없으면 번호가 메모리에 남지 않도록 시크릿 채팅에서 분석하기"
   },
   {
    "t": "Recognize that removing account numbers would break the matching, and check whether an approved route exists for this data.",
    "ko": "계좌번호를 지우면 대조가 불가능하다는 점을 알고, 이 데이터에 승인된 경로가 있는지 확인하기",
    "ok": true
   },
   {
    "t": "Split the payment log into small batches so that each upload shares only a few account numbers at a time.",
    "ko": "한 번에 공유되는 계좌번호가 적도록 결제 기록을 작은 묶음으로 나눠 올리기"
   }
  ],
  "explain": {
   "good": "이 과업은 실제 계좌번호가 있어야 성립함. 민감한 정보와 과업에 필요한 정보가 겹치므로 비식별 처리로 해결할 수 없음. 승인된 경로를 확인하고, 확인되지 않으면 중단하고 에스컬레이션함.",
   "wrongs": [
    "<b>A:</b> 다음 단계가 <b>대응표까지 업로드</b>임. 코드와 실제 계좌번호를 잇는 대응표를 올리면 실제 번호를 올린 것과 같음.",
    "<b>C:</b> 승인 경로가 없을 때의 다음 단계가 <b>시크릿 채팅 분석</b>임. 시크릿 채팅은 기록만 제어하고 규제 데이터의 허용 여부를 바꾸지 못함.",
    "<b>E:</b> 나눠 올려도 결국 모든 계좌번호가 올라감. 허용 여부 문제는 그대로임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "계좌번호를 지우면 이 과업이 여전히 성립하는지부터 따져 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "6.3",
  "q": "A content marketer, Julia, is setting up Claude to draft a monthly newsletter from campaign recap documents in one shared Google Drive folder. Her team's workspace offers Gmail, Google Drive, and calendar connectors through the organization's approved list, and the newsletter needs no email or calendar data. When she searches the add menu, a Drive connector from the public directory appears first. Which setup BEST follows the company's governance standards?",
  "ko": "콘텐츠 마케터 Julia가 공유 Google Drive 폴더 하나에 있는 캠페인 정리 문서로 월간 뉴스레터 초안을 쓰도록 Claude를 설정하려 함. 팀 워크스페이스는 조직 승인 목록을 통해 Gmail, Google Drive, 캘린더 커넥터를 제공하고, 뉴스레터에는 이메일이나 캘린더 데이터가 필요 없음. 추가 메뉴에서 검색하니 공개 디렉터리의 Drive 커넥터가 맨 위에 나옴. 회사 거버넌스 기준에 가장 잘 맞는 설정은 무엇인가?",
  "opts": [
   {
    "t": "Connect only Google Drive, through the organization's approved connector list, for the newsletter folder it needs.",
    "ko": "조직 승인 목록으로, 뉴스레터에 필요한 Google Drive만 연결하기",
    "ok": true
   },
   {
    "t": "Connect only Google Drive, through the public directory entry that appears first, for the newsletter folder it needs.",
    "ko": "맨 위에 나온 공개 디렉터리 항목으로, 뉴스레터에 필요한 Google Drive만 연결하기"
   },
   {
    "t": "Connect Gmail, Google Drive, and calendar through the organization's approved connector list for fuller context.",
    "ko": "더 많은 맥락을 위해 조직 승인 목록으로 Gmail, Google Drive, 캘린더를 모두 연결하기"
   },
   {
    "t": "Connect all three now through the approved list, and disconnect whichever she has not used by the end of the quarter.",
    "ko": "승인 목록으로 셋 다 지금 연결하고, 분기 말까지 쓰지 않은 것은 연결 해제하기"
   }
  ],
  "explain": {
   "good": "최소 권한 원칙에 따라 업무에 필요한 서비스만 연결함. 커넥터는 조직이 승인한 경로로 추가해야 하며, 화면에 먼저 보이는 메뉴가 공개 디렉터리로 이어질 수 있음.",
   "wrongs": [
    "<b>B:</b> 범위는 맞지만 경로가 <b>공개 디렉터리</b>임. 승인되지 않은 커넥터는 업무가 적절해도 위험을 만듦.",
    "<b>C:</b> 경로는 맞지만 범위가 <b>필요 이상</b>임. 뉴스레터에 쓰지 않는 메일과 일정까지 접근하게 됨.",
    "<b>D:</b> 필요 없는 접근을 먼저 열고 나중에 정리함. 연결하는 순간 접근이 생기므로 최소 권한에 어긋남."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "연결하는 범위와 연결하는 경로를 각각 따져 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "6.3",
  "multi": 2,
  "q": "A training manager, Ahmed, runs a Claude Project that turns trainee feedback forms, including trainee names, into monthly reports. The workflow was approved last year. This quarter the company updated its AI policy to require that employee feedback be de-identified before any AI use. Ahmed's first response was to add a line to the Project instructions telling Claude not to mention names in its summaries. Which TWO actions should he take now? (Select TWO.)",
  "ko": "교육 담당 관리자 Ahmed는 교육생 이름이 들어간 피드백 양식을 월간 보고서로 정리하는 Claude 프로젝트를 운영함. 이 업무 흐름은 작년에 승인됨. 이번 분기에 회사는 직원 피드백을 AI에 쓰기 전에 비식별 처리하도록 AI 정책을 개정함. Ahmed는 우선 프로젝트 지침에 요약에서 이름을 언급하지 말라는 줄을 추가함. 지금 해야 할 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Keep the instruction line telling Claude not to mention names, since the summaries will then contain no identifying details.",
    "ko": "요약에 식별 정보가 나오지 않게 되므로 Claude에게 이름을 언급하지 말라는 지침 줄을 그대로 두기"
   },
   {
    "t": "Review the whole Project workflow against the updated policy instead of assuming last year's approval still covers it.",
    "ko": "작년 승인이 여전히 유효하다고 가정하지 말고 프로젝트 업무 흐름 전체를 개정된 정책과 대조하기",
    "ok": true
   },
   {
    "t": "Change the team's upload steps so names are removed after Claude summarizes the forms and before reports are shared.",
    "ko": "Claude가 양식을 요약한 뒤, 보고서를 공유하기 전에 이름을 지우도록 팀의 업로드 절차 바꾸기"
   },
   {
    "t": "Change the team's upload steps so names and other identifying details are removed before the forms reach Claude.",
    "ko": "양식이 Claude에 들어가기 전에 이름과 다른 식별 정보를 지우도록 팀의 업로드 절차 바꾸기",
    "ok": true
   },
   {
    "t": "Review the Project workflow against last year's approved policy, since that review already covered trainee names.",
    "ko": "작년 검토에서 교육생 이름을 이미 다뤘으므로 프로젝트 업무 흐름을 작년에 승인된 정책과 대조하기"
   }
  ],
  "explain": {
   "good": "정책이 바뀌면 준수 여부도 바뀌므로 기존 업무 흐름을 개정된 정책과 다시 대조해야 함. 개정 정책은 AI에 쓰기 전 비식별 처리를 요구하므로, 이름은 양식이 Claude에 들어가기 전에 지워야 함.",
   "wrongs": [
    "<b>A:</b> 통제 수단이 <b>Claude에게 한 지시</b>임. 출력에서 이름이 빠져도 이름이 든 양식은 그대로 전송됨.",
    "<b>C:</b> 이름을 지우는 시점이 <b>요약 후</b>임. Claude에 들어가기 전에 처리하라는 개정 정책에 어긋남.",
    "<b>E:</b> 대조 기준이 <b>작년 정책</b>임. 지난 분기의 준수가 지금의 준수를 보장하지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "개정 정책이 요구하는 처리 시점과 지침 한 줄이 실제로 막는 것을 비교해 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "6.3",
  "q": "A product marketer at a fintech app, Chloe, asks Claude: \"Using this survey data, explain why older customers struggle with our app.\" Claude returns five confident reasons, all supporting the premise. No one has checked the usage data by age group yet, and the findings are headed into a product roadmap proposal next week. What is the MOST appropriate next step?",
  "ko": "핀테크 앱의 제품 마케터 Chloe가 Claude에게 \"이 설문 데이터로 나이 많은 고객이 우리 앱을 어려워하는 이유를 설명해 줘\"라고 요청함. Claude는 전제를 뒷받침하는 이유 다섯 가지를 확신 있게 내놓음. 연령대별 사용 데이터는 아직 아무도 확인하지 않았고, 결과는 다음 주 제품 로드맵 제안서에 들어갈 예정임. 다음 단계로 가장 적절한 것은 무엇인가?",
  "opts": [
   {
    "t": "Rephrase the request without the built-in conclusion, and check whether usage data actually differs by age group.",
    "ko": "결론을 정해 둔 부분을 빼고 요청을 고친 뒤, 사용 데이터가 실제로 연령대별로 다른지 확인하기",
    "ok": true
   },
   {
    "t": "Rephrase the request to ask for more reasons older customers struggle, and check those reasons against usage data.",
    "ko": "나이 많은 고객이 어려워하는 이유를 더 묻도록 요청을 고치고, 그 이유를 사용 데이터와 대조하기"
   },
   {
    "t": "Rephrase the request without the built-in conclusion, and ask Claude whether it is confident that age actually matters.",
    "ko": "결론을 정해 둔 부분을 빼고 요청을 고친 뒤, 나이가 실제로 영향을 주는지 Claude에게 확신하는지 묻기"
   },
   {
    "t": "Keep the request with the built-in conclusion, and check whether outside studies actually support it.",
    "ko": "결론을 정해 둔 요청은 그대로 두고, 외부 연구가 그 결론을 실제로 뒷받침하는지 확인하기"
   }
  ],
  "explain": {
   "good": "질문이 \"나이 많은 고객이 어려워한다\"는 결론을 미리 정해서 Claude가 그 전제를 따라감. 전제 없는 질문으로 바꾸고, 연령대 사이에 실제 차이가 있는지 데이터로 먼저 확인해야 함.",
   "wrongs": [
    "<b>B:</b> 고친 요청에도 <b>같은 전제</b>가 남음. 이유를 더 모아도 연령대 사이에 차이가 실제로 있는지는 확인되지 않음.",
    "<b>C:</b> 질문은 고쳤지만 확인 수단이 <b>Claude의 확신</b>임. Claude의 자기 평가는 정확성의 근거가 아니고, 데이터 확인이 빠짐.",
    "<b>D:</b> 전제를 그대로 두고 뒷받침할 자료만 찾음. 편향된 질문의 틀이 바뀌지 않고, 자기 회사 사용 데이터도 확인하지 않음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "요청 문장 자체에 이미 들어 있는 결론이 무엇인지 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "6.3",
  "q": "A city tourism board's social media team plans a campaign of first-person posts in which \"local residents\" share their favorite spots. To save time, the team wants Claude to write all 30 posts and publish them under resident-style names, with no real residents involved. The campaign manager likes the drafts and wants to launch next week. Which approach is MOST appropriate?",
  "ko": "시 관광청 소셜 미디어팀이 \"지역 주민\"이 좋아하는 장소를 1인칭으로 소개하는 게시물 캠페인을 계획함. 시간을 아끼려고 실제 주민 없이 Claude가 게시물 30개를 모두 쓰고 주민처럼 보이는 이름으로 올리려 함. 캠페인 책임자는 초안이 마음에 들어 다음 주에 시작하고 싶어 함. 가장 적절한 방식은 무엇인가?",
  "opts": [
   {
    "t": "Use real residents' names with their consent, and publish the Claude-written posts as their first-person stories.",
    "ko": "실제 주민의 동의를 받아 이름을 쓰고, Claude가 쓴 게시물을 그들의 1인칭 이야기로 올리기"
   },
   {
    "t": "Use real residents' words with their consent, or publish the posts openly as the tourism board's own content.",
    "ko": "동의를 받은 실제 주민의 말을 쓰거나, 게시물을 관광청이 만든 콘텐츠로 밝혀 올리기",
    "ok": true
   },
   {
    "t": "Use real residents' words with their consent for the five best posts, and publish the other 25 under resident-style names.",
    "ko": "가장 좋은 게시물 5개만 동의를 받은 실제 주민의 말로 쓰고, 나머지 25개는 주민처럼 보이는 이름으로 올리기"
   },
   {
    "t": "Publish the posts under resident-style names, and keep each one vague so that no real person can be identified.",
    "ko": "주민처럼 보이는 이름으로 올리되, 실제 인물이 특정되지 않도록 각 게시물을 모호하게 쓰기"
   }
  ],
  "explain": {
   "good": "AI가 쓴 글을 실제 인물의 말이나 경험담처럼 제시하는 것은 투명성에 어긋남. 실제 주민의 말을 동의를 받아 쓰거나, 관광청의 콘텐츠라고 밝히면 같은 목적을 지킬 수 있음.",
   "wrongs": [
    "<b>A:</b> 이름은 실제 주민이지만 <b>글은 Claude가 쓴 것</b>임. AI가 쓴 글을 실제 인물의 경험담처럼 제시하는 문제는 그대로임.",
    "<b>C:</b> 동의를 받은 실제 주민의 말은 <b>5개뿐</b>임. 나머지 25개는 여전히 존재하지 않는 주민의 경험담처럼 제시됨.",
    "<b>D:</b> 특정 인물을 피해도 존재하지 않는 주민의 경험담처럼 제시하는 문제는 그대로임."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "게시물이 누구의 말이나 경험처럼 보이는지, 그것이 사실인지 볼 것."
 },
 {
  "lvl": "기초",
  "ts": "6.3",
  "q": "An internal communications specialist, Patrick, wants Claude to summarize employee interview transcripts for a newsletter feature. The transcripts include names, departments, and personal experiences. The company's AI policy says customer personal data may be used only in approved tools, but it says nothing about employee interviews. The feature is due in two weeks, and Patrick's manager suggests that he \"use common sense\" and keep going. What should Patrick do?",
  "ko": "사내 커뮤니케이션 담당자 Patrick이 사보 기사에 쓰려고 직원 인터뷰 녹취록을 Claude로 요약하려 함. 녹취록에는 이름, 부서, 개인 경험이 들어 있음. 회사 AI 정책은 고객 개인정보를 승인된 도구에서만 쓰라고 정하지만, 직원 인터뷰에 대해서는 아무 말이 없음. 기사 마감은 2주 뒤이고, 관리자는 \"상식선에서\" 판단해 계속 진행하라고 말함. Patrick은 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Ask the policy owner whether employee interviews fall under the rule, and upload the transcripts while waiting for a reply.",
    "ko": "직원 인터뷰가 그 조항에 해당하는지 정책 담당자에게 묻고, 답을 기다리는 동안 녹취록을 올리기"
   },
   {
    "t": "Decide that the customer data rule does not cover employee interviews, and upload the transcripts since staff consented.",
    "ko": "고객 데이터 조항은 직원 인터뷰에 해당하지 않는다고 스스로 판단하고, 직원이 동의했으니 녹취록을 올리기"
   },
   {
    "t": "Ask the policy owner whether employee interviews fall under the rule, and pause all newsletter work with Claude until it is rewritten.",
    "ko": "직원 인터뷰가 그 조항에 해당하는지 정책 담당자에게 묻고, 정책이 다시 쓰일 때까지 사보 업무 전체에서 Claude 사용을 멈추기"
   },
   {
    "t": "Ask the policy owner whether employee interviews fall under the rule, and hold the identifiable transcripts until they reply.",
    "ko": "직원 인터뷰가 그 조항에 해당하는지 정책 담당자에게 묻고, 답이 올 때까지 식별 가능한 녹취록은 올리지 않기",
    "ok": true
   }
  ],
  "explain": {
   "good": "정책에 이 상황을 다루는 조항이 없는 정책 공백임. 혼자 해석하지 않고 거버넌스 담당에게 묻고, 답이 올 때까지 식별 가능한 녹취록은 올리지 않는 보수적인 임시 조치를 함.",
   "wrongs": [
    "<b>A:</b> 업로드 시점이 <b>답을 받기 전</b>임. 문의한 의미가 없어지고 식별 정보가 이미 공유됨.",
    "<b>B:</b> 조항이 없는 상황을 <b>혼자 해석</b>함. 근거 없는 판단으로 데이터가 나감.",
    "<b>C:</b> 문의한 다음 조치가 <b>사보 업무 전체 중단</b>임. 식별 가능한 녹취록만 보류하면 되는데 진행할 수 있는 다른 업무까지 포기함."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "정책에 조항이 있는데 모르는 상황인지, 조항 자체가 없는 상황인지 구분해 볼 것."
 },
 {
  "lvl": "실전",
  "ts": "6.3",
  "multi": 2,
  "q": "A monthly usage review finds that three members of an accounting team uploaded client files through personal Claude accounts. The company's AI policy already lists the approved enterprise workspace for client data. The three say they did not know the approved workspace existed, and that signing in to it takes several extra steps. The team lead must respond this week. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "월간 사용 점검에서 회계팀 세 명이 개인 Claude 계정으로 고객 파일을 올린 사실이 드러남. 회사 AI 정책에는 이미 고객 데이터용으로 승인된 기업 워크스페이스가 명시되어 있음. 세 사람은 승인된 워크스페이스가 있는 줄 몰랐고, 로그인에 추가 단계가 여러 개 필요하다고 말함. 팀장은 이번 주에 대응해야 함. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Tell the team about the approved workspace, and issue formal warnings to the three members who used personal accounts.",
    "ko": "팀에 승인된 워크스페이스를 알리고, 개인 계정을 쓴 세 명에게 공식 경고하기"
   },
   {
    "t": "Tell the team about the approved workspace, and add it to the team's onboarding materials and pre-task checklist.",
    "ko": "팀에 승인된 워크스페이스를 알리고, 팀의 신규 입사자 자료와 업무 전 점검표에 넣기",
    "ok": true
   },
   {
    "t": "Recirculate the current policy document to the team, and ask each member to sign it again with no other changes.",
    "ko": "현재 정책 문서를 팀에 다시 배포하고, 다른 변경 없이 각자 다시 서명하게 하기"
   },
   {
    "t": "Work with IT to reduce the extra sign-in steps so the approved workspace becomes the easiest default for the team.",
    "ko": "IT와 함께 추가 로그인 단계를 줄여 승인된 워크스페이스를 팀의 가장 쉬운 기본값으로 만들기",
    "ok": true
   },
   {
    "t": "Work with IT to block Claude for the whole team until the approved workspace becomes the easiest default.",
    "ko": "승인된 워크스페이스가 가장 쉬운 기본값이 될 때까지 IT와 함께 팀 전체의 Claude 사용을 막기"
   }
  ],
  "explain": {
   "good": "조항은 있는데 몰랐으므로 교육 공백임. 안내와 점검표로 알리고, 로그인 불편이라는 구조 원인도 함께 고쳐 승인 경로를 가장 쉬운 기본값으로 만들어야 반복되지 않음.",
   "wrongs": [
    "<b>A:</b> 안내 다음 조치가 <b>공식 경고</b>임. 악의 없는 이탈에 개인 징계로 대응하면 원인이 남음.",
    "<b>C:</b> 몰라서 생긴 이탈은 문서를 다시 받아도 행동이 바뀌지 않음. 불편한 로그인도 그대로임.",
    "<b>E:</b> IT와 하는 일이 <b>팀 전체 차단</b>임. 전면 금지는 원인을 고치지 않고 업무만 멈춤."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "세 사람이 말한 두 가지 이유를 각각 무엇으로 고칠지 볼 것."
 }
]));
