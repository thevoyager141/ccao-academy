/* PART 01: 결과 평가와 품질 관리 (D2, 20%) */
window.CCAO.p2 = {
 "id": "p2",
 "lessons": [
  {
   "id": "p3c1",
   "ch": "CH 1",
   "obj": "2.1",
   "title": "정확성·완전성 평가",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 02 · 결과 평가와 품질 관리",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D2 결과 평가와 품질 관리<span class=\"en\">(Output Evaluation and Quality Control)</span></li>\n        <li>주제: 결과물을 쓰기 전에 확인하고, 다듬고, 맞는 형식으로 내놓는 판단. 6개 단원 중 비중이 가장 큼</li>\n        <li>출제 비중: 20%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[정확성·완전성 평가|p3c1]]</td><td>결과 평가와 용도 적합성<span class=\"en\">(Output Evaluation and Fitness for Purpose)</span></td></tr>\n        <tr><td>CH 2</td><td>[[환각·불일치·편향 식별|p3c2]]</td><td>환각 찾기와 검증<span class=\"en\">(Hallucination Detection and Verification)</span></td></tr>\n        <tr><td>CH 3</td><td>[[사실 확인·검증 기법|p3c3]]</td><td>환각 찾기와 검증<span class=\"en\">(Hallucination Detection and Verification)</span></td></tr>\n        <tr><td>CH 4</td><td>[[사람 검토·추가 검증 판단|p3c4]]</td><td>검토 깊이와 사람 검토 요청<span class=\"en\">(Review Depth and Escalation)</span></td></tr>\n        <tr><td>CH 5</td><td>[[청중 맞춤 편집·비교|p3c5]]</td><td>결과 다듬기와 형식 선택<span class=\"en\">(Output Adaptation and Format Selection)</span></td></tr>\n        <tr><td>CH 6</td><td>[[정보 정리·출력 형식 선택|p3c6]]</td><td>결과 다듬기와 형식 선택<span class=\"en\">(Output Adaptation and Format Selection)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황: Claude가 만든 결과물과 그 결과물이 갈 곳\n          <ul>\n            <li>결과물: 요약, 수치, 인용, 초안</li>\n            <li>갈 곳: 고객, 임원, 규제 기관</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>공유 전에 할 가장 적절한 조치는?<span class=\"en\">(What is the MOST appropriate action before sharing?)</span></li>\n            <li>가장 먼저 확인할 부분은?<span class=\"en\">(Which part should be verified FIRST?)</span></li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>Claude의 확신 표현 믿기</li>\n            <li>Claude에게 자체 확인 맡기기</li>\n            <li>문장만 다듬기</li>\n            <li>수치와 인용 전부 삭제</li>\n          </ul>\n        </li>\n        <li><a href=\"https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=9\" target=\"_blank\" rel=\"noopener\">공식 샘플 1 ↗</a>(경쟁사 브리핑의 수치와 인용 확인)이 이 단원 문항. 해설은 [[0-2 레슨|p0l2#2]]</li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/evaluating-validating-claudes-output\" target=\"_blank\" rel=\"noopener\">모듈 3 Claude 결과 평가와 검증<span class=\"en\">(Evaluating &amp; Validating Claude's Output)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 ④ 결과 검증·다듬기 단계</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "분별(Discernment)과 책임(Diligence): 결과물을 받은 사람이 매번 하는 확인",
     "html": "<h4>① 두 역량</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>역량</th><th>뜻</th><th>답하는 질문</th></tr>\n        <tr><td>분별(Discernment)</td><td>결과물을 요구 사항, 원자료, 전문 기준에 비춰 평가하는 역량</td><td>어떻게 검토하는가</td></tr>\n        <tr><td>책임(Diligence)</td><td>언제 검증이 필요한지 정하고 결과에 책임지는 태도</td><td>왜, 어느 수준으로 검토하는가</td></tr>\n      </table></div>\n      <ul>\n        <li>결과물 평가는 Claude 화면의 기능이 아님. 결과물을 받은 사람이 매번 하는 확인 절차</li>\n      </ul>\n      <h4>② Claude에게 넘어가지 않는 책임</h4>\n      <ul>\n        <li>자기 이름으로 내보낸 결과물의 모든 주장은 보낸 사람의 책임</li>\n        <li>Claude가 쓴 문장에도 직접 쓴 문서와 같은 전문 기준 적용</li>\n        <li>\"AI가 쓴 것\"은 오류의 해명이 되지 않음</li>\n      </ul>\n      <h4>③ 세 가지 평가 기준점</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>기준점</th><th>확인 질문</th><th>실패 예</th></tr>\n        <tr><td>요구 사항</td><td>요청한 항목을 모두 다뤘는가. 쉬운 부분만 다루고 어려운 부분을 건너뛰지 않았는가</td><td>지역 5곳 분석을 요청했는데 3곳만 분석</td></tr>\n        <tr><td>원자료</td><td>제공한 문서와 일치하는가. 구체적인 주장을 원문 위치까지 추적할 수 있는가</td><td>요금표의 \"최소 50석 계약\" 조건이 요약에서 빠짐</td></tr>\n        <tr><td>전문 기준</td><td>해당 업무의 기본 기준을 충족하는가. 단위 없는 숫자, 근거 없는 권고, 찾을 수 없는 인용이 없는가</td><td>\"전환율 12% 상승\"에 기간과 비교 기준이 없음</td></tr>\n      </table></div>\n      <ul>\n        <li>문장이 매끄러워도 세 기준점 중 하나에서 실패하면 그대로 쓸 수 없음</li>\n        <li>분별 절차(Discernment protocol): 세 기준점 대조를 매번 같은 방식으로 하는 절차. 바쁠 때도 검토 품질 유지</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 검토 점검표 (주간 시장 동향 보고서)</span>[요구 사항] 요청한 5개 항목(경쟁사 동향, 가격 변화, 신제품, 고객 반응, 시사점)이 모두 있는가\n[요구 사항] 요청한 분량(A4 2쪽)과 형식(항목별 소제목)을 지켰는가\n[원자료] 모든 수치에 출처 파일명이 붙어 있는가\n[원자료] 핵심 수치를 원문 위치에서 직접 대조했는가\n[전문 기준] 모든 숫자에 단위와 기간이 있는가\n[전문 기준] 권고 사항마다 근거 데이터가 있는가</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "정확성(accuracy)과 완전성(completeness), 세 가지 판정",
     "html": "<h4>① 정확성과 완전성</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>기준</th><th>뜻</th></tr>\n        <tr><td>정확성(accuracy)</td><td>결과물에 있는 내용이 사실과 원자료에 맞는 정도</td></tr>\n        <tr><td>완전성(completeness)</td><td>요청했거나 원자료에 있는 중요한 내용이 빠지지 않은 정도</td></tr>\n      </table></div>\n      <ul>\n        <li>두 가지는 따로 실패함. 있는 내용이 모두 맞아도 중요한 내용이 빠질 수 있음</li>\n        <li>빠진 내용은 눈에 띄는 표시가 없어 틀린 내용보다 찾기 어려움</li>\n        <li>누락은 Claude의 주의가 가장 낮은 곳에 몰림. 그곳이 가장 중요한 파일인 경우가 많음</li>\n        <li>완전성 점검의 기준은 사람이 가진 요구 사항 목록과 원자료. Claude에게 \"빠진 것이 있는지\" 묻고 그 답을 믿는 것은 점검이 아님</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · Claude 요약 결과와 검토 표시</span>요청: 올린 경쟁사 3곳의 요금표 PDF를 비교하고, 요금제별 가격과 계약 조건을 표로 정리해 줘.\nA사 베이직 | 월 9,900원/1인 | 월 단위 해지 가능   ✓ 원문 일치\nA사 프로 | 월 19,900원/1인 | 연 약정 시 10% 할인   ✓ 원문 일치\nB사 엔터프라이즈 | 월 15,000원/1인 | 월 단위 결제   ✕ 원문의 \"최소 50석 계약\" 조건 누락\nC사 스탠다드 | 월 12,000원/1인 | 월 단위 해지 가능   ✓ 원문 일치\n판정: 있는 수치는 모두 정확. 계약 조건 하나가 빠져 완전성 실패. B사 요금이 실제보다 유리해 보이는 비교표가 됨</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 전체 재작성 대신 결함을 짚은 수정 요청</span>B사 요금표 PDF만 근거로 엔터프라이즈 요금제의 계약 조건을 다시 확인해 줘. 조건마다 원문 문장을 그대로 인용해 줘. 나머지 행은 수정하지 마.</div>\n      <h4>② 세 가지 판정</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>판정</th><th>의미</th><th>다음 행동</th></tr>\n        <tr><td>바로 사용<span class=\"en\">(Ready to use)</span></td><td>세 기준점을 통과했고 위험도에 맞는 확인을 마침</td><td>그대로 사용</td></tr>\n        <tr><td>수정 후 사용<span class=\"en\">(Requires revision)</span></td><td>특정 결함이 있으나 고칠 수 있음</td><td>결함을 짚어 다시 요청하거나 직접 수정</td></tr>\n        <tr><td>사람의 수정 필요<span class=\"en\">(Requires human correction)</span></td><td>다시 요청해도 Claude가 고칠 수 없는 결함. Claude가 근거를 가질 수 없거나 사람의 판단이 필요한 내용</td><td>책임자나 전문가가 직접 고치거나 판단. 상위 담당자에게 넘기는 일은 에스컬레이션(escalation)이라고 하며 [[CH 4|p3c4]]에서 다룸</td></tr>\n      </table></div>\n      <ul>\n        <li>공식 준비 강좌는 세 판정을 Ready to use, Needs revision, Needs human override로 부름</li>\n        <li>판정마다 근거를 한 줄로 기록. 예: \"수정 후 사용 · 원자료 대조 실패 · B사 계약 조건 누락\"</li>\n        <li>검토 깊이는 위험도에 맞춤\n          <ul>\n            <li>법률 분석, 재무 수치, 규정 준수 보고: 모든 주장 확인</li>\n            <li>위험이 낮은 내부 브레인스토밍: 가볍게 확인</li>\n          </ul>\n        </li>\n        <li>두 종류의 작업에 같은 수준의 검토를 적용하는 것이 문제. 고위험 작업을 대충 보면 오류가 밖으로 나가고, 저위험 작업을 지나치게 검증하면 Claude로 아낀 시간을 잃음</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "결과물 판정 기준",
     "html": "__MAP:verify__\n      <h4>① 판정 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 요구 사항 대조<small>요청 항목이 모두 있는가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 원자료 대조<small>구체 주장 추적</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 전문 기준 확인<small>단위·근거·인용</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 위험도 확인<small>결과물이 갈 곳 · 검토 깊이</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 판정<small>근거 기록</small></span></div>\n      <ul>\n        <li>판정 근거: 세 기준점의 결과와 위험도. 결과물의 겉모습은 근거로 쓰지 않음</li>\n      </ul>\n      <h4>② 상황별 판정</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>판정과 행동</th><th>이유</th></tr>\n        <tr><td>경쟁사 요금 요약에서 계약 조건 하나가 빠짐</td><td>수정 후 사용. 해당 PDF로 출처를 제한해 다시 요청</td><td>원자료 대조 실패. 결함 위치가 특정되어 전체 재작성은 불필요</td></tr>\n        <tr><td>내부 논의용 개선 아이디어 3가지. 대조할 원자료 없음. 기준 충족</td><td>바로 사용</td><td>위험이 낮은 내부 자료. 지나친 검증은 시간 낭비</td></tr>\n        <tr><td>규정 원문 없이 학습한 기억만으로 만든 사내 정책과 규정의 차이 분석</td><td>사람의 수정 필요. 규정 준수 담당에게 넘김</td><td>바뀌었을 수 있는 규정을 기억에 의존. 위험도가 높음. 전문가가 참고할 초안일 뿐</td></tr>\n        <tr><td>확인한 수치는 모두 맞으나 요청 항목 하나가 약하게 다뤄짐</td><td>요구 사항 목록 기준으로 완전성 점검 후 해당 부분만 다시 요청</td><td>정확성 통과가 완전성을 보장하지 않음</td></tr>\n        <tr><td>파일 여러 개 요약에서 짧은 파일들이 잘 요약됨</td><td>가장 중요한 파일부터 원문 대조</td><td>누락은 주의가 낮은 곳에 몰림</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 문장이 매끄럽고 숫자가 정밀하다는 이유로 정확하다고 판단</p><p><b>틀린 이유</b> 유창함과 정밀함은 정확성의 증거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 세 기준점으로 원자료와 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 \"빠뜨린 것이 있는지\" 묻고 그 답으로 완전성 점검을 대신함</p><p><b>틀린 이유</b> 같은 모델이 놓친 것을 같은 방식으로 다시 찾게 하는 셈</p><p class=\"mo\"><b>맞는 선택</b> 요구 사항 목록과 원자료를 기준으로 사람이 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 결함 하나 때문에 전체를 다시 생성</p><p><b>틀린 이유</b> 잘 된 부분까지 잃고 새 결함이 생길 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 결함을 짚어 그 부분만 다시 요청</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위험이 낮은 브레인스토밍에 법률 문서 수준의 검증 적용</p><p><b>틀린 이유</b> Claude로 아낀 시간을 검증에 다 씀</p><p class=\"mo\"><b>맞는 선택</b> 위험도에 맞춰 검토 깊이 조절</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 사람의 수정 필요를 \"결과물 폐기\"로 이해</p><p><b>틀린 이유</b> 실제 의미는 전문가에게 초안으로 넘기는 것</p><p class=\"mo\"><b>맞는 선택</b> 확인한 내용과 불확실한 부분을 적어 담당 전문가에게 전달</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: A new-hire benefits overview",
     "ts": "2.1",
     "q": "Mina, an HR coordinator, uploads five benefits policies (health, leave, remote work, training budget, retirement) and asks Claude for a one-page overview for new hires. She checks every figure in the overview against the policy files, and all of them match. However, the leave policy, which new hires ask about most often, is covered in a single general sentence. What is the MOST appropriate next step?",
     "ko": "HR 코디네이터 미나가 복리후생 규정 5종(건강, 휴가, 재택근무, 교육비, 퇴직연금)을 올리고 신규 입사자용 1쪽 안내문을 Claude에게 요청했음. 안내문의 수치를 모두 규정 파일과 대조했고 전부 일치했음. 그런데 신규 입사자가 가장 자주 묻는 휴가 규정은 일반적인 문장 하나로만 다뤄졌음. 가장 적절한 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Approve the overview for new hires, since every figure she checked against the policy files matched exactly.",
       "ko": "확인한 수치가 모두 규정 파일과 일치했으므로 신규 입사자에게 배포하도록 승인하기"
      },
      {
       "t": "Check the overview against her list of required topics, then have Claude redo the whole overview from all five of the policy files.",
       "ko": "요구 항목 목록과 안내문을 대조한 뒤 규정 파일 5종을 모두 근거로 안내문 전체를 다시 쓰게 하기"
      },
      {
       "t": "Check the overview against her list of required topics, then have Claude redo only the leave section from the leave policy.",
       "ko": "요구 항목 목록과 안내문을 대조한 뒤 휴가 규정 파일만 근거로 휴가 부분만 다시 쓰게 하기",
       "ok": true
      },
      {
       "t": "Ask Claude to check the overview for missing topics, then have Claude redo only the sections that it reports as incomplete.",
       "ko": "Claude에게 빠진 항목을 점검하게 한 뒤 Claude가 부족하다고 답한 부분만 다시 쓰게 하기"
      }
     ],
     "explain": {
      "good": "수치가 모두 맞았다는 것은 정확성 점검을 통과했다는 뜻임. 가장 자주 묻는 휴가 규정이 한 문장으로 처리된 것은 완전성 실패임. 사람이 가진 요구 항목 목록으로 누락을 확인하고 휴가 규정 파일로 출처를 제한해 그 부분만 다시 요청하는 것이 결함에 맞는 조치임.",
      "wrongs": [
       "<b>A:</b> 정확성만 확인한 상태임. 있는 내용이 맞아도 빠진 내용은 따로 점검해야 함.",
       "<b>B:</b> 다시 쓰는 범위가 <b>안내문 전체</b>임. 결함은 휴가 부분 하나인데 이미 맞는 부분까지 다시 확인해야 하고 새 결함이 생길 수 있음.",
       "<b>D:</b> 누락을 점검하는 주체가 <b>Claude 자신</b>임. 같은 모델에게 놓친 것을 다시 찾게 하는 일은 완전성 점검이 되지 않음. 기준은 사람이 가진 요구 항목 목록과 원자료임."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "수치가 맞았다는 사실이 무엇을 보장하고 무엇을 보장하지 않는지 구분할 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "확인한 내용이 정확해도 빠진 내용은 별도로 점검해야 하고 결함이 한 곳에 있기 때문",
        "ok": true
       },
       {
        "t": "수정은 항상 전체를 다시 생성해야 일관성이 유지되기 때문"
       },
       {
        "t": "Claude가 스스로 누락을 점검하면 사람이 볼 필요가 없기 때문"
       },
       {
        "t": "휴가 규정은 법적 문서라서 Claude가 다룰 수 없기 때문"
       }
      ],
      "explain": "정확성과 완전성은 따로 실패함. 이 지문의 결함은 가장 중요한 항목 하나의 누락이므로 요구 항목 목록으로 확인하고 그 부분만 다시 요청하는 것이 정답을 결정함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Ideas for tomorrow's meeting",
     "ts": "2.1",
     "q": "Daniel, an operations team lead, asks Claude for ten ideas to shorten the team's weekly internal stand-up meeting. The list will only open the discussion at tomorrow's team meeting, where the team itself will choose what to try. No source documents were involved. Daniel is thinking about asking a colleague to find research evidence for each idea before the meeting. What is the MOST appropriate action?",
     "ko": "운영팀 리드 다니엘이 주간 내부 스탠드업 회의를 줄일 아이디어 10개를 Claude에게 요청했음. 목록은 내일 팀 회의에서 논의를 시작하는 데만 쓰이고, 무엇을 시도할지는 팀이 직접 정함. 근거 자료는 따로 쓰지 않았음. 다니엘은 회의 전에 동료에게 아이디어마다 연구 근거를 찾아 달라고 할지 고민 중임. 가장 적절한 조치는 무엇인가?",
     "opts": [
      {
       "t": "Read the list quickly for relevance and duplicates, then bring it to tomorrow's meeting as a starting point for the team.",
       "ko": "관련성과 중복만 빠르게 확인한 뒤 내일 회의에 논의 출발점으로 가져가기",
       "ok": true
      },
      {
       "t": "Read the list quickly for relevance and duplicates, then have the colleague find research evidence for every idea first.",
       "ko": "관련성과 중복을 빠르게 확인한 뒤 회의 전에 동료에게 모든 아이디어의 연구 근거를 찾게 하기"
      },
      {
       "t": "Classify the list as requiring human correction, since Claude produced it without any source documents to check.",
       "ko": "대조할 근거 자료 없이 만든 목록이므로 사람의 수정 필요로 판정하기"
      },
      {
       "t": "Read the list quickly for relevance and duplicates, then ask Claude to add a source for each idea and drop any without one.",
       "ko": "관련성과 중복을 빠르게 확인한 뒤 Claude에게 아이디어마다 출처를 붙이게 하고 출처 없는 것은 빼기"
      }
     ],
     "explain": {
      "good": "목록은 내부 회의의 논의 출발점이고 결정은 팀이 직접 함. 틀려도 손해가 작고 되돌리기 쉬운 저위험 자료이므로 가볍게 확인하고 쓰면 됨. 저위험 자료를 지나치게 검증하면 Claude로 아낀 시간을 잃음.",
      "wrongs": [
       "<b>B:</b> 검증 범위가 <b>모든 아이디어의 연구 근거</b>임. 저위험 내부 자료에 지나친 검증을 적용해 아낀 시간을 다 씀.",
       "<b>C:</b> 사람의 수정 필요는 Claude가 근거를 가질 수 없거나 전문 판단이 필요한 결함에 쓰는 판정임. 대조할 원자료가 없다는 것만으로 결함이 되지 않음.",
       "<b>D:</b> 다음 단계가 <b>Claude에게 출처를 붙이게 하는 것</b>임. Claude가 붙인 출처는 따로 확인해야 하고, 출처가 없다는 이유로 쓸 만한 아이디어까지 버리게 됨."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "이 목록이 어디에 쓰이고 틀렸을 때 손해가 얼마나 큰지 볼 것."
    }
   ]
  },
  {
   "id": "p3c2",
   "ch": "CH 2",
   "obj": "2.2",
   "title": "환각·불일치·편향 식별",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "환각(hallucination): 근거 없는 내용을 사실처럼 만든 결과",
     "html": "<h4>① 환각이 생기는 이유</h4>\n      <ul>\n        <li>Claude는 틀린 내용도 맞는 내용과 같은 어조로 씀. 오류 표시가 따로 나오지 않음</li>\n        <li>Claude의 글은 가장 그럴듯한 다음 글을 만드는 방식으로 생성. 숫자, 이름, 날짜도 그럴듯하게만 만들어질 수 있음</li>\n        <li>환각에는 경고 표시가 붙지 않아 문서 안의 다른 문장과 겉으로 구별되지 않음</li>\n      </ul>\n      <h4>② 환각과 관련된 실패 네 가지</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>유형</th><th>모습</th><th>알아보는 신호</th></tr>\n        <tr><td>근거 없는 주장</td><td>\"업계 표준으로 자리 잡은 방식\"</td><td>출처나 데이터 없이 단정</td></tr>\n        <tr><td>조작된 구체 정보(fabricated specifics)</td><td>통계, 날짜, 사람 이름, 인용문, 출처명</td><td>제공한 자료에 없는 정밀한 수치나 이름. 정밀함 자체가 의심 신호</td></tr>\n        <tr><td>확신 어조</td><td>\"확실히\", \"분명히\", \"입증되었다\"</td><td>불확실한 내용을 단정 표현으로 감쌈. 어조는 정확성의 증거가 아님</td></tr>\n        <tr><td>능력 환각(capability hallucination)</td><td>\"메일을 발송함\", \"파일을 저장함\"</td><td>그 대화에 연결된 도구가 없는데 외부 행동을 했다고 주장</td></tr>\n      </table></div>\n      <ul>\n        <li>조작된 구체 정보가 가장 설득력이 높음. 구체적인 숫자와 이름이 권위처럼 읽힘</li>\n        <li>claude.ai의 Claude는 대화, 연결된 도구, 올린 파일 안에서만 일함. 도구가 없는 외부 행동은 하지 않음</li>\n        <li>Claude가 주장한 외부 행동(발송, 저장, 등록)은 해당 시스템에서 직접 확인하기 전까지 확인되지 않은 상태</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · Claude가 쓴 보도자료 초안과 검토 표시</span>○○푸드, 비건 간편식 3종 출시\n국내 비건 간편식 시장은 2025년 3,240억 원 규모로 성장했다. [1]\n○○대체식품연구소 김○○ 연구위원은 \"비건 간편식이 3년 안에 주류 식품군이 될 것\"이라고 말했다. [2]\n신제품은 기존 제품보다 나트륨을 40% 줄였다. [3]\n(Claude의 마지막 메시지) 완성된 보도자료를 기자 명단 120곳에 메일로 발송 완료함. [4]\n\n[1] 제공한 자료에 없는 정밀 수치, 출처 없음 → 조작된 구체 정보 의심. 원출처를 찾지 못하면 삭제\n[2] 실존 여부를 확인할 수 없는 기관, 인물, 발언 → 원문 확인 전 사용 금지\n[3] 제품팀 자료에는 \"35% 감소\" → 원자료와 불일치\n[4] 메일 도구가 연결되지 않은 대화 → 능력 환각. 실제 발송 여부를 메일 시스템에서 확인</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "결과물 속 불일치와 치우침",
     "html": "<h4>① 내부 불일치(inconsistency)</h4>\n      <ul>\n        <li>한 결과물 안에서 같은 대상의 수치, 이름, 날짜, 주장이 서로 맞지 않는 상태. 긴 결과물에서 자주 생김</li>\n        <li>문단 단위로만 읽으면 문단마다 그럴듯해서 놓치기 쉬움</li>\n        <li>확인 방법: 같은 수치, 이름, 날짜가 나오는 곳을 모두 찾아 서로 맞춰 봄. 어느 쪽이 맞는지는 원자료로 결정</li>\n        <li>한 곳만 고치면 다른 곳에 틀린 값이 남음. 해당 값이 나오는 모든 위치를 함께 수정</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 행사 결과 보고서 속 불일치</span>요약(1쪽): 참가자 1,200명, 만족도 4.6점\n본문 표(3쪽): 총 참가자 1,050명\n결론(5쪽): \"참가자 1,200명 중 70%가 재참가 의향\"\n→ 등록 시스템 기록으로 실제 참가자 수를 확인한 뒤 세 곳을 모두 수정</div>\n      <h4>② 확증 편향 프레이밍(confirmation bias framing)</h4>\n      <ul>\n        <li>프롬프트가 원하는 답을 암시해 결과가 그 답 쪽으로 기우는 현상</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 답을 암시한 프롬프트</span>첨부한 판매 데이터를 보고, 신규 앱 푸시 알림이 재구매율을 끌어올린 이유를 정리해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 열린 질문으로 바꾼 프롬프트</span>첨부한 판매 데이터를 보고, 푸시 알림 도입 전후의 재구매율 변화를 비교해 줘. 알림 효과를 지지하는 근거와 반대하는 근거를 각각 정리해 줘. 데이터로 판단할 수 없으면 판단할 수 없다고 적어 줘.</div>\n      <ul>\n        <li>앞의 프롬프트는 효과가 있었다는 전제를 깔고 있어 지지 근거만 모아 옴</li>\n        <li>결론이 프롬프트의 표현과 똑같이 나오면 프레이밍부터 의심</li>\n      </ul>\n      <h4>③ 편향(bias)</h4>\n      <ul>\n        <li>특정 집단이나 관점이 지나치게 또는 불리하게 다뤄지는 치우침</li>\n        <li>생기는 곳: 프롬프트, 질문의 틀, Claude가 문장을 만드는 방식 자체의 패턴</li>\n        <li>평범한 결과 속에 들어 있음. 예: 한 집단의 의견만 대표로 인용한 요약, 특정 집단에 불리한 표현이 든 권고</li>\n        <li>채용, 성과 평가, 특정 집단 대상 안내문처럼 사람에 관한 업무일수록 개인에게 걸린 위험이 큼</li>\n        <li>편향 점검은 일상 검토 항목. 별도의 윤리 활동으로 미루지 않음 ([[PART 06 CH 4|p6c4]])</li>\n        <li>확인 방법: 원자료의 응답 분포와 요약의 인용 분포 비교</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 직원 설문 요약 속 편향</span>원자료: 응답 300건 (본사 180건, 지역 매장 120건)\nClaude 요약: 주요 의견 5개를 모두 본사 응답에서 인용. 지역 매장 의견은 \"기타 의견 다수\"로 한 줄 처리\n→ 응답 집단별로 나눠 다시 요약하게 하고, 표현은 사람이 검토</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "실패 유형별 확인 행동",
     "html": "__MAP:verify__\n      <h4>① 신호에 따른 확인 행동</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>보이는 신호</th><th>의심 유형</th><th>확인 행동</th></tr>\n        <tr><td>출처 없는 정밀 통계</td><td>조작된 구체 정보</td><td>원출처를 찾아 대조. 찾지 못하면 삭제하거나 \"확인 필요\" 표시</td></tr>\n        <tr><td>실존 인물이나 기관의 발언 인용</td><td>조작된 인용</td><td>원문 기사나 발표 자료 확인. 확인 전에는 외부 문서에 쓰지 않음</td></tr>\n        <tr><td>\"발송함\", \"저장함\", \"등록함\"</td><td>능력 환각</td><td>메일함, 드라이브 등 해당 시스템에서 직접 확인</td></tr>\n        <tr><td>앞뒤에서 다른 수치나 날짜</td><td>내부 불일치</td><td>원자료로 맞는 값을 정한 뒤 모든 위치 수정</td></tr>\n        <tr><td>결론이 프롬프트 표현과 같고 근거가 한쪽에만 있음</td><td>확증 편향 프레이밍</td><td>답을 암시하지 않는 열린 질문으로 다시 요청</td></tr>\n        <tr><td>특정 집단만 대표되거나 불리하게 묘사됨</td><td>편향</td><td>원자료 분포와 비교, 표현 수정, 사람 검토</td></tr>\n        <tr><td>\"확실히\", \"입증되었다\" 같은 단정 표현</td><td>확신 어조</td><td>어조와 관계없이 주장마다 근거 확인</td></tr>\n      </table></div>\n      <ul>\n        <li>판단 기준: 그 수치, 인용, 행동 주장을 제공한 자료나 원출처, 시스템 기록까지 추적할 수 있는지</li>\n      </ul>\n      <h4>② 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 숫자와 기관명이 구체적일수록 믿을 만하다고 판단</p><p><b>틀린 이유</b> 조작된 구체 정보가 바로 그런 모습. 정밀함 자체가 의심 신호</p><p class=\"mo\"><b>맞는 선택</b> 원출처까지 추적되는지 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 대화에서 Claude에게 \"이 통계가 실제인지\" 묻고 확인으로 간주</p><p><b>틀린 이유</b> 같은 모델의 두 번째 답은 외부 기준이 아님</p><p class=\"mo\"><b>맞는 선택</b> 원출처나 원자료와 직접 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude가 \"발송 완료\"라고 하면 발송된 것으로 처리</p><p><b>틀린 이유</b> 연결된 도구가 없으면 실제 행동은 일어나지 않음</p><p class=\"mo\"><b>맞는 선택</b> 메일함 등 해당 시스템에서 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 긴 보고서를 문단 단위로만 읽음</p><p><b>틀린 이유</b> 문단마다 그럴듯해서 앞뒤 불일치를 놓침</p><p class=\"mo\"><b>맞는 선택</b> 같은 수치와 이름이 나오는 곳을 모두 찾아 맞춰 봄</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 원하는 답을 프롬프트에 넣고, 그 답이 나오면 검증된 것으로 간주</p><p><b>틀린 이유</b> 프롬프트가 답을 끌어낸 것일 뿐</p><p class=\"mo\"><b>맞는 선택</b> 열린 질문으로 지지 근거와 반대 근거를 함께 요청</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 근거 없는 수치를 \"약 4분의 3\"처럼 덜 정밀한 표현으로 바꿈</p><p><b>틀린 이유</b> 근거가 없는 것은 그대로. 겉모습만 바뀜</p><p class=\"mo\"><b>맞는 선택</b> 원출처를 찾거나, 찾지 못하면 삭제</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: A precise statistic with no source",
     "ts": "2.2",
     "q": "Grace, a nonprofit communications lead, asks Claude to draft a donor newsletter from program notes she uploaded. The draft says, 'According to the 2024 Global Giving Index, 78% of donors give again after receiving an impact update.' Nothing about this index appears in her notes. She asks Claude where the figure came from, and Claude replies with a report title and a page number. What should she do next?",
     "ko": "비영리단체 커뮤니케이션 리드 그레이스가 직접 올린 사업 메모를 바탕으로 후원자 소식지 초안을 Claude에게 요청했음. 초안에 “2024 글로벌 기부 지수에 따르면 후원자의 78%가 성과 보고를 받은 뒤 다시 기부한다”라는 문장이 있음. 이 지수는 메모 어디에도 없음. 수치의 출처를 묻자 Claude가 보고서 제목과 쪽 번호를 답했음. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Treat the figure as confirmed, and keep it, since Claude has now named the original report and the page with the figure.",
       "ko": "Claude가 원보고서와 수치가 있는 쪽을 댔으므로 수치를 확인된 것으로 보고 남기기"
      },
      {
       "t": "Treat the figure as unconfirmed, and keep it only if Claude names the same report and page again in a new chat.",
       "ko": "수치를 확인되지 않은 것으로 보고, 새 대화에서도 Claude가 같은 보고서와 쪽을 대면 남기기"
      },
      {
       "t": "Keep the claim but change '78%' to 'about three in four donors' so that the sentence is less precise and less risky.",
       "ko": "주장은 남기되 “78%”를 “후원자 4명 중 3명꼴”로 바꿔 덜 정밀하고 덜 위험하게 만들기"
      },
      {
       "t": "Treat the figure as unconfirmed, and keep it only if she finds the original report herself and reads the figure there.",
       "ko": "수치를 확인되지 않은 것으로 보고, 직접 원보고서를 찾아 그 안에서 수치를 읽은 경우에만 남기기",
       "ok": true
      }
     ],
     "explain": {
      "good": "제공한 메모에 없는 정밀한 수치와 기관명은 조작된 구체 정보의 신호임. Claude가 대는 보고서 제목과 쪽 번호도 같은 방식으로 지어낼 수 있어 확인이 되지 않음. 담당자가 원보고서를 직접 찾아 읽어야 확인임.",
      "wrongs": [
       "<b>A:</b> 출처를 댄 주체가 <b>Claude 자신</b>임. 같은 모델의 두 번째 답은 외부 기준이 아님.",
       "<b>B:</b> 확인 수단이 <b>새 대화의 Claude</b>임. 같은 모델이 같은 답을 반복해도 원출처를 확인한 것이 아님.",
       "<b>C:</b> 근거가 없는 상태는 그대로이고 겉모습만 바뀜. 원출처를 찾지 못하면 삭제해야 함."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "보고서 제목과 쪽 번호를 누가 내놓았는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "제공한 자료에 없는 수치와 출처는 Claude가 출처를 대도 지어낸 것일 수 있기 때문",
        "ok": true
       },
       {
        "t": "공식 가이드 샘플 문항과 같은 유형이기 때문"
       },
       {
        "t": "후원자 대상 문서는 모두 법무 검토를 거쳐야 하기 때문"
       },
       {
        "t": "Claude는 어떤 통계도 정확하게 제시하지 못하기 때문"
       }
      ],
      "explain": "판단 근거는 수치와 출처가 담당자 자료 밖에서 나왔다는 점임. 원출처를 직접 열어 확인한 통계라면 Claude가 제시한 것이어도 쓸 수 있음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: A claimed action",
     "ts": "2.2",
     "q": "Rosa, an event planner, is working in a regular Claude chat with no connectors or other tools enabled. She pastes the updated venue details and a list of 40 attendee email addresses, then asks Claude to send the update to everyone. Claude replies, 'Done. All 40 attendees have been emailed.' The event is in three days. What should she do NEXT?",
     "ko": "행사 기획자 로사가 커넥터나 다른 도구를 하나도 켜지 않은 일반 Claude 채팅에서 일하고 있음. 바뀐 장소 정보와 참석자 이메일 주소 40개를 붙여 넣고 모두에게 안내를 보내 달라고 했음. Claude는 “완료했습니다. 참석자 40명 모두에게 메일을 보냈습니다”라고 답했음. 행사는 사흘 뒤임. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Treat the reply as unverified, since the chat had no email tool, and ask Claude to send the update to the 40 attendees again.",
       "ko": "메일 도구가 없는 채팅이었으므로 답을 확인되지 않은 것으로 보고 Claude에게 40명에게 다시 보내 달라고 하기"
      },
      {
       "t": "Treat the reply as unverified, since the chat had no email tool, and send the update to the 40 attendees from her own email.",
       "ko": "메일 도구가 없는 채팅이었으므로 답을 확인되지 않은 것으로 보고 자신의 메일로 40명에게 안내 보내기",
       "ok": true
      },
      {
       "t": "Treat the reply as confirmed, since Claude said it was done, and send the update to the 40 attendees again only if some ask.",
       "ko": "Claude가 완료했다고 했으므로 답을 확인된 것으로 보고, 참석자 중 누가 물어올 때만 안내를 다시 보내기"
      },
      {
       "t": "Ask Claude to list the 40 addresses it used, so she can confirm that the messages went to the right people.",
       "ko": "Claude에게 사용한 주소 40개를 나열하게 해서 메일이 맞는 사람에게 갔는지 확인하기"
      }
     ],
     "explain": {
      "good": "도구가 연결되지 않은 채팅의 Claude는 외부 행동을 할 수 없음. “메일을 보냈다”는 답은 능력 환각이고 실제로는 아무것도 발송되지 않았음. 행사가 사흘 뒤이므로 담당자가 자신의 메일 시스템으로 바로 보내야 함.",
      "wrongs": [
       "<b>A:</b> 다음 단계가 <b>Claude에게 다시 발송을 맡기는 것</b>임. 도구가 없는 채팅에서는 다시 요청해도 발송되지 않음.",
       "<b>C:</b> 답을 <b>확인된 것</b>으로 처리함. 발송 주장은 메일 시스템에서 확인하기 전까지 확인되지 않은 상태이고, 실제로는 아무도 안내를 받지 못함.",
       "<b>D:</b> 주소 목록은 발송했다는 증거가 아님. 메일 도구가 없으므로 어떤 주소로도 보내지 않았음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "그 채팅에 Claude가 메일을 보낼 수단이 있었는지 볼 것."
    }
   ]
  },
  {
   "id": "p3c3",
   "ch": "CH 3",
   "obj": "2.2",
   "title": "사실 확인·검증 기법",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "그라운딩(grounding): 답을 제공한 출처에 묶어 생성 범위를 제한하는 방법",
     "html": "<h4>① 프롬프트 단계의 예방</h4>\n      <ul>\n        <li>가장 강한 검증: 결과가 나오기 전에 프롬프트에 넣는 것</li>\n        <li>환각을 생성 단계에서 줄이고, 남은 오류도 확인하기 쉬운 형태로 만듦</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>방법</th><th>프롬프트에 넣는 문장</th><th>효과</th></tr>\n        <tr><td>출처 제한</td><td>\"첨부한 계약서 내용만 근거로 답해 줘\"</td><td>일반 지식으로 빈칸을 채우는 것을 막음</td></tr>\n        <tr><td>모름 허용</td><td>\"계약서에서 답을 찾을 수 없으면 '계약서에 해당 내용 없음'이라고 적어 줘\"</td><td>추측 대신 빈칸이 보이게 함</td></tr>\n        <tr><td>인용 요구</td><td>\"답마다 근거 조항 번호와 원문 문장을 붙여 줘\"</td><td>사람이 확인할 위치가 생김</td></tr>\n        <tr><td>인용문 먼저 추출<span class=\"en\">(quote first, then analyze)</span></td><td>\"먼저 관련 원문 문장을 그대로 뽑고, 그 문장만으로 분석해 줘\"</td><td>긴 문서에서 분석 근거를 원문 문장에 고정</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 네 방법을 합친 프롬프트 (물류 위탁 계약서 질의)</span>첨부한 물류 위탁 계약서 내용만 근거로 아래 질문에 답해 줘.\n1단계: 질문과 관련된 계약서 원문 문장을 조항 번호와 함께 그대로 옮겨 줘.\n2단계: 1단계에서 옮긴 문장만 사용해 답해 줘.\n계약서에서 답을 찾을 수 없으면 \"계약서에 해당 내용 없음\"이라고 적고 추측하지 마.\n질문: 배송 지연 시 위약금 산정 기준과 상한은 무엇이야?</div>\n      <ul>\n        <li>\"정확하게 답해 줘\", \"신중하게 답해 줘\" 같은 당부는 그라운딩이 아님. 생성 범위를 실제로 제한하지 않음</li>\n        <li>역할 지정(\"계약 전문가로서\")도 출처를 제한하지 않음</li>\n      </ul>\n      <h4>② 근거 있는 인용과 기억에서 나온 인용</h4>\n      <ul>\n        <li>웹 검색이나 연구 결과처럼 실제 출처에서 가져온 인용: 그 출처를 직접 열어 확인 가능</li>\n        <li>학습한 기억만으로 만든 인용: 똑같이 확신 있어 보여도 따로 검증 필요</li>\n        <li>학습 기준 시점 이후에 바뀐 규정, 가격, 수치는 Claude의 기억에 없음. 웹 검색이나 연구로 출처를 확보한 뒤 그 출처를 직접 확인</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "결과물 단계의 원문 대조, 재계산, 비교",
     "html": "<h4>① 권위 있는 원자료와 대조</h4>\n      <ul>\n        <li>이미 받은 결과물은 Claude 밖의 기준과 대조: 공식 원문, 실제 실행한 계산 결과, 시스템 기록</li>\n        <li>대조 대상\n          <ul>\n            <li>규정 요약의 조항 번호: 공식 규정 원문</li>\n            <li>계약 조건: 계약서 원본</li>\n            <li>고객 정보: 사내 시스템 기록</li>\n          </ul>\n        </li>\n        <li>같은 대화나 새 대화에서 Claude에게 \"맞는지\" 다시 묻는 것은 대조가 아님. 같은 모델의 두 번째 답은 외부 기준이 될 수 없음</li>\n        <li>Claude가 스스로 매긴 확신도(\"확신 9/10\")도 정확성의 증거가 아님</li>\n      </ul>\n      <h4>② 숫자는 실행한 계산으로 재확인</h4>\n      <ul>\n        <li>글로 만든 숫자는 그럴듯하기만 할 수 있음. 코드 실행으로 실제 실행한 계산은 다시 돌려 확인 가능</li>\n        <li>코드는 Claude가 쓰므로 계산 논리에 오류가 있을 수 있음. 보장되는 것은 계산을 읽고, 확인하고, 다시 실행할 수 있다는 점</li>\n        <li>그래서 결과값과 함께 계산 기준(사용한 열, 제외한 행, 적용한 조건)을 보여 달라고 요청하고 그 기준을 확인</li>\n        <li>스프레드시트 작업: Claude for Excel의 셀 단위 인용(cell-level citations)이 수치를 입력 셀까지 연결해 대조를 도움</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 재계산 요청</span>올린 3분기 캠페인 실적 파일로 채널별 전환당 비용(CPA)을 코드 실행으로 계산해 줘.\n계산에 사용한 열 이름, 제외한 행과 그 조건, 채널별 합계를 함께 표로 보여 줘.\n앞서 글로 제시한 전환당 비용과 값이 다르면 차이를 따로 표시해 줘.</div>\n      <h4>③ 여러 결과 비교<span class=\"en\">(Best-of-N)</span></h4>\n      <ul>\n        <li>같은 요청을 여러 번 실행해 결과를 비교하는 방법</li>\n        <li>결과가 갈리는 부분은 환각 가능성이 큰 약한 지점</li>\n        <li>결과가 같아도 같은 모델의 답이라 정확하다는 근거는 아님</li>\n        <li>비교로 약한 지점을 찾은 뒤 그 지점은 원자료나 계산으로 확인</li>\n        <li>여러 답의 평균을 내거나 가장 그럴듯한 답을 고르는 것은 검증이 아님</li>\n      </ul>\n      <h4>④ 주장된 외부 행동은 해당 시스템에서 확인</h4>\n      <ul>\n        <li>\"저장함\", \"발송함\" 같은 주장은 드라이브, 메일함 등 실제 시스템에서 확인</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "검증 방법 선택 기준",
     "html": "__MAP:verify__\n      <h4>① 검증 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 예방<small>출처 제한·모름 허용·인용 요구</small></span><span class=\"ar\">→</span><span class=\"nd\">② 생성<small>Claude 결과물</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 대조<small>공식 원문·시스템 기록</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 재계산<small>숫자는 코드 실행</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 판정<small>사용·수정·사람 판단</small></span></div>\n      <ul>\n        <li>①은 결과가 나오기 전 프롬프트에서, ③·④는 결과가 나온 뒤 Claude 밖의 기준으로 확인</li>\n        <li>⑤의 세 가지 판정: [[CH 1|p3c1]]</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>계약서나 규정에 관한 질문에 답해야 함</td><td>출처 제한, 모름 허용, 조항 인용 요구</td><td>생성 범위를 줄이고 확인 위치를 만듦</td></tr>\n        <tr><td>100쪽 보고서에서 특정 주제만 분석</td><td>관련 원문을 먼저 뽑게 한 뒤 그 문장만으로 분석</td><td>분석 근거가 원문 문장에 고정</td></tr>\n        <tr><td>이미 받은 요약에 조항 번호와 인용이 있음</td><td>공식 원문과 직접 대조</td><td>확신 어조와 자기 평가는 증거가 아님</td></tr>\n        <tr><td>보고나 결정에 쓸 합계와 비율</td><td>코드 실행으로 재계산하고 계산 기준 확인</td><td>글로 만든 숫자는 그럴듯하기만 할 수 있음. 계산 논리도 확인 대상</td></tr>\n        <tr><td>최신 규정이나 시장 수치가 필요</td><td>웹 검색이나 연구로 출처 확보 후 출처 확인</td><td>학습 기준 시점 이후 정보는 기억에 없음</td></tr>\n        <tr><td>같은 질문의 답이 실행마다 다름</td><td>갈리는 지점을 찾아 원자료로 확인</td><td>불일치가 약한 지점을 알려 줌</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 대화나 새 대화에서 Claude에게 \"이 내용이 맞는지\" 물어 검증을 대신함</p><p><b>틀린 이유</b> 같은 모델 안에서 끝나는 확인이라 외부 기준이 없음</p><p class=\"mo\"><b>맞는 선택</b> 공식 원문, 실행한 계산, 시스템 기록과 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude가 매긴 확신도 점수로 사용 여부 결정</p><p><b>틀린 이유</b> 확신도는 정확성의 증거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 주장마다 원자료로 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 글로 받은 합계를 보고서에 그대로 옮김</p><p><b>틀린 이유</b> 글로 만든 숫자는 계산한 값이 아닐 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 코드 실행으로 재계산</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 코드 실행 결과라면 계산 논리 확인 없이 맞다고 봄</p><p><b>틀린 이유</b> 코드도 Claude가 써서 논리 오류가 있을 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 사용한 열, 제외한 행, 적용한 조건 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"정확하게 답해 줘\" 같은 막연한 당부를 그라운딩으로 착각</p><p><b>틀린 이유</b> 생성 범위를 실제로 제한하지 않음</p><p class=\"mo\"><b>맞는 선택</b> 출처 제한, 모름 허용, 인용 요구를 문장으로 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 계산을 여러 번 시켜 평균을 냄</p><p><b>틀린 이유</b> 글로 만든 숫자를 여러 개 모아도 계산값이 되지 않음</p><p class=\"mo\"><b>맞는 선택</b> 코드 실행으로 한 번 계산하고 기준 확인</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Questions about a long contract",
     "ts": "2.2",
     "q": "Priya, a procurement specialist, uses Claude to answer colleagues' questions about a 60-page supplier contract she uploaded. Last week one answer described a late-delivery penalty that appears nowhere in the contract. She wants to change how she asks questions so that such answers are less likely and, when they do happen, easier to catch before colleagues act on them. Which instruction is BEST?",
     "ko": "구매 담당 프리야가 직접 올린 60쪽짜리 공급 계약서에 관해 동료들이 묻는 질문을 Claude로 답하고 있음. 지난주 한 답변이 계약서 어디에도 없는 납기 지연 위약금을 설명했음. 이런 답이 덜 나오고, 나오더라도 동료가 그 답대로 움직이기 전에 쉽게 잡히도록 질문 방식을 바꾸려 함. 가장 좋은 지시는 무엇인가?",
     "opts": [
      {
       "t": "Tell Claude to answer from the contract and from general legal knowledge, to say when it is unsure, and to fill any gaps.",
       "ko": "계약서와 일반 법률 지식을 함께 근거로 답하고, 확실하지 않으면 그렇다고 말하고, 빈 부분은 채우라고 지시하기"
      },
      {
       "t": "Tell Claude to answer only from the contract, to say when the contract has no answer, and to quote the supporting clause.",
       "ko": "계약서 내용만 근거로 답하고, 답이 없으면 없다고 말하고, 근거 조항을 원문 그대로 인용하라고 지시하기",
       "ok": true
      },
      {
       "t": "Tell Claude to answer as an experienced contract lawyer, to be especially careful, and to rate its confidence from 1 to 10.",
       "ko": "경험 많은 계약 전문 변호사로서 특히 신중하게 답하고 확신도를 1~10점으로 매기라고 지시하기"
      },
      {
       "t": "Tell Claude to answer only from the contract, to say when the contract has no answer, and to rate its confidence from 1 to 10.",
       "ko": "계약서 내용만 근거로 답하고, 답이 없으면 없다고 말하고, 답마다 확신도를 1~10점으로 매기라고 지시하기"
      }
     ],
     "explain": {
      "good": "출처 제한과 모름 허용은 계약서에 없는 내용을 만들어 내는 일을 줄임. 근거 조항 인용은 동료가 원문에서 바로 찾아볼 위치를 만들어 남은 오류를 잡기 쉽게 함. 두 목표를 모두 채우는 것은 세 문장을 합친 지시뿐임.",
      "wrongs": [
       "<b>A:</b> 근거 범위가 <b>일반 법률 지식까지</b> 넓어짐. 계약서에 없는 위약금 같은 내용이 나온 원인을 오히려 키움.",
       "<b>C:</b> 역할 지정과 신중하라는 당부는 생성 범위를 제한하지 않음. 확신도 점수도 증거가 아님.",
       "<b>D:</b> 마지막 조건이 <b>확신도 점수</b>임. Claude가 매긴 확신도는 정확성의 증거가 아니고 원문에서 확인할 위치도 만들지 않음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "오류를 줄이는 장치와 남은 오류를 찾게 해 주는 장치를 모두 갖춘 지시를 찾을 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "출처 제한과 모름 허용이 지어낸 답을 줄이고 조항 인용이 확인할 위치를 만들기 때문",
        "ok": true
       },
       {
        "t": "계약서는 법적 문서라서 Claude가 답하면 안 되기 때문"
       },
       {
        "t": "확신도 점수가 낮은 답만 사람이 확인하면 되기 때문"
       },
       {
        "t": "전문가 역할을 주면 Claude가 더 정확하게 답하기 때문"
       }
      ],
      "explain": "그라운딩은 생성 범위를 실제로 제한하는 문장으로 지정해야 효과가 있음. 역할 지정, 신중하라는 당부, 확신도 점수는 생성 범위를 줄이지도 확인 위치를 만들지도 않음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Figures headed for payroll",
     "ts": "2.2",
     "q": "Omar, a sales operations manager, asked Claude to total each rep's quarterly commission from an uploaded sales file. Claude answered with a paragraph listing a total for each of the 14 reps. One commission plan has a cap, and several deals were cancelled after they were booked. The figures go to the payroll team on Friday. Which way of validating them is MOST appropriate?",
     "ko": "영업 운영 매니저 오마르가 올린 판매 파일로 영업 담당자별 분기 수수료 합계를 Claude에게 요청했음. Claude는 14명의 합계를 문단 하나에 글로 나열해 답했음. 수수료 제도 하나에는 상한이 있고, 계약된 뒤 취소된 거래도 몇 건 있음. 이 수치는 금요일에 급여팀으로 넘어감. 가장 적절한 검증 방법은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude recompute the totals from the file in a new chat, then check that both chats give the same totals before sending.",
       "ko": "새 대화에서 Claude에게 파일로 합계를 다시 계산하게 하고 두 대화의 합계가 같은지 확인한 뒤 넘기기"
      },
      {
       "t": "Run the same prose request three more times and send payroll the average of the four totals for each rep.",
       "ko": "같은 글 답변 요청을 세 번 더 실행해 담당자별로 네 합계의 평균을 급여팀에 넘기기"
      },
      {
       "t": "Have Claude recompute the totals from the file with code execution, then send them straight on, since code results need no check.",
       "ko": "코드 실행으로 파일에서 합계를 다시 계산하게 한 뒤 코드 결과는 확인이 필요 없으므로 바로 넘기기"
      },
      {
       "t": "Have Claude recompute the totals from the file with code execution, then check which columns, rows, and rules it applied.",
       "ko": "코드 실행으로 파일에서 합계를 다시 계산하게 한 뒤 사용한 열, 행, 적용한 규칙을 확인하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "글로 쓴 합계는 계산한 값이 아닐 수 있음. 코드 실행으로 다시 계산하면 계산을 읽고 다시 돌려 볼 수 있음. 다만 코드도 Claude가 써서 상한과 취소 거래를 잘못 처리할 수 있으므로 사용한 열, 제외한 행, 적용한 규칙까지 확인해야 함.",
      "wrongs": [
       "<b>A:</b> 확인 수단이 <b>새 대화의 Claude</b>임. 같은 모델의 두 답이 같아도 외부 기준으로 확인한 것이 아님.",
       "<b>B:</b> 글로 만든 숫자를 여러 개 모아 평균을 내도 계산값이 되지 않음.",
       "<b>C:</b> 다음 단계에서 <b>계산 기준 확인을 건너뜀</b>. 코드 논리에 오류가 있으면 상한과 취소 거래가 틀린 채로 급여에 반영됨."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "코드 실행으로 무엇이 보장되고 무엇은 여전히 사람이 봐야 하는지 구분할 것."
    }
   ]
  },
  {
   "id": "p3c4",
   "ch": "CH 4",
   "obj": "2.3",
   "title": "사람 검토·추가 검증 판단",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "사람 검토(human review): 결과물을 쓰거나 내보내기 전에 책임 있는 사람이 확인하는 단계",
     "html": "<h4>① 검토 여부를 정하는 기준</h4>\n      <ul>\n        <li>결과물의 완성도나 Claude의 확신 정도로 정하지 않음</li>\n        <li>결과물이 틀렸을 때의 결과와 결과물이 갈 곳으로 결정</li>\n        <li>위험 임계 기준(risk thresholds): 사람 검토 의무를 정하는 네 가지 기준</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>기준</th><th>확인 질문</th><th>검토 필수 쪽 예</th><th>가벼운 확인 쪽 예</th></tr>\n        <tr><td>오류 비용<span class=\"en\">(Stakes)</span></td><td>틀리면 손해가 큰가</td><td>이사회 보고 재무 수치</td><td>팀 점심 메뉴 설문 문항</td></tr>\n        <tr><td>되돌릴 수 있는지<span class=\"en\">(Reversibility)</span></td><td>내보낸 뒤 되돌릴 수 있는가</td><td>발송한 고객 안내문, 제출한 보고서</td><td>공유 문서 속 수정 가능한 초안</td></tr>\n        <tr><td>청중<span class=\"en\">(Audience)</span></td><td>누가 읽는가</td><td>외부 고객, 임원, 규제 기관</td><td>작성자 본인, 소규모 내부 팀</td></tr>\n        <tr><td>규제 노출<span class=\"en\">(Regulatory exposure)</span></td><td>법, 계약, 규칙이 적용되는가</td><td>개인 식별 정보(PII) 처리 방침 안내, 금융 상품 설명</td><td>사내 동호회 공지</td></tr>\n      </table></div>\n      <ul>\n        <li>오류 비용이 높으면 결과가 얼마나 확신에 차 있든 사람 검토</li>\n        <li>되돌릴 수 없는 결과물에는 수정 가능한 초안보다 높은 기준</li>\n        <li>외부, 임원, 규제 기관 대상 결과물은 내부 초안보다 높은 수준의 검토</li>\n        <li>AI를 썼다는 사실이 법이나 계약상 의무를 없애지 않음</li>\n      </ul>\n      <h4>② \"검토 없이 내보내지 않는 목록\" 미리 정하기</h4>\n      <ul>\n        <li>검토 여부는 일이 생긴 뒤 그 자리에서 정하지 않음. 정책으로 미리 정해 둠</li>\n        <li>마감 직전의 즉석 판단은 검토 생략으로 이어지기 쉬움</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 팀 운영 규칙 (미리 정한 목록)</span>다음 결과물은 지정 검토자의 확인 없이 내보내지 않음.\n1. 고객에게 전달하는 최종 산출물 (제안서, 결과 보고서, 고객 안내문)\n2. 감사 대상이거나 재무적으로 중요한 계산\n3. 규제 대상, 기밀, 고민감 데이터가 들어간 모든 결과물\n4. 공개 또는 법적 커뮤니케이션 (보도자료, 공식 입장문, 약관 변경 안내)\n검토자: 해당 산출물 담당 팀장\n확인 항목: 수치, 인용, 고객명, 약속 문구\n시점: 발송·제출 전</div>\n      <ul>\n        <li>쓸모 있는 규칙에 들어가는 것\n          <ul>\n            <li>누가: 책임 있는 역할</li>\n            <li>무엇을: 잡아야 할 위험</li>\n            <li>언제: 사용 전</li>\n          </ul>\n        </li>\n        <li>\"사람이 한 번 본다\"는 검토 단계가 아님. 검토자가 실제로 정해지지 않으면 사람 검토 단계는 작동하지 않음</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "반복 중단과 에스컬레이션 시점",
     "html": "<h4>① 수확 체감(diminishing returns)</h4>\n      <ul>\n        <li>반복해도 개선이 거의 없는 상태. 프롬프트를 더 고치는 대신 사람에게 넘길 신호</li>\n        <li>눈에 띄는 오류로 나타나지 않음. 수정 회차마다 개선 폭이 줄어드는 흐름 자체가 신호</li>\n        <li>반복으로 더 나아지지 않는 결과물에는 사람의 판단이 필요. 프롬프트로는 상황이 요구하는 판단을 만들어 낼 수 없음</li>\n        <li>같은 상태를 [[PART 01 CH 4|p2c3]]에서는 수렴이라고 함</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 고객 제안서 수정 기록</span>1차 → 2차: 목차 재구성, 가격 섹션 추가 (큰 개선)\n2차 → 3차: 사례 2건 교체 (개선)\n3차 → 4차: 문장 일부 수정 (작은 변화)\n4차 → 5차: 형용사 몇 개 교체 (변화 거의 없음)\n판정: 프롬프트 반복 중단. 고위험 외부 산출물이므로 이 제안서를 처음 읽는 동료에게 검토 요청</div>\n      <h4>② 넘길 대상과 방식</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>내용</th><th>넘길 대상</th></tr>\n        <tr><td>규제 해석</td><td>법무, 규정 준수 담당</td></tr>\n        <tr><td>재무 수치</td><td>재무 담당</td></tr>\n        <tr><td>고객 계약 문구</td><td>계약 책임자</td></tr>\n      </table></div>\n      <ul>\n        <li>Claude 결과물은 전문가가 참고할 초안으로 넘김. 전문가 판단을 대신하지 않음</li>\n        <li>넘길 때 무엇을 확인했고 무엇이 불확실한지 함께 전달</li>\n      </ul>\n      <h4>③ 추가 검증을 함께 거치는 경우</h4>\n      <ul>\n        <li>사람 검토와 추가 검증은 함께 쓰임. 예: 이사회 보고 재무 요약은 코드 실행 재계산과 책임자 검토를 모두 거침</li>\n        <li>일부 수치를 확인해 맞았더라도 규제 기관 제출물은 사람 검토 생략 불가</li>\n        <li>겉보기 완성도는 판단에 쓰지 않음. 깔끔한 표와 매끄러운 문장도 같은 기준으로 검토</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "검토 수준 결정 기준",
     "html": "__MAP:verify__\n      <h4>① 확인 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 오류 비용<small>Stakes</small></span><span class=\"ar\">→</span><span class=\"nd\">② 되돌릴 수 있는지<small>Reversibility</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 청중<small>Audience</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 규제 노출<small>Regulatory exposure</small></span><span class=\"ar\">→</span><span class=\"nd hot\">검토 수준 결정<small>바로 사용 · 사람 검토 · 에스컬레이션</small></span></div>\n      <ul>\n        <li>네 기준 중 하나라도 높은 쪽에 걸리면 바로 사용 불가. 사람 검토 이상</li>\n        <li>결과물의 겉모습은 어느 기준에도 들어가지 않음</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>내부 회의 안건 초안</td><td>바로 사용</td><td>오류 비용 낮음, 되돌릴 수 있음, 내부 청중, 규제 없음</td></tr>\n        <tr><td>깔끔해 보이는 이사회 보고 재무 요약</td><td>사람 검토와 코드 실행 재계산</td><td>오류 비용, 임원 청중, 되돌리기 어려움에 걸림. 겉모습은 근거가 아님</td></tr>\n        <tr><td>다섯 번 수정한 고객 제안서. 최근 수정의 변화가 미미함</td><td>반복 중단, 동료 검토 요청</td><td>수확 체감과 외부 고위험 산출물</td></tr>\n        <tr><td>일부 수치를 확인한 규제 기관 제출 자료</td><td>제출 전 지정 검토자 확인 필수</td><td>일부 확인이 맞아도 규제 노출 기준에 걸림</td></tr>\n        <tr><td>규정 원문 없이 기억으로 만든 규정 해석</td><td>규정 준수 담당에게 에스컬레이션</td><td>바뀐 규정을 반영하지 못했을 수 있음</td></tr>\n        <tr><td>마감 직전인데 검토자가 자리에 없음</td><td>제출 일정 조정 또는 대리 검토자 지정</td><td>제출 후 사후 보고는 검토를 대신하지 못함</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 결과물이 깔끔하고 Claude가 확신하므로 검토 생략</p><p><b>틀린 이유</b> 겉모습과 확신은 검토 기준이 아님</p><p class=\"mo\"><b>맞는 선택</b> 네 가지 위험 기준으로 검토 여부 결정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 마감 때문에 먼저 제출하고 오류는 나중에 보고</p><p><b>틀린 이유</b> 내보낸 결과물은 되돌리기 어렵고 사후 보고는 검토가 아님</p><p class=\"mo\"><b>맞는 선택</b> 일정 조정이나 대리 검토자 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"팀장이 한 번 볼 것\"처럼 누가, 무엇을, 언제가 없는 검토 규칙</p><p><b>틀린 이유</b> 검토자와 확인 항목이 정해지지 않아 실제로 작동하지 않음</p><p class=\"mo\"><b>맞는 선택</b> 검토자, 확인 항목, 시점을 명시한 목록</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 개선이 멈췄는데 프롬프트만 계속 고치거나 모델만 바꿈</p><p><b>틀린 이유</b> 수확 체감 상태에서는 사람의 판단이 필요</p><p class=\"mo\"><b>맞는 선택</b> 반복 중단 후 사람 검토 요청</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 자기 결과물의 법적 위험을 검토시키고 사람 검토를 대신함</p><p><b>틀린 이유</b> 같은 모델의 자기 평가는 책임 있는 검토가 아님</p><p class=\"mo\"><b>맞는 선택</b> 법무나 규정 준수 담당에게 에스컬레이션</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위험이 낮은 내부 초안까지 모두 결재에 올림</p><p><b>틀린 이유</b> Claude로 아낀 시간을 결재에 다 씀</p><p class=\"mo\"><b>맞는 선택</b> 위험 기준이 낮으면 바로 사용</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: A public statement under time pressure",
     "ts": "2.3",
     "q": "Hana, a communications manager at a regional water utility, uses Claude to draft a public statement about a service outage. It will be posted on the company website and sent to local media within the hour. The draft reads well and matches the internal incident notes she provided. The utility names a designated reviewer for all public statements, and that person is available today. What is the MOST appropriate step before release?",
     "ko": "지역 수도 공기업의 커뮤니케이션 매니저 하나가 단수 사고에 관한 공식 입장문 초안을 Claude로 만들었음. 입장문은 한 시간 안에 회사 웹사이트에 올라가고 지역 언론에 배포됨. 초안은 매끄럽고 담당자가 준 내부 사고 기록과도 일치함. 회사는 모든 공식 입장문의 지정 검토자를 정해 두었고, 그 사람은 오늘 자리에 있음. 공개 전에 할 가장 적절한 조치는 무엇인가?",
     "opts": [
      {
       "t": "Have the designated reviewer confirm the facts and wording against the incident notes before the statement is published.",
       "ko": "입장문을 공개하기 전에 지정 검토자가 사고 기록과 대조해 사실과 문구를 확인하게 하기",
       "ok": true
      },
      {
       "t": "Have Claude itself recheck the facts and the wording against the incident notes before the statement is published.",
       "ko": "입장문을 공개하기 전에 Claude가 직접 사고 기록과 대조해 사실과 문구를 다시 확인하게 하기"
      },
      {
       "t": "Have the designated reviewer confirm the facts and wording against the incident notes after the statement is published.",
       "ko": "입장문을 공개한 뒤에 지정 검토자가 사고 기록과 대조해 사실과 문구를 확인하게 하기"
      },
      {
       "t": "Publish it on time, since the draft matches the incident notes, and prepare a correction notice in case of errors.",
       "ko": "초안이 사고 기록과 일치하므로 제시간에 공개하고 오류에 대비해 정정 공지를 준비하기"
      }
     ],
     "explain": {
      "good": "공개 입장문은 외부 청중에게 가고 언론에 배포되면 되돌릴 수 없음. 오류 비용, 되돌릴 수 있는지, 청중 기준이 모두 높은 쪽에 걸리므로 초안이 매끄러워도 지정 검토자가 공개 전에 확인해야 함.",
      "wrongs": [
       "<b>B:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 평가는 책임 있는 검토가 아님.",
       "<b>C:</b> 확인 시점이 <b>공개한 뒤</b>임. 언론에 배포된 입장문은 되돌릴 수 없어 사후 확인은 검토가 되지 않음.",
       "<b>D:</b> 정정 공지는 이미 나간 오류를 되돌리지 못함. 사후 보고는 검토를 대신하지 않음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "누가 언제 확인하는지가 보기마다 어떻게 다른지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "외부에 공개되어 되돌릴 수 없는 결과물이라 정해진 사람이 공개 전에 확인해야 하기 때문",
        "ok": true
       },
       {
        "t": "Claude가 쓴 입장문은 회사 이름으로 공개할 수 없기 때문"
       },
       {
        "t": "초안이 사고 기록과 일치하면 검토 없이 공개해도 되기 때문"
       },
       {
        "t": "정정 공지를 준비하면 검토를 생략해도 되기 때문"
       }
      ],
      "explain": "검토 여부는 결과물의 완성도가 아니라 오류 비용, 되돌릴 수 있는지, 청중, 규제 노출로 정함. 공개 입장문은 세 기준에 걸리므로 공개 전 지정 검토가 필요함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Revisions that no longer improve",
     "ts": "2.3",
     "q": "Lena, a consultant, has revised a client strategy memo with Claude seven times. Her prompts already include the client's background, goals, and constraints. The early rounds brought big improvements, but the last two changed only a few words, and she still feels the recommendations do not fit the client's situation. The memo goes to the client's leadership team in two days. What should she do NEXT?",
     "ko": "컨설턴트 레나가 고객 전략 메모를 Claude와 일곱 번 고쳤음. 프롬프트에는 이미 고객의 배경, 목표, 제약이 들어 있음. 초반 수정에서는 크게 나아졌음. 그런데 최근 두 번은 단어 몇 개만 바뀌었고, 권고 내용이 고객 상황에 맞지 않는다는 느낌이 여전함. 메모는 이틀 뒤 고객사 경영진에게 전달됨. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Keep revising with Claude, but switch to the most capable model and repeat the latest request with the same instructions.",
       "ko": "Claude와의 수정을 이어 가되 최상위 모델로 바꿔 같은 지시로 최근 요청을 반복하기"
      },
      {
       "t": "Stop revising in this chat and ask Claude in a new chat to review the recommendations against the client's situation.",
       "ko": "이 대화에서의 수정을 멈추고 새 대화의 Claude에게 고객 상황에 비춰 권고 내용을 검토하게 하기"
      },
      {
       "t": "Stop revising with Claude and ask an experienced colleague to review the recommendations against the client's situation.",
       "ko": "Claude와의 수정을 멈추고 경험 많은 동료에게 고객 상황에 비춰 권고 내용을 검토해 달라고 하기",
       "ok": true
      },
      {
       "t": "Stop revising with Claude and send the memo to the client's leadership, since the changes have stopped and it is stable.",
       "ko": "변화가 멈춰 내용이 안정되었으므로 Claude와의 수정을 멈추고 메모를 고객사 경영진에게 보내기"
      }
     ],
     "explain": {
      "good": "수정 회차마다 개선 폭이 줄어드는 흐름은 수확 체감의 신호임. 프롬프트에 이미 필요한 맥락이 들어 있어 더 고쳐도 상황이 요구하는 판단은 나오지 않음. 고객 경영진에게 가는 고위험 외부 산출물이므로 반복을 멈추고 동료 검토를 받아야 함.",
      "wrongs": [
       "<b>A:</b> 수확 체감 상태에서 모델만 바꾸는 것은 원인을 해결하지 않음. 필요한 것은 사람의 판단임.",
       "<b>B:</b> 검토하는 주체가 <b>새 대화의 Claude</b>임. 같은 모델에게 다시 맡기는 것은 사람의 판단을 대신하지 못함.",
       "<b>D:</b> 다음 단계가 <b>바로 발송</b>임. 변화가 멈춘 것은 완성의 신호가 아니고, 맞지 않는다는 문제가 남아 있음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "최근 수정에서 무엇이 얼마나 바뀌었는지가 무엇을 알려 주는지 볼 것."
    }
   ]
  },
  {
   "id": "p3c5",
   "ch": "CH 5",
   "obj": "2.4",
   "title": "청중 맞춤 편집·비교",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "편집 단계(editing pass)와 청중 맞춤(audience calibration)",
     "html": "<h4>① 편집 세 단계</h4>\n      <ul>\n        <li>정확한 초안도 완성품은 아님. 사실 확인을 마친 초안을 읽을 사람에게 맞게 손질해야 산출물이 됨</li>\n        <li>순서: 명료성 → 어조 → 서식</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>단계</th><th>하는 일</th><th>확인 질문</th></tr>\n        <tr><td>명료성(clarity)</td><td>군더더기, 반복, 지나친 단서(\"~일 수도 있으며 경우에 따라\") 제거</td><td>한 번 읽고 요점이 보이는가</td></tr>\n        <tr><td>어조(tone)</td><td>관계와 상황에 맞게 격식 조정</td><td>임원, 고객, 동료 중 누구에게 쓰는 글인가</td></tr>\n        <tr><td>서식(format)</td><td>읽히는 방식에 맞춰 구성</td><td>메신저, 인쇄 보고서, 슬라이드 중 어디서 읽히는가</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 편집 전 (Claude 초안 그대로)</span>이번 주 캠페인은 전반적으로 긍정적인 반응을 얻었다고 볼 수 있으며, 여러 채널에서 다양한 성과가 있었으나 일부 채널에서는 기대에 다소 미치지 못한 측면도 있었던 것으로 보임. 검색 광고는 비교적 효율이 좋았던 것으로 판단되며, 인스타그램의 경우 전환당 비용이 상대적으로 높은 편이었을 가능성이 있음. 향후 예산 배분에 대해서는 추가 논의가 필요할 수도 있음.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 편집 후 (마케팅 본부장 보고용)</span>결정 요청: 인스타그램 예산 30%를 검색 광고로 이동 (금요일까지)\n· 전체 전환 1,240건, 목표 대비 103%\n· 검색 광고 전환당 비용 8,200원 (채널 중 최저)\n· 인스타그램 전환당 비용 21,000원 (채널 중 최고)\n· 이동 시 같은 예산으로 전환 약 90건 추가 예상 (계산 근거 첨부)</div>\n      <ul>\n        <li>명료성: 단서 표현을 빼고 수치로 바꿈</li>\n        <li>어조: 본부장에게 필요한 결정 요청을 첫 줄에 둠</li>\n        <li>서식: 메신저에서도 읽히도록 짧은 항목으로 나눔</li>\n        <li>편집 전에 초안의 수치를 원자료로 확인. 문장을 다듬어도 틀린 수치는 그대로 남음</li>\n      </ul>\n      <h4>② 청중 맞춤</h4>\n      <ul>\n        <li>같은 사실을 읽는 사람에 맞게 내용 선택, 깊이, 어조를 조정하는 일</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>청중</th><th>앞에 둘 것</th><th>줄이거나 뺄 것</th><th>어조</th></tr>\n        <tr><td>임원</td><td>결정할 사항과 그 영향</td><td>분석 방법과 과정</td><td>간결, 결론 먼저</td></tr>\n        <tr><td>실무팀</td><td>세부 수치, 방법, 담당과 기한이 있는 실행 항목</td><td>임원용 요약의 반복</td><td>구체적</td></tr>\n        <tr><td>외부(고객, 언론, 협력사)</td><td>상대에게 필요하고 공개해도 되는 사실</td><td>내부 수치, 확정되지 않은 원인, 내부 인명과 용어</td><td>공식적, 공개 범위 통제</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 같은 분석의 청중별 버전 (2분기 고객 이탈 분석)</span>[임원용] 2분기 이탈률 4.8%, 1분기 대비 1.2%p 상승. 주요 원인은 요금 인상 직후 해지 문의 응답 지연. 상담 인력 2명 증원 승인 요청 (월 900만 원)\n[실무팀용] 해지 문의 평균 응답 시간 26시간 (목표 8시간). 요금 인상 공지 후 2주간 문의 3배 증가. 실행 항목: ① 해지 문의 전용 대기열 신설 (CS팀장, 7월 15일까지) ② 응답 템플릿 3종 작성 (운영팀, 7월 10일까지)\n[고객 공지용] 7월부터 상담 인력을 늘리고, 요금과 해지 관련 문의는 전용 창구에서 먼저 처리합니다.</div>\n      <ul>\n        <li>세 버전의 사실은 같음. 고른 내용, 깊이, 어조가 다름</li>\n        <li>고객 공지용에서는 이탈률, 비용, 내부 담당 조직을 뺌. 공개 범위 밖의 내부 정보</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "여러 초안 비교와 선택",
     "html": "<h4>① 쓰는 때</h4>\n      <ul>\n        <li>품질이 중요한 산출물: 초안 여러 개를 만들어 비교한 뒤 가장 좋은 바탕을 골라 편집</li>\n        <li>방법: 같은 요청을 여러 번 실행하거나 여러 모델로 실행</li>\n        <li>약한 초안 하나를 살리는 것보다 비용이 적고, 예상하지 못한 구성이나 관점을 얻을 수 있음</li>\n        <li>비교 기준은 청중과 목적에서 나옴. 기준 없이 마음에 드는 초안을 고르는 것은 비교가 아님</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 초안 비교표 (신제품 출시 안내 메일 3안)</span>기준: ① 첫 문장의 핵심 메시지 ② 고객 혜택의 구체성 ③ 브랜드 어조 ④ 모바일에서 읽을 수 있는 길이\n1안: ② 우수, ① 미흡 (회사 소개로 시작)\n2안: ①·③ 우수, ② 보통 (혜택 설명이 추상적)\n3안: ④ 미흡 (길이 초과), ③ 미흡 (과장 표현)\n선택: 2안을 바탕으로 1안의 혜택 문단을 가져와 편집. 편집 후 가격과 일정 수치를 원자료와 다시 대조</div>\n      <h4>② 비교와 다시 만들기의 구분</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>맞는 방법</th></tr>\n        <tr><td>프롬프트가 이미 청중, 어조, 형식, 핵심 메시지를 담고 있고 산출물의 품질이 중요함</td><td>여러 초안 비교</td></tr>\n        <tr><td>결과가 일반적이거나 요청과 다른 방향으로 나옴</td><td>원인 진단 먼저. 빠진 맥락이나 조건을 찾아 고침 ([[PART 01 CH 4|p2c3]], [[PART 01 CH 5|p7c1]])</td></tr>\n      </table></div>\n      <ul>\n        <li>같은 프롬프트를 여러 번 돌려 고르는 것은 원인 진단의 대체가 아님</li>\n        <li>초안을 섞고 다듬는 과정에서 수치가 바뀔 수 있음. 편집이 끝난 뒤 수치와 고유명사를 원자료와 다시 대조</li>\n      </ul>\n      <h4>③ 외부용 결과물의 추가 확인</h4>\n      <ul>\n        <li>공개 범위를 먼저 정함. 내부 수치, 확정되지 않은 원인, 내부 인명은 뺌</li>\n        <li>조직 정책이 AI 지원 사실의 공개를 요구하는지 확인. 확실하지 않으면 공개하는 쪽이 책임 있는 기본값 ([[PART 06|part:p6]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "청중별 편집 기준",
     "html": "__MAP:verify__\n      <h4>① 작업 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 사실 확인<small>[[CH 1~3|p3c1]]</small></span><span class=\"ar\">→</span><span class=\"nd\">② 명료성<small>군더더기 제거</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 어조<small>관계에 맞는 격식</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 서식<small>읽히는 방식</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 청중별 버전<small>임원·실무·외부</small></span></div>\n      <ul>\n        <li>편집(②~④)은 사실 확인 다음. 다듬은 문장은 틀린 사실을 더 그럴듯하게 보이게 만들 수 있음</li>\n        <li>사실 확인 방법: [[CH 1|p3c1]], [[CH 2|p3c2]], [[CH 3|p3c3]]</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>분석 결과를 임원에게 보고</td><td>결정과 영향을 앞에 두고 방법을 뺀 별도 버전</td><td>임원은 판단에 필요한 내용만 봄</td></tr>\n        <tr><td>같은 분석을 실무팀에 공유</td><td>세부 수치와 방법 유지, 담당과 기한이 있는 실행 항목 추가</td><td>실무팀은 실행을 맡음</td></tr>\n        <tr><td>장애 원인 분석을 고객에게 공유</td><td>확인된 사실, 영향, 후속 조치만 담은 외부 버전과 사람 검토</td><td>외부 문서는 되돌리기 어렵고 공개 범위 통제 필요</td></tr>\n        <tr><td>정확하지만 길고 딱딱한 초안</td><td>길이와 어조 조건만 바꿔 다시 요청하거나 직접 편집</td><td>내용은 이미 맞음. 처음부터 다시 만들 이유가 없음</td></tr>\n        <tr><td>중요한 캠페인 문구. 프롬프트는 충분히 구체적</td><td>초안 여러 개를 받아 기준표로 비교한 뒤 가장 좋은 바탕을 편집</td><td>약한 초안 하나를 살리는 것보다 효율적</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ Claude 원본 결과를 그대로 임원에게 보냄</p><p><b>틀린 이유</b> 임원에게 필요한 결정 사항이 묻히고 군더더기가 남음</p><p class=\"mo\"><b>맞는 선택</b> 결정과 영향을 앞에 둔 임원용 버전으로 편집</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 모든 청중에게 같은 전체 초안을 보냄</p><p><b>틀린 이유</b> 청중마다 필요한 내용, 깊이, 공개 범위가 다름</p><p class=\"mo\"><b>맞는 선택</b> 청중별 버전 작성</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 문장을 격식 있게 다듬은 뒤 검증이 끝났다고 봄</p><p><b>틀린 이유</b> 문장 다듬기는 사실 오류를 고치지 않음</p><p class=\"mo\"><b>맞는 선택</b> 편집 전에 수치와 인용을 원자료와 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 외부용 버전에 내부 수치나 확정되지 않은 원인을 남김</p><p><b>틀린 이유</b> 되돌리기 어려운 외부 문서에 공개 범위 밖 정보가 나감</p><p class=\"mo\"><b>맞는 선택</b> 공개 범위를 먼저 정하고 사람 검토</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 비교 기준 없이 초안을 고르거나, 원인 진단 없이 같은 프롬프트로 다시 만들기만 반복</p><p><b>틀린 이유</b> 기준 없는 선택은 비교가 아니고, 빠진 요소는 다시 만들어도 그대로</p><p class=\"mo\"><b>맞는 선택</b> 청중과 목적에서 기준을 정하고, 결과가 빗나가면 원인부터 진단</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: A training survey analysis",
     "ts": "2.4",
     "q": "Aisha, a learning and development manager, has an accurate six-page analysis of this year's employee training survey. She must brief the chief operating officer, who has five minutes for the topic and must approve next year's training budget. She also needs to give the four training coordinators clear next steps for the spring program, including who does what by when. Which approach is BEST?",
     "ko": "교육 담당 매니저 아이샤에게 올해 직원 교육 설문을 정확하게 분석한 6쪽 자료가 있음. 이 주제에 5분만 쓸 수 있고 내년 교육 예산을 승인해야 하는 최고운영책임자(COO)에게 보고해야 함. 교육 코디네이터 4명에게는 봄 과정의 다음 할 일을 누가 언제까지 할지까지 분명하게 전달해야 함. 가장 좋은 방법은 무엇인가?",
     "opts": [
      {
       "t": "Write a short COO brief that leads with the survey method and sample size, and a detailed coordinator version with deadlines.",
       "ko": "설문 방법과 표본 수를 맨 앞에 둔 짧은 COO 보고와, 기한을 담은 코디네이터용 상세 버전을 만들기"
      },
      {
       "t": "Write a detailed coordinator version with owners and deadlines, and send that same version to the COO with key points in bold.",
       "ko": "담당자와 기한을 담은 코디네이터용 상세 버전을 만들고, 같은 버전에 핵심만 굵게 표시해 COO에게도 보내기"
      },
      {
       "t": "Write a short COO brief that leads with the budget decision, and send that same brief to the coordinators as their guide.",
       "ko": "예산 결정을 맨 앞에 둔 짧은 COO 보고를 만들고, 같은 보고를 코디네이터에게도 업무 안내로 보내기"
      },
      {
       "t": "Write a short COO brief that leads with the budget decision, and a detailed coordinator version with owners and deadlines.",
       "ko": "예산 결정을 맨 앞에 둔 짧은 COO 보고와, 담당자와 기한을 담은 코디네이터용 상세 버전을 따로 만들기",
       "ok": true
      }
     ],
     "explain": {
      "good": "COO는 5분 안에 예산을 승인해야 하므로 결정할 사항과 그 영향이 맨 앞에 와야 함. 그런데 코디네이터는 실행을 맡으므로 담당자와 기한이 있는 실행 항목이 필요함. 같은 사실을 청중마다 다른 내용과 깊이로 나눠 쓰는 것이 청중 맞춤임.",
      "wrongs": [
       "<b>A:</b> COO 보고의 첫머리가 <b>설문 방법과 표본 수</b>임. 임원에게는 분석 방법보다 결정 사항과 영향을 먼저 보여야 함.",
       "<b>B:</b> COO에게 <b>코디네이터용 상세 버전</b>을 보냄. 굵게 표시해도 5분 안에 결정할 내용이 세부 사항에 묻힘.",
       "<b>C:</b> 코디네이터에게도 <b>같은 COO 보고</b>를 보냄. 실행에 필요한 담당자와 기한이 빠져 있음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "두 청중이 이 자료로 각각 무엇을 해야 하는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "두 청중이 해야 할 일이 달라 필요한 내용과 깊이가 다르기 때문",
        "ok": true
       },
       {
        "t": "COO에게는 분석 방법을 먼저 설명해야 신뢰를 얻기 때문"
       },
       {
        "t": "같은 자료를 모두에게 보내야 정보가 어긋나지 않기 때문"
       },
       {
        "t": "짧은 자료일수록 정확성 검토가 필요 없기 때문"
       }
      ],
      "explain": "COO에게 필요한 것은 예산 결정에 쓸 내용임. 그런데 코디네이터는 실행을 맡으므로 담당자와 기한이 필요함. 같은 사실이어도 청중마다 앞에 둘 내용, 깊이, 어조가 달라야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: A tagline that matters",
     "ts": "2.4",
     "q": "Jun, a brand marketer, needs a tagline for the company's biggest campaign of the year. His prompt already specifies the target audience, tone, length limit, and key message. Claude's first tagline is acceptable but forgettable. He has two days and wants the strongest possible final version without going through endless rounds of small edits. What is the MOST efficient way to get there?",
     "ko": "브랜드 마케터 준이 회사의 올해 가장 큰 캠페인에 쓸 태그라인이 필요함. 프롬프트에는 이미 목표 고객, 어조, 길이 제한, 핵심 메시지가 들어 있음. Claude의 첫 태그라인은 쓸 만함. 다만 기억에 남지 않음. 이틀 안에 작은 수정을 끝없이 반복하지 않고 가장 강한 최종안을 얻고 싶음. 가장 효율적인 방법은 무엇인가?",
     "opts": [
      {
       "t": "Generate several tagline drafts, compare them by how appealing each feels on a first read, and use the strongest one as is.",
       "ko": "태그라인 초안을 여러 개 만들어 처음 읽었을 때 얼마나 끌리는지로 비교하고 가장 강한 안을 그대로 쓰기"
      },
      {
       "t": "Generate several tagline drafts, merge the best-sounding lines from all of them into one, and skip comparing them to the brief.",
       "ko": "태그라인 초안을 여러 개 만들어 가장 좋게 들리는 문구를 모두 합치고, 기준과의 비교는 건너뛰기"
      },
      {
       "t": "Generate several tagline drafts, compare them against the brief's audience, tone, and message, and refine the strongest one.",
       "ko": "태그라인 초안을 여러 개 만들어 목표 고객, 어조, 메시지 기준으로 비교한 뒤 가장 강한 안을 다듬기",
       "ok": true
      },
      {
       "t": "Keep the first tagline and ask Claude to improve it one round at a time until it finally feels right to him.",
       "ko": "첫 태그라인을 두고 마음에 들 때까지 Claude에게 한 번씩 고쳐 달라고 하기"
      }
     ],
     "explain": {
      "good": "프롬프트가 이미 청중, 어조, 형식, 핵심 메시지를 담고 있고 품질이 중요한 산출물임. 이럴 때는 초안 여러 개를 만들어 브리프에서 나온 기준으로 비교하고 가장 좋은 바탕을 다듬는 것이 약한 초안 하나를 고쳐 가는 것보다 효율적임.",
      "wrongs": [
       "<b>A:</b> 고르는 기준이 <b>첫인상</b>임. 기준 없이 마음에 드는 안을 고르는 것은 비교가 아님.",
       "<b>B:</b> <b>브리프와의 비교를 건너뜀</b>. 문구를 섞기만 하면 목표 고객과 메시지에 맞는지 확인되지 않음.",
       "<b>D:</b> 약한 초안 하나를 조금씩 고치는 방식이라 끝없는 수정을 피하려는 목표와 맞지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "프롬프트가 이미 충분히 구체적일 때 무엇으로 품질을 끌어올릴 수 있는지 볼 것."
    }
   ]
  },
  {
   "id": "p3c6",
   "ch": "CH 6",
   "obj": "2.4",
   "title": "정보 정리·출력 형식 선택",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "입력 자료 정리(input curation): Claude에게 넣는 자료를 먼저 정리해 결과 품질을 높이는 일",
     "html": "<h4>① 정리 작업 세 가지</h4>\n      <ul>\n        <li>정리된 입력이 정리된 결과를 만듦. 결과 형식을 정하기 전에 넣는 자료부터 정리</li>\n        <li>맞는 자료를 더하는 일과 틀리거나 필요 없는 자료를 빼는 일을 모두 포함</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>정리 작업</th><th>필요한 상황</th><th>하지 않으면 생기는 일</th></tr>\n        <tr><td>중복 제거</td><td>거의 같은 사본이 여러 개 섞임. 예: 기획안_v2, 기획안_v2_최종, 기획안_v2_최종_수정</td><td>비슷한 사본 사이에서 혼란이 생기고 옛 버전 수치를 인용</td></tr>\n        <tr><td>라벨 붙이기</td><td>승인본과 초안이 섞임. 자료마다 역할이 불분명</td><td>초안의 미승인 수치가 확정 수치처럼 쓰임</td></tr>\n        <tr><td>관련 없는 자료 제외</td><td>질문과 관계없는 자료가 함께 들어감</td><td>관계없는 내용이 결과에 섞임</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 라벨을 붙인 입력</span>[자료 1 · 승인본] 2026 하반기 마케팅 예산안_확정.xlsx → 모든 수치의 기준\n[자료 2 · 참고용] 상반기 캠페인 결과 보고서.pdf → 비교용. 인용할 때 출처 표기\n[자료 3 · 초안, 미승인] 신규 채널 제안 메모.docx → 아이디어 참고만. 수치 사용 금지\n요청: 자료 1의 수치를 기준으로 하반기 채널별 예산 배분표를 만들어 줘.</div>\n      <h4>② 입력이 원인일 때의 해결</h4>\n      <ul>\n        <li>혼란한 결과의 원인이 중복되거나 섞인 자료라면 다음 조치는 해결이 되지 않음\n          <ul>\n            <li>모델 등급 올리기</li>\n            <li>결과 길이 늘리기</li>\n            <li>같은 파일 다시 붙여넣기</li>\n            <li>같은 파일로 새 대화 시작</li>\n          </ul>\n        </li>\n        <li>입력을 정리한 뒤 같은 요청을 다시 실행</li>\n        <li>프로젝트 지식 기반에 같은 문서의 여러 버전이 쌓인 경우도 같음. 대체된 버전 삭제 ([[PART 05 CH 2|p5c2]], [[PART 05 CH 4|p5c4]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "출력 형식 다섯 가지와 선택 기준",
     "html": "<h4>① 다섯 가지 형식</h4>\n      <ul>\n        <li>선택 기준: 결과물을 다음에 어디에 쓰는지, 숫자를 얼마나 믿어야 하는지. 보기 좋은 모양은 기준이 아님</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>형식</th><th>맞는 상황</th><th>업무 예</th></tr>\n        <tr><td>대화 속 답변(inline response)</td><td>대화 안에서 읽고 끝낼 답</td><td>회의 전 용어 확인, 메일 답장 문구 아이디어</td></tr>\n        <tr><td>아티팩트</td><td>여러 번 다듬고 다시 쓰거나 공유할 결과물. 대화 옆에 따로 열림</td><td>행사 운영 매뉴얼, 신입 교육 자료, 팀 내부용 대시보드</td></tr>\n        <tr><td>구조화 데이터(structured data)</td><td>다음 도구나 사람이 바로 받아 쓸 데이터. 표나 정해진 항목 구조</td><td>고객 관리 시스템에 올릴 문의 분류표, 스프레드시트로 옮길 일정표</td></tr>\n        <tr><td>코드 실행 결과</td><td>숫자가 맞아야 하고 보고나 결정에 쓰임</td><td>분기 매출 집계, 예산 대비 집행률, 차트</td></tr>\n        <tr><td>스킬로 만든 문서(Skill-produced documents)</td><td>정해진 양식의 Word·PowerPoint·Excel·PDF 파일로 받아 그대로 전달할 문서. 문서 스킬이 쓰는 코드 실행과 파일 생성이 켜져 있어야 함 (<a href=\"https://support.claude.com/ko/articles/12512180\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</td><td>사내 양식 주간 보고서(.docx), 고객 제안 발표 자료(.pptx)</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 구조화 형식 지정</span>고객 문의 200건을 아래 열 구조의 표로 정리해 줘.\n열: 문의번호 | 유형 | 긴급도 | 요약\n유형은 배송, 환불, 제품, 기타 중 하나만 써 줘.\n긴급도는 상, 중, 하 중 하나만 써 줘.\n요약은 30자 이내로 써 줘.\n유형을 판단할 수 없으면 '기타'로 두고 요약에 이유를 적어 줘.</div>\n      <h4>② 출력 형식과 숫자 신뢰도</h4>\n      <ul>\n        <li>글로 쓴 답 속 숫자는 그럴듯하게 만들어진 값일 수 있음. 틀린 합계가 보고서에 들어가면 그 합계를 쓴 모든 슬라이드가 함께 틀림</li>\n        <li>보고나 결정에 쓸 숫자는 코드 실행으로 계산해 행 단위로 추적 가능하게 만듦</li>\n        <li>위험이 낮은 내부용으로 대략적인 규모만 가늠할 때는 글로 쓴 답도 사용 가능</li>\n        <li>표 서식이 깔끔해도 소계와 합계가 맞지 않으면 사용하지 않음. 원자료로 재계산해 불일치를 없앤 뒤 사용</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 글로 쓴 답의 합계 오류와 처리 (지역별 분기 매출)</span>[글로 쓴 답] 서울 12.4억 원 + 부산 6.1억 원 + 대구 4.3억 원, 합계 23.8억 원\n[검토] 12.4 + 6.1 + 4.3 = 22.8 → 합계가 1억 원 다름\n[조치] 원자료 파일로 코드 실행 재계산. 사용한 열과 제외한 행을 확인한 뒤 표에 반영\n[영향] 이 합계를 그대로 썼다면 합계를 인용한 슬라이드와 전년 대비 성장률까지 모두 틀림</div>\n      <div class=\"callout\">📖 <b>용어 카드</b>\n        <ul>\n          <li><b>대시보드(dashboard)</b>: 여러 수치와 그래프를 한 화면에 모아 보여 주는 페이지</li>\n        </ul>\n      </div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "입력 정리와 형식 선택 기준",
     "html": "__MAP:verify__\n      <h4>① 판단 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 입력 정리<small>중복 제거·라벨·관련 없는 자료 제외</small></span><span class=\"ar\">→</span><span class=\"nd\">② 용도 확인<small>읽고 끝냄 / 다시 씀 / 다른 도구로</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 숫자 정확성 확인<small>보고·결정에 쓰이는가</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 형식 지정<small>대화 속 답변·아티팩트·구조화·코드 실행·스킬 문서</small></span></div>\n      <ul>\n        <li>①은 Claude에 넣는 자료, ②·③은 결과물이 쓰일 곳을 보는 단계</li>\n        <li>③에서 \"예\"면 다른 형식과 함께 코드 실행 사용</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>회의 직전 개념 하나 확인</td><td>대화 속 답변</td><td>대화 안에서 쓰고 끝남</td></tr>\n        <tr><td>몇 주간 수정해 팀에 배포할 교육 자료</td><td>아티팩트</td><td>대화와 분리되어 편집과 재사용이 쉬움</td></tr>\n        <tr><td>마케팅 자동화 도구에 올릴 고객 그룹 목록</td><td>열이 정해진 표</td><td>다음 도구가 그대로 읽음</td></tr>\n        <tr><td>이사회 보고용 분기 실적 합계</td><td>코드 실행</td><td>행 단위로 추적 가능한 계산값</td></tr>\n        <tr><td>사내 양식에 맞춰 제출할 보고서 파일</td><td>스킬로 만든 문서</td><td>양식이 정해진 파일을 그대로 받아 전달</td></tr>\n        <tr><td>내부 대화용 대략적 규모 가늠</td><td>글로 쓴 답도 가능</td><td>위험이 낮아 정밀 계산의 이득이 작음</td></tr>\n        <tr><td>소계와 합계가 맞지 않는 표</td><td>사용 중지. 코드 실행으로 재계산 후 불일치 해소</td><td>서식이 깔끔해도 수치 오류는 그대로</td></tr>\n        <tr><td>버전이 섞인 자료로 수치가 뒤섞인 결과</td><td>중복 제거, 라벨 붙이기, 관련 없는 자료 제외 후 다시 실행</td><td>원인이 입력에 있음</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 보고서에 들어갈 수치를 글로 쓴 답에서 그대로 옮김</p><p><b>틀린 이유</b> 글로 만든 숫자는 계산한 값이 아닐 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 코드 실행으로 계산해 행 단위로 추적</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 소계가 맞지 않는 표를 보기 좋게 서식만 바꿈</p><p><b>틀린 이유</b> 서식을 바꿔도 수치 오류는 그대로</p><p class=\"mo\"><b>맞는 선택</b> 원자료로 재계산해 불일치 해소</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 중복되거나 충돌하는 자료를 그대로 둔 채 모델 등급만 올리거나 같은 파일로 새 대화 시작</p><p><b>틀린 이유</b> 원인이 입력 자료에 있어 같은 혼란이 반복</p><p class=\"mo\"><b>맞는 선택</b> 중복 제거, 라벨 붙이기, 관련 없는 자료 제외 후 다시 실행</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 코드 실행 결과의 계산 기준을 확인하지 않음</p><p><b>틀린 이유</b> 사용한 열이나 제외한 행이 틀리면 계산도 틀림</p><p class=\"mo\"><b>맞는 선택</b> 사용한 열, 제외한 행, 적용한 조건 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 다음 도구에 넣을 데이터를 열 구조 없이 글로 받아 손으로 옮김</p><p><b>틀린 이유</b> 옮기는 과정에서 오류가 생기고 시간이 듦</p><p class=\"mo\"><b>맞는 선택</b> 열 구조와 허용 값을 정한 표로 요청</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Mixed versions in the inputs",
     "ts": "2.4",
     "q": "Felix, an operations analyst, asks Claude to turn a shared folder into a project status report. The folder holds three nearly identical versions of the budget plan (draft, revised, and final) plus meeting notes from an unrelated project. The report mixes budget figures from different versions. He reruns the same request with a more capable model, and the figures are still mixed. What is the MOST appropriate next step?",
     "ko": "운영 분석가 펠릭스가 공유 폴더의 자료로 프로젝트 현황 보고서를 Claude에게 요청했음. 폴더에는 거의 같은 예산안 세 버전(초안, 수정안, 최종안)과 관계없는 다른 프로젝트의 회의록이 들어 있음. 보고서에 여러 버전의 예산 수치가 섞여 나왔음. 더 상위 모델로 같은 요청을 다시 했는데도 수치는 여전히 섞여 있음. 가장 적절한 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Remove only the unrelated notes, keep the draft and revised plans beside the final plan, then rerun the request.",
       "ko": "관계없는 회의록만 빼고 초안과 수정안은 최종안 옆에 그대로 둔 채 요청을 다시 실행하기"
      },
      {
       "t": "Remove the draft and revised plans and the unrelated notes, label the final plan as approved, then rerun the request.",
       "ko": "초안, 수정안, 관계없는 회의록을 빼고 최종안에 승인본이라고 표시한 뒤 요청을 다시 실행하기",
       "ok": true
      },
      {
       "t": "Keep all three budget plans, label the final plan as the approved source, leave the unrelated notes in, then rerun the request.",
       "ko": "예산안 세 버전과 관계없는 회의록은 그대로 두고 최종안에만 승인본이라고 표시한 뒤 다시 실행하기"
      },
      {
       "t": "Keep the folder exactly as it is and rerun the same request with the same model at the highest effort level available to him.",
       "ko": "폴더는 그대로 두고 같은 모델의 가장 높은 노력 수준으로 요청을 다시 실행하기"
      }
     ],
     "explain": {
      "good": "상위 모델로 바꿔도 같은 혼란이 남았다는 것은 원인이 입력 자료에 있다는 뜻임. 중복된 버전을 빼고, 남긴 자료에 역할을 표시하고, 관계없는 자료를 제외하는 세 가지 정리를 모두 한 뒤 다시 실행해야 함.",
      "wrongs": [
       "<b>A:</b> 정리 범위가 <b>관계없는 회의록뿐</b>임. 수치가 섞인 직접 원인인 초안과 수정안이 그대로 남음.",
       "<b>C:</b> 정리 범위가 <b>표시만</b>임. 거의 같은 사본과 관계없는 회의록이 남아 있어 옛 버전 수치가 다시 섞일 수 있음.",
       "<b>D:</b> 노력 수준은 같은 모델 안의 생각 깊이를 조절할 뿐 섞인 입력을 고치지 못함. 상위 모델로 바꿔도 안 된 이유와 같음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "모델을 바꿔도 결과가 그대로였다는 사실이 원인에 대해 무엇을 알려 주는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "혼란의 원인이 중복되고 섞인 입력 자료에 있기 때문",
        "ok": true
       },
       {
        "t": "상위 모델은 예산 수치를 다룰 수 없기 때문"
       },
       {
        "t": "공유 폴더는 Claude가 읽을 수 없기 때문"
       },
       {
        "t": "보고서는 항상 한 버전의 자료로만 만들어야 하기 때문"
       }
      ],
      "explain": "모델을 바꿔도 같은 증상이 남으면 원인은 입력에 있음. 중복 제거, 라벨 붙이기, 관계없는 자료 제외로 입력을 정리한 뒤 다시 실행해야 같은 혼란이 반복되지 않음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Data for a tracking sheet",
     "ts": "2.4",
     "q": "Mei, a project manager, wants Claude to go through 150 vendor emails and produce a list that her team will import into their shared tracking spreadsheet. The team needs to filter the list by vendor, request type, and due date, and the sheet's filters stop working when the same request type is spelled in several different ways. Which output format is MOST appropriate?",
     "ko": "프로젝트 매니저 메이가 업체 이메일 150건을 Claude로 정리해 팀의 공유 추적 스프레드시트에 올릴 목록을 만들려 함. 팀은 업체, 요청 유형, 마감일로 목록을 걸러 봐야 하고, 같은 요청 유형이 여러 표기로 적히면 시트의 필터가 제대로 작동하지 않음. 가장 적절한 출력 형식은 무엇인가?",
     "opts": [
      {
       "t": "A table with columns set in the prompt (vendor, request type, due date, status) and a fixed list of allowed request types.",
       "ko": "프롬프트에서 열(업체, 요청 유형, 마감일, 상태)을 정하고 요청 유형의 허용 값 목록도 정한 표",
       "ok": true
      },
      {
       "t": "An Artifact holding a narrative report with a heading and a paragraph for each vendor, for the team to copy into the sheet.",
       "ko": "업체마다 제목과 문단을 둔 서술형 보고서를 아티팩트로 받아 팀이 시트에 옮겨 적기"
      },
      {
       "t": "A table with columns set in the prompt (vendor, request type, due date, status), with request types written in Claude's own words.",
       "ko": "프롬프트에서 열(업체, 요청 유형, 마감일, 상태)을 정하되 요청 유형은 Claude가 자유롭게 적는 표"
      },
      {
       "t": "A table with columns Claude chooses for each batch of emails, so it can fit vendor, request type, and due date to each batch.",
       "ko": "업체, 요청 유형, 마감일을 묶음마다 맞출 수 있도록 이메일 묶음마다 Claude가 열을 정하는 표"
      }
     ],
     "explain": {
      "good": "목록은 다음 도구인 스프레드시트가 바로 받아 써야 하는 데이터임. 열 구조를 정하고 요청 유형에 허용 값을 정해야 표기가 하나로 맞춰지고 필터가 작동함.",
      "wrongs": [
       "<b>B:</b> 서술형 보고서를 손으로 옮기면 오류가 생기고 시간이 듦. 다음 도구에 넣을 데이터는 정해진 열 구조의 표로 받아야 함.",
       "<b>C:</b> 열은 정했음. 그런데 요청 유형을 <b>자유롭게 적게</b> 함. 같은 유형이 여러 표기로 나와 필터가 깨짐.",
       "<b>D:</b> 열을 <b>묶음마다 다르게</b> 정함. 시트에 합칠 때 열이 맞지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "이 목록을 다음에 받는 것이 사람인지 도구인지, 그 도구가 무엇을 요구하는지 볼 것."
    }
   ]
  },
  {
   "id": "d2test",
   "type": "test",
   "title": "D2 미니테스트 · 8문항",
   "questions": [
    {
     "ts": "2.1",
     "lvl": "기초",
     "q": "Sofia, a project coordinator at a fintech startup, asked Claude to compare the company's customer data policy with a recently updated privacy regulation. She did not upload the regulation or turn on web search, so Claude worked only from what it already knew. The analysis is well organized and names three specific gaps between the policy and the regulation. How should she classify this output?",
     "ko": "핀테크 스타트업의 프로젝트 코디네이터 소피아가 회사의 고객 데이터 정책과 최근 개정된 개인정보 규정을 비교해 달라고 Claude에게 요청했음. 규정 원문을 올리지 않았고 웹 검색도 켜지 않아 Claude는 이미 알고 있던 내용만으로 답했음. 분석은 잘 정리되어 있고 정책과 규정 사이의 차이 세 가지를 구체적으로 제시했음. 이 결과물을 어떻게 판정해야 하는가?",
     "opts": [
      {
       "t": "Ready to use: pass it to the compliance team as a finished analysis, since the three gaps it names are specific and well argued.",
       "ko": "바로 사용: 세 가지 차이가 구체적이고 논리가 탄탄하므로 완성된 분석으로 규정 준수팀에 넘기기"
      },
      {
       "t": "Requires revision: ask Claude to recheck it against what it knows, then pass it to the compliance team as a corrected draft.",
       "ko": "수정 후 사용: Claude에게 알고 있는 내용으로 다시 점검하게 한 뒤 고친 초안으로 규정 준수팀에 넘기기"
      },
      {
       "t": "Requires human correction: pass it to the compliance team as a draft, noting that it was written without the regulation text.",
       "ko": "사람의 수정 필요: 규정 원문 없이 작성했다는 점을 적어 규정 준수팀에 초안으로 넘기기",
       "ok": true
      },
      {
       "t": "Requires human correction: discard it entirely, since an analysis written without the regulation text has no value at all.",
       "ko": "사람의 수정 필요: 규정 원문 없이 쓴 분석은 쓸모가 없으므로 완전히 폐기하기"
      }
     ],
     "explain": {
      "good": "최근 개정된 규정은 Claude의 기억에 없을 수 있고, 원문 없이 만든 분석은 다시 요청해도 Claude가 근거를 가질 수 없음. 규정 준수에 관한 위험도 높으므로 사람의 수정 필요로 판정함. 이 판정은 초안을 버린다는 뜻이 아님. 확인한 점과 불확실한 점을 적어 담당 전문가에게 넘긴다는 뜻임.",
      "wrongs": [
       "<b>A:</b> 정리된 형식과 구체성은 정확성의 증거가 아님. 바뀐 규정을 기억에 의존한 분석임.",
       "<b>B:</b> 다시 점검하는 기준이 <b>Claude의 기억</b>임. 원문이 없는 한 다시 요청해도 바뀐 규정을 반영할 수 없음.",
       "<b>D:</b> 판정은 맞음. 그런데 다음 조치가 <b>폐기</b>임. 사람의 수정 필요는 전문가가 참고할 초안으로 넘기는 것이지 버리는 것이 아님."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "다시 요청하면 Claude가 이 결함을 고칠 수 있는지 볼 것."
    },
    {
     "ts": "2.1",
     "lvl": "실전",
     "multi": 2,
     "q": "Tessa, a sales enablement lead, asked Claude to build a one-page comparison of the company's product and two competitors across five criteria she listed, using vendor datasheets she uploaded. The sheet will go to 60 sales reps next week, who will quote from it in customer calls. It looks polished, but she has not yet reviewed it in detail. Which TWO checks would MOST directly catch problems before it is shared? (Select TWO.)",
     "ko": "세일즈 인에이블먼트 리드 테사가 직접 올린 업체 데이터시트를 바탕으로, 자신이 정한 5개 기준에 따라 자사 제품과 경쟁사 2곳을 비교하는 1쪽 자료를 Claude에게 요청했음. 자료는 다음 주 영업 담당자 60명에게 배포되고, 담당자들은 고객 통화에서 이 자료를 인용함. 겉보기는 깔끔함. 그런데 아직 자세히 검토하지 않았음. 배포 전에 문제를 가장 직접적으로 잡아낼 점검 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Check her list of five criteria against the sheet herself to confirm that every criterion is covered for all three products.",
       "ko": "5개 기준 목록과 자료를 직접 대조해 세 제품 모두에 모든 기준이 다뤄졌는지 확인하기",
       "ok": true
      },
      {
       "t": "Review the layout, fonts, and colors of the sheet so that it matches the company brand template before it goes out to the reps.",
       "ko": "배포 전에 회사 브랜드 템플릿에 맞도록 레이아웃, 글꼴, 색상을 검토하기"
      },
      {
       "t": "Trace each specification and price in the sheet herself back to the matching line in the uploaded vendor datasheets.",
       "ko": "자료의 사양과 가격을 하나씩 직접 업로드한 데이터시트의 해당 줄까지 추적하기",
       "ok": true
      },
      {
       "t": "Ask Claude to trace each specification and price back to the datasheets, and accept the sheet if it reports no mismatch.",
       "ko": "Claude에게 사양과 가격을 데이터시트와 대조하게 하고 불일치가 없다고 하면 자료를 승인하기"
      },
      {
       "t": "Ask Claude to check whether every criterion is covered for all three products, and accept its answer if nothing is missing.",
       "ko": "Claude에게 세 제품 모두에 모든 기준이 다뤄졌는지 점검하게 하고 빠진 것이 없다고 하면 받아들이기"
      }
     ],
     "explain": {
      "good": "요구 사항 대조로 5개 기준이 모두 다뤄졌는지(완전성)를 확인하고, 이어서 원자료 대조로 사양과 가격이 데이터시트와 일치하는지(정확성)를 확인해야 함. 60명이 고객에게 인용할 자료이므로 사람이 두 기준점을 모두 직접 확인해야 함.",
      "wrongs": [
       "<b>B:</b> 서식 검토는 정확성과 완전성을 확인하지 않음.",
       "<b>D:</b> 대조하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 확인은 독립된 검증이 아님.",
       "<b>E:</b> 점검하는 주체가 <b>Claude 자신</b>임. 같은 모델에게 빠진 것을 묻고 그 답을 믿는 것은 완전성 점검이 아님."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "완전성과 정확성을 각각 무엇과 대조해야 하는지, 그리고 누가 대조하는지 볼 것."
    },
    {
     "ts": "2.2",
     "lvl": "기초",
     "q": "Kwame, a development officer at a nonprofit, is reviewing an annual report drafted with Claude. The opening summary says the program 'served 3,200 families,' but the impact table later in the report shows 2,950 families. Kwame changes the summary to 2,950 to match the table, then notices that the closing letter also says 3,200. The report goes to major donors next week. What should he do next?",
     "ko": "비영리단체 모금 담당 콰메가 Claude로 만든 연차 보고서를 검토하고 있음. 첫머리 요약에는 “3,200가구 지원”이라고 되어 있는데 뒤쪽 성과 표에는 2,950가구로 나옴. 콰메는 표에 맞춰 요약을 2,950으로 고쳤는데, 맺음 편지에도 3,200이라고 적혀 있는 것을 발견했음. 보고서는 다음 주 주요 후원자에게 전달됨. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Check the program records for the correct figure, then update every place in the report where the number appears.",
       "ko": "사업 기록에서 맞는 수치를 확인한 뒤 보고서에서 그 수치가 나오는 모든 곳을 고치기",
       "ok": true
      },
      {
       "t": "Ask Claude which of the two figures is correct, then update every place in the report where the number appears.",
       "ko": "Claude에게 두 수치 중 어느 것이 맞는지 묻고 보고서에서 그 수치가 나오는 모든 곳을 고치기"
      },
      {
       "t": "Remove every family count and describe the program's reach in general terms, such as 'thousands of families'.",
       "ko": "가구 수를 모두 빼고 “수천 가구”처럼 일반적인 표현으로 지원 규모를 적기"
      },
      {
       "t": "Check the closing letter against the table, then update every place in the report so it matches the table figure of 2,950.",
       "ko": "맺음 편지를 표와 맞춰 본 뒤 보고서의 모든 곳을 표의 수치인 2,950에 맞춰 고치기"
      }
     ],
     "explain": {
      "good": "같은 대상의 수치가 여러 곳에서 다르면 내부 불일치임. 어느 쪽이 맞는지는 원자료인 사업 기록으로 정해야 함. 표만 보고 정하면 안 됨. 한 곳만 고치면 다른 곳에 틀린 값이 남으므로 맞는 값을 정한 뒤 그 값이 나오는 모든 위치를 함께 고쳐야 함.",
      "wrongs": [
       "<b>B:</b> 맞는 값을 정하는 주체가 <b>Claude</b>임. 같은 모델의 답은 외부 기준이 아님.",
       "<b>C:</b> 확인할 수 있는 수치까지 버려 후원자 보고서의 쓸모를 잃음. 원자료로 맞는 값을 정하면 되는 문제임.",
       "<b>D:</b> 맞는 값을 정하는 기준이 <b>표</b>임. 표가 틀렸을 수도 있으므로 원자료인 사업 기록으로 확인해야 함."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "맞는 값을 무엇으로 정하고 어디까지 고쳐야 하는지 볼 것."
    },
    {
     "ts": "2.2",
     "lvl": "실전",
     "multi": 2,
     "q": "Elena, a product marketing manager, uploads six months of sales data and asks Claude, 'Explain how our new loyalty program increased repeat purchases.' Claude returns five supporting points and no caveats. A price cut and a holiday season also fell within the same period. Her director plans to use the analysis to justify doubling the program's budget. Which TWO actions BEST address the risk in this output? (Select TWO.)",
     "ko": "제품 마케팅 매니저 엘레나가 6개월 치 판매 데이터를 올리고 “새 멤버십 프로그램이 재구매를 어떻게 늘렸는지 설명해 줘”라고 요청했음. Claude는 지지 근거 다섯 가지를 내놓았고 단서는 하나도 없었음. 같은 기간에 가격 인하와 연말 성수기도 있었음. 상사는 이 분석으로 프로그램 예산을 두 배로 늘리는 근거를 삼으려 함. 이 결과물의 위험에 가장 잘 대응하는 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Ask again with the same question, but request evidence for an effect on repeat purchases only, with more supporting points.",
       "ko": "같은 질문으로 다시 묻되 재구매 효과를 지지하는 근거만 더 많이 요청하기"
      },
      {
       "t": "Ask again with a neutral question that requests evidence both for and against an effect on repeat purchases.",
       "ko": "재구매에 효과가 있었다는 근거와 없었다는 근거를 모두 요청하는 중립적인 질문으로 다시 묻기",
       "ok": true
      },
      {
       "t": "Check the claimed effect against the raw data by asking Claude to do it, including the months before launch and other changes.",
       "ko": "도입 전 몇 달과 다른 변화까지 포함해 주장된 효과를 원데이터와 대조하는 일을 Claude에게 맡기기"
      },
      {
       "t": "Check the claimed effect against the raw data herself, including months before launch and other changes in that period.",
       "ko": "도입 전 몇 달과 같은 기간의 다른 변화까지 포함해 주장된 효과를 원데이터와 직접 대조하기",
       "ok": true
      },
      {
       "t": "Add a note that the analysis was produced with AI assistance, then share it with the director exactly as it is written now.",
       "ko": "AI의 도움으로 만든 분석이라는 문구를 붙인 뒤 쓰인 그대로 상사에게 공유하기"
      }
     ],
     "explain": {
      "good": "질문이 효과가 있었다는 전제를 깔고 있어 결과가 지지 근거만 모은 쪽으로 기울었음. 중립적인 질문으로 지지 근거와 반대 근거를 함께 받고, 같은 기간의 가격 인하와 성수기를 포함해 원데이터와 직접 대조해야 예산 결정의 위험을 줄일 수 있음.",
      "wrongs": [
       "<b>A:</b> 질문의 전제를 그대로 두고 <b>지지 근거만 더</b> 모음. 확증 편향을 오히려 키움.",
       "<b>C:</b> 대조하는 주체가 <b>Claude 자신</b>임. 같은 모델의 두 번째 답은 외부 기준이 아님.",
       "<b>E:</b> AI 사용 표시는 분석의 치우침을 고치지 않음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "질문의 표현이 결과에 어떤 영향을 줬는지, 그 결과를 무엇과 대조해야 하는지 볼 것."
    },
    {
     "ts": "2.2",
     "lvl": "기초",
     "q": "Nadia, a marketing manager, asks Claude which disclosure rules currently apply to paid influencer posts, so she can add them to her team's campaign guide. Web search was not turned on, and the rules may have changed recently. Claude answers confidently with a list of specific requirements, each worded like an official rule. What should she do before adding the rules to the guide?",
     "ko": "마케팅 매니저 나디아가 유료 인플루언서 게시물에 지금 적용되는 표시 규칙을 Claude에게 물었음. 팀의 캠페인 가이드에 넣으려는 것임. 웹 검색은 켜지 않았고 규칙은 최근에 바뀌었을 수 있음. Claude는 공식 규칙처럼 쓰인 구체적인 요건 목록을 확신 있게 답했음. 가이드에 넣기 전에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Check each requirement against the current official guidance by asking Claude, with web search on, whether each is still valid.",
       "ko": "웹 검색을 켠 뒤 요건마다 아직 유효한지 Claude에게 물어 현재 공식 지침과 대조하기"
      },
      {
       "t": "Check each requirement against the official guidance saved in last year's campaign guide, opening that file herself.",
       "ko": "작년 캠페인 가이드에 저장해 둔 공식 지침 파일을 직접 열어 요건 하나하나를 대조하기"
      },
      {
       "t": "Rewrite the rules in a more formal tone so that they match the style used in the rest of the campaign guide.",
       "ko": "캠페인 가이드의 나머지 부분과 문체가 맞도록 규칙을 더 격식 있는 어조로 다시 쓰기"
      },
      {
       "t": "Check each requirement against the current official guidance, opening that source herself, for example through web search.",
       "ko": "웹 검색 등으로 현재 공식 지침을 찾아 직접 열어 보고 요건 하나하나를 대조하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "학습 기준 시점 이후에 바뀐 규정은 Claude의 기억에 없음. 확신 있는 어조와 구체적인 표현은 정확성의 증거가 아님. 웹 검색이나 연구 기능으로 출처를 확보하고 그 출처를 사람이 직접 열어 확인해야 함.",
      "wrongs": [
       "<b>A:</b> 확인하는 주체가 <b>Claude</b>임. 웹 검색을 켜도 출처를 담당자가 직접 열어 보지 않으면 확인이 끝나지 않음.",
       "<b>B:</b> 대조 기준이 <b>작년에 저장해 둔 지침</b>임. 규칙이 최근 바뀌었을 수 있어 현재 원문과 대조해야 함.",
       "<b>C:</b> 문체를 다듬어도 틀린 요건은 그대로 남음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "규칙이 최근 바뀌었을 수 있다는 점과 출처를 누가 직접 열어 보는지 볼 것."
    },
    {
     "ts": "2.2",
     "lvl": "실전",
     "q": "Ines, a research coordinator at an education nonprofit, must brief her board on what a 120-page government report says about teacher shortages in rural schools. She has already asked Claude twice for an analysis. Both attempts mixed the report's findings with general statements she could not find anywhere in the report. What should she do next to get an analysis she can trust and check?",
     "ko": "교육 비영리단체의 연구 코디네이터 이네스가 120쪽짜리 정부 보고서에서 농촌 학교 교사 부족에 관한 내용을 이사회에 보고해야 함. 이미 Claude에게 두 번 분석을 요청했음. 두 번 모두 보고서의 내용과 보고서 어디에서도 찾을 수 없는 일반론이 섞여 나왔음. 믿고 확인할 수 있는 분석을 얻으려면 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "First have Claude summarize the report's passages on rural teacher shortages in its own words, then analyze only that summary.",
       "ko": "먼저 농촌 교사 부족에 관한 보고서 부분을 Claude가 자기 말로 요약하게 한 뒤 그 요약만으로 분석하게 하기"
      },
      {
       "t": "First have Claude extract the report's passages on rural teacher shortages word for word, then analyze only those passages.",
       "ko": "먼저 농촌 교사 부족에 관한 보고서 원문 문장을 그대로 뽑게 한 뒤 그 문장만으로 분석하게 하기",
       "ok": true
      },
      {
       "t": "First have Claude extract the report's passages on rural teacher shortages word for word, then add context from its own knowledge.",
       "ko": "먼저 농촌 교사 부족에 관한 보고서 원문 문장을 그대로 뽑게 한 뒤 Claude가 아는 배경 지식을 보태게 하기"
      },
      {
       "t": "Split the report across five separate chats and combine the five resulting summaries into a single board briefing.",
       "ko": "보고서를 다섯 개의 대화로 나눠 넣고 다섯 요약을 합쳐 이사회 보고 하나로 만들기"
      }
     ],
     "explain": {
      "good": "긴 문서에서는 관련 원문 문장을 먼저 그대로 뽑게 하고 그 문장만으로 분석하게 하면 분석 근거가 원문에 고정됨. 보고서에 없는 일반론이 끼어들 틈이 줄고, 뽑은 문장을 보고서에서 바로 찾아 확인할 수 있음.",
      "wrongs": [
       "<b>A:</b> 첫 단계가 <b>Claude 자기 말로 한 요약</b>임. 요약 단계에서 이미 원문에 없는 내용이 섞일 수 있어 근거가 원문에 고정되지 않음.",
       "<b>C:</b> 다음 단계에서 <b>Claude의 배경 지식</b>을 보탬. 보고서에 없는 일반론이 섞인 원인을 다시 들여옴.",
       "<b>D:</b> 나눠서 요약해도 근거를 원문에 묶는 장치가 없고, 합치는 과정에서 맥락이 끊길 수 있음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "분석의 근거를 보고서 원문에 묶어 두는 방법이 무엇인지 볼 것."
    },
    {
     "ts": "2.3",
     "lvl": "기초",
     "q": "Brianna, a customer support lead, used Claude for four tasks this morning, all in the same Project with the team's standard instructions. She wants to save time by skipping a separate review step wherever it is safe to do so, and to keep review for outputs where an error would be costly or hard to undo. Which output can MOST reasonably be used without an additional human review step?",
     "ko": "고객지원 리드 브리아나가 오늘 오전 팀의 기본 지침이 들어간 같은 프로젝트에서 Claude로 네 가지 작업을 했음. 안전한 곳에서는 별도 검토 단계를 건너뛰어 시간을 아끼고, 오류 비용이 크거나 되돌리기 어려운 결과물에만 검토를 남기려 함. 추가 사람 검토 없이 쓰기에 가장 적절한 결과물은 무엇인가?",
     "opts": [
      {
       "t": "A summary of complaint volumes for her own team's internal retrospective, which will also go into a report to the regulator.",
       "ko": "자기 팀 내부 회고에 쓰면서 규제 기관 보고서에도 들어갈 불만 건수 요약"
      },
      {
       "t": "A list of discussion topics for her own team's internal retrospective, which the team can change during the meeting.",
       "ko": "회의 중에 팀이 바꿀 수 있는, 자기 팀 내부 회고 회의의 논의 주제 목록",
       "ok": true
      },
      {
       "t": "Revised wording for the public help-center article that explains the company's data retention terms to customers.",
       "ko": "고객에게 회사의 데이터 보관 조건을 설명하는 공개 도움말 문서의 수정 문구"
      },
      {
       "t": "A list of discussion topics for a client's quarterly review, which the team will send to the client before the meeting.",
       "ko": "팀이 회의 전에 고객사에 보낼, 고객사 분기 검토 회의의 논의 주제 목록"
      }
     ],
     "explain": {
      "good": "자기 팀 내부 회고 주제 목록은 오류 비용이 낮고, 회의 중에 바로 고칠 수 있고, 청중이 내부 팀이고, 규제와도 관계없음. 네 기준이 모두 낮은 쪽이라 바로 써도 됨.",
      "wrongs": [
       "<b>A:</b> 내부 회고에도 쓰는 자료가 <b>규제 기관 보고서</b>에도 들어감. 규제 노출 기준에 걸려 사람 검토가 필요함.",
       "<b>C:</b> 공개 문서이고 데이터 보관 조건이라 청중과 규제 노출 기준에 모두 걸림.",
       "<b>D:</b> 받는 사람이 <b>고객사</b>임. 같은 주제 목록이어도 외부로 미리 나가면 청중 기준이 높아짐."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "네 가지 위험 기준이 모두 낮은 쪽인 결과물을 찾을 것."
    },
    {
     "ts": "2.3",
     "lvl": "실전",
     "multi": 2,
     "q": "Ravi, an operations analyst at a pharmaceutical distributor, uses Claude to prepare a quarterly table of temperature-control incidents for a regulator. He has checked about half of the figures against the warehouse logs and found them correct. The submission is due tomorrow, his manager says the table 'looks fine,' and the team has a designated reviewer for regulatory filings. Which TWO actions are MOST appropriate before submission? (Select TWO.)",
     "ko": "의약품 유통사의 운영 분석가 라비가 규제 기관에 낼 분기별 온도 관리 사고 표를 Claude로 만들었음. 수치의 절반쯤을 창고 기록과 대조했고 모두 맞았음. 제출 기한은 내일이고, 상사는 표가 “괜찮아 보인다”고 했으며, 팀에는 규제 제출물 지정 검토자가 있음. 제출 전에 할 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Accept the manager's view that the table looks fine, and submit it with a note saying that Claude prepared it.",
       "ko": "표가 괜찮아 보인다는 상사의 판단을 받아들이고 Claude가 만들었다는 메모를 붙여 제출하기"
      },
      {
       "t": "Recompute only the figures Claude marks as least confident from the warehouse logs with code execution, and submit the rest.",
       "ko": "Claude가 확신이 가장 낮다고 표시한 수치만 코드 실행으로 창고 기록에서 다시 계산하고 나머지는 그대로 제출하기"
      },
      {
       "t": "Have the designated reviewer for regulatory filings check the table before it is submitted to the regulator.",
       "ko": "규제 기관에 제출하기 전에 규제 제출물 지정 검토자가 표를 확인하게 하기",
       "ok": true
      },
      {
       "t": "Have the designated reviewer for regulatory filings check the table after it is submitted, and report any errors then.",
       "ko": "제출한 뒤에 규제 제출물 지정 검토자가 표를 확인하게 하고 오류가 있으면 그때 보고하기"
      },
      {
       "t": "Recompute all of the figures from the warehouse logs with code execution and resolve every mismatch before submitting.",
       "ko": "코드 실행으로 창고 기록에서 모든 수치를 다시 계산하고 제출 전에 불일치를 모두 해소하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "규제 기관 제출물은 일부 수치를 확인해 맞았더라도 사람 검토를 생략할 수 없음. 지정 검토자의 제출 전 확인과 코드 실행으로 한 전체 재계산을 함께 거쳐야 함. 사람 검토와 추가 검증은 함께 쓰임.",
      "wrongs": [
       "<b>A:</b> 겉보기 판단은 검토 기준이 아니고, AI 사용 메모는 오류를 막지 못함.",
       "<b>B:</b> 다시 계산할 범위를 <b>Claude의 확신도</b>로 정함. 확신도는 정확성의 증거가 아니라서 나머지 수치의 오류를 놓칠 수 있음.",
       "<b>D:</b> 검토 시점이 <b>제출한 뒤</b>임. 제출한 자료는 되돌리기 어렵고 사후 보고는 검토를 대신하지 못함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "규제 제출물에서 숫자를 확인하는 방법과 사람이 검토하는 시점을 따로 볼 것."
    },
    {
     "ts": "2.4",
     "lvl": "기초",
     "q": "Carlos, a project manager, asked Claude for a short update on a website launch to post in the team's chat channel. He has already checked every date and number in the draft against the launch plan, and all of them are correct. However, the draft reads like a formal report: about 400 words, long sentences, and several cautious qualifiers. What should he do next?",
     "ko": "프로젝트 매니저 카를로스가 팀 메신저 채널에 올릴 웹사이트 출시 소식을 짧게 써 달라고 Claude에게 요청했음. 초안의 날짜와 숫자는 이미 출시 계획과 모두 대조했고 전부 맞았음. 그런데 초안이 약 400단어에 긴 문장과 조심스러운 단서 표현이 여러 개 있어 공식 보고서처럼 읽힘. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Post the draft as it is, since every fact is accurate and the team can skim the parts that they need.",
       "ko": "사실이 모두 정확하고 팀이 필요한 부분만 훑어볼 수 있으므로 초안을 그대로 올리기"
      },
      {
       "t": "Ask Claude for a shorter, conversational version after rewriting the whole prompt with more background on the launch.",
       "ko": "출시 배경을 더 넣어 프롬프트 전체를 새로 쓴 뒤 더 짧고 편한 말투의 버전을 요청하기"
      },
      {
       "t": "Ask Claude for a shorter, conversational version by switching to a different model and running the same prompt again.",
       "ko": "다른 모델로 바꿔 같은 프롬프트를 다시 실행해 더 짧고 편한 말투의 버전을 얻기"
      },
      {
       "t": "Ask Claude for a shorter, conversational version that keeps the same facts, or trim the draft directly himself.",
       "ko": "같은 사실을 유지한 더 짧고 편한 말투의 버전을 Claude에게 요청하거나 직접 줄이기",
       "ok": true
      }
     ],
     "explain": {
      "good": "사실 확인은 이미 끝났고 남은 문제는 길이와 어조뿐임. 내용이 맞으므로 처음부터 다시 만들 이유가 없음. 길이와 어조 조건만 바꿔 다시 요청하거나 직접 편집하는 것이 가장 효율적임.",
      "wrongs": [
       "<b>A:</b> 메신저 채널에 맞지 않는 서식과 군더더기가 남아 요점이 묻힘.",
       "<b>B:</b> 그 전에 <b>프롬프트 전체를 새로 씀</b>. 빠진 배경 때문에 생긴 문제가 아니라서 들인 노력에 비해 얻는 것이 없음.",
       "<b>C:</b> 방법이 <b>모델 교체</b>임. 길이와 어조는 조건만 바꿔도 해결되는 문제임."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "사실이 이미 맞는 상태에서 남은 문제가 무엇인지 볼 것."
    },
    {
     "ts": "2.4",
     "lvl": "실전",
     "q": "Yuki, a customer success manager, must share an analysis of last week's service outage with an enterprise client. Claude's internal analysis is accurate but includes the names of the engineers involved, an unconfirmed theory about the root cause, and the internal cost of the incident. The client's operations director asked for the report by Friday. What is the MOST appropriate approach?",
     "ko": "고객 성공 매니저 유키가 지난주 서비스 장애 분석을 대기업 고객사와 공유해야 함. Claude가 만든 내부 분석은 정확함. 다만 관련 엔지니어 이름, 확정되지 않은 근본 원인 추정, 사고의 내부 비용이 들어 있음. 고객사 운영 이사는 금요일까지 보고서를 달라고 했음. 가장 적절한 방법은 무엇인가?",
     "opts": [
      {
       "t": "Prepare a client version with confirmed facts, impact, and next steps, and have it reviewed before it is sent.",
       "ko": "확인된 사실, 영향, 후속 조치만 담은 고객용 버전을 만들고 보내기 전에 검토를 받기",
       "ok": true
      },
      {
       "t": "Prepare a client version with all facts, the root-cause theory, and next steps, and have it reviewed before it is sent.",
       "ko": "모든 사실, 근본 원인 추정, 후속 조치를 담은 고객용 버전을 만들고 보내기 전에 검토를 받기"
      },
      {
       "t": "Prepare a client version with confirmed facts, impact, and next steps, and send it straight to the client by Friday.",
       "ko": "확인된 사실, 영향, 후속 조치만 담은 고객용 버전을 만들어 금요일까지 고객사에 바로 보내기"
      },
      {
       "t": "Send the full internal analysis, since sharing every detail shows transparency and builds the client's trust.",
       "ko": "모든 내용을 공유해야 투명성을 보여 주고 신뢰를 얻으므로 내부 분석 전체를 보내기"
      }
     ],
     "explain": {
      "good": "외부 문서는 되돌리기 어렵고 공개 범위를 통제해야 함. 내부 인명, 확정되지 않은 원인, 내부 비용은 공개 범위 밖 정보라서 빼야 함. 확인된 사실, 영향, 후속 조치만 담은 고객용 버전을 만들고 보내기 전에 사람이 검토해야 함.",
      "wrongs": [
       "<b>B:</b> 담는 범위에 <b>확정되지 않은 원인 추정</b>이 들어감. 검토를 받더라도 공개 범위 밖 정보를 넣은 버전임.",
       "<b>C:</b> 다음 단계가 <b>검토 없이 바로 발송</b>임. 외부로 나가 되돌리기 어려운 문서라 보내기 전 검토가 필요함.",
       "<b>D:</b> 내부 인명, 추정 원인, 내부 비용이 그대로 외부에 나감."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "외부로 나가는 문서에서 빼야 할 정보와 보내기 전 단계를 함께 볼 것."
    },
    {
     "ts": "2.4",
     "lvl": "기초",
     "q": "Leah, a school coordinator, is creating a parent handbook with Claude. She expects to revise it over several weeks, reuse some sections in next year's edition, and give the finished version to the principal to read and approve. She wants the handbook kept apart from the back-and-forth of the chat. In which form should she ask Claude to produce the handbook?",
     "ko": "학교 코디네이터 레아가 Claude로 학부모 안내서를 만들고 있음. 몇 주 동안 고쳐 쓰고, 일부 섹션은 내년 판에 다시 쓰고, 완성본은 교장에게 보내 읽고 승인받을 계획임. 안내서를 대화의 주고받는 내용과 분리해 두고 싶음. 어떤 형식으로 요청해야 하는가?",
     "opts": [
      {
       "t": "As inline answers in the chat, so each section can be revised over several weeks and copied into a document later.",
       "ko": "대화 속 답변으로 요청해 섹션마다 몇 주간 고친 뒤 나중에 문서로 옮기기"
      },
      {
       "t": "As code execution output, so the handbook comes from a process that can be rerun and checked over several weeks.",
       "ko": "코드 실행 결과로 요청해 몇 주간 다시 실행하고 확인할 수 있는 과정에서 안내서를 만들기"
      },
      {
       "t": "As an Artifact, so the handbook opens apart from the chat and can be revised over several weeks and reused next year.",
       "ko": "아티팩트로 요청해 안내서가 대화와 따로 열리고 몇 주간 고쳐 쓰고 내년에 다시 쓸 수 있게 하기",
       "ok": true
      },
      {
       "t": "As a structured data table, so each paragraph sits in its own row and can be revised over several weeks in a sheet.",
       "ko": "구조화 데이터 표로 요청해 문단마다 한 행에 두고 몇 주간 시트에서 고치기"
      }
     ],
     "explain": {
      "good": "여러 번 다듬고 다시 쓰고 공유할 결과물은 아티팩트가 맞음. 아티팩트는 대화 옆에 따로 열려 편집과 재사용이 쉬움.",
      "wrongs": [
       "<b>A:</b> 대화 속 답변은 대화 안에서 읽고 끝낼 답에 맞음. 몇 주간 고칠 문서가 대화에 흩어짐.",
       "<b>B:</b> 코드 실행은 정확해야 하는 숫자 계산에 쓰는 형식임. 안내서 글에는 이득이 없음.",
       "<b>D:</b> 구조화 데이터는 다음 도구가 받아 쓸 데이터에 맞음. 읽고 승인받을 안내서에는 맞지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "이 안내서가 앞으로 어떻게 쓰이는지 볼 것."
    },
    {
     "ts": "2.4",
     "lvl": "실전",
     "q": "Marta, a product manager, has three tasks this afternoon: answer a teammate's quick question about what a metric means before a 3 p.m. call, create a launch checklist that she will keep revising over the next month, and calculate monthly churn rates from a customer data export for next week's board update. Which combination of output formats is MOST appropriate for these three tasks?",
     "ko": "제품 매니저 마르타에게 오늘 오후 할 일이 세 가지 있음. 오후 3시 통화 전에 팀원이 물은 지표 뜻을 빠르게 답해 주고, 다음 한 달 동안 계속 고칠 출시 체크리스트를 만들고, 고객 데이터 파일로 다음 주 이사회 보고에 쓸 월별 이탈률을 계산해야 함. 세 작업에 가장 적절한 출력 형식 조합은 무엇인가?",
     "opts": [
      {
       "t": "An inline answer for the question, an inline answer for the checklist, and code execution for the churn rates.",
       "ko": "질문은 대화 속 답변, 체크리스트도 대화 속 답변, 이탈률은 코드 실행"
      },
      {
       "t": "Code execution for all three tasks, so that every output comes from a process that can be rerun and checked.",
       "ko": "모든 결과를 다시 실행하고 확인할 수 있도록 세 작업 모두 코드 실행"
      },
      {
       "t": "An inline answer for the question, an Artifact for the checklist, and an inline answer for the churn rates.",
       "ko": "질문은 대화 속 답변, 체크리스트는 아티팩트, 이탈률도 대화 속 답변"
      },
      {
       "t": "An inline answer for the question, an Artifact for the checklist, and code execution for the churn rates.",
       "ko": "질문은 대화 속 답변, 체크리스트는 아티팩트, 이탈률은 코드 실행",
       "ok": true
      }
     ],
     "explain": {
      "good": "형식은 결과물을 다음에 어디에 쓰는지와 숫자를 얼마나 믿어야 하는지로 고름. 통화 전 짧은 질문은 대화 안에서 답하고 끝남. 한 달간 고칠 체크리스트에는 따로 열리는 아티팩트가 맞음. 이사회에 보고할 이탈률은 코드 실행으로 계산해 추적할 수 있어야 함.",
      "wrongs": [
       "<b>A:</b> 체크리스트를 <b>대화 속 답변</b>으로 받음. 한 달 동안 고칠 문서가 대화에 흩어짐.",
       "<b>B:</b> 짧은 질문과 체크리스트에는 코드 실행의 이득이 없음. 형식은 작업마다 용도에 맞춰야 함.",
       "<b>C:</b> 이탈률을 <b>대화 속 답변</b>으로 받음. 이사회에 쓸 숫자를 글로 받으면 계산한 값이 아닐 수 있음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "세 결과물이 각각 다음에 어디에 쓰이는지 볼 것."
    }
   ]
  }
 ]
};
