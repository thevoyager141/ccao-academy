/* PART 03: 작업 정의와 프롬프트 (D1, 15%) */
window.CCAO.p1 = {
 "id": "p1",
 "lessons": [
  {
   "id": "p2c1",
   "ch": "CH 1",
   "obj": "1.1",
   "title": "프롬프트 다섯 요소와 요청 작성",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 01 · 작업 정의와 프롬프트",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D1 작업 정의와 프롬프트<span class=\"en\">(Task Definition and Prompting)</span></li>\n        <li>주제: Claude에게 일을 맡기는 요청의 설계, 큰 작업의 단계 나누기, 결과가 약할 때 원인을 찾아 고치기</li>\n        <li>출제 비중: 15%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[프롬프트 다섯 요소와 요청 작성|p2c1]]</td><td>프롬프트 작성<span class=\"en\">(Prompt Construction)</span></td></tr>\n        <tr><td>CH 2</td><td>[[복잡한 요청의 작업 분해|p2c2]]</td><td>작업 분해와 순서<span class=\"en\">(Task Decomposition and Sequencing)</span></td></tr>\n        <tr><td>CH 3</td><td>[[작업 유형별 프롬프트 전략|p2c4]]</td><td>작업 분해와 순서<span class=\"en\">(Task Decomposition and Sequencing)</span></td></tr>\n        <tr><td>CH 4</td><td>[[진단 기반 반복 수정|p2c3]]</td><td>프롬프트 진단과 반복 수정<span class=\"en\">(Prompt Diagnosis and Iteration)</span></td></tr>\n        <tr><td>CH 5</td><td>[[약한 결과의 원인 진단과 수정|p7c1]]</td><td>프롬프트 진단과 반복 수정<span class=\"en\">(Prompt Diagnosis and Iteration)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황: 실무자의 요청과 돌아온 결과. 결과의 증상 예\n          <ul>\n            <li>너무 일반적인 답</li>\n            <li>다른 질문에 대한 답</li>\n            <li>길고 딱딱한 글</li>\n            <li>이상한 숫자</li>\n            <li>비슷비슷한 아이디어</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>가장 적절한 다음 조치는?<span class=\"en\">(What is the MOST appropriate next step?)</span></li>\n            <li>가장 효과적인 수정은?<span class=\"en\">(Which revision would be MOST effective?)</span></li>\n            <li>먼저 할 일은?<span class=\"en\">(What should they do FIRST?)</span></li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>모델 교체</li>\n            <li>같은 요청 반복</li>\n            <li>\"더 잘해 줘\" 같은 막연한 요구</li>\n            <li>프롬프트 전면 재작성</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/prompting-task-execution\" target=\"_blank\" rel=\"noopener\">모듈 2 프롬프트 작성과 작업 실행<span class=\"en\">(Prompting &amp; Task Execution)</span> ↗</a>, <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/troubleshooting-optimization\" target=\"_blank\" rel=\"noopener\">모듈 7 문제 해결과 최적화<span class=\"en\">(Troubleshooting &amp; Optimization)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 ③ 요청 작성 단계. 여기서 나온 결과물은 [[PART 02 결과 평가와 품질 관리|part:p2]]의 검토 대상</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "프롬프트(prompt): Claude에게 보내는 요청 전체",
     "html": "<h4>① 프롬프트에 들어가는 것</h4>\n      <ul>\n        <li>입력창에 쓰는 지시 문장</li>\n        <li>함께 붙여넣거나 첨부한 자료</li>\n        <li>원하는 결과 형태에 대한 설명</li>\n      </ul>\n      <h4>② 다섯 요소(component stack)</h4>\n      <ul>\n        <li>공식 준비 강좌가 제시하는 프롬프트 구성 요소 다섯 가지</li>\n        <li>쓸 때는 점검 목록, 결과가 나쁠 때는 빠진 요소를 찾는 기준</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>요소</th><th>정하는 것</th><th>예시 문장</th></tr>\n        <tr><td>역할(Role)</td><td>이 작업에서 Claude가 맡을 입장. 답의 어휘 수준, 분석 깊이, 전제가 달라짐</td><td>\"B2B 소프트웨어 회사의 콘텐츠 마케팅 담당자 입장에서 검토해 줘.\"</td></tr>\n        <tr><td>맥락(Context)</td><td>Claude가 스스로 알 수 없는 배경. 대상 독자, 상황, 이전 결정, 원자료</td><td>\"독자는 중소기업 인사 담당자야. 지난 웨비나 질문의 절반 이상이 도입 비용에 관한 것이었어.\"</td></tr>\n        <tr><td>작업(Task)</td><td>하나의 분명한 동사로 표현한 행동. 요약, 비교, 작성, 식별 등</td><td>\"첨부한 세 안을 비용, 일정, 위험 기준으로 비교해 줘.\"</td></tr>\n        <tr><td>제약(Constraints)</td><td>길이, 어조, 포함·제외 범위, 피할 것</td><td>\"800자 이내. 경쟁사 실명과 과장 표현은 빼 줘.\"</td></tr>\n        <tr><td>출력 형식(output format)</td><td>결과의 형태. 표, 글머리표, 3문단 메모, 이메일 초안 등</td><td>\"항목, 현황, 다음 조치 3열 표로 정리해 줘.\"</td></tr>\n      </table></div>\n      <ul>\n        <li>예시 문장 다섯 개는 한 프롬프트 안에 함께 들어가는 문장. 요소마다 한두 문장이면 충분</li>\n      </ul>\n      <h4>③ 요소별 판단 기준</h4>\n      <ul>\n        <li>맥락: 가장 자주 빠지는 요소. 작성자는 이미 알고 있어서 쓸 필요를 못 느낌</li>\n        <li>작업: 동사가 모호하면(\"이 자료 좀 봐 줘\") Claude가 요약할지, 평가할지, 고쳐 쓸지 추측</li>\n        <li>제약: 결과를 큰 편집 없이 바로 쓰게 만드는 경계</li>\n        <li>출력 형식: 처음부터 밝히면 \"표로 다시 정리해 줘\" 같은 수정 요청이 한 번 줄어듦</li>\n        <li>역할: 다른 요소를 대신하지 못함. \"10년 차 마케터로서 써 줘\"만 있고 독자와 목적이 없으면 결과는 여전히 일반론</li>\n      </ul>\n      <h4>④ 요청에 따라 필요한 요소</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>요청</th><th>필요한 요소</th></tr>\n        <tr><td>본인이 빠르게 확인하는 간단한 질문</td><td>작업 하나. 필요하면 제약 하나</td></tr>\n        <tr><td>고객에게 나갈 결과물, 임원 보고 자료</td><td>다섯 요소 모두. 수정 횟수가 줄어듦</td></tr>\n      </table></div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 간단한 질문</span>'리텐션율'과 '재구매율'의 차이를 두 문장으로 설명해 줘.</div>\n      <ul>\n        <li>시험이 묻는 것: 요청마다 어떤 요소가 필요한지 알아보는 판단</li>\n      </ul>\n      <h4>⑤ 맥락 공백(context gap)</h4>\n      <ul>\n        <li>작성자의 머릿속이나 Claude와 연결되지 않은 시스템에만 있는 정보</li>\n        <li>처음 쓰는 사용자의 프롬프트가 일반적인 결과를 내는 가장 흔한 원인</li>\n        <li>Claude는 사용자의 받은편지함, 조직도, 지난 회의 내용을 스스로 볼 수 없음</li>\n        <li>커넥터로 Google Drive, Gmail 같은 서비스를 연결하면 허용된 범위 안에서 볼 수 있음 ([[PART 05 CH 2|p5c2]])</li>\n        <li>연결되지 않은 정보는 프롬프트에 직접 쓰거나 파일로 첨부</li>\n        <li>매번 같은 배경을 붙여넣는다면 프로젝트 지침(Project instructions)이나 지식 기반으로 옮길 때 ([[PART 05 CH 1|p5c1]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "약한 프롬프트와 강한 프롬프트 비교",
     "html": "<h4>① 업무 문서 예: 신제품 보도자료</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 수정 전 프롬프트</span>신제품 출시 보도자료 써 줘.</div>\n      <ul>\n        <li>빠진 요소\n          <ul>\n            <li>맥락: 어떤 제품인지, 무엇이 새로운지, 누가 읽는지</li>\n            <li>제약: 분량, 피할 표현</li>\n            <li>출력 형식: 보도자료 구성</li>\n          </ul>\n        </li>\n        <li>예상 결과: 어느 회사 제품에나 붙일 수 있는 일반적인 보도자료. 제품 특징과 수치를 Claude가 그럴듯하게 지어낼 가능성</li>\n        <li>환각(hallucination): 사실이 아닌 내용을 사실처럼 지어낸 결과 ([[PART 02 CH 2|p3c2]])</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 수정 후 프롬프트</span>[역할] 생활가전 브랜드의 홍보 담당자 입장에서 써 줘.\n[맥락] 우리 회사는 11월 3일 음식물 처리기 '그린박스 2'를 출시해. 첨부한 제품 사양서와 출시 기획안이 근거 자료야. 독자는 생활·가전 담당 기자야. 기획안이 정한 핵심 메시지는 전작 대비 소음 감소야.\n[작업] 첨부 자료만 근거로 출시 보도자료 초안을 써 줘.\n[제약] 1,200자 이내. 첨부 자료에 없는 수치와 인용문은 만들지 마. 경쟁사 실명과 \"업계 최초\" 같은 최상급 표현은 쓰지 마.\n[출력 형식] 제목 1줄, 부제 1줄, 본문 4문단, 회사 소개 1문단 순서로.</div>\n      <ul>\n        <li>대괄호 머리표는 설명용 표시. 실제 프롬프트에서는 빼고 문장으로 이어 써도 됨</li>\n        <li>맥락에서 첨부 자료를 근거로 지정하면 Claude가 참고할 범위가 정해짐</li>\n        <li>\"자료에 없는 수치 금지\" 제약: 지어낸 수치를 줄이고, 결과를 원자료와 대조하기 쉽게 만듦</li>\n      </ul>\n      <h4>② 데이터 작업 예: 거래처 목록 정리</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 수정 전 프롬프트</span>첨부한 거래처 엑셀 파일에서 중복 정리해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 수정 후 프롬프트</span>[맥락] 첨부 파일은 영업팀 거래처 목록 2,300행이야. 같은 회사가 '(주)한빛상사', '한빛상사 주식회사'처럼 다르게 입력된 경우가 많아. 정리 결과는 다음 달 고객 관리 시스템 이전에 쓸 거야.\n[작업] 같은 회사로 보이는 행을 찾아 하나의 표준 이름으로 통일해 줘.\n[제약] 원본 열은 수정하지 말고 \"표준 거래처명\" 열을 새로 추가해 줘. 같은 회사인지 애매한 쌍은 합치지 말고 따로 표시해 줘. 정리 작업은 코드 실행으로 해 줘.\n[출력 형식] 정리된 엑셀 파일 1개와 \"합친 이름 / 표준 이름 / 판단 근거\" 3열 표.</div>\n      <ul>\n        <li>데이터 작업도 같은 다섯 요소. 이 예는 역할 생략</li>\n        <li>바로 쓸 수 있는 결과인지는 제약(원본 보존, 애매한 경우 처리)과 출력 형식(파일, 대조표)이 결정</li>\n        <li>코드 실행: Claude가 계산과 데이터 정리를 실제로 실행하는 기능. 중복 제거와 계산은 글로 답하는 것보다 정확 ([[PART 03 CH 1|p1c1]])</li>\n      </ul>\n      <h4>③ 요청처럼 보이지만 효과가 없는 문구</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 효과 없는 문구</span>전문적이고 세련되게, 임팩트 있게 써 줘.</div>\n      <ul>\n        <li>어느 요소의 조건도 정하지 않음. 누구에게 전문적인지, 어떤 어조가 세련된 것인지 Claude가 추측</li>\n        <li>공식 준비 강좌의 연습 문제도 이런 문구를 다섯 요소 어디에도 속하지 않는 조각으로 분류</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 바꿔 쓴 문구</span>독자는 재무 담당 임원이야. 결론을 첫 문장에 두고, 수치마다 출처를 괄호로 붙여 줘.</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "요청 상황별 필요 요소",
     "html": "__MAP:prompt__\n      <h4>① 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>용어 뜻이나 간단한 사실을 본인이 빠르게 확인</td><td>작업 하나. 필요하면 제약 하나</td><td>짧은 답이면 충분. 요소를 다 채우면 시간만 더 듦</td></tr>\n        <tr><td>고객, 임원, 외부에 나갈 결과물</td><td>다섯 요소 모두</td><td>수정 횟수를 줄이고 바로 쓸 수 있는 결과</td></tr>\n        <tr><td>결과가 어느 회사에나 맞을 법한 일반론</td><td>맥락 보강. 독자, 상황, 원자료</td><td>Claude가 추론할 수 없는 배경이 빠진 상태</td></tr>\n        <tr><td>요약을 원했는데 평가를 해 옴</td><td>작업 동사를 분명하게</td><td>동사가 모호하면 Claude가 행동을 추측</td></tr>\n        <tr><td>내용은 맞는데 길이, 어조, 형태가 안 맞음</td><td>제약과 출력 형식 추가</td><td>내용 요소는 이미 충분</td></tr>\n        <tr><td>사내 시스템에 있는 정보가 필요</td><td>자료 첨부 또는 승인된 커넥터 연결</td><td>Claude는 연결되지 않은 정보를 볼 수 없음</td></tr>\n      </table></div>\n      <h4>② 작성 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 목적 확인<small>결과를 누가 어디에 쓰는가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 필요한 요소 고르기<small>간단한 질문인가, 중요한 결과물인가</small></span><span class=\"ar\">→</span><span class=\"nd hot\">③ 요소 채우기<small>맥락과 작업 동사부터</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 빠진 요소 점검<small>다섯 요소와 대조</small></span></div>\n      <ul>\n        <li>③에서 가장 많이 빠지는 요소: 맥락</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 결과가 일반적이라는 이유로 상위 모델로 변경</p><p><b>틀린 이유</b> 원인이 맥락 공백이면 모델을 바꿔도 같은 일반론</p><p class=\"mo\"><b>맞는 선택</b> 독자, 상황, 원자료 같은 맥락 추가</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 프롬프트를 여러 번 실행해 나은 것 고르기</p><p><b>틀린 이유</b> 요청에 빠진 정보는 어느 결과에도 없음</p><p class=\"mo\"><b>맞는 선택</b> 빠진 요소를 찾아 채우기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"더 전문적으로\", \"더 잘\" 같은 문구 추가</p><p><b>틀린 이유</b> 어느 요소도 구체화하지 않아 Claude가 무엇을 바꿀지 추측</p><p class=\"mo\"><b>맞는 선택</b> 독자, 어조, 형식을 구체적으로 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 모든 질문에 다섯 요소를 전부 작성</p><p><b>틀린 이유</b> 본인이 빠르게 확인하는 간단한 질문에는 시간만 더 듦</p><p class=\"mo\"><b>맞는 선택</b> 간단한 질문은 작업 하나, 필요하면 제약 하나</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 역할만 지정하고 독자와 목적 생략</p><p><b>틀린 이유</b> 역할은 맥락을 대신하지 못해 결과가 여전히 일반론</p><p class=\"mo\"><b>맞는 선택</b> 독자와 목적을 맥락에 명시</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Generic welcome email",
     "ts": "1.1",
     "q": "An HR coordinator at a logistics company types, \"Write a welcome email for new hires.\" Claude returns a polished but generic email that praises \"our exciting culture\" and describes a first-week orientation the company does not run. The email goes to twelve warehouse staff who start Monday on the early shift. Their actual first day is a safety briefing followed by forklift training with a named supervisor. What is the MOST effective next step?",
     "ko": "물류 회사의 인사 담당자가 \"신규 입사자 환영 이메일을 써 줘\"라고 입력함. Claude는 문장은 매끄럽지만 일반적인 이메일을 돌려줌. 이메일은 \"활기찬 조직 문화\"를 칭찬하고, 회사가 운영하지 않는 첫 주 오리엔테이션을 소개함. 이 이메일은 월요일 아침 조로 출근하는 물류센터 직원 12명에게 보냄. 이들의 실제 첫날 일정은 안전 교육과 담당 감독자가 진행하는 지게차 교육임. 가장 효과적인 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Tell Claude who the new hires are and what their actual first day involves, and ask for a short, plain email.",
       "ko": "신규 입사자가 누구인지와 첫날 실제로 하는 일을 Claude에게 알려 주고, 짧고 쉬운 이메일을 요청하기",
       "ok": true
      },
      {
       "t": "Ask Claude to work out who the new hires are and what their first day likely involves, and ask for a short, plain email.",
       "ko": "신규 입사자가 누구인지와 첫날 할 법한 일을 Claude가 추론하게 하고, 짧고 쉬운 이메일을 요청하기"
      },
      {
       "t": "Tell Claude to delete the orientation paragraph and keep the rest of the email, and ask for a short, plain version.",
       "ko": "오리엔테이션 문단만 지우고 나머지는 그대로 두라고 Claude에게 말하고, 짧고 쉬운 버전을 요청하기"
      },
      {
       "t": "Tell Claude to act as a senior HR partner at a logistics firm, and ask for a short, plain email for the new hires.",
       "ko": "물류 회사의 선임 인사 담당자 역할을 Claude에게 맡기고, 신규 입사자용 짧고 쉬운 이메일을 요청하기"
      }
     ],
     "explain": {
      "good": "결과가 일반적이고 운영하지 않는 오리엔테이션까지 들어간 원인은 맥락 공백임. 입사자가 누구인지와 첫날 실제 일정(안전 교육, 지게차 교육)은 담당자만 아는 정보라서 프롬프트에 직접 넣어야 함. 이 정보를 주면 Claude가 내용을 추측해서 채울 필요가 없어짐.",
      "wrongs": [
       "<b>B:</b> 정보를 채우는 주체가 <b>Claude의 추론</b>임. Claude는 이 회사의 첫날 일정을 알 수 없어서 없는 행사를 다시 지어낼 수 있음.",
       "<b>C:</b> 고치는 범위가 <b>눈에 띈 오류 한 문단</b>뿐임. 오리엔테이션 문단을 지워도 나머지는 여전히 어느 회사에나 맞는 일반론임.",
       "<b>D:</b> 추가한 것이 <b>역할</b>뿐임. 역할은 맥락을 대신하지 못해서 입사자와 첫날 일정은 여전히 빠져 있음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "잘못 들어간 오리엔테이션은 Claude가 무엇을 몰라서 생겼는지, 그 정보를 누가 가지고 있는지 생각할 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "입사자와 첫날 일정에 관한 정보가 담당자에게만 있고 프롬프트에는 없었기 때문임",
        "ok": true
       },
       {
        "t": "역할을 정해 주면 Claude가 회사 사정을 스스로 추론할 수 있기 때문임"
       },
       {
        "t": "틀린 문단만 지우면 나머지 내용은 그대로 써도 되기 때문임"
       },
       {
        "t": "Claude가 일반적인 회사의 첫날 일정을 잘 알고 있기 때문임"
       }
      ],
      "explain": "일반적인 결과와 지어낸 내용의 원인은 Claude가 알 수 없는 배경이 빠진 맥락 공백임. 원인이 정보 부족이면 해결도 담당자가 정보를 직접 주는 것임."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Vague request verb",
     "ts": "1.1",
     "q": "Dana, a marketing manager at a payroll software company, pastes the text of three competitor landing pages and writes, \"Take a look at these and share your thoughts.\" Claude returns a tidy summary of each page. What Dana actually needed was a list of customer pain points that none of the three pages address, so her team can build its next campaign around those gaps. What is the BEST revision to the prompt?",
     "ko": "급여 관리 소프트웨어 회사의 마케팅 매니저 다나가 경쟁사 랜딩 페이지 세 개의 본문을 붙여 넣고 \"이것들 좀 보고 생각을 알려 줘\"라고 씀. Claude는 페이지마다 깔끔한 요약을 돌려줌. 다나에게 실제로 필요했던 것은 세 페이지 어디에서도 다루지 않는 고객의 불편 목록임. 팀은 이 빈틈을 중심으로 다음 캠페인을 만들 계획임. 프롬프트를 가장 잘 고친 것은 무엇인가?",
     "opts": [
      {
       "t": "Rewrite the request so it names one action: list customer pain points that none of the three pages address.",
       "ko": "요청에 할 일 하나를 분명히 적기: 세 페이지 어디에서도 다루지 않는 고객의 불편을 목록으로 뽑을 것",
       "ok": true
      },
      {
       "t": "Rewrite the request so it names one action: summarize each of the three pages again in more detail.",
       "ko": "요청에 할 일 하나를 분명히 적기: 세 페이지를 각각 더 자세히 다시 요약할 것"
      },
      {
       "t": "Rewrite the request so it names a role: respond as a senior brand strategist reviewing the three pages.",
       "ko": "요청에 역할을 분명히 적기: 세 페이지를 검토하는 선임 브랜드 전략가 입장에서 답할 것"
      },
      {
       "t": "Keep the request exactly as written and paste two more competitor pages so Claude has a broader sample to review.",
       "ko": "요청은 그대로 두고 경쟁사 페이지 두 개를 더 붙여 넣어 Claude가 볼 자료를 늘리기"
      }
     ],
     "explain": {
      "good": "\"보고 생각을 알려 줘\"는 할 일을 정하지 않은 모호한 동사라서 Claude가 요약을 골랐음. 다나에게 필요한 일은 세 페이지가 모두 다루지 않는 고객 불편을 찾는 것이므로, 그 행동을 동사 하나로 분명히 적으면 바로 해결됨.",
      "wrongs": [
       "<b>B:</b> 동사는 분명해졌지만 고른 행동이 <b>요약</b>임. 더 자세한 요약을 받아도 세 페이지에 없는 불편은 다나가 직접 찾아야 함.",
       "<b>C:</b> 분명히 적은 것이 <b>역할</b>임. 역할이 바뀌어도 무엇을 해야 하는지는 여전히 정해지지 않음.",
       "<b>D:</b> 자료를 늘려도 할 일이 모호한 상태는 그대로라서 요약이 다섯 개로 늘어날 뿐임."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "Claude가 일을 잘못한 것인지, 무슨 일을 해야 하는지 몰랐던 것인지 구분할 것."
    }
   ]
  },
  {
   "id": "p2c2",
   "ch": "CH 2",
   "obj": "1.2",
   "title": "복잡한 요청의 작업 분해",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "작업 분해(task decomposition): 여러 단계가 섞인 요청을 순서 있는 단계로 나눠 하나씩 실행하는 방법",
     "html": "<h4>① 쓰는 때</h4>\n      <ul>\n        <li>기능이나 설정이 아닌 요청 방식. 한 번에 보낼 요청을 여러 번으로 나눠 순서대로 보냄</li>\n        <li>한 문장 안에 기준 정하기, 적용하기, 비교하기, 추천하기처럼 성격이 다른 일이 둘 이상 들어 있을 때</li>\n      </ul>\n      <h4>② 한 프롬프트에 몰아넣을 때의 문제</h4>\n      <ul>\n        <li>모든 단계가 얕아짐: 단계마다 들어가는 분석이 줄어듦</li>\n        <li>판단 과정이 안 보임: 추천만 나오고 어떤 기준으로 판단했는지 확인 불가</li>\n        <li>오류를 늦게 발견: 첫 단계의 기준이 틀려도 최종 추천을 받은 뒤에야 알게 됨</li>\n      </ul>\n      <h4>③ 나눴을 때 달라지는 점</h4>\n      <ul>\n        <li>중간 결과(intermediate output)를 사람이 확인. 기준이 틀리면 점수를 매기기 전에 바로잡음</li>\n        <li>감사 가능성(auditability): 결론에 이른 과정을 단계별로 되짚어 볼 수 있는 성질. \"왜 이 업체인가\"라는 질문에 단계별 근거 제시 가능</li>\n      </ul>\n      <h4>④ 예시: 연말 고객 행사 대행사 선정</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 나누기 전 프롬프트</span>첨부한 제안서 4건을 검토해서 연말 고객 행사 대행사로 어디가 가장 좋은지 추천해 줘.</div>\n      <ul>\n        <li>기준, 점수, 장단점, 추천이 한 문장에 섞임. 추천은 나오지만 근거 확인이 어려움</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 나눈 후 프롬프트 (순서대로 보냄)</span>1단계 · 기준 도출\n첨부한 행사 요구 사항 문서를 근거로 대행사 평가 기준과 가중치를 표로 제안해 줘. 제안서 평가는 아직 하지 마.\n\n(담당자가 기준표를 확인하고 \"300명 이상 행사 운영 경험\" 기준을 추가함)\n\n2단계 · 점수화\n확정된 기준표로 제안서 4건에 각각 점수를 매겨 줘. 점수마다 근거가 된 제안서 문장을 함께 표시해 줘.\n\n3단계 · 장단점 정리\n상위 2개 업체의 장단점을 비용, 일정, 위험 측면에서 비교해 줘.\n\n4단계 · 추천\n1~3단계 결과만 근거로 1개 업체를 추천하고, 추천 이유 3가지와 남은 위험 1가지를 써 줘.</div>\n      <ul>\n        <li>공식 준비 강좌의 공급업체 평가 예와 같은 순서: 기준 도출 → 점수화 → 장단점(trade-off) → 추천</li>\n        <li>가장 중요한 절차: 1단계 뒤 사람의 기준 확인. 기준이 틀리면 이후 모든 점수가 함께 틀림</li>\n        <li>추천을 먼저 받고 근거를 나중에 요청하면 근거가 이미 정해진 결론에 맞춰짐</li>\n      </ul>\n      <h4>⑤ 단계별 프롬프트 작성 방법</h4>\n      <ul>\n        <li>이번 단계의 범위만 요청하고 다음 단계는 아직 하지 말라고 밝힘. 예: 1단계의 \"제안서 평가는 아직 하지 마\"</li>\n        <li>중간 결과는 표처럼 확인하기 쉬운 형태로 받음</li>\n        <li>다음 요청에서 앞 결과를 이름으로 지칭(\"확정된 기준표로\"). 근거가 분명해짐</li>\n        <li>사람이 중간 결과를 고쳤다면 그 수정 내용을 다음 요청에 적음. Claude는 담당자가 머릿속으로 바꾼 내용을 모름</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "공유 기반(shared foundation): 여러 결과물이 함께 근거로 삼는 중간 결과",
     "html": "<h4>① 쓰는 때</h4>\n      <ul>\n        <li>하나의 원문에서 여러 결과물을 만들 때</li>\n        <li>모든 결과물이 함께 쓰는 내용을 먼저 뽑고, 원문과 대조해 확인한 뒤 결과물 작성</li>\n      </ul>\n      <h4>② 예시: 개정 재택근무 규정으로 결과물 세 개 만들기</h4>\n      <div class=\"flow\"><span class=\"nd\">① 변경 사항 추출<small>개정 규정 → 변경 목록</small></span><span class=\"ar\">→</span><span class=\"nd hot\">② 추출 검증<small>담당자가 원문과 대조</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 결과물 작성<small>전사 공지 · 자주 묻는 질문 · 임원 브리핑</small></span></div>\n      <ul>\n        <li>③의 세 결과물은 모두 ①의 목록이 근거. ②를 건너뛰면 ①의 오독이 세 결과물에 그대로 들어감</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 1단계 프롬프트</span>첨부한 개정 재택근무 규정과 기존 규정을 비교해서 바뀐 조항만 목록으로 정리해 줘.\n\"조항 번호 / 기존 내용 / 변경 내용 / 적용 시작일\" 4열 표로 써 줘.\n원문에 근거가 없는 해석은 쓰지 말고, 해석이 필요한 조항은 \"확인 필요\"로 표시해 줘.</div>\n      <ul>\n        <li>담당자는 이 표를 원문과 대조한 뒤 공지, 자주 묻는 질문(FAQ), 브리핑 작성을 요청</li>\n        <li>세 결과물을 각각 다른 대화에서 원문부터 만들면 같은 조항을 서로 다르게 해석한 문서 세 개가 나올 가능성</li>\n        <li>공유 기반 검증은 한 번이면 충분. 검증하지 않은 오류는 결과물 수만큼 고쳐야 함</li>\n        <li>규정, 안전, 재무처럼 틀렸을 때 영향이 큰 원문일수록 이 검증을 먼저</li>\n      </ul>\n      <h4>③ 한 대화로 이어 갈지, 대화를 나눌지</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>다음 단계가 앞 단계 결과를 써야 함. 예: 기준 → 점수</td><td>한 대화에서 이어서 진행</td><td>각 단계가 이전 결과를 볼 수 있음</td></tr>\n        <tr><td>서로 독립된 작업. 예: 다른 제품의 별개 보고서</td><td>별도 대화</td><td>서로의 내용이 섞이지 않음</td></tr>\n        <tr><td>대화가 길어져 초반 지시를 잘 따르지 않음</td><td>결정 사항과 중간 결과를 요약해 새 대화에서 이어 감</td><td>컨텍스트 윈도우가 차면 앞부분이 요약되어 초반 지시가 약해질 수 있음 ([[PART 03 CH 4|p1c4]])</td></tr>\n        <tr><td>단계가 여러 날, 여러 대화에 걸침</td><td>프로젝트에서 진행. 확인한 중간 결과(기준표, 추출 목록)를 지식 기반에 올리고 단계마다 새 대화</td><td>프로젝트 지침과 지식 기반은 모든 대화에 적용되지만, 대화끼리 내용은 자동으로 공유되지 않음</td></tr>\n      </table></div>\n      <ul>\n        <li>새 대화로 옮길 때는 확인을 마친 중간 결과(기준표, 추출 목록)를 함께 가져감</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "작업 분해 판단 기준",
     "html": "__MAP:prompt__\n      <h4>① 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>한 문장에 기준 설정, 적용, 비교, 추천이 함께 들어 있음</td><td>단계로 나눠 순서대로 실행</td><td>단계별 결과를 확인할 수 있고, 기준 오류를 점수화 전에 잡음</td></tr>\n        <tr><td>여러 후보(업체, 기획안, 도구)를 평가해 하나를 고름</td><td>기준 → 점수 → 장단점 → 추천</td><td>공통 기준이 있어야 후보끼리 비교 가능</td></tr>\n        <tr><td>한 원문에서 여러 결과물(공지, 자주 묻는 질문, 브리핑)을 만듦</td><td>공통 내용 추출 → 검증 → 결과물 작성</td><td>오독이 모든 결과물로 퍼지는 것을 막음</td></tr>\n        <tr><td>단계가 앞 결과에 의존</td><td>같은 대화에서 진행</td><td>이전 결과를 이어서 씀</td></tr>\n        <tr><td>단계가 서로 독립적이거나 대화가 너무 길어짐</td><td>새 대화. 필요하면 요약과 중간 결과를 가져감</td><td>내용 섞임과 초반 지시 약화를 피함</td></tr>\n        <tr><td>요청 한 번으로 끝날 짧은 작업. 예: 문장 다듬기</td><td>나누지 않음</td><td>단계가 하나뿐이면 나눌 이유가 없음</td></tr>\n      </table></div>\n      <h4>② 분해 설계 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 단계 나열<small>요청에 숨은 동사 찾기</small></span><span class=\"ar\">→</span><span class=\"nd\">② 순서 정하기<small>무엇이 무엇의 근거인가</small></span><span class=\"ar\">→</span><span class=\"nd hot\">③ 확인 지점 넣기<small>기준·추출 뒤 사람 확인</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 대화 운영 결정<small>이어 갈지, 나눌지</small></span></div>\n      <ul>\n        <li>확인 지점의 위치: 다음 단계들이 근거로 쓰는 결과 바로 뒤</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 추천부터 받고 근거를 나중에 요청</p><p><b>틀린 이유</b> 근거가 이미 정해진 결론에 맞춰짐</p><p class=\"mo\"><b>맞는 선택</b> 기준 → 점수 → 장단점 → 추천 순서</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 후보마다 별도 대화에서 따로 평가</p><p><b>틀린 이유</b> 공통 기준이 없어 점수끼리 비교 불가</p><p class=\"mo\"><b>맞는 선택</b> 한 대화에서 같은 기준표로 모든 후보 평가</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 공통 추출을 확인하기 전에 결과물부터 작성</p><p><b>틀린 이유</b> 같은 오류가 모든 결과물에 들어감</p><p class=\"mo\"><b>맞는 선택</b> 추출 목록을 원문과 대조한 뒤 결과물 작성</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 모든 단계를 아주 상세한 프롬프트 하나에 넣음</p><p><b>틀린 이유</b> 프롬프트가 길어져도 단계별 확인 지점은 생기지 않음</p><p class=\"mo\"><b>맞는 선택</b> 단계를 나눠 순서대로 요청</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 앞 결과에 의존하는 단계를 매번 빈 새 대화에서 시작</p><p><b>틀린 이유</b> 이전 결과를 볼 수 없음</p><p class=\"mo\"><b>맞는 선택</b> 같은 대화에서 이어 가거나 확인한 중간 결과를 가져감</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Tool recommendation",
     "ts": "1.2",
     "q": "Priya, an operations analyst, must recommend one of five project management tools to leadership next week. She has the team's requirements document and a feature sheet for each tool. Her first attempt, one prompt asking Claude to \"pick the best tool and explain why,\" produced a confident recommendation. However, she cannot tell which criteria were used or how the tools were weighed against each other. What should she do NEXT?",
     "ko": "운영 분석가 프리야는 다음 주 경영진에게 프로젝트 관리 도구 다섯 개 중 하나를 추천해야 함. 팀의 요구 사항 문서와 도구별 기능표를 가지고 있음. 첫 시도로 \"가장 좋은 도구를 골라 이유를 설명해 줘\"라는 프롬프트 하나를 보냈고, 자신 있는 추천을 받음. 그런데 어떤 기준을 썼는지, 도구끼리 어떻게 비교했는지 알 수 없음. 다음에 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude propose weighted criteria from the requirements, review them herself, then have every tool scored against them.",
       "ko": "요구 사항을 근거로 Claude에게 가중치가 붙은 기준을 제안받고, 프리야가 직접 확인한 뒤, 모든 도구를 그 기준으로 점수화하기",
       "ok": true
      },
      {
       "t": "Have Claude propose weighted criteria from the requirements, have Claude confirm them, then have every tool scored against them.",
       "ko": "요구 사항을 근거로 Claude에게 가중치가 붙은 기준을 제안받고, 확인도 Claude에게 맡긴 뒤, 모든 도구를 그 기준으로 점수화하기"
      },
      {
       "t": "Have Claude propose weighted criteria and score every tool against them in one reply, then review the criteria herself.",
       "ko": "가중치가 붙은 기준 제안과 모든 도구의 점수화를 Claude에게 한 번에 받고, 그다음에 프리야가 기준을 확인하기"
      },
      {
       "t": "Have Claude add a detailed justification section explaining why the recommended tool beats the other four options.",
       "ko": "추천한 도구가 나머지 네 개보다 나은 이유를 자세히 설명하는 근거 섹션을 Claude에게 추가로 요청하기"
      }
     ],
     "explain": {
      "good": "한 번에 받은 추천은 어떤 기준으로 판단했는지 확인할 수 없음. 요구 사항에서 기준과 가중치를 먼저 뽑고, 점수를 매기기 전에 사람이 기준을 확인해야 기준이 틀렸을 때 바로 고칠 수 있음. 이렇게 나누면 경영진이 \"왜 이 도구인가\"라고 물을 때 단계별 근거를 보여 줄 수 있음.",
      "wrongs": [
       "<b>B:</b> 기준을 확인하는 주체가 <b>Claude 자신</b>임. 기준을 만든 쪽이 스스로 확인하면 독립된 확인이 되지 않음.",
       "<b>C:</b> 기준을 확인하는 시점이 <b>점수화한 뒤</b>임. 기준이 틀렸다면 다섯 도구의 점수가 모두 함께 틀린 뒤에야 알게 됨.",
       "<b>D:</b> 결론을 먼저 정하고 근거를 나중에 요청하면 근거가 이미 정한 추천에 맞춰짐."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "기준이 틀렸을 때 그 사실을 언제, 누가 알아챌 수 있는지 보기마다 비교할 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "사람이 기준을 확인한 뒤 점수를 매겨야 판단 과정이 보이고 오류를 일찍 잡을 수 있기 때문임",
        "ok": true
       },
       {
        "t": "도구 추천은 상위 모델로 다시 실행해야 정확해지기 때문임"
       },
       {
        "t": "Claude가 기준을 스스로 확인해도 사람이 확인한 것과 효과가 같기 때문임"
       },
       {
        "t": "추천 이유를 길게 쓰게 하면 판단 과정이 저절로 드러나기 때문임"
       }
      ],
      "explain": "작업 분해의 핵심은 중간 결과(기준표)를 사람이 확인하는 지점을 두는 것임. 기준이 틀리면 이후 점수가 모두 틀리므로 확인은 점수화 전에 해야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: One report, three pieces",
     "ts": "1.2",
     "q": "Marcus, communications lead at a youth literacy nonprofit, has a 40-page annual impact report. From it he needs a donor newsletter, a one-page board summary, and five social media posts, all due Friday. Every piece will quote the same program results and figures, and two board members with audit backgrounds will read the summary closely. What is the MOST reliable way to structure the work with Claude?",
     "ko": "청소년 문해력 비영리 단체의 홍보 책임자 마커스는 40쪽 분량의 연간 성과 보고서를 가지고 있음. 이 보고서로 후원자 뉴스레터, 한 장짜리 이사회 요약, 소셜 미디어 게시물 다섯 개를 금요일까지 만들어야 함. 모든 결과물이 같은 사업 성과와 수치를 인용하고, 회계 감사 경력이 있는 이사 두 명이 이사회 요약을 꼼꼼히 읽을 예정임. Claude와 함께 작업을 가장 믿을 수 있게 구성하는 방법은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude pull the results and figures into one list, check the list against the report, then draft each piece from it.",
       "ko": "Claude에게 성과와 수치를 목록 하나로 뽑게 하고, 그 목록을 보고서와 대조한 뒤, 목록을 근거로 결과물을 하나씩 쓰기",
       "ok": true
      },
      {
       "t": "Have Claude pull the results and figures into one list, draft each piece from it, then check the finished pieces against the report.",
       "ko": "Claude에게 성과와 수치를 목록 하나로 뽑게 하고, 목록을 근거로 결과물을 모두 쓴 뒤, 완성된 결과물을 보고서와 대조하기"
      },
      {
       "t": "Have Claude pull the results and figures into one list, ask Claude to confirm it matches the report, then draft each piece from it.",
       "ko": "Claude에게 성과와 수치를 목록 하나로 뽑게 하고, 보고서와 맞는지 Claude에게 확인받은 뒤, 목록을 근거로 결과물을 하나씩 쓰기"
      },
      {
       "t": "Open three separate conversations, upload the report to each, and request one piece per conversation so each gets full focus.",
       "ko": "대화 세 개를 따로 열어 각각 보고서를 올리고, 대화마다 결과물 하나씩을 요청해 하나에 집중하게 하기"
      }
     ],
     "explain": {
      "good": "모든 결과물이 같은 수치를 인용하므로 공통 내용을 먼저 뽑아 보고서와 대조하는 공유 기반이 필요함. 목록을 확인한 뒤에 쓰면 검증은 한 번으로 끝나고, 목록에 오독이 있어도 결과물로 퍼지기 전에 잡힘.",
      "wrongs": [
       "<b>B:</b> 대조하는 시점이 <b>결과물을 다 쓴 뒤</b>임. 목록에 오독이 있으면 모든 결과물에 들어가서 결과물 수만큼 고쳐야 함.",
       "<b>C:</b> 목록을 확인하는 주체가 <b>Claude 자신</b>임. 목록을 만든 쪽에게 다시 묻는 것은 원문 대조가 되지 않음.",
       "<b>D:</b> 대화마다 원문부터 따로 읽으면 같은 수치를 서로 다르게 옮긴 결과물이 나올 수 있음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "모든 결과물이 함께 쓰는 수치를 어느 시점에, 누가 원문과 맞춰 봐야 하는지 생각할 것."
    }
   ]
  },
  {
   "id": "p2c4",
   "ch": "CH 3",
   "obj": "1.2",
   "title": "작업 유형별 프롬프트 전략",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "자유도(creative latitude): 표현과 방향을 Claude에게 맡기는 정도",
     "html": "<h4>① 자유도를 정하는 때</h4>\n      <ul>\n        <li>작업 유형이 달라도 프롬프트 구조(다섯 요소)는 같음. 달라지는 것은 엄격하게 정할 부분과 Claude에게 맡길 부분</li>\n        <li>프롬프트를 쓰기 전에 확인: 정해진 기준으로 답을 내는 일인지, 선택지를 넓히는 일인지</li>\n      </ul>\n      <h4>② 네 가지 작업 유형</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>유형</th><th>엄격하게 정할 것</th><th>Claude에게 맡길 것</th><th>자유도</th></tr>\n        <tr><td>분석(analysis)</td><td>측정 기준, 판단 기준, 범위, 모호한 경우 처리</td><td>표현 방식</td><td>낮음</td></tr>\n        <tr><td>조사(research)</td><td>질문 범위, 출처, 최신 자료 필요 여부, 인용 요구</td><td>종합 방식</td><td>출처는 엄격, 종합은 열림</td></tr>\n        <tr><td>초안 작성(drafting)</td><td>대상 독자, 어조, 형식</td><td>단어 선택과 문장</td><td>중간</td></tr>\n        <tr><td>브레인스토밍(brainstorming)</td><td>목표, 가드레일(guardrail)</td><td>수량과 방향</td><td>높음</td></tr>\n      </table></div>\n      <ul>\n        <li>가드레일: 반드시 지켜야 할 최소 조건</li>\n      </ul>\n      <h4>③ 분석: 기준 고정</h4>\n      <ul>\n        <li>무엇을 어떤 기준으로 측정할지, 데이터가 모호하면 어떻게 처리할지 지정</li>\n        <li>기준이 느슨하면 실행할 때마다 다른 기준으로 판단. 결과 비교와 검증 불가</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 분석 프롬프트</span>첨부한 3분기 서비스 해지 설문 응답 420건을 분류해 줘.\n분류 기준은 \"가격 / 기능 부족 / 고객 지원 / 경쟁사 전환 / 기타\" 5개로 고정해.\n한 응답에 사유가 둘 이상이면 처음 언급된 사유로 분류해.\n사유가 불분명한 응답은 \"분류 불가\"로 따로 세고 임의로 배정하지 마.\n건수 집계는 코드 실행으로 해 줘.</div>\n      <h4>④ 초안 작성: 형태는 작성자, 문장은 Claude</h4>\n      <ul>\n        <li>대상 독자, 어조, 형식은 작성자가 정함. 단어 선택과 문장 흐름은 Claude에게 맡김</li>\n        <li>모든 문장을 지정하면 Claude가 쓸 부분이 없어 직접 쓰는 것과 차이 없음</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 초안 작성 프롬프트</span>11월 사내 영업 교육 프로그램 안내 이메일 초안을 써 줘.\n독자는 입사 1~3년 차 영업 직원이야. 어조는 친근하되 공식 공지 수준을 유지해.\n구성은 제목, 본문 3문단(배우는 내용 / 일정과 신청 방법 / 문의처), 신청 마감일 강조 순서로.\n문장 표현은 자유롭게 써도 돼.</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "조사와 브레인스토밍 프롬프트",
     "html": "<h4>① 조사: 질문과 출처를 엄격하게 지정</h4>\n      <ul>\n        <li>질문 범위, 사용할 출처, 최신 자료 필요 여부를 정하고 인용을 요구해 결과를 확인할 수 있게 함</li>\n        <li>학습 기준 시점(training cutoff): 모델이 학습한 자료의 마지막 시점. 그 이후 정보는 최신 출처 없이 신뢰 불가</li>\n        <li>가벼운 최신 정보 확인: 채팅의 웹 검색(web search)</li>\n        <li>여러 출처를 깊이 조사하고 종합: 연구 기능</li>\n        <li>기능 선택 기준: [[PART 03 CH 1|p1c1]]</li>\n        <li>근거 있는 인용(grounded citation): 웹 검색이나 연구 결과처럼 실제 출처에서 가져온 인용. 학습한 기억만으로 만든 인용은 똑같이 확신 있어 보여도 따로 확인 필요</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 조사 프롬프트 (연구 기능 사용)</span>국내 구독형 밀키트 시장의 최근 1년 동향을 조사해 줘.\n질문은 세 가지로 한정해: 시장 규모 추정치, 주요 업체의 가격 정책 변화, 소비자 불만 유형.\n출처는 언론 보도, 업계 협회 자료, 상장사 공시를 우선해 줘.\n모든 수치와 주장에 출처 링크와 발행일을 붙이고, 출처를 찾지 못한 항목은 \"확인 불가\"로 표시해 줘.</div>\n      <ul>\n        <li>\"확인 불가\" 표시를 허용하면 근거 없는 수치를 채워 넣는 일이 줄어듦. 검증 방법은 [[PART 02 CH 3|p3c3]]</li>\n        <li>인용이 붙어 있어도 링크를 열어 실제 내용과 맞는지 확인하는 일은 사람의 몫</li>\n      </ul>\n      <h4>② 브레인스토밍: 목표와 가드레일만 지정</h4>\n      <ul>\n        <li>목표와 최소 조건만 주고 수량과 방향은 열어 둠</li>\n        <li>조건이 너무 많으면 비슷한 아이디어만 나옴</li>\n        <li>먼저 양과 폭을 받은 뒤, 다음 라운드에서 기준을 주고 좁힘</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 조건이 너무 많은 브레인스토밍</span>20대 여성 직장인 대상, 인스타그램 릴스 형식, 15초 이내, 제품 클로즈업으로 시작, 할인 문구 포함, 파스텔 톤의 신제품 텀블러 홍보 아이디어 3개 내 줘.</div>\n      <ul>\n        <li>대상, 채널, 길이, 첫 장면, 문구, 색감이 모두 정해진 상태. 세 아이디어가 같은 영상의 변형이 될 가능성</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 가드레일만 둔 브레인스토밍</span>신제품 텀블러의 출시 홍보 아이디어를 최대한 다양하게 30개 내 줘.\n지켜야 할 조건은 두 가지야. 총예산 500만 원 이내, 환경 효과 과장 표현 금지.\n채널, 형식, 대상은 제한하지 않아. 비슷한 아이디어도 묶지 말고 모두 나열해 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 다음 라운드에서 좁히기</span>위 30개 중 20대 직장인에게 맞는 아이디어 5개를 고르고, 고른 이유와 예상 비용을 표로 정리해 줘.</div>\n      <h4>③ 한 요청에 유형이 섞인 경우</h4>\n      <ul>\n        <li>예: \"경쟁사 동향을 조사해서 보도자료까지 써 줘\". 조사와 초안 작성의 제약이 한 문장에 섞임</li>\n        <li>유형마다 엄격하게 정할 부분이 달라 단계를 나누고, 단계마다 그 유형에 맞는 제약 지정 ([[CH 2 작업 분해|p2c2]])</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 유형별로 나눈 요청</span>1단계(조사) · 최근 6개월 경쟁사 3곳의 신제품 출시 내용을 조사해 줘. 항목마다 출처 링크와 발행일을 붙이고, 찾지 못한 내용은 \"확인 불가\"로 표시해 줘.\n\n(담당자가 출처를 열어 내용을 확인함)\n\n2단계(초안 작성) · 확인된 조사 결과만 근거로 우리 신제품 보도자료의 시장 배경 문단을 써 줘. 독자는 산업부 기자야. 3문장 이내, 경쟁사 실명은 쓰지 마.</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "작업 유형별 전략 판단 기준",
     "html": "__MAP:prompt__\n      <h4>① 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>같은 기준으로 여러 자료를 판단하거나 분류</td><td>분석: 기준, 범위, 모호한 경우 처리를 고정</td><td>기준이 흔들리면 결과 비교와 검증 불가</td></tr>\n        <tr><td>최근 동향이나 외부 사실이 필요</td><td>조사: 질문과 출처를 한정하고 인용 요구. 최신성에 맞는 기능 선택</td><td>확인 가능한 근거가 있어야 결과를 쓸 수 있음</td></tr>\n        <tr><td>독자에게 보낼 글이 필요</td><td>초안 작성: 독자, 어조, 형식을 정하고 문장은 맡김</td><td>형태가 맞아야 큰 수정 없이 쓸 수 있음</td></tr>\n        <tr><td>선택지를 넓게 모아야 함</td><td>브레인스토밍: 목표와 가드레일만, 수량은 넉넉히</td><td>조건이 많으면 아이디어 폭이 좁아짐</td></tr>\n        <tr><td>브레인스토밍 결과가 비슷비슷함</td><td>조건을 줄이고 수량을 늘림</td><td>조건이 너무 많은 것이 원인</td></tr>\n        <tr><td>분석 결과가 실행마다 다른 기준으로 나옴</td><td>측정 기준과 예외 처리 규칙 명시</td><td>느슨한 기준이 원인</td></tr>\n        <tr><td>한 요청에 두 유형이 섞임</td><td>유형별로 엄격하게 정할 부분과 열어 둘 부분을 따로 정함. 필요하면 단계로 나눔</td><td>같은 제약을 두 작업에 똑같이 걸면 한쪽 작업에 맞지 않음</td></tr>\n      </table></div>\n      <h4>② 자유도: 낮음에서 높음 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">분석<small>자유도 낮음 · 기준 고정</small></span><span class=\"ar\">→</span><span class=\"nd\">초안 작성<small>자유도 중간 · 형태 고정</small></span><span class=\"ar\">→</span><span class=\"nd hot\">브레인스토밍<small>자유도 높음 · 가드레일만</small></span></div>\n      <ul>\n        <li>조사는 한 칸에 놓을 수 없음. 질문, 출처, 인용은 분석처럼 엄격하게, 종합 방식은 열어 둠</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 모든 작업에 같은 방식의 프롬프트 사용</p><p><b>틀린 이유</b> 유형마다 엄격하게 정할 곳이 달라 어떤 작업은 기준이 없고 어떤 작업은 조건이 넘침</p><p class=\"mo\"><b>맞는 선택</b> 작업 유형을 먼저 정하고 그에 맞게 제약의 양 조절</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 브레인스토밍 결과가 좁다고 조건을 더 추가</p><p><b>틀린 이유</b> 조건이 원인이면 결과가 더 좁아짐</p><p class=\"mo\"><b>맞는 선택</b> 조건을 가드레일만 남기고 수량을 늘림</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 분석에서 \"중요한 것을 알아서 골라 줘\"라고만 요청</p><p><b>틀린 이유</b> 기준이 없어 실행마다 결과가 달라지고 검증 불가</p><p class=\"mo\"><b>맞는 선택</b> 측정 기준과 모호한 경우의 처리 규칙 지정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 조사에서 인용을 요구하지 않음</p><p><b>틀린 이유</b> 학습한 기억으로 만든 내용과 실제 출처를 구분할 수 없음</p><p class=\"mo\"><b>맞는 선택</b> 항목마다 출처 링크와 발행일 요구. 찾지 못하면 \"확인 불가\" 표시</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 초안 작성에서 문장까지 모두 지정</p><p><b>틀린 이유</b> Claude에게 맡길 부분이 사라져 직접 쓰는 것과 시간 차이가 없음</p><p class=\"mo\"><b>맞는 선택</b> 독자, 어조, 형식만 정하고 문장은 맡김</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Look-alike gift ideas",
     "ts": "1.2",
     "q": "Tomás, a sales enablement manager, wants ideas for a customer appreciation program. His prompt fixes the budget, gift format, delivery month, region, theme color, and three banned vendors, and asks for five ideas. Claude returns five near-identical variations of one gift box. He replies, \"Be much more creative,\" and the next five are still the same box in different colors. What should he change NEXT?",
     "ko": "영업 지원 매니저 토마스는 고객 감사 프로그램 아이디어가 필요함. 프롬프트에 예산, 선물 형태, 배송 월, 지역, 테마 색상, 제외할 업체 세 곳을 모두 정하고 아이디어 다섯 개를 요청함. Claude는 선물 상자 하나를 조금씩 바꾼 거의 같은 아이디어 다섯 개를 돌려줌. 토마스가 \"훨씬 더 창의적으로 해 줘\"라고 답하자, 다음 다섯 개도 색만 다른 같은 상자였음. 다음에 바꿔야 할 것은 무엇인가?",
     "opts": [
      {
       "t": "Keep only the budget and banned vendors, ask for thirty varied ideas, and narrow the list in a later round.",
       "ko": "예산과 제외 업체 조건만 남기고 다양한 아이디어 30개를 요청한 뒤, 다음 라운드에서 목록을 좁히기",
       "ok": true
      },
      {
       "t": "Keep every current requirement, ask for thirty varied ideas, and narrow the list in a later round.",
       "ko": "지금의 조건을 모두 유지한 채 다양한 아이디어 30개를 요청한 뒤, 다음 라운드에서 목록을 좁히기"
      },
      {
       "t": "Keep only the budget and banned vendors, ask for five varied ideas, and pick the final idea from those five.",
       "ko": "예산과 제외 업체 조건만 남기고 다양한 아이디어 5개를 요청한 뒤, 그 다섯 개 중에서 최종안을 고르기"
      },
      {
       "t": "Keep every current requirement and switch to a more capable model so it can find genuinely different ideas.",
       "ko": "지금의 조건을 모두 유지하고, 정말 다른 아이디어를 찾도록 더 역량 높은 모델로 바꾸기"
      }
     ],
     "explain": {
      "good": "아이디어가 비슷해진 원인은 조건이 너무 많은 것임. 브레인스토밍에는 예산과 제외 업체처럼 꼭 지켜야 할 조건만 남기고 수량을 넉넉히 받아야 폭이 넓어짐. 기준을 주고 좁히는 일은 다음 라운드에서 함.",
      "wrongs": [
       "<b>B:</b> 수량은 늘렸지만 <b>조건을 모두 유지</b>함. 원인인 조건이 그대로라 30개도 같은 상자의 변형이 될 가능성이 큼.",
       "<b>C:</b> 조건은 줄였지만 수량이 <b>다섯 개 그대로</b>임. 폭을 넓게 받은 뒤 좁히는 순서가 빠져 고를 후보가 적음.",
       "<b>D:</b> 원인은 조건 과다라서 <b>모델</b>을 바꿔도 같은 조건 안에서 비슷한 결과가 나옴."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "\"더 창의적으로\"가 효과가 없었던 이유와 아이디어 폭을 좁힌 원인을 연결해 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "조건이 너무 많아 아이디어 폭이 좁아졌으므로 꼭 지킬 조건만 남기고 수량을 늘려야 하기 때문임",
        "ok": true
       },
       {
        "t": "조건을 모두 유지해야 실제로 쓸 수 있는 아이디어만 나오기 때문임"
       },
       {
        "t": "창의적인 결과는 상위 모델에서만 나오기 때문임"
       },
       {
        "t": "아이디어 수를 적게 받아야 하나하나의 품질이 높아지기 때문임"
       }
      ],
      "explain": "브레인스토밍은 자유도가 높은 작업이라 목표와 꼭 지킬 조건만 정함. 조건이 원인일 때 조건을 유지하면 수량이나 모델을 바꿔도 결과가 넓어지지 않음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Recent regulation summary",
     "ts": "1.2",
     "q": "A management consultant asks Claude, in a chat with web search turned off, to summarize how data privacy rules for retail loyalty programs changed in several Asian markets over the past year. Claude returns a confident summary with official-sounding regulation names and effective dates. The summary will go into a client briefing next week, and the client plans to adjust its program based on it. What is the MOST appropriate next step?",
     "ko": "경영 컨설턴트가 웹 검색을 끈 채팅에서 지난 1년간 아시아 여러 시장의 리테일 멤버십 프로그램 개인정보 규정이 어떻게 바뀌었는지 요약해 달라고 Claude에게 요청함. Claude는 공식처럼 보이는 규정 이름과 시행일이 담긴 자신 있는 요약을 돌려줌. 이 요약은 다음 주 고객사 브리핑에 들어가고, 고객사는 이를 바탕으로 프로그램을 조정할 계획임. 가장 적절한 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Redo the request with Research, limit it to official and news sources, and require a dated link for every claim.",
       "ko": "연구 기능으로 다시 요청하고, 출처를 공식 자료와 언론 보도로 한정하며, 모든 주장에 날짜가 붙은 링크를 요구하기",
       "ok": true
      },
      {
       "t": "Redo the request in this same chat without search, limit it to official sources, and require a dated link for every claim.",
       "ko": "검색 없이 같은 채팅에서 다시 요청하고, 출처를 공식 자료로 한정하며, 모든 주장에 날짜가 붙은 링크를 요구하기"
      },
      {
       "t": "Redo the request with Research, limit it to official and news sources, and ask Claude to mark the claims it is sure of.",
       "ko": "연구 기능으로 다시 요청하고, 출처를 공식 자료와 언론 보도로 한정하며, Claude가 확신하는 주장에 표시하게 하기"
      },
      {
       "t": "Keep the summary but soften the wording so each regulation is described as likely rather than confirmed.",
       "ko": "요약은 그대로 두고, 각 규정을 확정된 사실 대신 가능성으로 표현하도록 문장만 누그러뜨리기"
      }
     ],
     "explain": {
      "good": "지난 1년의 변화는 학습 기준 시점 이후의 정보일 수 있어서, 검색 없이 만든 규정 이름과 날짜는 그럴듯해도 믿을 수 없음. 여러 시장을 깊이 조사해야 하므로 연구 기능을 쓰고, 출처를 한정하고 주장마다 날짜가 붙은 링크를 요구해야 결과를 확인할 수 있음. 링크를 열어 내용을 맞춰 보는 일은 그다음에 사람이 함.",
      "wrongs": [
       "<b>B:</b> 링크를 요구해도 <b>검색 없이 같은 채팅</b>에서 다시 만들면 학습한 기억으로 만든 인용이 나옴. 실제 출처에서 가져온 근거가 생기지 않음.",
       "<b>C:</b> 출처는 한정했지만 요구한 것이 <b>Claude의 확신 표시</b>임. 확신은 근거가 될 수 없고, 주장마다 확인할 링크도 남지 않음.",
       "<b>D:</b> 표현만 누그러뜨려도 규정 이름과 날짜가 지어낸 것일 수 있다는 문제는 그대로임."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "요약에 쓰인 규정 정보가 어디에서 왔는지, 사람이 그 출처를 열어 확인할 수 있는지 생각할 것."
    }
   ]
  },
  {
   "id": "p2c3",
   "ch": "CH 4",
   "obj": "1.3",
   "title": "진단 기반 반복 수정",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "부분 수정(targeted revision): 아쉬운 결과에서 부족한 요소 하나만 고쳐 다시 요청하는 방법",
     "html": "<h4>① 쓰는 때</h4>\n      <ul>\n        <li>대화 안에서 보내는 후속 메시지의 작성 방법. 별도 기능이나 설정 없음</li>\n        <li>첫 결과가 일부는 맞고 일부는 아쉬울 때. 실무 결과의 대부분이 이 상태</li>\n        <li>고친 뒤 이전 결과와 비교</li>\n      </ul>\n      <h4>② 전면 재작성이 손해인 이유</h4>\n      <ul>\n        <li>잘 된 부분까지 잃음. 이전 결과에서 맞았던 구성이나 표현이 사라질 수 있음</li>\n        <li>무엇이 문제를 고쳤는지 알 수 없음. 같은 문제가 다시 생겼을 때 쓸 수정 방법이 남지 않음</li>\n      </ul>\n      <h4>③ 증상별 수정</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>증상</th><th>부족한 부분</th><th>수정</th></tr>\n        <tr><td>일반적이거나 목적에서 빗나감</td><td>맥락</td><td>Claude가 추론할 수 없는 배경 추가. 독자, 상황, 원자료</td></tr>\n        <tr><td>묻지 않은 질문에 답함</td><td>작업</td><td>동사를 분명하게. 요약인지, 비교인지, 식별인지</td></tr>\n        <tr><td>길이, 어조, 형태가 틀림</td><td rowspan=\"2\">제약, 출력 형식</td><td>분량, 어조, 형태 지정</td></tr>\n        <tr><td>내용은 정확한데 길고 딱딱함</td><td>길이와 어조만 조정. 내용 요소는 그대로</td></tr>\n        <tr><td>거의 맞는데 한 부분만 아쉬움</td><td>해당 부분</td><td>그 부분만 다시 요청. 나머지 초안은 유지</td></tr>\n        <tr><td>요약은 괜찮은데 합계나 평균이 이상함</td><td>제약(계산 방식)</td><td>코드 실행으로 계산하라는 제약 추가</td></tr>\n        <tr><td>조건이 너무 많아 아이디어 폭이 좁거나, 기준 없이 분석이 흐려짐</td><td>작업 유형에 맞지 않는 전략</td><td>작업 유형을 먼저 정하고 제약의 양을 조정 ([[CH 3|p2c4]])</td></tr>\n      </table></div>\n      <h4>④ 예시: 고객 문의 월간 보고의 세 차례 수정</h4>\n      <div class=\"sample\"><span class=\"sl\">예시 · 1라운드 프롬프트</span>첨부한 9월 고객 문의 기록 1,240건을 요약해 줘.</div>\n      <ul>\n        <li>결과: 문의 유형을 서술형으로 길게 설명. 팀장이 원한 것은 주간 회의용 한 장짜리 표. 출력 형식 누락</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 2라운드 추가 문장</span>결과는 \"문의 유형 / 건수 / 전월 대비 / 대표 사례 1줄\" 4열 표로 정리해 줘. 표 아래에 3줄 이내의 시사점을 붙여 줘.</div>\n      <ul>\n        <li>결과: 형식은 맞음. 유형별 건수의 합계가 1,240이 아닌 1,310. 계산을 글로 처리한 상태</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 3라운드 추가 문장</span>유형별 건수와 전월 대비 증감은 코드 실행으로 기록 파일에서 직접 세어 계산해 줘. 합계가 전체 건수와 맞는지 표 아래에 표시해 줘.</div>\n      <ul>\n        <li>라운드마다 바꾼 것은 한 요소뿐. 1라운드의 요약 내용과 2라운드의 표 형식은 그대로 유지</li>\n        <li>2·3라운드의 추가 문장은 다음 달에도 필요. 매달 반복되면 프로젝트 지침으로 옮길 대상 ([[PART 04 CH 5|p7c3]], [[PART 05 CH 1|p5c1]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "구체적 피드백과 반복 중단 시점",
     "html": "<h4>① 막연한 피드백과 구체적 피드백</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 막연한 피드백</span>좀 더 잘 써 줘. 더 창의적으로.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 구체적 피드백</span>두 번째 문단만 다시 써 줘. 지금은 기능 나열이야. 이 기능 덕분에 회계 담당자의 월말 정산 시간이 어떻게 줄어드는지 사례 하나로 보여 줘. 나머지 문단은 그대로 둬.</div>\n      <ul>\n        <li>구체적 피드백에 들어가는 것\n          <ul>\n            <li>무엇을: 두 번째 문단</li>\n            <li>왜: 기능 나열</li>\n            <li>어떻게: 사례 하나</li>\n            <li>바꾸지 말 부분: 나머지 문단</li>\n          </ul>\n        </li>\n        <li>\"뭔가 아쉬움\"이라는 느낌만 있을 때: 먼저 다섯 요소와 대조해 어느 요소가 문제인지 이름 붙이기. 이름을 못 붙이면 다음 수정도 추측</li>\n      </ul>\n      <h4>② 수렴(convergence)과 반복 중단</h4>\n      <ul>\n        <li>수렴: 반복해도 결과가 거의 나아지지 않는 상태. 프롬프트 수정을 멈출 신호</li>\n        <li>수렴 뒤 남은 부분은 직접 편집이 더 빠름</li>\n        <li>고객 제안서처럼 위험이 큰 외부 결과물이 수렴했는데도 내용에 확신이 없으면, 내용을 아는 동료나 전문가에게 사람 검토 요청 ([[PART 02 CH 4|p3c4]])</li>\n        <li>라운드마다 무엇이 나아졌는지 한 줄씩 기록하면 수렴 시점이 보임</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 라운드 기록 (고객 문의 월간 보고)</span>1 → 2라운드: 출력 형식(4열 표) 추가. 서술형이 표로 바뀜. 개선 큼.\n2 → 3라운드: 계산 방식(코드 실행) 지정. 합계가 전체 건수와 맞음. 개선 큼.\n3 → 4라운드: \"시사점 문장을 더 매끄럽게\" 요청. 단어 몇 개만 바뀜. 개선 미미.\n판단: 수렴. 시사점 3줄은 직접 다듬고 보고서 마무리.</div>\n      <ul>\n        <li>개선이 큰 라운드: 빠진 요소를 채운 라운드. 표현만 다듬는 라운드부터 변화가 작아짐</li>\n      </ul>\n      <h4>③ 반복 수정에서 효과가 없는 조치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>조치</th><th>효과가 없는 이유</th></tr>\n        <tr><td>같은 프롬프트를 여러 번 돌려 나은 것 고르기</td><td>빠진 요소가 원인이면 어느 결과에도 같은 약점</td></tr>\n        <tr><td>모델만 바꾸기</td><td>원인이 요청 부족이면 다른 모델도 같은 정보 없이 일함</td></tr>\n        <tr><td>같은 계산을 여러 번 시켜 평균 내기</td><td>글로 만든 숫자를 여러 개 모아도 계산한 값이 되지 않음</td></tr>\n        <tr><td>\"더 잘\", \"더 창의적으로\"처럼 기준 없는 요구</td><td>Claude가 무엇을 바꿔야 할지 모름</td></tr>\n      </table></div>\n      <ul>\n        <li>예외: 요청이 이미 충분히 구체적인 상태에서 중요한 결과물의 초안을 여러 개 받아 비교하는 방법은 유효한 검토 방법 ([[PART 02|part:p2]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "반복 수정 판단 기준",
     "html": "__MAP:prompt__\n      <h4>① 한 라운드의 진행</h4>\n      <div class=\"flow\"><span class=\"nd\">① 결과 진단<small>무엇이 아쉬운가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 원인 요소 지목<small>맥락·작업·제약·형식·계산</small></span><span class=\"ar\">→</span><span class=\"nd hot\">③ 한 요소만 수정<small>잘 된 부분은 유지</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 이전 결과와 비교<small>나아졌는가</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 수렴 시 중단<small>직접 편집 또는 사람 검토</small></span></div>\n      <ul>\n        <li>④에서 나아졌으면 ①로 돌아가 다음 라운드. 변화가 미미하면 ⑤</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>정확하지만 너무 길고 격식적임</td><td>길이와 어조 제약만 조정</td><td>내용은 이미 맞음. 전체 재작성은 맞는 내용까지 바꿀 수 있음</td></tr>\n        <tr><td>대부분 맞고 한 부분만 아쉬움</td><td>그 부분만 다시 요청</td><td>잘 된 초안을 버리지 않음</td></tr>\n        <tr><td>수치나 합계가 미묘하게 틀림</td><td>코드 실행으로 계산하라는 제약 추가</td><td>글로 답하면 숫자를 그럴듯하게만 만들 수 있음</td></tr>\n        <tr><td>결과가 계속 일반적임</td><td>맥락 추가</td><td>모델 교체나 반복 실행으로는 빠진 정보가 생기지 않음</td></tr>\n        <tr><td>라운드마다 변화가 미미함</td><td>반복 중단, 직접 편집</td><td>추가 라운드의 개선이 직접 편집보다 작음</td></tr>\n        <tr><td>수렴했지만 위험이 큰 외부 결과물</td><td>사람 검토 요청</td><td>프롬프트로 전문가의 판단을 대신할 수 없음</td></tr>\n        <tr><td>매번 같은 수정을 반복함</td><td>수정 내용을 프로젝트 지침으로 옮김</td><td>반복되는 수정은 대화가 아닌 설정에 둠 ([[PART 05 CH 1|p5c1]])</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 길고 딱딱하다는 이유로 맥락과 작업까지 전부 다시 씀</p><p><b>틀린 이유</b> 맞았던 내용까지 바뀔 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 길이와 어조 제약만 조정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 의심스러운 숫자를 다시 계산해 달라고만 요청</p><p><b>틀린 이유</b> 계산 방식이 그대로면 같은 유형의 오류가 반복</p><p class=\"mo\"><b>맞는 선택</b> 코드 실행으로 계산하라는 제약 추가</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 결과가 맞는지 묻고 그 답을 확인으로 여김</p><p><b>틀린 이유</b> 같은 방식으로 만든 답은 검증이 되지 않음</p><p class=\"mo\"><b>맞는 선택</b> 원자료와 대조 ([[PART 02 CH 3|p3c3]])</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 수렴했는데도 프롬프트를 계속 다듬음</p><p><b>틀린 이유</b> 시간 대비 개선이 거의 없음</p><p class=\"mo\"><b>맞는 선택</b> 남은 부분은 직접 편집</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 한 부분만 고치면 되는 초안을 버리고 새 대화에서 처음부터 시작</p><p><b>틀린 이유</b> 잘 된 부분까지 다시 만들어야 하고 결과가 더 나빠질 수도 있음</p><p class=\"mo\"><b>맞는 선택</b> 그 부분만 다시 요청</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Accurate but too formal",
     "ts": "1.3",
     "q": "A school district's communications officer asks Claude to turn a board policy update into a message for parents. The draft is accurate and covers every required point, and the district's legal staff have confirmed the content. However, it reads like a legal memo and runs about 900 words. Most parents read district messages on their phones, and the message must go out by Thursday. What is the MOST efficient next step?",
     "ko": "교육청 홍보 담당자가 이사회 정책 변경 사항을 학부모 안내문으로 바꿔 달라고 Claude에게 요청함. 초안은 정확하고 필요한 내용을 모두 담았고, 교육청 법무 담당자도 내용을 확인함. 그런데 법률 메모처럼 딱딱하고 길이가 900단어 정도임. 학부모 대부분은 교육청 안내문을 휴대폰으로 읽고, 안내문은 목요일까지 나가야 함. 가장 효율적인 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Keep the content as it is and ask for a version under 250 words in a warm, plain tone suited to parents.",
       "ko": "내용은 그대로 두고, 학부모에게 맞는 따뜻하고 쉬운 어조로 250단어 이내 버전을 요청하기",
       "ok": true
      },
      {
       "t": "Rewrite the whole prompt from scratch with more detail about the policy, the parents, and the district's goals.",
       "ko": "정책, 학부모, 교육청의 목표를 더 자세히 담아 프롬프트 전체를 처음부터 다시 쓰기"
      },
      {
       "t": "Keep the tone as it is and ask Claude to cut the policy details so the message fits on a phone screen.",
       "ko": "어조는 그대로 두고, 안내문이 휴대폰 화면에 들어가도록 정책 세부 내용을 빼 달라고 요청하기"
      },
      {
       "t": "Keep the content as it is and switch to a faster model, since short, plain messages suit lighter models.",
       "ko": "내용은 그대로 두고, 짧고 쉬운 글은 가벼운 모델에 맞으니 더 빠른 모델로 바꾸기"
      }
     ],
     "explain": {
      "good": "내용은 정확하고 필요한 사항을 모두 담았으므로 문제는 길이와 어조뿐임. 맞는 내용은 그대로 두고 분량과 어조 제약만 추가하는 것이 가장 적은 수정으로 원인을 고치는 방법임.",
      "wrongs": [
       "<b>B:</b> 프롬프트 전체를 다시 쓰면 이미 맞았던 내용까지 바뀔 수 있고, 무엇이 문제를 고쳤는지도 알 수 없음.",
       "<b>C:</b> 줄이는 대상이 <b>정책 세부 내용</b>임. 필요한 사항이 빠지고, 원인인 딱딱한 어조는 그대로 남음.",
       "<b>D:</b> 바꾸는 대상이 <b>모델</b>임. 길이와 어조는 요청에서 정할 조건이라 지정하지 않으면 모델을 바꿔도 그대로임."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "초안에서 이미 맞은 부분과 틀린 부분을 나눈 뒤, 틀린 부분이 다섯 요소 중 무엇에 해당하는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "내용은 맞고 길이와 어조만 틀렸으므로 그 제약만 고치면 되기 때문임",
        "ok": true
       },
       {
        "t": "처음부터 다시 쓴 프롬프트가 항상 더 나은 결과를 내기 때문임"
       },
       {
        "t": "짧은 글은 가벼운 모델이 더 잘 쓰기 때문임"
       },
       {
        "t": "휴대폰으로 읽으려면 정책 내용을 줄여야 하기 때문임"
       }
      ],
      "explain": "\"정확하지만 길고 딱딱함\"은 길이와 어조만 조정할 상황임. 내용 요소까지 건드리면 맞았던 부분을 잃을 수 있음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Suspicious attendance rates",
     "ts": "1.3",
     "q": "An event planner uploads a registration export for three regional seminars and asks Claude for a summary with attendance rates. The written insights are useful, but one seminar shows a 112% attendance rate and the totals don't match the spreadsheet. She replies, \"Please recalculate carefully.\" The new reply changes several rates, yet the totals still don't match. She needs the numbers for a budget meeting tomorrow. What is the BEST next step?",
     "ko": "행사 기획자가 지역 세미나 세 건의 등록 데이터를 올리고 참석률을 포함한 요약을 요청함. 글로 쓴 분석은 쓸 만했지만, 한 세미나의 참석률이 112%로 나오고 합계도 스프레드시트와 맞지 않음. 기획자가 \"꼼꼼하게 다시 계산해 줘\"라고 답하자 새 답변에서 참석률 몇 개가 바뀌었지만 합계는 여전히 맞지 않음. 이 숫자는 내일 예산 회의에 써야 함. 가장 좋은 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Ask Claude to compute each rate with code execution on the uploaded file and to show that the totals match.",
       "ko": "올린 파일에서 코드 실행으로 참석률을 계산하고 합계가 맞는지 보여 달라고 Claude에게 요청하기",
       "ok": true
      },
      {
       "t": "Ask Claude to recalculate each rate in its written reply once more and to show that the totals match.",
       "ko": "글로 쓰는 답변 안에서 참석률을 한 번 더 계산하고 합계가 맞는지 보여 달라고 Claude에게 요청하기"
      },
      {
       "t": "Ask Claude to compare its two earlier answers, pick the more reliable rate for each seminar, and show the totals.",
       "ko": "앞선 두 답변을 비교해 세미나별로 더 믿을 만한 참석률을 고르고 합계를 보여 달라고 Claude에게 요청하기"
      },
      {
       "t": "Add more background on each seminar to the prompt so Claude understands the context behind the attendance data.",
       "ko": "Claude가 참석 데이터의 배경을 이해하도록 세미나별 배경 설명을 프롬프트에 더하기"
      }
     ],
     "explain": {
      "good": "글로 계산하는 방식이 그대로면 다시 계산해도 그럴듯한 숫자만 바뀜. 원인이 계산 방식이므로 올린 파일에서 코드 실행으로 직접 세고 합계가 맞는지 보이게 해야 함.",
      "wrongs": [
       "<b>B:</b> 계산 방식이 <b>글로 쓰는 답변</b> 그대로임. 이미 한 번 다시 계산했는데도 합계가 맞지 않았음.",
       "<b>C:</b> 두 답변 모두 글로 만든 숫자라서 그중 하나를 <b>Claude가 골라도</b> 계산한 값이 되지 않음.",
       "<b>D:</b> 분석 내용은 이미 쓸 만했음. 숫자 문제는 배경이 부족해서 생긴 것이 아님."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "다시 계산해 달라는 요청이 왜 효과가 없었는지, 두 번의 시도에서 바뀌지 않은 것이 무엇인지 생각할 것."
    }
   ]
  },
  {
   "id": "p7c1",
   "ch": "CH 5",
   "obj": "1.3",
   "title": "약한 결과의 원인 진단과 수정",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "약한 결과의 네 가지 원인",
     "html": "<h4>① 원인 진단이 필요한 이유</h4>\n      <ul>\n        <li>약한 결과에 대한 흔한 반응\n          <ul>\n            <li>Claude로는 안 되는 일이라며 포기</li>\n            <li>프롬프트, 모델, 기능을 무작위로 변경</li>\n          </ul>\n        </li>\n        <li>두 반응 모두 원인을 모르는 상태의 대응. 약한 결과에는 찾을 수 있는 원인이 있고, 원인마다 해법이 다름</li>\n      </ul>\n      <h4>② 명세 부족(under-specification)</h4>\n      <ul>\n        <li>요청 문장에 대상 독자, 배경, 제약, 출력 형식 중 일부가 빠진 상태. 문제 위치: 프롬프트</li>\n        <li>증상 시점: 새 대화의 첫 응답부터 일반적이거나 핵심 조건을 무시</li>\n        <li>예: \"신제품 소개 이메일 써 줘\"라고만 요청. 기존 고객 대상이라는 조건, 할인 기간, 신청 링크 위치가 빠진 범용 문안</li>\n        <li>명세 공백(specification gap)의 네 가지 모습: 맥락 누락, 모호한 지시, 제약 부재, 작업 유형에 맞지 않는 전략 ([[PART 01 CH 4|p2c3]])</li>\n        <li>수정: 빠진 요소 추가. 가장 흔한 원인이고 고치는 비용도 가장 낮음</li>\n      </ul>\n      <h4>③ 컨텍스트 과부하(context overload)</h4>\n      <ul>\n        <li>한 대화에 메시지와 첨부 문서가 쌓여 컨텍스트 윈도우가 한도에 가까워진 상태. 문제 위치: 대화</li>\n        <li>자동 컨텍스트 관리(automatic context management): 한도에 가까워지면 앞부분을 요약해 대화를 이어 가는 기능 ([[PART 03 CH 4|p1c4]])</li>\n        <li>유료 플랜에서 코드 실행이 켜져 있을 때 작동. 전체 기록은 보존되지만 요약된 부분의 세부는 줄어듦</li>\n        <li>그래서 아주 긴 대화에서는 초반 지시가 덜 반영될 수 있음</li>\n        <li>증상 시점: 처음에는 형식과 규칙을 잘 따르다가 긴 대화 중간부터 놓침</li>\n        <li>수정: 결정 사항과 진행 상황을 요약받아 새 대화에서 이어 감. 매번 필요한 규칙은 프로젝트 지침으로</li>\n        <li>같은 대화에서 지시를 다시 강조하면 대화만 더 길어짐. 새 대화에서 이어 가는 편이 확실</li>\n      </ul>\n      <h4>④ 기능·모델 선택 오류(wrong feature or model)</h4>\n      <ul>\n        <li>일에 맞지 않는 기능이나 모델 등급(model tier)으로 작업한 상태. 문제 위치: 도구 선택</li>\n        <li>증상 시점: 같은 유형의 오류가 반복</li>\n        <li>숫자가 미묘하게 틀림: 계산을 글로 처리한 것이 원인. 수정은 코드 실행으로 계산</li>\n        <li>내용을 보강해도 분석이 계속 얕고 빠른 모델(Haiku)을 쓰는 중: 수정은 Sonnet이나 Opus로 변경 ([[PART 03 CH 2|p1c2]])</li>\n        <li>프롬프트를 더 길게 써도 해결 안 됨. 도구를 바꿔야 해결</li>\n      </ul>\n      <h4>⑤ 낡은 설정(stale configuration)</h4>\n      <ul>\n        <li>프로젝트 지침, 지식 기반 문서, 스킬 중 일부가 현재 업무와 맞지 않게 된 상태. 문제 위치: 프로젝트 설정</li>\n        <li>증상 시점: \"지난달까지는 잘 됐다\"는 말이 나옴. 오류 표시 없이 결과가 조금씩 어긋남</li>\n        <li>예: 가격표가 바뀌었는데 지식 기반에 이전 파일이 남아 있음. 직접 올린 스킬이 옛 보고서 양식을 그대로 씀</li>\n        <li>수정: 지침 갱신, 이전 문서 삭제, 스킬 다시 올리기 ([[PART 05 CH 4|p5c4]])</li>\n      </ul>\n      <h4>⑥ 네 가지 원인 비교</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>원인</th><th>문제 위치</th><th>증상 시점</th><th>수정 방향</th></tr>\n        <tr><td>명세 부족</td><td>프롬프트</td><td>첫 응답부터</td><td>빠진 요소 추가</td></tr>\n        <tr><td>컨텍스트 과부하</td><td>대화 길이</td><td>긴 대화 중간부터</td><td>요약 후 새 대화. 규칙은 지침으로</td></tr>\n        <tr><td>기능·모델 선택 오류</td><td>도구 선택</td><td>같은 유형 오류 반복</td><td>코드 실행 사용, 상위 모델로 변경</td></tr>\n        <tr><td>낡은 설정</td><td>프로젝트 설정</td><td>잘 되던 결과가 어긋남</td><td>지침, 문서, 스킬 정비</td></tr>\n      </table></div>\n      <ul>\n        <li>겉으로 보이는 결과(일반적인 문안, 틀린 형식)는 원인이 달라도 비슷. 원인을 가르는 단서는 증상 시점</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "진단 순서(diagnostic sequence): 확인 비용이 낮은 원인부터 차례로 배제하는 점검 순서",
     "html": "<h4>① 원인 분리(isolate before fix)</h4>\n      <ul>\n        <li>무엇이든 바꾸기 전에 실패가 생긴 위치를 먼저 특정하는 습관</li>\n        <li>위치 후보: 프롬프트, 컨텍스트, 기능 선택, 기대 불일치(expectation mismatch)</li>\n        <li>위치에 이름을 붙이면 해법이 바로 정해짐. 여러 가지를 동시에 바꾸면 무엇이 효과였는지 알 수 없음</li>\n      </ul>\n      <h4>② 점검 순서: 비용이 낮은 쪽부터</h4>\n      <div class=\"flow\"><span class=\"nd\">① 프롬프트<small>다섯 요소와 대조</small></span><span class=\"ar\">→</span><span class=\"nd\">② 컨텍스트<small>대화 길이, 첨부 자료</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 기능·모델<small>코드 실행, 모델 등급</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 설정<small>지침, 지식 기반, 스킬의 최신 여부</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 일의 적합성<small>맨 마지막에만 의심</small></span></div>\n      <ul>\n        <li>앞 단계에서 원인이 나오면 거기서 고치고 멈춤</li>\n        <li>⑤는 시도 자체를 끝내는 판정이라 맨 끝</li>\n        <li>흔한 실수: 순서를 거꾸로 진행. 곧바로 최고 모델로 바꾸거나, Claude로는 안 되는 일이라고 먼저 판정</li>\n      </ul>\n      <h4>③ ① 단계 예시: 다섯 요소와 대조</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 수정 전 프롬프트</span>봄 시즌 프로모션 안내 문자 써 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 수정 후 프롬프트</span>역할: 화장품 브랜드 고객 관리 담당자야.\n맥락: 최근 6개월 안에 구매 이력이 있는 기존 회원 대상이야. 3월 4일부터 10일까지 전 품목 20% 할인. 신규 가입자는 대상이 아니야.\n작업: 할인 안내 문자 문안 3개를 써 줘.\n제약: 각 90자 이내. \"역대급\", \"최저가\" 같은 과장 표현은 쓰지 마. 수신 거부 안내 문구는 넣어 줘.\n출력 형식: 번호를 붙인 목록. 문안마다 강조한 혜택을 한 줄로 덧붙여 줘.</div>\n      <ul>\n        <li>다섯 요소: [[CH 1|p2c1]]</li>\n      </ul>\n      <h4>④ 기대 불일치(expectation mismatch)</h4>\n      <ul>\n        <li>프롬프트 보강, 새 대화, 기능·모델 변경, 설정 갱신 중 어느 것으로도 얻을 수 없는 결과를 요구한 상태. 예: 다음 분기의 정확한 매출 금액</li>\n        <li>해법: 얻을 수 있는 형태로 일을 다시 정의</li>\n        <li>대표적인 방법\n          <ul>\n            <li>가정을 밝힌 범위: 낙관, 기준, 비관</li>\n            <li>숫자를 바꿔 볼 수 있는 계산 구조: 방문자 수 × 구매 전환율 × 객단가</li>\n          </ul>\n        </li>\n        <li>판정 시점: ①~④를 확인한 뒤에만</li>\n        <li>얻을 수 없는 결과를 위해 프롬프트를 계속 고치는 시간을 아낌</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 다시 정의하기 전 요청</span>다음 분기 온라인몰 매출을 정확한 금액으로 예측해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 다시 정의한 요청</span>첨부한 최근 8개 분기 매출 데이터를 바탕으로 다음 분기 매출 범위를 낙관, 기준, 비관 3개 시나리오로 제시해 줘.\n시나리오마다 방문자 수, 구매 전환율, 객단가 가정을 표로 밝혀 줘.\n계산은 코드 실행으로 하고, 가정 하나를 바꾸면 결과가 얼마나 달라지는지 함께 보여 줘.</div>\n      <h4>⑤ 진단 결과의 두 유형</h4>\n      <ul>\n        <li>대부분: 비용이 낮은 수정 하나로 끝남. 빠진 조건 추가, 새 대화, 코드 실행 사용</li>\n        <li>가끔: 일을 다시 정의해야 한다는 근거 있는 판정</li>\n        <li>두 경우 모두 이유를 설명할 수 있는 결정이므로 진단 성공</li>\n        <li>반복 업무에서 매번 같은 손질이 필요하면 그 자체가 단서. 프롬프트, 컨텍스트, 설정 중 어딘가에 빠진 것이 있다는 신호</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "증상별 원인 판정 기준",
     "html": "__MAP:fix__\n      <h4>① 증상별 진단과 수정</h4>\n      <ul>\n        <li>문항 형태: 증상을 보여 주고 원인이나 첫 조치를 묻는 경우가 많음</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>증상(업무 사례)</th><th>진단</th><th>수정</th></tr>\n        <tr><td>새 대화에서 환불 문의 답변 초안을 요청. 첫 응답부터 일반론이고 회사 환불 기준을 무시</td><td>명세 부족</td><td>적용할 환불 기준과 고객 상황 명시. 핵심 조건이 무엇인지 밝힘</td></tr>\n        <tr><td>신입 교육 자료를 한 대화에서 오랫동안 만드는 중. 중반 이후 슬라이드 형식 규칙을 지키지 않음</td><td>컨텍스트 과부하</td><td>요약 후 새 대화에서 이어 감. 형식 규칙은 프로젝트 지침으로 고정</td></tr>\n        <tr><td>캠페인 성과표의 합계와 증감률이 조금씩 틀림</td><td>기능 선택 오류</td><td>코드 실행으로 계산</td></tr>\n        <tr><td>설문 응답 분석을 세 번 보강해도 얕음. 빠른 모델 사용 중</td><td>모델 등급 선택 오류</td><td>깊은 분석에 맞는 상위 모델로 변경</td></tr>\n        <tr><td>지난달까지 맞던 주간 보고서가 이번 달부터 폐지된 성과 지표 이름을 씀</td><td>낡은 설정</td><td>지침, 지식 기반, 스킬 점검 후 갱신</td></tr>\n        <tr><td>내년 신입 지원자 수를 정확히 맞혀 달라는 요청이 실행할 때마다 다른 숫자를 냄</td><td>기대 불일치</td><td>가정을 밝힌 범위와 계산 구조로 일을 다시 정의</td></tr>\n      </table></div>\n      <h4>② 첫 조치 판단</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>첫 조치</th><th>이유</th></tr>\n        <tr><td>결과가 약하고 원인은 아직 모름</td><td>진단 순서 ①부터 확인</td><td>비용이 낮은 원인이 가장 흔함</td></tr>\n        <tr><td>긴 대화 후반에 규칙을 놓침</td><td>요약 후 새 대화</td><td>모델 등급을 올려도 가득 찬 대화는 그대로</td></tr>\n        <tr><td>내용을 보강해도 같은 얕음이 반복</td><td>모델 등급 확인</td><td>요청 부족으로 오진하면 내용만 계속 늘어남</td></tr>\n        <tr><td>숫자만 계속 틀림</td><td>코드 실행 사용</td><td>글로 답하면 그럴듯한 숫자를 낼 뿐 계산을 보장하지 않음</td></tr>\n        <tr><td>①~④에서 원인이 나오지 않음</td><td>일을 다시 정의</td><td>얻을 수 없는 결과를 위한 프롬프트 수정은 시간 낭비</td></tr>\n      </table></div>\n      <ul>\n        <li>정답은 대개 원인을 직접 겨냥하는 가장 비용이 낮은 조치</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 원인 확인 없이 가장 강력한 모델로 교체</p><p><b>틀린 이유</b> 컨텍스트, 명세, 설정 문제는 모델을 바꿔도 그대로</p><p class=\"mo\"><b>맞는 선택</b> 진단 순서 ①부터 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 프롬프트 전체를 처음부터 다시 씀</p><p><b>틀린 이유</b> 잘 되던 부분까지 잃고, 무엇이 문제였는지 알 수 없음</p><p class=\"mo\"><b>맞는 선택</b> 원인 요소 하나만 수정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 긴 대화에서 지시를 대문자로 반복</p><p><b>틀린 이유</b> 품질이 떨어진 대화를 더 늘릴 뿐</p><p class=\"mo\"><b>맞는 선택</b> 요약 후 새 대화</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude로는 안 되는 일이라고 판정하고 수작업으로 복귀</p><p><b>틀린 이유</b> 진단 순서의 마지막 단계를 맨 앞에 둔 것</p><p class=\"mo\"><b>맞는 선택</b> ①~④를 확인한 뒤에도 원인이 없을 때만 일을 다시 정의</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Claude에게 자기 결과를 다시 점검하게 하고 그 답을 믿음</p><p><b>틀린 이유</b> 자체 평가는 정확성의 근거가 아님</p><p class=\"mo\"><b>맞는 선택</b> 원자료와 대조 ([[PART 02 CH 3|p3c3]])</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Onboarding FAQ session",
     "ts": "1.3",
     "q": "An HR coordinator has spent most of the afternoon in one chat building an onboarding FAQ, pasting in eight policy documents along the way. The early answers used her table format and cited the policy section each time. The latest answers are plain paragraphs with no section references, although she has not changed how she asks. She restated the table and citation rules in her last message, and the next two answers still came back as paragraphs. What is the MOST appropriate next step?",
     "ko": "인사 담당자가 오후 내내 한 채팅에서 신규 입사자용 자주 묻는 질문(FAQ)을 만들면서 정책 문서 여덟 개를 붙여 넣음. 초반 답변은 담당자가 정한 표 형식을 따랐고 매번 정책 조항을 인용함. 요청 방식은 그대로인데 최근 답변은 조항 표시 없는 일반 문단으로 나옴. 마지막 메시지에서 표 형식과 인용 규칙을 다시 적었지만, 이어진 답변 두 개도 문단으로 나옴. 가장 적절한 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Ask Claude to summarize the agreed format and progress, then continue in a new chat that starts from that summary.",
       "ko": "합의한 형식과 진행 상황을 Claude에게 요약받고, 그 요약으로 시작하는 새 채팅에서 이어 가기",
       "ok": true
      },
      {
       "t": "Ask Claude to summarize the agreed format and progress, then paste that summary into this same chat before each question.",
       "ko": "합의한 형식과 진행 상황을 Claude에게 요약받고, 질문할 때마다 그 요약을 같은 채팅에 붙여 넣기"
      },
      {
       "t": "Ask Claude to summarize the agreed format and progress, then switch to the most capable model and stay in this same chat.",
       "ko": "합의한 형식과 진행 상황을 Claude에게 요약받고, 가장 역량 높은 모델로 바꿔 같은 채팅에서 계속하기"
      },
      {
       "t": "Start a new chat with no earlier material and rewrite the original request with a fuller description of the table.",
       "ko": "이전 자료 없이 새 채팅을 열고, 표 설명을 더 자세히 넣어 처음 요청을 다시 쓰기"
      }
     ],
     "explain": {
      "good": "초반 답변은 형식과 인용 규칙을 지켰고 요청 방식도 바뀌지 않았으므로 요청에 빠진 요소는 없음. 긴 대화와 많은 첨부 문서로 컨텍스트 윈도우가 차면서 초반 지시가 약해진 상태로 진단됨. 규칙을 다시 적어도 효과가 없었으므로 결정 사항을 요약받아 새 채팅에서 이어 가야 함.",
      "wrongs": [
       "<b>B:</b> 요약을 붙여 넣는 곳이 <b>같은 채팅</b>임. 이미 가득 찬 대화가 더 길어져 지시가 다시 약해짐.",
       "<b>C:</b> 바꾸는 것이 <b>모델</b>이고 대화는 그대로임. 모델 등급을 올려도 가득 찬 대화의 문제는 남음.",
       "<b>D:</b> 새 채팅을 열지만 <b>합의한 형식과 진행 상황을 가져가지 않음</b>. 오후 내내 쌓은 결과를 처음부터 다시 만들어야 하고, 원래 요청에는 빠진 요소도 없었음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "문제가 첫 응답부터 있었는지 대화가 길어진 뒤에 생겼는지, 규칙을 다시 적은 뒤 무엇이 달라졌는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "같은 요청이 처음에는 통했고, 대화가 길어진 뒤에야 형식이 무너졌다는 시점",
        "ok": true
       },
       {
        "t": "규칙을 다시 적으면 대화 길이와 상관없이 항상 지켜진다는 점"
       },
       {
        "t": "첨부한 정책 문서 여덟 개의 내용이 서로 충돌한다는 점"
       },
       {
        "t": "원래 요청에 표 형식 설명이 부족했다는 점"
       }
      ],
      "explain": "요청이 바뀌지 않았는데 결과만 후반에 나빠졌으므로 명세 부족은 배제됨. 증상이 나타난 시점이 컨텍스트 과부하를 가리키고, 같은 대화에서 다시 강조하면 대화만 더 길어짐."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Conference attendance figure",
     "ts": "1.3",
     "q": "An event planner asked Claude for the exact number of attendees to expect at next year's industry conference. She supplied five years of registration data in a well-structured prompt and ran it in a fresh chat with a capable model. Each attempt returned a different single number. She then added more historical detail and confirmed that her Project holds no outdated files, but the numbers still vary. Her director needs a figure for the venue budget. What is the BEST way forward?",
     "ko": "행사 기획자가 내년 업계 콘퍼런스의 정확한 참석자 수를 Claude에게 요청함. 5년치 등록 데이터를 잘 정리된 프롬프트에 담았고, 역량 높은 모델로 새 채팅에서 실행함. 시도할 때마다 서로 다른 숫자 하나가 나옴. 이후 과거 데이터를 더 보태고 프로젝트에 낡은 파일이 없는지도 확인했지만 숫자는 여전히 달라짐. 팀장은 행사장 예산을 잡을 숫자가 필요함. 가장 좋은 진행 방법은 무엇인가?",
     "opts": [
      {
       "t": "Redefine the request as low, base and high scenarios, each with its stated assumptions, calculated with code execution.",
       "ko": "요청을 낮은 추정, 기준 추정, 높은 추정 세 시나리오로 다시 정의하고, 시나리오마다 가정을 밝혀 코드 실행으로 계산하게 하기",
       "ok": true
      },
      {
       "t": "Redefine the request as a single best estimate calculated with code execution, and rerun it until two runs agree.",
       "ko": "요청을 코드 실행으로 계산한 최선의 추정치 하나로 다시 정의하고, 두 번 연속 같은 값이 나올 때까지 다시 실행하기"
      },
      {
       "t": "Redefine the request as low, base and high scenarios, and let Claude pick the one that goes into the venue budget.",
       "ko": "요청을 낮은 추정, 기준 추정, 높은 추정 세 시나리오로 다시 정의하고, 예산에 넣을 시나리오는 Claude가 고르게 하기"
      },
      {
       "t": "Treat the task as something Claude cannot do and build the whole estimate by hand in a spreadsheet instead.",
       "ko": "Claude로는 할 수 없는 일로 보고 전체 추정을 스프레드시트에서 손으로 만들기"
      }
     ],
     "explain": {
      "good": "프롬프트, 대화, 모델, 설정을 모두 확인했는데도 숫자가 계속 달라지는 것은 얻을 수 없는 결과를 요구한 기대 불일치임. 내년 참석자 수는 정확히 맞힐 수 없으므로 가정을 밝힌 범위로 일을 다시 정의해야 함. 그러면 팀장이 위험을 보고 예산에 쓸 숫자를 직접 고를 수 있음.",
      "wrongs": [
       "<b>B:</b> 다시 정의한 결과가 여전히 <b>정확한 숫자 하나</b>임. 두 번 같은 값이 나와도 미래 참석자 수를 맞혔다는 뜻이 되지 않음.",
       "<b>C:</b> 예산에 넣을 시나리오를 고르는 주체가 <b>Claude</b>임. 어느 정도의 위험을 감수할지는 예산을 책임지는 팀장이 판단할 일임.",
       "<b>D:</b> 진단 순서의 마지막 판정을 잘못 내린 것임. 범위와 가정으로 다시 정의하면 Claude로 충분히 할 수 있는 일임."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "프롬프트, 대화, 모델, 설정을 모두 확인한 뒤에도 결과가 흔들린다면 요청한 결과를 애초에 얻을 수 있는지 볼 것."
    }
   ]
  },
  {
   "id": "d1test",
   "type": "test",
   "title": "D1 미니테스트 · 6문항",
   "questions": [
    {
     "ts": "1.1",
     "lvl": "기초",
     "q": "Keiko, a customer support lead, wants a quick explanation, just for herself, of how a chargeback differs from a refund before a customer call in ten minutes. She starts writing a prompt with a role, an audience profile, a tone guide, and a formatted answer template, then realizes that writing it will take longer than the call prep itself. What is the MOST appropriate approach?",
     "ko": "고객 지원 리드 게이코는 10분 뒤 고객 통화 전에 차지백(카드사를 통한 결제 취소)과 환불의 차이를 혼자 빠르게 확인하고 싶음. 역할, 독자 설명, 어조 가이드, 답변 양식까지 담은 프롬프트를 쓰기 시작했는데, 통화 준비보다 프롬프트 작성이 더 오래 걸리겠다는 걸 깨달음. 가장 적절한 방법은 무엇인가?",
     "opts": [
      {
       "t": "Ask the question directly and add at most one limit, such as keeping the answer to two sentences.",
       "ko": "질문을 바로 하고, 답을 두 문장 이내로 하라는 식의 제약을 많아야 하나만 붙이기",
       "ok": true
      },
      {
       "t": "Ask the question directly and add every element, such as a role, an audience, and a tone for the answer.",
       "ko": "질문을 바로 하고, 역할, 독자, 답의 어조처럼 모든 요소를 붙이기"
      },
      {
       "t": "Ask the question directly and add it to the Project instructions, such as a rule for every definition answer.",
       "ko": "질문을 바로 하고, 앞으로의 모든 용어 답에 적용되도록 프로젝트 지침에도 넣기"
      },
      {
       "t": "Skip Claude and search the company wiki, since quick definitions are not a good fit for an AI assistant.",
       "ko": "용어 확인은 AI에 맞지 않으니 Claude를 쓰지 말고 사내 위키를 검색하기"
      }
     ],
     "explain": {
      "good": "본인이 빠르게 확인하는 간단한 질문에는 작업 하나와 필요하면 제약 하나면 충분함. 다섯 요소를 모두 채우면 결과는 크게 나아지지 않고 시간만 더 듦.",
      "wrongs": [
       "<b>B:</b> 붙이는 요소가 <b>역할, 독자, 어조까지 전부</b>임. 혼자 보는 짧은 답에는 필요 없는 요소라 줄이려던 시간이 다시 늘어남.",
       "<b>C:</b> 적용 범위가 <b>앞으로의 모든 요청</b>으로 넓어짐. 한 번 확인하는 질문의 방식을 지침에 넣으면 다른 작업의 결과까지 바뀔 수 있음.",
       "<b>D:</b> 용어 차이를 짧게 설명받는 일은 Claude에게 맞는 작업임. 문제는 프롬프트를 과하게 쓰려던 것이었음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "결과를 누가 어디에 쓰는지 보고 이 요청에 필요한 요소가 몇 개인지 판단할 것."
    },
    {
     "ts": "1.1",
     "lvl": "실전",
     "multi": 2,
     "q": "A hotel marketing manager sends Claude this prompt: \"Write a promotional email for our winter package. Make it professional and exciting.\" The draft is generic, could fit any hotel, and mentions a spa discount the package does not include. The approved rate sheet lists what the package actually contains, and the email goes to past guests next week with a booking link. Which TWO additions to the prompt would MOST improve the next draft? (Select TWO.)",
     "ko": "호텔 마케팅 매니저가 \"겨울 패키지 홍보 이메일을 써 줘. 전문적이고 신나게 써 줘\"라는 프롬프트를 보냄. 초안은 어느 호텔에나 맞을 법한 일반적인 내용이고, 패키지에 없는 스파 할인까지 언급함. 패키지에 실제로 들어 있는 내용은 승인된 요금표에 있고, 이메일은 다음 주 예약 링크와 함께 과거 투숙객에게 발송됨. 다음 초안을 가장 크게 개선할 프롬프트 추가 사항 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "The package details from the approved rate sheet, with an instruction not to mention anything outside it.",
       "ko": "승인된 요금표의 패키지 내용과 그 밖의 내용은 언급하지 말라는 지시",
       "ok": true
      },
      {
       "t": "Who the recipients are, such as guests who stayed last winter, and the one action the email should drive.",
       "ko": "수신자가 누구인지(예: 지난겨울 투숙객)와 이메일이 이끌어 내야 할 행동 하나",
       "ok": true
      },
      {
       "t": "The package details as Claude knows typical winter packages, with an instruction not to mention anything unusual.",
       "ko": "Claude가 아는 일반적인 겨울 패키지 내용과 특이한 내용은 언급하지 말라는 지시"
      },
      {
       "t": "Who the recipients are, such as guests who stayed last winter, and a request to sound more premium and exciting.",
       "ko": "수신자가 누구인지(예: 지난겨울 투숙객)와 더 고급스럽고 신나게 써 달라는 요청"
      },
      {
       "t": "A role line describing Claude as an award-winning hospitality copywriter with twenty years of experience.",
       "ko": "Claude를 수상 경력이 있는 20년 차 호텔 카피라이터로 설정하는 역할 문장"
      }
     ],
     "explain": {
      "good": "초안이 일반적인 원인은 수신자와 목적이 빠진 맥락 공백이고, 없는 할인이 들어간 원인은 근거 자료와 범위 제한이 없었던 것임. 승인된 요금표를 근거로 주고 그 밖의 내용은 쓰지 말라고 하면 지어낸 혜택이 줄어듦. 수신자와 이메일이 이끌어 낼 행동을 밝히면 어느 호텔에나 맞는 일반론에서 벗어남.",
      "wrongs": [
       "<b>C:</b> 패키지 정보의 출처가 <b>Claude가 아는 일반적인 패키지</b>임. 이 호텔의 실제 구성과 다를 수 있어 없는 혜택이 다시 들어갈 수 있음.",
       "<b>D:</b> 수신자는 밝혔지만 목적 대신 <b>\"더 고급스럽고 신나게\"</b>라는 막연한 문구를 붙임. 원래 프롬프트의 \"전문적이고 신나게\"도 효과가 없었음.",
       "<b>E:</b> 역할을 화려하게 정해도 패키지 정보와 수신자 정보는 여전히 없음. 역할은 맥락을 대신하지 못함."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "초안의 두 가지 문제(일반적인 내용, 없는 할인)가 각각 무엇이 빠져서 생겼는지 나눠 볼 것."
    },
    {
     "ts": "1.2",
     "lvl": "기초",
     "q": "A training coordinator is building a short onboarding course with Claude this afternoon in three steps: an outline she approves, then module scripts based on that outline, then quiz questions based on the scripts. She plans to start each step in a brand-new conversation with no earlier material, to keep things tidy. Each later step depends on the exact content approved in the step before. What is the BEST advice?",
     "ko": "교육 담당자가 오늘 오후 Claude와 짧은 신규 입사자 교육 과정을 세 단계로 만들려 함. 담당자가 승인한 개요, 그 개요를 바탕으로 한 모듈 대본, 대본을 바탕으로 한 퀴즈 문항 순서임. 깔끔하게 진행하려고 단계마다 이전 자료 없이 완전히 새 대화에서 시작할 계획임. 뒤 단계는 앞 단계에서 승인한 내용을 그대로 써야 함. 가장 좋은 조언은 무엇인가?",
     "opts": [
      {
       "t": "Run the steps in one conversation so each step can build on the output she approved in the step before.",
       "ko": "한 대화에서 단계를 이어 가며, 각 단계가 앞 단계에서 승인한 결과를 바탕으로 하게 하기",
       "ok": true
      },
      {
       "t": "Run the steps in separate new conversations so each step can build on what Claude recalls from the step before.",
       "ko": "단계마다 새 대화를 열고, 앞 단계 결과는 Claude가 기억해 낸 내용으로 이어 가게 하기"
      },
      {
       "t": "Run the steps in one conversation but skip her approval of the outline so the scripts can start sooner.",
       "ko": "한 대화에서 단계를 이어 가되, 대본을 빨리 시작하도록 개요 승인 단계는 건너뛰기"
      },
      {
       "t": "Combine all three steps into one detailed prompt so the outline, scripts, and quiz stay consistent.",
       "ko": "세 단계를 상세한 프롬프트 하나로 합쳐 개요, 대본, 퀴즈가 서로 맞게 하기"
      }
     ],
     "explain": {
      "good": "뒤 단계가 앞 단계 결과를 써야 하므로 한 대화에서 이어 가야 이전 결과를 볼 수 있음. 오늘 오후 안에 끝나는 짧은 작업이라 대화가 지나치게 길어질 걱정도 적음. 개요 승인 단계는 그대로 두어 개요가 틀렸을 때 대본을 쓰기 전에 바로잡음.",
      "wrongs": [
       "<b>B:</b> 이전 결과를 가져오는 방법이 <b>Claude의 기억</b>임. 대화끼리 내용은 자동으로 공유되지 않아 새 대화에서는 승인한 개요를 볼 수 없음.",
       "<b>C:</b> 대화 운영은 맞지만 <b>개요 승인</b>이라는 확인 지점을 뺌. 개요가 틀리면 대본과 퀴즈가 모두 함께 틀림.",
       "<b>D:</b> 프롬프트를 하나로 합치면 개요를 확인하고 고칠 지점이 사라짐."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "뒤 단계가 앞 단계의 무엇을 필요로 하는지, 새 대화에서 그것을 볼 수 있는지 생각할 것."
    },
    {
     "ts": "1.2",
     "lvl": "실전",
     "q": "An internal communications manager at a manufacturing plant uses Claude to pull the changes from a revised safety procedure into a table. The table will feed an employee notice, a supervisor checklist, and an FAQ, all due next week. One extracted row says equipment inspections move from monthly to quarterly, which surprises her because the plant had just added inspections after an incident. What should she do FIRST?",
     "ko": "제조 공장의 사내 커뮤니케이션 매니저가 개정된 안전 절차에서 바뀐 내용을 Claude에게 표로 뽑게 함. 이 표로 직원 공지, 감독자 점검표, 자주 묻는 질문(FAQ)을 다음 주까지 만들 예정임. 표의 한 줄에는 장비 점검 주기가 월 1회에서 분기 1회로 바뀐다고 적혀 있음. 공장이 최근 사고 이후 점검을 늘렸기 때문에 매니저는 이 내용이 의외라고 느낌. 가장 먼저 해야 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Check the extracted table against the procedure text herself, starting with the inspection row, before drafting anything.",
       "ko": "결과물을 쓰기 전에, 점검 주기 줄부터 시작해 표 전체를 매니저가 직접 절차 원문과 대조하기",
       "ok": true
      },
      {
       "t": "Ask Claude to check the extracted table against the procedure text, starting with the inspection row, before drafting anything.",
       "ko": "결과물을 쓰기 전에, 점검 주기 줄부터 시작해 표 전체를 절차 원문과 대조해 달라고 Claude에게 요청하기"
      },
      {
       "t": "Check the inspection row against the procedure text herself after drafting all three pieces, then fix them if needed.",
       "ko": "세 결과물을 모두 쓴 뒤에 점검 주기 줄을 매니저가 직접 원문과 대조하고, 필요하면 결과물을 고치기"
      },
      {
       "t": "Draft the employee notice first since it is the most urgent piece, and correct the checklist and FAQ later if needed.",
       "ko": "가장 급한 직원 공지부터 쓰고, 점검표와 FAQ는 필요하면 나중에 고치기"
      }
     ],
     "explain": {
      "good": "추출한 표는 세 결과물이 함께 쓰는 공유 기반이므로 결과물을 쓰기 전에 원문과 대조해야 함. 안전 절차처럼 틀렸을 때 영향이 큰 원문일수록 이 확인을 먼저 함. 의외라고 느낀 줄부터 보되 표 전체를 확인해야 다른 오독도 함께 잡힘.",
      "wrongs": [
       "<b>B:</b> 대조하는 주체가 <b>Claude 자신</b>임. 표를 만든 쪽에게 다시 확인을 맡기면 독립된 확인이 되지 않음.",
       "<b>C:</b> 대조 시점이 <b>세 결과물을 다 쓴 뒤</b>이고 범위도 한 줄뿐임. 오독이 이미 세 문서에 들어가 있고, 다른 줄의 오류는 확인하지 않음.",
       "<b>D:</b> 확인하지 않은 표로 공지부터 내보내면 틀린 안전 정보가 직원에게 전달될 수 있음."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "의외인 줄이 문서 몇 개에 들어갈지, 확인을 누가 언제 해야 하는지 생각할 것."
    },
    {
     "ts": "1.3",
     "lvl": "기초",
     "q": "A marketing coordinator at a real estate agency asks Claude for a property listing description. The headline, layout details, and closing call to action are exactly what the agency wants. However, the neighborhood paragraph is vague and mentions only \"convenient amenities.\" The coordinator has a list of the nearby bus lines, the closest primary school, and a weekend farmers market. What is the MOST efficient next step?",
     "ko": "부동산 중개사무소의 마케팅 코디네이터가 매물 소개 문안을 Claude에게 요청함. 제목, 구조 설명, 마지막 행동 유도 문구는 사무소가 원하는 그대로임. 그런데 주변 환경 문단은 \"편리한 생활 시설\"이라고만 적혀 있어 모호함. 코디네이터는 근처 버스 노선, 가장 가까운 초등학교, 주말 농산물 시장 정보를 가지고 있음. 가장 효율적인 다음 조치는 무엇인가?",
     "opts": [
      {
       "t": "Ask Claude to rewrite only the neighborhood paragraph using the bus, school, and market details she supplies.",
       "ko": "코디네이터가 주는 버스, 학교, 시장 정보로 주변 환경 문단만 다시 써 달라고 요청하기",
       "ok": true
      },
      {
       "t": "Ask Claude to rewrite the whole listing using the bus, school, and market details she supplies.",
       "ko": "코디네이터가 주는 버스, 학교, 시장 정보로 매물 소개 전체를 다시 써 달라고 요청하기"
      },
      {
       "t": "Ask Claude to rewrite only the neighborhood paragraph and make it more specific and vivid on its own.",
       "ko": "주변 환경 문단만 다시 쓰되, 더 구체적이고 생생하게 알아서 써 달라고 요청하기"
      },
      {
       "t": "Start a new conversation and write a more detailed prompt that covers every part of the listing from the beginning.",
       "ko": "새 대화를 열고 매물 소개의 모든 부분을 담은 더 자세한 프롬프트를 처음부터 쓰기"
      }
     ],
     "explain": {
      "good": "제목, 구조, 행동 유도 문구는 이미 맞고 주변 환경 문단만 아쉬움. 그 문단이 모호한 원인은 Claude가 알 수 없는 동네 정보가 빠진 것이므로, 코디네이터가 가진 정보를 주고 그 문단만 다시 요청하면 잘 된 부분은 그대로 남음.",
      "wrongs": [
       "<b>B:</b> 다시 쓰는 범위가 <b>매물 소개 전체</b>임. 이미 맞은 제목과 행동 유도 문구까지 바뀔 수 있음.",
       "<b>C:</b> 범위는 맞지만 동네 정보를 <b>Claude가 알아서</b> 채우게 함. 실제 정보가 없으면 그럴듯한 시설을 지어낼 수 있음.",
       "<b>D:</b> 잘 된 초안을 버리고 처음부터 다시 만드는 방식이라 맞았던 부분까지 다시 만들어야 함."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "초안에서 고칠 범위가 어디까지인지, 그 부분을 고칠 정보를 누가 가지고 있는지 볼 것."
    },
    {
     "ts": "1.3",
     "lvl": "실전",
     "multi": 2,
     "q": "Jordan, an account director at an advertising agency, has revised a client proposal's executive summary with Claude over six rounds. The first three rounds fixed real gaps, but the last three changed only a few words each time. Jordan is still unsure whether the pricing rationale paragraph reflects the client's actual situation, and the proposal goes to the client on Thursday. Which TWO actions are MOST appropriate now? (Select TWO.)",
     "ko": "광고 대행사의 어카운트 디렉터 조던은 고객 제안서의 요약 부분을 Claude와 여섯 라운드에 걸쳐 고침. 처음 세 라운드는 실제로 빠진 부분을 채웠지만, 최근 세 라운드는 매번 단어 몇 개만 바뀜. 조던은 가격 근거 문단이 고객의 실제 사정에 맞는지 아직 확신하지 못하고, 제안서는 목요일에 고객에게 나감. 지금 가장 적절한 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Stop prompting and edit the remaining wording directly, since the last rounds changed only a few words.",
       "ko": "최근 라운드에서 단어 몇 개만 바뀌었으므로 프롬프트 수정을 멈추고 남은 문구는 직접 고치기",
       "ok": true
      },
      {
       "t": "Ask a senior colleague who knows the client's pricing history to review the pricing paragraph before it is sent.",
       "ko": "발송 전에 고객의 가격 이력을 아는 선임 동료에게 가격 근거 문단 검토를 요청하기",
       "ok": true
      },
      {
       "t": "Keep prompting for more rounds on the wording, since the last rounds still changed a few words each time.",
       "ko": "최근 라운드에서도 단어가 조금씩 바뀌었으므로 문구에 대한 프롬프트 수정을 몇 라운드 더 이어 가기"
      },
      {
       "t": "Ask Claude, acting as a senior colleague who knows pricing, to review the pricing paragraph before it is sent.",
       "ko": "발송 전에 가격을 잘 아는 선임 동료 역할을 Claude에게 맡겨 가격 근거 문단을 검토하게 하기"
      },
      {
       "t": "Rewrite the entire prompt from scratch, since six rounds without a breakthrough means the original structure failed.",
       "ko": "여섯 라운드 동안 큰 진전이 없었으니 처음 구조가 실패한 것으로 보고 프롬프트 전체를 처음부터 다시 쓰기"
      }
     ],
     "explain": {
      "good": "최근 세 라운드에서 표현만 조금씩 바뀌었다면 반복이 수렴한 것이므로 남은 문구는 직접 다듬는 편이 빠름. 가격 근거처럼 고객에게 나가는 판단 내용에 확신이 없으면 프롬프트를 더 돌리지 말고 고객 사정을 아는 사람의 검토를 받아야 함. 외부로 나가는 제안서는 위험이 큰 결과물임.",
      "wrongs": [
       "<b>C:</b> 같은 사실(단어 몇 개만 바뀜)을 보고 <b>반복을 이어 가는</b> 쪽을 고름. 수렴한 뒤의 라운드는 시간 대비 개선이 거의 없음.",
       "<b>D:</b> 검토하는 주체가 <b>선임 역할을 맡은 Claude</b>임. 역할을 정해도 Claude는 이 고객의 가격 이력을 모르고, 프롬프트로 전문가의 판단을 대신할 수 없음.",
       "<b>E:</b> 처음 세 라운드에서 실제 공백을 채운 초안을 버리는 선택임. 최근 변화가 작은 것은 수렴했다는 신호이고, 처음 구조가 실패했다는 근거는 없음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "최근 라운드의 변화 크기와, 남은 의문이 프롬프트로 풀 수 있는 종류인지 나눠서 볼 것."
    },
    {
     "ts": "1.2",
     "lvl": "기초",
     "q": "Two staff members in a university admissions office each ask Claude to \"sort the 600 applicant survey comments into themes.\" One gets seven themes and the other gets eleven, so their counts cannot be compared. Several comments also mention two topics at once, and each run handled them differently. The office needs a consistent breakdown for its annual report. What is the BEST change to the request?",
     "ko": "대학 입학처 직원 두 명이 각자 Claude에게 \"지원자 설문 의견 600건을 주제별로 분류해 줘\"라고 요청함. 한 사람은 주제 7개, 다른 사람은 11개를 받아 건수를 서로 비교할 수 없음. 두 주제를 함께 언급한 의견도 여러 건인데 실행마다 다르게 처리됨. 입학처는 연간 보고서에 쓸 일관된 분류가 필요함. 요청을 가장 잘 바꾼 것은 무엇인가?",
     "opts": [
      {
       "t": "Define a fixed list of themes and a rule for comments that fit several themes or none of them.",
       "ko": "고정된 주제 목록과, 여러 주제에 걸치거나 어디에도 맞지 않는 의견의 처리 규칙을 정하기",
       "ok": true
      },
      {
       "t": "Define a fixed list of themes and let each staff member add new themes whenever a comment does not fit.",
       "ko": "고정된 주제 목록을 정하되, 맞지 않는 의견이 나오면 직원마다 새 주제를 추가하게 하기"
      },
      {
       "t": "Ask Claude to define a fixed list of themes on each run, with a rule for comments that fit several themes.",
       "ko": "실행할 때마다 Claude가 고정 주제 목록을 정하게 하고, 여러 주제에 걸친 의견의 처리 규칙을 붙이기"
      },
      {
       "t": "Have both staff members use the most capable model available so the themes come out the same each time.",
       "ko": "주제가 매번 같게 나오도록 두 직원 모두 가장 역량 높은 모델을 쓰게 하기"
      }
     ],
     "explain": {
      "good": "분류는 기준을 고정해야 하는 분석 작업임. 주제 목록과 모호한 경우의 처리 규칙을 요청에 정해 두면 누가 언제 실행해도 같은 기준으로 세어 결과를 비교할 수 있음.",
      "wrongs": [
       "<b>B:</b> 목록은 고정했지만 <b>직원마다 주제를 추가</b>할 수 있게 함. 사람마다 다른 주제가 생겨 다시 비교할 수 없게 됨.",
       "<b>C:</b> 목록을 정하는 주체와 시점이 <b>실행마다 Claude</b>임. 실행할 때마다 목록이 달라질 수 있어 기준이 고정되지 않음.",
       "<b>D:</b> 기준이 요청에 없으면 어느 모델이든 실행마다 다른 기준으로 판단할 수 있음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "두 결과가 달라진 이유가 Claude의 능력 때문인지, 요청에 정해지지 않은 무언가 때문인지 볼 것."
    },
    {
     "ts": "1.2",
     "lvl": "실전",
     "multi": 2,
     "q": "A retail category manager is preparing a holiday plan with Claude. In one prompt she asks for competitor price movements over the last three months and for promotion ideas within a fixed budget. She applies the same rules to both parts: exactly five items, under 20 words each, no sources needed. The price list comes back with figures she cannot trace, and the five ideas are all minor discount variations. Which TWO changes would BEST fit the two tasks? (Select TWO.)",
     "ko": "유통사 카테고리 매니저가 Claude와 연말 계획을 준비함. 한 프롬프트에서 최근 3개월간 경쟁사 가격 변동과 정해진 예산 안의 프로모션 아이디어를 함께 요청함. 두 부분에 같은 규칙(정확히 5개, 항목당 20단어 이내, 출처 불필요)을 적용함. 가격 목록에는 근거를 확인할 수 없는 숫자가 나오고, 아이디어 다섯 개는 모두 비슷한 할인안임. 두 작업에 가장 잘 맞는 변경 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "For the price movements, use web search or Research and require a source and date for each price cited.",
       "ko": "가격 변동에는 웹 검색이나 연구 기능을 쓰고, 인용한 가격마다 출처와 날짜를 요구하기",
       "ok": true
      },
      {
       "t": "For the promotion ideas, keep only the budget limit, drop the count and word limits, and ask for a wider set.",
       "ko": "프로모션 아이디어에는 예산 조건만 남기고, 개수와 단어 제한을 없애 더 폭넓은 아이디어를 요청하기",
       "ok": true
      },
      {
       "t": "For the price movements, use what Claude learned in training and require a source and date for each price cited.",
       "ko": "가격 변동에는 Claude가 학습한 내용을 쓰고, 인용한 가격마다 출처와 날짜를 요구하기"
      },
      {
       "t": "For the promotion ideas, keep the budget limit, add channel, format and audience rules, and ask for a wider set.",
       "ko": "프로모션 아이디어에는 예산 조건을 유지하고, 채널, 형식, 대상 규칙을 더해 더 폭넓은 아이디어를 요청하기"
      },
      {
       "t": "Keep the same rules for both tasks but raise the limit to ten items so that each list covers more ground.",
       "ko": "두 작업의 규칙은 그대로 두고, 목록이 더 많은 내용을 다루도록 개수만 10개로 늘리기"
      }
     ],
     "explain": {
      "good": "두 작업은 유형이 달라 엄격하게 정할 부분도 다름. 최근 가격 변동은 조사 작업이라 최신 출처를 찾는 기능을 쓰고 가격마다 출처와 날짜를 요구해야 확인할 수 있음. 프로모션 아이디어는 브레인스토밍이라 예산처럼 꼭 지킬 조건만 남기고 수량을 열어 두어야 폭이 넓어짐.",
      "wrongs": [
       "<b>C:</b> 가격의 근거가 <b>Claude가 학습한 내용</b>임. 최근 3개월 가격은 학습 기준 시점 이후일 수 있고, 기억으로 만든 출처는 확신 있어 보여도 따로 확인해야 함.",
       "<b>D:</b> 폭을 넓힌다면서 <b>채널, 형식, 대상 규칙을 추가</b>함. 조건이 늘면 아이디어가 다시 비슷해짐.",
       "<b>E:</b> 두 작업에 같은 규칙을 거는 문제가 그대로임. 개수를 늘려도 가격에는 출처가 없고 아이디어 조건도 줄지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "hint": "두 작업이 각각 조사, 분석, 초안 작성, 브레인스토밍 중 무엇인지 먼저 정한 뒤 보기를 볼 것."
    },
    {
     "ts": "1.3",
     "lvl": "기초",
     "q": "A marketing manager at a fintech startup opens a brand-new chat, outside any Project, and types, \"Write a launch email for our new budgeting app.\" The very first reply is generic, describes features the app does not have, and addresses readers as new prospects. The email is meant only for existing customers who already use the company's savings product. What is the MOST likely cause?",
     "ko": "핀테크 스타트업의 마케팅 매니저가 프로젝트 밖에서 완전히 새 채팅을 열고 \"새 가계부 앱 출시 이메일 써 줘\"라고 입력함. 첫 답변부터 일반적인 내용이고, 앱에 없는 기능을 설명하며, 독자를 신규 잠재 고객으로 대함. 이 이메일은 회사의 저축 상품을 이미 쓰는 기존 고객에게만 보낼 예정임. 가장 가능성이 높은 원인은 무엇인가?",
     "opts": [
      {
       "t": "The request left out who the readers are, the app's real features, and the limits the email had to meet.",
       "ko": "요청에 독자가 누구인지, 앱의 실제 기능, 이메일이 지켜야 할 조건이 빠졌기 때문임",
       "ok": true
      },
      {
       "t": "The chat had grown so long that the readers, the app's real features, and the email's limits were compressed.",
       "ko": "채팅이 너무 길어져 독자, 앱의 실제 기능, 이메일 조건이 요약되면서 약해졌기 때문임"
      },
      {
       "t": "The model tier was too light to infer the readers, the app's real features, and the limits the email had to meet.",
       "ko": "모델 등급이 가벼워서 독자, 앱의 실제 기능, 이메일이 지켜야 할 조건을 추론하지 못했기 때문임"
      },
      {
       "t": "The Project's knowledge files describing the readers and the app's real features are out of date and need replacing.",
       "ko": "독자와 앱의 실제 기능을 담은 프로젝트 지식 파일이 낡아서 교체해야 하기 때문임"
      }
     ],
     "explain": {
      "good": "새 채팅의 첫 응답부터 틀렸으므로 문제 위치는 프롬프트임. 요청에는 작업 한 줄만 있고 독자, 실제 기능, 조건이 모두 빠져 있어서 Claude가 일반론과 그럴듯한 기능으로 빈 곳을 채웠음.",
      "wrongs": [
       "<b>B:</b> 대화가 길어서 생기는 문제는 <b>긴 대화 중간부터</b> 나타남. 이번에는 새 채팅의 첫 응답부터 틀렸음.",
       "<b>C:</b> 요청에 없는 정보는 어느 모델도 <b>추론할 수 없음</b>. 모델 등급을 올려도 같은 일반론이 나옴.",
       "<b>D:</b> 프로젝트 밖의 새 채팅이라 <b>지식 파일</b>이 쓰이지 않았음. 낡은 설정은 잘 되던 결과가 어긋날 때 의심함."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "증상이 나타난 시점과 채팅을 연 위치를 함께 볼 것."
    },
    {
     "ts": "1.3",
     "lvl": "실전",
     "multi": 2,
     "q": "An operations analyst uses a Claude Project to prepare a monthly logistics cost summary. This month the summary quotes last quarter's carrier rates. New rates took effect two weeks ago, and she uploaded the new rate sheet to the Project's knowledge base next to the old one. She also notices that the totals are off by small amounts, which colleagues say happened in earlier months too. Which TWO actions address the causes of these problems? (Select TWO.)",
     "ko": "운영 분석가가 Claude 프로젝트에서 월간 물류비 요약을 만듦. 이번 달 요약에는 지난 분기 운송 요금이 인용됨. 새 요금은 2주 전부터 적용됐고, 분석가는 새 요금표를 프로젝트 지식 기반의 이전 요금표 옆에 올려 둠. 또 합계가 조금씩 틀리는데, 동료들은 이전 달에도 그랬다고 함. 두 문제의 원인을 해결하는 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Remove the old rate sheet from the Project's knowledge base so that only the current rates remain.",
       "ko": "프로젝트 지식 기반에서 이전 요금표를 지워 현재 요금만 남기기",
       "ok": true
      },
      {
       "t": "Have the totals produced by running the calculation with code execution rather than written in text.",
       "ko": "합계는 글로 쓰는 대신 코드 실행으로 계산해서 내게 하기",
       "ok": true
      },
      {
       "t": "Keep the old rate sheet in the Project's knowledge base and add a note saying which rates are current.",
       "ko": "이전 요금표는 프로젝트 지식 기반에 그대로 두고, 어느 요금이 현재 요금인지 메모를 덧붙이기"
      },
      {
       "t": "Have the totals confirmed by asking Claude to check its own math rather than running a new calculation.",
       "ko": "새로 계산하는 대신 Claude에게 자기 계산이 맞는지 점검하게 해서 합계를 확인하기"
      },
      {
       "t": "Switch the whole Project to the most capable model so that both the rates and the totals become reliable.",
       "ko": "요금과 합계가 모두 정확해지도록 프로젝트 전체를 가장 역량 높은 모델로 바꾸기"
      }
     ],
     "explain": {
      "good": "두 문제는 원인이 다름. 옛 요금이 인용된 것은 새 요금표를 올리면서 이전 파일을 지우지 않은 낡은 설정 때문이라 이전 요금표를 지워야 함. 합계가 매달 조금씩 틀리는 것은 계산을 글로 처리한 기능 선택 문제라 코드 실행으로 계산해야 함.",
      "wrongs": [
       "<b>C:</b> 이전 요금표를 <b>지식 기반에 그대로</b> 둠. 메모를 덧붙여도 두 요금표가 함께 남아 있어 옛 요금이 다시 인용될 수 있음.",
       "<b>D:</b> 합계를 확인하는 방법이 <b>Claude의 자기 점검</b>임. 같은 방식으로 만든 답은 검증이 되지 않고, 글로 계산하는 방식도 그대로임.",
       "<b>E:</b> 모델을 바꿔도 지식 기반의 옛 요금표는 그대로 남고, 계산을 글로 처리하는 방식도 바뀌지 않음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "두 문제의 원인이 같은 층에 있는지 다른 층에 있는지 먼저 나눌 것."
    }
   ]
  }
 ]
};
