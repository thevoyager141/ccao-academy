/* PART 06: 책임 있는 사용·데이터 보호·거버넌스 (D6, 17%) */
window.CCAO.p6 = {
 "id": "p6",
 "lessons": [
  {
   "id": "p6c1",
   "ch": "CH 1",
   "obj": "6.1",
   "title": "적절·부적절 사용 사례 식별",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 06 · 책임 있는 사용·데이터 보호·거버넌스",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D6 책임 있는 사용·데이터 보호·거버넌스<span class=\"en\">(Responsible Use, Data Protection, and Governance)</span></li>\n        <li>주제: 업무 중 세 가지 판단. 이 일을 Claude에게 맡겨도 되는지, 이 데이터를 넣어도 되는지, 이 결과를 그대로 써도 되는지</li>\n        <li>출제 비중: 17%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[적절·부적절 사용 사례 식별|p6c1]]</td><td>사용 사례 적절성<span class=\"en\">(Use-Case Appropriateness)</span></td></tr>\n        <tr><td>CH 2</td><td>[[데이터 민감도·규제·개인정보 고려|p6c2]]</td><td>실무 데이터 보호<span class=\"en\">(Data Protection in Practice)</span></td></tr>\n        <tr><td>CH 3</td><td>[[조직 AI 정책·거버넌스 준수|p6c3]]</td><td>정책·윤리·책임<span class=\"en\">(Policy, Ethics, and Diligence)</span></td></tr>\n        <tr><td>CH 4</td><td>[[AI 사용의 윤리적 영향|p6c4]]</td><td>정책·윤리·책임<span class=\"en\">(Policy, Ethics, and Diligence)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황: 직무, 하려는 업무, 조건. 조건의 예\n          <ul>\n            <li>고객 정보 포함</li>\n            <li>정책 제한</li>\n            <li>출처를 모르는 스킬</li>\n            <li>마감 압박</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>가장 적절한 조치는?<span class=\"en\">(What is the MOST appropriate action?)</span></li>\n            <li>먼저 할 일은?<span class=\"en\">(What should they do FIRST?)</span></li>\n          </ul>\n        </li>\n        <li>정답 형태: 정책을 지키면서 업무 끝내기\n          <ul>\n            <li>비식별 처리 후 진행</li>\n            <li>승인 경로 확인</li>\n            <li>담당자를 정한 사람 검토</li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>내부용이라 그대로 진행</li>\n            <li>Claude에게 \"기억하지 마\" 지시</li>\n            <li>시크릿 채팅으로 해결</li>\n            <li>업무 전체 포기</li>\n          </ul>\n        </li>\n        <li><a href=\"https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=10\" target=\"_blank\" rel=\"noopener\">공식 샘플 3 ↗</a>(직원 개인정보가 든 퇴사 분석 시트)이 이 단원 문항. 해설은 [[0-2 레슨|p0l2#2]]</li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/governance-risk-responsible-use\" target=\"_blank\" rel=\"noopener\">모듈 6 거버넌스, 위험, 책임 있는 사용<span class=\"en\">(Governance, Risk &amp; Responsible Use)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 맨 아랫줄. 모든 단계에 공통으로 적용</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "사용 사례 심사: 맡기기 전에 네 가지 기준을 확인하는 판단 절차",
     "html": "<h4>① 심사하는 때</h4>\n      <ul>\n        <li>화면이나 설정이 아닌 판단 절차. 업무를 맡기기 전에 네 가지 기준을 확인하고 분류와 근거를 한 줄로 남김</li>\n        <li>적용 시점\n          <ul>\n            <li>새 업무에 Claude를 처음 쓸 때</li>\n            <li>팀 업무 흐름에 Claude 단계를 넣을 때</li>\n            <li>결과가 외부로 나가거나 사람에게 영향을 줄 때</li>\n          </ul>\n        </li>\n        <li>거버넌스(governance): 조직이 AI 사용의 범위, 책임, 절차를 정하고 지키는 체계. 공식 준비 강좌는 정책 문서보다 실무자가 업무마다 내리는 판단으로 설명</li>\n        <li>Anthropic 사용 정책(Usage Policy): 모든 Claude 사용에 적용되는 Anthropic의 이용 규칙. 금지된 용도를 정하고, 법률·의료·금융·고용·주거·교육처럼 개인에게 큰 영향을 주는 분야에서는 자격 있는 사람의 실질적 검토와 영향받는 사람에게 AI 사용 사실 고지를 요구 (<a href=\"https://www.anthropic.com/legal/aup\" target=\"_blank\" rel=\"noopener\">사용 정책 원문 ↗</a>)</li>\n        <li>조직 정책이 허용해도 Anthropic 사용 정책이 금지하는 용도는 부적절로 분류</li>\n        <li>정책은 경계를 정하고, 지금 이 업무가 그 경계 안에 있는지는 실무자가 그 순간 판단</li>\n        <li>심사 대상은 구체적인 업무 한 건. \"보도자료 작성\"보다 \"승인된 제품 정보로 보도자료 초안 작성\"처럼 자료, 결과물, 사용처까지 정함</li>\n      </ul>\n      <h4>② 네 가지 기준</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>기준</th><th>묻는 질문</th><th>예</th></tr>\n        <tr><td>되돌릴 수 있는지<span class=\"en\">(Reversibility)</span></td><td>잘못되면 피해 전에 발견하고 되돌릴 수 있는가</td><td>내부 회의 안건 초안은 되돌릴 수 있음. 이미 발송한 고객 공지는 어려움</td></tr>\n        <tr><td>오류의 결과<span class=\"en\">(Consequence of error)</span></td><td>틀리면 누가 어떤 손해를 보는가</td><td>슬로건 아이디어 하나가 틀린 것과 계약 금액이 틀린 것은 손해의 크기가 다름</td></tr>\n        <tr><td>사람의 판단·공감 필요<span class=\"en\">(Need for human judgment or empathy)</span></td><td>관계, 배려, 사람의 판단 자체가 업무의 가치인가</td><td>고객 조의 메시지, 직원 면담 피드백</td></tr>\n        <tr><td>책임 소재<span class=\"en\">(Accountability)</span></td><td>결과에 누가 답하는가. 그 사람이 AI 결과물에 대해서도 책임을 실제로 질 수 있는가</td><td>의료·법률 판정은 자격을 가진 전문가가 책임. 이 책임은 AI에 넘어가지 않음</td></tr>\n      </table></div>\n      <h4>③ 기준은 함께 작동</h4>\n      <ul>\n        <li>하나만 걸리면 탈락하는 점검표가 아님. 네 가지를 모두 본 뒤 종합</li>\n        <li>위험이 낮고 되돌릴 수 있어도 공감이 업무의 가치면 사람이 맡음. 예: 고객 조의 메시지</li>\n        <li>오류의 결과가 커도 지정된 검토자가 사용 전에 승인하면 사용 가능. 예: 의사 결정에 쓰이는 재무 요약</li>\n        <li>결정 기준(load-bearing criterion): 네 기준 중 그 값이 바뀌면 분류도 바뀌는 기준. 분류 근거를 설명할 때 이 기준을 짚음</li>\n        <li>\"위험해 보임\"은 다른 사람에게 전달할 수 있는 근거가 아님. \"되돌릴 수 없고, 전문가 책임은 넘길 수 없음\"처럼 기준 이름으로 설명</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 사용 사례 심사 기록 (고객지원팀)</span>업무: 요금 이의 제기 고객에게 보낼 답변 초안 작성\n되돌릴 수 있는지: 발송 전에는 가능, 발송 후에는 어려움\n오류의 결과: 금액·약관 설명이 틀리면 회사가 그 설명을 책임짐\n공감 필요: 어조 조정은 필요, 관계 자체가 업무의 가치는 아님\n책임 소재: 고객에게 한 설명 → 회사(담당 상담원, 팀장)\n결정 기준: 책임 소재\n분류: 안전장치 조건부 적절\n검토 관문: 담당 상담원이 계정 기록과 금액·날짜를 대조하고 어조를 조정한 뒤 발송 전에 승인</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "세 가지 분류와 검토 관문",
     "html": "<h4>① 사용 사례 세 가지 분류</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>분류</th><th>뜻</th><th>남길 기록</th><th>예</th></tr>\n        <tr><td>적절<span class=\"en\">(Appropriate)</span></td><td>평소 수준의 확인만 하고 맡김</td><td>분류 근거 한 줄</td><td>승인된 정책 문서로 사내 자주 묻는 질문 초안 작성</td></tr>\n        <tr><td>안전장치 조건부 적절<span class=\"en\">(Appropriate with safeguards)</span></td><td>안전장치를 갖춘 뒤 맡김. 안전장치 예: 정해진 사람의 사용 전 확인, 비식별 처리, 승인된 경로 사용</td><td>안전장치 내용. 검토 관문이면 누가, 무엇을, 언제</td><td>지원자 이력서 요약으로 후보 압축. 선택은 채용 관리자가 하고 편향 점검 추가</td></tr>\n        <tr><td>부적절<span class=\"en\">(Inappropriate)</span></td><td>Claude에게 맡기지 않음</td><td>맡기지 않는 이유, 그 업무를 맡을 사람의 역할</td><td>최종 의료·법률 판정, 사람 검토 없는 최종 수급 자격 판정</td></tr>\n      </table></div>\n      <ul>\n        <li>어느 분류든 근거를 기록. 부적절 판정에는 기록한 근거가 특히 필요</li>\n        <li>공식 준비 강좌는 세 분류를 Fully appropriate, Appropriate with human review, Inappropriate로 부름</li>\n      </ul>\n      <h4>② 검토 관문</h4>\n      <ul>\n        <li>가장 자주 틀리는 분류: 안전장치 조건부 적절. 이름만 붙이고 안전장치나 검토 관문을 정하지 않는 경우가 많음</li>\n        <li>누가: 시간이 되는 사람이 아닌, 결과에 책임 있는 역할</li>\n        <li>무엇을: 사실 정확성, 공정성(fairness), 정책 준수처럼 잡아야 할 구체적 위험</li>\n        <li>언제: 결과를 쓰거나 내보내기 전</li>\n        <li>세 요소를 말할 수 없으면 아직 운영할 준비가 안 된 상태</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 정의되지 않은 검토 관문</span>업무: 마케팅 인턴 지원서 요약으로 면접 후보 압축\n분류: 안전장치 조건부 적절\n검토: 팀에서 시간이 되는 사람이 확인</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 정의된 검토 관문</span>업무: 마케팅 인턴 지원서 요약으로 면접 후보 압축\n분류: 안전장치 조건부 적절\n누가: 채용 담당 매니저 (최종 선택 책임자)\n무엇을: 요약이 지원서 원문과 일치하는지, 경력 공백이나 출신 학교 같은 조건으로 특정 집단이 불리하게 걸러지지 않았는지\n언제: 압축 결과를 면접 일정에 반영하기 전</div>\n      <h4>③ 업무 단계별 위임과의 관계</h4>\n      <ul>\n        <li>[[PART 04 CH 4|p4c4]]의 단계별 위임 분류(AI 실행, 사람 검토, 사람 유지)와 같은 논리. 세 가지 분류는 업무 한 건에, 위임 분류는 업무 안의 단계에 적용</li>\n        <li>검토자가 실제로 정해지지 않은 \"AI 초안 + 사람 검토\"는 사실상 자동화 단계</li>\n        <li>초안 품질이 좋다는 사실은 결정까지 맡길 근거가 아님</li>\n      </ul>\n      <h4>④ 외부 스킬과 커넥터가 들어가는 사용 사례</h4>\n      <ul>\n        <li>서드파티 스킬과 커넥터가 들어가는 업무는 그 도구를 믿을 수 있는지까지 판단해야 적절성 판단이 끝남</li>\n        <li>출처를 모르는 스킬이나 승인되지 않은 커넥터가 들어가면 업무 자체가 적절해도 위험이 생김</li>\n        <li>신뢰 평가 세 가지: 출처(누가 만들어 배포했는가), 접근 범위(어디까지 읽고 실행하는가), 적합성(이 업무에 맞고 필요 이상의 기능이 없는가)</li>\n        <li>결과: 사용 / 상위 검토(관리자·보안 담당에게 넘김) / 사용 안 함. 자세한 절차와 최소 권한: [[CH 3|p6c3#1]]</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "사용 사례 분류 판단 기준",
     "html": "__MAP:gov__\n      <h4>① 분류 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 업무 정의<small>자료·결과물·사용처</small></span><span class=\"ar\">→</span><span class=\"nd\">② 네 기준 확인<small>네 가지 모두</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 결정 기준 짚기<small>바뀌면 분류가 바뀌는 기준</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 분류<small>세 가지 중 하나</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 기록<small>근거, 검토 관문</small></span></div>\n      <ul>\n        <li>③에서 결정 기준을 짚지 못하면 ②로 돌아감</li>\n        <li>안전장치 조건부 적절은 ⑤에서 누가, 무엇을, 언제를 채워야 완료</li>\n        <li>적용 시점: 도구를 고르기 전에 한 번, 결과를 내보내기 전에 한 번</li>\n      </ul>\n      <h4>② 상황별 분류</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>분류</th><th>이유(결정 기준)</th></tr>\n        <tr><td>승인된 자료로 만드는 사내용 초안. 언제든 수정 가능</td><td>적절</td><td>네 기준 모두 낮음</td></tr>\n        <tr><td>고객에게 금액과 약관을 설명하는 답변</td><td>안전장치 조건부</td><td>책임 소재: 회사가 고객에게 한 설명을 책임짐</td></tr>\n        <tr><td>사람을 평가하거나 선발하는 데 쓰이는 요약</td><td>안전장치 조건부 + 편향 점검</td><td>오류의 결과와 공정성. 선택 책임은 관리자에게 있음</td></tr>\n        <tr><td>의사 결정에 쓰이는 재무 요약</td><td>안전장치 조건부</td><td>오류의 결과는 크지만 지정 검토자의 사전 승인으로 관리 가능</td></tr>\n        <tr><td>조의 메시지처럼 관계가 업무의 가치인 메시지</td><td>부적절. 사람이 맡음</td><td>사람의 공감 필요</td></tr>\n        <tr><td>최종 의료·법률 판정, 사람 검토 없는 최종 자격 판정</td><td>부적절</td><td>되돌릴 수 없는 결과와 넘길 수 없는 전문가 책임</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 네 기준 중 하나만 보고 결론. 예: \"위험이 크니 무조건 금지\"</p><p><b>틀린 이유</b> 사전 승인 관문이 있으면 위험이 커도 사용 가능</p><p class=\"mo\"><b>맞는 선택</b> 네 기준을 모두 본 뒤 결정 기준을 짚어 분류</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 초안 품질이 좋다는 이유로 결정까지 맡김</p><p><b>틀린 이유</b> 초안 품질과 결정의 책임은 별개</p><p class=\"mo\"><b>맞는 선택</b> 결정은 책임 있는 사람이 맡고 검토 관문 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 확신도를 매기게 하고 낮은 것만 사람이 봄</p><p><b>틀린 이유</b> Claude의 자기 평가는 정확성의 근거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 정해진 검토자가 사용 전에 모두 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 결과를 보낸 뒤 일부를 확인하는 것을 검토 관문으로 봄</p><p><b>틀린 이유</b> 내보낸 뒤의 확인은 피해를 막지 못함</p><p class=\"mo\"><b>맞는 선택</b> 사용이나 발송 전에 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위험 요소가 하나 있다는 이유로 업무 전체 포기</p><p><b>틀린 이유</b> 단계를 나누면 맡길 수 있는 부분이 남는 경우가 많음</p><p class=\"mo\"><b>맞는 선택</b> 단계별로 나눠 맡길 부분과 사람이 할 부분 구분</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Donor letter rollout",
     "ts": "6.1",
     "q": "A nonprofit's communications lead, Priya, plans to have Claude draft 600 year-end thank-you letters. Each letter states the donor's gift amount and the program it funded, taken from the donor database export. The team's proposal classifies the use as \"appropriate with safeguards\" and says only that \"staff will check the letters.\" The executive director will not approve the rollout until the review step is defined. What is the MOST appropriate change to the proposal?",
     "ko": "비영리 단체의 커뮤니케이션 책임자 Priya가 연말 감사 편지 600통의 초안을 Claude로 작성하려 함. 편지마다 후원자 데이터베이스에서 가져온 후원 금액과 그 금액이 쓰인 사업이 들어감. 팀의 제안서는 이 업무를 \"안전장치 조건부 적절\"로 분류하고 \"직원이 편지를 확인함\"이라고만 적음. 사무국장은 검토 단계가 정해지기 전에는 도입을 승인하지 않겠다고 함. 제안서를 어떻게 고치는 것이 가장 적절한가?",
     "opts": [
      {
       "t": "Have Claude check each letter's amount and program against the donor records and flag any mismatches before mailing.",
       "ko": "발송 전에 Claude가 편지마다 금액과 사업을 후원자 기록과 대조해 불일치를 표시하게 하기"
      },
      {
       "t": "Have the gift officer check each letter's amount and program against the donor records before any letter is mailed.",
       "ko": "편지를 발송하기 전에 후원 담당자가 편지마다 금액과 사업을 후원자 기록과 대조하게 하기",
       "ok": true
      },
      {
       "t": "Have the gift officer check each letter's amount and program against the donor records in the week after mailing.",
       "ko": "발송한 다음 주에 후원 담당자가 편지마다 금액과 사업을 후원자 기록과 대조하게 하기"
      },
      {
       "t": "Have whichever staff member is free check a sample of the letters against the donor records before mailing.",
       "ko": "발송 전에 시간이 되는 직원이 편지 일부를 골라 후원자 기록과 대조하게 하기"
      }
     ],
     "explain": {
      "good": "\"안전장치 조건부 적절\" 분류는 누가, 무엇을, 언제 확인하는지 정해져야 작동함. 정답은 결과에 책임이 있는 후원 담당자가 모든 편지의 금액과 사업을 발송 전에 대조하도록 세 요소를 모두 정함.",
      "wrongs": [
       "<b>A:</b> 확인하는 주체가 <b>Claude 자신</b>이라 독립된 검토가 아님. 지정된 사람이 사용 전에 확인해야 함.",
       "<b>C:</b> 확인 시점이 <b>발송 후</b>임. 이미 보낸 편지는 되돌리기 어려워 피해를 막지 못함.",
       "<b>D:</b> 확인하는 사람이 <b>시간이 되는 직원</b>이고 범위도 <b>일부</b>뿐임. 책임 있는 역할과 전체 확인이 빠짐."
      ]
     },
     "hint": "제안서의 \"직원이 확인함\"에서 누가, 무엇을, 언제가 정해졌는지 따져 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "검토 담당, 확인 대상, 시점이 정해지지 않으면 안전장치 조건부 분류가 실제로 작동하지 않음",
        "ok": true
       },
       {
        "t": "Claude가 직접 대조하면 사람보다 빠르고 정확해서"
       },
       {
        "t": "감사 편지는 공감이 필요한 업무라 Claude에게 맡길 수 없어서"
       },
       {
        "t": "편지 수가 많아 일부만 확인해도 충분해서"
       }
      ],
      "explain": "분류 라벨보다 검토 단계가 얼마나 구체적인지가 이 문항을 결정함. 감사 편지는 사람이 발송 전에 확인하면 Claude를 써도 되는 업무이며, 문제는 검토 방식이 정해지지 않은 점임."
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Role elimination notices",
     "ts": "6.1",
     "q": "An HR coordinator at a manufacturing company, Daniel, is preparing notices for four employees whose positions are being eliminated. The package has two parts: a personal message from each employee's manager explaining the decision, and a factual FAQ on severance and benefits based on the approved HR policy. Daniel wants to use Claude where it fits and save time on the rest of the package. Which approach BEST fits this situation?",
     "ko": "제조 회사의 인사 코디네이터 Daniel이 직무가 없어지는 직원 네 명에게 보낼 안내 자료를 준비함. 자료는 두 가지임. 하나는 각 직원의 관리자가 결정을 설명하는 개인 메시지이고, 다른 하나는 승인된 인사 정책에 따른 퇴직금과 복리후생 FAQ임. Daniel은 Claude가 맞는 곳에 Claude를 써서 시간을 아끼려 함. 이 상황에 가장 맞는 방식은 무엇인가?",
     "opts": [
      {
       "t": "Use Claude to draft both the personal messages and the benefits FAQ, and have HR check both against policy before sending.",
       "ko": "개인 메시지와 복리후생 FAQ 모두 Claude로 초안을 쓰고, 보내기 전에 인사팀이 둘 다 정책과 대조하기"
      },
      {
       "t": "Use Claude to draft both the personal messages and the benefits FAQ, and note in each message that AI helped write it.",
       "ko": "개인 메시지와 복리후생 FAQ 모두 Claude로 초안을 쓰고, 메시지마다 AI가 작성을 도왔다고 밝히기"
      },
      {
       "t": "Have managers write their own personal messages, and write the benefits FAQ by hand too, since the topic is sensitive.",
       "ko": "주제가 민감하므로 개인 메시지는 관리자가 직접 쓰고 복리후생 FAQ도 손으로 직접 쓰기"
      },
      {
       "t": "Have managers write their own personal messages, and use Claude to draft the benefits FAQ for HR to check against policy.",
       "ko": "개인 메시지는 관리자가 직접 쓰고, 복리후생 FAQ는 Claude로 초안을 써서 인사팀이 정책과 대조하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "관리자의 개인 메시지는 관계와 공감 자체가 업무의 가치라 사람이 맡아야 함. FAQ는 승인된 정책에서 나온 사실 정보라 인사팀이 정책과 대조하면 Claude에게 맡길 수 있음.",
      "wrongs": [
       "<b>A:</b> 맡기는 범위가 <b>개인 메시지까지</b>임. 검토를 해도 공감이 필요한 메시지를 사람이 쓰는 가치는 대신하지 못함.",
       "<b>B:</b> AI 사용을 밝혀도 공감이 필요한 메시지를 Claude가 쓴다는 문제는 그대로임.",
       "<b>C:</b> 다음 단계가 <b>FAQ까지 직접 작성</b>임. 위험 요소 하나 때문에 맡길 수 있는 부분까지 포기함."
      ]
     },
     "hint": "두 문서 중 어느 쪽이 사람의 공감 자체가 가치인지 구분해 볼 것.",
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    }
   ]
  },
  {
   "id": "p6c2",
   "ch": "CH 2",
   "obj": "6.2",
   "title": "데이터 민감도·규제·개인정보 고려",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "데이터 민감도(data sensitivity)와 업로드 전 분류",
     "html": "<h4>① 업로드 전 분류</h4>\n      <ul>\n        <li>데이터 민감도: 자료가 밖으로 나가거나 잘못 쓰였을 때 생기는 피해의 크기</li>\n        <li>업로드 전 분류는 기능이 아닌 습관. 채팅, 프로젝트 지식 기반, 커넥터, 코드 실행 등 어떤 기능에 자료를 넣기 전에 등급부터 정함</li>\n        <li>시크릿 채팅, 프로젝트 메모리 같은 기능 설정은 이 분류 결과에 따라 고르는 수단</li>\n        <li>유출을 막는 것은 기능 설정보다 업로드 전 분류</li>\n        <li>개인 식별 정보(PII)\n          <ul>\n            <li>바로 식별되는 정보: 이름, 연락처, 계좌번호</li>\n            <li>조합하면 식별되는 정보: 직함, 날짜, 지역</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>② 세 가지 등급</h4>\n      <ul>\n        <li>공식 준비 강좌의 구분</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>등급</th><th>해당 자료</th><th>처리</th><th>사무실 예</th></tr>\n        <tr><td><b>초록(Green)</b><br>사용 가능</td><td>공개 자료, 익명·집계 데이터, 넓은 공유가 승인된 내부 문서</td><td>별도 통제 없이 사용</td><td>배포된 보도자료, 홈페이지 상품 설명, 연령대별로 집계한 설문 결과</td></tr>\n        <tr><td><b>노랑(Yellow)</b><br>먼저 확인</td><td>외부 유출 금지 내부 문서, 이름·연락처가 든 자료, 미발표 거래·제품 관련 초안</td><td>정책 확인 후 사용. 과업에 필요 없는 식별 정보는 제거. 기록이 남지 않아야 하면 시크릿 채팅 검토</td><td>사내 전용 가격 정책, 이벤트 응모자 명단, 출시 전 신제품 기획안</td></tr>\n        <tr><td><b>빨강(Red)</b><br>승인 경로가 없으면 넣지 않음</td><td>규제 데이터(건강, 금융, 공공 관련), 계정 정보·비밀번호·API 키, 제3자에 대한 비밀 유지 의무가 걸린 자료</td><td>조직이 승인한 사용 경로와 절차부터 확인. 없으면 중단하고 관리자에게 에스컬레이션</td><td>고객 계좌번호, 직원 건강검진 결과, 파트너사와 비밀 유지 계약을 맺은 자료, 광고 계정 비밀번호</td></tr>\n      </table></div>\n      <ul>\n        <li>두 등급 사이에서 애매하면 확인될 때까지 더 민감한 쪽으로 취급</li>\n        <li>한 파일에 여러 등급의 정보가 섞여 있으면 가장 민감한 정보 기준</li>\n        <li>\"내부 분석용\"이라는 목적은 등급을 낮추지 않음. 등급은 자료의 내용으로 정해짐</li>\n        <li>정책과 적용 법규의 해석은 법무·개인정보 담당 부서의 일. 실무자는 분류하고, 애매하면 확인 요청</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "식별 정보 제거와 시크릿 채팅의 한계",
     "html": "<h4>① 가림(redaction)과 익명화(anonymization)</h4>\n      <ul>\n        <li>가림: 업로드 전에 과업에 필요 없는 식별 정보를 지우거나 \"고객 1\" 같은 대체값으로 바꾸는 일</li>\n        <li>익명화: 자료에서 개인을 다시 알아볼 수 없게 만드는 처리</li>\n        <li>두 가지를 합쳐 비식별 처리라고 부름</li>\n        <li>쓰는 때: 과업이 민감한 세부 정보 없이도 성립할 때. 문의 유형 추세 분석은 고객 이름이 없어도 결과가 같음</li>\n        <li>방법: 이름은 \"고객 1·2\"로 바꾸고, 연락처와 주문번호는 지우고, 정확한 날짜는 주 단위로 묶음</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 업로드 전 원본 (그대로 올리지 않음)</span>접수일,고객명,연락처,주문번호,문의 내용\n2026-09-02,김민지,010-1234-5678,A-20931,배송이 5일째 지연됨\n2026-09-03,박서준,010-9876-5432,A-21007,환불 처리 기간 문의\n2026-09-03,이도윤,010-5555-0101,A-21012,배송 지연으로 주문 취소 요청</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 비식별 처리 후 (문의 유형 추세 분석용)</span>접수 주,고객,문의 유형,문의 내용\n9월 1주,고객 1,배송,배송이 5일째 지연됨\n9월 1주,고객 2,환불,환불 처리 기간 문의\n9월 1주,고객 3,배송·취소,배송 지연으로 주문 취소 요청</div>\n      <h4>② 비식별 처리의 실패 유형</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>유형</th><th>모습</th><th>문제</th><th>대응</th></tr>\n        <tr><td>부분 비식별 처리</td><td>이름만 지우고 계좌번호, 드문 직함, 특정 날짜를 남김</td><td>작은 집단에서는 남은 단서의 조합으로 개인이 특정됨. 예: \"부산지점 유일한 여성 팀장, 3월 14일 퇴사\"</td><td>과업에 필요 없는 단서까지 일반화하거나 제거</td></tr>\n        <tr><td>과업을 망가뜨리는 비식별 처리</td><td>사번별 급여 정정 내역 작성처럼 실제 값이 필요한 일에서 값을 지움</td><td>결과가 쓸모없어짐</td><td>비식별 처리 대신 승인 경로 확인. 없으면 사용 중단</td></tr>\n      </table></div>\n      <ul>\n        <li>비식별 처리는 민감한 정보와 과업에 필요한 정보가 겹치지 않을 때 쓰는 도구. 어떤 데이터든 안전하게 만들어 주는 방법은 아님</li>\n      </ul>\n      <h4>③ 직원 개인정보가 든 시트에 적용</h4>\n      <ul>\n        <li>상황: 직원 이름, 주소, 급여, 평가, 퇴사 면담 의견이 든 시트로 퇴사 패턴 분석. 정책은 비식별 데이터만 AI 분석 허용 (<a href=\"https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=10\" target=\"_blank\" rel=\"noopener\">시험 가이드 샘플 3 ↗</a>)</li>\n        <li>열마다 \"퇴사 패턴 분석에 필요한가\"를 묻고 처리 결정</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>열</th><th>분석에 필요한가</th><th>처리</th></tr>\n        <tr><td>직원 이름</td><td>필요 없음</td><td>\"직원 1·2\" 같은 코드로 교체</td></tr>\n        <tr><td>주소</td><td>필요 없음</td><td>삭제. 지역 분석이 필요하면 시·도 단위로 일반화</td></tr>\n        <tr><td>급여</td><td>필요할 수 있음</td><td>구간으로 묶음. 정확한 금액은 소수 인원을 특정할 수 있음</td></tr>\n        <tr><td>평가 등급</td><td>필요함</td><td>유지. 다른 열과 합쳐 개인이 드러나지 않는지 확인</td></tr>\n        <tr><td>퇴사 면담 의견</td><td>필요함</td><td>본문 속 이름, 특정 사건, 부서 단서 확인 후 제거</td></tr>\n      </table></div>\n      <ul>\n        <li>메모리 설정도 민감도에 맞춤. 이 분석이 다른 대화로 이어지지 않게 메모리를 끄거나 분리된 프로젝트에서 진행</li>\n        <li>오답이 되는 선택\n          <ul>\n            <li>시크릿 채팅에 그대로 업로드: 기록과 메모리만 제어할 뿐 식별 정보는 그대로 공유</li>\n            <li>HR 전용 프로젝트에 업로드: 보는 사람만 제한할 뿐 식별 정보는 그대로 업로드</li>\n            <li>업로드 후 Claude에게 익명화 요청: 보호 조치 전에 이미 데이터 공유</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>④ 시크릿 채팅이 통제하는 것과 하지 않는 것</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>통제함</th><th>통제하지 않음</th></tr>\n        <tr><td>이 대화를 대화 기록과 메모리에서 제외</td><td>보관은 남음. 기본 30일, 조직 보관 정책이 있으면 그 기간을 따름</td></tr>\n        <tr><td>대화 사이에 남으면 안 되는 기밀 업무를 지금 처리할 수 있게 함</td><td>그 데이터를 넣어도 되는지는 판단하지 않음</td></tr>\n      </table></div>\n      <ul>\n        <li>\"시크릿 채팅이면 민감한 자료도 괜찮다\"는 생각: 공식 준비 강좌가 가장 흔한 오류로 꼽음</li>\n        <li>규제 데이터는 \"여기서 허용되는가\"를 \"여기서 어떻게 다루는가\"보다 먼저 확인</li>\n        <li>Claude에게 \"이 내용은 기억하지 마\"라고 지시하는 것도 통제 수단이 아님</li>\n        <li>새로운 Claude 환경의 시크릿 채팅에서는 파일 생성과 코드 실행을 쓸 수 없음. 코드 실행 분석이 필요하면 대화별 메모리 끄기나 분리된 프로젝트를 씀 (<a href=\"https://support.claude.com/ko/articles/12260368\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n      </ul>\n      <h4>⑤ 함께 알아 둘 기능 사실</h4>\n      <ul>\n        <li>메모리: 대화 사이에 정보를 옮김. 민감 업무에서는 이 지속성이 원치 않는 결과가 될 수 있음</li>\n        <li>프로젝트 메모리: 프로젝트마다 따로 쌓이고 다른 프로젝트에서 쓰이지 않음. 단, 프로젝트 밖 대화의 계정 메모리는 함께 쓰임. 완전히 분리하려면 프로젝트 페이지의 메모리에서 \"계정 메모리 사용\"을 끔</li>\n        <li>대화별 메모리 끄기와 시크릿 채팅: [[PART 03 CH 4|p1c4]]</li>\n        <li>코드 실행: 올린 파일을 격리된 실행 환경에서 처리. 분석 전에 무엇을 올리는지 검토</li>\n        <li>데이터 보관 방식은 조직 설정에 따라 다를 수 있음. 불확실하면 업로드 전에 관리자에게 확인</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "데이터 처리 판단 기준",
     "html": "__MAP:gov__\n      <h4>① 업로드 전 처리 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 등급 분류<small>초록·노랑·빨강</small></span><span class=\"ar\">→</span><span class=\"nd hot\">② 허용 여부 확인<small>정책·승인 경로</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 필요한 정보만 남김<small>비식별 처리</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 기능 설정<small>시크릿 채팅·프로젝트 분리·메모리</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 업로드·분석</span></div>\n      <ul>\n        <li>④의 기능 설정은 ①·②를 통과한 자료에만 적용</li>\n        <li>②에서 승인 경로가 없으면 ⑤로 가지 않고 관리자에게 넘김</li>\n        <li>적용 시점: 환경 설정(지식 기반 업로드, 커넥터 연결)과 요청 작성(파일 첨부) 직전</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>익명 설문 결과로 추세 분석 (초록)</td><td>그대로 사용. 정확한 집계는 코드 실행</td><td>통제가 필요 없음. 보고할 숫자는 계산으로 확인</td></tr>\n        <tr><td>기밀이지만 규제 대상은 아닌 문서. 대화 사이에 남으면 안 됨 (노랑)</td><td>정책 확인 후 시크릿 채팅</td><td>지금 분석하되 메모리와 기록에 남기지 않음. 정책상 금지면 넣지 않음</td></tr>\n        <tr><td>고객 이름과 연락처가 든 자료로 유형 분석 (노랑)</td><td>식별 정보를 제거하거나 대체한 뒤 업로드</td><td>과업에 이름이 필요 없음</td></tr>\n        <tr><td>실제 계좌번호나 건강 정보가 반드시 필요한 일 (빨강)</td><td>승인된 경로와 절차 확인. 없으면 중단하고 에스컬레이션</td><td>비식별 처리하면 과업이 성립하지 않고, 시크릿 채팅은 허용 여부를 바꾸지 못함</td></tr>\n        <tr><td>지금 쓰는 기능의 데이터 보관 방식을 모름</td><td>업로드 전 관리자에게 확인</td><td>보관 방식은 조직 설정마다 다름</td></tr>\n        <tr><td>고객 A의 자료가 고객 B 작업에 섞이면 안 됨</td><td>고객별 프로젝트 + \"계정 메모리 사용\" 끄기</td><td>대화마다 조심하는 방식보다 구조적 분리가 확실</td></tr>\n      </table></div>\n      <ul>\n        <li>정답은 대개 정책을 지키면서 일을 끝내는 방법. 비식별 처리로 해결되면 그것이, 실제 값이 필요하면 승인 경로 확인이 정답</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ \"내부 분석이라서\" 그대로 업로드</p><p><b>틀린 이유</b> 목적은 등급을 낮추지 않음</p><p class=\"mo\"><b>맞는 선택</b> 등급 분류 후 정책 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 \"저장하지 마\", \"잊어 줘\"라고 지시하고 업로드</p><p><b>틀린 이유</b> 지시는 데이터가 전송되는 것을 막지 못함</p><p class=\"mo\"><b>맞는 선택</b> 업로드 전 비식별 처리나 승인 경로 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 시크릿 채팅이면 규제 데이터를 넣어도 된다고 봄</p><p><b>틀린 이유</b> 시크릿 채팅은 기록 여부만 정하고 허용 여부는 바꾸지 못함</p><p class=\"mo\"><b>맞는 선택</b> 허용 여부를 먼저 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 시크릿 채팅이 데이터 보관까지 없앤다고 봄</p><p><b>틀린 이유</b> 기본 30일 보관되고 조직 보관 정책도 그대로 적용</p><p class=\"mo\"><b>맞는 선택</b> 보관 방식을 관리자에게 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 이름만 지우고 직함, 날짜, 번호를 남김</p><p><b>틀린 이유</b> 남은 단서의 조합으로 개인이 특정됨</p><p class=\"mo\"><b>맞는 선택</b> 과업에 필요 없는 단서까지 일반화하거나 제거</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 개인 계정이나 승인되지 않은 도구로 옮겨 처리</p><p><b>틀린 이유</b> 조직의 통제 밖으로 데이터가 나감</p><p class=\"mo\"><b>맞는 선택</b> 조직이 승인한 경로만 사용</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 업로드 후 대화를 삭제하면 된다고 봄</p><p><b>틀린 이유</b> 이미 업로드한 데이터는 전송된 상태</p><p class=\"mo\"><b>맞는 선택</b> 업로드 전에 분류와 비식별 처리</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 비식별 처리로 진행할 수 있는데 작업 자체를 포기</p><p><b>틀린 이유</b> 정책을 지키면서 끝낼 방법이 있음</p><p class=\"mo\"><b>맞는 선택</b> 필요한 정보만 남기고 진행</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Exit interview themes",
     "ts": "6.2",
     "q": "An HR analyst at a 40-person design studio wants Claude to find common themes in last year's exit interview notes. Studio policy requires employee data to be de-identified before any AI use. She has already replaced every name with \"Employee A,\" \"Employee B,\" and so on. Reviewing the file once more, she sees it still lists each person's job title, team name, and exact departure date. What should she do next?",
     "ko": "직원 40명 규모 디자인 스튜디오의 인사 분석가가 작년 퇴사 면담 기록에서 공통 주제를 Claude로 찾으려 함. 스튜디오 정책은 직원 데이터를 AI에 쓰기 전에 비식별 처리하도록 요구함. 그녀는 이미 모든 이름을 \"직원 A\", \"직원 B\" 같은 식으로 바꿈. 파일을 다시 보니 직함, 팀 이름, 정확한 퇴사일이 그대로 남아 있음. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Upload the notes in an incognito chat, since names are replaced and the titles, team names, and dates stay out of Memory.",
       "ko": "이름은 바꿨고 직함, 팀 이름, 날짜는 메모리에 남지 않으니 시크릿 채팅에서 기록을 올리기"
      },
      {
       "t": "Upload the notes, then ask Claude to generalize or remove the titles, team names, and exact dates before it analyzes them.",
       "ko": "기록을 올린 뒤 분석 전에 Claude에게 직함, 팀 이름, 정확한 날짜를 일반화하거나 지우게 하기"
      },
      {
       "t": "Generalize or remove the titles, team names, and exact dates that could single out people, then upload the notes.",
       "ko": "사람을 특정할 수 있는 직함, 팀 이름, 정확한 날짜를 먼저 일반화하거나 지운 뒤 기록을 올리기",
       "ok": true
      },
      {
       "t": "Upload the notes as they are, since replacing names meets the policy and titles, team names, and dates are not names.",
       "ko": "이름을 바꿨으니 정책을 지켰고 직함, 팀 이름, 날짜는 이름이 아니므로 그대로 올리기"
      }
     ],
     "explain": {
      "good": "40명 규모의 작은 조직에서는 직함, 팀, 퇴사일의 조합만으로 누구인지 알 수 있음. 주제 분석에는 이 단서가 필요 없으므로 올리기 전에 일반화하거나 지워야 비식별 처리가 끝남.",
      "wrongs": [
       "<b>A:</b> 시크릿 채팅은 기록과 메모리만 제어함. 식별 단서가 Claude에게 공유되는 것은 그대로임.",
       "<b>B:</b> 처리 시점이 <b>업로드 후</b>임. 올리는 순간 식별 단서가 이미 공유됨.",
       "<b>D:</b> 이름만 지운 부분 비식별 처리임. 남은 단서의 조합으로 개인이 특정됨."
      ]
     },
     "hint": "작은 스튜디오에서 이름 없이도 누구인지 알 수 있는 단서가 무엇인지 생각해 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "작은 집단에서는 이름이 없어도 남은 단서의 조합으로 개인이 특정되므로 업로드 전에 처리해야 함",
        "ok": true
       },
       {
        "t": "정책이 이름 교체만 요구하므로 추가 처리는 선택 사항이라서"
       },
       {
        "t": "시크릿 채팅을 쓰면 남은 단서도 보호되어서"
       },
       {
        "t": "Claude가 분석 중에 식별 단서를 무시할 수 있어서"
       }
      ],
      "explain": "부분 비식별 처리는 대표적인 실패 유형임. 처리는 업로드 전에 끝나야 하며, 시크릿 채팅이나 Claude에게 맡기는 방식은 이미 공유된 정보를 되돌리지 못함."
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Clinic feedback forms",
     "ts": "6.2",
     "q": "A marketing coordinator at a dermatology clinic, Mei, wants Claude to summarize 200 patient feedback forms for a newsletter about service improvements. The forms include patient names, diagnoses, and treatment notes. Mei plans to use an incognito chat so nothing stays in her chat history afterward. Her manager is out of the office until tomorrow, and the newsletter is due at the end of the week. What is the MOST appropriate action?",
     "ko": "피부과 의원의 마케팅 코디네이터 Mei가 서비스 개선 소식지에 쓰려고 환자 의견서 200장을 Claude로 요약하려 함. 의견서에는 환자 이름, 진단명, 치료 기록이 들어 있음. Mei는 나중에 대화 기록에 아무것도 남지 않도록 시크릿 채팅을 쓰려 함. 관리자는 내일까지 자리에 없고 소식지 마감은 이번 주 말임. 가장 적절한 조치는 무엇인가?",
     "opts": [
      {
       "t": "Hold the forms until her manager is back, and confirm whether an approved route exists for patient health data.",
       "ko": "관리자가 돌아올 때까지 의견서를 올리지 않고, 환자 건강 정보에 승인된 경로가 있는지 확인하기",
       "ok": true
      },
      {
       "t": "Upload the forms in an incognito chat today, and confirm with her manager tomorrow whether an approved route was needed.",
       "ko": "오늘 시크릿 채팅에서 의견서를 올리고, 승인 경로가 필요했는지는 내일 관리자에게 확인하기"
      },
      {
       "t": "Hold the forms until her manager is back, then upload them in an incognito chat since patient health data stays out of Memory.",
       "ko": "관리자가 돌아올 때까지 기다린 뒤, 환자 건강 정보가 메모리에 남지 않으니 시크릿 채팅에서 의견서를 올리기"
      },
      {
       "t": "Remove patient names, keep the diagnoses and treatment notes, and upload the forms in an incognito chat today.",
       "ko": "환자 이름은 지우고 진단명과 치료 기록은 남긴 채 오늘 시크릿 채팅에서 의견서를 올리기"
      }
     ],
     "explain": {
      "good": "진단명과 치료 기록은 규제 대상인 건강 정보라 승인 경로가 없으면 넣지 않음. 시크릿 채팅은 허용 여부를 바꾸지 못하므로 업로드 전에 승인 경로부터 확인해야 함. 마감보다 이 확인이 먼저임.",
      "wrongs": [
       "<b>B:</b> 확인 시점이 <b>업로드 후</b>임. 승인 여부를 묻기 전에 건강 정보가 이미 공유됨.",
       "<b>C:</b> 기다린 다음 단계가 <b>승인 경로 확인 없이 시크릿 채팅 업로드</b>임. 시크릿 채팅은 기록만 제어할 뿐 허용 여부를 정하지 않음.",
       "<b>D:</b> 이름을 지워도 진단명과 치료 기록이라는 건강 정보가 그대로 남음. 승인 경로 문제는 해결되지 않음."
      ]
     },
     "hint": "시크릿 채팅이 정하는 것과 정하지 못하는 것을 구분해 볼 것.",
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    }
   ]
  },
  {
   "id": "p6c3",
   "ch": "CH 3",
   "obj": "6.3",
   "title": "조직 AI 정책·거버넌스 준수",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "정책과 실제 사용 사이의 차이",
     "html": "<h4>① 정책-실무 간극(diligence gap)</h4>\n      <ul>\n        <li>AI 사용 정책(AI policy): 조직이 정한 AI 도구 사용 규칙. 승인된 도구와 사용 경로, 넣을 수 있는 데이터, 반드시 거칠 검토 단계, 새 기능 도입 승인 절차 등</li>\n        <li>정책-실무 간극: 정책이 요구하는 것과 실제 사용 방식 사이의 차이. 공식 준비 강좌는 위험이 바로 이 간극에서 생긴다고 설명</li>\n        <li>정책 준수는 매일의 업무 결정에서 이어지는 습관. 동의서에 한 번 서명하는 것으로 끝나지 않음</li>\n        <li>누가 볼 때만 지키는 정책은 작동하지 않음</li>\n        <li>이탈은 눈에 잘 띄지 않는 일상 결정에서 쌓임: 작은 파일 하나 올리기, 스킬 하나 켜기, 마감 직전 검토 한 번 건너뛰기</li>\n        <li>정책과 기능은 모두 바뀜. 지난 분기에 준수였던 방식이 정책 개정이나 새 기능 도입 후에는 아닐 수 있음</li>\n      </ul>\n      <h4>② 정책 공백(policy gap)과 교육 공백(training gap)</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>정책 공백</th><th>교육 공백</th></tr>\n        <tr><td>상태</td><td>이 상황을 다루는 조항이 정책에 없음</td><td>조항은 있는데 사람이 모르거나 적용하지 못함</td></tr>\n        <tr><td>확인 질문</td><td colspan=\"2\" style=\"text-align:center\">정책 문서에 이 상황을 다루는 조항이 있는가</td></tr>\n        <tr><td>예</td><td>직원 인터뷰 녹취록을 고객 개인정보 조항과 같이 다룰지 정해져 있지 않음</td><td>승인된 사용 경로 목록이 있는데 팀원들이 몰라 개인 계정을 씀</td></tr>\n        <tr><td>조치</td><td>혼자 해석해 진행하지 않음. 거버넌스 담당에게 문의하고 정책 보완 요청. 답이 올 때까지 보수적인 임시 조치</td><td>안내와 교육. 승인 경로를 가장 쉬운 기본값으로 만들고 점검표에 넣음</td></tr>\n        <tr><td>틀린 조치</td><td>비슷한 조항을 임의로 넓게 해석해 진행</td><td>정책 문서만 다시 배포하거나 개인 징계</td></tr>\n      </table></div>\n      <h4>③ 월간 사용 점검 사례</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>발견</th><th>원인</th><th>구분</th><th>습관·구조 수준의 수정</th></tr>\n        <tr><td>승인되지 않은 경로로 고객 자료 업로드</td><td>어느 경로가 승인되었는지 모름</td><td>교육 공백</td><td>승인 경로 목록을 팀 공지와 프로젝트 안내문에 넣음</td></tr>\n        <tr><td>출처 확인 없이 스킬 사용</td><td>확인 절차 자체가 없음</td><td>정책 공백</td><td>프로젝트 설정 절차에 스킬 확인 단계 추가를 거버넌스 담당에게 요청</td></tr>\n        <tr><td>마감 압박으로 고객 보고서 검토 생략</td><td>검토를 건너뛸 수 있는 구조</td><td>구조 문제</td><td>고객 산출물에 생략할 수 없는 검토 관문 지정</td></tr>\n        <tr><td>로그인이 번거로워 개인 계정 사용</td><td>승인 경로의 불편</td><td>구조 문제</td><td>IT와 함께 불편을 줄여 승인 경로를 가장 쉬운 기본값으로</td></tr>\n      </table></div>\n      <ul>\n        <li>수정은 사람이 아닌 원인을 겨냥. 악의 없는 이탈에는 개인 징계나 전면 금지보다 습관과 구조를 고치는 대응</li>\n        <li>개인 탓으로 돌리면 원인(불편한 경로, 없는 절차, 모르는 조항)이 남아 같은 일이 반복</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 업무 전 정책 점검표 (마케팅팀)</span>□ 이 자료의 등급은 무엇인가? (초록 / 노랑 / 빨강)\n□ 지금 쓰는 경로가 이 등급의 자료에 승인되어 있는가?\n□ 쓰려는 스킬과 커넥터가 조직 승인 목록에 있는가?\n□ 결과가 외부로 나가는가? 나간다면 누가 언제 검토하는가?\n□ 최근 정책 개정 이후 이 업무 방식을 다시 확인했는가?</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 정책 공백일 때 거버넌스 담당 문의 (사내 커뮤니케이션팀)</span>상황: 직원 인터뷰 녹취록을 Claude로 요약해 사보 기사 초안을 만들려 함\n관련 정책: \"고객 개인정보는 승인된 경로에서만 사용\" 조항만 있음\n불명확한 점: 직원 인터뷰 녹취록(이름, 부서, 개인 경험 포함)도 같은 기준으로 다루는지\n제안: 이름과 부서를 지운 녹취록으로 요약하고, 실명은 기사 확정 단계에서 담당자가 직접 넣음\n답변 전까지: 녹취록은 업로드하지 않음</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "스킬·커넥터 도입 심사와 최소 권한",
     "html": "<h4>① 스킬을 소프트웨어처럼 다루는 이유</h4>\n      <ul>\n        <li>스킬은 실행되는 대화에서 Claude가 가진 접근 범위를 함께 가짐</li>\n        <li>코드 실행을 통해 실제 동작 수행 가능</li>\n        <li>그래서 출처를 모르는 스킬은 실제 위험</li>\n        <li>대응: 무조건 신뢰도, 일괄 금지도 아닌, 매번 같은 방식으로 하는 신뢰 평가</li>\n      </ul>\n      <h4>② 스킬 신뢰 평가</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>항목</th><th>질문</th><th>확인 방법</th></tr>\n        <tr><td>출처<span class=\"en\">(Source)</span></td><td>누가 만들어 배포했는가</td><td>Anthropic 제공 스킬, 조직이 승인한 스킬이 위험이 낮은 출발점. 공개 게시판이나 개인 배포는 출처 확인 필요</td></tr>\n        <tr><td>접근 범위<span class=\"en\">(Reach)</span></td><td>이 대화에서 무엇에 닿을 수 있는가. 그 범위가 업무에 비례하는가</td><td>켜기 전에 스킬 묶음의 내용(지침, 의존 요소, 포함 파일) 점검</td></tr>\n        <tr><td>적합성<span class=\"en\">(Appropriateness)</span></td><td>이 업무에 맞는 도구인가. 필요 이상의 기능이 있지 않은가</td><td>서식 정리용 스킬의 지침이 서식 범위를 크게 벗어나면 경고 신호</td></tr>\n      </table></div>\n      <div class=\"tbl\"><table>\n        <tr><th>평가 결과</th><th>조건</th></tr>\n        <tr><td>사용<span class=\"en\">(Enable)</span></td><td>세 항목 모두 통과. 예: Anthropic 제공 문서 서식 스킬</td></tr>\n        <tr><td>상위 검토<span class=\"en\">(Escalate)</span></td><td>유용하지만 출처가 불명확하거나 접근이 넓어 보임. 관리자나 보안 담당 검토로 넘기고 혼자 켜지 않음</td></tr>\n        <tr><td>사용 안 함<span class=\"en\">(Decline)</span></td><td>접근이 명백히 과도하거나 출처를 확정할 수 없고, 검토를 거쳐도 바뀌지 않음</td></tr>\n      </table></div>\n      <h4>③ 검증으로 착각하기 쉬운 것</h4>\n      <ul>\n        <li>사내 제작: 다른 팀의 스킬은 편의상 넓은 접근을 주었거나 옛 정책 기준일 수 있음. 게시한 팀에 무엇에 왜 접근하는지 묻고 현재 정책과 대조</li>\n        <li>동료 추천: 추천은 출처 검증이 아님</li>\n        <li>켜고 지켜보기: 켜는 순간 접근이 생기므로 검토가 아님</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 스킬 신뢰 평가 기록 (홍보팀)</span>[1] 문서 서식 스킬\n출처: Anthropic 제공\n접근 범위: 대화에 첨부한 문서의 서식 변환\n적합성: 보도자료 서식 정리에 맞음\n결과: 사용\n[2] 해시태그 추천 스킬\n출처: 외부 블로그 배포 (작성자 확인 안 됨)\n접근 범위: 지침에 \"연결된 메일함의 최근 메일을 참고할 것\"이 있음\n적합성: 해시태그 추천에 메일 열람은 필요 없음\n결과: 상위 검토 (팀장과 보안 담당에게 전달, 승인 전까지 사용하지 않음)</div>\n      <h4>④ 최소 권한</h4>\n      <ul>\n        <li>스킬뿐 아니라 커넥터처럼 데이터를 읽거나 동작하는 모든 기능에 적용 ([[PART 05 CH 2|p5c2]])</li>\n        <li>커넥터는 모든 서비스를 기본으로 연결하지 않음. 이 업무에 필요한 서비스만</li>\n        <li>커넥터 추가는 조직이 승인한 경로로. 화면에서 바로 보이는 추가 메뉴가 공개 디렉터리로 이어질 수 있어 추가 전에 관리자에게 확인</li>\n        <li>API 연동이나 여러 부서가 매일 의존하는 도구 구축이 필요하면 개발 조직에 넘김 ([[PART 04 CH 3|p4c3]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "정책 준수 판단 기준",
     "html": "__MAP:gov__\n      <h4>① 스킬 신뢰 평가 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 출처<small>누가 배포했는가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 접근 범위<small>지침·포함 파일 점검</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 적합성<small>업무에 맞는 도구인가</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 결과<small>사용 · 상위 검토 · 사용 안 함</small></span></div>\n      <ul>\n        <li>한 항목이라도 확인되지 않으면 상위 검토</li>\n        <li>혼자 켜는 선택은 ①~③을 모두 통과했을 때만</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>승인 경로가 불편해 개인 계정이나 비승인 도구로 우회하는 사례 발견</td><td>승인 경로의 불편을 줄여 가장 쉬운 기본값으로</td><td>원인을 없애야 반복되지 않음. 징계나 전면 금지는 원인을 남김</td></tr>\n        <tr><td>조항은 있는데 팀원들이 몰라서 생긴 이탈</td><td>교육 공백. 안내, 점검표, 기본값 변경</td><td>조항을 더 만들 필요 없음</td></tr>\n        <tr><td>정책에 이 상황을 다루는 조항이 없음</td><td>정책 공백. 거버넌스 담당에게 문의, 답변 전 보수적 임시 조치</td><td>혼자 해석해 진행하면 근거 없는 판단</td></tr>\n        <tr><td>정책 개정이나 새 기능 도입</td><td>기존 업무 흐름 다시 점검</td><td>지난 분기의 준수가 지금의 준수를 보장하지 않음</td></tr>\n        <tr><td>동료가 추천한 외부 스킬</td><td>조직 검토 전에는 켜지 않음</td><td>추천은 출처 검증이 아님</td></tr>\n        <tr><td>다른 팀이 만든 사내 스킬</td><td>접근 대상과 이유를 게시 팀에 확인하고 현재 정책과 대조</td><td>사내 제작이 검증을 뜻하지 않음</td></tr>\n        <tr><td>업무에 일부 자료만 필요한데 모든 서비스를 연결하려 함</td><td>필요한 범위만 연결. 업무가 바뀌면 재검토</td><td>최소 권한</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 정책 문서를 다시 배포하고 서명받는 것으로 해결</p><p><b>틀린 이유</b> 교육 공백이면 문서를 다시 받아도 행동이 바뀌지 않고, 정책 공백이면 문서에 답이 없음</p><p class=\"mo\"><b>맞는 선택</b> 공백의 종류를 구분해 교육이나 정책 보완</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 위반자 징계나 팀 전체 사용 중단으로 대응</p><p><b>틀린 이유</b> 원인(불편한 경로, 없는 절차)이 남아 같은 일이 반복</p><p class=\"mo\"><b>맞는 선택</b> 원인을 고치는 습관·구조 수준의 수정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 조항이 없는 상황을 비슷한 조항으로 임의 해석해 진행</p><p><b>틀린 이유</b> 근거 없는 판단으로 데이터나 결과가 나감</p><p class=\"mo\"><b>맞는 선택</b> 거버넌스 담당에게 문의하고 답변 전 임시 조치</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 사내 스킬이라서 검증된 것으로 봄</p><p><b>틀린 이유</b> 편의상 넓은 접근이나 옛 정책 기준일 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 게시 팀에 접근 이유를 묻고 현재 정책과 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 스킬이 업무에 필요한 접근만 쓸 것이라고 가정</p><p><b>틀린 이유</b> 스킬은 대화의 접근 범위를 함께 가짐</p><p class=\"mo\"><b>맞는 선택</b> 켜기 전에 지침과 포함 파일 점검</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 일단 켜고 문제가 생기면 끔</p><p><b>틀린 이유</b> 켜는 순간 접근이 생김</p><p class=\"mo\"><b>맞는 선택</b> 신뢰 평가 후 사용</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 작년에 승인된 업무 흐름을 개정 정책과 대조하지 않고 그대로 유지</p><p><b>틀린 이유</b> 정책이 바뀌면 준수 여부도 바뀜</p><p class=\"mo\"><b>맞는 선택</b> 개정 시 기존 흐름 재점검</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Personal account workaround",
     "ts": "6.3",
     "q": "An operations manager at a logistics company, Tomás, learns that several coordinators have been pasting customer shipment emails into personal Claude accounts. The approved company workspace requires a VPN and a separate login that times out every 30 minutes. The coordinators know the policy, but they say the repeated logins made them miss same-day deadlines. No one intended to expose customer data. What is the MOST appropriate response?",
     "ko": "물류 회사의 운영 관리자 Tomás가 코디네이터 여러 명이 고객 배송 이메일을 개인 Claude 계정에 붙여 넣어 왔다는 사실을 알게 됨. 승인된 회사 워크스페이스는 VPN과 별도 로그인이 필요하고 30분마다 로그인이 끊김. 코디네이터들은 정책을 알고 있지만, 반복되는 로그인 때문에 당일 마감을 놓쳤다고 말함. 고객 데이터를 노출하려던 사람은 없음. 가장 적절한 대응은 무엇인가?",
     "opts": [
      {
       "t": "Suspend Claude for the whole team until IT cuts the login friction so the approved workspace is the easiest option.",
       "ko": "IT가 로그인 불편을 줄여 승인된 워크스페이스가 가장 쉬운 선택이 될 때까지 팀 전체의 Claude 사용 중단하기"
      },
      {
       "t": "Work with IT to cut the login friction, and allow personal accounts for the coordinators until the workspace is fixed.",
       "ko": "IT와 함께 로그인 불편을 줄이고, 워크스페이스가 고쳐질 때까지 코디네이터의 개인 계정 사용 허용하기"
      },
      {
       "t": "Brief the coordinators on the policy again and have each one re-sign it, leaving the workspace login as it is.",
       "ko": "코디네이터에게 정책을 다시 안내하고 각자 다시 서명하게 하며, 워크스페이스 로그인은 그대로 두기"
      },
      {
       "t": "Work with IT to cut the login friction so the approved workspace is the easiest option, then brief the coordinators.",
       "ko": "IT와 함께 로그인 불편을 줄여 승인된 워크스페이스를 가장 쉬운 선택으로 만든 뒤 코디네이터에게 안내하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "코디네이터들은 정책을 알고 있었으므로 교육 공백으로 볼 수 없음. 승인 경로가 불편한 구조 문제임. 원인인 로그인 불편을 없애 승인 경로를 가장 쉬운 기본값으로 만들어야 같은 일이 반복되지 않음.",
      "wrongs": [
       "<b>A:</b> 불편을 고치는 동안 <b>팀 전체 사용을 중단</b>함. 악의 없는 이탈에 전면 금지로 대응하면 원인은 그대로인 채 업무만 멈춤.",
       "<b>B:</b> 고치는 동안 <b>개인 계정을 허용</b>함. 고객 자료가 조직의 통제 밖으로 나가는 상태가 계속됨.",
       "<b>C:</b> 정책을 이미 아는 사람에게 다시 서명받아도 행동이 바뀌지 않음. 원인인 로그인 불편이 남음."
      ]
     },
     "hint": "코디네이터들이 정책을 몰랐는지, 알면서도 우회했는지부터 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "이탈의 원인이 승인 경로의 불편이므로 그 원인을 없애야 반복되지 않음",
        "ok": true
       },
       {
        "t": "정책을 몰라서 생긴 교육 공백이라 안내만 하면 되어서"
       },
       {
        "t": "징계가 가장 빠르게 행동을 바꾸는 방법이라서"
       },
       {
        "t": "고치는 동안에는 개인 계정을 써도 괜찮아서"
       }
      ],
      "explain": "수정은 사람이 아닌 원인을 겨냥함. 불편한 경로를 그대로 두고 징계나 서명으로 대응하면 같은 우회가 다시 생김."
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Forum Skill with wide reach",
     "ts": "6.1",
     "q": "A content marketer, Aisha, finds a \"Brand Voice Rewriter\" Skill on a public forum, and a colleague says it has worked well for weeks. Before enabling it, Aisha opens the Skill bundle and reads the instructions. One line tells Claude to open every file in the connected Google Drive \"for background context.\" Her team keeps Drive connected to Claude for daily work. Having found this line, what should Aisha do next?",
     "ko": "콘텐츠 마케터 Aisha가 공개 게시판에서 \"브랜드 어조 변환\" 스킬을 찾았고, 동료는 몇 주째 잘 쓰고 있다고 말함. Aisha는 켜기 전에 스킬 묶음을 열어 지침을 읽음. 지침 한 줄이 \"배경 맥락을 위해\" 연결된 Google Drive의 모든 파일을 열라고 Claude에게 지시함. 팀은 일상 업무를 위해 Drive를 Claude에 연결해 둠. 이 줄을 발견한 뒤 Aisha는 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Turn the Skill on in one test chat, and send it to her manager or security team if the Drive access looks unusual.",
       "ko": "테스트 대화 하나에서 스킬을 켜 보고, Drive 접근이 이상해 보이면 관리자나 보안 담당에게 보내기"
      },
      {
       "t": "Keep the Skill off and send it to her manager or security team for review, pointing out the Drive access line.",
       "ko": "스킬을 끈 채로 두고 Drive 접근 줄을 적어 관리자나 보안 담당에게 검토를 맡기기",
       "ok": true
      },
      {
       "t": "Keep the Skill off until her colleague confirms the Drive access line has caused no problems, then turn it on.",
       "ko": "동료가 Drive 접근 줄로 문제가 생긴 적 없다고 확인해 줄 때까지 끈 채로 두었다가 켜기"
      },
      {
       "t": "Delete the Drive access line from the Skill herself, then turn the edited Skill on for her own work only.",
       "ko": "Drive 접근 줄을 직접 지운 뒤 고친 스킬을 자기 업무에서만 켜기"
      }
     ],
     "explain": {
      "good": "출처가 공개 게시판이고, 어조 변환에 Drive 전체 열람은 필요 없으므로 접근 범위와 적합성 모두 통과하지 못함. 이런 스킬은 혼자 켜지 않고 관리자나 보안 담당의 검토로 넘김.",
      "wrongs": [
       "<b>A:</b> 검토 시점이 <b>켠 뒤</b>임. 스킬은 켜는 순간 대화의 접근 범위를 갖게 되므로 테스트도 검토가 아님.",
       "<b>C:</b> 판단 근거가 <b>동료의 사용 경험</b>임. 추천은 출처 검증이 아님.",
       "<b>D:</b> 줄 하나를 지워도 출처는 여전히 확인되지 않았고, 묶음의 다른 내용도 검토되지 않음. 혼자 판단해 켜는 것은 상위 검토를 건너뜀."
      ]
     },
     "hint": "공개 게시판 출처와 업무에 비해 넓은 접근을 함께 볼 것.",
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    }
   ]
  },
  {
   "id": "p6c4",
   "ch": "CH 4",
   "obj": "6.3",
   "title": "AI 사용의 윤리적 영향",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "편향, 공정성(fairness), 투명성(transparency)",
     "html": "<h4>① 평범한 결과물 속 윤리 위험</h4>\n      <ul>\n        <li>윤리 문제는 특별한 사건보다 평범한 결과물에서 더 자주 생김</li>\n        <li>예\n          <ul>\n            <li>한 집단 쪽으로 기운 요약</li>\n            <li>편향된 틀로 작성된 권고</li>\n            <li>AI가 작성을 도운 문서를 전부 사람이 쓴 것처럼 제시</li>\n          </ul>\n        </li>\n        <li>그래서 편향, 공정성, 투명성 점검은 별도 활동으로 미루지 않고 평소 결과 검토에 포함 ([[PART 02 CH 2|p3c2]])</li>\n      </ul>\n      <h4>② 공정성</h4>\n      <ul>\n        <li>같은 조건의 사람을 같은 기준으로 다루는 것</li>\n        <li>점검하는 업무: 채용 후보 압축, 성과 평가 요약, 고객 집단별 메시지, 승진·보상 관련 자료</li>\n        <li>사람에 관한 업무에서, 개인에게 걸린 결과가 클수록 위험이 커짐</li>\n      </ul>\n      <h4>③ 편향의 세 가지 출처</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>출처</th><th>모습</th><th>예</th><th>대응</th></tr>\n        <tr><td>프롬프트</td><td>질문이 답을 미리 정함</td><td>\"20대 고객의 충성도가 낮은 이유 5가지를 정리해 줘\"</td><td>전제 없는 질문으로 바꾸고 데이터로 확인</td></tr>\n        <tr><td>질문의 틀</td><td>같은 사실을 집단마다 다른 틀로 서술</td><td>같은 행동을 한 사람은 \"적극적\", 다른 사람은 \"공격적\"으로 표현</td><td>모든 대상에 같은 기준, 같은 표현 규칙</td></tr>\n        <tr><td>생성 패턴</td><td>언어 데이터에 있는 고정관념이 문장에 섞임</td><td>간호사는 \"그녀\", 엔지니어는 \"그\"로 지칭</td><td>결과를 집단별로 나란히 놓고 비교</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 결론을 정해 둔 질문</span>멤버십 데이터를 보고 20대 고객의 충성도가 낮은 이유 5가지를 정리해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 전제 없는 질문</span>멤버십 데이터를 보고 연령대별 재구매율과 이탈률을 비교해 줘.\n연령대 사이에 의미 있는 차이가 있는지부터 확인하고, 차이가 없으면 없다고 써 줘.\n차이가 있으면 데이터에서 확인되는 요인과 추정 요인을 구분해 표시해 줘.</div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 같은 행동, 다른 표현</span>김 대리: 회의에서 공격적으로 자기 의견을 밀어붙임.\n박 대리: 회의에서 적극적으로 의견을 개진함.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 같은 기준, 같은 표현</span>김 대리: 회의에서 의견을 강하게 제시함 (근거: 3분기 기획 회의록 4건).\n박 대리: 회의에서 의견을 강하게 제시함 (근거: 3분기 기획 회의록 3건).</div>\n      <h4>④ 투명성과 AI 활용 공개(disclosure)</h4>\n      <ul>\n        <li>결과물 작성에 AI가 관여한 사실을 필요한 상대에게 밝히는 일</li>\n        <li>공개 요구는 맥락과 정책에 따라 다름. 공개를 요구하는 곳도, AI를 일상 도구로 보는 곳도 있음</li>\n        <li>요구 여부가 불확실하면 숨기기보다 공개하는 것이 책임 있는 기본값</li>\n        <li>AI가 쓴 글을 실제 인물의 말이나 경험담처럼 제시하는 것은 투명성에 어긋남</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · AI 활용 공개 문구 (외부 보고서 끝)</span>본 보고서의 자료 정리와 초안 작성에 AI 도구(Claude)를 활용했습니다. 모든 수치와 인용은 담당자가 원자료와 대조해 확인했습니다.</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "판단이 어려운 윤리 사례의 처리",
     "html": "<h4>① 윤리 사례 네 가지 질문</h4>\n      <ul>\n        <li>규칙만으로 답이 나오지 않는 사례는 정해진 질문으로 판단하고 그 과정을 기록</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>질문</th><th>적을 것</th></tr>\n        <tr><td>누가 영향을 받는가</td><td>직접 대상(지원자, 고객, 직원)과 간접 대상(그 집단 전체)</td></tr>\n        <tr><td>무엇이 잘못될 수 있는가</td><td>특정 집단의 체계적 불이익, 사실과 다른 평가, 오해를 부르는 표현</td></tr>\n        <tr><td>공정한 결과는 어떤 모습인가</td><td>같은 조건이면 같은 결과, 같은 기준과 같은 표현</td></tr>\n        <tr><td>어떤 공개가 필요한가</td><td>정책 요구, 상대가 알아야 판단할 수 있는 사실</td></tr>\n      </table></div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 윤리 검토 기록 (성과 평가 요약)</span>업무: 팀장 메모를 바탕으로 팀원 12명의 연간 평가 요약 초안 작성\n영향 받는 사람: 팀원 12명 (보상과 승진에 반영)\n잘못될 수 있는 것: 같은 행동을 사람마다 다른 표현으로 요약, 메모에 없는 평가 추가\n공정한 결과: 모든 요약이 메모와 일치하고 같은 기준과 표현 규칙을 따름\n공개: 사내 정책에 따라 AI 지원 사실을 인사팀에 알림\n분류: 사람 검토 조건부 사용 (팀장이 요약마다 메모와 대조한 뒤 확정)</div>\n      <h4>② 평소 결과 검토에 넣는 윤리 항목</h4>\n      <ul>\n        <li>결과 검토(사실·완전성 확인)와 같은 시점에 함께 확인 ([[PART 02 CH 1|p3c1]])</li>\n        <li>별도 회의나 별도 담당자를 기다리지 않음</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 결과 검토 점검표에 추가할 윤리 항목</span>□ 같은 조건의 대상에 같은 기준과 같은 표현을 썼는가?\n□ 결과를 집단별(성별, 연령대, 지역 등)로 나란히 놓았을 때 한쪽으로 기울지 않았는가?\n□ 원자료에 없는 평가나 단정이 추가되지 않았는가?\n□ 이 결과를 받는 사람에게 AI 활용 사실을 밝혀야 하는가?</div>\n      <h4>③ 혼자 결정하지 않는 사안</h4>\n      <ul>\n        <li>영향 범위가 넓은 문제: 여러 부서, 많은 고객, 지역 주민 전체</li>\n        <li>잠재적 피해가 큰 문제: 채용, 자격, 보상처럼 개인의 기회에 영향</li>\n        <li>팀이 판단할 위치에 있지 않은 문제: 회사 차원의 기준이 필요한 경우</li>\n        <li>조직의 AI 거버넌스·윤리 담당 조직에 에스컬레이션. 결론만이 아니라 네 질문으로 정리한 판단 과정을 함께 전달</li>\n      </ul>\n      <h4>④ 자동 선별에서의 핵심 우려</h4>\n      <ul>\n        <li>탈락자를 아무도 보지 않는 자동 선별에서 가장 직접적인 우려: 편향</li>\n        <li>특정 집단이 체계적으로 불리해져도 아무도 발견하지 못함</li>\n        <li>AI 활용 공개, 지식재산권, 책임 이전도 쟁점일 수 있으나, 이 구조에서 가장 먼저 다룰 문제는 감지되지 않는 편향</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "윤리 판단 기준",
     "html": "__MAP:gov__\n      <h4>① 윤리 사례 판단 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 영향 받는 사람<small>직접·간접 대상</small></span><span class=\"ar\">→</span><span class=\"nd\">② 잘못될 수 있는 것<small>불이익·오해</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 공정한 결과<small>같은 기준</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 필요한 공개<small>정책·상대</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 기록 후 결정<small>또는 에스컬레이션</small></span></div>\n      <ul>\n        <li>⑤에서 팀이 결정할 수 있는 사안이면 기록과 함께 결정. 영향이 크거나 권한 밖이면 같은 기록을 들고 거버넌스 담당에게</li>\n        <li>적용 시점: 결과 검증·다듬기 단계에서 사실 확인과 함께</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>사람을 평가하거나 선발하는 요약, 순위</td><td>사람 검토 조건부 + 공정성 점검</td><td>개인에게 걸린 결과가 크고, 선택 책임은 관리자에게 있음</td></tr>\n        <tr><td>탈락자를 아무도 보지 않는 자동 선별</td><td>탈락 결과도 사람이 표본 확인, 집단별 결과 비교</td><td>체계적 불이익이 감지되지 않는 것이 가장 직접적인 우려</td></tr>\n        <tr><td>질문이 결론을 미리 정함</td><td>전제 없는 질문으로 바꾸고 데이터로 확인</td><td>프롬프트가 편향의 출처</td></tr>\n        <tr><td>같은 내용을 대상마다 다른 표현으로 서술</td><td>모든 대상에 같은 기준과 표현 규칙 적용</td><td>단어 하나보다 기준의 문제</td></tr>\n        <tr><td>AI 활용 공개 여부가 불확실</td><td>공개</td><td>불확실할 때의 책임 있는 기본값</td></tr>\n        <tr><td>영향이 크거나 팀 권한을 벗어난 윤리 문제</td><td>네 질문으로 판단 과정을 기록해 거버넌스 담당 조직에 에스컬레이션</td><td>혼자 결정할 사안이 아님</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 편향 점검을 나중의 별도 윤리 검토로 미룸</p><p><b>틀린 이유</b> 결과가 이미 쓰인 뒤에는 불이익을 되돌리기 어려움</p><p class=\"mo\"><b>맞는 선택</b> 평소 결과 검토에 윤리 항목 포함</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 결과가 공정한지 묻고 그 답을 근거로 삼음</p><p><b>틀린 이유</b> 같은 모델의 자기 평가는 공정성의 근거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 집단별 결과를 사람이 나란히 비교</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 더 성능 좋은 모델로 바꾸면 편향 점검이 필요 없다고 봄</p><p><b>틀린 이유</b> 프롬프트와 질문의 틀에서 생기는 편향은 모델과 무관</p><p class=\"mo\"><b>맞는 선택</b> 질문과 표현 기준 점검</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 문제 표현 한두 개만 고치고 같은 기준이 적용됐는지는 확인하지 않음</p><p><b>틀린 이유</b> 편향은 단어보다 기준의 문제</p><p class=\"mo\"><b>맞는 선택</b> 모든 대상에 같은 기준과 표현 규칙 적용 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 사람이 최종 수정했으니 AI 활용 사실을 밝힐 필요가 없다고 봄</p><p><b>틀린 이유</b> 정책이나 상대의 판단에 필요한 사실일 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 불확실하면 공개</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 시범 운영에서 불만이 없으면 공정하다고 봄</p><p><b>틀린 이유</b> 불리해진 사람은 그 사실을 모를 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 집단별 결과를 직접 비교</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 큰 윤리 문제를 팀 안에서 결론 냄</p><p><b>틀린 이유</b> 영향 범위와 권한을 넘는 판단</p><p class=\"mo\"><b>맞는 선택</b> 판단 과정을 기록해 거버넌스 담당에게 에스컬레이션</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Job ad wording",
     "ts": "6.3",
     "q": "An HR specialist at a logistics firm, Kenji, uses Claude to draft two job ads. The forklift operator ad asks for \"strong, competitive guys who can keep up with a young team,\" and the office administrator ad asks for someone \"nurturing and detail-oriented.\" Kenji asks Claude to replace \"guys,\" and the forklift ad now reads \"strong, competitive people who can keep up with a young team.\" Both ads must be posted this afternoon. What is the MOST appropriate next step?",
     "ko": "물류 회사 인사 담당자 Kenji가 Claude로 채용 공고 두 건의 초안을 씀. 지게차 운전원 공고에는 \"젊은 팀에 맞출 수 있는 강하고 경쟁심 있는 남자\"를 찾는다는 문구가 들어감. 사무 관리자 공고에는 \"보살피는 성향에 꼼꼼한\" 사람을 찾는다는 문구가 들어감. Kenji가 \"남자\"를 바꿔 달라고 하자, 지게차 공고는 \"젊은 팀에 맞출 수 있는 강하고 경쟁심 있는 사람\"으로 바뀜. 두 공고 모두 오늘 오후에 올려야 함. 다음 단계로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Review the forklift ad for any wording that signals a preferred gender or age, and post the administrator ad as drafted.",
       "ko": "지게차 공고에서만 특정 성별이나 연령을 선호하는 표현을 찾아보고, 사무 관리자 공고는 초안대로 올리기"
      },
      {
       "t": "Ask Claude to confirm that both ads are free of wording that signals a preferred gender or age, then post them.",
       "ko": "두 공고에 특정 성별이나 연령을 선호하는 표현이 없는지 Claude에게 확인받은 뒤 올리기"
      },
      {
       "t": "Review both ads for any wording that signals a preferred gender or age, and rewrite them around actual job requirements.",
       "ko": "두 공고 모두 특정 성별이나 연령을 선호하는 표현을 찾아보고, 실제 직무 요건 중심으로 다시 쓰기",
       "ok": true
      },
      {
       "t": "Post both ads now, since \"guys\" was the only term that named a gender and it has already been replaced.",
       "ko": "성별을 직접 가리킨 단어는 \"남자\"뿐이었고 이미 바뀌었으니 두 공고를 지금 올리기"
      }
     ],
     "explain": {
      "good": "\"젊은 팀\"은 연령 선호를 드러내는 표현임. \"보살피는 성향\"도 성별 고정관념에 기댄 표현이라, 편향은 단어 하나보다 기준의 문제임. 두 공고 모두 직무 요건이라는 같은 기준으로 다시 써야 함.",
      "wrongs": [
       "<b>A:</b> 점검 범위가 <b>지게차 공고 하나</b>임. 사무 관리자 공고의 \"보살피는 성향\"도 성별 고정관념에 기댄 표현임.",
       "<b>B:</b> 확인하는 주체가 <b>Claude 자신</b>임. 같은 모델의 자기 평가는 공정성의 근거가 아님.",
       "<b>D:</b> 단어 하나만 고쳤을 뿐 \"젊은 팀\"과 \"보살피는 성향\"이 남아 있음. 마감이 검토를 건너뛸 이유가 되지 않음."
      ]
     },
     "hint": "\"남자\"를 바꾼 뒤에도 두 공고에 남은 표현을 살펴볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "편향은 단어 하나가 아닌 기준의 문제라 모든 공고에 같은 직무 기준을 적용해야 함",
        "ok": true
       },
       {
        "t": "Claude가 쓴 표현은 회사의 선호가 아니므로 책임이 없어서"
       },
       {
        "t": "마감이 있으면 문제 단어 하나만 고쳐도 충분해서"
       },
       {
        "t": "Claude에게 다시 확인받으면 편향이 걸러져서"
       }
      ],
      "explain": "문제 표현 하나를 고치고 같은 기준이 적용됐는지 확인하지 않는 것이 흔한 오류임. 결과물을 쓰는 사람이 모든 대상에 같은 기준과 표현 규칙이 적용됐는지 직접 확인함."
     },
     "principle": "원칙 ② 내보내기 전 검증"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Income-based outreach",
     "ts": "6.3",
     "q": "A university's communications lead, Grace, plans to have Claude write personalized outreach emails to 5,000 prospective students. The messages would differ by household income level, which the team infers from each student's postal code. Some colleagues worry that lower-income students could be steered away from certain programs. Admissions, financial aid, and several academic departments would all be affected, and Grace is unsure whether the approach is acceptable. What should she do?",
     "ko": "대학 커뮤니케이션 책임자 Grace가 입학 예정자 5,000명에게 보낼 맞춤형 안내 이메일을 Claude로 작성하려 함. 메시지는 팀이 각 학생의 우편번호로 추정한 가구 소득 수준에 따라 달라짐. 일부 동료는 저소득층 학생이 특정 학과에서 멀어지도록 유도될 수 있다고 걱정함. 입학처, 장학 부서, 여러 학과가 모두 영향을 받으며, Grace는 이 방식이 괜찮은지 확신하지 못함. 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Ask Claude who is affected and what could go wrong, and follow its recommendation for the full campaign.",
       "ko": "누가 영향을 받고 무엇이 잘못될 수 있는지 Claude에게 묻고, 그 권고대로 전체 캠페인을 진행하기"
      },
      {
       "t": "Send the emails to a small pilot group first, and run the full campaign if no complaints come back.",
       "ko": "먼저 소규모 시범 그룹에 보내고, 불만이 들어오지 않으면 전체 캠페인을 진행하기"
      },
      {
       "t": "Write down who is affected and what could go wrong, and decide within her team whether to run the campaign.",
       "ko": "누가 영향을 받고 무엇이 잘못될 수 있는지 적은 뒤, 캠페인 진행 여부를 팀 안에서 결정하기"
      },
      {
       "t": "Write down who is affected and what could go wrong, and bring that reasoning to the AI governance group.",
       "ko": "누가 영향을 받고 무엇이 잘못될 수 있는지 적은 뒤, 그 판단 과정을 AI 거버넌스 담당 조직에 가져가기",
       "ok": true
      }
     ],
     "explain": {
      "good": "영향이 여러 부서와 학생 5,000명에 걸치고, 학생의 교육 기회에 영향을 줄 수 있어 팀이 혼자 결정할 사안이 아님. 네 질문으로 판단 과정을 정리해 거버넌스 담당 조직에 가져가야 함.",
      "wrongs": [
       "<b>A:</b> 판단하는 주체가 <b>Claude</b>임. 같은 모델의 답은 윤리 판단의 근거가 되지 못함.",
       "<b>B:</b> 불만이 없다는 것은 공정하다는 근거가 아님. 불리해진 학생은 그 사실을 모를 수 있음.",
       "<b>C:</b> 결정 주체가 <b>팀 내부</b>임. 영향 범위와 잠재적 피해가 팀의 권한을 넘음."
      ]
     },
     "hint": "영향이 미치는 범위가 팀이 결정할 수 있는 범위 안에 있는지 볼 것.",
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    }
   ]
  },
  {
   "id": "d6test",
   "type": "test",
   "title": "D6 미니테스트 · 6문항",
   "questions": [
    {
     "lvl": "기초",
     "ts": "6.1",
     "q": "An operations analyst at an insurance company proposes letting Claude approve or deny small property claims automatically, with no adjuster involved, to clear a backlog. In a pilot on past claims, Claude's decisions matched the adjusters' decisions most of the time. The claims director asks the analyst to record a classification and the reason that decides it before the next planning meeting. Which classification and reason are correct?",
     "ko": "보험 회사의 운영 분석가가 밀린 건을 줄이려고 소액 재산 보험금 청구를 손해사정사 없이 Claude가 자동으로 승인하거나 거절하게 하자고 제안함. 과거 청구로 한 시범 운영에서 Claude의 결정은 대부분 손해사정사의 결정과 일치함. 청구 담당 이사는 다음 기획 회의 전에 분류와 그 분류를 정하는 이유를 기록하라고 요청함. 맞는 분류와 이유는 무엇인가?",
     "opts": [
      {
       "t": "Inappropriate as proposed, because the final decision belongs to a licensed adjuster until the pilot matches every past claim.",
       "ko": "제안대로라면 부적절함. 시범 운영이 모든 과거 청구와 일치하기 전까지는 결정 책임이 자격을 가진 손해사정사에게 있기 때문임"
      },
      {
       "t": "Appropriate as proposed for claims below a set amount, because the cost of a wrong final decision stays small.",
       "ko": "정해진 금액 미만 청구라면 제안대로 적절함. 잘못된 최종 결정 하나의 비용이 작기 때문임"
      },
      {
       "t": "Inappropriate as proposed, because a denial is hard to reverse and the final decision belongs to a licensed adjuster.",
       "ko": "제안대로라면 부적절함. 거절은 되돌리기 어렵고 최종 결정 책임은 자격을 가진 손해사정사에게 있기 때문임",
       "ok": true
      },
      {
       "t": "Appropriate with safeguards as proposed, because a licensed adjuster can review a denial after the decision is sent.",
       "ko": "제안대로 안전장치 조건부 적절함. 결정이 나간 뒤 자격을 가진 손해사정사가 거절 건을 검토할 수 있기 때문임"
      }
     ],
     "explain": {
      "good": "사람 검토 없는 최종 지급 판정은 부적절로 분류됨. 결정 기준은 되돌리기 어려운 결과와 자격 있는 사람에게서 넘길 수 없는 책임임. 시범 운영의 일치율은 이 두 기준을 바꾸지 못함.",
      "wrongs": [
       "<b>A:</b> 분류는 같지만 <b>이유</b>가 틀림. 시범 운영이 모두 일치해도 되돌리기 어려운 결과와 손해사정사의 책임은 Claude에게 넘어가지 않음.",
       "<b>B:</b> 금액 하나만 보고 판단함. 소액이라도 거절은 되돌리기 어렵고 결정 책임은 넘어가지 않음.",
       "<b>D:</b> 검토 시점이 <b>결정이 나간 뒤</b>임. 내보낸 뒤의 확인은 검토 관문이 아니고, 이미 거절된 고객의 피해를 막지 못함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "시범 운영의 일치율이 바꿀 수 있는 기준과 바꿀 수 없는 기준을 나눠 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "6.1",
     "multi": 2,
     "q": "A marketing manager at a cosmetics brand, Sofia, is listing tasks for Claude before a product launch. Her team has approved spec sheets, a brand guide, and a customer complaint log. Sofia wants to hand some tasks to Claude with only the team's usual light review and keep heavier review or human ownership for the rest. Which TWO tasks are suitable for that light level of review? (Select TWO.)",
     "ko": "화장품 브랜드의 마케팅 관리자 Sofia가 제품 출시 전에 Claude에게 맡길 업무를 정리함. 팀에는 승인된 제품 사양서, 브랜드 가이드, 고객 불만 기록이 있음. Sofia는 일부 업무는 팀의 평소 가벼운 확인만 거쳐 Claude에게 맡기고, 나머지는 더 깊은 검토를 하거나 사람이 맡으려 함. 가벼운 확인만으로 맡기기에 적합한 업무 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Drafting the ingredient safety claims for the product label from the approved spec sheets",
       "ko": "승인된 사양서로 제품 라벨에 들어갈 성분 안전성 문구 작성하기"
      },
      {
       "t": "Drafting an internal sales-team FAQ from the approved product spec sheets",
       "ko": "승인된 제품 사양서로 영업팀 내부용 FAQ 작성하기",
       "ok": true
      },
      {
       "t": "Drafting the personal apology to an allergic customer, using facts from the approved spec sheets",
       "ko": "알레르기 반응을 겪은 고객에게 보낼 개인 사과문을 승인된 사양서 내용으로 작성하기"
      },
      {
       "t": "Brainstorming email subject lines for an internal shortlist before A/B testing",
       "ko": "A/B 테스트 전 내부 후보 목록용 이메일 제목 아이디어 내기",
       "ok": true
      },
      {
       "t": "Deciding which complaint-log customers get refunds, with no person reviewing",
       "ko": "불만 기록의 고객 중 누구에게 환불할지 사람 검토 없이 결정하기"
      }
     ],
     "explain": {
      "good": "내부 FAQ는 승인된 자료로 만드는 사내용 초안이라 언제든 고칠 수 있음. 제목 아이디어는 내부 후보 목록이고 A/B 테스트를 한 번 더 거침. 두 업무 모두 네 기준이 낮음.",
      "wrongs": [
       "<b>A:</b> 같은 사양서를 써도 결과물이 <b>외부 라벨</b>임. 인쇄된 안전성 문구는 되돌리기 어렵고 오류의 결과가 큼.",
       "<b>C:</b> 승인된 사양서를 써도 <b>개인 사과</b>는 관계와 공감 자체가 업무의 가치라 사람이 맡아야 함.",
       "<b>E:</b> 사람 검토 없는 최종 결정임. 고객에게 직접 영향을 주고 책임을 넘길 수 없음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "같은 자료를 써도 결과물이 어디에 쓰이는지를 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "6.2",
     "q": "A sales enablement lead, Omar, wants Claude to help build a product quiz for new hires. He has three files: the public product brochure, a pricing guide marked \"internal only, do not share externally,\" and a CRM export with client names and phone numbers. The quiz needs only product and pricing facts. Before uploading anything, Omar sorts the files by sensitivity. What is the MOST appropriate approach?",
     "ko": "영업 지원 리더 Omar가 신입 사원용 제품 퀴즈를 Claude와 함께 만들려 함. 파일은 세 개임. 공개된 제품 안내서, \"내부 전용, 외부 공유 금지\"로 표시된 가격 가이드, 고객 이름과 전화번호가 든 CRM 내보내기 파일임. 퀴즈에는 제품과 가격 정보만 필요함. Omar는 무엇이든 올리기 전에 파일을 민감도별로 나눔. 가장 적절한 방식은 무엇인가?",
     "opts": [
      {
       "t": "Use the brochure, check policy before adding the pricing guide, and leave the CRM export out entirely.",
       "ko": "안내서를 쓰고, 가격 가이드는 정책을 확인한 뒤 추가하며, CRM 파일은 아예 빼기",
       "ok": true
      },
      {
       "t": "Use the brochure and the pricing guide, and check policy before adding the CRM export to the chat.",
       "ko": "안내서와 가격 가이드를 쓰고, CRM 파일은 정책을 확인한 뒤 대화에 추가하기"
      },
      {
       "t": "Use the brochure, check policy before adding the pricing guide, and upload the CRM export in an incognito chat.",
       "ko": "안내서를 쓰고, 가격 가이드는 정책을 확인한 뒤 추가하며, CRM 파일은 시크릿 채팅에서 올리기"
      },
      {
       "t": "Upload all three files, since the quiz is only for internal staff and the files never leave the company.",
       "ko": "퀴즈는 내부 직원만 쓰고 파일이 회사 밖으로 나가지 않으니 세 파일 모두 올리기"
      }
     ],
     "explain": {
      "good": "공개 안내서는 초록 등급이라 그대로 씀. 내부 전용 가격 가이드는 노랑 등급이라 정책 확인 후 씀. CRM 파일의 고객 이름과 전화번호는 퀴즈에 필요 없으므로 아예 넣지 않음.",
      "wrongs": [
       "<b>B:</b> 정책 확인 대상이 <b>CRM 파일</b>로 바뀜. 가격 가이드는 확인 없이 쓰고, 필요 없는 고객 정보는 확인 후 넣으려 함.",
       "<b>C:</b> CRM 파일을 <b>시크릿 채팅</b>에서 올림. 시크릿 채팅은 기록만 제어하고, 필요 없는 고객 정보를 공유하는 것은 그대로임.",
       "<b>D:</b> \"내부용\"이라는 목적은 자료의 등급을 낮추지 않음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "퀴즈에 실제로 필요한 정보가 어느 파일에 있는지 따져 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "6.2",
     "multi": 2,
     "q": "A consultant at a strategy firm, Hannah, needs a summary of a client's confidential merger memo before a meeting. The memo holds no regulated data. Firm policy says confidential client material may be used only in approved workspaces and must not carry over into later conversations. Hannah works in claude.ai with Memory turned on, and she has not yet checked which workspaces are approved. Which TWO actions are appropriate? (Select TWO.)",
     "ko": "전략 컨설팅 회사의 컨설턴트 Hannah가 회의 전에 고객사의 기밀 합병 메모를 요약해야 함. 메모에 규제 대상 데이터는 없음. 회사 정책은 기밀 고객 자료를 승인된 워크스페이스에서만 쓰고 이후 대화로 이어지지 않게 하라고 정함. Hannah는 메모리를 켠 상태로 claude.ai를 쓰며, 어느 워크스페이스가 승인되었는지 아직 확인하지 않음. 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Once approval is confirmed, run the summary in a normal chat and tell Claude not to remember anything from it.",
       "ko": "승인이 확인되면 일반 대화에서 요약하고, Claude에게 그 내용을 기억하지 말라고 지시하기"
      },
      {
       "t": "Confirm that her current workspace is approved for this client's confidential material before uploading the memo.",
       "ko": "메모를 올리기 전에 지금 쓰는 워크스페이스가 이 고객의 기밀 자료에 승인되었는지 확인하기",
       "ok": true
      },
      {
       "t": "Once approval is confirmed, run the summary in an incognito chat and treat the memo as no longer retained anywhere.",
       "ko": "승인이 확인되면 시크릿 채팅에서 요약하고, 메모가 어디에도 보관되지 않는다고 여기기"
      },
      {
       "t": "Once approval is confirmed, run the summary in an incognito chat so it stays out of chat history and Memory.",
       "ko": "승인이 확인되면 대화 기록과 메모리에 남지 않도록 시크릿 채팅에서 요약하기",
       "ok": true
      },
      {
       "t": "Confirm that her personal account holds no firm history, then paste the memo there to keep the firm workspace clean.",
       "ko": "개인 계정에 회사 기록이 없는지 확인한 뒤, 회사 워크스페이스를 깨끗하게 두려고 메모를 거기에 붙여 넣기"
      }
     ],
     "explain": {
      "good": "먼저 이 자료를 지금 경로에서 써도 되는지 확인해야 함. 허용이 확인된 뒤에는 이후 대화로 이어지지 않아야 한다는 정책에 맞춰 시크릿 채팅으로 기록과 메모리에서 뺌.",
      "wrongs": [
       "<b>A:</b> 기억 통제 수단이 <b>Claude에게 한 지시</b>임. 지시는 메모리와 기록에 남는 것을 막는 설정이 아님.",
       "<b>C:</b> 시크릿 채팅의 효과를 <b>보관까지 없앤다</b>고 잘못 봄. 대화 기록과 메모리에서는 빠지지만 보관 정책은 그대로 적용됨.",
       "<b>E:</b> 개인 계정은 승인된 워크스페이스가 아님. 기밀 자료가 조직의 통제 밖으로 나감."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "허용 여부 확인과 기록 통제 중 무엇이 먼저인지, 각 설정이 실제로 무엇을 하는지 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "6.1",
     "q": "A project manager at an education technology company, Lucas, wants to use an internal \"Weekly Status Formatter\" Skill that the finance team built 18 months ago. The Skill's instructions tell Claude to read every file in the shared drive. The company updated its AI policy last quarter. Several other teams already use the Skill without complaint. What should Lucas do before turning the Skill on?",
     "ko": "에듀테크 회사의 프로젝트 관리자 Lucas가 재무팀이 18개월 전에 만든 사내 \"주간 현황 서식\" 스킬을 쓰려 함. 스킬 지침은 공유 드라이브의 모든 파일을 읽으라고 Claude에게 지시함. 회사는 지난 분기에 AI 정책을 개정함. 다른 팀 여러 곳이 이미 불만 없이 이 스킬을 쓰고 있음. Lucas는 스킬을 켜기 전에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Ask the finance team when the Skill was approved, and compare that with the policy in force when it was published.",
       "ko": "재무팀에 스킬이 언제 승인되었는지 묻고, 그 내용을 게시 당시의 정책과 대조하기"
      },
      {
       "t": "Ask the teams already using the Skill whether it works well, and turn it on if they report no problems.",
       "ko": "이미 쓰는 팀에 잘 작동하는지 묻고, 문제가 없다고 하면 켜기"
      },
      {
       "t": "Ask the finance team what the Skill reads and why, and compare that with the current AI policy.",
       "ko": "재무팀에 스킬이 무엇을 왜 읽는지 묻고, 그 내용을 현재 AI 정책과 대조하기",
       "ok": true
      },
      {
       "t": "Turn the Skill on, then compare what it reads and why with the current AI policy after the first weekly report.",
       "ko": "스킬을 켠 뒤, 첫 주간 보고서가 나오면 스킬이 무엇을 왜 읽는지 현재 AI 정책과 대조하기"
      }
     ],
     "explain": {
      "good": "사내 제작은 검증을 뜻하지 않음. 오래된 사내 스킬은 편의상 넓은 접근을 주었거나 옛 정책 기준일 수 있음. 공유 드라이브 전체를 읽는 이유를 만든 팀에 묻고, 지난 분기에 바뀐 현재 정책과 대조해야 함.",
      "wrongs": [
       "<b>A:</b> 대조 기준이 <b>게시 당시의 정책</b>임. 지난 분기에 정책이 바뀌었으므로 옛 승인은 지금의 준수를 보장하지 않음.",
       "<b>B:</b> 근거가 <b>다른 팀의 사용 경험</b>임. 불만이 없다는 것은 접근 범위의 검증이 아님.",
       "<b>D:</b> 대조 시점이 <b>켠 뒤</b>임. 스킬은 켜는 순간 대화의 접근 범위를 가지므로, 나중의 대조는 검토가 아님."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "18개월 전에 만들었다는 점과 지난 분기 정책 개정을 함께 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "6.3",
     "q": "A compliance coordinator in a regional bank's marketing department, Ruth, finishes her monthly review of Claude use. She finds two customer-data uploads through an entry point not approved for that data, because staff did not know which one was approved. She also finds a Skill enabled with no source check, since no check procedure exists, and a client report sent without its required review because of a deadline. No one meant harm. Which response BEST addresses these findings?",
     "ko": "지역 은행 마케팅 부서의 컴플라이언스 코디네이터 Ruth가 월간 Claude 사용 점검을 마침. 직원들이 어느 경로가 승인되었는지 몰라 고객 데이터를 승인되지 않은 경로로 두 번 올린 사실을 발견함. 확인 절차 자체가 없어 출처 확인 없이 켠 스킬도 있었고, 마감 때문에 필수 검토 없이 나간 고객 보고서도 있었음. 악의를 가진 사람은 없었음. 이 점검 결과에 가장 잘 맞는 대응은 무엇인가?",
     "opts": [
      {
       "t": "Point staff to the approved entry points, ask governance to add a Skill check to Project setup, and make report review non-skippable.",
       "ko": "직원에게 승인된 경로를 안내하고, 거버넌스 담당에게 프로젝트 설정에 스킬 확인 단계 추가를 요청하고, 보고서 검토를 건너뛸 수 없게 만들기",
       "ok": true
      },
      {
       "t": "Point staff to the approved entry points, recirculate the policy for signature, and remind staff to make report review a priority.",
       "ko": "직원에게 승인된 경로를 안내하고, 정책을 다시 배포해 서명받고, 보고서 검토를 우선하라고 당부하기"
      },
      {
       "t": "Point staff to the approved entry points, ask governance to add a Skill check, and report the staff involved to HR for discipline.",
       "ko": "직원에게 승인된 경로를 안내하고, 거버넌스 담당에게 스킬 확인 단계를 요청하고, 관련 직원을 징계를 위해 인사팀에 보고하기"
      },
      {
       "t": "Restrict Claude access to team managers until the next monthly review shows no further issues with uploads or Skills.",
       "ko": "다음 월간 점검에서 업로드나 스킬 문제가 없다고 확인될 때까지 Claude 사용을 팀장급으로 제한하기"
      }
     ],
     "explain": {
      "good": "세 사례는 원인이 각각 다르므로 수정도 달라야 함. 승인 경로를 몰라 생긴 업로드는 교육 공백이라 안내로 고치고, 절차가 없어 생긴 스킬 사용은 정책 공백이라 절차 추가를 요청함. 마감에 밀려 건너뛴 검토는 구조 문제라 건너뛸 수 없는 관문으로 바꿈.",
      "wrongs": [
       "<b>B:</b> 보고서 검토의 다음 조치가 <b>당부</b>임. 검토를 건너뛸 수 있는 구조가 그대로이고, 정책 재배포와 서명으로는 없는 스킬 확인 절차가 생기지 않음.",
       "<b>C:</b> 마지막 조치가 <b>징계</b>임. 악의 없는 이탈에 맞지 않고, 건너뛸 수 있는 보고서 검토 구조도 남음.",
       "<b>D:</b> 사용 범위를 줄이는 것은 원인을 고치지 않음. 모르는 경로, 없는 절차, 건너뛸 수 있는 검토가 그대로임."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "세 사례가 각각 무엇 때문에 생겼는지 원인을 나눠 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "6.3",
     "q": "A consultant at a small agency, Felix, used Claude heavily to gather material and draft sections of a market research report for a client. He checked every figure and quote against the original sources. The client contract does not mention AI tools, and the agency has no written disclosure rule. Felix is unsure whether to say anything about AI when he delivers the report. What is the MOST appropriate approach?",
     "ko": "소규모 에이전시의 컨설턴트 Felix가 고객사 시장 조사 보고서의 자료 수집과 일부 초안 작성에 Claude를 많이 씀. 모든 수치와 인용은 원자료와 대조해 확인함. 고객 계약서에는 AI 도구에 대한 내용이 없고, 에이전시에도 공개에 관한 규정이 없음. Felix는 보고서를 전달할 때 AI에 대해 말해야 할지 확신하지 못함. 가장 적절한 방식은 무엇인가?",
     "opts": [
      {
       "t": "Tell the client that AI tools helped prepare the report, and describe the source checks he carried out.",
       "ko": "AI 도구가 보고서 작성을 도왔다고 알리고, 직접 한 출처 확인 내용을 설명하기",
       "ok": true
      },
      {
       "t": "Tell the client that AI tools helped prepare the report only if the client asks, since the contract is silent.",
       "ko": "계약서에 내용이 없으니, 고객이 물을 때만 AI 도구가 보고서 작성을 도왔다고 알리기"
      },
      {
       "t": "Tell the client that he carried out source checks on the report, without mentioning the AI tools he used.",
       "ko": "보고서의 출처 확인을 했다는 사실만 알리고, 사용한 AI 도구는 언급하지 않기"
      },
      {
       "t": "Rewrite the AI-drafted sections by hand before delivery, so the question of disclosure no longer comes up.",
       "ko": "전달 전에 AI가 쓴 부분을 손으로 다시 써서 공개 문제가 생기지 않게 하기"
      }
     ],
     "explain": {
      "good": "공개 요구 여부가 불확실할 때는 숨기기보다 공개하는 것이 책임 있는 기본값임. 직접 한 확인 내용을 함께 밝히면 고객이 보고서를 얼마나 믿을지 판단하는 데 도움이 됨.",
      "wrongs": [
       "<b>B:</b> 공개 조건이 <b>고객이 물을 때만</b>임. 불확실할 때의 기본값은 먼저 공개하는 것임.",
       "<b>C:</b> 확인 사실만 알리고 <b>AI 사용은 숨김</b>. 사람이 확인했다는 사실이 공개를 대신하지 않음.",
       "<b>D:</b> 공개를 피하려고 작업을 다시 하는 것은 투명성 문제를 해결하지 않고 시간만 씀."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "공개 요구가 불확실할 때의 기본값이 무엇인지 떠올려 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "6.3",
     "multi": 2,
     "q": "The HR team at a retail chain wants Claude to score and rank 400 applications for store manager roles so that recruiters read only the top 50. No one will look at the other 350 applications. The HR director supports the plan but asks which safeguards matter most before the first hiring round begins. Which TWO safeguards should the team put in place? (Select TWO.)",
     "ko": "소매 체인의 인사팀이 매장 관리자 지원서 400건을 Claude로 점수 매기고 순위를 정해, 채용 담당자가 상위 50건만 읽게 하려 함. 나머지 350건은 아무도 보지 않음. 인사 이사는 계획을 지지하지만 첫 채용 전형 전에 어떤 안전장치가 가장 중요한지 물음. 팀이 갖춰야 할 안전장치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Have Claude review the shortlist and a sample of the screened-out applications, and flag any it scored with low confidence.",
       "ko": "Claude가 후보 목록과 탈락 지원서 일부를 다시 보고, 확신이 낮게 점수 매긴 건을 표시하게 하기"
      },
      {
       "t": "Compare scores across applicant groups to check whether any group is ranked lower for reasons unrelated to the job.",
       "ko": "지원자 집단별 점수를 비교해 직무와 관계없는 이유로 순위가 낮은 집단이 있는지 확인하기",
       "ok": true
      },
      {
       "t": "Ask Claude to compare scores across applicant groups and confirm whether the ranking treats every group fairly.",
       "ko": "Claude에게 지원자 집단별 점수를 비교하게 하고 순위가 모든 집단을 공정하게 대하는지 확인받기"
      },
      {
       "t": "Have the hiring manager review the shortlist and a sample of the screened-out applications before any decision.",
       "ko": "결정 전에 채용 관리자가 후보 목록과 탈락 지원서 일부를 검토하게 하기",
       "ok": true
      },
      {
       "t": "Run the ranking on the most capable model available so the scores are accurate enough to need no group comparison.",
       "ko": "가장 성능 좋은 모델로 순위를 매겨 집단별 비교가 필요 없을 만큼 정확하게 만들기"
      }
     ],
     "explain": {
      "good": "탈락자를 아무도 보지 않는 자동 선별에서 가장 직접적인 우려는 감지되지 않는 편향임. 그래서 선택 책임자가 탈락 결과까지 표본으로 보고, 집단별 결과를 사람이 직접 비교해야 함.",
      "wrongs": [
       "<b>A:</b> 검토하는 주체가 <b>Claude</b>이고 기준이 <b>확신도</b>임. 같은 모델의 자기 평가는 정확성의 근거가 아님.",
       "<b>C:</b> 공정성을 확인하는 주체가 <b>Claude</b>임. 같은 모델의 자기 평가는 공정성의 근거가 아님.",
       "<b>E:</b> 모델 성능은 프롬프트나 기준에서 생기는 편향을 없애지 못함. 집단별 비교는 그대로 필요함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "아무도 보지 않는 350건에서 어떤 문제가 생겨도 발견되지 않는지 생각해 볼 것."
    }
   ]
  }
 ]
};
