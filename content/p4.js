/* PART 04: 업무 흐름 설계와 통합 (D4, 18%) */
window.CCAO.p4 = {
 "id": "p4",
 "lessons": [
  {
   "id": "p4c1",
   "ch": "CH 1",
   "obj": "4.1",
   "title": "요구 사항·사용 사례 분석",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 04 · 업무 흐름 설계와 통합",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D4 업무 흐름 설계와 통합<span class=\"en\">(Workflow Design and Integration)</span></li>\n        <li>주제: Claude를 팀 업무 흐름 안에 넣어 반복 운영하는 판단. 어느 단계를 Claude에게 맡기고 어느 단계를 사람이 맡을지</li>\n        <li>출제 비중: 18%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[요구 사항·사용 사례 분석|p4c1]]</td><td>결과물 전 과정 흐름<span class=\"en\">(End-to-End Deliverable Workflows)</span></td></tr>\n        <tr><td>CH 2</td><td>[[리서치·기획·프로세스 개선|p4c2]]</td><td>결과물 전 과정 흐름<span class=\"en\">(End-to-End Deliverable Workflows)</span></td></tr>\n        <tr><td>CH 3</td><td>[[전 과정 연결과 실행 계획|p4c3]]</td><td>결과물 전 과정 흐름<span class=\"en\">(End-to-End Deliverable Workflows)</span></td></tr>\n        <tr><td>CH 4</td><td>[[기존 업무 흐름 통합·재설계|p4c4]]</td><td>위임과 업무 흐름 재설계<span class=\"en\">(Delegation and Workflow Redesign)</span></td></tr>\n        <tr><td>CH 5</td><td>[[반복 업무 흐름 설계와 개선|p7c3]]</td><td>반복 업무 흐름 설계<span class=\"en\">(Repeatable Workflow Design)</span></td></tr>\n        <tr><td>CH 6</td><td>[[이해관계자 대상 가치·한계 설명|p4c5]]</td><td>Claude의 능력과 한계 설명<span class=\"en\">(Capability Communication)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황: 한 팀의 업무 흐름과 지금 생긴 일. 업무 흐름의 예\n          <ul>\n            <li>제안서 대응</li>\n            <li>인력 계획</li>\n            <li>계약 검토</li>\n            <li>온보딩</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>어느 단계를 Claude에게 맡길 것인가?<span class=\"en\">(Which step should be delegated to Claude?)</span></li>\n            <li>팀이 먼저 할 일은?<span class=\"en\">(What should the team do FIRST?)</span></li>\n            <li>이해관계자에게 어떻게 설명할 것인가?<span class=\"en\">(How should they explain it to stakeholders?)</span></li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>전체 자동화</li>\n            <li>앞 단계 성과를 근거로 다음 단계까지 맡기기</li>\n            <li>가장 강력한 모델로 교체</li>\n            <li>Claude 사용 전면 중단</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/workflow-integration-solution-design\" target=\"_blank\" rel=\"noopener\">모듈 4 업무 흐름 통합과 솔루션 설계<span class=\"en\">(Workflow Integration &amp; Solution Design)</span> ↗</a>, <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/troubleshooting-optimization\" target=\"_blank\" rel=\"noopener\">모듈 7 문제 해결과 최적화<span class=\"en\">(Troubleshooting &amp; Optimization)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 ⑤ 업무 적용 단계</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "요구 사항(requirement)과 사용 사례(use case)",
     "html": "<h4>① 두 개념</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>개념</th><th>뜻</th></tr>\n        <tr><td>요구 사항(requirement)</td><td>결과물이 반드시 충족해야 하는 조건. 누가, 무엇을, 언제까지, 어떤 기준으로 받아야 하는지</td></tr>\n        <tr><td>사용 사례(use case)</td><td>Claude를 적용할 구체적인 업무 장면. 누가 어떤 입력으로 어떤 결과물을 얻는지로 정의</td></tr>\n      </table></div>\n      <h4>② 요구 사항 분석에 Claude를 쓰는 장면</h4>\n      <ul>\n        <li>대화 안에서 하는 분석 작업. 별도 기능 화면은 없음</li>\n        <li>입력: 긴 제안요청서(RFP), 여러 부서의 메일, 회의 메모, 구두 요청을 받아 적은 메모처럼 정리되지 않은 자료</li>\n        <li>결과: 요구 사항 목록과 모호하거나 빠진 부분 표시</li>\n        <li>쓰는 때: 제안서 대응, 캠페인 브리프 접수, 행사 기획 요청 접수, 사내 보고 양식 개편처럼 여러 사람의 요구를 한 문서로 모아야 할 때</li>\n      </ul>\n      <h4>③ 서술형 요약 대신 표로 추출</h4>\n      <ul>\n        <li>\"요약해 줘\"라고 요청하면 읽기 좋은 문단이 나옴. 문단 속에서는 빠진 요구 사항이 눈에 띄지 않음</li>\n        <li>열이 정해진 표로 지정하면 항목마다 출처와 기준을 대조 가능</li>\n        <li>원문에 없는 내용을 더하지 말라는 조건도 함께 넣음</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 약한 요청</span>첨부한 제안요청서 내용 요약해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 표로 추출하는 요청</span>첨부한 '2027 지역 축제 운영 대행 제안요청서'에서 요구 사항을 표로 추출해 줘.\n열: 번호 / 요구 사항 / 원문 위치(쪽·항) / 필수·선택 / 측정 기준 / 모호한 점\n원문에 없는 내용은 추가하지 마.\n원문에 측정 기준이 없으면 해당 칸에 \"없음\"이라고 적어 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 추출 결과 일부</span>번호 | 요구 사항 | 원문 위치 | 필수·선택 | 측정 기준 | 모호한 점\nR-07 | 현장 안전요원 배치 | 12쪽 3항 | 필수 | 관람객 500명당 1명 | 없음\nR-12 | 신속한 민원 응대 체계 | 15쪽 1항 | 필수 | 없음 | \"신속\"의 기준 없음\nR-18 | 지역 업체 우선 활용 | 20쪽 표 4 | 선택 | 없음 | 비율과 대상 범위 불명</div>\n      <h4>④ 업무 요구를 과업 정의로 바꾸기</h4>\n      <ul>\n        <li>요청은 흔히 \"보고가 더 나아져야 한다\"처럼 막연하게 들어옴</li>\n        <li>그대로 넘기면 결과물도 막연하고, 결과를 무엇에 비춰 판단할지도 정할 수 없음</li>\n        <li>정할 다섯 가지: 무슨 문서인지, 누가 읽는지, 얼마나 자주 나가는지, 어떤 데이터를 쓰는지, 어떤 형식인지</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 막연한 요구</span>본부장 요청: 주간 영업 보고가 더 나아져야 함.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 과업 정의</span>문서: 주간 영업 보고(본부장 보고용)\n독자: 영업본부장. 결정할 사항만 빠르게 확인\n주기: 매주 월요일 오전 9시 전\n데이터: 고객 관리 시스템 주간 실적 내보내기 파일, 지역별 목표표\n형식: 1쪽. 첫 줄에 목표 대비 달성률, 이어서 이상 지역 3곳과 원인, 마지막에 결정 필요 사항</div>\n      <ul>\n        <li>과업 정의가 끝나야 무엇을 맡기고 무엇을 검토할지 정해짐</li>\n        <li>과업 정의도 Claude와 함께 가능. 예: 요청 메모를 주고 \"이 요청을 보고서 과업으로 정의하는 데 필요한 질문을 목록으로 만들어 줘\"</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "요구 사항 재점검(pressure-testing)과 반복 분석의 프로젝트 운영",
     "html": "<h4>① 재점검</h4>\n      <ul>\n        <li>추출한 요구 사항 목록을 Claude에게 다시 따져 보게 해 숨은 요구를 드러내는 단계</li>\n        <li>찾는 것: 측정 기준이 없는 항목, 두 가지로 해석되는 항목, 본문에 없고 암시만 된 항목</li>\n        <li>추출 표가 깔끔해 보여도 숨은 요구는 표에 드러나지 않음\n          <ul>\n            <li>\"신속한 민원 응대 체계\": 담당자 두 명이 서로 다른 체계를 만들 수 있는 항목</li>\n            <li>평가 기준표에만 \"지역 고용 실적\" 배점이 있고 본문 요구 사항에는 없으면 제안서에서 빠지기 쉬움</li>\n          </ul>\n        </li>\n        <li>숨은 요구를 놓친 제안서는 형식이 완벽해도 평가에서 점수를 잃음</li>\n        <li>공식 준비 강좌의 설명: 결과물 평가 역량인 분별(Discernment)을 요구 사항 단계에 적용한 것 ([[PART 02 CH 1|p3c1]])</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 재점검 요청</span>위 요구 사항 표를 다시 검토해 줘.\n1. 측정 기준이 없어 담당자마다 다르게 수행할 수 있는 항목\n2. 두 가지 이상으로 해석되는 항목\n3. 본문에는 없지만 평가 기준표, 첨부 양식, 질의응답에서 암시되는 요구\n각 항목을 위 세 유형으로 표시하고, 발주처에 보낼 확인 질문으로 바꿔 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 재점검 결과 일부</span>R-12 신속한 민원 응대 체계 → 유형 1\n확인 질문: 민원 접수 후 1차 응답 목표 시간이 정해져 있는가?\n신규 R-25 지역 고용 실적 → 유형 3 (평가 기준표 3쪽, 배점 10점)\n확인 질문: 지역 고용 인원의 산정 기준(거주지, 계약 형태)은 무엇인가?</div>\n      <ul>\n        <li>확인 질문을 실제로 보낼지, 입찰에 참여할지는 담당자가 결정</li>\n        <li>재점검 결과도 Claude의 결과물. 원문 위치를 열어 대조한 뒤 사용</li>\n      </ul>\n      <h4>② 반복되는 분석은 프로젝트로 운영</h4>\n      <ul>\n        <li>제안 업무가 매달 반복되고, 참고할 과거 우수 제안서가 있고, 추출 형식이 매번 같다면 대화마다 다시 설명할 필요 없음</li>\n        <li>프로젝트: 과거 우수 제안서는 지식 기반에, 추출 표의 열과 규칙은 프로젝트 지침에</li>\n        <li>스킬: 추출 결과를 회사 제안서 양식으로 바꾸는 서식 절차. 스킬은 계정 단위라 이 프로젝트 안의 대화에서도 사용 가능</li>\n        <li>개발 작업 없이 직접 구성 가능한 범위. 설정 세부는 [[PART 05|part:p5]]</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 제안서 대응 프로젝트 구성</span>프로젝트 이름: 공공 제안 대응\n프로젝트 지침: 모든 제안요청서는 요구 사항 표(번호/요구 사항/원문 위치/필수·선택/측정 기준/모호한 점)로 먼저 추출. 추출 후 재점검 3유형 표시. 원문에 없는 내용은 추정하지 않음.\n지식 기반: 2025~2026 수주 제안서 4건, 회사 소개서 최신본\n스킬(계정 단위): 제안서 목차·서식 변환 절차</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "요구 사항 분석 판단 기준",
     "html": "__MAP:apply__\n      <h4>① 작업 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 입력 모으기<small>제안요청서·메일·회의 메모</small></span><span class=\"ar\">→</span><span class=\"nd\">② 표로 추출<small>열을 정한 표</small></span><span class=\"ar\">→</span><span class=\"nd hot\">③ 재점검<small>기준 없음·이중 해석·암시</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 확인·결정<small>요청자 확인·담당자 판단</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 반복이면 설정<small>프로젝트·스킬</small></span></div>\n      <ul>\n        <li>가장 자주 생략되는 단계: ③ 재점검</li>\n        <li>④부터는 사람이 결정</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>요청이 \"더 좋게\", \"개선 필요\"처럼 막연함</td><td>문서, 독자, 주기, 데이터, 형식을 먼저 정함</td><td>정의되지 않은 과업은 검증할 기준이 없음</td></tr>\n        <tr><td>긴 문서와 흩어진 메일에서 요구 사항을 모아야 함</td><td>열을 정한 표로 추출 요청</td><td>항목마다 출처와 기준을 대조 가능</td></tr>\n        <tr><td>추출 표가 완성되어 보임</td><td>재점검 요청 후 확인 질문 작성</td><td>숨은 요구는 표에 드러나지 않음</td></tr>\n        <tr><td>항목에 측정 기준이 없음</td><td>요청 부서나 발주처에 확인</td><td>Claude가 기준값을 채우면 근거 없는 요구 사항이 생김</td></tr>\n        <tr><td>같은 유형 문서를 매달 분석</td><td>프로젝트(지침, 지식 기반)와 서식 스킬</td><td>같은 설명을 반복하지 않음. 개발 작업 없이 구성 가능</td></tr>\n        <tr><td>팀 업무 중 Claude 적용 후보를 고름</td><td>반복성, 입력 형태, 결과물 형식, 틀렸을 때의 비용을 표로 비교</td><td>감이 아닌 조건으로 사용 사례 선택</td></tr>\n      </table></div>\n      <h4>③ 사용 사례 고르기 예시 (마케팅팀)</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>업무</th><th>반복</th><th>입력</th><th>형식</th><th>틀렸을 때</th><th>판단</th></tr>\n        <tr><td>캠페인 브리프 요구 사항 정리</td><td>매주</td><td>메일, 회의 메모</td><td>일정</td><td>내부에서 수정 가능</td><td>적용 후보</td></tr>\n        <tr><td>월간 광고비 정산</td><td>매월</td><td>집행 내역 파일</td><td>일정</td><td>금액 오류</td><td>계산은 코드 실행, 확정은 사람</td></tr>\n        <tr><td>위기 대응 공식 입장문</td><td>드묾</td><td>상황별</td><td>매번 다름</td><td>외부 공개, 되돌리기 어려움</td><td>초안 보조까지만, 결정은 사람</td></tr>\n      </table></div>\n      <ul>\n        <li>단계별로 맡길지 정하는 기준: [[CH 4|p4c4]]</li>\n      </ul>\n      <h4>④ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 막연한 요구를 그대로 Claude에게 넘김</p><p><b>틀린 이유</b> 결과물도 막연하고 판단 기준이 없음</p><p class=\"mo\"><b>맞는 선택</b> 문서, 독자, 주기, 데이터, 형식으로 과업 정의</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 요구 사항을 서술형 요약으로만 받음</p><p><b>틀린 이유</b> 문단 속에서는 빠진 요구 사항이 눈에 띄지 않음</p><p class=\"mo\"><b>맞는 선택</b> 열을 정한 표로 추출</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 추출만 하고 재점검 생략</p><p><b>틀린 이유</b> 기준 없는 항목, 이중 해석, 암시된 요구를 놓침</p><p class=\"mo\"><b>맞는 선택</b> 재점검 후 확인 질문 작성</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 측정 기준이 없는 항목을 Claude가 \"업계 일반 수준\"으로 채우게 함</p><p><b>틀린 이유</b> 근거 없는 기준이 요구 사항이 됨</p><p class=\"mo\"><b>맞는 선택</b> 요청 부서나 발주처에 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 항목별 확신도를 묻고 낮은 항목을 지움</p><p><b>틀린 이유</b> 자기 평가는 정확성의 근거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 원문 위치를 열어 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 매달 반복되는 분석인데 매번 새 대화에서 형식을 다시 설명</p><p><b>틀린 이유</b> 시간이 들고 사람마다 형식이 달라짐</p><p class=\"mo\"><b>맞는 선택</b> 프로젝트 지침과 지식 기반, 서식 스킬로 설정</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Before the build starts",
     "ts": "4.1",
     "q": "Mina, a marketing manager at a cosmetics brand, collected requests for a new campaign landing page from three teams through emails and meeting notes. She asked Claude to extract them into a requirements table, and the result looks complete and well organized. Several rows, however, say things like \"mobile-friendly design\" and \"fast loading,\" with nothing in the measurement column. The web agency starts building next week. What should Mina do next?",
     "ko": "화장품 브랜드의 마케팅 매니저 미나가 새 캠페인 랜딩 페이지에 대한 세 팀의 요청을 이메일과 회의 메모로 모았음. Claude에게 요구 사항 표로 추출하게 했고 결과는 빠짐없이 잘 정리되어 보임. 그런데 여러 행에 \"모바일 친화적 디자인\", \"빠른 로딩\" 같은 표현만 있고 측정 기준 칸은 비어 있음. 웹 에이전시는 다음 주에 제작을 시작함. 미나가 다음으로 해야 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude recheck the table for rows with no measurable standard or two possible readings, then confirm those rows with the requesting teams.",
       "ko": "측정 기준이 없거나 두 가지로 읽히는 행을 Claude가 다시 점검하게 한 뒤, 그 행을 요청한 팀에 확인하기",
       "ok": true
      },
      {
       "t": "Have Claude recheck the table for rows with no measurable standard or two possible readings, then let Claude fill in a typical standard for each.",
       "ko": "측정 기준이 없거나 두 가지로 읽히는 행을 Claude가 다시 점검하게 한 뒤, 행마다 일반적인 기준값을 Claude가 채우게 하기"
      },
      {
       "t": "Ask Claude to rewrite the table as a polished one-page narrative brief so the agency's designers can read the requirements more easily.",
       "ko": "에이전시 디자이너가 요구 사항을 쉽게 읽도록 표를 한 쪽짜리 서술형 브리프로 다시 쓰게 하기"
      },
      {
       "t": "Have Claude recheck the table for rows with no measurable standard or two possible readings, then pass them to the agency to settle during the build.",
       "ko": "측정 기준이 없거나 두 가지로 읽히는 행을 Claude가 다시 점검하게 한 뒤, 제작 중에 에이전시가 정하도록 넘기기"
      }
     ],
     "explain": {
      "good": "\"모바일 친화적\", \"빠른 로딩\"은 측정 기준이 없어 만드는 사람마다 다르게 구현할 수 있는 항목임. 재점검으로 이런 항목을 드러낸 뒤 요구를 낸 팀이 제작 전에 기준을 정해야 요구 사항이 확정됨.",
      "wrongs": [
       "<b>B:</b> 기준을 정하는 주체가 <b>Claude</b>라 근거 없는 기준값이 요구 사항이 됨. 요청 팀이 원한 기준과 다를 수 있음.",
       "<b>C:</b> 서술형으로 바꾸면 읽기는 쉬워지지만 모호한 항목은 그대로 남고 문단 속에서 더 눈에 띄지 않게 됨.",
       "<b>D:</b> 기준을 정하는 시점이 <b>제작 중</b>이고 정하는 쪽이 <b>에이전시</b>임. 일정과 비용이 쓰인 뒤에 요청 팀의 뜻과 다른 기준이 정해질 수 있음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "모호한 행을 찾아낸 다음 그 기준을 누가, 언제 정해야 하는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "에이전시가 제작 중에 묻는 편이 요청 팀에 미리 묻는 것보다 빠르기 때문"
       },
       {
        "t": "에이전시는 표보다 서술형 문서를 더 잘 이해하기 때문"
       },
       {
        "t": "재점검을 거친 항목은 Claude가 기준을 채워도 근거가 생기기 때문"
       },
       {
        "t": "측정 기준이 없는 항목은 만드는 사람마다 다르게 구현되므로, 요구를 낸 팀이 제작 전에 기준을 정해야 하기 때문",
        "ok": true
       }
      ],
      "explain": "정답의 근거는 기준이 없는 항목의 기준을 누가 정하느냐임. 재점검은 모호한 항목을 찾는 단계이고, 기준은 요구를 낸 팀이 제작 전에 정해야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: A vague request from above",
     "ts": "4.1",
     "q": "Hyejin, an HR coordinator at a mid-sized logistics company, gets a one-line message from her director: \"Our onboarding reporting needs to be better. See if Claude can help.\" No other details are given. Hyejin can access the HR system's monthly export and last quarter's onboarding report, and a teammate suggests uploading both right away and asking Claude for a better version. What should Hyejin do FIRST?",
     "ko": "중견 물류 회사의 인사 담당 혜진이 본부장에게서 \"온보딩 보고가 더 나아져야 함. Claude로 도와줄 수 있는지 봐 줘\"라는 한 줄 메시지를 받았음. 다른 설명은 없음. 혜진은 인사 시스템의 월간 내보내기 파일과 지난 분기 온보딩 보고서를 쓸 수 있고, 동료는 두 파일을 바로 올려 더 나은 버전을 Claude에게 요청하자고 제안함. 혜진이 가장 먼저 해야 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Settle which report it is, who reads it, how often it goes out, what data it uses and its format, letting Claude infer them from last quarter's file.",
       "ko": "어떤 보고서인지, 누가 읽는지, 얼마나 자주 나가는지, 어떤 데이터를 쓰는지, 어떤 형식인지를 지난 분기 파일에서 Claude가 추측해 정하게 하기"
      },
      {
       "t": "Upload both files and have Claude draft an improved report first, then settle who reads it, how often it goes out and its format afterward.",
       "ko": "두 파일을 올려 개선된 보고서 초안을 Claude가 먼저 쓰게 하고, 누가 읽는지와 주기, 형식은 그 뒤에 정하기"
      },
      {
       "t": "Ask Claude for the onboarding metrics that leading companies track, and build the new report around the ones that appear most often.",
       "ko": "선도 기업들이 보는 온보딩 지표를 Claude에게 묻고, 가장 자주 나오는 지표를 중심으로 새 보고서를 만들기"
      },
      {
       "t": "Settle which report it is, who reads it, how often it goes out, what data it uses and its format, confirming each point with the director.",
       "ko": "어떤 보고서인지, 누가 읽는지, 얼마나 자주 나가는지, 어떤 데이터를 쓰는지, 어떤 형식인지를 정하고 하나하나 본부장에게 확인하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "요청이 \"더 나아져야 함\" 한 줄뿐이라 무엇을 기준으로 결과를 판단할지 정해지지 않았음. 문서, 독자, 주기, 데이터, 형식을 요청한 본부장과 먼저 정해야 Claude에게 맡길 일과 검토할 기준이 생김.",
      "wrongs": [
       "<b>A:</b> 과업을 정하는 주체가 <b>Claude의 추측</b>임. 지난 분기 보고서는 본부장이 불만을 가진 바로 그 결과물이라 추측의 근거가 되기 어려움.",
       "<b>B:</b> 과업 정의가 <b>초안 뒤</b>로 밀림. 기준 없이 만든 초안은 좋아졌는지 판단할 수 없음.",
       "<b>C:</b> 일반적인 지표 목록은 이 본부장이 무엇을 결정하려는지와 관계없음. 과업 정의를 건너뜀."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "과업의 다섯 요소를 누가 정하는지, 그리고 초안 전인지 후인지 볼 것."
    }
   ]
  },
  {
   "id": "p4c2",
   "ch": "CH 2",
   "obj": "4.1",
   "title": "리서치·기획·프로세스 개선",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "종합(synthesis)과 계산의 분리",
     "html": "<h4>① 계획 업무 안의 두 종류 작업</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>작업</th><th>뜻</th><th>담당</th></tr>\n        <tr><td>종합(synthesis)</td><td>여러 자료와 고려 사항을 비교하고 따져 구조화된 권고로 묶는 일</td><td>Claude. 계획 업무에서 기여가 가장 큰 단계</td></tr>\n        <tr><td>계산</td><td>추세, 처리량, 비용처럼 숫자를 내는 일</td><td>코드 실행. 글로 만든 숫자는 그럴듯해도 틀릴 수 있음</td></tr>\n      </table></div>\n      <ul>\n        <li>신뢰할 수 있는 계획 흐름: 데이터 업로드 → 코드 실행으로 수치 계산 → 그 수치 위에서 Claude가 권고 종합 → 사람이 최종 결정</li>\n        <li>이 순서를 지키면 계획의 숫자 하나하나를 원자료와 계산식으로 설명 가능</li>\n      </ul>\n      <h4>② 예시: 고객센터 다음 분기 인력 계획</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 약한 요청</span>다음 분기에 상담 인력이 몇 명 필요한지 알려 줘.</div>\n      <ul>\n        <li>데이터가 없는 요청. 일반적인 상담원 처리량이나 업계 평균에 기댄 숫자가 나올 수 있음</li>\n        <li>숫자의 출처를 물으면 답할 수 없는 계획이 됨</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 계산 후 종합 요청</span>[1단계] 첨부한 최근 18개월 문의 기록 파일을 코드 실행으로 분석해 줘.\n- 월별 문의량과 전년 동월 대비 증감률\n- 상담원 1인당 월평균 처리 건수\n- 3월·9월 성수기의 평시 대비 증가율\n계산에 쓴 열과 계산식을 표로 함께 보여 줘.\n[2단계] 1단계 수치만 근거로 다음 분기 인력 안을 3가지로 정리해 줘.\n각 안마다 필요 인원, 근거 수치, 가정(이직률, 상담 채널 이동 등)을 적어 줘.\n수치에 없는 내용은 \"가정\"으로 표시해 줘.</div>\n      <ul>\n        <li>1단계와 2단계를 나누는 것: 작업 분해를 계획 업무에 적용한 것 ([[PART 01 CH 2|p2c2]])</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 2단계 결과 일부 (가상 수치)</span>안 A: 상담원 22명(현 인원 유지)\n근거: 1인당 월평균 처리 410건(계산값), 다음 분기 예상 월평균 문의 9,000건(계산값)\n가정: 이직률 현 수준 유지, 채팅 상담 비중 변화 없음\n안 B: 상담원 26명(+4명)\n근거: 9월 성수기 예상 문의 10,620건(평시 대비 +18%, 계산값) ÷ 1인당 410건\n가정: 성수기를 정규 인력만으로 대응\n안 C: 정규 22명 + 9월 한 달 임시 인력 6명\n근거: 안 B와 같은 성수기 수치\n가정: 임시 인력의 처리량은 정규 인력의 70% 수준</div>\n      <ul>\n        <li>근거 칸의 숫자는 모두 1단계 계산값. 가정 칸은 사람이 맞는지 따져 볼 항목</li>\n        <li>세 가지 안은 판단 재료. 예산 한도, 채용 동결 논의, 팀의 위험 감수 성향처럼 Claude가 볼 수 없는 현실은 담당 관리자가 따져 최종 안 결정</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "최신 정보 조사와 업무 절차 개선",
     "html": "<h4>① 최신 정보가 필요한 조사</h4>\n      <ul>\n        <li>학습 기준 시점 이후의 사건, 규제, 시장 변화는 현재 출처 없이 신뢰 불가</li>\n        <li>두 경우 모두 결과에 붙은 출처를 열어 핵심 주장을 확인한 뒤 계획에 반영</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>채팅의 웹 검색</th><th>연구</th></tr>\n        <tr><td>정체</td><td>입력창 \"+\" 메뉴에서 대화마다 켜는 검색. 새로운 Claude 환경에서는 토글 없이 필요할 때 검색</td><td>여러 출처에 걸쳐 단계적으로 검색하고 종합하는 조사 기능</td></tr>\n        <tr><td>맞는 일</td><td>사실 한두 개의 최신 확인</td><td>여러 회사, 기간, 출처를 묶는 조사</td></tr>\n        <tr><td>예</td><td>A사가 이번 주 신제품을 발표했는지 확인</td><td>간편결제 3사의 최근 3개월 수수료 정책 변화 조사</td></tr>\n        <tr><td>사용 전 확인</td><td>인용된 출처를 열어 대조</td><td>핵심 주장마다 출처 대조, 출처가 하나뿐인 항목 표시</td></tr>\n      </table></div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 연구 기능 요청</span>국내 간편결제 3사(A페이, B페이, C페이)의 최근 3개월 가맹점 수수료 정책 변경을 조사해 줘.\n출처는 공식 공지, 보도자료, 업계 기사 순으로 우선해 줘.\n결과는 회사별 표(변경 일자 / 변경 내용 / 출처 링크)로 정리하고, 출처가 기사 한 건뿐인 항목은 \"단일 출처\"로 표시해 줘.</div>\n      <h4>② 업무 절차 개선</h4>\n      <ul>\n        <li>지금 하는 업무 절차에서 반복, 대기, 수작업이 몰린 단계를 찾아 줄이는 일</li>\n        <li>Claude의 역할: 흩어진 절차 설명을 단계 표로 정리하고 반복되는 수작업과 개선 후보 제시</li>\n        <li>단계별 소요 시간처럼 숫자로 판단할 부분은 실제 기록(처리 시각, 작업 기록)을 코드 실행으로 계산</li>\n        <li>어느 개선안을 먼저 할지는 팀이 비용, 영향, 조직 상황을 보고 결정</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 절차 정리 요청</span>아래는 월간 성과 보고 작성 절차를 팀원 3명이 각자 적은 메모야.\n1. 메모를 합쳐 단계 표로 정리해 줘(단계 / 담당 / 입력 / 결과 / 수작업 여부 / 매달 반복 여부).\n2. 메모끼리 서로 다르게 적힌 단계는 따로 표시해 줘.\n3. 반복되는 수작업 단계마다 개선 후보를 1개씩 제시하고, 그 안이 기대는 가정을 적어 줘.\n소요 시간은 추정하지 말고 첨부한 작업 기록 파일에서 코드 실행으로 계산해 줘.</div>\n      <ul>\n        <li>메모끼리 다르게 적힌 단계: 사람마다 일하는 방식이 다르다는 신호. 표준화 후보</li>\n        <li>반복 수작업을 설정(지침, 스킬, 지식 기반)으로 옮기는 방법: [[CH 5|p7c3]]</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "조사·기획 역할 배분 기준",
     "html": "__MAP:apply__\n      <h4>① 결과물 전 과정의 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 자료 확보<small>내부 데이터·기록</small></span><span class=\"ar\">→</span><span class=\"nd hot\">② 계산<small>코드 실행</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 최신 정보 보강<small>웹 검색·연구</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 종합<small>Claude, 가정 명시</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 결정<small>사람: 예산·조직 현실</small></span></div>\n      <ul>\n        <li>③은 최신 정보가 필요할 때만</li>\n        <li>숫자가 들어가는 계획은 ②를 건너뛰지 않음</li>\n        <li>⑤는 항상 사람</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>계획이 추세, 처리량, 비용 같은 수치에 의존</td><td>데이터 업로드 후 코드 실행으로 계산</td><td>계산된 숫자여야 근거를 한 줄씩 설명 가능</td></tr>\n        <tr><td>여러 고려 사항을 비교해 선택지 정리</td><td>Claude가 종합. 가정 명시 요구</td><td>Claude의 기여가 가장 큰 단계</td></tr>\n        <tr><td>이번 주 발표나 일정 같은 가벼운 최신 확인</td><td>채팅의 웹 검색</td><td>빠르고 출처를 바로 열어 볼 수 있음</td></tr>\n        <tr><td>여러 출처의 최근 동향을 깊이 조사</td><td>연구</td><td>여러 단계의 검색과 종합</td></tr>\n        <tr><td>예산 동결, 조직 내 사정, 위험 감수 판단</td><td>사람이 결정</td><td>Claude가 볼 수 없는 현실과 책임이 걸림</td></tr>\n        <tr><td>절차의 병목 찾기</td><td>Claude로 단계 표 정리, 기록으로 시간 계산</td><td>감이 아닌 측정값으로 병목 확인</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 계획의 핵심 수치를 글 속 추정, 학습한 지식, 업계 평균으로 대신함</p><p><b>틀린 이유</b> 출처를 설명할 수 없는 숫자가 계획의 근거가 됨</p><p class=\"mo\"><b>맞는 선택</b> 데이터를 올리고 코드 실행으로 계산</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 권고를 먼저 받고 수치를 나중에 끼워 맞춤</p><p><b>틀린 이유</b> 숫자가 이미 정해진 결론에 맞춰짐</p><p class=\"mo\"><b>맞는 선택</b> 계산 → 종합 → 결정 순서</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude의 권고를 최종 결정으로 그대로 확정</p><p><b>틀린 이유</b> 예산, 조직 사정 같은 현실과 책임은 사람에게 있음</p><p class=\"mo\"><b>맞는 선택</b> 권고는 판단 재료. 결정은 담당 관리자</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 최근 정보가 필요한데 검색 없이 기존 지식에 기댐</p><p><b>틀린 이유</b> 학습 기준 시점 이후 정보는 신뢰 불가</p><p class=\"mo\"><b>맞는 선택</b> 웹 검색이나 연구로 출처 확보 후 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 깊은 조사를 빠른 검색 한 번으로 끝내거나, 간단한 확인에 연구 사용</p><p><b>틀린 이유</b> 조사 깊이와 기능이 맞지 않음</p><p class=\"mo\"><b>맞는 선택</b> 가벼운 확인은 웹 검색, 여러 출처 조사는 연구</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 절차의 병목을 기록 없이 \"느린 것 같은 단계\"로 정함</p><p><b>틀린 이유</b> 감에 의존한 개선은 엉뚱한 단계를 고칠 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 작업 기록으로 단계별 시간 계산</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: A plan the director will question",
     "ts": "4.1",
     "q": "Sofia, an operations analyst at an online grocery company, must propose next quarter's warehouse staffing levels to her director. She has 18 months of order and shift data in a spreadsheet. The director has already said he will ask where every number in the plan comes from, and he will make the final call himself after weighing the budget. Which approach is MOST appropriate for building the plan?",
     "ko": "온라인 식료품 회사의 운영 분석가 소피아가 다음 분기 물류센터 인력 수준을 본부장에게 제안해야 함. 18개월분 주문 및 근무조 데이터가 스프레드시트에 있음. 본부장은 계획의 모든 숫자가 어디서 나왔는지 물어보겠다고 미리 말했고, 예산을 따져 본 뒤 최종 결정은 직접 하겠다고 함. 계획을 만드는 방식으로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Use Research to find what similar grocery companies staffed last year, and propose the level that appears most often in the results.",
       "ko": "연구 기능으로 비슷한 식료품 회사들이 작년에 배치한 인력을 찾아 결과에 가장 자주 나오는 수준을 제안하기"
      },
      {
       "t": "Upload the data, have Claude compute trends and per-shift throughput with code execution, then build staffing options on those figures.",
       "ko": "데이터를 올리고 코드 실행으로 추세와 근무조별 처리량을 계산하게 한 뒤, 그 수치 위에서 인력 안을 만들기",
       "ok": true
      },
      {
       "t": "Upload the data, have Claude estimate trends and per-shift throughput in its written answer, then build staffing options on those figures.",
       "ko": "데이터를 올리고 추세와 근무조별 처리량을 Claude가 글로 된 답변 안에서 추정하게 한 뒤, 그 수치 위에서 인력 안을 만들기"
      },
      {
       "t": "Upload the data, have Claude write the staffing options first, then compute trends and throughput with code execution to support them.",
       "ko": "데이터를 올리고 인력 안을 Claude가 먼저 쓰게 한 뒤, 그 안을 뒷받침하도록 코드 실행으로 추세와 처리량을 계산하기"
      }
     ],
     "explain": {
      "good": "본부장이 모든 숫자의 출처를 묻겠다고 했으므로 숫자는 원자료에서 계산식으로 나와야 함. 코드 실행으로 계산한 뒤 그 수치 위에서 안을 만들면 숫자 하나하나를 원자료와 계산식으로 설명할 수 있음.",
      "wrongs": [
       "<b>A:</b> 다른 회사의 인력 수준은 이 회사의 주문량과 처리량을 반영하지 않음. 가진 데이터를 쓰지 않음.",
       "<b>C:</b> 수치를 내는 방법이 <b>글 속 추정</b>임. 그럴듯해 보여도 계산식으로 설명할 수 없는 숫자가 계획의 근거가 됨.",
       "<b>D:</b> 계산하는 시점이 <b>권고 뒤</b>임. 숫자가 이미 정해진 결론에 맞춰짐."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "숫자를 어떤 방법으로, 권고보다 먼저 내는지 나중에 내는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "코드 실행이 가장 최신 기능이라서"
       },
       {
        "t": "계획의 숫자를 원자료와 계산식으로 설명할 수 있어야 하므로, 권고보다 먼저 실제 계산이 필요하기 때문",
        "ok": true
       },
       {
        "t": "Claude는 숫자를 다룰 수 없으므로 계산을 모두 사람이 해야 하기 때문"
       },
       {
        "t": "권고를 먼저 받아야 계산할 항목을 고를 수 있기 때문"
       }
      ],
      "explain": "정답의 근거는 숫자마다 출처를 대야 한다는 조건임. 계산을 권고 뒤에 하면 숫자가 결론에 맞춰지므로 계산이 먼저 와야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Recent competitor moves",
     "ts": "4.1",
     "q": "Daniel, a sales enablement manager at a B2B software firm, is preparing a quarterly briefing on what five competitors have announced in the past three months, including pricing changes, partnerships, and product launches. Sales reps will quote the briefing directly in client meetings, so a wrong claim could embarrass the company in front of customers. Which approach BEST fits this task?",
     "ko": "B2B 소프트웨어 회사의 영업 지원 매니저 다니엘이 경쟁사 다섯 곳이 지난 3개월 동안 발표한 가격 변경, 제휴, 신제품 출시를 정리한 분기 브리핑을 준비함. 영업 담당자들은 고객 미팅에서 브리핑 내용을 그대로 인용할 예정이라, 틀린 내용이 있으면 고객 앞에서 회사가 곤란해질 수 있음. 이 작업에 가장 잘 맞는 방식은 무엇인가?",
     "opts": [
      {
       "t": "Ask Claude in a regular chat without search, since it already has broad knowledge of these well-known competitors and products.",
       "ko": "잘 알려진 경쟁사와 제품이므로 Claude가 이미 폭넓게 알고 있다고 보고 검색 없는 일반 채팅에서 묻기"
      },
      {
       "t": "Run a Research task across multiple sources and finalize from its summary, since the summary already lists every cited source.",
       "ko": "연구 기능으로 여러 출처를 조사하고, 요약에 인용 출처가 모두 적혀 있으므로 그 요약으로 바로 확정하기"
      },
      {
       "t": "Run a Research task across multiple sources, then open the cited sources and check each key claim against them before finalizing.",
       "ko": "연구 기능으로 여러 출처를 조사한 뒤, 인용된 출처를 직접 열어 핵심 주장마다 대조하고 나서 확정하기",
       "ok": true
      },
      {
       "t": "Run a Research task across multiple sources, then ask Claude to confirm each key claim itself and mark the briefing as verified.",
       "ko": "연구 기능으로 여러 출처를 조사한 뒤, 핵심 주장마다 Claude가 스스로 확인하게 하고 브리핑에 확인 완료 표시를 붙이기"
      }
     ],
     "explain": {
      "good": "다섯 회사의 3개월치 발표를 묶는 조사라 여러 출처를 단계적으로 검색하고 종합하는 연구 기능이 맞음. 고객 앞에서 인용될 내용이므로 사람이 출처를 열어 핵심 주장을 대조한 뒤 확정해야 함.",
      "wrongs": [
       "<b>A:</b> 최근 3개월 일은 학습 기준 시점 이후일 수 있어 현재 출처 없이 믿을 수 없음.",
       "<b>B:</b> 출처 목록이 있다는 것과 <b>출처를 열어 대조</b>하는 것은 다름. 출처와 다른 요약이 그대로 브리핑에 들어갈 수 있음.",
       "<b>D:</b> 확인하는 주체가 <b>Claude 자신</b>이라 독립된 확인이 아님. 확인 완료 표시는 근거가 되지 못함."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "조사 뒤에 핵심 주장을 누가, 무엇과 대조하는지 볼 것."
    }
   ]
  },
  {
   "id": "p4c3",
   "ch": "CH 3",
   "obj": "4.1",
   "title": "전 과정 연결과 실행 계획",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "결과물 전 과정(deliverable lifecycle): 요구 사항부터 실행 계획까지 한 흐름으로 잇기",
     "html": "<h4>① 네 단계와 단계 사이의 확인</h4>\n      <ul>\n        <li>조사, 분석, 계획 결과물은 네 단계를 거쳐 완성. 앞 단계의 결과물이 다음 단계의 입력</li>\n        <li>단계마다 남는 중간 결과물을 사람이 확인한 뒤 다음 단계로 넘김. 확인하지 않은 오류는 뒤 단계로 갈수록 고치기 어려움</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>단계와 쓰는 기능</th><th>남는 결과물</th><th>넘기기 전 확인</th></tr>\n        <tr><td><b>① 요구 사항 분석</b><br>채팅이나 프로젝트. 요청 메일과 회의 메모로 목록 작성 ([[CH 1|p4c1]])</td><td>요구 사항 표: 독자, 결정할 것, 기한, 형식, 성공 기준</td><td>요청한 사람이 표를 확인</td></tr>\n        <tr><td><b>② 출처 있는 조사</b><br>연구나 웹 검색 ([[CH 2|p4c2]])</td><td>조사 표: 주장, 출처 링크, 출처 수</td><td>핵심 주장의 출처를 열어 대조. 출처가 하나뿐인 항목 표시</td></tr>\n        <tr><td><b>③ 데이터 분석</b><br>코드 실행</td><td>계산 결과 표: 수치, 사용한 열, 계산식</td><td>계산 기준과 표본 몇 건을 원자료와 대조</td></tr>\n        <tr><td><b>④ 실행 계획으로 종합</b><br>Claude의 종합</td><td>실행 계획서: 과제, 담당, 기한, 지표, 근거, 가정</td><td>담당자 합의, 결정이 필요한 항목은 결정권자가 판단</td></tr>\n      </table></div>\n      <h4>② 예시: 구독 서비스 고객 이탈 감소 계획</h4>\n      <div class=\"sample\"><span class=\"sl\">예시 · ① 요구 사항 분석 요청</span>아래는 본부장님이 보낸 요청 메일과 어제 회의 메모야.\n다음 항목으로 요구 사항 표를 만들어 줘: 읽을 사람 / 결정할 것 / 기한 / 결과물 형식 / 성공 기준.\n메일과 메모에 없는 항목은 비워 두고 \"확인 필요\"로 표시해 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · ② 출처 있는 조사 요청 (연구)</span>구독형 서비스가 가입 첫 30일 안의 해지를 줄이려고 쓴 방법을 조사해 줘.\n기업 공식 발표, 업계 보고서, 기사 순으로 출처를 우선해 줘.\n결과는 표(방법 / 효과로 보고된 내용 / 출처 링크)로 정리하고, 출처가 하나뿐인 항목은 \"단일 출처\"로 표시해 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · ③ 데이터 분석 요청 (코드 실행)</span>첨부한 최근 12개월 해지 기록 파일을 코드 실행으로 분석해 줘.\n- 가입 경로별 90일 안 해지율\n- 가입 후 첫 30일 동안 핵심 기능을 한 번도 쓰지 않은 고객과 쓴 고객의 해지율\n- 해지 사유 상위 5개와 비중\n계산에 쓴 열 이름, 제외한 행과 그 조건, 계산식을 표로 함께 보여 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · ④ 실행 계획 종합 요청</span>확정한 요구 사항 표, 출처를 확인한 조사 표, 계산 결과 표만 근거로 다음 분기 실행 계획을 써 줘.\n과제마다 담당, 기한, 성공 지표, 근거, 가정을 적어 줘.\n근거에는 출처 링크나 계산 결과 표의 항목을 붙이고, 둘 다 없는 내용은 \"가정\"으로 표시해 줘.\n예산이나 인력처럼 결정이 필요한 항목은 따로 모아 줘.</div>\n      <ul>\n        <li>④의 요청은 앞 단계에서 확인을 마친 결과물만 근거로 지정. 확인 전의 초안이 계획에 섞이지 않게 함</li>\n        <li>네 단계를 요청 하나로 몰아넣으면 중간 결과물이 없어 어디서 틀렸는지 확인할 수 없음 ([[PART 01 CH 2|p2c2]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "실행 계획(actionable plan)의 조건과 여러 날에 걸친 진행",
     "html": "<h4>① 실행할 수 있는 계획에 들어갈 것</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>항목</th><th>담는 것</th><th>빠지면 생기는 일</th></tr>\n        <tr><td>과제와 순서</td><td>할 일과 먼저 할 일</td><td>읽은 뒤에 무엇부터 할지 다시 회의</td></tr>\n        <tr><td>담당</td><td>과제마다 책임지는 사람이나 팀</td><td>모두 동의했지만 아무도 시작하지 않음</td></tr>\n        <tr><td>기한</td><td>시작일과 완료일, 중간 점검일</td><td>우선순위에서 계속 밀림</td></tr>\n        <tr><td>성공 지표</td><td>무엇을 어떻게 재서 성공을 판단하는지</td><td>끝난 뒤에 효과가 있었는지 알 수 없음</td></tr>\n        <tr><td>근거</td><td>출처 링크나 계산 결과 표의 항목</td><td>숫자를 물으면 설명할 수 없음</td></tr>\n        <tr><td>가정과 위험</td><td>근거 없이 전제한 것과 틀렸을 때의 영향</td><td>전제가 틀려도 알아차리지 못함</td></tr>\n        <tr><td>결정이 필요한 항목</td><td>예산, 인력, 정책처럼 결정권자가 정할 것</td><td>권고가 결정인 것처럼 굳어짐</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 실행하기 어려운 계획</span>신규 고객의 초기 경험을 강화하고, 해지 위험 고객에게 적극적으로 연락해 이탈률을 낮춤.\n업계 평균 이탈률이 높은 만큼 빠른 대응이 필요함.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 실행할 수 있는 계획 (과제 1개 부분, 가상 수치)</span>과제 1: 가입 후 7일 안에 핵심 기능 사용 안내 메일 3회 발송\n담당: 고객성공팀 김 매니저 / 기한: 1월 6일 시작, 2월 28일 1차 점검\n성공 지표: 첫 30일 핵심 기능 사용률, 90일 안 해지율 (매월 해지 기록으로 계산)\n근거: 첫 30일 미사용 고객의 해지율이 사용 고객의 약 3배 (계산 결과 표 2번 항목)\n가정: 안내 메일이 사용률을 올린다는 점은 아직 우리 데이터로 확인되지 않음. 2월 점검에서 확인\n결정 필요: 메일 발송 도구 추가 비용 승인 (본부장, 12월 20일까지)</div>\n      <ul>\n        <li>계획서의 문장마다 성격을 구분: 출처 있는 사실, 계산값, 가정, 권고</li>\n        <li>권고는 판단 재료. 예산, 조직 사정, 위험 감수 판단은 결정권자가 맡음</li>\n      </ul>\n      <h4>② 여러 날에 걸친 진행은 프로젝트에서</h4>\n      <ul>\n        <li>단계마다 확인을 마친 결과물(요구 사항 표, 조사 표, 계산 결과 표)을 프로젝트 지식 기반에 올림</li>\n        <li>다음 단계는 새 대화에서 시작해도 확인된 결과물을 그대로 참조. 대화끼리 내용은 자동으로 공유되지 않으므로 파일로 남김</li>\n        <li>결과물이 바뀌면 이전 버전은 지식 기반에서 삭제 ([[PART 05 CH 2|p5c2]])</li>\n      </ul>\n      <h4>③ 계획에 시스템 구축이 들어갈 때</h4>\n      <ul>\n        <li>실행 과제에 커넥터가 없는 사내 시스템 연동, 여러 부서가 매일 쓰는 도구의 운영, 보안 검토가 필요한 배포가 들어가면 담당에 개발 조직 포함</li>\n        <li>넘길 때 함께 줄 것: 요구 사항 표, 사용할 부서와 빈도, 확정한 결정 기록</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "전 과정 진행 판단 기준",
     "html": "__MAP:apply__\n      <h4>① 진행 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 요구 사항<small>요청자 확인</small></span><span class=\"ar\">→</span><span class=\"nd\">② 조사<small>출처 대조</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 분석<small>코드 실행 · 계산 기준 확인</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 종합<small>확인된 결과물만 근거</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 결정<small>결정권자</small></span></div>\n      <ul>\n        <li>②는 외부 정보가 필요할 때, ③은 숫자가 들어갈 때 필수</li>\n        <li>단계 사이의 확인을 건너뛰면 그 단계의 오류가 계획까지 그대로 들어감</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>요청이 \"이탈 대책 정리해 줘\" 한 줄뿐</td><td>요구 사항 표부터 만들고 요청자 확인</td><td>독자, 결정할 것, 기한이 정해져야 조사 범위가 정해짐</td></tr>\n        <tr><td>계획 초안에 출처 없는 업계 수치가 들어감</td><td>연구로 출처를 찾아 대조하거나 \"가정\"으로 표시</td><td>출처 없는 수치는 근거가 아님</td></tr>\n        <tr><td>계획의 핵심 숫자가 글로 쓴 답에서 나옴</td><td>원자료를 올려 코드 실행으로 다시 계산</td><td>계산 기준을 한 줄씩 설명할 수 있어야 함</td></tr>\n        <tr><td>권고는 있는데 담당, 기한, 지표가 없음</td><td>과제마다 담당, 기한, 성공 지표를 붙여 다시 요청</td><td>실행할 수 없는 계획은 회의를 다시 부름</td></tr>\n        <tr><td>작업이 사흘에 걸침</td><td>프로젝트에서 진행하고 확인된 결과물을 지식 기반에 올림</td><td>새 대화에서도 같은 근거에서 출발</td></tr>\n        <tr><td>예산 배분안을 Claude가 하나로 확정해 줌</td><td>선택지와 근거로 받고 결정은 결정권자에게</td><td>예산과 조직 사정은 사람이 판단</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 요구 사항 확인 없이 바로 조사부터 시작</p><p><b>틀린 이유</b> 무엇을 결정하려는지 모른 채 조사해 범위가 넓거나 엉뚱해짐</p><p class=\"mo\"><b>맞는 선택</b> 요구 사항 표를 만들고 요청자 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 네 단계를 긴 프롬프트 하나로 요청해 완성된 계획을 한 번에 받음</p><p><b>틀린 이유</b> 중간 결과물이 없어 어느 단계에서 틀렸는지 확인할 수 없음</p><p class=\"mo\"><b>맞는 선택</b> 단계를 나누고 단계마다 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 연구 결과의 요약만 보고 출처는 열어 보지 않음</p><p><b>틀린 이유</b> 출처와 다른 요약이 계획의 근거가 될 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 핵심 주장의 출처를 열어 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude가 글로 제시한 비율을 계획의 핵심 근거로 씀</p><p><b>틀린 이유</b> 계산하지 않은 숫자일 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 원자료로 코드 실행 계산 후 사용</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 확인 전 초안과 확인한 결과물을 섞어 종합 요청</p><p><b>틀린 이유</b> 틀린 초안 내용이 계획에 섞임</p><p class=\"mo\"><b>맞는 선택</b> 확인을 마친 결과물만 근거로 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 권고만 나열하고 담당, 기한, 지표 없이 계획을 마무리</p><p><b>틀린 이유</b> 읽은 사람이 실행할 수 없음</p><p class=\"mo\"><b>맞는 선택</b> 과제마다 담당, 기한, 성공 지표, 결정 항목 명시</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Sequencing a planning deliverable",
     "ts": "4.1",
     "q": "Grace, a training manager at a retail chain, must give the HR director a plan for reducing new-hire turnover in the first 90 days within three weeks. She has exit-interview notes, a year of HR records exported to a spreadsheet, and a short request email that does not say what decisions the plan should support or who else will read it. Which approach is MOST appropriate?",
     "ko": "유통 체인의 교육 매니저 그레이스가 입사 90일 안의 신규 입사자 이직을 줄이는 계획을 3주 안에 인사 본부장에게 내야 함. 퇴사 면담 메모, 스프레드시트로 내보낸 1년치 인사 기록, 그리고 계획이 어떤 결정을 도와야 하는지와 누가 함께 읽는지가 빠진 짧은 요청 메일이 있음. 가장 적절한 방식은 무엇인가?",
     "opts": [
      {
       "t": "Confirm requirements with the director, then request the research, the records analysis and the plan in one prompt, reviewing only the final plan.",
       "ko": "본부장과 요구 사항을 확인한 뒤, 조사와 기록 분석과 계획을 프롬프트 하나로 한꺼번에 요청하고 완성된 계획만 검토하기"
      },
      {
       "t": "Confirm requirements with the director, then run cited research, analyze the records with code execution, and plan from the checked results.",
       "ko": "본부장과 요구 사항을 확인한 뒤, 출처 있는 조사와 코드 실행 분석을 하고 확인을 마친 결과로 계획을 세우기",
       "ok": true
      },
      {
       "t": "Run cited research and analyze the records with code execution first, then confirm with the director what decisions the plan should support.",
       "ko": "출처 있는 조사와 코드 실행 분석을 먼저 한 뒤, 계획이 도와야 할 결정이 무엇인지 본부장에게 확인하기"
      },
      {
       "t": "Confirm requirements with the director, then skip the records analysis and plan from Claude's estimate of typical 90-day turnover instead.",
       "ko": "본부장과 요구 사항을 확인한 뒤, 기록 분석은 건너뛰고 Claude가 추정한 일반적인 90일 이직률로 계획을 세우기"
      }
     ],
     "explain": {
      "good": "요청 메일에 결정할 것과 독자가 없으므로 요구 사항 확인이 먼저 와야 조사 범위가 정해짐. 그다음 조사, 계산, 종합을 단계로 나누고 단계마다 확인한 결과만 계획의 근거로 써야 함.",
      "wrongs": [
       "<b>A:</b> 다음 단계를 <b>요청 하나로 몰아넣음</b>. 중간 결과물이 없어 어느 단계에서 틀렸는지 확인할 수 없음.",
       "<b>C:</b> 요구 사항 확인이 <b>조사와 분석 뒤</b>에 옴. 무엇을 결정하려는지 모른 채 조사해 범위가 넓거나 엉뚱해짐.",
       "<b>D:</b> 근거가 <b>Claude의 일반 추정치</b>임. 가진 인사 기록으로 계산하지 않은 숫자가 계획의 근거가 됨."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "요구 사항 확인이 언제 오는지, 그 뒤 단계를 어떻게 나누는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "요구 사항은 조사 결과를 보고 나서 정해야 현실적이기 때문"
       },
       {
        "t": "요청을 한 번에 몰아 보내야 Claude가 전체 맥락을 이해하기 때문"
       },
       {
        "t": "결정할 것이 정해져야 조사 범위가 정해지고, 단계마다 확인해야 오류가 계획까지 넘어가지 않기 때문",
        "ok": true
       },
       {
        "t": "정리되지 않은 기록보다 일반적인 추정치가 더 안정적이기 때문"
       }
      ],
      "explain": "정답의 근거는 요청에 결정할 것이 빠져 있다는 조건임. 요구 사항을 먼저 확정하고, 이후 단계는 나눠서 확인한 결과만 다음 단계로 넘겨야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: From recommendations to an actionable plan",
     "ts": "4.1",
     "q": "Priya, an operations analyst, has finished a Claude-assisted analysis of warehouse returns. The supporting figures were calculated with code execution and checked against the source data. Claude then drafted the plan, which says: \"Improve packaging, speed up return processing, and communicate better with customers.\" Her manager reads it and says the team still cannot act on it, and that the packaging budget is his call. What is the BEST next step?",
     "ko": "운영 분석가 프리야가 Claude와 함께 물류센터 반품 분석을 마쳤음. 근거 수치는 코드 실행으로 계산했고 원자료와 대조도 끝냈음. 이어서 Claude가 쓴 계획 초안에는 \"포장 개선, 반품 처리 속도 향상, 고객 소통 강화\"라고만 적혀 있음. 매니저는 이대로는 팀이 실행할 수 없다고 했고, 포장 예산은 자신이 정할 일이라고 말함. 다음 단계로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude turn each recommendation into a task with an owner, deadline, metric, cited figure and assumptions, and list the decisions needed.",
       "ko": "권고마다 담당, 기한, 성공 지표, 근거 수치, 가정을 붙인 과제로 Claude가 바꾸게 하고, 결정이 필요한 항목은 따로 모으게 하기",
       "ok": true
      },
      {
       "t": "Rerun the whole analysis with a more capable model, since a stronger model will write a more specific plan from the same data.",
       "ko": "더 강력한 모델이 같은 데이터로 더 구체적인 계획을 쓸 것이므로 상위 모델로 분석 전체를 다시 돌리기"
      },
      {
       "t": "Have Claude turn each recommendation into a task with an owner and deadline, backing each one with industry benchmarks from its own knowledge.",
       "ko": "권고마다 담당과 기한을 붙인 과제로 Claude가 바꾸게 하고, 각 과제의 근거는 Claude가 알고 있는 업계 기준치로 채우게 하기"
      },
      {
       "t": "Have Claude turn each recommendation into a task with an owner, deadline and metric, and settle the packaging budget itself so the plan is final.",
       "ko": "권고마다 담당, 기한, 성공 지표를 붙인 과제로 Claude가 바꾸게 하고, 계획을 마무리하도록 포장 예산도 Claude가 정하게 하기"
      }
     ],
     "explain": {
      "good": "수치는 이미 계산하고 확인했으므로 부족한 것은 실행에 필요한 항목임. 과제마다 담당, 기한, 지표, 근거, 가정을 붙이고 예산처럼 매니저가 정할 항목은 따로 모아야 팀이 바로 움직일 수 있음.",
      "wrongs": [
       "<b>B:</b> 분석에는 문제가 없고 빠진 것은 계획의 구성 항목임. 모델을 바꿔도 담당, 기한, 지표가 저절로 생기지 않음.",
       "<b>C:</b> 근거가 <b>Claude가 아는 업계 기준치</b>임. 계산을 마친 반품 데이터 대신 출처를 설명할 수 없는 숫자가 들어감.",
       "<b>D:</b> 예산을 정하는 주체가 <b>Claude</b>임. 매니저가 자신이 정할 일이라고 했고, 권고가 결정처럼 굳어짐."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "계획의 근거를 어디서 가져오는지, 예산은 누가 정하는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "더 강력한 모델은 항상 더 구체적인 계획을 쓰기 때문"
       },
       {
        "t": "업계 기준치가 회사 데이터보다 설득력이 높기 때문"
       },
       {
        "t": "실행할 수 있는 계획에는 담당, 기한, 지표, 근거, 가정, 결정 항목이 필요하고 예산 결정은 매니저에게 있기 때문",
        "ok": true
       },
       {
        "t": "Claude가 정한 예산이 더 객관적이기 때문"
       }
      ],
      "explain": "정답의 근거는 수치는 확인을 마쳤고 실행 항목만 빠졌다는 조건임. 결정이 필요한 항목은 결정권자에게 남겨야 권고가 결정처럼 굳어지지 않음."
     }
    }
   ]
  },
  {
   "id": "p4c4",
   "ch": "CH 4",
   "obj": "4.2",
   "title": "기존 업무 흐름 통합·재설계",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "위임 매핑(delegation mapping): 업무 단계마다 Claude와 사람의 담당을 정하는 방법",
     "html": "<h4>① 같은 도구, 다른 결과</h4>\n      <ul>\n        <li>공식 준비 강좌의 예: 같은 계약 검토 업무에 Claude를 도입한 두 팀\n          <ul>\n            <li>A팀: 수정안 초안은 Claude, 최종 결정은 변호사. 검토 시간이 절반으로 줄고 품질 유지</li>\n            <li>B팀: 위험이 낮은 조항의 승인까지 감독 없이 Claude에게 맡김. 아무도 확인하지 않은 의무 조항이 계약에 들어갔고 도구 사용 중단</li>\n          </ul>\n        </li>\n        <li>두 팀의 차이는 도구 성능이 아니라 어떤 단계를 맡겼는지에서 생김</li>\n        <li>위임(Delegation): Claude에게 맡길 일과 사람이 할 일을 구분하는 역량. 이 파트의 기준 역량</li>\n        <li>위임 매핑의 결과물: 단계별 담당이 적힌 표 한 장</li>\n      </ul>\n      <h4>② 세 가지 분류</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>분류</th><th>뜻</th><th>예</th></tr>\n        <tr><td>AI 실행<span class=\"en\">(AI-executed)</span></td><td>Claude가 수행하고 사람은 일반 확인만</td><td>조항 추출, 정책 규칙 대조, 파일에서 항목 뽑기</td></tr>\n        <tr><td>사람 검토<span class=\"en\">(human-reviewed)</span></td><td>Claude가 수행하거나 초안을 만들고, 정해진 사람이 쓰기 전에 검토하고 결정</td><td>계약 수정안 초안, 환영 메시지 개인화</td></tr>\n        <tr><td>사람 유지<span class=\"en\">(human-retained)</span></td><td>사람이 수행하거나 결정</td><td>변경 승인·거절, 서명·발송, 금액 확정 확인</td></tr>\n      </table></div>\n      <ul>\n        <li>공식 준비 강좌는 같은 세 분류를 AI-appropriate, Collaborative, Human-retained로 부름</li>\n      </ul>\n      <h4>③ 판단 기준 네 가지</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>기준</th><th>묻는 질문</th><th>사람 쪽으로 기우는 경우</th></tr>\n        <tr><td>되돌릴 수 있는지<span class=\"en\">(Reversibility)</span></td><td>틀렸을 때 피해 전에 잡고 되돌릴 수 있는가</td><td>발송, 서명, 제출, 외부 공개</td></tr>\n        <tr><td>오류 비용<span class=\"en\">(Stakes)</span></td><td>틀리면 손해가 얼마나 큰가</td><td>금액, 법적 의무, 고객 관계</td></tr>\n        <tr><td>사람의 판단·공감 필요<span class=\"en\">(need for human judgment or empathy)</span></td><td>사람의 판단이나 공감이 결과의 핵심인가</td><td>징계·해고 통보, 불만 고객 응대, 민감한 개인 사정 안내</td></tr>\n        <tr><td>책임 소재<span class=\"en\">(Accountability)</span></td><td>결과에 누가 답하는가</td><td>담당자 명의의 결정과 승인</td></tr>\n      </table></div>\n      <ul>\n        <li>초안 작성은 맡길 수 있어도 책임은 맡길 수 없음. 결과에 답하는 사람은 그대로</li>\n        <li>네 기준은 단계마다 따로 적용. 업무 전체에 한 번만 적용하지 않음</li>\n      </ul>\n      <h4>④ 예시: 신규 입사자 온보딩 서류 업무</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>단계</th><th>되돌릴 수 있는지</th><th>오류 비용</th><th>판단·공감</th><th>책임</th><th>분류와 기능</th></tr>\n        <tr><td>인사 시스템 내보내기 파일에서 입사자 정보 추출</td><td>가능</td><td>낮음</td><td>필요 없음</td><td>인사 담당 확인</td><td>AI 실행 · 코드 실행</td></tr>\n        <tr><td>필수 서류 누락 대조(점검표 규칙)</td><td>가능</td><td>낮음</td><td>필요 없음</td><td>인사 담당 확인</td><td>AI 실행 · 스킬</td></tr>\n        <tr><td>환영 메시지 작성</td><td>가능</td><td>중간(첫인상)</td><td>필요(개인화)</td><td>팀장</td><td>사람 검토 · 초안은 Claude, 개인화 판단은 팀장</td></tr>\n        <tr><td>보상 금액이 승인안과 일치하는지 확인</td><td>어려움</td><td>높음</td><td>필요 없음</td><td>인사 책임자</td><td>사람 유지</td></tr>\n        <tr><td>서명된 처우 제안서 발송</td><td>불가</td><td>높음(법적 효력)</td><td>필요 없음</td><td>인사 책임자</td><td>사람 유지</td></tr>\n      </table></div>\n      <ul>\n        <li>아래 행으로 갈수록 되돌리기 어렵고 책임이 무거워짐</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "매핑 후 재설계: 기능 배치와 검토 관문(review gate)",
     "html": "<h4>① 단계별 기능 배치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>단계 성격</th><th>넣을 기능</th><th>이유</th></tr>\n        <tr><td>반복 절차, 정책 규칙 대조</td><td>스킬</td><td>매번 프롬프트를 쓰는 방식보다 결과가 일관됨</td></tr>\n        <tr><td>정확해야 하는 수치</td><td>코드 실행</td><td>추정 대신 계산 결과</td></tr>\n        <tr><td>매번 쓰는 참고 자료와 행동 규칙</td><td>프로젝트 지식 기반과 지침</td><td>대화마다 다시 넣지 않음</td></tr>\n        <tr><td>사람 유지 단계</td><td>검토 관문</td><td>나중에 덧붙이는 확인으로 두지 않음</td></tr>\n      </table></div>\n      <h4>② 검토 관문(review gate)</h4>\n      <ul>\n        <li>사람 유지 단계를 업무 흐름 안의 명시적 확인 지점으로 만든 것</li>\n        <li>정해 둘 것: 누가(책임 있는 역할), 무엇을(확인할 위험), 언제(다음 단계 전)</li>\n        <li>\"사람 검토 있음\"이라고만 적은 단계는 관문이 아님. 담당자와 확인 항목이 빠지면 바쁜 날 가장 먼저 생략됨</li>\n        <li>정책으로 정하는 관문과 같은 형식 ([[PART 06 CH 3|p6c3]])</li>\n      </ul>\n      <h4>③ 예시: 출장 경비 정산 업무 재설계</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 현재 흐름</span>① 담당자가 영수증을 보며 항목과 금액을 엑셀에 입력\n② 출장 규정 문서를 열어 항목마다 대조\n③ 엑셀로 합계와 한도 초과액 계산\n④ 초과 항목 사유 메모 작성\n⑤ 팀장 승인\n⑥ 재무팀 제출\n→ 모든 단계를 사람이 직접 처리</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 재설계 흐름</span>① 영수증 항목·금액 추출 → AI 실행 · 코드 실행(파일 처리)\n② 출장 규정 대조 → AI 실행 · 규정 대조 스킬\n③ 합계·한도 초과액 계산 → AI 실행 · 코드 실행\n④ 초과 항목 설명 초안 → 사람 검토 · Claude 초안, 담당자가 영수증과 대조 후 수정\n⑤ 승인·반려 → 사람 유지 · 검토 관문(팀장 / 초과 항목과 금액 / 제출 전)\n⑥ 재무팀 제출 → 사람 유지 · 담당자 명의로 실행. 제출 후 되돌리기 번거로움</div>\n      <ul>\n        <li>①~③: 기계적이고 되돌릴 수 있는 단계라 맡김. 숫자가 나오는 ①·③에는 계산 기능</li>\n        <li>④: 초안 성격이라 사람 검토. 담당자의 대조가 빠지면 사실상 자동화 단계</li>\n        <li>⑤·⑥: 책임이 걸린 결정과 실행이라 사람</li>\n        <li>업무가 달라도(계약 검토, 온보딩, 경비 정산) 같은 기준을 쓰면 같은 패턴: 기계적 단계와 초안은 맡기고, 수치 확정과 되돌릴 수 없는 행동은 사람</li>\n      </ul>\n      <h4>④ 과도한 위임(over-delegation)의 신호</h4>\n      <ul>\n        <li>검토자가 결과를 열어 보지 않고 승인만 누름</li>\n        <li>담당자가 결과의 근거를 설명하지 못함</li>\n        <li>오류를 팀보다 고객이나 외부가 먼저 발견</li>\n        <li>정해 둔 검토 관문이 바쁠 때마다 건너뛰어짐</li>\n        <li>하나라도 보이면 해당 단계를 사람 검토나 사람 유지로 되돌리고 관문을 다시 지정</li>\n      </ul>\n      <h4>⑤ 자기 업무에 적용하는 양식</h4>\n      <div class=\"sample\"><span class=\"sl\">예시 · 위임 매핑 작성 양식</span>업무: (예: 월간 고객 뉴스레터 발행)\n단계 | 되돌릴 수 있는가 | 틀리면 손해 | 결과에 답하는 사람 | 분류 | 기능 | 관문(누가 / 무엇을 / 언제)\n1.\n2.\n3.\n작성 순서: 단계를 먼저 모두 적고, 기능 열은 마지막에 채움.\n관문 열이 비어 있는 사람 유지·사람 검토 단계는 아직 설계가 끝나지 않은 상태.</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "위임 설계 판단 기준",
     "html": "__MAP:apply__\n      <h4>① 설계 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 업무 단계 나열<small>기능이 아닌 일 기준</small></span><span class=\"ar\">→</span><span class=\"nd\">② 세 기준 적용<small>되돌림·오류 비용·책임</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 분류<small>AI 실행·사람 검토·사람 유지</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 기능 배치<small>스킬·코드 실행·프로젝트</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 검토 관문 지정<small>누가·무엇을·언제</small></span></div>\n      <ul>\n        <li>①에서 기능을 먼저 떠올리지 않음. 일을 먼저 나누고 ④에서 기능을 맞춤</li>\n        <li>⑤가 빠지면 사람 검토 단계가 자동화 단계로 바뀜</li>\n      </ul>\n      <h4>② 단계 성격별 분류</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>단계 성격</th><th>분류</th><th>근거</th></tr>\n        <tr><td>되돌릴 수 있고 기계적. 추출, 규칙 대조, 분류</td><td>AI 실행 + 스킬</td><td>오류 비용이 낮고 절차를 스킬에 담을 수 있음</td></tr>\n        <tr><td>정확해야 하는 수치. 금액 산출, 재무 노출액 계산</td><td>AI 실행 + 코드 실행</td><td>추정 대신 계산</td></tr>\n        <tr><td>초안을 만들고 사람이 판단. 수정안, 개인화 메시지</td><td>사람 검토</td><td>작성은 Claude, 판단은 사람</td></tr>\n        <tr><td>결과에 책임이 걸린 확인. 승인·거절, 금액 확정</td><td rowspan=\"2\">사람 유지</td><td>책임은 위임되지 않음</td></tr>\n        <tr><td>되돌릴 수 없고 외부·법적 효력이 있음. 서명, 발송</td><td>실행 후 수정 불가</td></tr>\n        <tr><td>앞 단계에서 Claude 성과가 좋았음</td><td>다음 단계를 따로 판단</td><td>앞 단계의 정확도가 다음 단계의 위험을 낮추지 않음</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 초안 품질이 좋다는 이유로 결정권까지 넘김. 과도한 위임(over-delegation)</p><p><b>틀린 이유</b> 초안 품질과 결정의 책임은 별개</p><p class=\"mo\"><b>맞는 선택</b> 결정과 되돌릴 수 없는 행동은 사람 유지</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 앞 단계가 잘 됐다는 이유로 다음 단계도 따로 판단하지 않고 넘김. 후광 위임(halo delegation)</p><p><b>틀린 이유</b> 앞 단계의 정확도가 다음 단계의 위험을 낮추지 않음</p><p class=\"mo\"><b>맞는 선택</b> 단계마다 세 기준을 따로 적용</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"Claude 초안 + 사람 검토\"라고 적었지만 실제 검토자가 정해지지 않음</p><p><b>틀린 이유</b> 이름만 사람 검토이고 사실상 자동화 단계</p><p class=\"mo\"><b>맞는 선택</b> 누가, 무엇을, 언제 확인할지 정한 검토 관문</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 만들어 둔 스킬이나 선호하는 기능을 중심으로 매핑</p><p><b>틀린 이유</b> 일에 맞지 않는 기능이 배치됨</p><p class=\"mo\"><b>맞는 선택</b> 일을 먼저 단계로 나누고 기능은 마지막에 배치</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위험이 낮은 기계적 단계까지 사람이 계속 직접 처리</p><p><b>틀린 이유</b> 도입 효과가 없고 사람의 시간이 낭비됨</p><p class=\"mo\"><b>맞는 선택</b> 되돌릴 수 있고 기계적인 단계는 AI 실행</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude의 자기 점검이나 \"확신 없으면 보류\" 지시를 사람 관문 대신 둠</p><p><b>틀린 이유</b> 같은 모델의 자기 점검은 책임 있는 확인이 아님</p><p class=\"mo\"><b>맞는 선택</b> 사람이 맡는 검토 관문 지정</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Extending what Claude does",
     "ts": "4.2",
     "q": "A procurement team at a manufacturing company uses Claude to draft redline suggestions for supplier contract renewals, and a buyer reviews each draft before anything is agreed. After three months of accurate drafts, the team lead, Marcus, proposes letting Claude also approve renewals under a set value and send them for e-signature automatically, so buyers can focus on larger contracts. What is the MOST appropriate response?",
     "ko": "제조 회사 구매팀이 공급업체 계약 갱신의 수정안 초안을 Claude로 쓰고, 합의 전에 구매 담당자가 초안마다 검토함. 석 달 동안 초안이 정확하자 팀장 마커스가 일정 금액 이하 갱신은 Claude가 승인하고 전자 서명 발송까지 자동으로 하게 해서 구매 담당자가 큰 계약에 집중하게 하자고 제안함. 가장 적절한 대응은 무엇인가?",
     "opts": [
      {
       "t": "Keep Claude drafting redlines for a named buyer to review, but let it approve and send low-value renewals for e-signature on its own.",
       "ko": "Claude는 계속 수정안 초안을 쓰고 지정된 구매 담당자가 검토하되, 소액 갱신의 승인과 전자 서명 발송은 Claude가 직접 하게 하기"
      },
      {
       "t": "Keep Claude drafting redlines for a named buyer to review, but let it approve renewals it is confident about and route the rest to that buyer.",
       "ko": "Claude는 계속 수정안 초안을 쓰고 지정된 구매 담당자가 검토하되, Claude가 확신하는 갱신은 직접 승인하고 나머지만 그 담당자에게 넘기기"
      },
      {
       "t": "Stop using Claude for renewals entirely, since any automation in the contract process creates a legal risk the team cannot accept.",
       "ko": "계약 과정의 자동화는 무엇이든 팀이 감당할 수 없는 법적 위험을 만들므로 갱신 업무에서 Claude 사용을 전부 중단하기"
      },
      {
       "t": "Keep Claude drafting redlines for a named buyer to review, and keep approval and the e-signature send with that same buyer.",
       "ko": "Claude는 계속 수정안 초안을 쓰고 지정된 구매 담당자가 검토하며, 승인과 전자 서명 발송도 그 담당자가 맡게 하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "승인과 전자 서명 발송은 되돌리기 어렵고 법적 효력과 책임이 걸린 단계임. 초안 품질이 좋다는 사실은 이 단계의 위험을 낮추지 않으므로 Claude는 초안을 맡고 승인과 발송은 지정된 구매 담당자가 맡아야 함.",
      "wrongs": [
       "<b>A:</b> 소액 갱신의 승인과 발송을 <b>석 달간의 초안 성과</b>를 근거로 넘김. 초안의 정확도가 서명 발송의 위험을 낮추지 않는 후광 위임임.",
       "<b>B:</b> 사람 관문 대신 <b>Claude의 자기 판단</b>을 둠. 같은 모델의 자기 점검은 책임 있는 확인이 아님.",
       "<b>C:</b> 되돌릴 수 있는 초안 작성까지 막아 도입 효과를 버림. 문제는 승인과 발송 단계에만 있음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "초안 작성과 승인 및 서명 발송을 같은 기준으로 판단해도 되는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "Claude가 확신 정도를 스스로 판단하면 사람 검토와 같은 효과가 있기 때문"
       },
       {
        "t": "계약 업무에는 Claude를 쓸 수 없기 때문"
       },
       {
        "t": "승인과 서명 발송은 되돌리기 어렵고 책임이 걸린 단계라, 앞 단계 성과와 따로 판단해 사람이 맡아야 하기 때문",
        "ok": true
       },
       {
        "t": "석 달간 정확했다면 금액이 작은 계약은 위험이 없기 때문"
       }
      ],
      "explain": "정답의 근거는 제안된 단계가 승인과 서명 발송이라는 점임. 단계마다 되돌릴 수 있는지, 손해와 책임이 어떤지를 따로 따져야 하고, 이 단계는 사람 유지에 해당함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: A review step that stopped working",
     "ts": "4.2",
     "q": "Two months ago, Leila, a customer support lead, redesigned the refund-reply process: Claude drafts each reply, and an agent reviews it before sending. She now finds that agents approve drafts in bulk at the end of each shift without opening the account records. Last week one customer received a reply with the wrong refund amount, and the customer noticed the error before the team did. What should Leila do FIRST?",
     "ko": "고객지원 리드 레일라가 두 달 전 환불 답변 절차를 바꿨음. Claude가 답변 초안을 쓰고 상담원이 검토한 뒤 발송함. 그런데 상담원들이 근무가 끝날 때 고객 계정 기록을 열어 보지 않고 초안을 한꺼번에 승인하고 있다는 것을 알게 됨. 지난주에는 한 고객이 잘못된 환불 금액이 적힌 답변을 받았고, 팀보다 고객이 먼저 오류를 발견했음. 레일라가 가장 먼저 해야 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Redefine the review step so the assigned agent checks a random sample of replies against the account records at the end of each shift.",
       "ko": "배정된 상담원이 근무가 끝날 때 답변 일부를 무작위로 골라 계정 기록과 대조하도록 검토 단계를 다시 정하기"
      },
      {
       "t": "Remove the review step, since agents are not really doing it anyway, and let Claude send the replies directly to save time.",
       "ko": "상담원이 어차피 제대로 검토하지 않으므로 검토 단계를 없애고 시간을 아끼도록 Claude가 바로 답변을 보내게 하기"
      },
      {
       "t": "Redefine the review step so the assigned agent checks each reply's refund amount against the account record before it is sent.",
       "ko": "배정된 상담원이 답변마다 환불 금액을 계정 기록과 대조한 뒤 발송하도록 검토 단계를 다시 정하기",
       "ok": true
      },
      {
       "t": "Redefine the review step so Claude checks each reply's refund amount against the account record before the agent approves the batch.",
       "ko": "상담원이 한꺼번에 승인하기 전에 Claude가 답변마다 환불 금액을 계정 기록과 대조하도록 검토 단계를 다시 정하기"
      }
     ],
     "explain": {
      "good": "열어 보지 않고 승인하고, 오류를 고객이 먼저 발견한 것은 과도한 위임의 신호임. 환불 금액은 돈이 걸린 항목이므로 누가(배정된 상담원), 무엇을(금액과 계정 기록), 언제(발송 전) 확인할지 정해 검토 관문을 되살려야 함.",
      "wrongs": [
       "<b>A:</b> 확인 범위가 <b>일부 표본</b>이고 시점도 근무 끝이라, 표본에 들지 않은 답변의 금액 오류는 그대로 나감.",
       "<b>B:</b> 되돌리기 어려운 고객 발송의 책임이 사라짐. 검토가 형식만 남은 문제를 검토를 없애는 방식으로 풀 수 없음.",
       "<b>D:</b> 금액을 대조하는 주체가 <b>Claude</b>임. 같은 모델의 자기 점검은 책임 있는 사람 확인을 대신하지 못하고, 상담원의 일괄 승인도 그대로 남음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "다시 정한 검토 단계에서 누가, 얼마나, 언제 확인하는지 볼 것."
    }
   ]
  },
  {
   "id": "p7c3",
   "ch": "CH 5",
   "obj": "4.3",
   "title": "반복 업무 흐름 설계와 개선",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "반복 업무 흐름(repeatable workflow): 여러 번 돌려도, 다른 사람이 써도 같은 결과가 나오는 업무 흐름",
     "html": "<h4>① 반복 업무 흐름의 구성</h4>\n      <ul>\n        <li>한 사람의 대화 습관에 기대지 않고 설정에 담아 둔 업무 흐름</li>\n        <li>확인 방법: 동료가 같은 입력으로 돌렸을 때 같은 형식과 품질의 결과가 나오는가</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>담을 곳</th><th>담는 것</th></tr>\n        <tr><td>프로젝트 지침</td><td>항상 지킬 규칙. 독자, 형식, 검증 습관</td></tr>\n        <tr><td>지식 기반</td><td>매번 참고할 자료. 용어집, 가격표, 정책 원문</td></tr>\n        <tr><td>스킬</td><td>순서가 있는 절차. 서식 변환, 비교표 작성</td></tr>\n        <tr><td>커넥터</td><td>매번 같은 곳에서 가져오는 데이터. 공유 드라이브 폴더, 메일 ([[PART 05 CH 2|p5c2]])</td></tr>\n        <tr><td>검토 관문</td><td>사람이 확인할 단계와 담당자 ([[CH 4|p4c4]])</td></tr>\n      </table></div>\n      <h4>② 개선 순서</h4>\n      <ul>\n        <li>문제 해결은 나빠진 결과를 고치는 일. 이 챕터의 개선은 이미 돌아가는 업무 흐름을 덜 수고롭고 더 일관되게 만드는 일</li>\n      </ul>\n      <div class=\"flow\"><span class=\"nd\">① 관찰<small>한 회차의 수작업 기록</small></span><span class=\"ar\">→</span><span class=\"nd\">② 마찰 찾기<small>반복·수정·편차</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 설정으로 옮기기<small>지침·지식 기반·스킬</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 효과 측정<small>시간·수정 횟수·일관성</small></span></div>\n      <ul>\n        <li>④에서 목표에 도달하면 멈추고, 미달이면 ②로 돌아가 다음 항목 선택</li>\n      </ul>\n      <h4>③ 마찰 신호(friction signals)</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>신호</th><th>현장 모습</th><th>의미</th><th>옮길 곳</th></tr>\n        <tr><td>반복<span class=\"en\">(Repetition)</span></td><td>매번 같은 배경 설명이나 참고 자료를 대화에 붙여넣음</td><td>저장된 맥락이 없음</td><td>지식 기반, 프로젝트 지침</td></tr>\n        <tr><td>수정<span class=\"en\">(Correction)</span></td><td>매 결과에서 같은 결함을 손으로 고침</td><td>결함을 막는 설정이 없음</td><td>프로젝트 지침, 스킬</td></tr>\n        <tr><td>편차<span class=\"en\">(Variance)</span></td><td>같은 과업인데 사람마다 결과 형식과 품질이 다름</td><td>공유 기준이 없음</td><td>공유 스킬, 지식 기반</td></tr>\n      </table></div>\n      <h4>④ 개선 후보 목록(optimization backlog)</h4>\n      <ul>\n        <li>업무 한 회차를 실제로 돌면서 손으로 하는 모든 단계와 걸린 시간을 적은 목록</li>\n        <li>마찰이 눈에 보이지 않을 때 개선 후보를 찾는 방법</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 주간 SNS 성과 보고의 개선 후보 목록</span>단계 | 손으로 하는 일 | 시간 | 신호 | 옮길 곳\n1 | 브랜드 표기 규칙 문서를 대화에 붙여넣음 | 3분 | 반복 | 지식 기반\n2 | 채널별 성과 파일 3개 업로드 | 3분 | 해당 없음 | 매주 바뀌는 입력이라 그대로 둠\n3 | 증감률을 계산기로 다시 확인 | 8분 | 수정 | 코드 실행으로 계산\n4 | 결론 문단을 \"다음 주 실행 항목\" 형식으로 고쳐 씀 | 6분 | 수정 | 프로젝트 지침\n5 | 팀원 3명의 보고서 형식을 하나로 맞춤 | 15분 | 편차 | 공유 스킬</div>\n      <ul>\n        <li>매주 바뀌는 데이터(이번 주 성과 파일)는 설정으로 옮길 대상이 아님. 그 회차의 입력</li>\n        <li>시간 열이 우선순위 근거. 위 예에서는 5번 형식 맞추기가 가장 큰 개선 후보</li>\n        <li>통합(consolidate): 따로 실행하던 단계 중 함께 처리할 수 있는 것을 하나의 요청이나 절차로 묶는 방식. 예: 인스타그램, 유튜브, 블로그 요약을 같은 형식의 표 하나로 한 번에 요청</li>\n        <li>앞 단계 결과를 확인해야 다음 단계로 갈 수 있는 작업은 묶지 않음 ([[PART 01 CH 2|p2c2]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "설정 위치 고르기, 병행 비교 후 확정, 효과 측정",
     "html": "<h4>① 규칙·참고 자료·절차 구분<span class=\"en\">(Rule / Reference / Procedure test)</span></h4>\n      <div class=\"tbl\"><table>\n        <tr><th>수정의 성격</th><th>업무 예</th><th>설정 위치</th><th>잘못 넣었을 때</th></tr>\n        <tr><td>규칙: 항상 지킬 행동</td><td>수치마다 출처 표시, 고객 문서는 존댓말</td><td>프로젝트 지침</td><td>지식 기반 문서 속에 두면 사실 자료와 섞여 규칙으로 관리하기 어려움</td></tr>\n        <tr><td>참고 자료: 확인할 사실</td><td>브랜드 용어집, 가격표, 정책 원문</td><td>지식 기반</td><td>지침에 통째로 넣으면 모든 요청이 무거워짐</td></tr>\n        <tr><td>절차: 순서가 있는 여러 단계</td><td>견적 비교표 작성 6단계, 보고서 서식 정리</td><td>스킬. 계정 단위라 여러 프로젝트에서 재사용</td><td>지침 한 줄로 줄이면 단계가 사라짐</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 고객사 분기 리포트 업무의 설정 배치</span>[프로젝트 지침: 규칙]\n- 모든 수치 옆에 출처 파일명을 괄호로 표시\n- 데이터에 없는 수치는 \"미확인\"으로 표시하고 추정하지 않음\n[지식 기반: 참고 자료]\n- 고객사 브랜드 용어집(최신 개정판). 이전 버전 파일은 삭제\n- 계약 범위 요약본\n[스킬: 절차]\n1. 올린 성과 데이터에서 지표 6개 추출\n2. 코드 실행으로 전 분기 대비 증감률 계산\n3. 고객사 리포트 양식에 맞춰 표 작성\n4. 핵심 성과 3개와 다음 분기 제안 2개 작성</div>\n      <h4>② 병행 비교 후 확정</h4>\n      <ul>\n        <li>설정을 바꾼 뒤 몇 회차 동안은 기존 방식도 쓸 수 있게 두고 결과 비교</li>\n        <li>이유: 모두가 쓰는 업무 흐름에 나쁜 변경이 들어가면 그 비용도 모든 사람에게 쌓임</li>\n        <li>몇 번의 실행으로 이득이 확인되면 기본 방식으로 확정</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 설정 변경 확정 계획</span>변경 내용: 주간 보고 서식 스킬 도입(팀원 3명 공통)\n비교 기간: 3주. 기존 방식 문서는 삭제하지 않고 유지\n비교 지표: 팀장의 형식 맞추기 시간, 보고서당 수정 요청 횟수\n확정 기준: 3주 평균 형식 맞추기 시간이 절반 이하이고 수정 요청이 늘지 않으면 기본 방식으로 확정</div>\n      <h4>③ 측정 지표 고르기</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>지표</th><th>세는 것</th><th>잘 맞는 업무</th></tr>\n        <tr><td>회차당 절약 시간</td><td>한 회차를 끝내는 데 드는 시간</td><td>내부 초안, 반복 정리 업무</td></tr>\n        <tr><td>수정 횟수</td><td>내보내기 전에 고친 횟수, 검토에서 나온 지적 수</td><td>결과 품질이 문제였던 업무</td></tr>\n        <tr><td>사람 간 일관성</td><td>담당자별 결과 형식과 품질의 차이</td><td>여러 사람이 같은 과업을 하는 업무, 고객용 보고서</td></tr>\n      </table></div>\n      <ul>\n        <li>시간이 가장 재기 쉬운 지표. 고객용 보고서는 속도보다 일관성과 정확성이 중요</li>\n        <li>지표를 먼저 정해야 멈출 시점도 정해짐. 목표에 도달한 뒤의 추가 조정은 그 자체로 반복 수고</li>\n        <li>줄이려는 숫자를 직접 줄이는 변경 선택</li>\n      </ul>\n      <h4>④ 예시: 변경 전후 (주간 SNS 성과 보고, 개선한 단계만)</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>단계</th><th>변경 전</th><th>바꾼 것</th><th>변경 후</th></tr>\n        <tr><td>표기 규칙 붙여넣기</td><td>3분</td><td>지식 기반에 업로드</td><td>0분</td></tr>\n        <tr><td>증감률 재확인</td><td>8분</td><td>코드 실행으로 계산</td><td>2분(계산식 확인)</td></tr>\n        <tr><td>결론 문단 고쳐 쓰기</td><td>6분</td><td>지침에 형식 규칙 추가</td><td>1분</td></tr>\n        <tr><td>형식 맞추기</td><td>15분</td><td>공유 서식 스킬</td><td>4분</td></tr>\n        <tr><td>합계</td><td>32분</td><td></td><td>7분</td></tr>\n      </table></div>\n      <ul>\n        <li>설명을 위한 예시 수치</li>\n        <li>변경 후에도 확인 시간이 0이 되지 않는 단계가 있음. 계산 결과와 최종 보고서는 계속 사람이 확인</li>\n      </ul>\n      <h4>⑤ 동료에게 넘기는 업무 흐름</h4>\n      <ul>\n        <li>만든 사람이 빠진 뒤 동료가 소유하고 운영하는 경우. 같은 입력으로 새 담당자가 같은 결과를 얻으면 이전 완료</li>\n        <li>넘길 것\n          <ul>\n            <li>프로젝트 지침과 지식 기반의 편집 권한</li>\n            <li>스킬 원본 파일. 공유받은 스킬은 받은 사람이 고칠 수 없음 (<a href=\"https://support.claude.com/ko/articles/12512180\" target=\"_blank\" rel=\"noopener\">스킬 도움말 ↗</a>)</li>\n            <li>새 담당자 계정으로 다시 연결할 커넥터 목록. 커넥터 인증은 사람마다 따로 함 (<a href=\"https://support.claude.com/ko/articles/11176164\" target=\"_blank\" rel=\"noopener\">커넥터 도움말 ↗</a>)</li>\n            <li>검토 관문의 담당자 변경</li>\n            <li>시험 실행 기록과 알려진 한계</li>\n          </ul>\n        </li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "반복 업무 흐름 개선 판단 기준",
     "html": "__MAP:fix__\n      <h4>① 상황별 선택</h4>\n      <ul>\n        <li>문항 형태: 업무 흐름의 불편을 보여 주고 어떤 변경이 가장 효과적인지 묻는 경우가 많음. 먼저 어떤 신호인지, 무엇을 줄이려는지 확인</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>매번 같은 배경 자료를 붙여넣음</td><td>지식 기반에 업로드</td><td>참고 자료는 한 번 올려 두면 모든 대화에서 참조</td></tr>\n        <tr><td>매번 같은 검증 행동을 요청함. 예: 출처 표시</td><td>프로젝트 지침에 규칙 추가</td><td>규칙은 요청하지 않아도 모든 대화에 적용</td></tr>\n        <tr><td>매번 같은 여러 단계 서식 작업을 손으로 함</td><td>스킬로 절차화</td><td>단계가 그대로 보존되고 여러 프로젝트에서 재사용</td></tr>\n        <tr><td>사람마다 결과 형식이 달라 검토자가 맞추느라 시간을 씀</td><td>공유 서식 스킬</td><td>측정 대상(맞추는 시간)의 원인인 편차를 직접 없앰</td></tr>\n        <tr><td>동료에게 넘기면 결과가 달라짐</td><td>규칙, 자료, 절차를 설정에 담고 동료가 같은 입력으로 시험 실행</td><td>한 사람의 대화 습관에 기댄 흐름은 반복되지 않음</td></tr>\n        <tr><td>어디서 시간이 드는지 아무도 모름</td><td>한 회차를 돌며 개선 후보 목록 작성</td><td>측정 없이 고른 변경은 추측</td></tr>\n        <tr><td>개인 실험에서 효과를 본 변경을 팀 전체에 적용하려 함</td><td>몇 회차 병행 비교 후 확정</td><td>나쁜 변경의 비용도 모두에게 쌓임</td></tr>\n        <tr><td>목표 지표에 이미 도달</td><td>조정 중단</td><td>추가 조정 자체가 새로운 수고</td></tr>\n      </table></div>\n      <ul>\n        <li>정답은 대개 줄이려는 지표의 원인을 직접 없애는 변경</li>\n      </ul>\n      <h4>② 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 상위 모델로 올리면 모든 것이 나아진다고 판단</p><p><b>틀린 이유</b> 형식 편차나 반복 붙여넣기는 모델 등급과 무관</p><p class=\"mo\"><b>맞는 선택</b> 신호에 맞는 설정 위치로 옮기기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 검토자를 늘리거나 마감을 앞당김</p><p><b>틀린 이유</b> 수고를 옮기거나 나눌 뿐 원인은 남음</p><p class=\"mo\"><b>맞는 선택</b> 마찰의 원인을 설정으로 없앰</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 절차를 지침 한 줄로, 참고 자료를 지침에 통째로 넣음</p><p><b>틀린 이유</b> 설정 위치가 틀려 개선이 자리 잡지 않음</p><p class=\"mo\"><b>맞는 선택</b> 규칙은 지침, 참고 자료는 지식 기반, 절차는 스킬</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 효과를 확인하지 않고 팀 전체의 기본 설정을 바로 바꿈</p><p><b>틀린 이유</b> 나쁜 변경의 비용이 모두에게 쌓임</p><p class=\"mo\"><b>맞는 선택</b> 몇 회차 병행 비교 후 확정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 측정 없이 빨라진 느낌으로 판단하거나, 목적과 맞지 않는 지표 선택</p><p><b>틀린 이유</b> 정확성이 목표인 고객용 보고서를 작성 시간으로만 평가하면 품질 저하를 놓침</p><p class=\"mo\"><b>맞는 선택</b> 업무 목적에 맞는 지표를 먼저 정함</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 효율을 이유로 사람 검토 단계를 없애고 외부 발송까지 맡김</p><p><b>틀린 이유</b> 과도한 위임. 되돌릴 수 없는 단계의 책임이 사라짐</p><p class=\"mo\"><b>맞는 선택</b> 검토 관문 유지 ([[CH 4|p4c4]], [[PART 06|part:p6]])</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Grade newsletters",
     "ts": "4.3",
     "q": "Three teachers at a middle school each use Claude to draft a weekly newsletter for parents of the same grade. Their drafts come back with different section orders, headings and levels of detail, so Mr. Okafor, the grade coordinator, spends about an hour every Friday reworking them into one consistent format. The school wants to cut that Friday hour without adding staff. Which change MOST directly addresses this goal?",
     "ko": "한 중학교의 교사 세 명이 각자 Claude로 같은 학년 학부모에게 보낼 주간 소식지 초안을 씀. 초안마다 섹션 순서, 제목, 자세한 정도가 달라서 학년 부장 오카포 선생님이 매주 금요일 한 시간가량 하나의 형식으로 고쳐 맞춤. 학교는 인력을 늘리지 않고 이 금요일 한 시간을 줄이고 싶어 함. 이 목표를 가장 직접 해결하는 변경은 무엇인가?",
     "opts": [
      {
       "t": "Move all three teachers to the most capable model so that each of their newsletter drafts comes back at a higher overall quality.",
       "ko": "교사 세 명 모두 가장 강력한 모델로 바꿔 각자의 소식지 초안 품질을 전반적으로 높이기"
      },
      {
       "t": "Set up one shared newsletter Skill with the section order and headings, and have all three teachers draft with it every week.",
       "ko": "섹션 순서와 제목을 담은 공유 소식지 스킬 하나를 만들고 교사 세 명 모두 매주 그 스킬로 초안을 쓰게 하기",
       "ok": true
      },
      {
       "t": "Set up one shared newsletter Skill with the section order and headings, but let each teacher choose whether to use it or keep their own way.",
       "ko": "섹션 순서와 제목을 담은 공유 소식지 스킬 하나를 만들되, 쓸지 말지는 교사마다 각자 고르게 하기"
      },
      {
       "t": "Set up a personal newsletter Skill for each teacher with their own section order and headings, and have each draft with it weekly.",
       "ko": "교사마다 자기 섹션 순서와 제목을 담은 개인 소식지 스킬을 만들고 각자 매주 그 스킬로 초안을 쓰게 하기"
      }
     ],
     "explain": {
      "good": "금요일 한 시간은 교사마다 형식이 다른 편차 때문에 생김. 세 교사가 모두 같은 공유 스킬로 쓰면 편차의 원인이 사라져 부장이 맞추는 시간이 직접 줄어듦.",
      "wrongs": [
       "<b>A:</b> 형식 편차는 모델 등급과 관계없음. 품질이 높아져도 세 사람의 형식은 여전히 다름.",
       "<b>C:</b> 사용 여부를 <b>교사마다 고르게</b> 하면 한 명만 빠져도 편차가 남아 금요일 작업이 계속됨.",
       "<b>D:</b> 스킬의 범위가 <b>교사 개인</b>임. 각자는 일정해져도 세 교사 사이의 형식 차이는 그대로 남음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "부장의 시간이 무엇 때문에 드는지, 설정이 세 교사 모두에게 같게 적용되는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "상위 모델은 형식을 저절로 통일하기 때문"
       },
       {
        "t": "줄이려는 시간의 원인이 교사 간 형식 편차이고, 모두가 쓰는 공유 스킬이 그 편차를 직접 없애기 때문",
        "ok": true
       },
       {
        "t": "스킬은 개인별로 만들수록 효과가 크기 때문"
       },
       {
        "t": "공유 스킬은 일부만 써도 전체 형식이 맞춰지기 때문"
       }
      ],
      "explain": "정답의 근거는 줄이려는 지표의 원인이 편차라는 점임. 편차는 모두가 같은 절차를 쓸 때만 사라지므로 공유 스킬을 세 교사 모두 써야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Vendor report rollout",
     "ts": "4.3",
     "q": "Two weeks ago, Ana, an operations analyst, changed her own vendor-report setup by adding a new template and a checking step. Over those two weeks her report time fell from about 50 to 30 minutes. She now wants to put the same change into the shared Project that six colleagues use for their own vendor reports, starting tomorrow, and replace the current setup. What is the MOST appropriate next step?",
     "ko": "운영 분석가 아나가 2주 전 자기 공급업체 보고서 설정에 새 양식과 확인 단계를 넣었음. 2주 동안 보고서 작성 시간이 약 50분에서 30분으로 줄었음. 이제 동료 여섯 명이 각자의 공급업체 보고서에 쓰는 공유 프로젝트에도 내일부터 같은 변경을 넣고 지금 설정을 바꾸려 함. 다음 단계로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Update the shared Project tomorrow as planned, since her own two weeks of results already prove the time savings for everyone.",
       "ko": "자기 2주 결과가 이미 시간 절약을 증명했으므로 계획대로 내일 공유 프로젝트를 바꾸기"
      },
      {
       "t": "Pilot the change in the shared Project for a few cycles while the old setup stays available, then compare time and edits.",
       "ko": "기존 설정을 그대로 쓸 수 있게 둔 채 공유 프로젝트에서 몇 회차 시범 운영하고, 시간과 수정 횟수를 비교하기",
       "ok": true
      },
      {
       "t": "Pilot the change in the shared Project for a few cycles, removing the old setup now so that colleagues cannot fall back on it.",
       "ko": "공유 프로젝트에서 몇 회차 시범 운영하되, 동료들이 되돌아가지 못하도록 기존 설정은 지금 없애기"
      },
      {
       "t": "Pilot the change in the shared Project for a few cycles while the old setup stays available, then decide by how fast it feels.",
       "ko": "기존 설정을 그대로 쓸 수 있게 둔 채 공유 프로젝트에서 몇 회차 시범 운영하고, 빨라진 느낌으로 결정하기"
      }
     ],
     "explain": {
      "good": "효과는 한 사람의 업무에서만 확인됐고, 여섯 명이 쓰는 설정에 나쁜 변경이 들어가면 그 비용이 모두에게 쌓임. 기존 설정을 남겨 둔 채 몇 회차 병행하고 측정값으로 비교한 뒤 확정해야 함.",
      "wrongs": [
       "<b>A:</b> 개인 실험 결과만으로 팀 전체 기본 설정을 바로 바꿈. 나쁜 변경이면 여섯 명 모두가 비용을 치름.",
       "<b>C:</b> 기존 설정을 <b>지금 없애면</b> 변경이 맞지 않는 동료가 돌아갈 곳이 없음. 병행 비교가 되지 않음.",
       "<b>D:</b> 결정 기준이 <b>느낌</b>임. 측정 없이 판단하면 효과도, 품질 저하도 확인할 수 없음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "시범 운영 중 기존 설정을 어떻게 두는지, 무엇으로 결정하는지 볼 것."
    }
   ]
  },
  {
   "id": "p4c5",
   "ch": "CH 6",
   "obj": "4.4",
   "title": "이해관계자 대상 가치·한계 설명",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "과장 표현(overclaiming)과 정확한 설명",
     "html": "<h4>① 설명의 대상</h4>\n      <ul>\n        <li>이해관계자: 업무 흐름 변경에 영향을 받거나 승인, 예산, 도입 여부를 정하는 사람. 임원, 실무 책임자, 위험·보안 담당, 현장 사용자</li>\n        <li>과장 표현: 사람 확인 단계를 문장에서 지우거나 측정 근거 없이 능력을 부풀리는 설명. 예: \"완전 자동화\", \"Claude가 처리함\", \"사람만큼 잘함\"</li>\n      </ul>\n      <h4>② 정확한 설명과 신뢰</h4>\n      <ul>\n        <li>한계를 가치만큼 분명하게 말함</li>\n        <li>과장한 설명은 처음 눈에 띈 실수에서 신뢰를 잃고, 그 뒤에는 정확한 설명도 의심받음</li>\n        <li>이해관계자에게 Claude의 역할과 한계를 정직하게 알리는 일은 책임(Diligence)과 연결됨</li>\n        <li>설명에 들어갈 네 가지\n          <ul>\n            <li>도구가 실제로 하는 일</li>\n            <li>사람이 확인하는 지점</li>\n            <li>알려진 한계</li>\n            <li>측정된 성과</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>③ 과장 표현과 고쳐 쓴 표현</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>과장 표현</th><th>문제</th><th>고쳐 쓴 표현</th></tr>\n        <tr><td>\"계약 검토가 완전 자동화됨\"</td><td>사람 확인 단계가 사라진 것처럼 읽힘</td><td>\"Claude가 조항 추출과 수정안 초안을 맡고, 변경 승인은 법무 담당자가 함\"</td></tr>\n        <tr><td>\"Claude가 고객 문의를 처리함\"</td><td>누가 발송을 결정하는지 문장에서 빠짐</td><td>\"Claude가 답변 초안을 쓰고 상담원이 확인 후 발송함\"</td></tr>\n        <tr><td>\"사람만큼 잘함\"</td><td>측정 근거 없이 판단을 대신한다는 인상</td><td>\"시범 운영 기간 초안의 수정 비율은 측정치 기준 ○%\"</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 과장된 사내 공지</span>법무팀 계약 검토에 Claude를 도입해 검토가 완전 자동화됨. 앞으로 일반 계약은 법무팀 확인 없이 진행 가능.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 고쳐 쓴 사내 공지</span>법무팀 계약 검토 절차에 Claude 도입\n- Claude가 하는 일: 조항 추출, 표준 조건과의 차이 표시, 수정안 초안 작성\n- 사람이 하는 일: 모든 변경의 승인·거절과 서명은 법무 담당자\n- 알려진 한계: 원문에 없는 조항 번호를 인용할 수 있음. 인용 조항은 원문과 대조 후 사용\n- 성과: 4주 시범 운영의 건당 검토 시간 측정 결과 첨부(측정 방법 포함)</div>\n      <ul>\n        <li>성과 수치는 시범 운영에서 실제로 잰 값</li>\n        <li>Claude에게 절감률을 추정하게 한 숫자는 성과 근거가 아님. 보고 전에 측정 기록과 계산으로 확인 ([[PART 02 CH 3|p3c3]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "청중별 설명 구성",
     "html": "<h4>① 청중별 강조점</h4>\n      <ul>\n        <li>같은 업무 흐름과 같은 사람 확인 단계를 설명해도 청중마다 강조점이 다름</li>\n        <li>바뀌는 것은 강조와 세부 수준. 사람 확인 단계와 한계는 어느 청중에게도 빠지지 않음</li>\n        <li>목적: 기대치를 실제 능력 범위에 맞춰 나중에 놀랄 일을 없앰</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>청중</th><th>관심사</th><th>설명의 중심</th></tr>\n        <tr><td>AI 이해도가 높은 실무 책임자. 예: 법무 리드</td><td>어떻게 작동하고 어디서 틀리는가</td><td>기능 세부, 알려진 실패 유형, 사람이 맡은 확인 단계</td></tr>\n        <tr><td>결과 중심 임원</td><td>무엇이 얼마나 좋아지는가</td><td>측정된 성과 수치, 그대로 유지되는 승인 기준</td></tr>\n        <tr><td>위험·보증 담당</td><td>무엇이 통제되는가</td><td>사람이 모든 조건을 검토·승인하는 통제 구조, 데이터 처리 방식</td></tr>\n        <tr><td>현장 사용자</td><td>업무가 어떻게 바뀌는가</td><td>맡기는 단계, 직접 확인할 항목, 자주 보이는 오류 유형</td></tr>\n        <tr><td>AI 이해도가 낮은 이해관계자. 예: 다른 부서 결재권자</td><td>믿고 맡겨도 되는가</td><td>전문 용어 없이 Claude가 믿을 만하게 하는 일과 어려운 일, 사람이 확인하는 지점, 현실적인 성과 범위. 과장과 과소평가 모두 피함</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 임원 보고 메모 (같은 계약 검토 흐름)</span>보고: 계약 검토 Claude 도입 시범 결과\n- 성과: 4주간 계약 32건 처리. 건당 검토 시간 측정치 첨부\n- 유지되는 기준: 모든 변경 승인과 서명은 법무 담당자. 승인 기준 변경 없음\n- 한계: 인용 조항 번호 오류 가능성이 있어 원문 대조 단계 유지\n- 요청 사항: 영업 계약까지 확대할지 결정</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 위험 담당 설명 메모 (같은 흐름)</span>통제 구조\n- Claude는 초안과 차이 표시만 작성. 승인·서명 권한 없음\n- 법무 담당자가 모든 조건을 원문과 대조해 승인. 승인 기록은 계약 관리 대장에 남김\n- 개인 식별 정보가 든 부속 문서는 사내 정책에 따라 비식별 처리 후 사용\n- 이상 사례가 생기면 법무 리드에게 보고</div>\n      <ul>\n        <li>사내 공지와 두 메모 모두 사람 확인 단계가 들어 있음. 청중에 따라 성과, 통제, 세부의 비중만 다름</li>\n        <li>\"Claude에게 데이터를 보관하지 말라고 지시함\"은 통제 장치가 아님. 통제는 정책 확인, 비식별 처리, 사람 승인 같은 실제 절차 ([[PART 06|part:p6]])</li>\n      </ul>\n      <h4>② 회의적인 질문에 답하는 방식</h4>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 현장 사용자의 질문에 대한 답변</span>질문: \"Claude가 보고서 수치를 지어내지 않아?\"\n답변 요지\n- 지어낼 수 있음. 출처 없는 통계, 인용, 조항 번호 같은 구체 정보에서 생기기 쉬움\n- 그래서 모든 수치는 공유 전에 분석가가 원자료와 대조\n- 대조에서 발견된 오류는 기록해 지침과 절차 개선에 사용</div>\n      <ul>\n        <li>한계를 먼저 인정하고, 그 한계를 잡는 단계와 담당자를 바로 이어서 말함</li>\n        <li>\"거의 틀리지 않음\", \"최신 모델은 괜찮음\" 같은 답은 확인 단계를 약하게 만들고, 첫 오류가 나오면 신뢰를 잃음</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "이해관계자 설명 판단 기준",
     "html": "__MAP:apply__\n      <h4>① 설명 구성 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 청중 파악<small>관심사·결정 권한</small></span><span class=\"ar\">→</span><span class=\"nd\">② 도구가 하는 일<small>구체적 동사로</small></span><span class=\"ar\">→</span><span class=\"nd hot\">③ 사람 확인 지점<small>누가·언제 확인</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 알려진 한계<small>실패 유형·대응</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 측정된 성과<small>시범 운영 실측</small></span></div>\n      <ul>\n        <li>청중에 따라 ②·⑤의 비중이 바뀜</li>\n        <li>③·④는 어느 청중에게도 생략하지 않음</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>임원이 확대 도입을 결정해야 함</td><td>측정된 성과와 유지되는 승인 기준</td><td>결과 중심 청중에게 결정에 필요한 정보</td></tr>\n        <tr><td>위험 담당이 통제 방식을 물음</td><td>단계별 사람 검토·승인, 데이터 처리 방식</td><td>통제 중심 청중</td></tr>\n        <tr><td>실무 책임자가 작동 방식을 물음</td><td>기능 세부, 알려진 실패 유형, 확인 단계</td><td>AI 이해도가 높은 청중</td></tr>\n        <tr><td>회의적인 동료가 \"내용을 지어내지 않느냐\"고 물음</td><td>오류 가능성을 인정하고 잡아내는 확인 단계 설명</td><td>한계를 인정해야 신뢰가 생김</td></tr>\n        <tr><td>성과 수치가 필요</td><td>시범 운영 실측치와 계산 근거</td><td>Claude의 추정치는 성과 근거가 아님</td></tr>\n        <tr><td>공지 문안에 \"완전 자동화\"가 들어감</td><td>도구가 하는 일과 사람 확인 지점으로 고쳐 씀</td><td>과장은 첫 실수에서 신뢰를 잃게 함</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ \"완전 자동화\", \"Claude가 처리함\", \"사람만큼 잘함\" 같은 표현 사용</p><p><b>틀린 이유</b> 사람 확인 단계가 사라진 것처럼 읽히고 첫 실수에서 신뢰를 잃음</p><p class=\"mo\"><b>맞는 선택</b> 도구가 하는 일과 사람 확인 지점을 함께 씀</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 신뢰를 잃을까 봐 알려진 한계를 빼고 설명</p><p><b>틀린 이유</b> 한계가 드러나는 순간 설명 전체를 의심받음</p><p class=\"mo\"><b>맞는 선택</b> 한계와 그 한계를 잡는 확인 단계를 함께 설명</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위험만 강조해 도입 효과를 설명하지 못함</p><p><b>틀린 이유</b> 결정에 필요한 가치 정보가 빠짐</p><p class=\"mo\"><b>맞는 선택</b> 측정된 성과와 한계를 함께 제시</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 모든 청중에게 같은 기술 세부를 그대로 전달</p><p><b>틀린 이유</b> 청중마다 관심사와 결정 권한이 다름</p><p class=\"mo\"><b>맞는 선택</b> 청중별로 강조점 조정. 확인 단계와 한계는 유지</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 잘 나온 사례 몇 건을 정확도 근거로 제시</p><p><b>틀린 이유</b> 골라낸 사례는 전체 성과를 대표하지 않음</p><p class=\"mo\"><b>맞는 선택</b> 시범 운영 실측치와 측정 방법 제시</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude가 추정한 절감률을 측정 없이 성과로 보고</p><p><b>틀린 이유</b> 추정치는 성과 근거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 측정 기록으로 계산한 값 사용</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Briefing the decision-maker",
     "ts": "4.4",
     "q": "Haruto, a marketing operations manager, ran a four-week pilot in which Claude drafts press releases and a brand manager approves every claim before distribution. Time spent per release was logged throughout the pilot. He will now brief the CMO, who cares mainly about results and decides whether to roll the workflow out to all brand teams. Which framing is MOST appropriate?",
     "ko": "마케팅 운영 매니저 하루토가 Claude가 보도자료 초안을 쓰고 배포 전에 브랜드 매니저가 모든 주장을 승인하는 4주 시범 운영을 진행했음. 시범 기간 내내 보도자료당 걸린 시간을 기록했음. 이제 주로 성과를 보고 이 흐름을 전체 브랜드팀으로 넓힐지 결정하는 CMO에게 보고하려 함. 가장 적절한 설명 방식은 무엇인가?",
     "opts": [
      {
       "t": "Share Claude's estimate of time savings across all brand teams and state that a brand manager still approves every release.",
       "ko": "전체 브랜드팀에서 아낄 시간을 Claude가 추정한 값으로 보여 주고, 브랜드 매니저가 여전히 모든 보도자료를 승인한다고 밝히기"
      },
      {
       "t": "Share the measured time savings from the pilot logs and say that a brand manager still approves every release before it goes out.",
       "ko": "시범 운영 기록으로 잰 시간 절감을 보여 주고, 배포 전에 브랜드 매니저가 여전히 모든 보도자료를 승인한다고 밝히기",
       "ok": true
      },
      {
       "t": "Walk the CMO through every prompt, Skill setting and instruction in detail so that the internal workings are fully understood.",
       "ko": "CMO가 내부 작동 방식을 모두 이해하도록 프롬프트, 스킬 설정, 지침을 하나하나 자세히 설명하기"
      },
      {
       "t": "Share the measured time savings from the pilot logs and describe the workflow as fully automated, with no approval before release.",
       "ko": "시범 운영 기록으로 잰 시간 절감을 보여 주고, 배포 전 승인 없이 흐름이 완전 자동화되었다고 설명하기"
      }
     ],
     "explain": {
      "good": "결과 중심 임원에게는 측정된 성과와 그대로 유지되는 승인 기준이 결정에 필요한 정보임. 시범 기간에 실제로 잰 시간과 브랜드 매니저의 승인 단계를 함께 말해야 기대치가 실제와 맞음.",
      "wrongs": [
       "<b>A:</b> 성과 근거가 <b>Claude의 추정치</b>임. 기록이 있는데도 측정하지 않은 숫자를 성과로 보고함.",
       "<b>C:</b> 결과 중심 임원에게 기술 세부만 늘어놓아 결정에 필요한 성과와 통제 정보가 묻힘.",
       "<b>D:</b> 사람 승인 단계를 <b>완전 자동화</b>라는 말로 지움. 실제 흐름과 다르고 첫 실수에서 신뢰를 잃음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "성과 숫자를 어디서 가져오는지, 사람 승인 단계가 문장에 남아 있는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "임원은 작동 방식을 모두 알아야 결정할 수 있기 때문"
       },
       {
        "t": "결과 중심 임원에게는 실측 성과와 유지되는 승인 기준이 필요하고, 사람 확인 단계는 어느 청중에게도 빠지면 안 되기 때문",
        "ok": true
       },
       {
        "t": "추정치가 실측치보다 큰 숫자를 보여 줘 설득에 유리하기 때문"
       },
       {
        "t": "수정이 적었다면 완전 자동화라고 말해도 사실에 가깝기 때문"
       }
      ],
      "explain": "정답의 근거는 청중이 결과 중심 임원이고 시간 기록이 있다는 조건임. 청중에 따라 강조점은 바뀌어도 사람 확인 단계와 실측 근거는 유지해야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Rewriting an announcement",
     "ts": "4.4",
     "q": "Chloe, a communications lead at an environmental nonprofit, is drafting an internal announcement about a new workflow. Her draft says: \"Claude now handles our grant reports, so program staff no longer need to review them.\" In the actual workflow, Claude drafts each report from program data, and program staff verify the figures and approve the report before it is submitted to funders. Which revision is MOST appropriate?",
     "ko": "환경 비영리단체의 커뮤니케이션 리드 클로이가 새 업무 흐름을 알리는 사내 공지를 쓰고 있음. 초안에는 \"이제 Claude가 보조금 보고서를 처리하므로 사업 담당자가 검토할 필요가 없음\"이라고 적혀 있음. 실제 흐름에서는 Claude가 사업 데이터로 보고서 초안을 쓰고, 사업 담당자가 수치를 확인하고 승인한 뒤 후원 기관에 제출함. 가장 적절한 수정안은 무엇인가?",
     "opts": [
      {
       "t": "\"Claude can make mistakes, so for now the team will keep writing every grant report by hand without using it at all.\"",
       "ko": "\"Claude는 실수할 수 있으므로 당분간 팀은 Claude를 쓰지 않고 모든 보고서를 직접 씀.\""
      },
      {
       "t": "\"Claude drafts each grant report from program data; program staff may check the figures when they have time before the deadline.\"",
       "ko": "\"Claude가 사업 데이터로 보고서 초안을 쓰고, 사업 담당자는 마감 전에 시간이 나면 수치를 확인할 수 있음.\""
      },
      {
       "t": "\"Claude drafts each grant report from program data; program staff verify the figures and approve each report before submission.\"",
       "ko": "\"Claude가 사업 데이터로 보고서 초안을 쓰고, 사업 담당자가 수치를 확인하고 보고서마다 승인한 뒤 제출함.\"",
       "ok": true
      },
      {
       "t": "\"Claude drafts each grant report from program data and verifies the figures itself, so program staff only approve the final report.\"",
       "ko": "\"Claude가 사업 데이터로 보고서 초안을 쓰고 수치도 스스로 확인하므로, 사업 담당자는 최종 보고서만 승인함.\""
      }
     ],
     "explain": {
      "good": "초안의 \"처리함\"과 \"검토할 필요가 없음\"은 실제 흐름에 있는 사람 확인 단계를 지움. 고친 공지는 Claude가 하는 일과 담당자가 확인하고 승인하는 지점을 실제 흐름 그대로 적어야 함.",
      "wrongs": [
       "<b>A:</b> 실제로 쓰고 있는 흐름을 쓰지 않는다고 알림. 과장을 피하려다 능력을 과소평가하고 사실과도 어긋남.",
       "<b>B:</b> 수치 확인을 <b>시간 날 때 하는 선택 사항</b>으로 바꿈. 실제 흐름과 다르고 바쁜 날 가장 먼저 생략됨.",
       "<b>D:</b> 수치를 확인하는 주체가 <b>Claude 자신</b>으로 바뀜. 실제로는 사업 담당자가 확인하고, 자기 점검은 독립된 확인이 아님."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "수치를 확인하는 사람이 누구이고 그 확인이 필수인지 볼 것."
    }
   ]
  },
  {
   "id": "d4test",
   "type": "test",
   "title": "D4 미니테스트 · 8문항",
   "questions": [
    {
     "ts": "4.1",
     "lvl": "기초",
     "q": "Rafael, an account manager at a PR agency, responds to two or three public-sector RFPs every month. Each time, he opens a new chat, pastes the same requirement-table format with its column rules, and uploads the same three past winning proposals for reference. Colleagues who cover for him on busy weeks sometimes forget a column or two. Which setup BEST fits this recurring work?",
     "ko": "PR 대행사의 어카운트 매니저 하파엘은 매달 공공 부문 제안요청서 두세 건에 대응함. 매번 새 채팅을 열고 같은 요구 사항 표 형식과 열 규칙을 붙여넣고, 참고용으로 같은 과거 수주 제안서 세 건을 올림. 바쁜 주에 그를 대신하는 동료들은 가끔 열을 한두 개 빠뜨림. 이 반복 업무에 가장 잘 맞는 설정은 무엇인가?",
     "opts": [
      {
       "t": "Create a Project with the past proposals in its knowledge base and the table format and column rules in its instructions.",
       "ko": "과거 제안서는 지식 기반에 올리고 표 형식과 열 규칙은 지침에 적은 프로젝트를 만들기",
       "ok": true
      },
      {
       "t": "Ask a developer to build an automated pipeline that pulls each new RFP and fills in the requirement table without his review.",
       "ko": "개발자에게 새 제안요청서를 가져와 그의 검토 없이 표를 채우는 자동화 파이프라인을 만들어 달라고 하기"
      },
      {
       "t": "Create a Project with the table format and column rules in its knowledge base and the past proposals pasted into its instructions.",
       "ko": "표 형식과 열 규칙은 지식 기반에 올리고 과거 제안서 내용은 지침에 붙여넣은 프로젝트를 만들기"
      },
      {
       "t": "Create a Project with the past proposals in its knowledge base, and keep pasting the table format at the start of each new chat.",
       "ko": "과거 제안서는 지식 기반에 올린 프로젝트를 만들고, 표 형식은 새 채팅마다 계속 붙여넣기"
      }
     ],
     "explain": {
      "good": "과거 제안서는 매번 참고할 자료이고 표 형식과 열 규칙은 매번 지킬 규칙임. 자료는 지식 기반에, 규칙은 지침에 두면 새 대화를 열 때마다 다시 넣지 않아도 되고 동료가 써도 같은 형식이 나옴.",
      "wrongs": [
       "<b>B:</b> 개발 작업이 필요 없는 범위이고, 사람 검토까지 없애 제안서 품질을 확인할 단계가 사라짐.",
       "<b>C:</b> 담는 <b>위치가 서로 바뀜</b>. 규칙을 자료 사이에 두면 규칙으로 관리하기 어렵고, 제안서 원문을 지침에 넣으면 모든 요청이 무거워짐.",
       "<b>D:</b> 표 형식은 <b>계속 붙여넣기</b>로 남음. 동료가 열을 빠뜨리는 문제가 그대로임."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "매번 참고하는 자료와 매번 지키는 규칙을 각각 어디에 두는지 볼 것."
    },
    {
     "ts": "4.1",
     "lvl": "실전",
     "multi": 2,
     "q": "Yuna, a program manager at a city culture foundation, is preparing a bid for a festival operations contract. She already used Claude to extract requirements from a 60-page RFP and from emails sent by three internal departments. The resulting table has 42 rows and looks complete, and the writing team wants to start drafting tomorrow. Which TWO actions should Yuna take next, before drafting begins? (Select TWO.)",
     "ko": "시 문화재단의 사업 매니저 유나가 축제 운영 용역 입찰을 준비함. 이미 Claude로 60쪽 제안요청서와 내부 3개 부서가 보낸 이메일에서 요구 사항을 추출했음. 결과 표는 42행이고 완성되어 보이며, 작성팀은 내일부터 원고를 쓰고 싶어 함. 원고 작성 전에 유나가 다음으로 해야 할 행동 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Have Claude go back through the table and flag rows with no measurable standard, two readings, or needs only implied elsewhere.",
       "ko": "측정 기준이 없는 행, 두 가지로 읽히는 행, 다른 곳에서 암시만 된 요구를 Claude가 표를 다시 보며 표시하게 하기",
       "ok": true
      },
      {
       "t": "Ask Claude to rate its confidence in each row and delete the rows it rates lowest so that the remaining table stays reliable.",
       "ko": "행마다 Claude의 확신도를 매기게 하고 가장 낮은 행을 지워 남은 표의 신뢰도를 유지하기"
      },
      {
       "t": "Turn the flagged rows into specific questions and confirm the answers with Claude, using the RFP text, so drafting starts on time.",
       "ko": "표시된 행을 구체적인 질문으로 바꾸고, 일정대로 작성을 시작하도록 제안요청서 본문을 근거로 Claude에게 답을 확인받기"
      },
      {
       "t": "Turn the flagged rows into specific questions and confirm the answers with the issuing department or the internal requesters.",
       "ko": "표시된 행을 구체적인 질문으로 바꿔 발주 부서나 내부 요청 부서에 답을 확인하기",
       "ok": true
      },
      {
       "t": "Have Claude go back through the table and fill each row that lacks a measurable standard with typical industry values for the writers.",
       "ko": "측정 기준이 없는 행마다 Claude가 표를 다시 보며 업계 일반 값을 채워 작성팀에 넘기게 하기"
      }
     ],
     "explain": {
      "good": "표가 완성되어 보이는 것과 숨은 요구가 없는 것은 별개임. 재점검으로 기준 없는 항목, 이중 해석, 암시된 요구를 드러내고, 드러난 항목은 요구를 낸 쪽에 확인해야 작성팀이 확정된 요구 사항으로 쓰기 시작함.",
      "wrongs": [
       "<b>B:</b> Claude의 자기 평가는 정확도의 근거가 아님. 확신도가 낮다는 이유로 실제 요구 사항을 지울 수 있음.",
       "<b>C:</b> 질문에 답하는 쪽이 <b>Claude</b>임. 원문에 답이 없어서 생긴 질문이므로 발주처나 요청 부서가 답해야 함.",
       "<b>E:</b> 기준을 채우는 주체가 <b>Claude</b>라 근거 없는 업계 값이 요구 사항이 됨. 발주처의 실제 기준과 다르면 평가에서 점수를 잃음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "모호한 행을 찾은 뒤 그 답을 누가 내야 하는지 볼 것."
    },
    {
     "ts": "4.1",
     "lvl": "기초",
     "q": "Kenji, a sales enablement lead at an industrial equipment supplier, has a call with a partner company in one hour. Before the call, he wants to quickly confirm whether the partner announced a new product line this week, so he can mention it if it is relevant. He does not need a full analysis of the partner. Which approach BEST fits?",
     "ko": "산업 장비 공급사의 영업 지원 리드 겐지가 한 시간 뒤 협력사와 통화함. 통화 전에 협력사가 이번 주 새 제품군을 발표했는지 빠르게 확인해, 관련이 있으면 언급하려 함. 협력사에 대한 전체 분석은 필요 없음. 가장 잘 맞는 방식은 무엇인가?",
     "opts": [
      {
       "t": "Start a Research task to ask about this week's announcement, and open its sources along with the partner's full history and strategy.",
       "ko": "연구 작업을 시작해 이번 주 발표를 묻고, 협력사의 전체 이력과 전략에 대한 출처까지 함께 열어 보기"
      },
      {
       "t": "Ask Claude in a chat without search, since a major product announcement would already be part of what it knows.",
       "ko": "큰 제품 발표라면 Claude가 이미 알고 있을 것이므로 검색 없는 채팅에서 묻기"
      },
      {
       "t": "Turn on web search in a chat, ask about this week's announcement, and open the cited source to confirm it before the call.",
       "ko": "채팅에서 웹 검색을 켜고 이번 주 발표를 물은 뒤, 통화 전에 인용된 출처를 열어 확인하기",
       "ok": true
      },
      {
       "t": "Turn on web search in a chat, ask about this week's announcement, and mention whatever the answer says without opening the source.",
       "ko": "채팅에서 웹 검색을 켜고 이번 주 발표를 물은 뒤, 출처는 열어 보지 않고 답변 내용을 그대로 언급하기"
      }
     ],
     "explain": {
      "good": "이번 주 발표 여부라는 사실 하나를 한 시간 안에 확인하는 일이라 채팅의 웹 검색이 맞음. 통화에서 언급할 내용이므로 인용된 출처를 열어 확인한 뒤 써야 함.",
      "wrongs": [
       "<b>A:</b> 조사 깊이가 과업과 맞지 않음. 필요 없는 전체 분석까지 묶어 한 시간 안의 간단한 확인에 비해 과함.",
       "<b>B:</b> 이번 주 일은 학습 기준 시점 이후라 현재 출처 없이 믿을 수 없음.",
       "<b>D:</b> 검색은 맞지만 <b>출처를 열지 않음</b>. 답변이 출처와 다르면 틀린 내용을 통화에서 말하게 됨."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "확인할 범위가 얼마나 좁은지, 답을 쓰기 전에 무엇을 하는지 볼 것."
    },
    {
     "ts": "4.1",
     "lvl": "실전",
     "multi": 2,
     "q": "Thandiwe, an operations manager at a parcel delivery company, is preparing next quarter's driver staffing plan. She has two years of daily delivery volume data. Leadership is still discussing a possible hiring freeze, which Claude has no information about. She wants Claude's help but needs a plan she can defend line by line in front of the finance team. Which TWO steps belong in her approach? (Select TWO.)",
     "ko": "택배 회사의 운영 매니저 탄디웨가 다음 분기 배송 기사 인력 계획을 준비함. 2년치 일별 배송량 데이터가 있음. 경영진은 채용 동결 가능성을 아직 논의 중이고, Claude는 이 논의에 대한 정보가 없음. Claude의 도움을 받되 재무팀 앞에서 한 줄씩 근거를 댈 수 있는 계획이 필요함. 이 접근에 들어가야 할 단계 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Give the final headcount decision to Claude, asking it to weigh its own options against a likely hiring freeze.",
       "ko": "최종 인원 결정을 Claude에게 맡기고, 채용 동결 가능성을 고려해 선택지를 따져 보게 하기"
      },
      {
       "t": "Have Claude draft the full recommendation first and then calculate supporting numbers that match its conclusions.",
       "ko": "Claude가 전체 권고를 먼저 쓰게 하고, 그 결론에 맞는 근거 수치를 나중에 계산하기"
      },
      {
       "t": "Keep the final headcount decision with herself, weighing Claude's options against the pending hiring-freeze discussion.",
       "ko": "최종 인원 결정은 본인이 맡고, Claude가 낸 선택지를 진행 중인 채용 동결 논의와 견줘 판단하기",
       "ok": true
      },
      {
       "t": "Upload the volume data and have Claude estimate trends and per-driver throughput in a written answer before drafting options.",
       "ko": "배송량 데이터를 올리고 선택지를 쓰기 전에 추세와 기사 1인당 처리량을 Claude가 글로 추정하게 하기"
      },
      {
       "t": "Upload the volume data and have Claude compute trends and per-driver throughput with code execution before drafting options.",
       "ko": "배송량 데이터를 올리고 선택지를 쓰기 전에 코드 실행으로 추세와 기사 1인당 처리량을 계산하게 하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "한 줄씩 근거를 대려면 수치를 원자료에서 코드 실행으로 계산해야 함. 채용 동결 논의처럼 Claude가 볼 수 없는 조직 사정과 책임이 걸린 최종 결정은 매니저가 맡아야 함.",
      "wrongs": [
       "<b>A:</b> 결정하는 주체가 <b>Claude</b>임. Claude는 채용 동결 논의를 모르고, 인원 결정의 책임은 매니저에게 있음.",
       "<b>B:</b> 결론을 먼저 정하고 숫자를 끼워 맞추는 순서라 숫자가 결론을 뒷받침하는 근거가 되지 못함.",
       "<b>D:</b> 수치를 내는 방법이 <b>글로 된 추정</b>임. 데이터를 올렸어도 계산식으로 설명할 수 없는 숫자가 됨."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "숫자를 내는 방법과 최종 결정을 맡는 사람을 각각 볼 것."
    },
    {
     "ts": "4.1",
     "lvl": "기초",
     "q": "A three-person HR team at a design studio built an interview-scheduling tracker as an artifact through conversation with Claude. Only the three of them use it, it does not connect to any other system, and nobody depends on it outside working hours. Their manager, Ibrahim, asks whether the team should hand it to developers to rebuild now. What is the MOST appropriate answer?",
     "ko": "디자인 스튜디오의 인사팀 세 명이 Claude와 대화하며 면접 일정 관리 도구를 아티팩트로 만들었음. 세 사람만 쓰고, 다른 시스템과 연결되지 않으며, 근무 시간 밖에 이 도구에 의존하는 사람도 없음. 매니저 이브라힘이 지금 개발자에게 넘겨 다시 만들게 해야 하는지 물음. 가장 적절한 답은 무엇인가?",
     "opts": [
      {
       "t": "Keep improving it through conversation, since it is a small tool for three people with no system integration or uptime needs.",
       "ko": "세 사람만 쓰고 시스템 연동이나 상시 운영이 필요 없는 작은 도구이므로 계속 대화로 다듬기",
       "ok": true
      },
      {
       "t": "Keep improving it through conversation, even after it becomes a tool for every office with system integration and uptime needs.",
       "ko": "모든 지점이 쓰고 시스템 연동과 상시 운영이 필요한 도구가 된 뒤에도 계속 대화로만 다듬기"
      },
      {
       "t": "Keep improving it through conversation, but hand it to developers once it is used for real interviews, even with no integration needs.",
       "ko": "계속 대화로 다듬되, 연동이 필요 없어도 실제 면접 일정에 쓰기 시작하면 개발자에게 넘기기"
      },
      {
       "t": "Stop using it, because artifacts are meant only for one-time outputs and should not serve as ongoing working tools for a team.",
       "ko": "아티팩트는 일회성 결과물용이라 팀이 계속 쓰는 업무 도구가 되면 안 되므로 사용을 중단하기"
      }
     ],
     "explain": {
      "good": "세 사람만 쓰고 연동도 없으며 상시 운영 책임도 없는 도구라 개발 조직에 넘길 신호가 없음. 개발 조직은 여러 사람이 매일 의존하거나 사내 시스템 연동, 장애 대응, 보안 검토가 필요해질 때 참여시킴.",
      "wrongs": [
       "<b>B:</b> 모든 지점이 쓰고 <b>연동과 상시 운영이 필요해진 뒤</b>에도 대화로만 다듬음. 그때는 개발 조직에 넘길 신호가 생김.",
       "<b>C:</b> 개발자에게 넘기는 <b>조건이 맞지 않음</b>. 실제 업무에 쓴다는 사실만으로는 연동이나 운영 책임이 생기지 않음.",
       "<b>D:</b> 작은 팀이 대화로 다듬어 쓰는 내부 도구는 그대로 쓸 수 있음. 중단할 근거가 없음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "개발 조직에 넘겨야 하는 신호가 지금 있는지, 앞으로 생기면 어떻게 하는지 볼 것."
    },
    {
     "ts": "4.1",
     "lvl": "실전",
     "q": "After three rounds of building a campaign performance dashboard as an artifact with Claude, Tomás, a marketing analyst, shows it to the CMO. She replies only: \"Make it more executive-friendly.\" Tomás knows the CMO checks the dashboard on her phone before Monday meetings and mainly asks about the top three channels and their monthly change. What is the MOST effective next step?",
     "ko": "마케팅 분석가 토마스가 Claude와 함께 캠페인 성과 대시보드를 아티팩트로 세 차례 다듬은 뒤 CMO에게 보여 줌. CMO는 \"임원이 보기 좋게 바꿔 줘\"라고만 답함. 토마스는 CMO가 월요일 회의 전에 휴대폰으로 대시보드를 보고 주로 상위 세 채널과 월간 변화를 묻는다는 것을 알고 있음. 다음 단계로 가장 효과적인 것은 무엇인가?",
     "opts": [
      {
       "t": "Turn the comment into specific changes based on how the CMO uses it, then rebuild the whole dashboard from scratch in a new chat.",
       "ko": "CMO가 대시보드를 쓰는 방식을 근거로 코멘트를 구체적인 변경으로 바꾼 뒤, 새 채팅에서 대시보드 전체를 처음부터 다시 만들기"
      },
      {
       "t": "Paste the CMO's comment into the chat exactly as written and ask Claude to make the whole dashboard more executive-friendly.",
       "ko": "CMO의 코멘트를 그대로 채팅에 붙여넣고 대시보드 전체를 임원이 보기 좋게 바꿔 달라고 하기"
      },
      {
       "t": "Turn the comment into specific changes based on what executives generally like in dashboards, such as more charts and summary text, and request those.",
       "ko": "임원들이 대시보드에서 일반적으로 좋아하는 것(예: 차트와 요약 문구 추가)을 근거로 코멘트를 구체적인 변경으로 바꿔 요청하기"
      },
      {
       "t": "Turn the comment into specific changes based on how the CMO uses it, such as a mobile view of the top three channels, and request those.",
       "ko": "CMO가 대시보드를 쓰는 방식을 근거로 코멘트를 구체적인 변경(예: 상위 세 채널을 보여 주는 모바일 화면)으로 바꿔 요청하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "\"임원이 보기 좋게\"는 막연한 요청이지만 토마스는 CMO가 휴대폰으로 보고 상위 세 채널과 월간 변화를 묻는다는 맥락을 알고 있음. Claude가 모르는 이 맥락을 구체적인 변경으로 바꿔 요청해야 결과가 CMO의 실제 쓰임에 맞음.",
      "wrongs": [
       "<b>A:</b> 변경 내용은 정했지만 그다음이 <b>처음부터 재작성</b>임. 세 차례 다듬은 결과를 버릴 이유가 없고, 필요한 변경만 요청하면 됨.",
       "<b>B:</b> 막연한 코멘트를 그대로 넘기면 Claude가 추측으로 바꾸게 됨. 토마스만 아는 맥락이 빠짐.",
       "<b>C:</b> 변경의 근거가 <b>임원 일반의 선호</b>임. 토마스가 아는 이 CMO의 쓰임새를 버리고 일반론으로 채움."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "구체적인 변경의 근거를 무엇에서 가져오는지 볼 것."
    },
    {
     "ts": "4.2",
     "lvl": "기초",
     "q": "An event agency is mapping its client-proposal workflow before bringing Claude in. The steps are: pull venue details from past project files, calculate each option's total budget, draft the proposal narrative, have the account director approve the final version, and send the signed proposal to the client. Juno, the operations lead, asks which step should stay entirely with a person rather than being drafted or run by Claude. Which step is it?",
     "ko": "행사 대행사가 Claude를 들이기 전에 고객 제안 업무 흐름을 단계별로 나누고 있음. 단계는 과거 프로젝트 파일에서 장소 정보 뽑기, 선택지별 총예산 계산, 제안서 본문 초안 작성, 어카운트 디렉터의 최종본 승인, 서명된 제안서를 고객에게 발송하기임. 운영 리드 주노가 Claude가 초안을 쓰거나 실행하지 않고 사람이 전부 맡아야 할 단계가 무엇인지 물음. 어느 단계인가?",
     "opts": [
      {
       "t": "Pulling venue details from past project files before the proposal options are drafted",
       "ko": "제안 선택지 초안을 쓰기 전에 과거 프로젝트 파일에서 장소 정보를 뽑기"
      },
      {
       "t": "Sending the signed proposal to the client after the account director approves the final version",
       "ko": "어카운트 디렉터가 최종본을 승인한 뒤 서명된 제안서를 고객에게 발송하기",
       "ok": true
      },
      {
       "t": "Calculating the proposal budget totals for the client after the account director approves the venues",
       "ko": "어카운트 디렉터가 장소를 승인한 뒤 고객에게 보일 제안 예산 합계를 계산하기"
      },
      {
       "t": "Drafting the proposal narrative for the client after the account director approves the venue options",
       "ko": "어카운트 디렉터가 장소 선택지를 승인한 뒤 고객용 제안서 본문 초안을 작성하기"
      }
     ],
     "explain": {
      "good": "서명된 제안서 발송은 되돌릴 수 없고 외부에 효력이 생기며 회사 명의의 책임이 걸린 단계임. 이런 실행 단계는 사람 유지로 둠.",
      "wrongs": [
       "<b>A:</b> 파일에서 정보를 뽑는 일은 되돌릴 수 있고 기계적인 AI 실행 단계임.",
       "<b>C:</b> 예산 계산은 정확해야 하는 수치라 <b>코드 실행</b>으로 맡기고 결과를 확인하면 됨. 금액 확정과 발송은 별개 단계임.",
       "<b>D:</b> 본문은 <b>초안</b>이라 Claude가 쓰고 사람이 검토하는 사람 검토 단계로 둘 수 있음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "되돌릴 수 없고 외부에 효력이 생기는 단계가 어느 것인지 볼 것."
    },
    {
     "ts": "4.2",
     "lvl": "실전",
     "multi": 2,
     "q": "A PR agency is redesigning its monthly media coverage report for a client. The steps are: collect articles through a connector, classify each article's tone, count coverage and share of voice, draft insight commentary, and send the report to the client. Tone classification has been accurate for six months, and the account director, Mei, wants to use that record to automate more of the process. Which TWO design choices are MOST appropriate? (Select TWO.)",
     "ko": "PR 대행사가 고객사 월간 언론 보도 보고서 흐름을 다시 설계함. 단계는 커넥터로 기사 모으기, 기사별 논조 분류, 보도 건수와 점유율 계산, 인사이트 코멘트 초안 작성, 고객사에 보고서 발송임. 논조 분류는 여섯 달 동안 정확했고, 어카운트 디렉터 메이는 그 기록을 근거로 더 많은 단계를 자동화하고 싶어 함. 가장 적절한 설계 선택 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "First build a custom Skill for the whole report, then decide which workflow steps that Skill should be used to cover.",
       "ko": "보고서 전체용 맞춤 스킬부터 만들고, 그 스킬로 어떤 단계를 맡을지는 나중에 정하기"
      },
      {
       "t": "Run the coverage counts through code execution and, since tone has been accurate, let Claude finalize the commentary unreviewed.",
       "ko": "보도 건수는 코드 실행으로 계산하고, 논조 분류가 정확했으니 인사이트 코멘트는 검토 없이 Claude가 확정하게 하기"
      },
      {
       "t": "Have an account manager approve the insight commentary only when Claude's own consistency check flags a problem before sending.",
       "ko": "발송 전에 Claude의 자체 일관성 점검이 문제를 표시한 경우에만 어카운트 매니저가 인사이트 코멘트를 승인하게 하기"
      },
      {
       "t": "Have an account manager review and approve the insight commentary before the report is sent to the client.",
       "ko": "고객사에 보내기 전에 어카운트 매니저가 인사이트 코멘트를 검토하고 승인하게 하기",
       "ok": true
      },
      {
       "t": "Run the coverage counts and share-of-voice figures through code execution rather than having Claude estimate them in prose.",
       "ko": "보도 건수와 점유율은 Claude가 글로 추정하게 하지 않고 코드 실행으로 계산하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "보도 건수와 점유율은 고객에게 가는 정확한 수치라 코드 실행으로 계산해야 함. 인사이트 코멘트는 고객에게 나가는 판단이 담긴 초안이므로 정해진 사람이 발송 전에 검토하고 승인해야 함.",
      "wrongs": [
       "<b>A:</b> 기능부터 정하고 단계를 맞추는 순서임. 일을 먼저 단계로 나누고 기능은 마지막에 배치해야 함.",
       "<b>B:</b> 코멘트 확정을 <b>논조 분류의 성과</b>로 판단함. 앞 단계의 정확도가 다음 단계의 위험을 낮추지 않는 후광 위임임.",
       "<b>C:</b> 사람 검토가 <b>Claude의 자체 점검</b>에 달림. 자체 점검이 놓친 문제는 아무도 보지 않은 채 고객에게 나감."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "수치를 내는 방법과, 고객에게 나가는 코멘트를 누가 언제 확인하는지 볼 것."
    },
    {
     "ts": "4.4",
     "lvl": "기초",
     "q": "Ms. Rivera, an academic coordinator at a high school, is introducing a workflow in which Claude drafts written feedback on student essays and teachers edit it before returning essays. Several teachers worry that the feedback will contain mistakes, and some ask whether they will still be responsible for what students read. When explaining the workflow to these teachers, which message is MOST appropriate?",
     "ko": "한 고등학교의 교육과정 코디네이터 리베라 선생님이 Claude가 학생 에세이 피드백 초안을 쓰고 교사가 고친 뒤 돌려주는 흐름을 도입하려 함. 여러 교사가 피드백에 실수가 있을까 걱정하고, 일부는 학생이 읽는 내용에 여전히 자신이 책임지는지 물음. 이 교사들에게 흐름을 설명할 때 가장 적절한 메시지는 무엇인가?",
     "opts": [
      {
       "t": "Explain what Claude drafts, which errors to watch for, and that teachers edit and approve every comment before students see it.",
       "ko": "Claude가 무엇을 초안으로 쓰는지, 어떤 오류를 살펴야 하는지, 학생이 보기 전에 교사가 모든 코멘트를 고치고 승인한다는 점을 설명하기",
       "ok": true
      },
      {
       "t": "Explain what Claude drafts, which errors to watch for, and that teachers may skip review whenever Claude's feedback looks reliable.",
       "ko": "Claude가 무엇을 초안으로 쓰는지, 어떤 오류를 살펴야 하는지 설명하고, 피드백이 믿을 만해 보이면 교사가 검토를 건너뛰어도 된다고 하기"
      },
      {
       "t": "Tell teachers that Claude cannot be trusted with essay feedback and should be used only for checking spelling and grammar.",
       "ko": "에세이 피드백은 Claude를 믿을 수 없으니 맞춤법과 문법 확인에만 쓰라고 말하기"
      },
      {
       "t": "Explain what Claude drafts and that teachers approve every comment, leaving out error types so teachers do not lose confidence early.",
       "ko": "Claude가 무엇을 초안으로 쓰는지와 교사가 모든 코멘트를 승인한다는 점만 설명하고, 초반에 믿음을 잃지 않도록 오류 유형은 빼기"
      }
     ],
     "explain": {
      "good": "걱정하는 사용자에게는 도구가 하는 일, 알려진 한계, 사람이 확인하는 지점을 함께 말해야 신뢰가 생김. 학생이 읽는 내용의 책임은 교사에게 남으므로 모든 코멘트를 교사가 승인한다는 점을 분명히 해야 함.",
      "wrongs": [
       "<b>B:</b> 교사 검토가 <b>선택 사항</b>으로 바뀜. 학생에게 가는 내용의 책임을 지는 확인 단계가 약해짐.",
       "<b>C:</b> 능력을 과소평가함. 실제로 도입하는 흐름의 가치를 설명하지 못함.",
       "<b>D:</b> <b>오류 유형을 뺀</b> 설명임. 한계가 드러나는 순간 설명 전체를 의심받고, 교사가 무엇을 살펴야 할지도 모름."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "한계를 말하는지, 교사의 확인이 필수인지 볼 것."
    },
    {
     "ts": "4.4",
     "lvl": "실전",
     "multi": 2,
     "q": "Oliver, a consultant, is presenting the results of a Claude-assisted contract review pilot to a client's risk committee. Committee members are experienced with AI tools and will vote on extending the workflow to all vendor contracts, and they have said they care less about time savings than about understanding where the workflow could fail and what controls it. Which TWO elements should Oliver's presentation include? (Select TWO.)",
     "ko": "컨설턴트 올리버가 Claude를 활용한 계약 검토 시범 운영 결과를 고객사 위험 위원회에 발표함. 위원들은 AI 도구 경험이 많고 이 흐름을 모든 공급업체 계약으로 넓힐지 표결할 예정이며, 시간 절감보다 흐름이 어디서 실패할 수 있고 무엇이 그것을 통제하는지가 더 궁금하다고 말했음. 올리버의 발표에 들어가야 할 요소 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "A note that Claude was told not to retain contract data, presented to the committee as the workflow's main data control.",
       "ko": "계약 데이터를 보관하지 말라고 Claude에게 지시했다는 점을 흐름의 주된 데이터 통제로 제시하기"
      },
      {
       "t": "Failure types seen in the pilot, such as citing clause numbers that do not exist, and the human step that catches them.",
       "ko": "원문에 없는 조항 번호 인용처럼 시범 운영에서 나온 실패 유형과, 그것을 잡아내는 사람 확인 단계",
       "ok": true
      },
      {
       "t": "Which steps Claude performs, and where Claude itself checks and approves each change, presented as fully automated.",
       "ko": "Claude가 맡는 단계와, Claude가 직접 모든 변경을 확인하고 승인하는 지점을 완전 자동화로 제시하기"
      },
      {
       "t": "Which steps Claude performs, and where a named reviewer checks and approves each change before anything is signed.",
       "ko": "Claude가 맡는 단계와, 서명 전에 지정된 검토자가 모든 변경을 확인하고 승인하는 지점",
       "ok": true
      },
      {
       "t": "Failure types seen in the pilot, along with a note that Claude was instructed not to repeat them, as the step that catches them.",
       "ko": "시범 운영에서 나온 실패 유형과, 같은 실수를 반복하지 말라고 Claude에게 지시했다는 점을 그것을 잡아내는 단계로 제시하기"
      }
     ],
     "explain": {
      "good": "AI 이해도가 높은 위험 위원회는 작동 방식, 실패 유형, 통제 구조를 묻고 있음. Claude가 맡는 단계와 지정된 사람의 승인 지점, 실제로 나온 실패 유형과 그것을 잡는 사람 확인 단계를 함께 보여 줘야 함.",
      "wrongs": [
       "<b>A:</b> 보관하지 말라는 지시는 통제 장치가 아님. 통제는 정책 확인, 비식별 처리, 사람 승인 같은 실제 절차임.",
       "<b>C:</b> 변경을 확인하고 승인하는 주체가 <b>Claude 자신</b>이고 완전 자동화로 설명함. 사실과 다르고 위원회가 묻는 통제 정보도 빠짐.",
       "<b>E:</b> 실패를 잡는 단계가 <b>Claude에게 준 지시</b>임. 지시는 통제 장치가 아니고, 실패를 잡는 사람 확인 단계가 필요함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "실패를 잡는 장치가 사람의 절차인지, Claude에게 준 지시인지 볼 것."
    },
    {
     "ts": "4.3",
     "lvl": "기초",
     "q": "Aisha, a training coordinator at a hotel group, creates course materials for new employees in a Claude Project. Before each request, she pastes the same 12-page company style guide into the chat so that Claude follows its terminology and tone. The guide changes about once a year. Where should the style guide be kept so that she no longer has to paste it?",
     "ko": "호텔 그룹의 교육 코디네이터 아이샤가 Claude 프로젝트에서 신입 직원 교육 자료를 만듦. Claude가 용어와 어조를 따르도록 요청할 때마다 회사의 12쪽짜리 스타일 가이드를 채팅에 붙여넣음. 가이드는 1년에 한 번 정도 바뀜. 더 이상 붙여넣지 않으려면 스타일 가이드를 어디에 두어야 하는가?",
     "opts": [
      {
       "t": "Rely on memory to carry the guide's contents from one conversation to the next without uploading it anywhere.",
       "ko": "가이드를 어디에도 올리지 않고 메모리가 대화에서 대화로 내용을 이어 주기를 기대하기"
      },
      {
       "t": "Paste the guide's full text once into the Project's instructions so that every chat in the Project carries it as rules.",
       "ko": "가이드 전문을 프로젝트 지침에 한 번 붙여넣어 프로젝트 안의 모든 채팅이 규칙으로 함께 지니게 하기"
      },
      {
       "t": "Upload the guide once as a file in the Project's knowledge base so that every chat in the Project can refer to it.",
       "ko": "가이드를 프로젝트 지식 기반에 파일로 한 번 올려 프로젝트 안의 모든 채팅이 참조하게 하기",
       "ok": true
      },
      {
       "t": "Turn the guide once into an account-level Skill so that every chat follows it as a step-by-step procedure.",
       "ko": "가이드를 계정 단위 스킬로 한 번 바꿔 모든 채팅이 단계별 절차로 따르게 하기"
      }
     ],
     "explain": {
      "good": "스타일 가이드는 매번 확인할 참고 자료라 지식 기반에 두는 것이 맞음. 한 번 올려 두면 프로젝트의 모든 대화에서 참조되고, 개정되면 새 파일로 바꾸고 이전 버전은 지우면 됨.",
      "wrongs": [
       "<b>A:</b> 메모리는 대화 사이에 이어지는 사실과 선호용이라 12쪽 원문을 그대로 담는 곳이 아님.",
       "<b>B:</b> 담는 곳이 <b>지침</b>임. 12쪽 참고 자료를 지침에 통째로 넣으면 모든 요청이 무거워지고 규칙과 자료가 섞임.",
       "<b>D:</b> 담는 곳이 <b>스킬</b>임. 스킬은 순서가 있는 절차용이고 가이드는 절차가 아닌 참고 자료임."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "가이드가 규칙인지, 참고 자료인지, 절차인지 볼 것."
    },
    {
     "ts": "4.3",
     "lvl": "실전",
     "multi": 2,
     "q": "An investor relations team at a listed biotech firm uses Claude to draft quarterly updates for investors. This quarter the team's goal is fewer factual errors and a more consistent structure; drafting speed is not a concern. Yusuf, a team member, has proposed a new shared drafting Skill and several ways to judge whether it works. Which TWO steps BEST fit the team's goal? (Select TWO.)",
     "ko": "상장 바이오 기업의 투자자 관계팀이 Claude로 투자자용 분기 업데이트 초안을 씀. 이번 분기 목표는 사실 오류를 줄이고 구조를 더 일관되게 만드는 것이며 작성 속도는 관심사가 아님. 팀원 유수프가 새 공유 작성 스킬과 효과를 판단할 몇 가지 방법을 제안했음. 팀의 목표에 가장 잘 맞는 단계 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Roll the Skill out to every department at once so that the whole company benefits from it right away.",
       "ko": "회사 전체가 바로 효과를 보도록 모든 부서에 스킬을 한꺼번에 적용하기"
      },
      {
       "t": "Count the minutes each update takes to draft, before and after the change, and compare them as the main measure.",
       "ko": "변경 전과 후의 업데이트마다 작성에 걸린 분을 세어 주된 지표로 비교하기"
      },
      {
       "t": "Try the Skill on the next two updates after deleting the current process, so that the team cannot fall back on it.",
       "ko": "팀이 되돌아가지 못하도록 지금 방식을 지운 뒤 다음 두 번의 업데이트에 스킬을 써 보기"
      },
      {
       "t": "Try the Skill on the next two updates while the current process stays available, then decide whether to adopt it.",
       "ko": "지금 방식을 그대로 쓸 수 있게 둔 채 다음 두 번의 업데이트에 스킬을 써 본 뒤 도입 여부를 정하기",
       "ok": true
      },
      {
       "t": "Count the corrections raised in review for each update, before and after the change, and compare the two counts.",
       "ko": "변경 전과 후의 업데이트마다 검토에서 나온 수정 지적 수를 세어 비교하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "목표가 오류 감소와 일관성이므로 검토에서 나온 수정 지적 수가 맞는 지표임. 모두가 쓰는 업무에 넣는 변경은 기존 방식을 남겨 둔 채 몇 회차 병행 비교한 뒤 확정해야 함.",
      "wrongs": [
       "<b>A:</b> 효과를 확인하기 전에 회사 전체 기본 설정을 바꿈. 나쁜 변경의 비용이 모두에게 쌓임.",
       "<b>B:</b> 측정 대상이 <b>작성 시간</b>임. 팀이 신경 쓰지 않는 속도로 평가하면 정확성과 일관성의 변화를 놓침.",
       "<b>C:</b> 기존 방식을 <b>먼저 지우면</b> 병행 비교가 되지 않음. 나쁜 변경이면 돌아갈 곳이 없음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "팀의 목표에 맞는 지표가 무엇인지, 시범 중 기존 방식을 어떻게 두는지 볼 것."
    }
   ]
  }
 ]
};
