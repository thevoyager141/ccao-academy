/* PART 02: 기능·모델·컨텍스트 선택 (D3, 15%) */
window.CCAO.p3 = {
 "id": "p3",
 "lessons": [
  {
   "id": "p1c1",
   "ch": "CH 1",
   "obj": "3.1",
   "title": "작업 진입점 선택",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 03 · 기능·모델·컨텍스트 선택",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D3 기능·모델·컨텍스트 선택<span class=\"en\">(Capability, Model, and Context Selection)</span></li>\n        <li>주제: 프롬프트를 쓰기 전의 선택. 어떤 기능으로 시작할지, 어떤 모델과 노력 수준을 쓸지, 긴 대화를 어떻게 관리할지</li>\n        <li>출제 비중: 15%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[작업 진입점 선택|p1c1]]</td><td>기능 선택<span class=\"en\">(Capability Selection)</span></td></tr>\n        <tr><td>CH 2</td><td>[[모델 등급과 노력 수준|p1c2]]</td><td>모델과 노력 수준 선택<span class=\"en\">(Model and Effort Selection)</span></td></tr>\n        <tr><td>CH 3</td><td>[[요구 조건별 모델 배정|p1c3]]</td><td>모델과 노력 수준 선택<span class=\"en\">(Model and Effort Selection)</span></td></tr>\n        <tr><td>CH 4</td><td>[[컨텍스트 한도와 메모리 관리|p1c4]]</td><td>컨텍스트와 메모리 관리<span class=\"en\">(Context and Memory Management)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황: 담당자의 역할, 처리할 일, 조건. 조건의 예\n          <ul>\n            <li>반복 여부</li>\n            <li>분량과 마감</li>\n            <li>독자</li>\n            <li>최신 정보 필요 여부</li>\n            <li>대화 길이</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>어떤 기능이 가장 적합한가?<span class=\"en\">(Which feature BEST fits?)</span></li>\n            <li>어떤 모델 선택이 가장 적절한가?<span class=\"en\">(Which model choice is MOST appropriate?)</span></li>\n            <li>담당자가 먼저 할 일은?<span class=\"en\">(What should the manager do FIRST?)</span></li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>항상 가장 강력한 모델</li>\n            <li>일과 무관한 기능 켜기</li>\n            <li>품질이 떨어진 대화 안에서 지시 반복</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/claude-platform-model-foundations\" target=\"_blank\" rel=\"noopener\">모듈 1 Claude 플랫폼과 모델 기초<span class=\"en\">(Claude Platform &amp; Model Foundations)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 ① 도구·모델 선택 단계</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "작업 진입점(entry point): Claude로 일을 시작하는 방식",
     "html": "<h4>① 네 가지 진입점</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>진입점</th><th>정체</th><th>맞는 일</th></tr>\n        <tr><td>채팅(Chat)</td><td>별도 설정 없이 질문하고 답을 받는 기본 대화 화면</td><td>일회성 질문, 빠른 초안, 아이디어 탐색</td></tr>\n        <tr><td>프로젝트(Projects)</td><td>반복 업무용 작업 공간. 지침, 참고 자료, 전용 대화 목록을 함께 보관</td><td>같은 배경 설명이 매번 필요하고 결과 형식이 일정한 반복 업무</td></tr>\n        <tr><td>아티팩트(Artifacts)</td><td>대화 옆에 따로 열리는 결과물. 문서, 표, 보고서, 작은 도구 등</td><td>받는 사람이 열어서 읽고 고칠 결과물</td></tr>\n        <tr><td>연구(Research)</td><td>여러 번 검색하고 결과를 이어 붙여 하나의 조사 결과로 묶는 기능. 유료 플랜</td><td>여러 출처를 깊이 조사하고 비교해야 하는 일. 특히 최근 정보</td></tr>\n      </table></div>\n      <h4>② 채팅</h4>\n      <ul>\n        <li>대화는 기록에 저장. 나중에 이어서 사용 가능</li>\n        <li>메모리(memory)와 이전 채팅 검색(chat search, 유료 플랜)이 이전 대화의 맥락 일부를 새 대화로 연결. 메모리는 [[CH 4|p1c4]]에서 설명</li>\n        <li>한계: 모든 대화에 적용되는 지시와 정리된 참고 자료 없음</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 채팅에 맞는 요청</span>다음 주 금요일 팀 워크숍 장소 변경 공지 문구를 세 가지 버전으로 써 줘. 각 버전은 두 문장 이내로.</div>\n      <h4>③ 프로젝트</h4>\n      <ul>\n        <li>프로젝트 지침(Project instructions): 프로젝트 안의 모든 대화에 똑같이 적용되는 지시. 어조, 기본 형식, 검토 습관 등</li>\n        <li>지식 기반(knowledge base): 한 번 올려 두면 대화마다 다시 올리지 않아도 참고하는 파일 모음. 정책, 브랜드 가이드, 지난 보고서 등</li>\n        <li>같은 프로젝트의 대화끼리 지침과 지식 기반을 공유. 서로의 대화 내용은 공유하지 않음</li>\n        <li>프로젝트가 필요하다는 신호: 지난주에 붙여넣은 배경 문단을 이번 주에 또 붙여넣는 상황</li>\n      </ul>\n      <div class=\"fig\"><b>주간 SNS 성과 보고 프로젝트 구성</b><br>\n📁 주간 SNS 성과 보고&nbsp;&nbsp;<span class=\"an\">← 프로젝트</span><br>\n&nbsp;├─ 프로젝트 지침&nbsp;&nbsp;<span class=\"an\">← 모든 대화에 적용</span><br>\n&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;독자는 마케팅 본부장. 결론과 다음 주 조치를 먼저<br>\n&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;표는 채널, 도달, 참여율, 전주 대비 4열<br>\n&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;원자료에 없는 수치는 \"자료 없음\"으로 표시<br>\n&nbsp;└─ 지식 기반&nbsp;&nbsp;<span class=\"an\">← 대화마다 참고하는 파일</span><br>\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;브랜드 톤 가이드.pdf, 채널별 성과 지표 정의.docx, 지난 4주 보고서\n      </div>\n      <h4>④ 아티팩트</h4>\n      <ul>\n        <li>대화 답변 사이에 섞이지 않고 따로 열리는 결과물. 열어 둔 채로 수정 요청 가능</li>\n        <li>대화 안에서 읽고 바로 쓸 답은 대화 속 답변으로 충분</li>\n        <li>코드를 직접 쓰지 않아도 대화로 요청해 팀 내부용 대시보드 같은 작동하는 도구 제작 가능</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 아티팩트로 받을 요청</span>첨부한 신제품 사양서로 보도자료 초안을 별도 문서로 만들어 줘. 제목, 리드 문단, 본문 세 문단, 회사 소개 순서로. 홍보팀이 이 문서를 직접 고쳐서 배포할 예정이야.</div>\n      <h4>⑤ 연구와 웹 검색</h4>\n      <ul>\n        <li>필요한 이유: 모델은 학습 기준 시점(training cutoff) 이후의 정보를 모름. 학습 기준 시점은 모델이 학습한 자료의 마지막 시점</li>\n        <li>연구: 검색과 정리를 여러 번 반복해 하나의 조사 결과로 묶음. 출처 포함</li>\n        <li>웹 검색(web search): 입력창 \"+\" 메뉴의 \"웹 검색\"으로 대화마다 켜고 끄는 검색 기능. 모든 플랜에서 사용 가능</li>\n        <li>새로운 Claude 환경에는 웹 검색 토글이 없음. Claude가 도움이 될 때 검색</li>\n        <li>Team·Enterprise 플랜: 조직 소유자(Owner)가 먼저 켜야 구성원이 웹 검색 사용 가능 (<a href=\"https://support.claude.com/ko/articles/10684626\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n        <li>간단한 최신 정보 확인은 웹 검색으로 충분</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 연구에 맞는 요청</span>최근 90일 동안 국내 커피 프랜차이즈 세 곳의 멤버십 혜택 변경 내용을 조사해 줘. 보도자료, 기사, 공식 앱 공지를 함께 확인하고, 브랜드별 변경 사항을 표로 비교해. 항목마다 출처를 붙여 줘.</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 웹 검색으로 충분한 요청</span>오늘 발표된 서울시 공공자전거 요금 개편 내용을 확인해서 세 줄로 요약해 줘.</div>\n      <div class=\"callout\">📖 <b>용어 카드</b>\n        <ul>\n          <li><b>플랜(plan)</b>: claude.ai 이용 등급. Free, Pro, Max, Ultra, Team, Enterprise. 등급마다 쓸 수 있는 기능과 사용량이 다름</li>\n        </ul>\n      </div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "기능 층: 진입점 안에서 Claude가 할 수 있는 일을 넓히는 기능",
     "html": "<h4>① 네 가지 기능 층</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>기능</th><th>맡는 일</th><th>업무 예시</th></tr>\n        <tr><td>프로젝트</td><td>맥락. 지침과 참고 자료를 대화마다 적용</td><td>매주 같은 기준으로 쓰는 경쟁사 동향 보고</td></tr>\n        <tr><td>스킬(Skills)</td><td>절차. 특정 유형의 일을 정해진 단계대로 수행</td><td>회사 템플릿에 맞춘 PowerPoint 보고서 서식 정리</td></tr>\n        <tr><td>코드 실행(code execution)</td><td>계산. 계산을 실제로 실행해 값을 냄</td><td>캠페인별 전환율과 전월 대비 증감 계산</td></tr>\n        <tr><td>메모리</td><td>연속성. 대화가 바뀌어도 업무 관련 사실을 이어 줌</td><td>보고 대상 임원 이름, 선호하는 보고 형식</td></tr>\n      </table></div>\n      <ul>\n        <li>네 기능은 서로 독립. 일회성 질문에는 하나도 필요 없고, 반복 분석 업무에는 넷 다 사용 가능</li>\n        <li>스킬: 반복하는 업무 과정을 저장해 뒀다가 불러 쓸 수 있는 폴더. 관련 있는 요청이면 Claude가 골라서 실행. 만드는 방법은 [[PART 05|part:p5]]에서 설명</li>\n        <li>코드 실행: Claude가 코드를 직접 작성하고 실행해 결과를 돌려주는 기능. 사용자가 코드를 쓸 필요 없음. 차트와 내려받을 수 있는 파일(.xlsx, .pptx, .docx, .pdf)도 생성</li>\n      </ul>\n      <h4>② 코드 실행이 필요한 이유</h4>\n      <ul>\n        <li>일반 답변: 가장 그럴듯한 다음 글을 만드는 방식. 숫자도 그럴듯하게만 나올 가능성</li>\n        <li>코드 실행: 계산을 실제로 실행. 검증된 값</li>\n        <li>맞는 일: 보고에 쓰일 수치(합계, 증감률, 전망), 데이터 정리(날짜 형식 통일, 중복 제거), 차트, 실제 파일 생성</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 계산을 글로만 받는 요청</span>첨부한 3개월 광고비와 매출 자료를 보고 채널별 전환율을 알려 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 계산 실행을 지정한 요청</span>첨부한 3개월 광고비와 매출 자료로 채널별 전환율을 계산해 줘. 계산은 코드 실행으로 하고, 계산식과 결과 표를 함께 보여 줘.</div>\n      <h4>③ 프로젝트를 만들지 판단하는 질문</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>질문</th><th>판단</th></tr>\n        <tr><td>이 일이 반복되는가</td><td rowspan=\"3\">두 개 이상 \"예\"이면 프로젝트 생성. 설정에 드는 시간은 보통 두세 번의 대화 안에 회수</td></tr>\n        <tr><td>배경 설명이 매번 같은가</td></tr>\n        <tr><td>결과 형식이 일정한가</td></tr>\n      </table></div>\n      <ul>\n        <li>하나도 해당하지 않는 일회성 업무: 채팅으로 충분</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 매주 새 채팅으로 주간 보고 작성</span>월요일마다 새 대화를 열고 회사 소개, 보고 양식, 지난주 결정 사항을 붙여넣은 뒤 초안을 요청.\n작업 시간의 상당 부분이 배경 입력과 다시 설명하는 데 쓰임.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 같은 일을 프로젝트로 전환</span>양식과 기준 문서는 프로젝트에 한 번 넣어 둠. 월요일에는 이번 주 자료만 올리고 초안을 요청.\n같은 품질의 보고를 더 짧은 시간에 완성.</div>\n      <div class=\"callout\">📖 <b>용어 카드</b>\n        <ul>\n          <li><b>코드(code)</b>: 컴퓨터가 실행할 수 있게 정해진 규칙으로 쓴 명령 글</li>\n          <li><b>.xlsx, .pptx, .docx</b>: Excel, PowerPoint, Word 파일 형식</li>\n        </ul>\n      </div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "진입점과 기능 선택 기준",
     "html": "__MAP:feat__\n      <h4>① 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>한 번 묻고 마칠 질문, 빠른 초안, 아이디어 탐색</td><td>채팅</td><td>그 대화 안에서 끝나는 일. 추가 기능 불필요</td></tr>\n        <tr><td>매주 같은 배경을 붙여넣으며 같은 형식의 결과 작성</td><td>프로젝트</td><td>지침과 지식 기반을 한 번 설정하면 모든 대화가 그 상태에서 시작</td></tr>\n        <tr><td>받는 사람이 열어 읽고 고칠 문서, 표, 보고서</td><td>아티팩트</td><td>대화와 분리된 결과물이라 다듬고 다시 쓰기 쉬움</td></tr>\n        <tr><td>대화 안에서 바로 읽고 쓸 답</td><td>대화 속 답변</td><td>따로 결과물을 만들 이유 없음</td></tr>\n        <tr><td>최근 90일 경쟁사 동향처럼 학습 기준 시점 이후의 여러 출처가 필요</td><td>연구</td><td>여러 단계의 검색과 정리 필요</td></tr>\n        <tr><td>오늘 발표된 내용 하나를 빠르게 확인</td><td>채팅 + 웹 검색</td><td>가벼운 최신 확인에는 웹 검색으로 충분</td></tr>\n        <tr><td>보고에 쓰일 수치 계산, 데이터 정리, 차트, 실제 파일</td><td>코드 실행</td><td>그럴듯한 숫자 대신 실행한 계산값</td></tr>\n        <tr><td>정해진 템플릿을 오래 반복 사용</td><td>프로젝트 + 스킬</td><td>배경은 프로젝트가, 서식 절차는 스킬이 담당</td></tr>\n        <tr><td>반복, 검증된 수치, 일정한 형식이 모두 필요한 월간 성과 보고</td><td>프로젝트 + 코드 실행 + 스킬</td><td>맥락, 계산, 절차를 각각 맡는 기능 조합</td></tr>\n        <tr><td>해석이 필요한 여러 문서로 만드는 중요한 결과물</td><td>지식 기반 + 아티팩트 + Opus</td><td>자료는 지식 기반에, 결과물은 아티팩트로, 해석은 가장 역량 높은 모델로</td></tr>\n      </table></div>\n      <h4>② 확인 순서</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>순서</th><th>확인할 질문</th><th>해당하면 더할 기능</th></tr>\n        <tr><td>1</td><td>반복되는 일인가</td><td>프로젝트</td></tr>\n        <tr><td>2</td><td>최신 정보나 여러 출처가 필요한가</td><td>깊은 조사는 연구, 가벼운 확인은 웹 검색</td></tr>\n        <tr><td>3</td><td>정확한 수치가 필요한가</td><td>코드 실행</td></tr>\n        <tr><td>4</td><td>따로 열어 읽을 결과물인가</td><td>아티팩트</td></tr>\n      </table></div>\n      <ul>\n        <li>어느 질문에도 해당하지 않으면 채팅 하나로 충분</li>\n        <li>정답은 조건에 맞는 기능 조합. 가장 많은 기능을 켠 선택지가 정답은 아님</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 익숙한 채팅 하나로 모든 일을 처리</p><p><b>틀린 이유</b> 반복 업무는 배경을 매번 다시 입력해야 하고, 받는 사람이 고칠 결과물은 대화 답변 사이에 섞임</p><p class=\"mo\"><b>맞는 선택</b> 반복 업무는 프로젝트, 받는 사람이 고칠 결과물은 아티팩트</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 매주 새 채팅을 열고 같은 배경을 다시 붙여넣음</p><p><b>틀린 이유</b> 입력에 매번 시간이 들고, 붙여넣는 사람마다 배경이 조금씩 달라 결과도 달라짐</p><p class=\"mo\"><b>맞는 선택</b> 배경과 형식을 프로젝트 지침과 지식 기반에 한 번 설정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 보고에 쓸 수치를 일반 답변으로 계산</p><p><b>틀린 이유</b> 일반 답변은 그럴듯한 글을 만드는 방식이라 틀린 숫자도 맞는 것처럼 나옴</p><p class=\"mo\"><b>맞는 선택</b> 코드 실행으로 계산하고 계산식도 함께 받기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 최근 시장 동향을 Claude의 기존 지식만으로 답하게 함</p><p><b>틀린 이유</b> 학습 기준 시점 이후의 정보는 모델이 모름. 오래된 내용이 최신처럼 나올 위험</p><p class=\"mo\"><b>맞는 선택</b> 깊은 조사는 연구, 가벼운 확인은 웹 검색</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 오늘 발표 하나를 확인하려고 연구 사용</p><p><b>틀린 이유</b> 검색과 정리를 여러 번 반복하는 기능이라 시간과 사용량만 더 듦</p><p class=\"mo\"><b>맞는 선택</b> 채팅에서 웹 검색</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 여러 출처를 비교해야 하는 조사를 웹 검색 한 번으로 마침</p><p><b>틀린 이유</b> 한두 개 출처만 보고 결론을 내리게 됨</p><p class=\"mo\"><b>맞는 선택</b> 연구</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 한 번 쓰고 끝낼 일에 프로젝트 생성</p><p><b>틀린 이유</b> 설정에 든 시간을 다시 쓸 기회가 없음</p><p class=\"mo\"><b>맞는 선택</b> 채팅</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Monthly onboarding guide",
     "ts": "3.1",
     "q": "Daniel, an HR coordinator at a mid-sized logistics company, updates the new-hire onboarding guide every month. Each time, he opens a new chat and pastes the same leave policy summary, the company tone guide, and a note describing the fixed output format before asking for the update. The policy summary changes about once a year, and the format has never changed. Which approach BEST improves this workflow?",
     "ko": "중견 물류 회사의 HR 코디네이터 Daniel은 매달 신규 입사자 온보딩 안내서를 갱신함. 매번 새 채팅을 열고 같은 휴가 정책 요약, 회사 어조 가이드, 고정된 출력 형식을 적은 메모를 붙여넣은 뒤 갱신을 요청함. 정책 요약은 1년에 한 번 정도 바뀌고 형식은 한 번도 바뀐 적이 없음. 이 업무 방식을 가장 잘 개선하는 방법은 무엇인가?",
     "opts": [
      {
       "t": "Ask Claude to save the leave policy summary, tone guide, and fixed output format to memory, so each new monthly chat recalls them.",
       "ko": "휴가 정책 요약, 어조 가이드, 고정된 출력 형식을 메모리에 저장해 달라고 요청해 매달 새 채팅에서 떠올리게 하기"
      },
      {
       "t": "Combine the leave policy summary, tone guide, and fixed output format into one file, and paste that file into each new monthly chat.",
       "ko": "휴가 정책 요약, 어조 가이드, 고정된 출력 형식을 한 파일로 합쳐 매달 새 채팅에 그 파일을 붙여넣기"
      },
      {
       "t": "Create a Project, add the leave policy summary and tone guide as knowledge, and put the fixed output format in its instructions.",
       "ko": "프로젝트를 만들어 휴가 정책 요약과 어조 가이드는 지식 기반에 넣고, 고정된 출력 형식은 프로젝트 지침에 넣기",
       "ok": true
      },
      {
       "t": "Switch the monthly chat to Opus, so the leave policy summary, tone guide, and fixed output format carry over from last month.",
       "ko": "매달 쓰는 채팅을 Opus로 바꿔 지난달의 휴가 정책 요약, 어조 가이드, 고정된 출력 형식이 이어지게 하기"
      }
     ],
     "hint": "매달 반복되는 수고를 없애는 방법인지, 자료를 맡기는 곳이 그 자료의 성격에 맞는지 볼 것.",
     "explain": {
      "good": "매달 반복되는 일이고, 붙여넣는 배경 자료가 매번 같고, 결과 형식도 일정함. 프로젝트를 만들지 판단하는 세 질문에 모두 해당함. 참고 자료는 지식 기반에, 항상 지킬 형식은 지침에 두면 매달 대화가 그 상태에서 시작됨.",
      "wrongs": [
       "<b>A:</b> 자료를 맡기는 곳이 <b>메모리</b>임. 메모리는 같은 내용을 매번 정확히 기억한다는 보장이 없어서 정책 요약 같은 참고 자료는 지식 기반에 둬야 함.",
       "<b>B:</b> 자료를 한 파일로 모아도 <b>매달 붙여넣는 수고</b>는 그대로 남음. 반복 입력을 없애지 못함.",
       "<b>D:</b> 모델을 바꿔도 <b>이전 대화의 자료가 새 대화로 옮겨지지 않음</b>. 모델 등급은 대화 사이의 연속성과 관계없음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "반복되는 업무, 매번 같은 배경 자료, 일정한 형식이 모두 갖춰졌고 참고 자료는 지식 기반에 두는 것이 맞음",
        "ok": true
       },
       {
        "t": "메모리가 정책 문서를 대화마다 똑같이 기억해 주기 때문에"
       },
       {
        "t": "자료를 한 파일로 합치면 붙여넣는 시간이 충분히 줄어들기 때문에"
       },
       {
        "t": "높은 등급의 모델일수록 이전 대화를 더 잘 기억하기 때문에"
       }
      ],
      "explain": "프로젝트 구축 여부는 반복, 같은 배경, 일정한 형식 세 질문으로 판단함. 정책처럼 확인해야 할 원문은 지식 기반에, 항상 지킬 형식은 지침에 둠."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Competitor membership briefing",
     "ts": "3.1",
     "q": "Riya, a marketing manager at a cosmetics brand, must brief the strategy team next week on how three competing brands changed their membership programs over the last two months. She used web search in a chat and asked one short question per brand. Each answer cited one or two news articles, missed the brands' app notices, and offered no side-by-side comparison. Every claim in the briefing must show its source. What should Riya do next?",
     "ko": "화장품 브랜드의 마케팅 매니저 Riya는 다음 주 전략팀에 경쟁 브랜드 3곳이 지난 두 달 동안 멤버십 프로그램을 어떻게 바꿨는지 보고해야 함. 채팅에서 웹 검색으로 브랜드마다 짧은 질문을 하나씩 했음. 답마다 뉴스 기사 한두 건만 출처로 들었고, 브랜드 앱 공지는 빠졌고, 브랜드끼리 비교한 내용도 없었음. 보고서의 모든 주장에는 출처가 있어야 함. Riya가 다음에 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Run the request through Research, asking it to compare all three brands across news, announcements, and app notices with a source for each claim.",
       "ko": "연구 기능으로 요청을 다시 실행해 뉴스, 회사 발표, 앱 공지를 함께 확인해 세 브랜드를 비교하고 주장마다 출처를 붙이게 하기",
       "ok": true
      },
      {
       "t": "Run the request again with web search, asking it to compare all three brands across news, announcements, and app notices with a source for each claim.",
       "ko": "웹 검색으로 요청을 다시 실행해 뉴스, 회사 발표, 앱 공지를 함께 확인해 세 브랜드를 비교하고 주장마다 출처를 붙이게 하기"
      },
      {
       "t": "Run the request in a chat without search, asking Claude to compare all three brands from what it already knows with a source for each claim.",
       "ko": "검색 없이 채팅에서 요청해 Claude가 이미 아는 내용으로 세 브랜드를 비교하고 주장마다 출처를 붙이게 하기"
      },
      {
       "t": "Run the same three questions again with web search after switching the chat to Opus at maximum effort, then paste the answers together.",
       "ko": "채팅을 Opus와 최대 노력 수준으로 바꾼 뒤 웹 검색으로 같은 질문 세 개를 다시 하고 답을 이어 붙이기"
      }
     ],
     "hint": "지금 결과에 무엇이 모자란지 보고, 그 부족이 어떤 기능의 차이에서 오는지 생각할 것.",
     "explain": {
      "good": "지난 두 달의 변화를 여러 종류의 출처에서 모아 비교해야 하는데 웹 검색으로 받은 답은 한두 개 출처에 그쳤음. 검색과 정리를 여러 번 반복해 하나의 조사 결과로 묶는 연구 기능이 이 조건에 맞음.",
      "wrongs": [
       "<b>B:</b> 같은 요청이라도 도구가 <b>웹 검색</b>이면 가벼운 확인에 그침. 여러 출처를 비교하는 조사를 웹 검색으로 마치면 한두 개 출처로 결론을 내리게 됨.",
       "<b>C:</b> <b>Claude가 이미 아는 내용</b>은 학습 기준 시점 이전의 정보임. 지난 두 달의 변화는 빠지거나 틀릴 수 있음.",
       "<b>D:</b> 모델과 노력 수준을 올려도 <b>검색 범위는 그대로</b>임. 한두 개 출처에 그치는 문제는 추론 깊이로 해결되지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    }
   ]
  },
  {
   "id": "p1c2",
   "ch": "CH 2",
   "obj": "3.2",
   "title": "모델 등급과 노력 수준",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "모델 등급(model tier): 속도와 철저함의 균형을 다르게 맞춘 Claude 모델의 단계",
     "html": "<h4>① 모델 등급</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>등급</th><th>성격</th><th>맞는 일</th></tr>\n        <tr><td>Haiku</td><td>가장 빠르고 효율적</td><td>기준이 정해진 분류, 항목 추출, 짧은 고정 문구를 대량으로 처리</td></tr>\n        <tr><td>Sonnet</td><td>속도와 역량의 균형</td><td>초안 작성, 여러 자료 종합, 일반 분석, 문서 검토</td></tr>\n        <tr><td>Opus</td><td>Haiku·Sonnet·Opus 중 가장 철저함. 응답이 느리고 사용량이 많음</td><td>미묘한 판단, 여러 단계의 추론, 해석이 필요한 자료, 고객·경영진에게 가는 결과물</td></tr>\n      </table></div>\n      <ul>\n        <li>등급은 일의 복잡도와 오류 비용에 맞춤. 빠르고 저렴한 등급으로 충분한 일은 내려서 씀</li>\n        <li>Anthropic 공식 안내: 대부분의 지식 업무는 Opus에서 시작. 무료 플랜은 Haiku와 Sonnet만 제공 (<a href=\"https://academy.claude.com/tutorials/choosing-the-right-claude-model\" target=\"_blank\" rel=\"noopener\">Claude 아카데미 'Choosing a Claude model for knowledge workers' ↗</a>)</li>\n        <li>과거 Haiku·Sonnet·Opus 세 등급이던 모델 구성이 Opus보다 역량이 높은 Fable 추가로 업데이트됨</li>\n        <li>Fable은 플랜에 따라 쓰는 방식이 다르고 사용 한도를 더 빨리 씀</li>\n      </ul>\n      <h4>② 노력 수준(effort)</h4>\n      <ul>\n        <li>Claude가 응답마다 들이는 사고의 양을 정하는 설정</li>\n        <li>같은 모델 안에서 품질과 속도·사용량을 조절. 모델을 바꾸기 전에 먼저 조절해 볼 수 있는 설정</li>\n        <li>높을수록 더 철저한 응답. 대신 시간이 오래 걸리고 사용 한도에 빨리 도달</li>\n        <li>모델마다 권장 수준을 메뉴에 \"기본값\"으로 표시</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>노력 수준</th><th>맞는 일</th></tr>\n        <tr><td>낮음, 중간</td><td>일상적인 작업. 사용 한도를 덜 씀</td></tr>\n        <tr><td>높음</td><td>품질과 속도의 균형</td></tr>\n        <tr><td>매우 높음 (xhigh)</td><td>오래 걸리는 코딩과 에이전트 작업. Opus 4.7 이상 모델에서 선택 가능</td></tr>\n        <tr><td>최대</td><td>가장 깊은 추론과 철저한 분석이 필요한 작업</td></tr>\n      </table></div>\n      <ul>\n        <li>사고(thinking)와는 별개의 설정. 사고는 Claude가 답하기 전에 문제를 나누고 계획하는 과정이며, 화면에서 펼쳐 볼 수 있음</li>\n        <li>현재 주요 모델(Opus 5.5, Sonnet 5.5, Haiku 5.5 등)은 사고를 끌 수 없음. 사고 토글이 보이지 않으며, 사고의 양은 노력 수준으로 조절</li>\n      </ul>\n      <h4>③ 모델 메뉴(model selector)</h4>\n      <ul>\n        <li>위치: 입력창의 전송 버튼 옆 모델 이름</li>\n        <li>모델 이름을 누르면 모델 목록과 노력 수준 메뉴 표시</li>\n        <li>대화 중간에도 변경 가능. 다음 응답부터 적용</li>\n        <li>설정 방법: <a href=\"https://support.claude.com/ko/articles/8664678\" target=\"_blank\" rel=\"noopener\">도움말 '모델, 노력, 사고 설정 변경' ↗</a></li>\n      </ul>\n      <div class=\"screen\"><div class=\"sbar\">화면 예시 · 전송 버튼 옆 모델 메뉴</div>\n&nbsp;Fable 5.2<br>\n&nbsp;Opus 5.5<br>\n<span class=\"sel\">&nbsp;Sonnet 5.5&nbsp;&nbsp;✓&nbsp;</span><br>\n&nbsp;Haiku 5.5<br>\n&nbsp;더 많은 모델<br>\n&nbsp;노력&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;높음 ›\n      </div>\n      <p class=\"cap\">모델 이름을 누르면 열리는 메뉴. 실제 화면과 글자 배치 차이 있음</p>\n      <div class=\"callout\">📖 <b>용어 카드</b>\n        <ul>\n          <li><b>사용 한도(usage limit)</b>: 일정 기간 안에 쓸 수 있는 사용량의 상한. 플랜마다 다름</li>\n          <li><b>에이전트(agent)</b>: 목표를 받으면 도구를 쓰며 여러 단계를 스스로 이어서 수행하는 AI</li>\n        </ul>\n      </div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "등급 변경으로 해결되는 문제",
     "html": "<h4>① 어느 등급에서나 남는 특성</h4>\n      <ul>\n        <li>응답이 매번 달라짐: 같은 질문에도 다른 답. 일관성이 필요한 일에는 검토 단계 필요</li>\n        <li>확신 있는 어조와 정확성은 별개: 틀린 수치도 맞는 수치처럼 매끄럽게 작성</li>\n        <li>컨텍스트 윈도우(context window)의 한도: 대화가 길어지면 앞부분이 요약됨 ([[CH 4|p1c4]])</li>\n        <li>학습 기준 시점: 그 뒤의 정보에는 웹 검색, 연구, 연결한 자료 필요</li>\n        <li>설정한 절차도 결과 변동: 스킬은 변동을 줄이지만 없애지 못함. 검토 계속 필요</li>\n      </ul>\n      <h4>② 증상별 조치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>증상</th><th>등급·노력 수준 변경으로 해결</th><th>맞는 조치</th></tr>\n        <tr><td>깊이가 필요한 분석이 얕게 나옴 (빠른 등급이나 낮은 노력 수준)</td><td>해결</td><td>노력 수준을 올리거나 Sonnet, Opus로 변경</td></tr>\n        <tr><td>규칙이 정해진 대량 작업이 느리고 사용량이 많음</td><td>해결</td><td>노력 수준을 낮추거나 Haiku로 변경</td></tr>\n        <tr><td>첫 응답부터 일반론만 나옴</td><td>해결 안 됨</td><td>독자, 목적, 배경, 형식을 요청에 추가 ([[PART 01|part:p1]])</td></tr>\n        <tr><td>계산 결과가 미묘하게 틀림</td><td>해결 안 됨</td><td>코드 실행으로 계산</td></tr>\n        <tr><td>최근 정보가 틀리거나 빠짐</td><td>해결 안 됨</td><td>웹 검색이나 연구 사용</td></tr>\n        <tr><td>긴 대화 후반에 초반 지시를 지키지 않음</td><td>해결 안 됨</td><td>요약 후 새 대화로 이어 가기 ([[CH 4|p1c4]])</td></tr>\n        <tr><td>확신 있게 쓴 인용·수치가 의심됨</td><td>해결 안 됨</td><td>원자료와 대조해 검증 ([[PART 02|part:p2]])</td></tr>\n      </table></div>\n      <h4>③ 예시</h4>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 증상과 맞지 않는 조치</span>상황: Haiku로 작성한 신규 시장 진출 검토서가 경쟁 구도를 표면적으로만 다룸. 요청에는 목적, 독자, 자료, 목차가 모두 있었음.\n조치: 같은 Haiku 대화에서 \"더 깊이 분석해 줘\"를 세 번 반복.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 증상에 맞는 조치</span>상황: 같은 검토서.\n조치: 해석과 판단이 많은 일이므로 Opus로 바꿔 같은 자료와 요청으로 다시 작성. 결과의 수치와 인용은 원자료와 대조.</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "등급과 노력 수준 선택 기준",
     "html": "__MAP:model__\n      <h4>① 등급별 맞는 일</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>Haiku</th><th>Sonnet</th><th>Opus</th></tr>\n        <tr><td>일의 구조</td><td>규칙과 범주가 정해진 작업</td><td>일반적인 초안, 요약, 분석</td><td>모호하고 해석이 필요한 입력</td></tr>\n        <tr><td>처리 분량</td><td>수백~수천 건</td><td>건별 업무</td><td>소수의 중요한 건</td></tr>\n        <tr><td>오류 비용<br><small>틀렸을 때의 손해</small></td><td>낮음. 나중에 쉽게 수정</td><td>보통</td><td>높음. 고객·경영진에게 전달</td></tr>\n        <tr><td>실무 예시</td><td>문의 분류, 신청서 항목 추출</td><td>보도자료 초안, 회의록 정리, 계약서 요약</td><td>전략 제안, 서로 맞지 않는 조사 결과 종합, 복잡한 계약 검토</td></tr>\n      </table></div>\n      <h4>② 판단 기준</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>조건</th><th>선택</th><th>이유</th></tr>\n        <tr><td>규칙이 정해진 대량 작업, 낮은 오류 비용</td><td>Haiku</td><td>속도 이점이 분량만큼 누적</td></tr>\n        <tr><td>건별 초안, 요약, 일반 분석이고 속도도 중요함</td><td>Sonnet</td><td>역량과 속도의 균형</td></tr>\n        <tr><td>무엇을 쓸지 모를 때</td><td>Opus</td><td>공식 안내의 출발점</td></tr>\n        <tr><td>미묘한 판단, 모호한 입력, 높은 오류 비용</td><td>Opus</td><td>느린 속도를 감수할 가치</td></tr>\n        <tr><td>기준표가 분명한 대량 분류인데 건마다 미묘한 판단 필요</td><td>Opus</td><td>분량보다 판단의 성격 우선</td></tr>\n        <tr><td>모델은 맞는데 깊이가 조금 모자라거나 속도·사용량이 아까움</td><td>같은 모델에서 노력 수준 조절</td><td>모델을 바꾸기 전에 먼저 조절할 수 있는 설정</td></tr>\n      </table></div>\n      <ul>\n        <li>높은 등급의 결과도 검증 대상. 등급은 오류 가능성을 줄일 뿐 없애지 못함</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 품질이 중요하다는 이유로 모든 일에 Opus와 최대 노력 수준 사용</p><p><b>틀린 이유</b> 규칙이 정해진 작업은 빠른 등급으로도 같은 품질. 시간과 사용 한도만 더 씀</p><p class=\"mo\"><b>맞는 선택</b> 일의 구조와 오류 비용에 맞춰 등급 선택</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 분량이 많다는 이유만으로 건마다 미묘한 판단이 필요한 분류에 Haiku 사용</p><p><b>틀린 이유</b> 빠른 등급은 미묘한 판단에서 잘못 분류하는 건이 늘어남</p><p class=\"mo\"><b>맞는 선택</b> 분량보다 판단의 성격 우선. Opus</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 지시 누락, 오래된 정보, 계산 오류를 등급이나 노력 수준 변경으로 해결</p><p><b>틀린 이유</b> 원인이 추론 깊이가 아니라서 상위 등급에서도 같은 문제가 남음</p><p class=\"mo\"><b>맞는 선택</b> 지시 보완, 웹 검색·연구, 코드 실행처럼 원인에 맞는 조치</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ Opus 결과라는 이유로 검증 생략</p><p><b>틀린 이유</b> 상위 등급도 틀린 내용을 확신 있게 씀</p><p class=\"mo\"><b>맞는 선택</b> 수치와 인용은 원자료와 대조 ([[PART 02|part:p2]])</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 한 번 고른 등급을 모든 일에 그대로 씀</p><p><b>틀린 이유</b> 등급은 출발점일 뿐. 결과가 얕거나 너무 느리면 그대로 두면 안 됨</p><p class=\"mo\"><b>맞는 선택</b> 결과를 보고 노력 수준이나 등급 조정</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Donor interview synthesis",
     "ts": "3.2",
     "q": "Tomás, the communications lead at an environmental nonprofit, has notes from 30 interviews with major donors. Many comments are indirect, and several donors contradict each other about which programs matter most. He must turn the notes into recommendations for next year's fundraising strategy, and the board will vote on them in two weeks. Which model choice is MOST appropriate for the synthesis?",
     "ko": "환경 비영리 단체의 커뮤니케이션 책임자 Tomás는 주요 후원자 30명의 인터뷰 기록을 가지고 있음. 의견 중 상당수가 간접적으로 표현되어 있고, 어떤 프로그램이 가장 중요한지에 대해 후원자끼리 서로 다른 말을 함. Tomás는 이 기록으로 내년 모금 전략 권고안을 만들어야 하고, 이사회가 2주 뒤 이 권고안을 표결함. 종합 작업에 가장 적절한 모델 선택은 무엇인가?",
     "opts": [
      {
       "t": "Use Haiku for the synthesis, since thirty sets of donor comments are a large batch to get through before the board vote.",
       "ko": "후원자 30명의 의견은 이사회 표결 전에 처리할 분량이 많으므로 Haiku로 종합하기"
      },
      {
       "t": "Use Sonnet for the synthesis, since it is the official starting point when the model choice is unclear and the board vote is two weeks away.",
       "ko": "모델을 고르기 어려울 때의 공식 출발점이고 이사회 표결까지 2주가 남았으므로 Sonnet으로 종합하기"
      },
      {
       "t": "Use Haiku to sort the donor comments by program, and send the sorted list as the synthesis before the board vote.",
       "ko": "Haiku로 후원자 의견을 프로그램별로 분류하고 그 분류 목록을 이사회 표결 전에 종합 결과로 보내기"
      },
      {
       "t": "Use Opus for the synthesis, since the indirect and conflicting donor comments need careful interpretation before the board vote.",
       "ko": "간접적이고 엇갈리는 후원자 의견을 이사회 표결 전에 신중하게 해석해야 하므로 Opus로 종합하기",
       "ok": true
      }
     ],
     "hint": "인터뷰 건수보다 의견의 성격과 결과가 쓰이는 곳을 볼 것.",
     "explain": {
      "good": "간접적이고 서로 엇갈리는 의견을 해석해 이사회 표결에 쓸 권고안을 만드는 일임. 미묘한 판단, 모호한 입력, 높은 오류 비용이 모두 해당해 Opus가 맞음. 마감이 2주 뒤라 느린 응답도 문제가 되지 않음.",
      "wrongs": [
       "<b>A:</b> 30건은 속도 이점이 쌓일 만한 대량 작업으로 보기 어려움. 이 일을 정하는 조건은 <b>해석의 난이도</b>임.",
       "<b>B:</b> 어떤 모델을 쓸지 모를 때의 공식 출발점은 <b>Opus</b>임. Sonnet은 일상적인 초안과 요약의 기본 선택임.",
       "<b>C:</b> 분류 목록은 권고안이 될 수 없음. <b>해석과 판단 단계</b>를 건너뛰어 결과물의 목적을 채우지 못함."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "간접적이고 엇갈리는 의견을 해석해 고위험 결정에 쓸 결과를 만들어야 함",
        "ok": true
       },
       {
        "t": "인터뷰 기록의 분량이 많아 처리 시간이 오래 걸려서"
       },
       {
        "t": "어떤 모델을 쓸지 모를 때는 Sonnet이 공식 출발점이라서"
       },
       {
        "t": "이사회 자료는 항상 가장 빠른 모델로 먼저 분류해야 해서"
       }
      ],
      "explain": "등급 선택의 근거는 일의 성격임. 모호한 입력의 해석과 높은 오류 비용이 상위 등급을 정당화함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Training feedback labels",
     "ts": "3.2",
     "q": "Aiko, a learning and development specialist at a hotel group, collected 650 short feedback comments after a company-wide service training. Each comment needs exactly one label (content, trainer, schedule, or platform) based on a definition sheet the team already agreed on. The counts will be shared in an internal meeting, and a few wrong labels would not change any decision. Which model choice BEST fits this task?",
     "ko": "호텔 그룹의 교육 담당자 Aiko는 전사 서비스 교육 뒤 짧은 피드백 650건을 모았음. 팀이 이미 합의한 정의표에 따라 의견마다 내용, 강사, 일정, 플랫폼 중 라벨 하나를 붙여야 함. 집계 결과는 내부 회의에서 공유되며, 라벨 몇 개가 틀려도 어떤 결정도 바뀌지 않음. 이 일에 가장 잘 맞는 모델 선택은 무엇인가?",
     "opts": [
      {
       "t": "Use Opus for all 650 comments, since staff feedback may be sensitive even if a few wrong labels would not change any decision.",
       "ko": "직원 피드백에는 민감한 말이 섞일 수 있으므로 650건 모두 Opus로 처리하기"
      },
      {
       "t": "Use Haiku for all 650 comments, since the four labels are fixed and a few wrong labels would not change any decision.",
       "ko": "라벨 네 개가 정해져 있고 몇 건이 틀려도 결정이 바뀌지 않으므로 650건 모두 Haiku로 처리하기",
       "ok": true
      },
      {
       "t": "Use Opus for the first 100 comments and Haiku for the rest, since the early labels set the pattern for all 650 comments.",
       "ko": "앞부분 라벨이 650건 전체의 기준이 되므로 처음 100건은 Opus로, 나머지는 Haiku로 처리하기"
      },
      {
       "t": "Use Sonnet for all 650 comments, since it is the everyday default and a few wrong labels would not change any decision.",
       "ko": "일상 업무의 기본값이고 몇 건이 틀려도 결정이 바뀌지 않으므로 650건 모두 Sonnet으로 처리하기"
      }
     ],
     "hint": "라벨이 미리 정해져 있는지, 분량이 얼마인지, 틀렸을 때 무엇이 달라지는지 확인할 것.",
     "explain": {
      "good": "정의표로 정해진 라벨 네 개를 붙이는 정형 작업이고, 650건으로 분량이 많고, 오류 비용도 낮음. 빠르고 효율적인 Haiku의 조건에 모두 해당함.",
      "wrongs": [
       "<b>A:</b> 판단 근거가 <b>내용의 민감성</b>임. 민감성은 데이터 취급 정책에서 판단할 문제이고, 정해진 라벨을 붙이는 작업의 난이도를 높이지 않음.",
       "<b>C:</b> 처음 100건을 상위 등급으로 처리할 근거가 지문에 없음. 라벨의 <b>기준은 이미 정의표가 정해 두었음</b>.",
       "<b>D:</b> 기본값은 모든 일에 고정하라는 뜻이 아님. 정형, 대량, 저위험 조건이 <b>처음부터 분명하면 바로 Haiku</b>를 고름."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    }
   ]
  },
  {
   "id": "p1c3",
   "ch": "CH 3",
   "obj": "3.2",
   "title": "요구 조건별 모델 배정: 비용·속도·품질",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "비용·속도·품질 조건",
     "html": "<h4>① 세 가지 조건</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>조건</th><th>뜻</th><th>판단 기준</th></tr>\n        <tr><td>비용</td><td>모델을 쓰는 데 드는 대가</td><td>사용량만큼 요금을 내는 방식(API 등)에서는 등급 선택이 곧 요금 선택. 상위 등급일수록 많이 소모</td></tr>\n        <tr><td>속도</td><td>응답을 받기까지 기다리는 시간</td><td>한 건에서는 차이가 작아도 대량 처리나 실시간 응대에서는 누적</td></tr>\n        <tr><td>품질</td><td>결과가 일의 목적을 채우는 정도</td><td>판단이 미묘할수록, 입력이 모호할수록, 되돌리기 어려울수록 높은 품질 필요</td></tr>\n      </table></div>\n      <ul>\n        <li>구독형 claude.ai: 기본적으로 플랜에 포함된 사용 한도 안에서 씀. 응답 속도와 사용 한도의 여유가 비용 역할. 사용 크레딧을 켜면 한도를 넘는 사용량은 따로 결제</li>\n        <li>사용 한도의 종류: 짧은 주기로 다시 채워지는 세션 한도, 유료 플랜의 주간 한도. 수치는 플랜마다 다름</li>\n        <li>과금 방식과 관계없는 공통 기준: 일의 요구보다 높은 등급은 비용이나 한도 낭비, 낮은 등급은 품질 손실</li>\n      </ul>\n      <h4>② 상황 설명 속 조건 표현</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>조건</th><th>문항에 나오는 표현</th><th>판단 방향</th></tr>\n        <tr><td>분량</td><td>수백 건의(hundreds of)<br>대량(high volume)<br>모든 문의(every ticket)<br>매주(each week)</td><td>속도·비용 우선. 빠른 등급</td></tr>\n        <tr><td>구조</td><td>고정 범주(fixed categories)<br>정해진 템플릿(set template)<br>정해진 항목(defined fields)</td><td>규칙이 정해진 작업. 빠른 등급</td></tr>\n        <tr><td>오류 비용</td><td>나중에 쉽게 수정(easy to fix later)<br>내부용(internal only)<br>표본 검토(spot-checked)</td><td>낮음. 빠른 등급 가능</td></tr>\n        <tr><td>모호함</td><td>서로 어긋나는(conflicting)<br>간접적인(indirect)<br>불분명한(unclear)<br>엇갈리는 신호(mixed signals)</td><td>해석 필요. 상위 등급</td></tr>\n        <tr><td>독자·위험도</td><td>이사회(board)<br>고객 제출물(client deliverable)<br>경영진 결정(executive decision)</td><td>높음. 상위 등급</td></tr>\n        <tr><td>대기 시간</td><td>고객 대기 중(customers waiting)<br>실시간 채팅(live chat)<br>몇 분 안에(within minutes)</td><td>속도 우선. 빠른 등급</td></tr>\n      </table></div>\n      <ul>\n        <li>여러 조건이 함께 나올 때: 결과물의 위험도와 판단의 미묘함을 먼저 확인</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 모델을 고르기 전 조건 메모</span>업무: 신규 가입 고객 환영 메일 개인화\n분량: 하루 약 400건\n구조: 고정 템플릿에 이름, 가입 상품, 담당 지점만 채움\n오류 비용: 낮음. 발송 전 샘플 20건을 사람이 확인\n독자: 고객. 내용은 정해진 안내 문구\n선택: Haiku. 규칙이 정해진 대량 작업이고 위험이 낮음</div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 같은 메모 양식, 다른 결론</span>업무: 주요 거래처 재계약 협상 전략 메모\n분량: 1건\n구조: 정해진 틀 없음. 지난 3년 거래 자료, 상대 측 요구 메일, 내부 의견이 서로 엇갈림\n오류 비용: 높음. 연간 계약 조건이 이 메모로 정해짐\n독자: 영업 본부장\n선택: Opus. 입력이 모호하고 판단의 위험이 큼</div>\n      <div class=\"callout\">📖 <b>용어 카드</b>\n        <ul>\n          <li><b>API</b>: 프로그램이 다른 프로그램의 기능을 불러 쓰는 연결 방식. 개발자는 claude.ai 화면 대신 API로 Claude를 호출하고 사용량만큼 요금을 냄</li>\n        </ul>\n      </div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "등급 조정과 단계별 배정",
     "html": "<h4>① 결과를 보고 등급 조정</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>신호</th><th>조정</th></tr>\n        <tr><td>지시와 자료가 충분한데도 분석이 얕음. 서로 맞지 않는 자료를 정리하지 못함. 고객·경영진용 품질에 못 미침</td><td>노력 수준을 올리거나 Opus로 변경</td></tr>\n        <tr><td>품질은 충분한데 대량 처리가 느림. 일상 작업 때문에 사용 한도가 빨리 줄어듦</td><td>노력 수준을 낮추거나 Haiku로 변경</td></tr>\n      </table></div>\n      <ul>\n        <li>시작점: 일상적인 업무는 Sonnet, 무엇을 쓸지 모를 때는 Opus. 조건이 처음부터 분명하면 바로 Haiku나 Opus 선택</li>\n        <li>올리기 전 확인: 지시 누락, 오래된 정보, 계산 오류, 긴 대화의 품질 저하는 등급 문제가 아님 ([[PART 01 CH 5|p7c1]])</li>\n      </ul>\n      <h4>② 단계별 배정</h4>\n      <ul>\n        <li>큰 일을 단계로 나누면 단계마다 요구 조건이 다름. 단계별로 다른 등급 배정 가능</li>\n        <li>규칙이 정해진 처리 단계는 빠른 등급, 해석과 판단 단계는 상위 등급</li>\n        <li>모든 단계를 최상위 등급으로 처리: 규칙이 정해진 단계에서 비용과 시간 낭비</li>\n        <li>모든 단계를 빠른 등급으로 처리: 판단 단계의 품질 손실</li>\n      </ul>\n      <div class=\"fig\"><b>고객 리뷰 분석의 단계별 배정</b><br>\n1단계&nbsp;Haiku&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;리뷰 3,000건을 배송, 품질, 가격, 응대와 긍정·부정으로 분류&nbsp;&nbsp;<span class=\"an\">← 규칙이 정해진 대량 작업</span><br>\n2단계&nbsp;코드 실행&nbsp;&nbsp;&nbsp;범주별 건수와 전월 대비 증감 계산&nbsp;&nbsp;<span class=\"an\">← 정확한 수치</span><br>\n3단계&nbsp;Sonnet&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;집계 결과로 월간 고객 의견 보고 초안 작성&nbsp;&nbsp;<span class=\"an\">← 일상적인 초안</span><br>\n4단계&nbsp;Opus&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;엇갈리는 의견을 해석해 다음 분기 상품 개선 우선순위 제안&nbsp;&nbsp;<span class=\"an\">← 경영진용 판단</span>\n      </div>\n      <h4>③ 사용 한도를 고려한 작업 계획</h4>\n      <ul>\n        <li>상위 등급으로 오래 할 일은 시작 전에 계획. 중간에 한도에 걸려 멈춘 뒤 수습하는 것보다 효율적</li>\n        <li>방법\n          <ul>\n            <li>일을 구간으로 나누기</li>\n            <li>구간별 중간 결과를 프로젝트 지식 기반에 저장</li>\n            <li>한 대화를 끝없이 늘리지 않고 요약에서 새 대화 시작 ([[CH 4|p1c4]])</li>\n          </ul>\n        </li>\n        <li>일상적인 짧은 작업까지 최상위 등급으로 처리하면 정작 필요한 분석에 쓸 여유 감소</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 한도를 고려하지 않은 사용</span>월요일 오전: 메일 제목 아이디어, 맞춤법 수정, 회의 일정 문구를 모두 Opus로 처리\n수요일 오후: 분기 경쟁 분석을 시작하려는데 주간 한도가 거의 남지 않음</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 한도를 고려한 사용</span>짧은 일상 작업: Haiku 또는 Sonnet\n분기 경쟁 분석: Opus. 세 구간으로 나눔\n구간마다 중간 결과를 프로젝트 지식 기반에 저장하고, 다음 구간은 요약으로 시작</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "조건별 모델 배정 기준",
     "html": "__MAP:model__\n      <h4>① 조건별 배정</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>짧은 고객 답장 초안을 대량 생성. 속도와 비용이 깊은 추론보다 중요</td><td>빠르고 비용이 낮은 등급</td><td>단순한 대량 작업에는 빠른 등급</td></tr>\n        <tr><td>실시간 채팅 응대에서 정해진 안내 문구 추천. 고객이 기다리는 중</td><td>Haiku</td><td>대기 시간이 곧 비용</td></tr>\n        <tr><td>일반 보고서, 블로그, 회의록 정리</td><td>Sonnet</td><td>일상 업무의 기본 선택</td></tr>\n        <tr><td>지시와 자료가 충분한데도 전략 분석이 얕음</td><td>노력 수준 상향 또는 Opus</td><td>복잡한 일에서 품질이 모자라면 올림</td></tr>\n        <tr><td>사용량 과금 상황에서 예산 초과. 규칙이 정해진 작업까지 Opus로 처리 중</td><td>규칙이 정해진 작업만 Haiku로 이동</td><td>판단 단계의 품질은 유지하고 낭비만 줄임</td></tr>\n        <tr><td>구독 플랜에서 주중에 사용 한도 소진</td><td>일상 작업은 하위 등급, 복잡한 분석만 Opus</td><td>구독에서는 한도의 여유가 비용 역할</td></tr>\n        <tr><td>한 업무 흐름 안에 규칙이 정해진 단계와 판단 단계가 섞임</td><td>단계별 등급 배정</td><td>단계마다 요구 조건이 다름</td></tr>\n        <tr><td>긴 대화 후반에 품질이 떨어짐</td><td>등급 유지, 요약 후 새 대화</td><td>컨텍스트 문제는 등급으로 해결 안 됨</td></tr>\n      </table></div>\n      <h4>② 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 고객에게 가는 글이라는 이유만으로 최상위 등급 선택</p><p><b>틀린 이유</b> 독자가 고객이어도 정해진 템플릿을 채우는 대량 답장이면 판단이 거의 필요 없음</p><p class=\"mo\"><b>맞는 선택</b> 빠른 등급. 발송 전 표본만 사람이 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 예산을 줄이려고 판단 단계까지 가장 빠른 등급으로 낮춤</p><p><b>틀린 이유</b> 비용은 줄지만 판단 단계의 품질이 떨어져 다시 작업하게 됨</p><p class=\"mo\"><b>맞는 선택</b> 규칙이 정해진 단계만 낮추고 판단 단계는 유지</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 한 업무 흐름의 모든 단계에 같은 등급 사용</p><p><b>틀린 이유</b> 단계마다 요구 조건이 달라 어떤 단계는 낭비, 어떤 단계는 품질 부족</p><p class=\"mo\"><b>맞는 선택</b> 단계별로 등급 배정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 지시 누락, 계산 오류, 긴 대화의 품질 저하에 등급부터 올림</p><p><b>틀린 이유</b> 원인이 추론 깊이가 아니라서 상위 등급에서도 같은 문제가 남음</p><p class=\"mo\"><b>맞는 선택</b> 원인 확인 후 그에 맞는 조치 ([[PART 01 CH 5|p7c1]])</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 등급이 일과 맞지 않는데 기능 끄기나 다른 서비스로 옮기기만으로 해결</p><p><b>틀린 이유</b> 필요 없는 도구·커넥터·웹 검색을 끄는 것은 공식 권장 절약법이지만, 원인이 등급 배정이면 그것만으로 한도가 회복되지 않음</p><p class=\"mo\"><b>맞는 선택</b> 등급 배정 조정. 필요 없는 도구는 함께 끄기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 사용 한도 계획 없이 한 대화를 계속 이어 감</p><p><b>틀린 이유</b> 긴 대화는 사용량이 커지고, 한도에 걸리면 작업이 중간에 멈춤</p><p class=\"mo\"><b>맞는 선택</b> 구간 나누기, 중간 결과 저장, 요약에서 새 대화 시작</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Shallow market-entry analysis",
     "ts": "3.2",
     "q": "Grace, a strategy consultant, is drafting a market-entry report for a client with Sonnet. Her request already states the goal, audience, data files, and required sections. The writing is clean, but the analysis of conflicting market data stays at surface level. She also uses Sonnet on this project for routine formatting and client emails, and those come out fine. The firm is billed by usage, and the report is due in three days. What is the MOST appropriate next step?",
     "ko": "전략 컨설턴트 Grace는 Sonnet으로 고객사의 시장 진출 보고서 초안을 쓰고 있음. 요청에는 목적, 독자, 데이터 파일, 필요한 목차가 이미 들어 있음. 문장은 깔끔한데 서로 엇갈리는 시장 데이터의 분석은 겉핥기에 그침. 이 프로젝트의 일상 서식 작업과 고객 메일도 Sonnet으로 하고 있고 그 결과는 문제가 없음. 회사는 사용량만큼 요금을 내고, 보고서 마감은 3일 뒤임. 다음에 할 일로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Move the conflicting-data analysis, routine formatting, and client emails to Opus for the rest of the project.",
       "ko": "엇갈리는 데이터 분석, 일상 서식 작업, 고객 메일을 남은 프로젝트 기간 동안 모두 Opus로 옮기기"
      },
      {
       "t": "Keep the conflicting-data analysis on Sonnet, and add 'analyze more deeply' to the request before regenerating.",
       "ko": "엇갈리는 데이터 분석을 Sonnet에 그대로 두고 요청에 '더 깊이 분석해 줘'를 넣어 다시 생성하기"
      },
      {
       "t": "Move the conflicting-data analysis to Opus, and keep the routine formatting and client emails on Sonnet.",
       "ko": "엇갈리는 데이터 분석은 Opus로 옮기고, 일상 서식 작업과 고객 메일은 Sonnet에 그대로 두기",
       "ok": true
      },
      {
       "t": "Move the conflicting-data analysis to Haiku, generate several quick versions, and merge the strongest paragraphs.",
       "ko": "엇갈리는 데이터 분석을 Haiku로 옮겨 빠른 버전을 여러 개 만든 뒤 가장 나은 문단을 합치기"
      }
     ],
     "hint": "품질이 모자란 곳이 어디인지, 요금 방식이 올리는 범위에 어떤 영향을 주는지 볼 것.",
     "explain": {
      "good": "요청에 필요한 요소가 이미 있어 명세 부족은 원인이 아님. 엇갈리는 데이터를 해석하는 분석에서만 품질이 모자라므로 그 부분을 Opus로 올림. 사용량만큼 요금을 내는 환경이라 이미 잘 되는 일상 작업까지 올릴 이유가 없음.",
      "wrongs": [
       "<b>A:</b> 올리는 <b>범위</b>가 서식과 메일까지 넓음. 이미 잘 되는 일상 작업을 상위 등급으로 옮기면 요금만 늘어남.",
       "<b>B:</b> 요청은 이미 충분함. 같은 모델에서 <b>지시만 세게</b> 반복하면 추론 깊이가 모자란 문제가 그대로 남음.",
       "<b>D:</b> 해석이 필요한 분석을 <b>더 빠른 등급</b>으로 내림. 얕은 버전을 여러 개 합쳐도 깊이는 생기지 않음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "요청은 충분하고, 품질 부족은 엇갈리는 데이터 분석에서만 생기며, 사용량 과금이라 올리는 범위를 좁혀야 함",
        "ok": true
       },
       {
        "t": "모든 일을 최상위 모델로 옮기는 것이 컨설팅 업계의 표준 관행이라서"
       },
       {
        "t": "3일이면 가장 빠른 모델로 여러 번 다시 써서 합칠 시간이 충분해서"
       },
       {
        "t": "Sonnet은 고객용 보고서에 쓸 수 없다는 규정이 있어서"
       }
      ],
      "explain": "등급을 올릴지와 어디까지 올릴지는 품질 부족이 생기는 위치와 과금 방식으로 정함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Live chat reply suggestions",
     "ts": "3.2",
     "q": "Marcus, a customer support lead at an online electronics store, wants Claude to suggest replies to agents during live chats. Most questions are routine, such as delivery times, password resets, and return steps, and an approved answer already exists for each one. Customers wait in the chat window while agents read the suggestion, and supervisors spot-check a sample of replies every day. Which model setup BEST fits this use?",
     "ko": "온라인 전자제품 매장의 고객 지원 리드 Marcus는 실시간 채팅 중에 Claude가 상담원에게 답변을 추천하게 하려 함. 질문 대부분은 배송 기간, 비밀번호 재설정, 반품 절차 같은 일상 질문이고, 질문마다 승인된 답변이 이미 있음. 상담원이 추천 답변을 읽는 동안 고객은 채팅창에서 기다리고, 관리자는 매일 일부 답변을 표본으로 확인함. 이 용도에 가장 잘 맞는 모델 설정은 무엇인가?",
     "opts": [
      {
       "t": "Use Opus for the reply suggestions, since the answers go straight to customers who are waiting in the chat window.",
       "ko": "답변이 채팅창에서 기다리는 고객에게 바로 가므로 Opus로 답변을 추천하기"
      },
      {
       "t": "Use Haiku at maximum effort for the reply suggestions, since customers waiting in the chat window deserve the deepest reasoning.",
       "ko": "채팅창에서 기다리는 고객에게는 가장 깊은 추론이 필요하므로 Haiku를 최대 노력 수준으로 써서 답변을 추천하기"
      },
      {
       "t": "Use Sonnet for the reply suggestions, since it balances quality and speed for customers waiting in the chat window.",
       "ko": "채팅창에서 기다리는 고객에게 품질과 속도의 균형이 맞으므로 Sonnet으로 답변을 추천하기"
      },
      {
       "t": "Use Haiku for the reply suggestions, since the answers are pre-approved and customers are waiting in the chat window.",
       "ko": "답변이 미리 승인되어 있고 고객이 채팅창에서 기다리므로 Haiku로 답변을 추천하기",
       "ok": true
      }
     ],
     "hint": "답변 내용이 얼마나 정해져 있는지와 고객이 기다리는 상황을 함께 볼 것.",
     "explain": {
      "good": "승인된 답변이 있는 일상 질문이라 깊은 추론이 필요 없음. 고객이 채팅창에서 기다리므로 대기 시간이 곧 비용임. 빠르고 효율적인 Haiku가 조건에 맞고, 매일 하는 표본 확인이 품질을 받쳐 줌.",
      "wrongs": [
       "<b>A:</b> <b>고객에게 간다는 이유만으로</b> 최상위 등급을 고름. 정해진 답변을 고르는 일이라 판단이 거의 필요 없고 응답만 느려짐.",
       "<b>B:</b> 모델은 맞는데 노력 수준을 <b>최대</b>로 올림. 노력 수준이 높을수록 응답이 오래 걸려 기다리는 고객에게 맞지 않음.",
       "<b>C:</b> Sonnet으로도 일은 됨. 다만 정해진 답변을 고르는 일에 균형형 등급은 필요 이상이고, 고객이 기다리는 상황에서는 <b>더 빠른 등급</b>이 맞음."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    }
   ]
  },
  {
   "id": "p1c4",
   "ch": "CH 4",
   "obj": "3.3",
   "title": "컨텍스트 한도와 메모리 관리",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "컨텍스트 윈도우(context window): Claude가 한 번에 읽을 수 있는 분량의 한도",
     "html": "<h4>① 컨텍스트 윈도우</h4>\n      <ul>\n        <li>단위: 토큰(token). 모델이 글을 읽고 쓰는 기본 단위. 단어 하나 또는 단어의 일부</li>\n        <li>차지하는 것: 주고받은 메시지, 붙여넣은 글, 올린 파일, 켜 둔 도구와 커넥터</li>\n        <li>남은 분량은 직접 확인하기 어려움. 대화가 길어질수록 감소</li>\n        <li>긴 대화와 큰 파일 여러 개가 겹치면 한도에 빨리 도달</li>\n      </ul>\n      <h4>② 자동 컨텍스트 관리(automatic context management)</h4>\n      <ul>\n        <li>대화가 한도에 가까워지면 Claude가 앞부분 메시지를 요약해 대화를 이어 가는 기능</li>\n        <li>조건: 유료 플랜, 코드 실행 켜짐</li>\n        <li>요약 뒤에도 전체 기록은 참고용으로 남음. 세부 내용은 요약으로 줄어듦</li>\n        <li>결과: 초반에 준 자세한 지시가 후반에 약하게 반영될 가능성. Claude가 지시를 무시했다고 단정하지 않음</li>\n        <li>요약이 일어난 긴 대화는 사용 한도를 더 많이 사용</li>\n      </ul>\n      <h4>③ 품질 저하 신호</h4>\n      <ul>\n        <li>초반에 정한 형식(표 구성, 분량, 용어 규칙)을 후반 답변에서 지키지 않음</li>\n        <li>이미 정한 기준이나 결정을 다시 묻거나 다르게 적용</li>\n        <li>처음에 정한 평가 틀에서 벗어난 결론</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>문제가 보인 시점</th><th>원인</th><th>다루는 곳</th></tr>\n        <tr><td>첫 응답부터</td><td>요청 부족</td><td>[[PART 01|part:p1]]</td></tr>\n        <tr><td>처음에는 잘 되다가 대화가 길어지며</td><td>컨텍스트 저하</td><td>이 챕터, [[PART 01 CH 5|p7c1]]</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 긴 대화의 품질 저하</span>[1번째 메시지] 공급업체 평가는 가격 30%, 품질 25%, 납기 20%, 지원 15%, 보안 10% 가중치로 해 줘. 결과는 5열 표로.\n… 3시간 동안 자료 업로드와 수정 요청 40여 회 …\n[45번째 응답] 신규 공급업체 2곳을 가격, 품질, 납기 3개 항목만으로 평가하고 가중치 없이 평균을 냄.</div>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "재시작·요약·저장과 메모리 관리",
     "html": "<h4>① 품질 저하에 대한 세 가지 대응</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>대응</th><th>하는 일</th><th>맞는 때</th></tr>\n        <tr><td>재시작(restart)</td><td>새 대화 열기. 프로젝트 안이면 지침과 지식 기반은 그대로 적용. 이전 대화 내용은 이어지지 않음</td><td>대화가 회복하기 어려울 만큼 방향을 잃음. 같은 업무 흐름에서 새 과제 시작</td></tr>\n        <tr><td>요약 후 이어 가기(summarize)</td><td>결정 사항, 진행 중인 작업, 남은 질문을 요약받아 새 대화 첫머리에 붙여넣기</td><td>진행 내용은 이어 가야 하지만 품질이 떨어진 대화는 그만 쓰고 싶음</td></tr>\n        <tr><td>영구 저장(persist)</td><td>앞으로도 필요한 정보를 메모리나 지식 기반에 저장</td><td>이번 대화가 끝난 뒤에도 계속 쓰일 정보</td></tr>\n      </table></div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 요약 요청</span>새 대화로 옮겨서 이어 가려고 해. 지금까지 내용을 아래 세 항목으로 정리해 줘.\n1. 확정된 결정 사항(평가 기준과 가중치 포함)\n2. 진행 중인 작업과 현재 단계\n3. 아직 답이 나오지 않은 질문\n항목마다 글머리표로 쓰고, 수치는 원래 값 그대로.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 새 대화 첫머리에 붙여넣는 요약</span>[이전 대화 요약: 공급업체 평가]\n결정 사항: 가중치는 가격 30%, 품질 25%, 납기 20%, 지원 15%, 보안 10%. 결과는 5열 표.\n진행 상황: 8개 업체 중 6개 평가 완료. A사, F사 남음.\n남은 질문: F사 보안 인증 자료를 받을지 여부.\n이 기준으로 A사와 F사 평가를 이어 가 줘.</div>\n      <h4>② 저장 위치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>정보</th><th>저장 위치</th></tr>\n        <tr><td>잘 바뀌지 않는 참고 자료. 브랜드 가이드, 정책 문서</td><td>지식 기반</td></tr>\n        <tr><td>계속 바뀌는 결정 기록과 선호</td><td>메모리</td></tr>\n        <tr><td>팀 전체가 같은 결과를 얻어야 하는 규칙</td><td>프로젝트 지침이나 스킬</td></tr>\n      </table></div>\n      <ul>\n        <li>메모리는 매번 같은 내용을 정확히 기억한다는 보장이 없는 기능. 반드시 지켜야 할 규칙은 지침이나 스킬에 작성</li>\n      </ul>\n      <h4>③ 메모리 관리</h4>\n      <ul>\n        <li>메모리에 담기는 것: 반복되는 역할 정보, 출력 형식 선호, 자주 협업하는 사람 이름, 여러 업무에 공통인 제약</li>\n        <li>관리 기준: 양보다 정확성. 지난 분기에는 맞았지만 검토하지 않은 항목이 현재 작업을 잘못 이끄는 경우</li>\n        <li>정기 검토(예: 월 1회). 맞지 않는 항목은 수정하거나 삭제</li>\n        <li>프로젝트와 메모리: 프로젝트 메모리는 프로젝트마다 따로 쌓이고 다른 프로젝트에서 쓰이지 않음</li>\n        <li>단, 프로젝트 안에서도 프로젝트 밖 대화에서 쌓인 계정 메모리를 함께 씀. 완전히 분리하려면 프로젝트 페이지의 메모리에서 \"계정 메모리 사용\"을 끔</li>\n        <li>확인과 수정 방법: <a href=\"https://support.claude.com/ko/articles/11817273\" target=\"_blank\" rel=\"noopener\">도움말 '채팅 검색과 메모리' ↗</a></li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 월간 메모리 점검 결과</span>유지: 주간 보고는 결론, 근거, 다음 조치 순서\n수정: 마케팅 본부장 이름 (8월 인사 이동 반영)\n삭제: 3분기 캠페인 목표 수치 (분기 종료)\n삭제: 계약이 끝난 외주 디자인사 담당자 정보</div>\n      <h4>④ 대화 하나만 메모리에서 빼기</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>방법</th><th>쓰는 곳</th><th>결과</th></tr>\n        <tr><td><a href=\"https://support.claude.com/ko/articles/12260368\" target=\"_blank\" rel=\"noopener\">시크릿 채팅(incognito chat) ↗</a></td><td>프로젝트 밖의 새 대화. 화면 오른쪽 위 유령 모양 아이콘</td><td>대화 기록과 메모리에 남지 않음</td></tr>\n        <tr><td>대화별 메모리 끄기</td><td>프로젝트 안팎의 새 대화. 첫 메시지를 보내기 전 \"+\" 메뉴에서 메모리 끄기. 프로젝트 안에서는 시크릿 채팅을 쓸 수 없어 이 방법을 씀</td><td>대화 기록에는 남고, 메모리는 쓰지도 쌓지도 않음</td></tr>\n      </table></div>\n      <ul>\n        <li>시크릿 채팅도 일정 기간 보관. 기본 30일, Team·Enterprise는 조직 보관 정책을 따름</li>\n        <li>시크릿 채팅은 기록 여부만 정함. 그 데이터를 넣어도 되는지는 조직 정책으로 먼저 확인 ([[PART 06|part:p6]])</li>\n      </ul>\n"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "재시작·요약·저장 선택 기준",
     "html": "__MAP:ctx__\n      <h4>① 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>대화가 회복하기 어려울 만큼 엉뚱한 방향으로 진행</td><td>재시작</td><td>프로젝트 지침과 지식 기반은 새 대화에도 그대로 적용</td></tr>\n        <tr><td>같은 업무 흐름에서 새 과제 시작. 예: 3분기 기획 후 4분기 기획</td><td>재시작</td><td>이전 대화 내용 전체가 필요하지 않음</td></tr>\n        <tr><td>긴 대화 후반에 초반 형식·기준을 지키지 않지만 진행 내용은 이어 가야 함</td><td>요약 후 새 대화</td><td>결정과 진행 상황만 옮기고 품질이 떨어진 대화는 정리</td></tr>\n        <tr><td>앞으로 모든 대화에서 필요한 사실</td><td>메모리 저장 또는 지식 기반 갱신</td><td>대화가 바뀌어도 다시 입력하지 않음</td></tr>\n        <tr><td>메모리에 지난 분기 정보나 바뀐 담당자 정보가 남아 결과가 틀림</td><td>메모리 검토·수정·삭제</td><td>양보다 정확성</td></tr>\n        <tr><td>고객 A의 맥락이 고객 B 작업에 나오면 안 됨</td><td>고객별 프로젝트 + \"계정 메모리 사용\" 끄기</td><td>프로젝트 메모리는 분리되지만 계정 메모리는 함께 쓰임</td></tr>\n        <tr><td>정책상 허용된 기밀 내용의 탐색 대화를 기록과 메모리에 남기지 않아야 함</td><td>시크릿 채팅</td><td>기록만 남지 않음. 조직 보관 정책은 그대로</td></tr>\n        <tr><td>상위 등급으로 며칠간 집중 작업 예정</td><td>구간 나누기, 중간 결과 저장, 요약에서 새 대화</td><td>사용 한도에 걸려 멈춘 뒤 수습하는 것보다 효율적</td></tr>\n      </table></div>\n      <h4>② 판단 순서</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>순서</th><th>확인할 질문</th><th>판단</th></tr>\n        <tr><td>1</td><td>초반 지시와 결정이 약해졌는가</td><td>그렇다면 품질 저하</td></tr>\n        <tr><td>2</td><td>이어 갈 내용이 있는가</td><td>없으면 재시작, 있으면 요약 후 새 대화</td></tr>\n        <tr><td>3</td><td>앞으로도 계속 필요한가</td><td>그렇다면 메모리나 지식 기반에 저장</td></tr>\n      </table></div>\n      <ul>\n        <li>2와 3은 함께 적용 가능. 예: 요약해서 새 대화로 옮기면서 확정된 평가 기준은 지식 기반에도 저장</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 후반의 품질 저하를 지시 무시로 보고 같은 지시를 더 강하게 반복</p><p><b>틀린 이유</b> 긴 대화에서는 초반 지시가 덜 반영될 수 있음. 반복할수록 대화가 더 길어짐</p><p class=\"mo\"><b>맞는 선택</b> 요약 후 새 대화</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 컨텍스트 소진을 모델 등급 상향으로 해결</p><p><b>틀린 이유</b> 등급을 올려도 대화 길이와 요약으로 약해진 지시는 그대로</p><p class=\"mo\"><b>맞는 선택</b> 재시작 또는 요약 후 새 대화</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 재시작하면 프로젝트 설정까지 사라진다고 보고 재시작을 피함</p><p><b>틀린 이유</b> 새 대화에도 프로젝트 지침과 지식 기반은 그대로 적용</p><p class=\"mo\"><b>맞는 선택</b> 필요할 때 재시작</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 요약 없이 새 대화를 엶</p><p><b>틀린 이유</b> 확정한 결정과 진행 상황을 잃음</p><p class=\"mo\"><b>맞는 선택</b> 결정 사항, 진행 상황, 남은 질문을 요약해 붙여넣기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 이전 대화 전체를 새 대화에 붙여넣음</p><p><b>틀린 이유</b> 새 대화도 처음부터 분량이 차서 같은 문제가 반복</p><p class=\"mo\"><b>맞는 선택</b> 요약만 붙여넣기</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 메모리를 한 번 설정한 뒤 방치</p><p><b>틀린 이유</b> 바뀐 담당자, 끝난 목표 같은 오래된 항목이 결과를 틀리게 함</p><p class=\"mo\"><b>맞는 선택</b> 정기 검토 후 수정·삭제</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 고객 간 맥락 분리를 시크릿 채팅, 수동 삭제, 고객별 모델 등급 분리로 해결</p><p><b>틀린 이유</b> 시크릿 채팅은 기록만 안 남기고, 수동 삭제는 빠뜨리기 쉽고, 모델 등급은 맥락 분리와 무관</p><p class=\"mo\"><b>맞는 선택</b> 고객별 프로젝트</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 시크릿 채팅이면 민감한 데이터를 넣어도 된다고 판단</p><p><b>틀린 이유</b> 시크릿 채팅도 데이터는 전송되고 일정 기간 보관됨</p><p class=\"mo\"><b>맞는 선택</b> 조직 정책 확인. 필요하면 비식별 처리 ([[PART 06|part:p6]])</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Drifting vendor scores",
     "ts": "3.3",
     "q": "Helen, a project manager, has spent three hours in one conversation comparing software vendors. At the start, she set five scoring criteria with fixed weights, and the first six vendors were scored correctly. Now Claude is scoring new vendors on only three criteria and without any weights. Her original request was clear, and two vendors are still left to score. What should Helen do FIRST?",
     "ko": "프로젝트 매니저 Helen은 한 대화에서 3시간 동안 소프트웨어 공급업체를 비교하고 있음. 처음에 가중치가 정해진 평가 기준 다섯 개를 정했고, 처음 여섯 업체는 정확하게 평가됐음. 그런데 지금은 Claude가 새 업체를 기준 세 개만으로, 가중치 없이 평가함. 처음 요청은 분명했고 아직 두 업체가 남아 있음. Helen이 가장 먼저 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Have Claude restate the agreed criteria and weights, then keep scoring the remaining vendors in this same long conversation.",
       "ko": "합의한 기준과 가중치를 Claude에게 다시 말하게 한 뒤 같은 긴 대화에서 남은 업체 평가를 계속하기"
      },
      {
       "t": "Have Claude summarize the agreed criteria, weights, and open items, then start a new conversation with that summary.",
       "ko": "합의한 기준, 가중치, 남은 항목을 Claude에게 요약받은 뒤 그 요약으로 새 대화를 시작하기",
       "ok": true
      },
      {
       "t": "Start a new conversation and keep scoring the remaining vendors there, without carrying over the agreed criteria or weights.",
       "ko": "새 대화를 열고 합의한 기준과 가중치는 옮기지 않은 채 남은 업체 평가를 이어 가기"
      },
      {
       "t": "Copy the entire three-hour conversation into a new conversation, then keep scoring the remaining vendors there.",
       "ko": "3시간 분량의 대화 전체를 새 대화에 복사해 넣은 뒤 남은 업체 평가를 이어 가기"
      }
     ],
     "hint": "언제부터 결과가 나빠졌는지, 지금까지의 결정 중 무엇을 이어 가야 하는지 볼 것.",
     "explain": {
      "good": "처음에는 정확하다가 긴 대화 후반에 기준이 흐트러졌으므로 컨텍스트 저하로 진단함. 결정과 진행 상황만 요약해 새 대화로 옮기면 품질이 떨어진 대화를 정리하면서 지금까지의 작업도 잃지 않음.",
      "wrongs": [
       "<b>A:</b> <b>같은 긴 대화</b>를 계속 씀. 기준을 다시 말하게 해도 대화가 더 길어져 같은 문제가 되풀이됨.",
       "<b>C:</b> 새 대화로 옮기면서 <b>확정한 기준과 가중치를 버림</b>. 남은 두 업체가 다른 기준으로 평가됨.",
       "<b>D:</b> 요약 대신 <b>대화 전체</b>를 붙여넣음. 새 대화도 처음부터 분량이 차서 같은 문제가 되풀이됨."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "처음에는 정확하다가 대화가 길어진 뒤 나빠졌으므로 원인은 컨텍스트 저하이고, 지금까지의 결정은 이어 가야 함",
        "ok": true
       },
       {
        "t": "처음 요청에 가중치 설명이 부족했기 때문에"
       },
       {
        "t": "같은 대화에서 기준을 다시 말하게 하면 대화 분량이 줄어들기 때문에"
       },
       {
        "t": "새 대화에는 이전 대화 전체를 넣어야 맥락이 이어지기 때문에"
       }
      ],
      "explain": "품질이 나빠진 시점이 원인을 알려 줌. 대응은 이어 갈 내용이 있는지로 정하며, 이 상황에서는 결정을 이어 가야 하므로 요약 후 새 대화가 맞음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Two competing clients",
     "ts": "3.3",
     "q": "Jordan, a freelance brand consultant, works for two competing coffee chains and has been using regular chats in one personal account for both. For each client, Jordan wants Claude to keep building on that client's earlier decisions from session to session. While Jordan was drafting a campaign idea for the second chain, Claude suggested a price point that matches confidential plans discussed earlier for the first chain. Which change BEST prevents this from happening again?",
     "ko": "프리랜서 브랜드 컨설턴트 Jordan은 서로 경쟁하는 커피 체인 두 곳과 일하며, 개인 계정 하나의 일반 채팅으로 두 고객 일을 모두 해 왔음. Jordan은 고객마다 그 고객의 이전 결정을 세션이 바뀌어도 이어 가길 원함. 두 번째 체인의 캠페인 아이디어를 쓰는 중에 Claude가 앞서 첫 번째 체인과 논의한 기밀 가격 계획과 같은 가격대를 제안했음. 이런 일이 다시 생기지 않게 하는 가장 좋은 변경은 무엇인가?",
     "opts": [
      {
       "t": "Create a separate Project for each client and turn off account memory in each, so decisions carry over only inside that client's Project.",
       "ko": "고객마다 프로젝트를 따로 만들고 각 프로젝트에서 계정 메모리 사용을 꺼서 결정이 그 고객의 프로젝트 안에서만 이어지게 하기",
       "ok": true
      },
      {
       "t": "Create a separate Project for each client and leave account memory turned on in each, so decisions carry over inside that client's Project.",
       "ko": "고객마다 프로젝트를 따로 만들고 각 프로젝트에서 계정 메모리 사용을 켜 둔 채 결정이 그 고객의 프로젝트 안에서 이어지게 하기"
      },
      {
       "t": "Use incognito chats for all work on both clients, so that neither client's decisions carry over into any later conversation.",
       "ko": "두 고객의 모든 작업을 시크릿 채팅으로 해서 어느 고객의 결정도 이후 대화로 이어지지 않게 하기"
      },
      {
       "t": "Create one shared Project for both clients and turn off memory in each new chat, so neither client's decisions carry over.",
       "ko": "두 고객이 함께 쓰는 프로젝트 하나를 만들고 새 채팅마다 메모리를 꺼서 어느 고객의 결정도 이어지지 않게 하기"
      }
     ],
     "hint": "프로젝트를 나눠도 함께 쓰이는 메모리가 무엇인지, Jordan이 이어 가고 싶은 것이 무엇인지 볼 것.",
     "explain": {
      "good": "프로젝트 메모리는 프로젝트마다 따로 쌓이므로 고객별 프로젝트를 쓰면 각 고객의 결정이 그 안에서 이어짐. 다만 프로젝트 안에서도 프로젝트 밖에서 쌓인 계정 메모리는 함께 쓰임. 계정 메모리 사용까지 꺼야 다른 고객의 맥락이 섞이지 않음.",
      "wrongs": [
       "<b>B:</b> <b>계정 메모리를 켜 둠</b>. 일반 채팅에서 쌓인 첫 번째 고객의 맥락이 두 프로젝트 모두에 계속 쓰임.",
       "<b>C:</b> 시크릿 채팅은 대화를 기록과 메모리에서 뺌. 고객별 결정을 <b>세션마다 이어 가려는 목적</b>까지 막음.",
       "<b>D:</b> <b>프로젝트 하나를 공유</b>하고 채팅마다 메모리를 끄면 고객 사이의 분리도, 고객 안의 연속성도 얻지 못함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선"
    }
   ]
  },
  {
   "id": "d3test",
   "type": "test",
   "title": "D3 미니테스트 · 6문항",
   "questions": [
    {
     "ts": "3.1",
     "lvl": "기초",
     "q": "Ms. Okafor, a primary school administrator, wants to soften the tone of a three-sentence reminder to parents about tomorrow's schedule change. The content is accurate, and only the tone feels too strict. She will send it this afternoon and does not expect to write similar notices again any time soon. The school has no shared tone guide for parent messages. Which approach BEST fits this task?",
     "ko": "초등학교 행정 담당자 Okafor는 내일 일정 변경을 알리는 세 문장짜리 학부모 안내문의 어조를 부드럽게 바꾸려 함. 내용은 정확하고 어조만 너무 딱딱함. 오늘 오후에 보낼 예정이고, 비슷한 안내문을 당분간 다시 쓸 계획은 없음. 학교에는 학부모 안내문용으로 함께 쓰는 어조 가이드가 없음. 이 일에 가장 잘 맞는 방법은 무엇인가?",
     "opts": [
      {
       "t": "Paste the reminder into a regular chat, ask for a gentler version, and have Claude save that tone to memory for future notices.",
       "ko": "일반 채팅에 안내문을 붙여넣어 부드러운 버전을 요청하고, 앞으로의 안내문을 위해 그 어조를 메모리에 저장하게 하기"
      },
      {
       "t": "Paste the reminder into a regular chat and ask for a gentler version she can send this afternoon.",
       "ko": "일반 채팅에 안내문을 붙여넣고 오늘 오후에 보낼 부드러운 버전을 요청하기",
       "ok": true
      },
      {
       "t": "Create a Project with a tone guide for parent messages, then paste the reminder there and ask for a gentler version.",
       "ko": "학부모 안내문용 어조 가이드를 담은 프로젝트를 만든 뒤 그 안에 안내문을 붙여넣고 부드러운 버전을 요청하기"
      },
      {
       "t": "Paste the reminder into Research and ask it to compare how other schools word gentler schedule-change notices.",
       "ko": "연구 기능에 안내문을 붙여넣고 다른 학교들이 일정 변경 안내를 어떻게 부드럽게 쓰는지 비교하게 하기"
      }
     ],
     "hint": "이 일이 다시 반복될지, 바깥 정보가 필요한 일인지 확인할 것.",
     "explain": {
      "good": "한 번 쓰고 오늘 보내면 끝나는 짧은 작업이고, 비슷한 안내문을 다시 쓸 계획도 없음. 그 대화 안에서 끝나는 일은 일반 채팅으로 충분함.",
      "wrongs": [
       "<b>A:</b> 안내문을 고치는 방식은 맞음. 그런데 <b>앞으로의 안내문</b>을 위해 메모리에 저장할 이유가 없음. 비슷한 글을 다시 쓸 계획이 없음.",
       "<b>C:</b> <b>프로젝트 설정</b>에 든 시간을 다시 쓸 기회가 없음. 한 번 쓰고 끝낼 일에는 프로젝트가 필요 없음.",
       "<b>D:</b> <b>연구 기능</b>은 여러 출처를 깊이 조사할 때 쓰는 기능임. 세 문장의 어조를 다듬는 일에는 시간과 사용량만 더 듦."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    },
    {
     "ts": "3.1",
     "lvl": "실전",
     "multi": 2,
     "q": "Kenji, an operations analyst at a food distributor, prepares a supplier performance report for senior management every month. He always uses the same KPI definitions document and the same report layout, and the report includes on-time delivery rates calculated from a spreadsheet he exports from the company's order system. Last month, a manager found that one delivery rate in the report did not match the spreadsheet. Which TWO choices BEST support this work? (Select TWO.)",
     "ko": "식품 유통사의 운영 분석가 Kenji는 매달 경영진에게 공급업체 성과 보고서를 냄. 늘 같은 KPI 정의 문서와 같은 보고서 양식을 쓰고, 보고서에는 회사 주문 시스템에서 내보낸 스프레드시트로 계산한 정시 배송률이 들어감. 지난달에는 보고서의 배송률 하나가 스프레드시트와 맞지 않는다는 것을 한 관리자가 발견했음. 이 업무를 가장 잘 돕는 선택 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Put the KPI definitions document in a Project's knowledge base and the report layout in its instructions.",
       "ko": "KPI 정의 문서는 프로젝트 지식 기반에, 보고서 양식은 프로젝트 지침에 넣기",
       "ok": true
      },
      {
       "t": "Have Claude work out the on-time delivery rates from the exported spreadsheet in its written answer and double-check its own math.",
       "ko": "내보낸 스프레드시트로 정시 배송률을 글 답변 안에서 구하게 하고 Claude가 스스로 계산을 다시 확인하게 하기"
      },
      {
       "t": "Put the KPI definitions document and the report layout in memory, so each monthly chat starts with them.",
       "ko": "KPI 정의 문서와 보고서 양식을 메모리에 저장해 매달 채팅이 그 내용으로 시작되게 하기"
      },
      {
       "t": "Have Claude calculate the on-time delivery rates from the exported spreadsheet with code execution.",
       "ko": "내보낸 스프레드시트로 정시 배송률을 코드 실행으로 계산하게 하기",
       "ok": true
      },
      {
       "t": "Use Research each month to gather the on-time delivery rates for every supplier from outside sources.",
       "ko": "매달 연구 기능으로 외부 출처에서 공급업체별 정시 배송률을 모으기"
      }
     ],
     "hint": "매달 되풀이되는 자료와 정확해야 하는 숫자를 각각 어디에 맡길지 생각할 것.",
     "explain": {
      "good": "매달 반복되고 같은 기준 문서와 양식을 쓰므로 기준 문서는 지식 기반에, 양식은 지침에 두는 프로젝트가 맞음. 경영진 보고에 쓰일 배송률은 지난달처럼 틀린 숫자가 나오지 않게 코드 실행으로 실제 계산해야 함.",
      "wrongs": [
       "<b>B:</b> 계산하는 방식이 <b>글 답변</b>임. 일반 답변은 그럴듯해 보이는 틀린 숫자를 만들 수 있고, Claude가 스스로 다시 확인해도 실제 계산을 실행한 것이 아님.",
       "<b>C:</b> 저장하는 곳이 <b>메모리</b>임. 메모리는 같은 내용을 매번 정확히 기억한다는 보장이 없어 기준 문서와 양식처럼 꼭 지켜야 할 내용은 지식 기반과 지침에 둠.",
       "<b>E:</b> 배송률은 회사가 내보낸 <b>내부 데이터</b>로 계산함. 외부 출처를 조사할 일이 아님."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화"
    },
    {
     "ts": "3.2",
     "lvl": "기초",
     "q": "Leila, a communications coordinator at a regional hospital, has four tasks on today's list. Her manager asked her to keep Opus usage low this week, so she wants to use Haiku wherever it is appropriate and save Opus for work that needs careful judgment. She will check anything Haiku produces before it is used, but she has little time for heavy rewriting. Which task is the BEST fit for Haiku?",
     "ko": "지역 병원의 커뮤니케이션 코디네이터 Leila의 오늘 할 일 목록에는 네 가지 일이 있음. 관리자가 이번 주에는 Opus 사용을 줄이라고 해서, 적절한 곳에는 Haiku를 쓰고 신중한 판단이 필요한 일에만 Opus를 쓰려 함. Haiku가 만든 결과는 쓰기 전에 직접 확인할 예정인데, 크게 고쳐 쓸 시간은 별로 없음. Haiku에 가장 잘 맞는 일은 무엇인가?",
     "opts": [
      {
       "t": "Extracting the conflicting concerns from 200 patient feedback emails into a table of recommendations for leadership",
       "ko": "환자 피드백 이메일 200통에서 서로 엇갈리는 우려를 뽑아 경영진에게 올릴 권고안 표로 정리하기"
      },
      {
       "t": "Extracting the key complaints from a viral social media post and drafting a careful public statement in reply",
       "ko": "널리 퍼진 소셜 미디어 게시물에서 핵심 불만을 뽑아 신중한 공식 입장문을 쓰기"
      },
      {
       "t": "Extracting the date, venue, and speaker from 200 registration emails into a table",
       "ko": "행사 등록 이메일 200통에서 날짜, 장소, 연사를 뽑아 표로 정리하기",
       "ok": true
      },
      {
       "t": "Extracting the one-sided terms and dates from a draft partnership agreement into a table",
       "ko": "협력 협약서 초안에서 한쪽에만 유리한 조항과 기한을 뽑아 표로 정리하기"
      }
     ],
     "hint": "결과 형식이 같아 보여도 각 일에 필요한 판단의 양이 얼마인지 비교할 것.",
     "explain": {
      "good": "정해진 세 항목을 대량의 이메일에서 뽑는 일은 구조가 분명하고 반복적임. 틀려도 표에서 쉽게 고칠 수 있어 Haiku의 조건에 맞음.",
      "wrongs": [
       "<b>A:</b> 같은 이메일 200통이라도 <b>엇갈리는 우려를 해석해 경영진 권고안</b>을 만드는 일임. 분량보다 판단의 성격이 우선이라 상위 등급이 맞음.",
       "<b>B:</b> 공식 입장문은 <b>밖으로 나가고 되돌리기 어려운</b> 글임. 미묘한 판단이 필요해 Opus가 맞음.",
       "<b>D:</b> 한쪽에 유리한 조항을 찾으려면 <b>계약 문언을 해석</b>해야 함. 표로 정리하는 형식은 같아도 판단이 필요한 일임."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    },
    {
     "ts": "3.2",
     "lvl": "실전",
     "multi": 2,
     "q": "Sofia, a brand manager at a skincare company, is deciding which of this quarter's tasks justify Opus. The team is billed by usage, and Opus responds more slowly and costs more per request than the other tiers. Everything else will run on Sonnet or Haiku, and she must give her director a one-line reason for each Opus choice. Which TWO tasks BEST justify choosing Opus? (Select TWO.)",
     "ko": "스킨케어 회사의 브랜드 매니저 Sofia는 이번 분기 업무 중 어떤 일에 Opus를 쓸지 정하고 있음. 팀은 사용량만큼 요금을 내고, Opus는 다른 등급보다 응답이 느리고 요청당 비용이 큼. 나머지 일은 Sonnet이나 Haiku로 처리하며, Opus를 고른 일마다 이사에게 한 줄 근거를 내야 함. Opus를 쓸 근거가 가장 분명한 일 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Tagging 4,000 product reviews with one of five fixed labels before they go to an internal dashboard",
       "ko": "제품 리뷰 4,000건에 정해진 라벨 다섯 개 중 하나를 붙여 내부 대시보드에 넘기기"
      },
      {
       "t": "Interpreting mixed signals from social listening, sales data, and retailer feedback to recommend whether to delay a launch",
       "ko": "소셜 리스닝, 판매 데이터, 유통사 피드백의 엇갈리는 신호를 해석해 출시 연기 여부를 권고하기",
       "ok": true
      },
      {
       "t": "Reviewing a 6-page product specification sheet and reformatting it into a two-column table before it goes to the team",
       "ko": "6쪽짜리 제품 사양서를 검토해 팀에 넘기기 전에 2열 비교표로 형식을 바꾸기"
      },
      {
       "t": "Summarizing notes from social listening, sales data, and retailer feedback into the routine weekly internal team update",
       "ko": "소셜 리스닝, 판매 데이터, 유통사 피드백 메모를 요약해 매주 나가는 내부 팀 소식 쓰기"
      },
      {
       "t": "Reviewing a 60-page distribution agreement with ambiguous exclusivity terms before it goes to the legal team",
       "ko": "독점 조항이 모호하게 쓰인 60쪽 유통 계약서를 법무팀에 넘기기 전에 검토하기",
       "ok": true
      }
     ],
     "hint": "검토나 해석이라는 말보다 실제로 필요한 판단의 깊이와 결과의 위험도를 볼 것.",
     "explain": {
      "good": "출시 연기 여부는 엇갈리는 자료를 해석해 내리는 고위험 판단임. 모호한 독점 조항 검토도 해석이 필요한 복잡한 문서 분석임. 두 일 모두 품질이 속도와 비용보다 중요해 Opus를 쓸 근거가 됨.",
      "wrongs": [
       "<b>A:</b> 정해진 라벨로 <b>대량 분류</b>하는 정형 작업임. 속도와 비용이 중요해 Haiku가 맞음.",
       "<b>C:</b> 같은 '검토'라도 실제로 하는 일은 <b>형식 바꾸기</b>임. 해석이 거의 필요 없어 빠른 등급으로 충분함.",
       "<b>D:</b> 같은 자료를 다루더라도 <b>내부용 일상 요약</b>임. 해석과 판단이 거의 필요 없어 Sonnet으로 충분함."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    },
    {
     "ts": "3.2",
     "lvl": "기초",
     "q": "Nadia, a content strategist on a paid subscription, uses Opus for everything: quick headline ideas, grammar fixes, and her monthly competitive analysis. She kept hitting her weekly usage limit by Wednesday, so she turned off web search and connectors she was not using. The limit still runs out midweek, and the competitive analysis often has to wait until the limit resets. What is the MOST appropriate next change?",
     "ko": "유료 구독 중인 콘텐츠 전략가 Nadia는 짧은 제목 아이디어, 맞춤법 수정, 월간 경쟁 분석까지 모든 일에 Opus를 씀. 수요일이면 주간 사용 한도에 걸려서 쓰지 않는 웹 검색과 커넥터를 껐음. 그래도 한도는 주 중간에 바닥나고, 경쟁 분석은 한도가 다시 채워질 때까지 기다리는 일이 잦음. 다음에 바꿀 것으로 가장 적절한 것은 무엇인가?",
     "opts": [
      {
       "t": "Use Haiku or Sonnet for the monthly competitive analysis, and keep Opus for the quick everyday tasks.",
       "ko": "월간 경쟁 분석은 Haiku나 Sonnet으로 하고, 짧은 일상 작업에는 Opus를 계속 쓰기"
      },
      {
       "t": "Use Haiku or Sonnet for every task, including the monthly competitive analysis, until the limit stops running out.",
       "ko": "한도가 남을 때까지 월간 경쟁 분석을 포함한 모든 작업을 Haiku나 Sonnet으로 하기"
      },
      {
       "t": "Keep Opus for every task, and set the effort level to low for all of them, including the competitive analysis.",
       "ko": "모든 작업에 Opus를 유지하고 경쟁 분석을 포함한 모든 작업의 노력 수준을 낮음으로 두기"
      },
      {
       "t": "Use Haiku or Sonnet for the quick everyday tasks, and keep Opus for the monthly competitive analysis.",
       "ko": "짧은 일상 작업은 Haiku나 Sonnet으로 하고, 월간 경쟁 분석에는 Opus를 계속 쓰기",
       "ok": true
      }
     ],
     "hint": "이미 해 본 조치가 무엇이었는지, 한도를 쓰는 작업 중 상위 등급이 꼭 필요한 것은 무엇인지 볼 것.",
     "explain": {
      "good": "필요 없는 도구를 끄는 조치는 이미 했는데 한도는 여전히 모자람. 원인은 짧은 일상 작업까지 Opus로 처리하는 등급 배정에 있음. 일상 작업은 하위 등급으로 내리고 깊은 분석에만 Opus를 쓰면 정작 필요한 분석에 한도를 남길 수 있음.",
      "wrongs": [
       "<b>A:</b> 등급 배정이 <b>거꾸로</b>임. 깊은 분석의 품질은 떨어지고 일상 작업에는 계속 한도를 많이 씀.",
       "<b>B:</b> <b>경쟁 분석까지</b> 하위 등급으로 내림. 판단이 필요한 분석의 품질을 잃어 다시 작업하게 됨.",
       "<b>C:</b> 일상 작업의 낭비를 줄이려고 <b>경쟁 분석의 노력 수준까지</b> 낮춤. 깊은 추론이 필요한 작업의 품질이 떨어짐."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    },
    {
     "ts": "3.2",
     "lvl": "실전",
     "multi": 2,
     "q": "Owen, a project manager at a software reseller, is redesigning how his team handles customer onboarding. The work has three steps: sorting about 900 incoming requests a month into five fixed request types, drafting standard welcome replies from a template, and writing a recommendation for leadership on which of two rollout plans to choose, based on conflicting stakeholder feedback. Which TWO model decisions BEST balance cost, speed, and quality? (Select TWO.)",
     "ko": "소프트웨어 리셀러의 프로젝트 매니저 Owen은 팀의 고객 온보딩 처리 방식을 다시 설계하고 있음. 일은 세 단계임. 매달 들어오는 요청 약 900건을 정해진 다섯 가지 유형으로 분류하고, 템플릿으로 표준 환영 답장을 쓰고, 엇갈리는 이해관계자 피드백을 바탕으로 두 가지 도입 계획 중 무엇을 고를지 경영진에게 권고안을 씀. 비용, 속도, 품질의 균형을 가장 잘 맞추는 모델 결정 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Use Opus to sort the incoming requests into the five fixed request types, so no request is misrouted.",
       "ko": "요청이 잘못 분류되지 않도록 들어오는 요청을 다섯 가지 유형으로 분류하는 데 Opus 쓰기"
      },
      {
       "t": "Use Haiku to write the leadership recommendation from the conflicting stakeholder feedback, to save budget.",
       "ko": "예산을 아끼기 위해 엇갈리는 이해관계자 피드백으로 경영진용 권고안을 쓰는 데 Haiku 쓰기"
      },
      {
       "t": "Use Haiku to sort the incoming requests into the five fixed request types.",
       "ko": "들어오는 요청을 정해진 다섯 가지 유형으로 분류하는 데 Haiku 쓰기",
       "ok": true
      },
      {
       "t": "Use Opus for the standard welcome replies too, so that all three steps share one quality level.",
       "ko": "세 단계의 품질 수준을 맞추기 위해 표준 환영 답장에도 Opus 쓰기"
      },
      {
       "t": "Use Opus to write the leadership recommendation from the conflicting stakeholder feedback.",
       "ko": "엇갈리는 이해관계자 피드백으로 경영진용 권고안을 쓰는 데 Opus 쓰기",
       "ok": true
      }
     ],
     "hint": "세 단계가 각각 얼마나 정해진 일인지, 결과가 누구의 결정에 쓰이는지 나눠 볼 것.",
     "explain": {
      "good": "정해진 유형으로 대량 분류하는 단계는 Haiku의 조건에 맞음. 엇갈리는 피드백을 해석해 경영진 결정을 돕는 단계는 Opus가 맞음. 단계마다 요구가 다르므로 등급도 단계별로 배정함.",
      "wrongs": [
       "<b>A:</b> 같은 분류 단계에 <b>Opus</b>를 씀. 규칙이 정해진 대량 작업이라 비용과 시간만 더 듦.",
       "<b>B:</b> 판단 단계를 <b>Haiku</b>로 내림. 비용은 줄어도 권고안의 품질이 떨어져 다시 작업하게 됨.",
       "<b>D:</b> 템플릿으로 쓰는 <b>표준 답장</b>은 판단이 거의 필요 없음. 품질 수준을 맞춘다는 이유로 모든 단계에 같은 등급을 쓰면 낭비임."
      ]
     },
     "principle": "원칙 ③ 요구에 맞는 선택"
    },
    {
     "ts": "3.3",
     "lvl": "기초",
     "q": "Rafael, a training coordinator, has just finished a long conversation in his team's Project, planning third-quarter workshops. The Project already holds the team's standing instructions and the course catalog as a knowledge file. The third-quarter plan is final, and he has saved it to the Project's knowledge as well. He now wants to start planning the fourth-quarter workshops. What is the MOST appropriate way to begin?",
     "ko": "교육 코디네이터 Rafael은 팀 프로젝트 안의 긴 대화에서 3분기 워크숍 계획을 막 마쳤음. 프로젝트에는 팀의 고정 지침과 과정 목록 파일이 이미 지식 기반에 들어 있음. 3분기 계획은 확정되었고 이것도 프로젝트 지식 기반에 저장했음. 이제 4분기 워크숍 계획을 시작하려 함. 가장 적절한 시작 방법은 무엇인가?",
     "opts": [
      {
       "t": "Open a new conversation in the same Project and start the fourth-quarter plan, since the instructions and files already apply.",
       "ko": "지침과 파일이 이미 적용되므로 같은 프로젝트에서 새 대화를 열어 4분기 계획을 시작하기",
       "ok": true
      },
      {
       "t": "Open a new conversation in the same Project, upload the course catalog again, and then start the fourth-quarter plan.",
       "ko": "같은 프로젝트에서 새 대화를 열고 과정 목록을 다시 올린 뒤 4분기 계획을 시작하기"
      },
      {
       "t": "Open a new conversation in the same Project, paste the full third-quarter conversation, and then start the fourth-quarter plan.",
       "ko": "같은 프로젝트에서 새 대화를 열고 3분기 대화 전체를 붙여넣은 뒤 4분기 계획을 시작하기"
      },
      {
       "t": "Continue in the same long conversation and start the fourth-quarter plan, so Claude keeps every third-quarter detail.",
       "ko": "Claude가 3분기의 세부 내용을 모두 갖고 있도록 같은 긴 대화에서 4분기 계획을 시작하기"
      }
     ],
     "hint": "새 대화를 열면 무엇이 이어지고 무엇이 이어지지 않는지 떠올릴 것.",
     "explain": {
      "good": "같은 업무 흐름에서 새 과제를 시작할 때는 새 대화가 맞음. 프로젝트 지침과 지식 기반은 새 대화에도 그대로 적용되고, 확정된 3분기 계획도 이미 지식 기반에 저장되어 있음.",
      "wrongs": [
       "<b>B:</b> 새 대화에도 지식 기반은 그대로 적용됨. 과정 목록을 <b>다시 올릴</b> 필요가 없음.",
       "<b>C:</b> <b>이전 대화 전체</b>를 붙여넣으면 새 대화도 처음부터 분량이 참. 필요한 3분기 계획은 이미 저장되어 있음.",
       "<b>D:</b> <b>같은 긴 대화</b>를 계속 쓰면 초반 지시가 약해질 수 있음. 새 과제에는 이전 대화 내용 전체가 필요하지 않음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화"
    },
    {
     "ts": "3.3",
     "lvl": "실전",
     "multi": 2,
     "q": "Camille, a customer success lead, has used Claude with memory turned on for a year. Lately, her drafts keep addressing a client contact who left two months ago and refer to last year's renewal targets. Most other remembered details, such as her preferred report structure, are still correct. Her prompts have not changed, and the problem appears even in brand-new conversations. Which TWO actions BEST address this? (Select TWO.)",
     "ko": "고객 성공 리드 Camille은 1년 동안 메모리를 켠 채 Claude를 써 왔음. 요즘 초안이 두 달 전에 퇴사한 고객사 담당자를 수신인으로 쓰고 작년 갱신 목표를 언급함. 선호하는 보고서 구조처럼 기억된 다른 내용은 대부분 아직 맞음. 프롬프트는 바뀌지 않았고, 완전히 새 대화에서도 같은 문제가 나옴. 이 문제를 가장 잘 해결하는 조치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Review the saved memory entries and reset memory completely, deleting the accurate ones along with those about the departed contact.",
       "ko": "저장된 메모리 항목을 검토한 뒤 메모리를 재설정해 퇴사한 담당자 항목과 함께 맞는 항목까지 모두 지우기"
      },
      {
       "t": "Review the saved memory entries and edit or delete the ones about the departed contact and last year's targets.",
       "ko": "저장된 메모리 항목을 검토해 퇴사한 담당자와 작년 목표에 관한 항목을 고치거나 지우기",
       "ok": true
      },
      {
       "t": "Set a recurring habit of starting client chats in incognito, so that saved memory entries no longer apply.",
       "ko": "고객 관련 채팅을 매번 시크릿 채팅으로 시작하는 습관을 들여 저장된 메모리가 쓰이지 않게 하기"
      },
      {
       "t": "Set a recurring review, such as monthly, to check memory entries and remove the ones that no longer apply.",
       "ko": "월 1회처럼 정기 검토 일정을 잡아 메모리 항목을 확인하고 더 이상 맞지 않는 항목을 지우기",
       "ok": true
      },
      {
       "t": "Set a recurring check of each draft and correct the departed contact's name by hand wherever it appears.",
       "ko": "초안을 매번 확인해 퇴사한 담당자 이름이 나올 때마다 직접 고치는 습관 들이기"
      }
     ],
     "hint": "오류가 어느 층에서 오는지 찾고, 그 층에서 틀린 것과 맞는 것을 구분할 것.",
     "explain": {
      "good": "새 대화에서도 같은 오류가 나오고 프롬프트는 그대로이므로 원인은 대화가 바뀌어도 이어지는 메모리임. 낡은 항목만 고치거나 지우고, 정기 검토로 같은 문제가 다시 쌓이지 않게 함.",
      "wrongs": [
       "<b>A:</b> 검토까지는 맞음. 그런데 <b>맞는 항목까지 모두</b> 지워서 아직 쓸모 있는 보고서 구조 같은 선호도 잃음. 메모리 재설정은 되돌릴 수 없음.",
       "<b>C:</b> 시크릿 채팅에서는 <b>메모리를 아예 쓰지 않음</b>. 낡은 항목은 그대로 남고 맞는 선호까지 쓰지 못함.",
       "<b>E:</b> 결과를 <b>매번 손으로</b> 고치면 원인인 메모리 항목은 그대로 남음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정"
    }
   ]
  }
 ]
};
