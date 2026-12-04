/* D2 추가 문항 풀 */
window.CCAO_EXTRA.push(...([
 {
  "ts": "2.1",
  "lvl": "기초",
  "q": "Tomás, a program manager at a youth nonprofit, asks Claude to draft the outcomes section of a grant report from his uploaded program data. The draft says 'participant engagement improved significantly' and 'we recommend expanding to three new cities,' but gives no time period, measure, or data behind either statement. The report goes to the funder next week. What is the MOST appropriate next step?",
  "ko": "청소년 비영리단체의 프로그램 매니저 토마스가 직접 올린 사업 데이터로 보조금 보고서의 성과 부분 초안을 Claude에게 요청했음. 초안에는 “참여도가 크게 향상됐다”와 “세 개 도시로 확대를 권고한다”는 문장이 있음. 그런데 두 문장 모두 기간, 측정 기준, 근거 데이터가 없음. 보고서는 다음 주 후원 기관에 전달됨. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Shorten the section to a single sentence so that fewer of its statements could turn out to be wrong in the funder's eyes.",
    "ko": "틀릴 수 있는 문장이 줄도록 성과 부분을 한 문장으로 줄이기"
   },
   {
    "t": "Tie each claim to specific figures and periods that Claude suggests, and keep any claim that sounds reasonable to him.",
    "ko": "주장마다 Claude가 제안한 수치와 기간을 연결하고 그럴듯하게 들리는 주장은 남기기"
   },
   {
    "t": "Tie each claim to specific figures and periods from his program data, and cut any claim that the data cannot support.",
    "ko": "주장마다 사업 데이터의 구체적인 수치와 기간을 연결하고 데이터로 뒷받침되지 않는 주장은 빼기",
    "ok": true
   },
   {
    "t": "Tie the engagement claim to figures and periods from his data, and keep the expansion recommendation without any change.",
    "ko": "참여도 주장에만 데이터의 수치와 기간을 연결하고 확대 권고는 바꾸지 않고 그대로 두기"
   }
  ],
  "explain": {
   "good": "단위와 기간 없는 숫자, 근거 없는 권고는 전문 기준을 통과하지 못함. 후원 기관에 가는 외부 문서이므로 주장과 권고마다 담당자의 사업 데이터를 연결하고, 데이터로 뒷받침되지 않는 것은 빼야 함.",
   "wrongs": [
    "<b>A:</b> 문장을 줄여도 남은 문장에 근거가 없으면 같은 문제가 남고, 성과 보고에 필요한 내용까지 잃음.",
    "<b>B:</b> 수치를 내놓는 주체가 <b>Claude</b>임. 담당자 데이터에 없는 수치는 조작된 구체 정보일 수 있음.",
    "<b>D:</b> 확인 범위가 <b>참여도 주장뿐</b>임. 확대 권고도 근거 데이터가 없는 상태로 남음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "주장과 권고마다 무엇이 근거가 되어야 하고 그 근거를 누가 내놓는지 볼 것."
 },
 {
  "ts": "2.1",
  "lvl": "실전",
  "q": "Ayesha, an operations manager, receives two Claude outputs on the same afternoon: a list of activity ideas for the team's internal offsite, and a summary of a vendor's service agreement that the legal team will rely on when negotiating renewal terms next week. She is short on time and plans to give both outputs the same quick read before passing them on. What is the MOST appropriate approach?",
  "ko": "운영 매니저 아예샤가 같은 날 오후 Claude 결과물 두 개를 받았음. 하나는 팀 내부 워크숍 활동 아이디어 목록이고, 다른 하나는 법무팀이 다음 주 갱신 조건 협상에서 근거로 삼을 업체 서비스 계약 요약임. 시간이 부족해서 둘 다 같은 방식으로 빠르게 읽고 넘기려 함. 가장 적절한 방법은 무엇인가?",
  "opts": [
   {
    "t": "Give both outputs the same light check, since both came from the same Project with the same standing instructions.",
    "ko": "같은 지침의 같은 프로젝트에서 나왔으므로 두 결과물 모두 가볍게 확인하기"
   },
   {
    "t": "Give the offsite ideas a light check, and verify every term in the agreement summary against the actual contract.",
    "ko": "워크숍 아이디어는 가볍게 확인하고, 계약 요약은 모든 조건을 실제 계약서와 대조하기",
    "ok": true
   },
   {
    "t": "Give the offsite ideas the same full check, and verify every term in the agreement summary against the actual contract.",
    "ko": "워크숍 아이디어도 똑같이 꼼꼼하게 확인하고, 계약 요약은 모든 조건을 실제 계약서와 대조하기"
   },
   {
    "t": "Give the offsite ideas a light check, and verify only the terms that Claude flags as uncertain in the agreement summary.",
    "ko": "워크숍 아이디어는 가볍게 확인하고, 계약 요약은 Claude가 불확실하다고 표시한 조건만 확인하기"
   }
  ],
  "explain": {
   "good": "검토 깊이는 위험도에 맞춰야 함. 법무팀이 협상 근거로 쓸 계약 요약은 모든 조건을 원문과 대조해야 함. 그런데 내부 워크숍 아이디어는 가볍게 보면 충분함. 두 종류에 같은 수준을 적용하는 것이 문제임.",
   "wrongs": [
    "<b>A:</b> 같은 프로젝트에서 나왔다는 사실은 결과물의 위험도를 바꾸지 않음. 협상 근거 자료의 오류가 그대로 넘어감.",
    "<b>C:</b> 아이디어 목록의 검토 깊이가 <b>계약 요약과 같은 수준</b>임. 저위험 내부 자료에 지나친 검증을 적용해 아낀 시간을 잃음.",
    "<b>D:</b> 계약 요약의 확인 범위를 <b>Claude가 표시한 조건</b>으로 정함. Claude의 확신 표시는 정확성의 증거가 아님. 확신 표시가 없는 곳의 오류를 놓침."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "두 결과물이 틀렸을 때 생기는 일이 얼마나 다른지 볼 것."
 },
 {
  "ts": "2.2",
  "lvl": "기초",
  "q": "Hyun-woo, a UX researcher, asks Claude to summarize 24 customer interviews for the product team. Eight of the interviews were with customers over 60. The summary's five key themes all come from younger users, and the older customers' complaints about small text and hard-to-find buttons appear only as 'a few users had other concerns.' He asks Claude whether the summary is balanced, and Claude says it is. What should he do next?",
  "ko": "UX 리서처 현우가 고객 인터뷰 24건을 제품팀용으로 요약해 달라고 Claude에게 요청했음. 그중 8건은 60세 이상 고객이었음. 요약의 핵심 주제 다섯 개는 모두 젊은 사용자에게서 나왔고, 나이 든 고객이 말한 작은 글씨와 찾기 어려운 버튼 불만은 “일부 사용자는 다른 우려도 있었음” 한 줄로만 처리됐음. 요약이 균형 잡혔는지 묻자 Claude는 그렇다고 답했음. 다음에 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Compare the summary with the interview breakdown, ask for themes by age group, and review the wording himself.",
    "ko": "요약을 인터뷰 구성과 비교하고, 연령대별 주제를 요청하고, 표현은 직접 검토하기",
    "ok": true
   },
   {
    "t": "Accept Claude's answer that the summary is balanced, and share it with the product team as it is written.",
    "ko": "요약이 균형 잡혔다는 Claude의 답을 받아들이고 쓰인 그대로 제품팀에 공유하기"
   },
   {
    "t": "Compare the summary with the interview breakdown, ask for themes by age group, and let Claude finalize the wording.",
    "ko": "요약을 인터뷰 구성과 비교하고, 연령대별 주제를 요청한 뒤 표현은 Claude가 마무리하게 하기"
   },
   {
    "t": "Compare the summary with the interview breakdown, then remove all age references so the team focuses on themes.",
    "ko": "요약을 인터뷰 구성과 비교한 뒤 팀이 주제에 집중하도록 연령 언급을 모두 빼기"
   }
  ],
  "explain": {
   "good": "인터뷰의 3분의 1이 60세 이상인데 주요 주제에 하나도 없으므로 편향 신호임. 원자료의 응답 분포와 요약의 인용 분포를 비교하고, 집단별로 나눠 다시 요약하게 하고, 표현은 사람이 검토해야 함.",
   "wrongs": [
    "<b>B:</b> 같은 모델의 자기 평가는 편향 점검이 아님. 원자료 분포와 직접 비교해야 함.",
    "<b>C:</b> 표현을 마무리하는 주체가 <b>Claude</b>임. 치우친 표현이 Claude가 문장을 만드는 방식에서 생길 수 있어 사람이 검토해야 함.",
    "<b>D:</b> 다음 단계가 <b>연령 언급 삭제</b>임. 나이 든 고객의 불만이 더 보이지 않게 되어 치우침이 그대로 남음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "인터뷰 구성과 요약에서 다뤄진 비중을 비교해 볼 것."
 },
 {
  "ts": "2.2",
  "lvl": "실전",
  "q": "Chloe, a communications lead, is preparing her CEO's keynote for an industry conference that will be livestreamed. Claude's draft includes a quotation attributed to a well-known economist and a statistic from 'a recent survey by a major consulting firm.' Chloe did not provide either source, and Claude was not using web search. The CEO wants the final text by tomorrow morning. What is the MOST appropriate action?",
  "ko": "커뮤니케이션 리드 클로이가 생중계되는 업계 콘퍼런스의 CEO 기조연설문을 준비하고 있음. Claude 초안에는 유명 경제학자의 인용문과 “대형 컨설팅사의 최근 설문”에서 나온 통계가 들어 있음. 두 출처 모두 클로이가 제공하지 않았고, Claude는 웹 검색을 쓰지 않았음. CEO는 내일 아침까지 최종본을 원함. 가장 적절한 조치는 무엇인가?",
  "opts": [
   {
    "t": "Locate the original sources for the quote and the statistic by asking Claude for links, and keep each item that comes with one.",
    "ko": "Claude에게 링크를 달라고 해서 인용문과 통계의 원출처를 찾고, 링크가 붙어 나온 항목은 남기기"
   },
   {
    "t": "Locate the original source for the statistic herself, and replace the quote with a paraphrase that she does not need to trace.",
    "ko": "통계의 원출처만 직접 찾고, 인용문은 추적할 필요가 없도록 풀어 쓴 문장으로 바꾸기"
   },
   {
    "t": "Locate the original sources for the quote and the statistic herself, and remove or replace anything that she cannot trace.",
    "ko": "인용문과 통계의 원출처를 직접 찾고, 추적할 수 없는 것은 빼거나 바꾸기",
    "ok": true
   },
   {
    "t": "Keep both items, since famous quotations and consulting surveys are widely repeated and easy for an audience to accept.",
    "ko": "유명한 인용문과 컨설팅 설문은 널리 쓰이고 청중이 받아들이기 쉬우므로 둘 다 남기기"
   }
  ],
  "explain": {
   "good": "실존 인물의 발언 인용과 출처 없는 통계는 조작된 구체 정보의 대표 신호임. 생중계 연설은 되돌릴 수 없는 외부 발언이므로 원문을 직접 찾아 확인하고, 추적되지 않는 것은 빼거나 확인된 자료로 바꿔야 함.",
   "wrongs": [
    "<b>A:</b> 링크를 내놓는 주체가 <b>Claude</b>이고 담당자가 열어 보지 않음. 웹 검색 없이 기억으로 만든 링크도 지어낸 것일 수 있음.",
    "<b>B:</b> 확인 범위가 <b>통계뿐</b>임. 인용문을 풀어 써도 근거가 없는 상태는 그대로이고 겉모습만 바뀜.",
    "<b>D:</b> 널리 쓰인다는 인상은 출처 확인이 아님. 생중계에서 틀린 인용이 나가면 되돌릴 수 없음."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "두 출처를 누가 제공했는지, 연설이 어떤 자리에서 나가는지 볼 것."
 },
 {
  "ts": "2.2",
  "lvl": "기초",
  "q": "Fatima, an HR operations specialist, used code execution to total overtime hours by department from a timesheet export. Most totals look reasonable, but the warehouse department's total is about double what she expected from last quarter's figures, and nothing unusual happened there this quarter. The totals will be shared with department heads next week and used to plan staffing. What should she do FIRST?",
  "ko": "HR 운영 담당 파티마가 근태 기록 파일로 부서별 초과 근무 시간 합계를 코드 실행으로 계산했음. 대부분의 합계는 그럴듯함. 그런데 물류 부서 합계가 지난 분기 수치로 예상한 값의 약 두 배이고 이번 분기에 그 부서에 특별한 일은 없었음. 합계는 다음 주 부서장들에게 공유되고 인력 계획에 쓰임. 가장 먼저 무엇을 해야 하는가?",
  "opts": [
   {
    "t": "Check how that total was calculated, including which columns and filters were used and whether any rows were duplicated.",
    "ko": "그 합계의 계산 방식을 확인하기. 어떤 열과 조건을 썼는지, 중복된 행이 있는지 포함",
    "ok": true
   },
   {
    "t": "Check how that total was calculated by asking Claude whether its columns and filters were right, and accept its answer.",
    "ko": "Claude에게 열과 조건이 맞았는지 물어 그 합계의 계산을 확인하고 그 답을 받아들이기"
   },
   {
    "t": "Accept the total as it is, since a result produced by running code is reliable in a way that a prose answer never can be.",
    "ko": "코드로 실행한 결과는 글로 쓴 답과 달리 믿을 수 있으므로 합계를 그대로 받아들이기"
   },
   {
    "t": "Check how that total was calculated by rerunning the same code on the same columns and filters, and report the average.",
    "ko": "같은 열과 조건으로 같은 코드를 다시 실행해 그 합계의 계산을 확인하고 평균을 보고하기"
   }
  ],
  "explain": {
   "good": "코드 실행 결과는 다시 읽고 확인할 수 있다는 장점이 있음. 다만 코드도 Claude가 써서 논리 오류가 있을 수 있음. 한 부서만 튀는 값이면 사용한 열, 적용한 조건, 중복 행처럼 계산 기준부터 확인해야 함.",
   "wrongs": [
    "<b>B:</b> 계산 기준이 맞는지 판단하는 주체가 <b>Claude 자신</b>임. 사용한 열과 조건, 중복 행은 사람이 직접 확인해야 함.",
    "<b>C:</b> 코드로 계산했다는 사실이 계산 논리가 맞다는 보장은 아님.",
    "<b>D:</b> 확인 수단이 <b>같은 코드 반복 실행</b>임. 계산 기준이 틀렸다면 몇 번을 돌려도 같은 틀린 값이 나옴."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "코드로 계산한 결과에서도 여전히 확인해야 하는 것이 무엇인지 볼 것."
 },
 {
  "ts": "2.2",
  "lvl": "실전",
  "multi": 2,
  "q": "Isabel, a consultant, asks Claude to estimate the size of the domestic pet insurance market for a client proposal. She asks the same question three times in separate chats and gets three different figures, each stated confidently. The proposal is due to the client on Thursday, and the market size will appear on the opening slide. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "컨설턴트 이사벨이 고객 제안서에 쓸 국내 반려동물 보험 시장 규모를 Claude에게 추정해 달라고 했음. 별도의 대화에서 같은 질문을 세 번 했고, 매번 확신 있는 어조로 서로 다른 수치 세 개를 받았음. 제안서는 목요일까지 고객에게 가고, 시장 규모는 첫 슬라이드에 들어감. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Treat the disagreement among the three figures as a sign that the market size is a weak point that must be checked.",
    "ko": "세 수치가 갈린다는 것을 시장 규모가 확인이 필요한 약한 지점이라는 신호로 보기",
    "ok": true
   },
   {
    "t": "Base the figure on the answer Claude says it is most confident in, and cite that answer on the opening slide.",
    "ko": "Claude가 가장 확신한다고 한 답으로 수치를 정하고 첫 슬라이드에 그 답을 인용하기"
   },
   {
    "t": "Treat the disagreement as normal variation, and use the figure with the most decimal places as the most careful one.",
    "ko": "수치가 갈리는 것을 정상적인 차이로 보고 소수점 자리가 가장 많은 수치를 가장 신중한 값으로 쓰기"
   },
   {
    "t": "Base the figure on an authoritative source she has opened herself, and cite that source on the opening slide.",
    "ko": "직접 열어 본 공신력 있는 출처로 수치를 정하고 첫 슬라이드에 그 출처를 밝히기",
    "ok": true
   },
   {
    "t": "Base the figure on the average of the three answers, and cite Claude as the source on the opening slide.",
    "ko": "세 답의 평균으로 수치를 정하고 첫 슬라이드에 Claude를 출처로 밝히기"
   }
  ],
  "explain": {
   "good": "같은 요청의 결과가 실행마다 갈리는 곳은 환각 가능성이 큰 약한 지점임. 비교로 약한 지점을 찾은 뒤에는 그 지점을 원자료로 확인해야 함. 첫 슬라이드에 들어갈 수치이므로 직접 확인한 공신력 있는 출처로 정하고 출처를 밝혀야 함.",
   "wrongs": [
    "<b>B:</b> 수치를 정하는 기준이 <b>Claude의 확신도</b>임. 확신도는 정확성의 증거가 아님.",
    "<b>C:</b> 결과가 갈리는 것은 약한 지점의 신호이고, 정밀함은 오히려 의심 신호임.",
    "<b>E:</b> 수치를 정하는 방법이 <b>세 답의 평균</b>임. 여러 답의 평균을 내는 것은 검증이 아님."
   ]
  },
  "principle": "원칙 ② 내보내기 전 검증",
  "hint": "답이 갈린다는 사실이 무엇을 알려 주고 최종 수치는 무엇으로 정해야 하는지 볼 것."
 },
 {
  "ts": "2.3",
  "lvl": "기초",
  "q": "Gemma, a team lead at a marketing agency, is writing a review rule after a client presentation went out with a wrong growth figure that Claude had produced. She wants a rule that will actually prevent a repeat without slowing down the team's low-risk internal work, such as brainstorms and meeting notes. Which version of the rule is MOST effective?",
  "ko": "마케팅 대행사 팀장 젬마가 Claude가 만든 틀린 성장률 수치가 고객 발표 자료에 들어가 나간 뒤 검토 규칙을 쓰고 있음. 브레인스토밍이나 회의록 같은 저위험 내부 업무는 느려지지 않으면서 같은 일이 다시 생기지 않도록 실제로 작동하는 규칙을 원함. 가장 효과적인 규칙은 무엇인가?",
  "opts": [
   {
    "t": "Before any client deliverable is sent, someone on the team takes a look at it whenever they have some free time.",
    "ko": "고객 산출물을 보내기 전에 팀원 중 누군가 시간이 날 때 한 번 봄"
   },
   {
    "t": "Before any client deliverable is sent, Claude is asked twice to check its figures, client names, and commitments for errors.",
    "ko": "고객 산출물을 보내기 전에 Claude에게 수치, 고객명, 약속 문구의 오류를 두 번 점검하게 함"
   },
   {
    "t": "Before any output is used, including internal notes and brainstorms, the department director checks it against all source files.",
    "ko": "내부 메모와 브레인스토밍을 포함해 모든 결과물을 쓰기 전에 본부장이 원본 파일과 대조함"
   },
   {
    "t": "Before any client deliverable is sent, the account lead checks its figures, client names, and commitments against source files.",
    "ko": "고객 산출물을 보내기 전에 담당 어카운트 리드가 수치, 고객명, 약속 문구를 원본 파일과 대조함",
    "ok": true
   }
  ],
  "explain": {
   "good": "쓸모 있는 검토 규칙에는 누가(책임 있는 역할), 무엇을(잡아야 할 위험), 언제(사용 전)가 들어감. 정답은 대상을 고객 산출물로 좁혀 저위험 내부 업무를 느리게 하지 않음.",
   "wrongs": [
    "<b>A:</b> 검토자가 <b>정해지지 않은 누군가</b>이고 시점도 시간이 날 때임. 검토자가 실제로 정해지지 않으면 검토 단계는 작동하지 않음.",
    "<b>B:</b> 점검하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 점검은 책임 있는 검토가 아님.",
    "<b>C:</b> 대상 범위가 <b>모든 결과물</b>임. 저위험 내부 초안까지 결재에 올려 Claude로 아낀 시간을 다 씀."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "규칙에 누가, 무엇을, 언제가 모두 들어 있고 대상 범위가 맞는지 볼 것."
 },
 {
  "ts": "2.3",
  "lvl": "실전",
  "q": "Ben, an event planner, is deciding whether to cancel an outdoor festival because a major storm is forecast. He asked Claude to summarize the venue contract's cancellation terms, and the summary lists clause numbers and penalty amounts. Cancelling would cost the company a large fee that cannot be recovered, and the decision must be made within two days. What is the MOST appropriate next step?",
  "ko": "행사 기획자 벤이 큰 폭풍 예보 때문에 야외 축제를 취소할지 정해야 함. Claude에게 장소 계약서의 취소 조건을 요약해 달라고 했고, 요약에는 조항 번호와 위약금 액수가 들어 있음. 취소하면 돌려받을 수 없는 큰 비용이 들고, 결정은 이틀 안에 내려야 함. 가장 적절한 다음 조치는 무엇인가?",
  "opts": [
   {
    "t": "Make the decision from the summary, since it cites specific clause numbers that point to the actual contract.",
    "ko": "요약에 실제 계약서를 가리키는 조항 번호가 있으므로 요약을 근거로 결정하기"
   },
   {
    "t": "Have the contract owner or a legal reviewer confirm the cancellation terms in the actual contract before deciding.",
    "ko": "결정하기 전에 계약 책임자나 법무 검토자가 실제 계약서에서 취소 조건을 확인하게 하기",
    "ok": true
   },
   {
    "t": "Have Claude reread the actual contract and confirm the cancellation terms in its own summary before deciding.",
    "ko": "결정하기 전에 Claude가 실제 계약서를 다시 읽고 자신의 요약에 있는 취소 조건을 확인하게 하기"
   },
   {
    "t": "Have the contract owner or a legal reviewer confirm the cancellation terms in the actual contract after cancelling.",
    "ko": "취소한 뒤에 계약 책임자나 법무 검토자가 실제 계약서에서 취소 조건을 확인하게 하기"
   }
  ],
  "explain": {
   "good": "돌려받을 수 없는 큰 비용이 걸린 되돌릴 수 없는 결정이고 계약 문구 해석이 필요함. Claude 요약은 참고용 초안으로 두고, 계약 책임자나 법무 검토자가 결정 전에 원문에서 조건을 확인해야 함. 이틀이면 그 확인을 할 시간이 있음.",
   "wrongs": [
    "<b>A:</b> 조항 번호가 붙어 있다는 사실은 내용이 맞다는 증거가 아님. 원문과 대조해야 함.",
    "<b>C:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 모델이 다시 읽어도 외부 기준으로 확인한 것이 아님.",
    "<b>D:</b> 확인 시점이 <b>취소한 뒤</b>임. 되돌릴 수 없는 결정을 내린 다음의 확인은 검토가 되지 않음."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "결정을 되돌릴 수 있는지와 확인하는 사람이 누구인지 볼 것."
 },
 {
  "ts": "2.4",
  "lvl": "기초",
  "q": "Owen, a volunteer coordinator at a nonprofit, has a draft of the monthly volunteer newsletter from Claude, and he has already checked its facts against the event schedule. Almost every sentence includes hedges such as 'may possibly,' 'in some cases it could be said,' and 'to a certain extent,' which makes the main points hard to find. Only one item, the date of the spring cleanup day, is genuinely still unconfirmed. Which edit is MOST appropriate?",
  "ko": "비영리단체 자원봉사 코디네이터 오언이 Claude로 만든 월간 자원봉사자 소식지 초안을 받았고, 사실은 이미 행사 일정표와 대조했음. 거의 모든 문장에 “어쩌면 ~일 수도”, “경우에 따라 ~라고 볼 수도”, “어느 정도는” 같은 단서 표현이 들어 있어 요점을 찾기 어려움. 실제로 아직 확정되지 않은 것은 봄맞이 청소 행사 날짜 하나뿐임. 가장 적절한 편집은 무엇인가?",
  "opts": [
   {
    "t": "Rewrite the newsletter in a more formal register so that it sounds more official and authoritative to volunteers.",
    "ko": "자원봉사자에게 더 공식적이고 권위 있게 들리도록 소식지를 더 격식 있는 문체로 다시 쓰기"
   },
   {
    "t": "Cut the unnecessary hedges and repetition, and keep the facts and the one uncertainty that is real, the unconfirmed date.",
    "ko": "불필요한 단서 표현과 반복을 빼되, 사실과 실제로 불확실한 확정 전 날짜 하나는 그대로 남기기",
    "ok": true
   },
   {
    "t": "Cut every hedge and qualifier, including the one uncertainty that is real, so that each point in the newsletter sounds definite.",
    "ko": "실제로 불확실한 날짜를 포함해 모든 단서 표현을 빼서 소식지의 모든 내용이 단정적으로 들리게 하기"
   },
   {
    "t": "Cut the unnecessary hedges and repetition, and keep the facts, but add new statistics to back up each remaining point.",
    "ko": "불필요한 단서 표현과 반복을 빼고 사실은 남기되, 남은 내용마다 뒷받침할 새 통계를 넣기"
   }
  ],
  "explain": {
   "good": "명료성 편집은 군더더기, 반복, 지나친 단서를 빼서 한 번 읽고 요점이 보이게 하는 일임. 다만 실제로 확정되지 않은 날짜는 사실 그대로 불확실하다고 남겨야 정확성이 유지됨.",
   "wrongs": [
    "<b>A:</b> 격식을 높여도 단서 표현과 반복은 그대로라 요점이 여전히 묻힘.",
    "<b>C:</b> 빼는 범위가 <b>실제 불확실성까지</b>임. 확정되지 않은 날짜를 확정된 것처럼 쓰면 틀린 정보가 됨.",
    "<b>D:</b> 다음 단계로 <b>새 통계를 넣음</b>. 확인되지 않은 수치가 새로 들어와 다시 검증해야 할 거리가 생김."
   ]
  },
  "principle": "원칙 ⑥ 원인 진단 후 수정",
  "hint": "단서 표현 중 빼야 할 것과 남겨야 할 것을 구분할 것."
 },
 {
  "ts": "2.4",
  "lvl": "실전",
  "multi": 2,
  "q": "A university communications team must post a public FAQ for students and parents about a data incident in the campus housing system. Their prompt already includes the confirmed facts, the audience, the tone, and the topics to cover. Because the FAQ is sensitive and cannot be quietly taken back once it is posted, the team wants the best possible version. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "대학 홍보팀이 기숙사 시스템의 데이터 사고에 관해 학생과 학부모용 공개 FAQ를 올려야 함. 프롬프트에는 이미 확인된 사실, 청중, 어조, 다룰 주제가 들어 있음. 민감한 내용이고 한 번 올리면 조용히 되돌릴 수 없어서 가능한 한 가장 좋은 버전을 원함. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "After posting the chosen draft, have the responsible officer review it against the confirmed facts and fix any errors.",
    "ko": "고른 초안을 게시한 뒤 담당 책임자가 확인된 사실과 대조해 검토하고 오류를 고치게 하기"
   },
   {
    "t": "Generate several drafts and compare them against set criteria such as accuracy to the confirmed facts, clarity, and tone.",
    "ko": "초안을 여러 개 만들어 확인된 사실과의 일치, 명료성, 어조 같은 기준으로 비교하기",
    "ok": true
   },
   {
    "t": "After editing the chosen draft, have Claude review it against the confirmed facts, and post it if no issues are found.",
    "ko": "고른 초안을 편집한 뒤 Claude가 확인된 사실과 대조해 검토하게 하고 문제가 없으면 게시하기"
   },
   {
    "t": "Generate several drafts and choose the longest one, since it is likely to answer more of the questions that families will have.",
    "ko": "초안을 여러 개 만들어 가족들의 질문에 더 많이 답할 것 같은 가장 긴 초안을 고르기"
   },
   {
    "t": "After editing the chosen draft, have the responsible officer review it against the confirmed facts before posting.",
    "ko": "고른 초안을 편집한 뒤 게시하기 전에 담당 책임자가 확인된 사실과 대조해 검토하게 하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "프롬프트가 이미 충분히 구체적이고 품질이 중요하므로 초안 여러 개를 기준표로 비교하는 것이 맞음. 초안을 섞고 다듬는 과정에서 사실이 바뀔 수 있고, 공개되면 되돌리기 어려우므로 편집이 끝난 뒤 게시 전에 책임자가 확인해야 함.",
   "wrongs": [
    "<b>A:</b> 검토 시점이 <b>게시한 뒤</b>임. 공개 FAQ는 조용히 되돌릴 수 없어 사후 수정은 검토를 대신하지 못함.",
    "<b>C:</b> 검토하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 평가는 책임 있는 검토가 아님.",
    "<b>D:</b> 길이는 청중과 목적에서 나온 비교 기준이 아님."
   ]
  },
  "principle": "원칙 ⑤ 정책·사람 판단 우선",
  "hint": "초안을 고르는 기준과 게시 전 확인 단계를 함께 볼 것."
 },
 {
  "ts": "2.4",
  "lvl": "기초",
  "q": "Priscilla, a team lead, wants a rough sense of how many hours per week her eight-person team spends writing meeting notes. She will mention the number in an informal one-on-one with her manager about whether to try a new note-taking routine. No report, slide, or decision document will be produced, and the number will not be shared further. Which output is MOST appropriate?",
  "ko": "팀장 프리실라가 8명인 팀이 일주일에 회의록 작성에 쓰는 시간을 대략 알고 싶어 함. 새 회의록 작성 방식을 시도할지 상사와 편하게 이야기하는 일대일 면담에서 이 숫자를 언급할 예정임. 보고서, 슬라이드, 결정 문서는 만들지 않고 숫자를 다른 곳에 공유하지도 않음. 가장 적절한 결과물은 무엇인가?",
  "opts": [
   {
    "t": "A quick inline estimate in the chat, with its assumptions stated, then an Artifact dashboard tracking hours per person for months.",
    "ko": "가정을 밝힌 대화 속 빠른 추정에 더해 몇 달간 사람별 시간을 추적하는 아티팩트 대시보드"
   },
   {
    "t": "A code execution analysis of the team's full calendar export, checked by the finance team before the conversation.",
    "ko": "팀의 전체 일정 파일을 코드 실행으로 분석하고 면담 전에 재무팀이 검토한 결과"
   },
   {
    "t": "A quick inline estimate in the chat, with its assumptions left out, so that the number sounds firmer in the conversation.",
    "ko": "면담에서 숫자가 더 확실하게 들리도록 가정을 뺀 대화 속 빠른 추정"
   },
   {
    "t": "A quick inline estimate in the chat, with its assumptions stated, such as meetings per week and minutes per set of notes.",
    "ko": "주당 회의 수와 회의록 한 건에 드는 시간 같은 가정을 밝힌 대화 속 빠른 추정",
    "ok": true
   }
  ],
  "explain": {
   "good": "위험이 낮은 내부 대화에서 대략적인 규모만 가늠할 때는 글로 쓴 답도 쓸 수 있음. 정밀 계산의 이득이 작으므로 가정을 밝힌 대화 속 추정이 맞음. 가정이 보여야 상사와 숫자의 의미를 함께 따져 볼 수 있음.",
   "wrongs": [
    "<b>A:</b> 한 번 언급할 숫자에 몇 달짜리 추적 도구를 덧붙여 요청 범위를 넘음.",
    "<b>B:</b> 결정 문서에 들어가지 않는 대략적 숫자에 코드 실행과 재무팀 검토는 지나침.",
    "<b>C:</b> <b>가정을 뺌</b>. 추정치를 확정된 숫자처럼 보이게 해 판단을 잘못 이끌 수 있음."
   ]
  },
  "principle": "원칙 ③ 요구에 맞는 선택",
  "hint": "이 숫자가 어디에 쓰이고 얼마나 정밀해야 하는지 볼 것."
 },
 {
  "ts": "2.4",
  "lvl": "실전",
  "multi": 2,
  "q": "Kenji, a grants manager, runs a Claude Project whose knowledge base holds the 2023, 2024, and 2025 versions of a foundation's application guidelines. Recent drafts sometimes state eligibility rules that were dropped in 2025, and colleagues have already copied some of those drafts into live applications that are due to the foundation next month. Which TWO actions are MOST appropriate? (Select TWO.)",
  "ko": "보조금 매니저 켄지가 운영하는 Claude 프로젝트의 지식 기반에 한 재단 지원 지침의 2023, 2024, 2025년 버전이 모두 들어 있음. 최근 초안에 2025년에 없어진 자격 요건이 가끔 나오고, 동료들은 이미 그런 초안 일부를 다음 달 마감인 실제 지원서에 옮겨 적었음. 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
  "opts": [
   {
    "t": "Keep the superseded 2023 and 2024 guidelines in the knowledge base, and add an instruction so Claude prefers the 2025 version.",
    "ko": "대체된 2023, 2024년 지침을 지식 기반에 그대로 두고 2025년 버전을 우선하라는 지침을 추가하기"
   },
   {
    "t": "Switch the Project to a more capable model so that it can work out on its own which guideline version is current.",
    "ko": "어느 지침 버전이 최신인지 스스로 가려내도록 프로젝트를 더 상위 모델로 바꾸기"
   },
   {
    "t": "Check the eligibility statements only in drafts written from now on against the 2025 guidelines, leaving copied ones as they are.",
    "ko": "앞으로 쓰는 초안의 자격 요건 문장만 2025년 지침과 대조하고 이미 옮긴 것은 그대로 두기"
   },
   {
    "t": "Remove the superseded 2023 and 2024 guidelines from the knowledge base so that only the 2025 version remains.",
    "ko": "대체된 2023, 2024년 지침을 지식 기반에서 지워 2025년 버전만 남기기",
    "ok": true
   },
   {
    "t": "Check every eligibility statement in recent drafts, including ones copied into applications, against the 2025 guidelines.",
    "ko": "이미 지원서에 옮긴 것까지 포함해 최근 초안의 자격 요건 문장을 모두 2025년 지침과 대조하기",
    "ok": true
   }
  ],
  "explain": {
   "good": "지식 기반에 같은 문서의 여러 버전이 쌓이면 옛 버전 수치와 규칙이 인용됨. 대체된 버전을 지워 원인을 없애야 함. 이미 실제 지원서에 들어간 문장도 있으므로 그것까지 포함해 최신 지침과 대조해야 피해가 남지 않음.",
   "wrongs": [
    "<b>A:</b> 고치는 층이 <b>지침</b>임. 충돌하는 옛 버전이 지식 기반에 그대로 남아 같은 혼란이 다시 생길 수 있음.",
    "<b>B:</b> 원인이 입력 자료에 있어 모델을 바꿔도 해결되지 않음.",
    "<b>C:</b> 확인 범위가 <b>앞으로 쓰는 초안</b>뿐임. 이미 지원서에 옮긴 틀린 요건이 그대로 제출됨."
   ]
  },
  "principle": "원칙 ④ 반복 맥락의 설정화",
  "hint": "증상의 원인이 어느 층에 있는지와 이미 퍼진 오류가 어디까지인지 볼 것."
 }
]));
