/* PART 05: 설정과 지식 관리 (D5, 15%) */
window.CCAO.p5 = {
 "id": "p5",
 "lessons": [
  {
   "id": "p5c1",
   "ch": "CH 1",
   "obj": "5.1",
   "title": "프로젝트 지침과 지식 기반 설정",
   "steps": [
    {
     "type": "concept",
     "kind": "PART BRIEFING · 파트 설명",
     "h": "PART 05 · 설정과 지식 관리",
     "html": "<h4>① 다루는 영역</h4>\n      <ul>\n        <li>단원: D5 설정과 지식 관리<span class=\"en\">(Configuration and Knowledge Management)</span></li>\n        <li>주제: 미리 갖춘 환경에서 매번 같은 수준의 결과를 내는 방법. 프로젝트 설정, 지식 기반과 커넥터, 고정 지시, 설정 유지</li>\n        <li>출제 비중: 15%</li>\n      </ul>\n      <h4>② 챕터 구성</h4>\n      <div class=\"tbl kv\"><table>\n        <tr><th>챕터</th><th>주제</th><th>시험 가이드 평가 항목</th></tr>\n        <tr><td>CH 1</td><td>[[프로젝트 지침과 지식 기반 설정|p5c1]]</td><td>프로젝트 설정<span class=\"en\">(Project Configuration)</span></td></tr>\n        <tr><td>CH 2</td><td>[[업로드 자료와 커넥터 관리|p5c2]]</td><td>커넥터와 지식 기반 관리<span class=\"en\">(Connector and Knowledge Management)</span></td></tr>\n        <tr><td>CH 3</td><td>[[고정 지시 작성|p5c3]]</td><td>고정 지시 설계<span class=\"en\">(Persistent-Instruction Design)</span></td></tr>\n        <tr><td>CH 4</td><td>[[설정·지식·지침 유지·갱신|p5c4]]</td><td>설정 유지와 품질 저하 진단<span class=\"en\">(Configuration Lifecycle and Degradation)</span></td></tr>\n        <tr><td>CH 5</td><td>[[결과에 따른 설정 조정|p7c2]]</td><td>설정 유지와 품질 저하 진단<span class=\"en\">(Configuration Lifecycle and Degradation)</span></td></tr>\n      </table></div>\n      <h4>③ 출제 형태</h4>\n      <ul>\n        <li>상황의 예\n          <ul>\n            <li>팀원이 매번 같은 자료를 붙여넣음</li>\n            <li>사람마다 결과가 다름</li>\n            <li>잘 되던 결과가 조금씩 틀어짐</li>\n          </ul>\n        </li>\n        <li>질문\n          <ul>\n            <li>어디에 설정할 것인가?<span class=\"en\">(Where should this be configured?)</span></li>\n            <li>먼저 할 일은?<span class=\"en\">(What should they do FIRST?)</span></li>\n            <li>가장 가능성 높은 원인은?<span class=\"en\">(What is the MOST likely cause?)</span></li>\n          </ul>\n        </li>\n        <li>자주 나오는 오답\n          <ul>\n            <li>프롬프트를 더 길게 쓰기</li>\n            <li>상위 모델로 바꾸기</li>\n            <li>Claude에게 \"기억해 줘\"라고 말하기</li>\n          </ul>\n        </li>\n        <li><a href=\"https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf#page=9\" target=\"_blank\" rel=\"noopener\">공식 샘플 2 ↗</a>(품질이 떨어진 제안서 프로젝트)이 이 단원 문항. 해설은 [[0-2 레슨|p0l2#2]]</li>\n      </ul>\n      <h4>④ 연계</h4>\n      <ul>\n        <li>공식 준비 강좌: <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/configuration-knowledge-management\" target=\"_blank\" rel=\"noopener\">모듈 5 설정과 지식 관리<span class=\"en\">(Configuration &amp; Knowledge Management)</span> ↗</a>, <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations/troubleshooting-optimization\" target=\"_blank\" rel=\"noopener\">모듈 7 문제 해결과 최적화<span class=\"en\">(Troubleshooting &amp; Optimization)</span> ↗</a></li>\n        <li>[[업무 흐름 지도|p0l1#1]]의 ② 환경 설정 단계</li>\n      </ul>\n      "
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "설정된 기준선(configured baseline): 모든 새 대화가 같은 상태에서 출발하게 만든 환경",
     "html": "<h4>① 사용과 운영</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>방식</th><th>뜻</th><th>결과</th></tr>\n        <tr><td>사용(using)</td><td>매번 프롬프트로 맥락을 새로 줌</td><td>각자 매일 맥락을 다시 만들고, 결과가 사람마다 다름</td></tr>\n        <tr><td>운영(operating)</td><td>미리 갖춘 환경에서 대화 시작</td><td>두 사람이 같은 질문을 해도 같은 수준의 답</td></tr>\n      </table></div>\n      <ul>\n        <li>설정된 기준선: 프로젝트 하나의 설정과 계정에 등록된 스킬을 합친 것</li>\n        <li>설정은 한 번 해 두면 이후 모든 대화에 효과. 시간이 지나면 낡으므로 점검 필요 ([[CH 4|p5c4]])</li>\n      </ul>\n      <h4>② 네 가지 설정 위치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>설정 위치</th><th>담는 것</th><th>담지 않는 것</th><th>예시</th></tr>\n        <tr><td>프로젝트 지침</td><td>행동: 어조, 기본 형식, 검증 습관. 그 프로젝트의 모든 대화에 처음부터 적용</td><td>사실 자료, 긴 절차</td><td>\"수치 옆에 출처 파일명을 괄호로 표시\"</td></tr>\n        <tr><td>지식 기반</td><td>사실: 문서, 정책, 사양. 대화마다 다시 올리지 않고 참조</td><td>행동 규칙</td><td>브랜드 가이드 PDF, 제품 사양표</td></tr>\n        <tr><td>스킬</td><td>절차: 여러 단계의 반복 작업. 계정 단위로 등록하고, 관련 작업이면 어느 프로젝트에서든 Claude가 불러 씀</td><td>한 번 쓰고 마는 지시</td><td>월간 실적 데이터를 보고서 양식으로 정리하는 6단계</td></tr>\n        <tr><td>프로젝트 메모리</td><td>연속성: 합의된 결정, 담당자, 선호. 프로젝트마다 따로 쌓이고 다른 프로젝트에서 쓰이지 않음. 프로젝트 밖 대화의 계정 메모리는 함께 쓰임</td><td>바뀌지 않는 참조 사실</td><td>\"보도자료 최종 승인자는 홍보팀장\"</td></tr>\n      </table></div>\n      <ul>\n        <li>지식 기반과 메모리의 구분: 안정적인 참조 사실은 지식 기반, 계속 바뀌는 프로젝트 결정 기록은 메모리</li>\n        <li>스킬은 특정 프로젝트 안에 있지 않음. 계정에 한 번 만들어 두면 필요한 모든 프로젝트에서 재사용</li>\n        <li>프로젝트 안의 대화들은 지침과 지식 기반을 공유하지만 서로의 대화 내용은 보지 못함</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 프로젝트 설정 한 장 (가상 고객사 '누리헬스' 보도자료 프로젝트)</span>[지침]\n- 독자는 일간지·전문지 기자. 평서문으로 쓰고 한 문단은 3문장 이하\n- 첫 문단에 누가, 무엇을, 언제를 모두 넣음\n- 수치는 지식 기반 파일에 있는 것만 쓰고 옆에 (출처: 파일명)을 붙임\n- 파일에 없는 수치가 필요하면 [확인 필요]로 남김\n[지식 기반]\n- 누리헬스_회사소개_2026.pdf\n- 슬림밴드3_제품사양표.xlsx\n- 보도자료_표기원칙.docx\n- 대표이사_인용문_승인본.docx\n[스킬 · 계정 단위]\n- 보도자료 배포 양식 정리 (본문을 배포용 양식으로 바꾸는 5단계)\n[프로젝트 메모리]\n- 보도자료 최종 승인자: 홍보팀장\n- 3월 회의 결정: 제품명은 '슬림밴드 3'으로 띄어 씀</div>\n      <ul>\n        <li>규칙은 지침, 근거 자료는 지식 기반, 반복 절차는 스킬, 회의에서 정한 사항은 메모리. 같은 프로젝트라도 내용의 종류가 위치를 정함</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "짝 연결 원칙(pairing rule), 프로젝트 분리와 공유",
     "html": "<h4>① 짝 연결 원칙</h4>\n      <ul>\n        <li>하나의 필요를 행동 규칙(지침 또는 스킬)과 그 규칙이 쓰는 자료(지식 기반)에 함께 연결하는 원칙. 둘 중 하나만 있으면 작동하지 않음</li>\n        <li>규칙만 있는 경우: \"공식 자료를 근거로 답할 것\"이라고 적었지만 근거 문서가 없음. 인용할 자료가 없음</li>\n        <li>자료만 있는 경우: 자주 묻는 질문 파일은 올렸지만 사용 규칙이 없음. 어떤 답은 파일을 쓰고 어떤 답은 안 씀</li>\n        <li>스킬도 같음: 보고서 서식 절차(스킬)는 그 절차가 따르는 브랜드 가이드(지식 기반)와 짝</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 바꾸기 전 (사내 복지 문의 프로젝트)</span>지침: \"직원 문의에는 회사 규정을 근거로 답하고 조항 번호를 밝힐 것\"\n지식 기반: (비어 있음)</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 바꾼 후</span>지침: \"직원 문의에는 지식 기반의 규정 파일을 근거로 답하고 조항 번호를 밝힐 것. 파일에 없는 내용이면 '규정에 해당 조항 없음, 인사팀 확인 필요'로 답할 것\"\n지식 기반: 취업규칙_2026.pdf, 복리후생규정_2026.pdf</div>\n      <h4>② 고객·업무별 프로젝트 분리</h4>\n      <ul>\n        <li>경쟁 관계인 두 고객사의 기밀이 섞이면 안 되는 경우: 고객사마다 별도 프로젝트</li>\n        <li>프로젝트 메모리는 프로젝트 경계를 따라 분리. 고객사 A 프로젝트의 결정이 고객사 B 프로젝트 대화에 나오지 않음</li>\n        <li>해결책이 아닌 것\n          <ul>\n            <li>한 프로젝트에서 프롬프트로 조심하기</li>\n            <li>메모리를 계정 전체에서 끄기</li>\n            <li>고객사마다 모델 등급을 다르게 쓰기</li>\n          </ul>\n        </li>\n      </ul>\n      <h4>③ 프로젝트 공유</h4>\n      <ul>\n        <li>Team·Enterprise 플랜: 권한을 정해 프로젝트를 팀원과 공유 가능. 소속 조직에서 쓸 수 있는지는 관리자에게 확인</li>\n        <li>같은 고객을 맡은 팀원들이 같은 지침과 지식 기반에서 일하게 되어 사람마다 결과가 다른 문제가 줄어듦</li>\n        <li>팀 전체가 따라야 할 결정은 지침이나 지식 기반에 기록. 팀원 누구나 같은 문구로 읽고 확인 가능</li>\n        <li>공식 준비 강좌 모듈 7도 여러 사람이 의지할 규칙은 메모리보다 지침이나 스킬 같은 설정에 두라고 권함</li>\n      </ul>\n      <h4>④ 프로젝트를 만들 시점</h4>\n      <div class=\"flow\"><span class=\"nd\">① 반복되는가<small>매주·매월 같은 작업</small></span><span class=\"ar\">+</span><span class=\"nd\">② 배경이 매번 같은가<small>같은 자료·규칙을 붙여넣음</small></span><span class=\"ar\">+</span><span class=\"nd\">③ 형식이 일정한가<small>같은 양식의 결과물</small></span><span class=\"ar\">→</span><span class=\"nd hot\">2개 이상 \"예\"<small>프로젝트 구성</small></span></div>\n      <ul>\n        <li>세 질문은 순서 없이 함께 확인. \"예\"가 하나 이하면 일반 대화로 충분</li>\n        <li>설정에 든 시간은 보통 두세 번의 대화 안에 회수 ([[PART 03 CH 1|p1c1]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "설정 위치 선택 기준",
     "html": "__MAP:setup__\n      <h4>① 판단 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 반복 확인<small>무엇을 매번 다시 주는가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 내용 분류<small>규칙·사실·절차·결정</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 위치 배치<small>지침·지식 기반·스킬·메모리</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 짝 점검<small>규칙과 자료가 함께 있는가</small></span></div>\n      <ul>\n        <li>내용이 규칙, 사실, 절차, 진행 중 결정 중 무엇인지 분류하면 설정 위치가 하나로 좁혀짐</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>매번 같은 어조, 형식, 검증 요청을 입력</td><td>지침</td><td>모든 대화에 자동 적용</td></tr>\n        <tr><td>매번 같은 문서, 정책, 가이드를 붙여넣음</td><td>지식 기반</td><td>다시 올리지 않고 참조</td></tr>\n        <tr><td>여러 단계 서식 작업을 매번 손으로 지시</td><td>스킬</td><td>한 번 만들어 여러 프로젝트에서 재사용</td></tr>\n        <tr><td>회의에서 정한 결정과 승인자가 다음 대화에 이어져야 함</td><td>프로젝트 메모리</td><td>프로젝트 안의 연속성 담당</td></tr>\n        <tr><td>규칙과 그 규칙이 쓰는 자료가 함께 필요</td><td>두 위치에 함께 설정</td><td>하나만으로는 작동하지 않음</td></tr>\n        <tr><td>경쟁 관계 고객사의 자료와 결정이 섞이면 안 됨</td><td>고객사별 프로젝트</td><td>메모리 분리가 프로젝트 경계를 따름</td></tr>\n        <tr><td>같은 고객을 맡은 팀원들이 같은 기준으로 일해야 함</td><td>프로젝트 공유. 조직에서 허용된 경우</td><td>모두 같은 기준선에서 시작</td></tr>\n        <tr><td>일회성 질문. 다시 쓸 일 없음</td><td>일반 대화</td><td>설정 시간을 회수할 기회 없음</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 여러 단계 절차를 지침에 길게 적음</p><p><b>틀린 이유</b> 단계가 빠지고 수정이 어려워짐</p><p class=\"mo\"><b>맞는 선택</b> 절차는 스킬로</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 행동 규칙을 참고 문서로 올림</p><p><b>틀린 이유</b> 매 대화에 적용된다는 보장이 없음</p><p class=\"mo\"><b>맞는 선택</b> 규칙은 지침에</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 브랜드 색상 코드 같은 고정 사실을 메모리에 맡김</p><p><b>틀린 이유</b> 메모리는 매번 정확히 떠올린다는 보장이 없고 바뀌지 않는 사실에 맞지 않음</p><p class=\"mo\"><b>맞는 선택</b> 고정 사실은 지식 기반에</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 규칙만 쓰고 근거 문서를 안 올리거나, 문서만 올리고 사용 규칙을 안 씀</p><p><b>틀린 이유</b> 짝이 맞지 않아 작동하지 않음</p><p class=\"mo\"><b>맞는 선택</b> 규칙과 자료를 함께 설정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 기밀 분리를 \"다른 고객사 정보는 무시할 것\" 같은 문구로 해결</p><p><b>틀린 이유</b> 문구는 통제 수단이 아님</p><p class=\"mo\"><b>맞는 선택</b> 고객사별 프로젝트</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 설정 문제를 모델 등급 변경으로 해결</p><p><b>틀린 이유</b> 빠진 설정은 모델을 바꿔도 그대로</p><p class=\"mo\"><b>맞는 선택</b> 내용을 분류해 맞는 설정 위치에 배치</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Weekly social posts",
     "ts": "5.1",
     "q": "A marketing manager at a skincare brand drafts weekly social posts with Claude. Every Monday she and two teammates each open a new chat and paste the brand voice guide, the legal team's banned-claims list and the post format. Their posts had started to sound different, so she saved one master prompt in a shared document for everyone to paste. Two weeks later, teammates are again pasting older copies of the banned-claims list. Their workspace lets members share a Project. What is the MOST appropriate next step?",
     "ko": "한 스킨케어 브랜드의 마케팅 매니저가 Claude로 매주 SNS 게시물 초안을 씀. 매주 월요일 본인과 팀원 두 명이 각자 새 대화를 열고 브랜드 어조 가이드, 법무팀의 금지 표현 목록, 게시물 형식을 붙여넣음. 게시물 어조가 서로 달라지자 매니저는 기준 프롬프트 하나를 공유 문서에 저장해 모두 그것을 붙여넣게 함. 2주 뒤 팀원들이 다시 예전 버전의 금지 표현 목록을 붙여넣고 있음. 이 워크스페이스에서는 팀원끼리 프로젝트를 공유할 수 있음. 가장 적절한 다음 단계는 무엇인가?",
     "opts": [
      {
       "t": "Set up one shared Project, put the voice and format rules in its instructions, and let each teammate paste their own copy of the banned-claims list.",
       "ko": "공유 프로젝트 하나를 만들어 어조와 형식 규칙은 지침에 넣고, 금지 표현 목록은 팀원마다 자기 사본을 붙여넣게 하기"
      },
      {
       "t": "Set up a separate Project for each teammate, put the voice and format rules in its instructions, and upload that person's copy of the guide and list.",
       "ko": "팀원마다 프로젝트를 따로 만들어 어조와 형식 규칙은 지침에 넣고, 각자 가진 가이드와 목록 사본을 올리기"
      },
      {
       "t": "Set up one shared Project, put the voice and format rules in its instructions, and upload the current guide and banned-claims list as files.",
       "ko": "공유 프로젝트 하나를 만들어 어조와 형식 규칙은 지침에 넣고, 현재 가이드와 금지 표현 목록은 파일로 올리기",
       "ok": true
      },
      {
       "t": "Ask Claude in each teammate's chat to remember the brand voice and the banned claims, so nobody needs to paste the guide or the list again.",
       "ko": "팀원마다 자기 대화에서 Claude에게 브랜드 어조와 금지 표현을 기억해 달라고 요청해 가이드와 목록을 다시 붙여넣지 않게 하기"
      }
     ],
     "explain": {
      "good": "여러 사람이 같은 규칙과 자료를 매주 붙여넣고 있고, 공유 문서로 문구를 맞춰도 각자 예전 사본을 쓰는 문제가 다시 생김. 공유 프로젝트 하나에 규칙은 지침으로, 현재 가이드와 금지 표현 목록은 파일로 두면 누가 대화를 열어도 같은 버전에서 시작함.",
      "wrongs": [
       "<b>A:</b> 프로젝트와 지침은 맞지만 금지 표현 목록을 <b>팀원마다 붙여넣는 방식</b>이 남아 예전 사본을 쓰는 원인이 그대로임.",
       "<b>B:</b> 규칙 위치는 맞지만 <b>팀원마다 프로젝트를 따로</b> 만들고 각자의 사본을 올리므로 자료 버전이 하나로 모이지 않음.",
       "<b>D:</b> 메모리는 사용자별로 최선 노력 방식으로 작동해 매번, 모든 팀원에게 적용된다는 보장이 없음. 법무팀 금지 목록처럼 반드시 지켜야 할 자료를 맡길 곳이 아님."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "공유 문서로 문구를 맞췄는데도 왜 예전 목록이 다시 쓰였는지 생각할 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "팀원 모두가 같은 규칙과 같은 버전의 자료에서 시작하게 만드는 설정이 필요함",
        "ok": true
       },
       {
        "t": "프로젝트를 쓰면 붙여넣는 문구가 짧아지기 때문에"
       },
       {
        "t": "팀원마다 쓰는 모델 등급이 달라 어조가 갈렸기 때문에"
       },
       {
        "t": "공유 문서는 Claude가 읽을 수 없는 형식이기 때문에"
       }
      ],
      "explain": "붙여넣기에 의존하면 누가 어떤 사본을 쓰는지 통제할 수 없음. 공유 프로젝트의 지침과 파일은 모두가 같은 버전에서 시작하게 만듦."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Two competing clients",
     "ts": "5.1",
     "q": "A consultant advises two grocery chains that compete in the same city. To save time, he keeps both clients' work in one Project and starts each prompt with the client's name. Both clients' files are uploaded there, and the Project has been remembering decisions from both accounts. Last week a draft for one chain mentioned a pricing assumption that only the other chain had shared in confidence. Proposals for both clients are due in three weeks. What is the MOST appropriate change?",
     "ko": "한 컨설턴트가 같은 도시에서 경쟁하는 식료품 체인 두 곳을 자문함. 시간을 아끼려고 두 고객사 작업을 프로젝트 하나에서 하고, 프롬프트마다 앞에 고객사 이름을 적음. 두 고객사 파일이 모두 이 프로젝트에 올라가 있고, 프로젝트는 두 고객사에서 나온 결정을 함께 기억해 옴. 지난주 한 체인용 초안에 다른 체인이 비밀로 공유한 가격 가정이 들어감. 두 고객사 제안서는 3주 뒤 마감임. 가장 적절한 변경은 무엇인가?",
     "opts": [
      {
       "t": "Give each client its own Project now, so that one client's files, instructions and project memory stay out of the other client's conversations.",
       "ko": "지금 고객사마다 프로젝트를 따로 만들어 한 고객사의 파일, 지침, 프로젝트 메모리가 다른 고객사 대화에 나오지 않게 하기",
       "ok": true
      },
      {
       "t": "Keep the single Project, and add an instruction telling Claude to use only the named client's files and to ignore anything about the other one.",
       "ko": "프로젝트 하나를 유지하고, 이름을 밝힌 고객사 파일만 쓰고 다른 고객사 내용은 무시하라는 지침을 추가하기"
      },
      {
       "t": "Give each client its own Project now, but upload both clients' files to each one so Claude can still compare the two markets when drafting.",
       "ko": "지금 고객사마다 프로젝트를 따로 만들되, 초안을 쓸 때 두 시장을 비교할 수 있게 두 고객사 파일을 양쪽 모두에 올리기"
      },
      {
       "t": "Give each client its own Project after the current proposals go out, so that one client's files and project memory stay out of the other's conversations.",
       "ko": "지금 진행 중인 제안서를 낸 뒤에 고객사마다 프로젝트를 따로 만들어 한 고객사의 파일과 프로젝트 메모리가 다른 고객사 대화에 나오지 않게 하기"
      }
     ],
     "explain": {
      "good": "경쟁 관계인 두 고객사의 파일과 기억된 결정이 한 프로젝트 안에 섞여 있어 기밀이 다른 고객사 초안에 나옴. 프로젝트 메모리와 파일은 프로젝트 경계를 따라 나뉘므로 고객사마다 프로젝트를 바로 나누는 것이 통제 수단임.",
      "wrongs": [
       "<b>B:</b> 프로젝트를 그대로 두고 <b>지침 문구로 조심시키는 방법</b>임. 문구는 통제 수단이 아니고 두 고객사의 파일과 메모리는 계속 한곳에 있음.",
       "<b>C:</b> 프로젝트는 나누지만 <b>두 고객사 파일을 양쪽에 모두</b> 올리므로 기밀 자료가 다시 섞임.",
       "<b>D:</b> 분리 방향은 맞지만 <b>진행 중인 제안서를 낸 뒤로</b> 미루므로 마감까지 3주 동안 기밀이 섞이는 상태가 계속됨."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "두 고객사의 파일과 기억된 결정이 지금 어디에 함께 있는지, 그리고 언제 분리해야 하는지 볼 것."
    }
   ]
  },
  {
   "id": "p5c2",
   "ch": "CH 2",
   "obj": "5.2",
   "title": "업로드 자료와 커넥터 관리",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "지식 기반 파일 관리",
     "html": "<h4>① 이전 버전 문서(superseded document)</h4>\n      <ul>\n        <li>새 버전이 나와 더 이상 기준이 아닌 문서</li>\n        <li>지식 기반은 올린 파일을 그대로 참조. 같은 문서의 여러 버전이 함께 있으면 이전 버전을 인용할 수 있음</li>\n        <li>직접 올린 파일은 올린 시점의 내용 그대로. 원본이 개정되면 새 파일을 올리고 이전 파일 삭제</li>\n        <li>비공개 프로젝트에서 Google Drive 커넥터로 추가한 Google Docs는 Drive의 최신 내용과 동기화 (<a href=\"https://support.claude.com/ko/articles/10166901\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n        <li>이전 버전에서 나온 수치는 그럴듯해서 검토자도 놓치기 쉬움. 오류 표시도 없음</li>\n        <li>어떤 파일이 기준인지는 사람이 관리</li>\n      </ul>\n      <h4>② 파일 관리 규칙</h4>\n      <ul>\n        <li>새 버전을 올리면 이전 버전은 같은 날 삭제</li>\n        <li>한 주제에는 현재 파일 하나만</li>\n        <li>파일명에 기준 시점 표기. 예: 휴가규정_2026-03개정.pdf</li>\n        <li>초안과 검토본은 올리지 않음. 확정본만</li>\n        <li>프로젝트 목적과 관계없는 파일은 올리지 않음</li>\n        <li>올리기 전에 민감도 확인. 고객 이름, 연락처 같은 개인 식별 정보가 있으면 조직 정책부터 확인 ([[PART 06 CH 2|p6c2]])</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 바꾸기 전 (인사팀 복리후생 문의 프로젝트의 파일 목록)</span>휴가규정_2025.pdf\n휴가규정_2026_개정.pdf\n휴가규정_2026_개정_검토중_v2.docx\n복지포인트_안내_2024.pdf\n복지포인트_안내_최종.pdf\n신입사원_OT자료_마케팅팀.pptx\n결과: \"미사용 휴가는 최대 5일까지 이월 가능\"(2025년 기준)이라고 답함</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 바꾼 후</span>휴가규정_2026-03개정.pdf\n복지포인트_안내_2026.pdf\n이전 버전, 검토본, 관계없는 파일은 삭제. 개정 이력은 프로젝트 밖 문서 보관함에서 관리</div>\n      <ul>\n        <li>주제마다 현재 파일이 하나씩만 있어 이전 수치가 나올 여지가 없음</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "커넥터의 연결 범위와 기능 범위(capability boundary)",
     "html": "<h4>① 파일 업로드와 커넥터</h4>\n      <ul>\n        <li>커넥터: 사용자가 승인한 외부 서비스(Google Drive, Gmail 등)에 Claude가 접근하게 하는 연결</li>\n        <li>개인 플랜은 사용자가 연결과 해제를 관리. Team·Enterprise는 소유자가 조직에 커넥터를 먼저 켜야 하고, 허용할 동작도 조직 단위로 정할 수 있음 (<a href=\"https://support.claude.com/ko/articles/11176164\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n        <li>Claude는 사용자 본인에게 허용된 범위의 자료만 볼 수 있음</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>파일 업로드(지식 기반)</th><th>커넥터</th></tr>\n        <tr><td>자료 위치</td><td>프로젝트 안에 올린 사본</td><td>원래 서비스(Drive, Gmail)</td></tr>\n        <tr><td>내용 갱신</td><td>새 파일을 다시 올려야 함</td><td>원래 서비스에 있는 자료를 찾아 읽음</td></tr>\n        <tr><td>맞는 자료</td><td>자주 바뀌지 않는 기준 문서</td><td>계속 쌓이는 메일, 공유 문서</td></tr>\n        <tr><td>관리할 것</td><td>남길 파일 선택, 이전 버전 삭제</td><td>연결 대상, 가능한 동작, 추가 경로</td></tr>\n      </table></div>\n      <h4>② 필요한 범위만 연결</h4>\n      <ul>\n        <li>연결 가능한 모든 서비스를 기본으로 켜지 않음. 작업마다 필요한 것만 골라 연결</li>\n        <li>최소 권한(least privilege): 일을 해낼 수 있는 가장 좁은 접근만 줌. 작업이 바뀌면 다시 판단</li>\n        <li>\"맥락이 많을수록 좋다\"는 이유로 메일함과 캘린더까지 연결하면 노출 범위만 넓어짐</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 작업별 커넥터 점검표 (고객지원팀 주간 문의 요약)</span>작업: 지난주 고객 문의 메일 요약, 반복 문의 상위 5개 정리\n필요한 서비스: Gmail (고객지원 공용 메일함 검색·읽기)\n필요 없는 서비스: Google Drive 전체, 개인 캘린더\n역할 분담: 메일 검색과 요약 초안은 Claude, 요약 검토와 공지 발송은 담당자\n연결 전 확인: 승인된 커넥터인가, 이 커넥터로 무엇을 할 수 있는가</div>\n      <h4>③ 기능 범위</h4>\n      <ul>\n        <li>커넥터마다, 조직 설정마다 정해진 할 수 있는 동작의 한계</li>\n        <li>예: Gmail 커넥터는 검색·읽기뿐 아니라 발송·답장·전달도 가능. 기본값은 동작마다 승인 요청이며, Team·Enterprise 소유자는 승인 없이 실행하는 것을 막거나 커넥터 자체를 끌 수 있음 (<a href=\"https://support.claude.com/ko/articles/10166901\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n        <li>실제 범위는 커넥터 디렉터리 페이지와 조직 설정에서 확인</li>\n        <li>범위 밖 동작을 기대하면 분명한 오류 메시지 대신 헷갈리는 실패가 생길 수 있음. 버그처럼 보여 엉뚱한 팀에 보고되기도 함</li>\n        <li>커넥터로 업무 흐름을 만들기 전에 할 수 있는 일부터 확인. 할 수 없는 단계는 사람이 맡도록 설계</li>\n      </ul>\n      <h4>④ 커넥터 추가 경로</h4>\n      <ul>\n        <li>공식 준비 강좌가 소개한 현장 사례: 커넥터 추가 화면에서 눈에 띄는 경로가 조직이 검증한 목록이 아니라 공개 디렉터리(public directory)로 이어질 수 있음</li>\n        <li>이름이 비슷한 다른 제공자의 커넥터를 연결할 위험</li>\n        <li>관리자가 있는 환경(Team·Enterprise)에서는 승인된 커넥터와 추가 경로를 관리자에게 먼저 확인</li>\n        <li>실제 커넥터 목록과 추가 경로는 제품 화면과 관리자에게 확인</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 커넥터 추가 전 관리자 확인 요청 (사내 메신저)</span>[확인 요청] Google Drive 커넥터 연결 전 문의\n- 용도: 마케팅팀 캠페인 폴더의 기획 문서 검색·요약\n- 확인 1: 조직이 승인한 Google Drive 커넥터의 정확한 이름과 제공자\n- 확인 2: 그 커넥터를 추가하는 승인된 경로 (공개 디렉터리를 거치지 않는 경로)\n- 확인 3: 이 커넥터로 가능한 동작 (검색, 읽기, 파일 수정·이동 가능 여부)\n- 연결 범위: 캠페인 업무에 필요한 범위만 연결 예정</div>\n      <ul>\n        <li>세 가지 확인이 끝나야 Claude와 사람의 역할을 정할 수 있음. 확인 3의 답이 \"검색·읽기만 가능\"이면 파일 정리 단계는 처음부터 사람의 작업으로 설계</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "업로드 자료·커넥터 관리 기준",
     "html": "__MAP:setup__\n      <h4>① 커넥터 사용 전 확인 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 필요한 서비스 정하기<small>이 작업에 무엇이 필요한가</small></span><span class=\"ar\">→</span><span class=\"nd\">② 승인 경로 확인<small>조직이 승인한 커넥터인가</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 기능 범위 확인<small>검색·읽기·작성·발송 중 무엇이 되는가</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 업무 흐름 설계<small>안 되는 단계는 사람이 맡음</small></span></div>\n      <ul>\n        <li>판단 대상: 파일은 \"어떤 버전을 남기는가\", 커넥터는 \"연결 전에 무엇을 확인하는가\"</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>정책 개정판을 받음</td><td>새 파일 추가 후 이전 버전 삭제</td><td>두 버전이 함께 있으면 이전 것이 인용될 수 있음</td></tr>\n        <tr><td>초안과 검토본도 참고로 올리고 싶음</td><td>확정본만 업로드</td><td>초안 문구가 결과에 섞임</td></tr>\n        <tr><td>계속 쌓이는 메일이나 공유 문서를 참조해야 함</td><td>해당 서비스의 커넥터</td><td>매번 파일을 올리지 않아도 됨</td></tr>\n        <tr><td>\"맥락이 많을수록 좋다\"며 모든 서비스 연결을 제안받음</td><td>이 작업에 필요한 서비스만 연결</td><td>접근 범위는 작업에 비례</td></tr>\n        <tr><td>커넥터로 하려던 동작이 오류 없이 안 됨</td><td>기능 범위 확인. 범위 밖이면 그 단계는 사람이 맡음</td><td>버그 신고나 모델 교체로 해결되지 않음</td></tr>\n        <tr><td>추가 화면에 이름이 비슷한 커넥터가 여러 개</td><td>관리자에게 승인 목록과 경로 확인</td><td>공개 디렉터리의 다른 커넥터를 연결할 위험</td></tr>\n        <tr><td>올릴 파일이나 연결할 메일함에 개인정보가 있음</td><td>정책 확인 후 비식별 처리 또는 승인 경로 사용</td><td>업로드 전에 민감도를 먼저 분류 ([[PART 06 CH 2|p6c2]])</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 새 버전만 올리고 이전 버전을 그대로 둠</p><p><b>틀린 이유</b> 두 버전이 함께 있어 이전 수치가 인용될 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 새 파일 추가와 이전 버전 삭제를 한 번에</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"새 파일을 우선할 것\"이라는 지시로 버전 충돌 해결</p><p><b>틀린 이유</b> 지시는 이전 파일 인용을 확실히 막지 못함</p><p class=\"mo\"><b>맞는 선택</b> 이전 버전 파일 삭제</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 기대한 동작이 안 되자 버그로 판단해 IT에 신고</p><p><b>틀린 이유</b> 커넥터의 기능 범위 밖일 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 기능 범위 확인 후 그 단계는 사람이 맡도록 설계</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 공개 목록에서 이름이 비슷한 커넥터를 추가</p><p><b>틀린 이유</b> 조직이 승인하지 않은 제공자의 커넥터일 수 있음</p><p class=\"mo\"><b>맞는 선택</b> 관리자에게 승인 목록과 경로 확인</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 나중을 대비해 모든 서비스를 미리 연결</p><p><b>틀린 이유</b> 노출 범위만 넓어짐</p><p class=\"mo\"><b>맞는 선택</b> 작업에 필요한 서비스만 연결</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"민감 정보는 기억하지 말 것\"을 지침에 적고 그대로 연결</p><p><b>틀린 이유</b> 지시는 데이터 통제 수단이 아님</p><p class=\"mo\"><b>맞는 선택</b> 정책 확인, 비식별 처리, 연결 범위 제한</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Leave policy FAQ",
     "ts": "5.2",
     "q": "An HR coordinator runs a Project that drafts answers to employee benefit questions. Last month she uploaded the revised 2026 leave policy, and the 2025 version is still in the Project's files. A draft FAQ stated the old limit on carrying over unused leave, and a manager caught it. She then added an instruction, \"Always rely on the newest policy file,\" and regenerated the FAQ. The new draft still quotes the old limit. What should she do next?",
     "ko": "인사 담당자가 직원 복리후생 문의 답변 초안을 쓰는 프로젝트를 운영함. 지난달 개정된 2026년 휴가 규정을 올렸는데 2025년 규정도 프로젝트 파일에 그대로 있음. FAQ 초안에 미사용 휴가 이월 한도가 예전 기준으로 나왔고 한 팀장이 이를 발견함. 담당자는 \"항상 가장 최신 규정 파일을 근거로 할 것\"이라는 지침을 추가하고 FAQ를 다시 만듦. 새 초안도 여전히 예전 한도를 인용함. 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Delete the 2025 policy file from the Project's files so only the 2026 version remains, then send out the FAQ draft she already has.",
       "ko": "프로젝트 파일에서 2025년 규정을 지워 2026년 규정만 남기고, 이미 만들어 둔 FAQ 초안을 그대로 배포하기"
      },
      {
       "t": "Keep the 2025 policy file in the Project's files, rename the 2026 file to mark it as current, then regenerate the FAQ and check its figures.",
       "ko": "2025년 규정은 프로젝트 파일에 두고 2026년 파일 이름에 현행본 표시를 붙인 뒤, FAQ를 다시 만들어 수치를 확인하기"
      },
      {
       "t": "Reword the instruction to say the 2025 file is retired, keep both files for reference, then regenerate the FAQ and check its figures.",
       "ko": "2025년 파일은 폐기된 것이라고 지침 문구를 바꾸고 두 파일은 참고용으로 두고, FAQ를 다시 만들어 수치를 확인하기"
      },
      {
       "t": "Delete the 2025 policy file from the Project's files so only the 2026 version remains, then regenerate the FAQ and check its figures.",
       "ko": "프로젝트 파일에서 2025년 규정을 지워 2026년 규정만 남기고, FAQ를 다시 만들어 수치를 확인하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "지침을 추가한 뒤에도 예전 한도가 나온 것은 원인이 지식 기반에 남은 2025년 파일이기 때문임. 지시는 이전 파일 인용을 확실히 막지 못하므로 파일 자체를 지우고, 다시 만든 FAQ의 수치를 확인함.",
      "wrongs": [
       "<b>A:</b> 파일 삭제는 맞지만 다음 단계로 <b>이미 만든 초안을 배포</b>함. 그 초안에는 예전 한도가 그대로 들어 있음.",
       "<b>B:</b> 파일 이름만 바꾸고 <b>2025년 파일을 남겨 둠</b>. 두 버전이 함께 있으면 이전 수치가 계속 인용될 수 있음.",
       "<b>C:</b> 이미 효과가 없었던 <b>지침 문구 고치기</b>를 반복하고 두 파일을 그대로 둠. 지시로는 이전 파일 인용을 확실히 막지 못함."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "지침을 추가해도 결과가 그대로였다면 예전 한도가 실제로 어디에서 오는지 생각할 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "같은 규정의 두 버전이 지식 기반에 함께 있어 지침을 바꿔도 낡은 쪽이 인용될 수 있음",
        "ok": true
       },
       {
        "t": "최신 파일만 남기는 것이 일반적인 정석이라서"
       },
       {
        "t": "파일 이름에 현행본 표시를 하면 Claude가 그 파일만 쓰기 때문에"
       },
       {
        "t": "Claude는 항상 가장 먼저 올린 파일만 참조하기 때문에"
       }
      ],
      "explain": "오류의 출처는 지식 기반에 남은 이전 버전 파일임. 지시로는 이전 파일 인용을 확실히 막지 못하므로 파일 자체를 지워야 같은 오류가 반복되지 않음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Replies that never send",
     "ts": "5.2",
     "q": "A customer support lead connected the team's shared mailbox to Claude through a mail connector so it could find related threads and draft replies. Her plan was for Claude to send the approved replies at the end of each day. The drafts appear, but nothing is ever sent and no clear error is shown. The company's workspace owner sets which connector actions are allowed. A teammate suggests filing a bug report with IT right away. What should the lead do FIRST?",
     "ko": "고객지원팀 리드가 메일 커넥터로 팀 공용 메일함을 Claude에 연결해 관련 메일을 찾고 답장 초안을 쓰게 함. 승인된 답장은 매일 업무 마감 때 Claude가 보내게 할 계획이었음. 초안은 만들어지지만 아무것도 발송되지 않고 분명한 오류도 보이지 않음. 이 회사 워크스페이스에서는 소유자가 커넥터로 허용할 동작을 정함. 한 팀원이 바로 IT에 버그를 신고하자고 함. 리드가 가장 먼저 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Check what this connector and the organization's settings allow it to do, and if sending is outside that scope, add a similar connector from the public directory.",
       "ko": "이 커넥터와 조직 설정이 허용하는 동작을 확인하고, 발송이 그 범위 밖이면 공개 디렉터리에서 비슷한 커넥터를 추가하기"
      },
      {
       "t": "Check what this connector and the organization's settings allow it to do, and if sending is outside that scope, make sending a step a person does.",
       "ko": "이 커넥터와 조직 설정이 허용하는 동작을 확인하고, 발송이 그 범위 밖이면 발송은 사람이 하는 단계로 정하기",
       "ok": true
      },
      {
       "t": "File the bug report with IT first, and check what the connector and the organization's settings allow only if IT finds nothing wrong.",
       "ko": "먼저 IT에 버그를 신고하고, IT가 문제를 찾지 못할 때만 커넥터와 조직 설정이 허용하는 동작을 확인하기"
      },
      {
       "t": "Switch the Project to a more capable model, since the current one may be skipping the end-of-day sending step in its instructions.",
       "ko": "현재 모델이 지침의 마감 발송 단계를 건너뛰고 있을 수 있으니 프로젝트를 더 성능 높은 모델로 바꾸기"
      }
     ],
     "explain": {
      "good": "초안은 만들어지는데 발송만 오류 없이 안 되는 상황임. 커넥터가 할 수 있는 동작은 커넥터와 조직 설정마다 다르고, 범위 밖 동작은 분명한 오류 없이 실패할 수 있음. 그래서 먼저 허용 범위를 확인하고, 안 되는 단계는 사람이 맡도록 설계함.",
      "wrongs": [
       "<b>A:</b> 확인 순서는 맞지만 다음 단계가 <b>공개 디렉터리의 비슷한 커넥터를 추가</b>하는 것임. 조직이 승인하지 않은 제공자의 커넥터일 수 있고 조직이 정한 허용 범위를 우회하게 됨.",
       "<b>C:</b> 허용 범위 확인을 <b>버그 신고 뒤로</b> 미룸. 범위 밖 동작이면 버그가 아니어서 신고로 해결되지 않고 시간만 씀.",
       "<b>D:</b> 모델을 바꿔도 커넥터가 할 수 있는 동작은 그대로임. 원인이 허용 범위에 있으면 문제가 남음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "초안은 되는데 발송만 안 된다는 점이 연결이 원래 할 수 있는 일의 범위와 관련 있는지 생각할 것."
    }
   ]
  },
  {
   "id": "p5c3",
   "ch": "CH 3",
   "obj": "5.3",
   "title": "고정 지시 작성",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "고정 지시(persistent instructions): 설정에 한 번 적어 두어 모든 대화가 처음부터 따르는 지시",
     "html": "<h4>① 프롬프트와 고정 지시</h4>\n      <ul>\n        <li>이 과정에서는 주로 프로젝트 지침을 가리킴</li>\n        <li>요청하는 사람이 규칙을 기억하지 않아도 적용</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>프롬프트</th><th>고정 지시</th></tr>\n        <tr><td>쓰는 곳</td><td>대화 입력창</td><td>프로젝트 설정</td></tr>\n        <tr><td>적용 범위</td><td>그 요청 한 번</td><td>그 프로젝트의 모든 대화</td></tr>\n        <tr><td>담는 내용</td><td>이번 작업의 목표, 자료, 형식</td><td>매번 같은 검증 규칙, 형식, 어조</td></tr>\n        <tr><td>기억하는 주체</td><td>요청하는 사람이 매번</td><td>설정에 한 번 기록</td></tr>\n      </table></div>\n      <h4>② 넣는 것과 넣지 않는 것</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>내용</th></tr>\n        <tr><td>검증 규칙</td><td>수치마다 출처 표시, 모르면 추측하지 말고 모른다고 쓰기, 자료에 없는 수치는 미확인 표시</td></tr>\n        <tr><td>기본 형식</td><td>첫 줄 구성, 소제목 순서, 길이 상한</td></tr>\n        <tr><td>어조</td><td>격식 수준, 호칭, 쓰지 않을 표현</td></tr>\n        <tr><td>넣지 않음: 긴 참고 자료</td><td>지식 기반으로. 지침이 길어져 중요한 규칙을 찾기 어려워짐</td></tr>\n        <tr><td>넣지 않음: 여러 단계 절차</td><td>스킬로. 한 줄 지시로 줄이면 단계가 빠짐</td></tr>\n      </table></div>\n      <ul>\n        <li>미리 넣기: 프로젝트를 만들 때 용도를 예상해 넣음. 예: 고객 응대 프로젝트라면 첫 대화 전에 환불 금액·배송일 처리 규칙과 내부 용어 금지 규칙</li>\n        <li>검증 규칙을 사고가 난 뒤에 추가하면 그 전 결과물은 이미 나간 상태</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 바꾸기 전 (월간 SNS 성과 보고 프로젝트 지침이 3쪽으로 늘어난 상태)</span>- 보고서 독자는 경영진이므로 격식체로 쓸 것\n- 채널 코드표: IG=인스타그램, YT=유튜브, NB=네이버 블로그 … (40줄)\n- 작성 순서: 1) 채널별 데이터 정리 2) 전월 대비 증감 정리 3) 상위 게시물 3개 선정 4) 표 작성 5) 요약 3줄 6) 다음 달 제안\n- 수치에는 출처 파일명을 표시할 것</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 바꾼 후 (세 위치로 분리)</span>[지침] 독자는 경영진, 격식체 사용. 수치마다 출처 파일명 표시. 자료에 없는 수치는 [미확인]\n[지식 기반] 채널코드표_2026.xlsx\n[스킬] 월간 SNS 성과 보고 작성 (6단계 절차)</div>\n      <ul>\n        <li>지침에는 세 줄의 규칙만 남음. 코드표가 바뀌면 파일만 교체하고, 절차는 스킬이 정해진 순서대로 수행</li>\n      </ul>\n      <h4>③ 설정 추가 원칙(configuration is additive)</h4>\n      <ul>\n        <li>Claude가 스스로 알아채지 않는 중요한 사실(새 제약, 선호, 배경)은 매번 말하지 않고 지침이나 메모리에 직접 추가</li>\n        <li>예: \"하반기 광고비 동결\"이 정해지면 캠페인 기획 프로젝트 지침에 한 줄 추가</li>\n      </ul>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 고정 지시 (온라인 가구몰 고객 문의 답변 초안 프로젝트)</span>[역할과 독자]\n상담원이 고객에게 보낼 답변 초안을 작성. 독자는 일반 고객.\n[형식]\n1) 첫 문장에서 고객 질문에 바로 답할 것\n2) 본문은 문단 3개 이하, 전체 300자 이내\n3) 마지막 줄에 담당 부서와 연락 방법을 쓸 것\n[어조]\n- 존댓말을 쓰고 사과는 한 번만 할 것\n- 내부 용어(상담 코드, 물류센터 약칭)는 쓰지 않을 것\n[검증 규칙]\n- 환불 금액과 배송일은 문의 본문이나 지식 기반에 있을 때만 쓸 것\n- 근거가 없으면 [계정 확인 필요]로 표시하고 추측하지 않을 것\n- 정책 문구를 인용하면 (출처: 파일명)을 붙일 것</div>\n      <ul>\n        <li>형식, 어조, 검증 규칙만 담음. 환불 정책 전문은 지식 기반 파일로 따로 올리고, 지침은 그 파일을 근거로 쓰라는 규칙만 둠</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "모호한 지시와 정밀한 지시",
     "html": "<h4>① 모호한 지시의 문제</h4>\n      <ul>\n        <li>\"전문적으로\", \"좋게\", \"정확하게\", \"최선을 다해\" 같은 지시는 실패를 알리지 않음</li>\n        <li>오류도 나지 않고 결과도 바뀌지 않아 효과가 없다는 사실을 알아채기 어려움</li>\n        <li>두 사람 해석 기준: 서로 다른 두 사람이 같은 지시를 읽고 같은 결과를 떠올리는가. 해석이 갈리면 Claude의 결과도 대화마다 갈림</li>\n      </ul>\n      <h4>② 확인 가능한 규칙으로 바꾸기</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>모호한 표현</th><th>확인 가능한 규칙</th></tr>\n        <tr><td>\"전문적으로\"</td><td>격식체 평서문, 감탄 표현과 이모지 없음</td></tr>\n        <tr><td>\"읽기 쉽게\"</td><td>문단은 3문장 이하, 약어는 처음 나올 때 풀어 씀</td></tr>\n        <tr><td>\"정확하게\"</td><td>수치마다 출처 표시, 자료에 없는 수치는 [미확인] 표시</td></tr>\n        <tr><td>\"요점 위주로\"</td><td>첫 줄에 결론 한 문장, 결정 사항은 별도 목록</td></tr>\n        <tr><td>\"간결하게\"</td><td>전체 500자 이내, 글머리표 5개 이하</td></tr>\n      </table></div>\n      <ul>\n        <li>오른쪽 규칙은 결과를 보고 지켜졌는지 바로 확인 가능</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 바꾸기 전 (주간 회의록 프로젝트 지침)</span>회의록을 전문적이고 깔끔하게 정리할 것. 중요한 내용은 빠뜨리지 말고 정확하게 쓸 것.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 바꾼 후</span>1) 첫 줄: 이번 회의의 결론 한 문장\n2) 소제목 3개를 이 순서로 고정: 결정 사항 / 담당자·기한 / 미결 사항\n3) 각 항목은 한 줄로 씀\n4) 약어는 처음 나올 때 풀어 씀. 예: CAC(고객 획득 비용)\n5) 회의 기록에 없는 날짜와 수치는 쓰지 않고 [기록 없음]으로 표시\n6) 담당자가 기록에 없으면 \"담당자 미정\"으로 표시</div>\n      <ul>\n        <li>누가 대화를 시작해도 같은 구조</li>\n        <li>검토자는 6개 조건만 대조하면 됨</li>\n        <li>5)와 6)은 기록에 없는 내용을 만들어 내는 문제도 함께 막음</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "고정 지시 작성 판단 기준",
     "html": "__MAP:setup__\n      <h4>① 작성 순서</h4>\n      <div class=\"flow\"><span class=\"nd\">① 반복 요청 모으기<small>매번 다시 쓰는 문장</small></span><span class=\"ar\">→</span><span class=\"nd\">② 종류 나누기<small>규칙·자료·절차</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 조건으로 쓰기<small>개수·길이·표시 방법·순서</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 두 사람 해석 점검<small>같은 결과를 떠올리는가</small></span></div>\n      <ul>\n        <li>②에서 규칙만 지침에 남기고, 자료와 절차는 각자의 위치로</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>매번 같은 검증 요청을 입력</td><td>지침에 검증 규칙으로 기록</td><td>요청자가 잊어도 모든 대화에 적용</td></tr>\n        <tr><td>지침이 형용사로만 되어 있음</td><td>확인 가능한 조건으로 교체</td><td>모호한 지시는 효과 없이 지나감</td></tr>\n        <tr><td>지침이 긴 참고 자료로 채워짐</td><td>자료는 지식 기반으로 이동</td><td>규칙이 잘 보이고 수정이 쉬워짐</td></tr>\n        <tr><td>지침에 단계별 절차가 들어 있음</td><td>절차는 스킬로 분리</td><td>단계가 보존되고 여러 프로젝트에서 재사용</td></tr>\n        <tr><td>새 제약(예산 동결, 승인자 변경)이 생김</td><td>지침이나 메모리에 직접 추가</td><td>Claude가 스스로 알 수 없음</td></tr>\n        <tr><td>긴 대화 후반에 초반 지시를 따르지 않음</td><td>형식을 지침으로 고정하거나 요약 후 새 대화</td><td>컨텍스트 윈도우가 차면 앞부분이 요약될 수 있음 ([[PART 03 CH 4|p1c4]])</td></tr>\n        <tr><td>예시 파일만 올리고 규칙은 없음</td><td>규칙을 지침에 추가</td><td>예시의 어떤 특징을 따를지 정해지지 않음</td></tr>\n      </table></div>\n      <ul>\n        <li>정답은 대개 개수, 길이, 표시 방법, 순서 같은 확인 가능한 조건을 담은 선택지. 형용사와 다짐을 늘린 선택지는 길고 그럴듯해도 오답</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ \"더 꼼꼼하게\", \"최선을 다해\" 같은 표현을 추가</p><p><b>틀린 이유</b> 두 사람이 같은 뜻으로 읽지 못해 결과가 바뀌지 않음</p><p class=\"mo\"><b>맞는 선택</b> 개수, 길이, 표시 방법, 순서 같은 조건으로 작성</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 같은 지시를 대화마다 다시 붙여넣음</p><p><b>틀린 이유</b> 잊는 순간 빠지고 사람마다 다르게 붙여넣음</p><p class=\"mo\"><b>맞는 선택</b> 지침에 한 번 기록</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 예시 파일만 올리고 규칙은 쓰지 않음</p><p><b>틀린 이유</b> 예시의 어떤 특징을 따를지 정해지지 않음</p><p class=\"mo\"><b>맞는 선택</b> 따를 특징을 지침에 규칙으로 기록</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 팀이 함께 지켜야 할 검증 규칙을 메모리에 맡김</p><p><b>틀린 이유</b> 메모리는 매번, 모든 팀원에게 적용된다는 보장이 없음</p><p class=\"mo\"><b>맞는 선택</b> 누구나 읽고 확인할 수 있는 지침에 기록</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"개인정보는 기억하지 말 것\" 같은 지시를 데이터 통제 수단으로 여김</p><p><b>틀린 이유</b> 지시는 데이터가 전송되는 것을 막지 못함</p><p class=\"mo\"><b>맞는 선택</b> 정책 확인과 비식별 처리 ([[PART 06 CH 2|p6c2]])</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Meeting minutes rules",
     "ts": "5.3",
     "q": "An operations team uses a Project to turn raw meeting notes into minutes. Its only instruction reads: \"Write clear, professional, and accurate minutes.\" A different team member starts the chat each week. The minutes come back in a different structure every time, and twice they listed a deadline that nobody had agreed in the meeting. The team lead wants one change to the Project setup that addresses both problems. Which revision is MOST likely to fix both problems?",
     "ko": "운영팀이 회의 메모를 회의록으로 정리하는 프로젝트를 씀. 지침은 \"명확하고 전문적이며 정확한 회의록을 작성할 것\" 한 문장뿐임. 매주 다른 팀원이 대화를 시작함. 회의록 구조가 매번 다르고, 회의에서 아무도 합의하지 않은 마감일이 두 번 들어감. 팀장은 두 문제를 함께 해결할 프로젝트 설정 변경 하나를 원함. 두 문제를 모두 고칠 가능성이 가장 높은 수정은 무엇인가?",
     "opts": [
      {
       "t": "Replace it with three fixed headings for decisions, owners and due dates, plus a line asking Claude to be extra careful with every date.",
       "ko": "결정 사항, 담당자, 기한의 세 소제목을 고정하고, 모든 날짜에 각별히 주의하라는 문장을 덧붙이기"
      },
      {
       "t": "Replace it with three fixed headings for decisions, owners and due dates, plus a rule to write '[not in notes]' for any date the notes lack.",
       "ko": "결정 사항, 담당자, 기한의 세 소제목을 고정하고, 메모에 없는 날짜는 '[메모에 없음]'으로 쓰라는 규칙으로 바꾸기",
       "ok": true
      },
      {
       "t": "Keep the sentence, upload three well-formatted past minutes as examples, and add a rule to write '[not in notes]' for any date the notes lack.",
       "ko": "지금 문장은 그대로 두고 잘 정리된 지난 회의록 세 개를 예시로 올리며, 메모에 없는 날짜는 '[메모에 없음]'으로 쓰라는 규칙 추가하기"
      },
      {
       "t": "Write three fixed headings for decisions, owners and due dates, and have each week's starter paste them into the chat instead of the Project.",
       "ko": "결정 사항, 담당자, 기한의 세 소제목을 정하고, 프로젝트 대신 매주 대화를 시작하는 사람이 대화창에 붙여넣게 하기"
      }
     ],
     "explain": {
      "good": "지침이 형용사로만 되어 있어 구조도 날짜 처리도 정해지지 않은 상태임. 소제목을 고정하면 누가 시작해도 같은 구조가 나오고, 메모에 없는 날짜를 표시하는 규칙은 합의되지 않은 마감일을 만들어 내는 문제를 막음.",
      "wrongs": [
       "<b>A:</b> 구조 문제는 해결하지만 날짜 문제를 <b>'각별히 주의'라는 막연한 다짐</b>으로 처리함. 두 사람이 같은 뜻으로 읽지 못하는 지시는 효과 없이 지나감.",
       "<b>C:</b> 날짜 규칙은 있지만 구조를 <b>예시 파일에만</b> 맡김. 예시의 어떤 특징을 따를지 정해지지 않아 구조가 계속 달라질 수 있음.",
       "<b>D:</b> 소제목은 맞지만 <b>대화마다 붙여넣는 방식</b>이라 매주 다른 사람이 시작하면 빠지거나 다르게 들어감. 메모에 없는 날짜를 처리하는 규칙도 없음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "각 보기가 구조 문제와 날짜 문제를 각각 확인 가능한 조건으로 다루는지, 그 조건이 매주 자동으로 적용되는지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "형용사로 된 지시는 효과가 없으므로 누가 읽어도 같은 뜻인 확인 가능한 규칙을 지침에 둬야 함",
        "ok": true
       },
       {
        "t": "지침은 길수록 공식 권장에 가까워지기 때문에"
       },
       {
        "t": "Claude는 프로젝트 지침을 첫 대화에서만 읽기 때문에"
       },
       {
        "t": "형식 문제는 모델 등급을 올려야 해결되기 때문에"
       }
      ],
      "explain": "모호한 지시는 오류 없이 효과만 없음. 소제목과 표시 방법처럼 확인 가능한 조건을 지침에 쓰면 누가 대화를 시작해도 같은 결과를 기대할 수 있음."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Grant report reminders",
     "ts": "5.3",
     "q": "A nonprofit communications lead writes grant reports in a Project. At the start of every session she types two reminders: name the source file for each figure, and say when information is missing instead of guessing. While she was on leave, a colleague used the same Project without those reminders, and a draft with an unsupported number nearly went to a funder. The Project's instructions currently hold only the report format. What is the MOST appropriate change?",
     "ko": "비영리단체 커뮤니케이션 리드가 프로젝트에서 지원금 보고서를 씀. 매번 대화를 시작할 때 두 가지를 입력함. 수치마다 출처 파일명을 밝힐 것, 정보가 없으면 추측하지 말고 없다고 쓸 것. 리드가 휴가 간 사이 동료가 이 문구 없이 같은 프로젝트를 썼고, 근거 없는 수치가 든 초안이 후원 기관에 나갈 뻔함. 지금 프로젝트 지침에는 보고서 형식만 들어 있음. 가장 적절한 변경은 무엇인가?",
     "opts": [
      {
       "t": "Write both reminders into a handover checklist, so that whoever starts the chat while she is away types them into every conversation.",
       "ko": "두 문구를 인수인계 점검표에 적어 리드가 없는 동안 대화를 시작하는 사람이 대화마다 직접 입력하게 하기"
      },
      {
       "t": "Write both reminders into a document in the Project's files, so every conversation can refer to them when they seem relevant.",
       "ko": "두 문구를 문서로 만들어 프로젝트 파일에 올려 모든 대화가 관련 있어 보일 때 참고하게 하기"
      },
      {
       "t": "Write both reminders into memory by asking Claude to remember them, so every conversation she starts follows them from now on.",
       "ko": "Claude에게 두 문구를 기억해 달라고 요청해 메모리에 넣고, 리드가 앞으로 시작하는 대화마다 따르게 하기"
      },
      {
       "t": "Write both reminders into the Project's instructions, so every conversation follows them no matter who starts the chat.",
       "ko": "두 문구를 프로젝트 지침에 적어 누가 대화를 시작하든 모든 대화가 따르게 하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "두 문구는 매번 같은 검증 규칙인데 지금은 한 사람의 입력 습관에만 의존함. 지침에 적으면 누가 대화를 시작해도 처음부터 적용되어 담당자가 바뀌어도 빠지지 않음.",
      "wrongs": [
       "<b>A:</b> 규칙이 여전히 <b>사람의 기억</b>에 의존함. 점검표를 잊거나 다르게 입력하면 같은 일이 다시 생김.",
       "<b>B:</b> 행동 규칙을 <b>참고 파일</b>로 올리면 모든 대화에 적용된다는 보장이 없음. 규칙은 지침에 둠.",
       "<b>C:</b> 메모리는 <b>사용자별, 최선 노력 방식</b>이라 동료의 대화에 적용된다는 보장이 없음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "그 두 문구가 지금 누구의 기억에 의존하고 있는지 볼 것."
    }
   ]
  },
  {
   "id": "p5c4",
   "ch": "CH 4",
   "obj": "5.4",
   "title": "설정·지식·지침 유지·갱신",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "설정 노후화(configuration drift): 설정이 현재 업무와 어긋나며 결과가 서서히 나빠지는 현상",
     "html": "<h4>① 설정이 낡는 방식</h4>\n      <ul>\n        <li>낡은 설정은 오류 메시지 없이 결과 품질을 조금씩 떨어뜨림</li>\n        <li>대표 증상: \"잘 되던 결과가 언제부턴가 틀어짐\"</li>\n        <li>설정 작업의 나머지 절반은 유지 관리</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>설정 위치</th><th>낡는 방식</th><th>결과에 보이는 증상</th></tr>\n        <tr><td>지침</td><td>지난 분기 절차, 기간, 승인자 기준</td><td>이전 기간 기준으로 정리</td></tr>\n        <tr><td>지식 기반</td><td>대체된 문서가 남아 있음</td><td>이전 버전 수치와 문구 인용</td></tr>\n        <tr><td>스킬</td><td>예전 양식 기준</td><td>매번 형식이 조금씩 틀림</td></tr>\n        <tr><td>메모리</td><td>퇴사자, 끝난 결정, 바뀐 선호</td><td>떠난 담당자를 수신자로 적음</td></tr>\n      </table></div>\n      <ul>\n        <li>[[공식 샘플 2|p0l2#2]]도 같은 경우: 제안서 프로젝트가 폐기된 가격표(지식 기반)와 다른 고객사 내용(메모리) 때문에 틀어짐</li>\n      </ul>\n      <h4>② 정기 설정 점검</h4>\n      <ul>\n        <li>활성 프로젝트의 지침, 지식 기반, 스킬을 월 1회 정도 현재 업무와 대조하는 습관. 대부분의 노후화를 이 점검에서 잡음</li>\n        <li>뚜렷한 이유 없이 품질이 떨어졌다면 점검이 늦었다는 신호</li>\n      </ul>\n      <div class=\"sample\"><span class=\"sl\">예시 · 월간 설정 점검표 (영업지원팀 제안서 프로젝트)</span>□ 지침: 현재 절차, 기간, 승인자와 맞는가\n□ 지식 기반: 대체된 문서, 초안, 지난 분기 자료가 남아 있지 않은가\n□ 스킬: 이 프로젝트에 맞는 스킬이 켜져 있는가, 직접 올린 스킬이 현재 양식 기준인가\n□ 메모리: 퇴사자, 끝난 결정, 바뀐 선호가 남아 있지 않은가\n□ 커넥터: 지금 작업에 필요한 서비스만 연결되어 있는가\n□ 공유: 바꾼 항목과 이유를 프로젝트 사용자에게 알렸는가\n점검일: 매월 첫째 주 · 담당: 프로젝트 관리자</div>\n      <ul>\n        <li>결과가 미묘하게 틀려지면 프롬프트를 고치기 전에 설정부터 확인</li>\n        <li>낡은 지시를 고치고, 이전 양식을 지우고, 퇴사자 메모리를 삭제하면 프롬프트를 바꾸지 않아도 품질이 돌아옴</li>\n        <li>매번 형식이 조금씩 틀리게 나오는 스킬은 프롬프트로 매번 보정하지 않고 스킬 자체를 고침</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "스킬 업데이트, 메모리 관리 주기(memory lifecycle), 변경 알리기",
     "html": "<h4>① 스킬 업데이트 방식</h4>\n      <ul>\n        <li>자동으로 바뀌는 것과 사람이 직접 고쳐야 바뀌는 것을 구분</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>스킬 종류</th><th>업데이트 방식</th><th>사용자가 할 일</th></tr>\n        <tr><td>Anthropic이 만든 스킬</td><td>Anthropic이 관리</td><td>결과가 기대와 다르면 원인 점검</td></tr>\n        <tr><td>조직이 배포한 스킬</td><td>새 버전이 승인되면 적용. 승인 전까지는 기존 버전</td><td>문제가 보이면 배포 담당자에게 알림</td></tr>\n        <tr><td>동료가 공유한 스킬</td><td>소유자가 고치면 다음 사용 때 자동 반영. 받은 사람은 고칠 수 없음</td><td>바뀐 결과가 업무에 맞는지 확인</td></tr>\n        <tr><td>직접 올린 스킬</td><td>사용자가 직접 고쳐야 바뀜</td><td>양식이나 절차가 바뀌면 파일을 고쳐 다시 올리고 결과 몇 건 대조</td></tr>\n      </table></div>\n      <h4>② 메모리 관리 주기</h4>\n      <ul>\n        <li>메모리는 양보다 정확성이 중요. 지난 분기에는 맞았지만 검토하지 않은 항목이 지금 작업을 잘못 이끎</li>\n      </ul>\n      <div class=\"flow\"><span class=\"nd\">① 검토<small>월 1회 정도</small></span><span class=\"ar\">→</span><span class=\"nd\">② 수정·삭제<small>퇴사자, 끝난 결정</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 내보내기<small>큰 변경 전 기록 보관</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 메모리 재설정<small>계정 전체가 낡았을 때</small></span></div>\n      <ul>\n        <li>①·②는 정기적으로 반복</li>\n        <li>③·④는 조직 개편이나 고객사 변경처럼 큰 변경이 있을 때만. ④ 전에는 ③ 먼저</li>\n        <li>내보내기: 메모리 관리 화면의 내용을 옮기거나, Claude에게 메모리를 그대로 적어 달라고 요청해 파일로 보관</li>\n        <li>메모리 재설정은 프로젝트 메모리까지 계정의 모든 메모리를 영구 삭제하며 되돌릴 수 없음. 프로젝트 하나만 낡았으면 해당 항목만 수정·삭제 (<a href=\"https://support.claude.com/ko/articles/11817273\" target=\"_blank\" rel=\"noopener\">도움말 ↗</a>)</li>\n        <li>시크릿 채팅은 프로젝트 밖의 대화 하나를 메모리와 기록에서 빼는 기능. 이미 쌓인 메모리를 정리하는 수단이 아님 ([[PART 03 CH 4|p1c4]])</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 점검 전 (분기 실적 브리핑 프로젝트, 10월)</span>지침: \"2026년 2분기 목표 대비 실적으로 정리할 것\"\n메모리: \"보고 대상: 영업본부 박 상무\"\n지식 기반: 3분기_실적.xlsx, 2분기_실적.xlsx, 2분기_보고양식.docx\n결과: 3분기 데이터를 2분기 목표와 비교하고, 8월에 다른 본부로 옮긴 박 상무에게 보고하는 초안</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 점검 후</span>지침: \"2026년 3분기 목표 대비 실적으로 정리할 것\"\n메모리: 박 상무 항목 삭제, \"보고 대상: 영업본부 최 상무\" 추가\n지식 기반: 3분기_실적.xlsx, 보고양식_2026-07.docx (2분기 파일 삭제)</div>\n      <h4>③ 변경 알리기</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>대상</th><th>할 일</th></tr>\n        <tr><td>설정</td><td>새 승인자, 예산 동결, 기간 변경처럼 Claude가 스스로 알 수 없는 변화는 지침이나 메모리에 직접 추가</td></tr>\n        <tr><td>사용자</td><td>공유 프로젝트의 설정을 바꾸면 모든 사용자의 결과가 바뀜. 무엇을 왜 바꿨는지 알려야 각자 쓰던 보정 프롬프트와 충돌하지 않음</td></tr>\n        <tr><td>확정</td><td>바꾼 규칙은 몇 번의 실제 작업에서 기존 방식과 비교한 뒤 기본값으로 확정 ([[PART 04 CH 5|p7c3]])</td></tr>\n      </table></div>\n      <div class=\"sample\"><span class=\"sl\">예시 · 공유 프로젝트 변경 공지 (팀 채널)</span>[영업 제안서 프로젝트 설정 변경 안내]\n- 변경 항목: 지침의 할인 조건 규칙 (조건별 표 한 개로 고정)\n- 변경 이유: 할인 조건 문단이 읽기 어렵다는 의견 5건\n- 시험 기간: 11월 1~2주차. 기존 방식과 새 방식으로 각각 3건씩 작성해 비교\n- 요청 사항: 각자 쓰던 할인 조건 보정 프롬프트는 시험 기간 동안 쓰지 않음\n- 확정 시점: 11월 3주차 회의에서 결정. 문의는 프로젝트 관리자에게</div>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "증상별 유지 관리 판단",
     "html": "__MAP:setup__\n      <h4>① 증상에 따른 점검 위치</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>증상</th><th>점검 위치</th><th>조치</th></tr>\n        <tr><td>새 자료는 있는데 이전 기간 기준으로 정리됨</td><td>지침, 메모리</td><td>기간을 새 기준으로 갱신</td></tr>\n        <tr><td>대체된 문구나 수치를 인용</td><td>지식 기반</td><td>이전 버전 삭제</td></tr>\n        <tr><td>서식 스킬의 결과가 매번 조금씩 틀림</td><td>스킬</td><td>직접 올린 스킬이면 고쳐서 다시 올림. 공유받은 스킬이면 소유자에게 알림</td></tr>\n        <tr><td>떠난 담당자나 끝난 결정을 언급</td><td>메모리</td><td>해당 항목 수정·삭제</td></tr>\n        <tr><td>계정 메모리 전체에 잘못 이끌 만큼 낡은 맥락이 쌓임</td><td>메모리 전체</td><td>내보내기로 기록을 보관한 뒤 메모리 재설정. 프로젝트 하나만이면 항목 수정·삭제</td></tr>\n        <tr><td>몇 달 동안 뚜렷한 이유 없이 품질이 떨어짐</td><td>설정 전체</td><td>지침, 지식 기반, 스킬 점검</td></tr>\n        <tr><td>새 대화의 첫 응답부터 조건을 무시</td><td>프롬프트 (설정 문제 아님)</td><td>요청 구체화 ([[PART 01|part:p1]])</td></tr>\n        <tr><td>긴 대화 중간부터 형식이 흐트러짐</td><td>대화 길이 (설정 문제 아님)</td><td>요약 후 새 대화 ([[PART 03 CH 4|p1c4]])</td></tr>\n      </table></div>\n      <h4>② 진단 순서에서 이 챕터의 위치</h4>\n      <div class=\"flow\"><span class=\"nd\">① 프롬프트<small>요청에 빠진 조건</small></span><span class=\"ar\">→</span><span class=\"nd\">② 대화 길이<small>컨텍스트 요약</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 기능·모델<small>맞는 도구인가</small></span><span class=\"ar\">→</span><span class=\"nd hot\">④ 설정 최신성<small>지침·지식 기반·스킬·메모리</small></span><span class=\"ar\">→</span><span class=\"nd\">⑤ 일의 적합성<small>마지막에 의심</small></span></div>\n      <ul>\n        <li>공식 준비 강좌 모듈 7의 진단 순서. 왼쪽일수록 확인 비용이 낮음 ([[PART 01 CH 5|p7c1]])</li>\n        <li>\"잘 되던 결과가 어긋남\"이라는 증상이면 ④부터 의심</li>\n        <li>오류 메시지 없이 결과가 서서히 틀어진 상황의 정답: 해당 설정 위치를 고치는 조치</li>\n      </ul>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ 직접 올린 스킬이 자동으로 업데이트될 것으로 기대</p><p><b>틀린 이유</b> 직접 올린 스킬은 사용자가 고쳐야 바뀜</p><p class=\"mo\"><b>맞는 선택</b> 양식이 바뀌면 고쳐서 다시 올리고 결과 대조</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 큰 변경 전에 메모리를 내보내지 않고 바로 재설정</p><p><b>틀린 이유</b> 재설정은 되돌릴 수 없어 남겨야 할 항목의 기록까지 사라짐</p><p class=\"mo\"><b>맞는 선택</b> 내보내기로 기록을 보관한 뒤 재설정. 프로젝트 하나만이면 항목 수정·삭제</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ \"이전 정보는 무시할 것\"을 지침에 추가하고 낡은 항목은 그대로 둠</p><p><b>틀린 이유</b> 낡은 항목이 남아 계속 영향을 줌</p><p class=\"mo\"><b>맞는 선택</b> 낡은 항목 자체를 수정·삭제</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 새 파일만 추가하고 지침의 기간 표기는 그대로 둠</p><p><b>틀린 이유</b> 지침이 이전 기간을 기준으로 정리하게 만듦</p><p class=\"mo\"><b>맞는 선택</b> 지침, 지식 기반, 메모리를 함께 갱신</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 공유 프로젝트의 설정을 바꾸고 사용자에게 알리지 않음</p><p><b>틀린 이유</b> 각자 쓰던 보정 프롬프트와 충돌</p><p class=\"mo\"><b>맞는 선택</b> 무엇을 왜 바꿨는지 공지</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 바꾼 규칙을 비교 없이 곧바로 모든 사람의 기본값으로 확정</p><p><b>틀린 이유</b> 잘못된 변경의 손실이 모두에게 쌓임</p><p class=\"mo\"><b>맞는 선택</b> 몇 번의 실제 작업에서 비교 후 확정</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 결과가 틀어지자 프롬프트를 다시 쓰거나 모델부터 교체</p><p><b>틀린 이유</b> 원인이 설정에 있으면 그대로 남음</p><p class=\"mo\"><b>맞는 선택</b> 설정 위치별 점검</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Quarterly briefs drift",
     "ts": "5.4",
     "q": "A sales enablement manager set up a Project that produced competitor briefs smoothly for two quarters. This quarter the briefs compare results against last quarter's targets and are addressed to a regional director who left the company in August. No error appears. The Project's files now hold only this quarter's data and the brief template, and the director's name appears nowhere in the instructions or files. What is the MOST likely cause?",
     "ko": "영업지원 매니저가 만든 프로젝트가 두 분기 동안 경쟁사 브리핑을 문제없이 만들어 옴. 이번 분기에는 브리핑이 실적을 지난 분기 목표와 비교하고, 8월에 퇴사한 지역 이사에게 보고하는 형태로 나옴. 오류 메시지는 없음. 프로젝트 파일에는 이번 분기 데이터와 브리핑 양식만 있고, 그 이사의 이름은 지침과 파일 어디에도 없음. 가장 가능성 높은 원인은 무엇인가?",
     "opts": [
      {
       "t": "The instructions still set last quarter as the comparison period, and project memory still lists the former director as the reader.",
       "ko": "지침이 여전히 지난 분기를 비교 기간으로 정하고 있고, 프로젝트 메모리에 퇴사한 이사가 보고 대상으로 남아 있음",
       "ok": true
      },
      {
       "t": "The knowledge files still set last quarter as the comparison period, and project memory still lists the former director as the reader.",
       "ko": "지식 기반 파일이 여전히 지난 분기를 비교 기간으로 정하고 있고, 프로젝트 메모리에 퇴사한 이사가 보고 대상으로 남아 있음"
      },
      {
       "t": "The instructions still set last quarter as the comparison period, and they also still name the former director as the brief's reader.",
       "ko": "지침이 여전히 지난 분기를 비교 기간으로 정하고 있고, 퇴사한 이사도 지침에 보고 대상으로 적혀 있음"
      },
      {
       "t": "The model has slowly degraded from long use in one Project, so the briefs need a higher tier to recover their earlier quality.",
       "ko": "한 프로젝트에서 오래 쓰여 모델 성능이 서서히 떨어졌으므로 예전 품질을 되찾으려면 상위 모델이 필요함"
      }
     ],
     "explain": {
      "good": "파일에는 이번 분기 자료만 남아 있으므로 지난 분기 기준은 지침에서 옴. 이사의 이름은 지침과 파일 어디에도 없으므로 남은 위치는 프로젝트 메모리임. 낡은 정보가 저장된 위치를 하나씩 좁히면 고칠 설정이 정해짐.",
      "wrongs": [
       "<b>B:</b> 메모리 진단은 맞지만 기간 문제를 <b>지식 기반 파일</b> 탓으로 봄. 파일에는 이번 분기 데이터와 양식만 남아 있음.",
       "<b>C:</b> 기간 진단은 맞지만 이사도 <b>지침</b>에 적혀 있다고 봄. 이름은 지침과 파일 어디에도 없으므로 남은 위치는 메모리임.",
       "<b>D:</b> 같은 프로젝트를 오래 썼다고 모델 성능이 떨어지지 않음. 원인이 설정에 있으면 모델을 바꿔도 그대로 남음."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "낡은 두 정보가 각각 지침, 파일, 메모리 중 어디에 남아 있을 수 있는지 하나씩 지워 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "파일은 이미 새것이므로 지난 분기 기준은 지침에, 퇴사자 정보는 메모리에 남아 있다고 좁혀짐",
        "ok": true
       },
       {
        "t": "유지보수가 공식 권장 절차라서"
       },
       {
        "t": "분기가 바뀌면 Claude가 지식 기반을 자동으로 비우기 때문에"
       },
       {
        "t": "같은 프로젝트를 오래 쓰면 모델 성능이 떨어지기 때문에"
       }
      ],
      "explain": "결과에 나온 낡은 정보가 어디에 저장되어 있는지 추적하면 고칠 설정 위치가 정해짐. 이 문항에서는 지침과 메모리임."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Run-sheet Skill",
     "ts": "5.4",
     "q": "An event planner formats vendor run-sheets with a custom Skill she uploaded herself last spring. In July the company switched to a new run-sheet template, and the brand team shared it with everyone. Three months later her run-sheets still follow the old layout; she had assumed the Skill would pick up company changes on its own. Last week she added the new template to her Project's files, but the next run-sheet still used the old layout. What is the MOST appropriate next step?",
     "ko": "행사 기획자가 지난봄 직접 올린 스킬로 협력업체 진행표 서식을 만듦. 7월에 회사가 새 진행표 양식으로 바꾸고 브랜드팀이 모두에게 공유함. 석 달이 지나도 기획자의 진행표는 예전 배치를 따름. 기획자는 스킬이 회사 변경을 알아서 반영할 것이라고 생각했음. 지난주 새 양식을 프로젝트 파일에 올렸지만 다음 진행표도 예전 배치로 나옴. 가장 적절한 다음 단계는 무엇인가?",
     "opts": [
      {
       "t": "Ask the brand team to edit the Skill she uploaded so it follows the new template, and compare a few run-sheets against the template.",
       "ko": "브랜드팀에 기획자가 올린 스킬을 새 양식에 맞게 고쳐 달라고 요청하고, 진행표 몇 건을 양식과 대조하기"
      },
      {
       "t": "Edit the Skill she uploaded so it follows the new template, upload it again, and treat the run-sheets as correct without comparing any.",
       "ko": "직접 올린 스킬을 새 양식에 맞게 고쳐 다시 올리고, 대조 없이 이후 진행표가 맞다고 보기"
      },
      {
       "t": "Edit the Skill she uploaded so it follows the new template, upload it again, and compare a few run-sheets against the template.",
       "ko": "직접 올린 스킬을 새 양식에 맞게 고쳐 다시 올리고, 진행표 몇 건을 양식과 대조하기",
       "ok": true
      },
      {
       "t": "Keep the Skill she uploaded as it is, and describe the new template's layout in every request so each run-sheet comes out corrected.",
       "ko": "직접 올린 스킬은 그대로 두고, 요청할 때마다 새 양식의 배치를 설명해 진행표를 매번 바로잡기"
      }
     ],
     "explain": {
      "good": "직접 올린 스킬은 사용자가 고쳐야 바뀌고, 새 양식 파일을 따로 올려도 스킬 절차는 그대로임. 스킬 자체를 고쳐 다시 올리고 결과 몇 건을 양식과 대조해 반영됐는지 확인함.",
      "wrongs": [
       "<b>A:</b> 고치는 대상은 맞지만 <b>고치는 사람을 브랜드팀</b>으로 정함. 직접 올린 스킬은 올린 사용자가 고쳐야 바뀜.",
       "<b>B:</b> 스킬 수정은 맞지만 다음 단계에서 <b>결과 대조를 건너뜀</b>. 고친 스킬이 새 양식대로 나오는지 몇 건 대조해야 확인됨.",
       "<b>D:</b> 스킬을 고치지 않고 <b>요청마다 보정</b>함. 매번 형식이 틀리게 나오는 스킬은 프롬프트로 보정하지 않고 스킬 자체를 고침."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "그 스킬을 누가 올렸는지가 업데이트 방식을 정함."
    }
   ]
  },
  {
   "id": "p7c2",
   "ch": "CH 5",
   "obj": "5.4",
   "title": "결과에 따른 설정 조정",
   "steps": [
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "피드백 루프(feedback loop)와 조정 지점(lever)",
     "html": "<h4>① 피드백 루프</h4>\n      <ul>\n        <li>결과 확인 → 부족한 점에 이름 붙이기 → 조정 지점 하나 수정 → 다시 실행해 비교하는 반복 과정</li>\n        <li>목적: 한 번의 수정이 다음 결과에 어떤 차이를 냈는지 확인</li>\n        <li>상사, 고객, 동료의 피드백을 받은 표현 그대로 전달하면 결과는 거의 바뀌지 않음. 무엇을 바꿀지 정한 지시로 옮겨야 함</li>\n      </ul>\n      <h4>② 조정 지점 세 가지</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>조정 지점</th><th>정체</th><th>예</th><th>영향 범위</th></tr>\n        <tr><td>프롬프트</td><td>이번 요청에 쓰는 문장</td><td>대상 독자, 작업 동사, 길이 제한</td><td>이번 한 번</td></tr>\n        <tr><td>들어가 있는 맥락</td><td>이번 대화에 들어간 자료</td><td>첨부 문서, 대화에 남은 이전 내용, 지식 기반 파일</td><td>이 대화나 프로젝트</td></tr>\n        <tr><td>설정</td><td>매번 자동으로 적용되는 프로젝트·도구 설정</td><td>프로젝트 지침, 스킬, 모델·기능 선택</td><td>이후 모든 대화</td></tr>\n      </table></div>\n      <h4>③ 반응과 지시의 차이</h4>\n      <ul>\n        <li>반응: \"뭔가 아니다\", \"좀 더 잘 썼으면\", \"브랜드 느낌이 안 난다\". 불만은 전달하지만 무엇을 바꿀지는 없음</li>\n        <li>반응을 지시로 바꾸는 질문\n          <ul>\n            <li>이 결과가 맞으려면 무엇이 있어야 하는가</li>\n            <li>그것을 통제하는 조정 지점은 어디인가</li>\n          </ul>\n        </li>\n        <li>조정 지점을 짚지 못하면 아직 반응 단계. 그 상태의 다음 시도는 추측</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>받은 피드백</th><th>빠진 것</th><th>조정 지점</th><th>바꾼 지시 예시</th></tr>\n        <tr><td>\"너무 뻔하다\"</td><td>대상 독자와 원하는 행동</td><td>프롬프트의 맥락</td><td>독자: 서울 거주 30대 1인 가구. 목표 행동: 체험단 신청 버튼 클릭</td></tr>\n        <tr><td>\"톤이 안 맞는다\"</td><td>어조 제약</td><td>프로젝트 지침</td><td>고객 대상 문서는 존댓말. 감탄사와 과장 형용사 금지</td></tr>\n        <tr><td>\"요점이 안 보인다\"</td><td>결과물이 답할 질문</td><td>프롬프트 첫 줄</td><td>이 메모가 답할 질문: 3월 광고 예산을 늘려야 하는가</td></tr>\n        <tr><td>\"숫자가 이상하다\"</td><td>계산 방식</td><td>기능 선택</td><td>증감률은 코드 실행으로 계산하고 계산식 함께 표시</td></tr>\n      </table></div>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 반응을 그대로 전달한 기록</span>1차 팀장 의견: 별로임 → Claude에 \"다시 더 좋게 써 줘\" 요청\n2차 팀장 의견: 여전히 별로임 → \"훨씬 더 좋게\" 요청\n3차: 결과가 비슷해 담당자가 처음부터 직접 다시 씀</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 조정 지점을 기록한 피드백 기록</span>회차 | 받은 피드백 | 빠진 것 | 조정 지점 | 바꾼 내용 | 결과\n1 | 요점이 안 보임 | 답할 질문 | 프롬프트 | 첫 줄에 \"증액 여부 판단\" 명시 | 판단이 첫 문단으로 이동\n2 | 근거 수치가 틀림 | 계산 방식 | 기능 선택 | 증감률을 코드 실행으로 계산 | 원자료와 수치 일치 확인\n3 | 어조가 딱딱함 | 어조 제약 | 지침 | \"내부 보고는 간결한 평서문\" 추가 | 수정 요청 없이 통과</div>\n      <h4>④ 한 번에 하나씩, 멈출 때</h4>\n      <ul>\n        <li>한 회차에는 조정 지점 하나만 바꾸고 이전 결과와 나란히 비교. 무엇이 효과를 냈는지 보임 ([[PART 01 CH 4|p2c3]])</li>\n        <li>같은 요청을 여러 번 돌려 마음에 드는 것을 고르는 방식은 조정이 아님. 다음 회차에 남는 것이 없음</li>\n        <li>변화가 단어 몇 개 수준으로 줄면 수렴. 남은 부분은 직접 편집</li>\n        <li>위험이 큰 외부 산출물에서 개선이 멈추면 동료나 전문가의 사람 검토로 넘김 ([[PART 02 CH 4|p3c4]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "CONCEPT · 개념 설명",
     "h": "수정 보존(capture): 효과가 확인된 수정을 설정으로 옮기는 일",
     "html": "<h4>① 설정으로 옮기는 이유</h4>\n      <ul>\n        <li>효과가 확인된 수정을 대화 안에만 두지 않고 설정(프로젝트 지침, 스킬, 지식 기반)으로 옮겨 다음 실행과 다른 담당자에게도 적용</li>\n        <li>설정으로 옮기는 행위를 승격(promote)이라고 함</li>\n        <li>대화 안에서만 고친 수정은 그 대화가 끝나면 다시 쓰이지 않음. 매주, 그 일을 맡는 모든 사람이 같은 수정을 다시 찾아내야 함</li>\n        <li>설정으로 한 번 옮기면 매번 드는 비용이 한 번 드는 비용으로 바뀜</li>\n      </ul>\n      <div class=\"tbl\"><table>\n        <tr><th>구분</th><th>대화 안에서만 고침</th><th>설정으로 옮김</th></tr>\n        <tr><td>다음 주 같은 작업</td><td>담당자가 기억해서 다시 말해야 함</td><td>새 대화에도 자동 적용</td></tr>\n        <tr><td>다른 담당자가 맡을 때</td><td>수정 내용을 모름</td><td>같은 프로젝트를 쓰면 그대로 적용</td></tr>\n        <tr><td>깜빡했을 때</td><td>같은 오류가 다시 나감</td><td>설정을 바꾸기 전까지 유지</td></tr>\n      </table></div>\n      <ul>\n        <li>판정 질문: 이 수정이 다음에도, 다른 사람에게도 다시 필요한가. 그렇다면 설정에 둠</li>\n      </ul>\n      <h4>② 사례: 테스트 계정 제외</h4>\n      <ul>\n        <li>상황: 앱 마케팅팀 담당자가 프로젝트에서 월간 회원 지표 보고서를 만듦. 매달 대화 중에 내부 테스트 계정을 집계에서 빼라고 말로 상기시킴</li>\n        <li>일어난 일: 담당자가 휴가 간 사이 동료가 같은 보고서를 대신 작성. 동료는 이 수정을 몰랐고, 테스트 계정이 포함된 회원 수가 경영진 보고서로 나감</li>\n        <li>원인: 효과 있는 수정이 한 사람의 대화 습관에만 있었음</li>\n      </ul>\n      <div class=\"sample bad\"><span class=\"sl\">예시 · 매달 대화에서 하던 말</span>참고로 이번에도 테스트 계정은 빼고 집계해 줘.</div>\n      <div class=\"sample good\"><span class=\"sl\">예시 · 프로젝트 지침에 추가한 규칙</span>회원 수 집계 규칙\n- 이메일 도메인이 @test.example인 계정과 계정명이 \"qa_\"로 시작하는 계정은 모든 지표에서 제외\n- 제외한 계정 수를 표 아래에 \"테스트 계정 n개 제외\"로 표시\n- 제외 기준에 해당하는지 애매한 계정은 집계에 넣지 말고 별도 목록으로 표시</div>\n      <h4>③ 메모리와 설정의 차이</h4>\n      <ul>\n        <li>메모리: 대화 사이에 반복되는 사실과 선호를 이어 주는 기능. 반복 패턴을 스스로 잡아낼 수도 있음</li>\n        <li>한계: 공식 준비 강좌는 메모리를 사용자별, 최선 노력(best-effort) 방식의 기능으로 설명. 매번, 그리고 동료의 대화에도 적용된다는 보장이 없음</li>\n        <li>팀이 함께 지켜야 하거나 반드시 적용되어야 하는 수정은 의도적으로 적어 둔 설정에</li>\n        <li>설정 위치: 규칙은 지침, 순서가 있는 절차는 스킬, 참고 자료는 지식 기반 ([[CH 1|p5c1]])</li>\n      </ul>"
    },
    {
     "type": "concept",
     "kind": "TOPIC · 주제 설명",
     "h": "피드백 대응 판단 기준",
     "html": "__MAP:fix__\n      <h4>① 한 회차의 진행</h4>\n      <div class=\"flow\"><span class=\"nd\">① 결과 확인<small>피드백 수집</small></span><span class=\"ar\">→</span><span class=\"nd\">② 이름 붙이기<small>무엇이 빠졌나</small></span><span class=\"ar\">→</span><span class=\"nd\">③ 조정 지점 하나 수정<small>프롬프트·맥락·설정</small></span><span class=\"ar\">→</span><span class=\"nd\">④ 재실행·비교<small>이전 결과와 나란히</small></span><span class=\"ar\">→</span><span class=\"nd hot\">⑤ 설정에 보존<small>다시 필요한 수정만</small></span></div>\n      <ul>\n        <li>④에서 개선이 없으면 ②로 돌아가 다른 조정 지점 선택</li>\n        <li>⑤는 같은 수정이 다시 필요할 때만</li>\n      </ul>\n      <h4>② 상황별 선택</h4>\n      <div class=\"tbl\"><table>\n        <tr><th>상황</th><th>선택</th><th>이유</th></tr>\n        <tr><td>피드백이 \"별로다\" 수준으로만 옴</td><td>무엇이 달라야 하는지 되물어 구체화</td><td>막연한 반응을 그대로 전달하면 다음 결과가 바뀌지 않음</td></tr>\n        <tr><td>피드백이 구체적임. 예: 결론이 너무 늦게 나옴</td><td>해당 조정 지점 하나만 수정 후 비교</td><td>무엇이 효과였는지 확인 가능</td></tr>\n        <tr><td>같은 수작업 수정을 매주 반복</td><td>프로젝트 지침이나 스킬로 보존</td><td>매번 드는 비용이 한 번으로 줄어듦</td></tr>\n        <tr><td>곧 다른 사람이 업무를 이어받음</td><td>수정을 설정에 반영</td><td>인수인계 메모는 Claude의 결과를 바꾸지 못함</td></tr>\n        <tr><td>몇 회차째 변화가 미미함</td><td>반복 중단 후 직접 편집. 고위험 산출물이면 사람 검토</td><td>수렴 상태에서 추가 프롬프트는 시간만 씀</td></tr>\n        <tr><td>좋아진 느낌만 있고 근거가 없음</td><td>이전 결과와 나란히 비교</td><td>비교 없이 확정하면 효과를 알 수 없음</td></tr>\n      </table></div>\n      <h4>③ 자주 틀리는 내용</h4>\n      <div class=\"mis\">\n        <div class=\"mi\"><p class=\"mx\">✗ \"더 좋게\", \"더 따뜻하게\" 같은 막연한 형용사만 추가</p><p><b>틀린 이유</b> 두 사람이 같은 뜻으로 읽지 못하는 지시는 결과를 일관되게 바꾸지 못함</p><p class=\"mo\"><b>맞는 선택</b> 빠진 것에 이름을 붙이고 조정 지점을 바꿈</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 여러 버전을 대량으로 만들어 고르게 함</p><p><b>틀린 이유</b> 비교 자체는 유용해도 다음 회차에 남는 조정이 없음</p><p class=\"mo\"><b>맞는 선택</b> 조정 지점 하나를 바꿔 비교하고, 효과가 있으면 설정에 보존</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 인수인계 문서나 점검표만 만듦</p><p><b>틀린 이유</b> 다시 사람의 기억에 의존</p><p class=\"mo\"><b>맞는 선택</b> 수정을 프로젝트 지침이나 스킬에 반영</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 메모리가 알아서 배울 것이라고 기다림</p><p><b>틀린 이유</b> 최선 노력(best-effort) 방식이라 매번, 팀 전체에 적용된다는 보장이 없음</p><p class=\"mo\"><b>맞는 선택</b> 의도적으로 적어 둔 설정에 보존</p></div>\n        <div class=\"mi\"><p class=\"mx\">✗ 피드백 한 번에 모델 등급부터 바꿈</p><p><b>틀린 이유</b> 어조나 요점 문제의 원인은 지시와 맥락</p><p class=\"mo\"><b>맞는 선택</b> 피드백이 가리키는 조정 지점 수정</p></div>\n      </div>"
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 1: Weekly competitor briefing",
     "ts": "5.4",
     "q": "A sales enablement manager uses a Project to produce a weekly competitor briefing for sellers. Each week she moved the pricing changes to the top and deleted a market-trends section that sellers never read. Last week she asked Claude in the chat to do both, and that briefing came out right. This week's new conversation brought back the old structure. A colleague will take over the briefing next month. What is the MOST appropriate next step?",
     "ko": "영업지원 매니저가 프로젝트로 영업 담당자용 주간 경쟁사 브리핑을 만듦. 매주 가격 변동을 맨 위로 옮기고, 영업 담당자들이 읽지 않는 시장 동향 섹션을 지워 옴. 지난주에는 대화에서 Claude에게 두 가지를 직접 요청했고 그 주 브리핑은 원하는 대로 나옴. 이번 주 새 대화에서는 예전 구조가 다시 나옴. 다음 달부터는 동료가 이 브리핑을 맡음. 가장 적절한 다음 단계는 무엇인가?",
     "opts": [
      {
       "t": "Add the pricing-first order and the removal of the trends section to a handover note, so the colleague knows to request both every week.",
       "ko": "가격 변동을 맨 앞에 두는 순서와 시장 동향 섹션 삭제를 인수인계 메모에 적어 동료가 매주 두 가지를 요청하게 하기"
      },
      {
       "t": "Add the pricing-first order and the removal of the trends section to each week's chat request, and show the colleague how to do the same.",
       "ko": "가격 변동을 맨 앞에 두는 순서와 시장 동향 섹션 삭제를 매주 대화 요청에 넣고, 동료에게도 같은 방법을 알려 주기"
      },
      {
       "t": "Leave it to memory, which should pick up the pattern after a few more weeks of seeing her ask for the same two changes in each chat.",
       "ko": "같은 두 가지 요청을 몇 주 더 반복하면 메모리가 패턴을 익힐 것이므로 메모리에 맡기기"
      },
      {
       "t": "Add the pricing-first order and the removal of the trends section to the Project's instructions, then compare the next briefing with this week's.",
       "ko": "가격 변동을 맨 앞에 두는 순서와 시장 동향 섹션 삭제를 프로젝트 지침에 추가하고, 다음 브리핑을 이번 주 것과 비교하기",
       "ok": true
      }
     ],
     "explain": {
      "good": "대화 안에서 고친 내용은 그 대화가 끝나면 다시 쓰이지 않아 이번 주 새 대화에서 예전 구조가 나옴. 같은 수정이 매주, 그리고 다음 달 맡을 동료에게도 필요하므로 지침으로 옮기고 다음 결과와 비교해 효과를 확인함.",
      "wrongs": [
       "<b>A:</b> 수정 내용은 맞지만 <b>인수인계 메모</b>에 둠. 메모는 Claude의 결과를 바꾸지 못하고 다시 사람의 기억에 의존함.",
       "<b>B:</b> 수정 내용은 맞지만 <b>매주 대화 요청</b>에 넣음. 이미 지난주 대화의 수정이 이번 주에 이어지지 않았고, 잊는 순간 다시 빠짐.",
       "<b>C:</b> 메모리는 최선 노력 방식이라 매번, 그리고 동료의 대화에도 적용된다는 보장이 없음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "지난주 대화에서 고친 내용이 이번 주에 사라진 이유와, 이 수정이 누구에게 다시 필요한지 볼 것.",
     "why": {
      "q": "이 상황에서 정답을 결정하는 근거는 무엇인가?",
      "opts": [
       {
        "t": "같은 수정이 매주, 그리고 다음 달 맡을 동료에게도 다시 필요하다는 점",
        "ok": true
       },
       {
        "t": "프로젝트 지침이 Claude의 대표 설정 기능이라는 점"
       },
       {
        "t": "영업 담당자들이 시장 동향 섹션을 읽지 않는다는 점"
       },
       {
        "t": "현재 모델이 경쟁사 가격 변동을 잘못 요약하고 있다는 점"
       }
      ],
      "explain": "판정 질문은 이 수정이 다음에도, 다른 사람에게도 다시 필요한가임. 매주 반복되고 담당자도 바뀌므로 설정에 두어야 함."
     }
    },
    {
     "type": "quiz",
     "kind": "PRACTICE · 실전 진단",
     "h": "Practice 2: Donor newsletter feedback",
     "ts": "5.4",
     "q": "A nonprofit communications lead used Claude to draft the spring donor newsletter. The executive director read it and said only, \"This doesn't sound like us.\" The lead sent the draft back to Claude with the note, \"Make it sound more like us,\" and the second draft drew the same reaction. The lead has several past newsletters that the director approved. What should the lead do next to make the following draft better?",
     "ko": "비영리단체 커뮤니케이션 리드가 Claude로 봄 후원자 소식지 초안을 씀. 사무국장은 읽고 \"우리답지 않다\"고만 말함. 리드는 \"우리답게 바꿔 줘\"라는 메모와 함께 초안을 Claude에 다시 보냈고, 두 번째 초안에도 같은 반응이 나옴. 리드에게는 사무국장이 승인했던 지난 소식지가 여러 편 있음. 다음 초안을 낫게 하려면 리드가 다음에 무엇을 해야 하는가?",
     "opts": [
      {
       "t": "Ask Claude which parts might sound wrong and why, then have it rewrite from its own guesses along with two approved past newsletters as examples.",
       "ko": "Claude에게 어느 부분이 왜 어색할지 물은 뒤, Claude의 추측과 승인받은 지난 소식지 두 편을 예시로 삼아 다시 쓰게 하기"
      },
      {
       "t": "Ask the director which parts sound wrong and why, then send Claude the same draft again with only the note asking it to sound more like us.",
       "ko": "사무국장에게 어느 부분이 왜 어색한지 물은 뒤, Claude에는 같은 초안과 우리답게 바꿔 달라는 메모만 다시 보내기"
      },
      {
       "t": "Ask the director which parts sound wrong and why, then give Claude those specifics along with two approved past newsletters as voice examples.",
       "ko": "사무국장에게 어느 부분이 왜 어색한지 물은 뒤, 그 구체적인 내용과 승인받은 지난 소식지 두 편을 어조 예시로 Claude에 주기",
       "ok": true
      },
      {
       "t": "Generate five fresh versions of the newsletter and let the director pick whichever one feels closest to the organization's usual voice.",
       "ko": "소식지를 새로 다섯 버전 만들어 사무국장이 평소 단체 어조에 가장 가까운 것을 고르게 하기"
      }
     ],
     "explain": {
      "good": "\"우리답지 않다\"는 반응일 뿐 무엇을 바꿀지가 없어서 같은 반응을 전달한 두 번째 시도도 실패함. 피드백을 준 사무국장에게서 빠진 것을 구체적으로 알아내고, 승인된 지난 소식지를 어조 예시로 함께 주면 다음 시도가 추측이 아니게 됨.",
      "wrongs": [
       "<b>A:</b> 묻는 방향은 맞지만 묻는 <b>대상이 Claude</b>임. 무엇이 어색한지는 피드백을 준 사무국장만 알고 있음.",
       "<b>B:</b> 사무국장에게 묻는 것은 맞지만 <b>알아낸 내용을 Claude에 전달하지 않고</b> 같은 반응만 다시 보냄. 다음 결과도 바뀌지 않음.",
       "<b>D:</b> 여러 버전을 만들어 고르면 다음 회차에 남는 조정이 없고, 무엇이 어색했는지도 여전히 모름."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "사무국장의 말에 무엇을 바꿀지가 담겨 있는지, 그 정보를 누가 갖고 있는지 생각할 것."
    }
   ]
  },
  {
   "id": "d5test",
   "type": "test",
   "title": "D5 미니테스트 · 8문항",
   "questions": [
    {
     "lvl": "기초",
     "ts": "5.1",
     "q": "A high school teacher gives written feedback on student essays every week. In each new chat she re-explains her eight-page course rubric, attaches the assignment sheet, and repeats her rule: list two strengths first, then one improvement. When she forgets the rule, the feedback comes back in a different order. She wants to stop repeating this setup and keep the order consistent. Which setup BEST fits her needs?",
     "ko": "한 고등학교 교사가 매주 학생 에세이에 서면 피드백을 줌. 새 대화마다 8쪽짜리 수업 평가 기준표를 다시 설명하고, 과제 안내문을 첨부하고, 장점 두 가지를 먼저 쓰고 개선점 하나를 쓰라는 규칙을 반복함. 규칙을 깜빡하면 피드백 순서가 달라짐. 교사는 이 준비를 반복하지 않으면서 순서도 일정하게 유지하고 싶어 함. 가장 알맞은 설정은 무엇인가?",
     "opts": [
      {
       "t": "A Project with the rubric, the assignment sheet and the two-strengths-then-one-improvement order all pasted together into its instruction field.",
       "ko": "평가 기준표, 과제 안내문, 장점 두 가지 다음 개선점 하나라는 순서를 모두 지침 칸에 함께 붙여넣은 프로젝트"
      },
      {
       "t": "A Project with the rubric and assignment sheet uploaded as files, and the two-strengths-then-one-improvement order written as its instruction.",
       "ko": "평가 기준표와 과제 안내문은 파일로 올리고, 장점 두 가지 다음 개선점 하나라는 순서는 지침으로 적은 프로젝트",
       "ok": true
      },
      {
       "t": "A Project with only the rubric uploaded as a file, and the two-strengths-then-one-improvement order typed at the start of each new chat.",
       "ko": "평가 기준표만 파일로 올리고, 장점 두 가지 다음 개선점 하나라는 순서는 새 대화마다 처음에 입력하는 프로젝트"
      },
      {
       "t": "A regular chat in which she asks Claude to remember the rubric, the assignment sheet and the feedback order for all of her future conversations.",
       "ko": "일반 대화에서 Claude에게 평가 기준표, 과제 안내문, 피드백 순서를 앞으로의 모든 대화를 위해 기억해 달라고 요청하기"
      }
     ],
     "explain": {
      "good": "평가 기준표와 과제 안내문은 참고 자료라서 파일로 올리고, 피드백 순서는 매번 지킬 행동 규칙이라서 지침에 둠. 규칙과 자료가 각자 맞는 위치에 짝으로 있어야 반복 없이 같은 순서가 나옴.",
      "wrongs": [
       "<b>A:</b> 프로젝트는 맞지만 <b>8쪽 기준표와 안내문까지 지침 칸</b>에 넣음. 지침이 길어져 순서 규칙이 잘 보이지 않고 고치기도 어려워짐.",
       "<b>C:</b> 기준표 파일은 맞지만 순서 규칙을 <b>새 대화마다 입력</b>함. 깜빡하면 순서가 달라지는 문제가 그대로이고 과제 안내문도 빠짐.",
       "<b>D:</b> 메모리는 최선 노력 방식이라 긴 기준표를 매번 정확히 떠올린다는 보장이 없음. 고정된 참고 자료와 반드시 지킬 규칙에 맞는 위치가 아님."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "반복하는 세 가지 가운데 어떤 것이 참고 자료이고 어떤 것이 행동 규칙인지 나눠 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "5.1",
     "multi": 2,
     "q": "A project lead at a marketing agency is setting up a Project for a new client. Four needs came up: a formal tone, with any figure not found in the client's data clearly marked; the client's 40-page brand book; a six-step routine that turns monthly analytics into the report template, which the agency also uses for other clients; and slogans the client approved in earlier meetings. Which TWO placements are correct? (Select TWO.)",
     "ko": "한 마케팅 대행사의 프로젝트 리드가 신규 고객사용 프로젝트를 설정함. 필요한 것은 네 가지임. 격식 있는 어조와 고객 데이터에 없는 수치 표시, 고객사의 40쪽 브랜드북, 월간 분석 데이터를 보고서 양식으로 바꾸는 6단계 절차(다른 고객사에도 같은 절차를 씀), 지난 회의에서 고객이 승인한 슬로건. 올바른 배치 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Put the full 40-page brand book in the Project's instructions, so that it applies to every conversation.",
       "ko": "40쪽 브랜드북 전문을 프로젝트 지침에 넣어 모든 대화에 적용되게 하기"
      },
      {
       "t": "Put the formal-tone rule and the rule for marking unfound figures in the Project's instructions.",
       "ko": "격식 있는 어조 규칙과 데이터에 없는 수치 표시 규칙을 프로젝트 지침에 넣기",
       "ok": true
      },
      {
       "t": "Build the client's approved slogans once as a Skill, so other client Projects can reuse them.",
       "ko": "고객이 승인한 슬로건을 스킬로 한 번 만들어 다른 고객사 프로젝트에서도 다시 쓰게 하기"
      },
      {
       "t": "Build the six-step analytics routine once as a Skill, so other client Projects can reuse it.",
       "ko": "6단계 분석 절차를 스킬로 한 번 만들어 다른 고객사 프로젝트에서도 다시 쓰게 하기",
       "ok": true
      },
      {
       "t": "Put the six-step analytics routine in the Project's instructions, next to the tone and marking rules.",
       "ko": "6단계 분석 절차를 어조 규칙, 수치 표시 규칙과 함께 프로젝트 지침에 넣기"
      }
     ],
     "explain": {
      "good": "어조와 수치 표시 같은 행동 규칙은 지침에, 여러 고객사에 반복되는 단계별 절차는 계정 단위인 스킬에 둠. 나머지 두 필요도 위치가 정해져 있음. 브랜드북은 지식 기반, 승인된 슬로건 같은 회의 결정은 프로젝트 메모리가 맞는 위치임.",
      "wrongs": [
       "<b>A:</b> 지침이라는 위치에 <b>40쪽 참고 자료</b>를 넣음. 지침이 길어져 규칙을 찾고 고치기 어려워짐. 브랜드북은 지식 기반에 올림.",
       "<b>C:</b> 스킬이라는 위치에 <b>슬로건</b>을 넣음. 슬로건은 절차가 아닌 이 고객사의 회의 결정이라 프로젝트 메모리에 두고, 다른 고객사 프로젝트에서 쓰이면 안 됨.",
       "<b>E:</b> 6단계 절차를 <b>지침</b>에 넣음. 여러 단계 절차를 지침에 적으면 단계가 빠지기 쉽고 다른 고객사 프로젝트에서 다시 쓸 수 없음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "네 가지 필요를 규칙, 사실 자료, 절차, 회의 결정으로 먼저 나눠 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "5.2",
     "q": "An operations analyst is preparing a weekly vendor-performance summary in Claude. The summary needs only spreadsheets stored in the team's shared drive, and those spreadsheets are updated every week. A colleague recommends connecting the drive, the team mailbox, the calendar and every other available source \"so Claude always has the full picture.\" No other task is planned for now. What is the MOST appropriate approach?",
     "ko": "운영 분석가가 Claude로 주간 협력업체 성과 요약을 준비함. 요약에 필요한 것은 팀 공유 드라이브에 있는 스프레드시트뿐이고, 이 파일들은 매주 갱신됨. 한 동료는 \"Claude가 항상 전체 그림을 보도록\" 드라이브, 팀 메일함, 캘린더 등 연결 가능한 모든 서비스를 연결하자고 권함. 지금은 다른 작업 계획이 없음. 가장 적절한 접근은 무엇인가?",
     "opts": [
      {
       "t": "Connect only the shared drive for this summary, and add other sources later only when a specific task needs them.",
       "ko": "이 요약을 위해 공유 드라이브만 연결하고, 다른 서비스는 나중에 특정 작업에 필요할 때만 추가하기",
       "ok": true
      },
      {
       "t": "Connect the shared drive, mailbox and calendar for this summary, and remove any of them later if they turn out to be unused.",
       "ko": "이 요약을 위해 공유 드라이브, 메일함, 캘린더를 연결하고, 쓰지 않는 것으로 드러나면 나중에 해제하기"
      },
      {
       "t": "Connect every available source for this summary, and add a Project instruction telling Claude to read only the shared drive.",
       "ko": "이 요약을 위해 연결 가능한 서비스를 모두 연결하고, 공유 드라이브만 읽으라는 프로젝트 지침을 추가하기"
      },
      {
       "t": "Connect no sources for this summary, and download the spreadsheets each week to paste their contents into the chat by hand.",
       "ko": "이 요약에는 아무것도 연결하지 않고, 매주 스프레드시트를 내려받아 내용을 대화에 직접 붙여넣기"
      }
     ],
     "explain": {
      "good": "이 작업에 필요한 자료는 매주 갱신되는 공유 드라이브의 스프레드시트뿐임. 접근 범위는 작업에 맞춰 가장 좁게 주는 것이 원칙이고, 작업이 바뀌면 그때 다시 판단함.",
      "wrongs": [
       "<b>B:</b> 드라이브 연결은 맞지만 필요 없는 <b>메일함과 캘린더까지 먼저</b> 연결함. 쓰기 전부터 노출 범위만 넓어짐.",
       "<b>C:</b> 모두 연결한 뒤 <b>지침 문구로 제한</b>함. 지시는 접근을 통제하는 수단이 아니고 연결된 범위는 그대로임.",
       "<b>D:</b> 매주 갱신되는 공유 자료를 사람이 내려받아 붙여넣는 반복이 남음. 계속 바뀌는 공유 문서에는 해당 서비스의 커넥터가 맞음."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "이 요약에 실제로 필요한 자료가 어디에 있는지, 그리고 그 자료가 얼마나 자주 바뀌는지 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "5.2",
     "multi": 2,
     "q": "A marketing coordinator wants to connect the team's cloud drive so Claude can help reorganize campaign folders. Her company's Claude workspace is managed by an IT admin. On the add screen she finds three connectors with nearly identical names, one from a publisher she does not recognize. She also plans to have Claude move and rename files automatically every Friday. Which TWO actions are MOST appropriate before she builds this workflow? (Select TWO.)",
     "ko": "마케팅 코디네이터가 Claude가 캠페인 폴더 정리를 돕도록 팀 클라우드 드라이브를 연결하려 함. 회사의 Claude 워크스페이스는 IT 관리자가 관리함. 추가 화면에서 이름이 거의 같은 커넥터 세 개를 찾았고, 그중 하나는 모르는 제공자가 만든 것임. 코디네이터는 매주 금요일 Claude가 파일을 자동으로 옮기고 이름을 바꾸게 할 계획도 있음. 이 업무 흐름을 만들기 전에 할 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Ask the workspace admin which connector and add path the organization has approved, before connecting anything.",
       "ko": "무엇이든 연결하기 전에 워크스페이스 관리자에게 조직이 승인한 커넥터와 추가 경로를 묻기",
       "ok": true
      },
      {
       "t": "Ask Claude which of the three connectors the organization has approved, and connect the one it names before anything else.",
       "ko": "Claude에게 세 커넥터 중 어느 것이 조직 승인 커넥터인지 묻고, 무엇보다 먼저 Claude가 고른 것을 연결하기"
      },
      {
       "t": "Confirm what the approved connector can and cannot do with files, before designing the Friday routine around it.",
       "ko": "금요일 작업을 설계하기 전에 승인된 커넥터가 파일로 할 수 있는 일과 없는 일을 확인하기",
       "ok": true
      },
      {
       "t": "Confirm what the approved connector can and cannot do with files after the Friday routine has run once, then adjust it.",
       "ko": "금요일 작업을 한 번 돌려 본 뒤에 승인된 커넥터가 파일로 할 수 있는 일과 없는 일을 확인하고 조정하기"
      },
      {
       "t": "Add the connector whose name matches the drive most closely, and ask the admin to review it once it is connected.",
       "ko": "드라이브 이름과 가장 비슷한 커넥터를 추가하고, 연결한 뒤에 관리자에게 검토를 요청하기"
      }
     ],
     "explain": {
      "good": "관리자가 있는 환경에서 이름이 비슷한 커넥터가 여러 개면 승인된 커넥터와 추가 경로를 관리자에게 먼저 확인함. 파일 이동과 이름 변경을 맡기려면 그 커넥터가 할 수 있는 동작을 업무 흐름 설계 전에 확인하고, 안 되는 단계는 사람이 맡도록 정함.",
      "wrongs": [
       "<b>B:</b> 묻는 내용은 맞지만 묻는 <b>대상이 Claude</b>임. 어떤 커넥터를 승인했는지는 조직 관리자가 정하고 알고 있음.",
       "<b>D:</b> 확인 내용은 맞지만 시점이 <b>금요일 작업을 한 번 돌린 뒤</b>임. 범위 밖 동작은 분명한 오류 없이 실패할 수 있어 설계 전에 확인해야 함.",
       "<b>E:</b> 관리자 확인을 <b>연결한 뒤로</b> 미룸. 모르는 제공자의 커넥터일 수 있어 연결 전에 확인해야 함."
      ]
     },
     "principle": "원칙 ⑤ 정책·사람 판단 우선",
     "hint": "각 확인을 누구에게, 그리고 연결과 설계의 앞뒤 중 언제 하는지 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "5.3",
     "q": "An HR team uses a Project to draft job postings for several hiring managers. The only instruction says: \"Make every posting inclusive and appealing.\" Hiring managers report that the drafts still differ widely in structure from one another, and one draft described the team as \"young and energetic.\" The HR lead wants an instruction that fixes both the inconsistency and the age-related wording. Which instruction change is MOST likely to do this?",
     "ko": "인사팀이 여러 채용 담당자를 위해 채용 공고 초안을 쓰는 프로젝트를 씀. 지침은 \"모든 공고를 포용적이고 매력적으로 쓸 것\" 한 문장뿐임. 채용 담당자들은 초안 구조가 서로 크게 다르다고 하고, 한 초안은 팀을 \"젊고 활기찬\" 팀이라고 소개함. 인사 리드는 구조가 들쭉날쭉한 문제와 나이 관련 표현을 함께 고칠 지침을 원함. 이를 해낼 가능성이 가장 높은 지침 변경은 무엇인가?",
     "opts": [
      {
       "t": "Replace it with stronger rules: write inclusive, appealing and professional postings, and avoid age-related words such as \"young.\"",
       "ko": "더 강한 규칙으로 바꾸기: 포용적이고 매력적이며 전문적인 공고를 쓰고, \"젊은\" 같은 나이 관련 단어는 쓰지 않기"
      },
      {
       "t": "Keep the current instruction, and upload last year's best posting as an example file so Claude can copy its inclusive style.",
       "ko": "지금 지침은 그대로 두고, 작년에 가장 좋았던 공고를 예시 파일로 올려 Claude가 그 포용적인 문체를 따라 하게 하기"
      },
      {
       "t": "Replace it with checkable rules: list required and preferred skills separately, use neutral job titles, and avoid age-related words such as \"young.\"",
       "ko": "확인 가능한 규칙으로 바꾸기: 필수 역량과 우대 역량을 나눠 적고, 중립적인 직무명을 쓰고, \"젊은\" 같은 나이 관련 단어는 쓰지 않기",
       "ok": true
      },
      {
       "t": "Replace it with checkable rules: list required and preferred skills separately, use neutral job titles, and have Claude rate each posting's inclusiveness.",
       "ko": "확인 가능한 규칙으로 바꾸기: 필수 역량과 우대 역량을 나눠 적고, 중립적인 직무명을 쓰고, 공고마다 Claude가 포용성 점수를 매기게 하기"
      }
     ],
     "explain": {
      "good": "\"포용적이고 매력적으로\"는 두 사람이 같은 결과를 떠올리지 못하는 지시라 구조가 갈리고 나이 표현도 막지 못함. 역량 구분과 직무명은 구조를 맞추고, 나이 관련 단어 금지는 문제된 표현을 직접 막는 확인 가능한 조건임.",
      "wrongs": [
       "<b>A:</b> 나이 표현은 막지만 나머지가 <b>형용사로만 된 규칙</b>이라 구조가 들쭉날쭉한 문제는 그대로임.",
       "<b>B:</b> 모호한 지침을 두고 <b>예시 파일에만</b> 기댐. 예시의 어떤 특징을 따를지 정해지지 않아 두 문제 모두 남음.",
       "<b>D:</b> 구조 규칙은 맞지만 나이 표현 대신 <b>Claude의 자체 점수</b>를 넣음. 점수 매기기는 문제된 단어를 막는 규칙이 아님."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "각 보기가 구조 문제와 나이 표현 문제를 각각 결과를 보고 확인할 수 있는 조건으로 다루는지 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "5.3",
     "multi": 2,
     "q": "A customer service manager at a travel agency is writing instructions for a Project that 12 agents will use to draft refund replies. Right now the drafts vary in length, sometimes include internal policy codes, and once stated a refund amount that was not in the ticket. The full refund policy is already uploaded as a file. Which TWO additions to the instructions would MOST improve consistency and accuracy? (Select TWO.)",
     "ko": "여행사 고객서비스 매니저가 상담원 12명이 환불 답장 초안을 쓸 프로젝트의 지침을 작성 중임. 지금은 초안 길이가 제각각이고, 내부 정책 코드가 들어가기도 하고, 문의 내용에 없는 환불 금액을 적은 적도 있음. 환불 정책 전문은 이미 파일로 올라가 있음. 일관성과 정확성을 가장 높일 지침 추가 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "\"If the refund amount is not stated in the ticket, estimate it from similar past tickets and mark it as approximate.\"",
       "ko": "\"문의 내용에 환불 금액이 없으면 비슷한 지난 문의를 보고 추정한 뒤 대략적인 금액이라고 표시할 것.\""
      },
      {
       "t": "\"Answer the customer's question in the first sentence, keep every reply warm and helpful, and sound less internal.\"",
       "ko": "\"첫 문장에서 고객 질문에 답하고, 모든 답장을 따뜻하고 도움이 되게 쓰고, 덜 내부적으로 들리게 할 것.\""
      },
      {
       "t": "\"If the refund amount is not stated in the ticket, write [check account] instead of estimating it.\"",
       "ko": "\"문의 내용에 환불 금액이 없으면 추정하지 말고 [계정 확인 필요]로 쓸 것.\"",
       "ok": true
      },
      {
       "t": "Paste the full 30-page refund policy into the instructions, so every rule is always in front of Claude.",
       "ko": "30쪽 환불 정책 전문을 지침에 붙여넣어 모든 규칙이 항상 Claude 앞에 있게 하기"
      },
      {
       "t": "\"Answer the customer's question in the first sentence, stay under 120 words, and never include internal codes.\"",
       "ko": "\"첫 문장에서 고객 질문에 답하고, 120단어 이내로 쓰고, 내부 코드는 넣지 말 것.\"",
       "ok": true
      }
     ],
     "explain": {
      "good": "근거 없는 환불 금액에는 추정 대신 표시 규칙이, 길이와 내부 코드 문제에는 결과를 보고 확인할 수 있는 형식 조건이 필요함. 두 문구 모두 상담원 누구나 같은 뜻으로 읽고 결과를 대조할 수 있음.",
      "wrongs": [
       "<b>A:</b> 금액이 없을 때를 다루지만 <b>추정을 허용</b>함. 대략적이라고 표시해도 근거 없는 금액이 고객에게 나감.",
       "<b>B:</b> 첫 문장 조건은 같지만 길이와 내부 코드를 <b>'따뜻하게', '덜 내부적으로' 같은 형용사</b>로 처리함. 상담원마다 다르게 읽혀 결과가 일정해지지 않음.",
       "<b>D:</b> 정책 전문은 이미 파일로 있음. 긴 참고 자료를 지침에 넣으면 중요한 규칙을 찾기 어려워짐."
      ]
     },
     "principle": "원칙 ② 내보내기 전 검증",
     "hint": "각 문구를 서로 다른 상담원 두 명이 읽었을 때 같은 결과를 떠올릴지, 근거 없는 금액을 막는지 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "5.4",
     "q": "A project manager set up a status-report Project in January. It is now October, and the reports have slowly become less useful. Some describe an approval process that the company retired in the summer, and one followed a report template that was replaced in the spring. No error has appeared, and nobody has reviewed the Project's instructions, files or enabled Skills since January. What should the manager do FIRST?",
     "ko": "프로젝트 매니저가 1월에 현황 보고서 프로젝트를 만듦. 지금은 10월이고 보고서가 서서히 쓸모없어짐. 일부 보고서는 회사가 여름에 없앤 승인 절차를 설명하고, 한 보고서는 봄에 바뀐 예전 보고서 양식을 따름. 오류 메시지는 없었고, 1월 이후 아무도 프로젝트 지침, 파일, 켜 둔 스킬을 점검하지 않음. 매니저가 가장 먼저 할 일은 무엇인가?",
     "opts": [
      {
       "t": "Review the instructions, files and enabled Skills against how the team works today, and update or remove whatever no longer applies.",
       "ko": "지침, 파일, 켜 둔 스킬을 지금 팀의 일하는 방식과 대조하고, 더 이상 맞지 않는 것은 고치거나 지우기",
       "ok": true
      },
      {
       "t": "Review only the files against how the team works today, remove the outdated ones, and leave the instructions and Skills as they are.",
       "ko": "파일만 지금 팀의 일하는 방식과 대조해 낡은 것을 지우고, 지침과 스킬은 그대로 두기"
      },
      {
       "t": "Review the instructions, files and enabled Skills against how the team works today, and add a line telling Claude to ignore anything outdated.",
       "ko": "지침, 파일, 켜 둔 스킬을 지금 팀의 일하는 방식과 대조하고, 낡은 내용은 무시하라는 문장을 지침에 추가하기"
      },
      {
       "t": "Delete the Project and write each report in a fresh regular chat from now on, so no old material can affect the reports again.",
       "ko": "프로젝트를 지우고 앞으로는 보고서마다 새 일반 대화에서 써서 낡은 자료가 다시 영향을 주지 않게 하기"
      }
     ],
     "explain": {
      "good": "잘 되던 결과가 오류 없이 몇 달에 걸쳐 나빠졌고 설정을 한 번도 점검하지 않았음. 없어진 승인 절차와 예전 양식은 지침, 파일, 스킬 어디에든 남아 있을 수 있으므로 세 위치를 모두 지금 업무와 대조해 낡은 항목 자체를 고치거나 지움.",
      "wrongs": [
       "<b>B:</b> 점검 방향은 맞지만 <b>범위를 파일로만</b> 좁힘. 승인 절차나 예전 양식이 지침이나 스킬에 남아 있으면 그대로임.",
       "<b>C:</b> 점검은 맞지만 낡은 항목을 고치지 않고 <b>'무시할 것' 문장을 추가</b>함. 낡은 항목이 남아 계속 영향을 줌.",
       "<b>D:</b> 낡은 부분만 고치면 되는데 설정 전체를 버림. 매번 맥락을 다시 줘야 하고 사람마다 결과가 달라짐."
      ]
     },
     "principle": "원칙 ⑥ 원인 진단 후 수정",
     "hint": "오류 없이 서서히 나빠진 결과와 아홉 달 동안 점검하지 않은 설정이 무엇을 가리키는지, 낡은 내용이 어느 위치들에 있을 수 있는지 볼 것."
    },
    {
     "lvl": "실전",
     "ts": "5.4",
     "q": "An account director at a PR agency has used one Project for a manufacturing client for two years; her other clients each have their own Projects. The client just reorganized, with new stakeholders, merged departments and a different approval chain. The Project's remembered details are full of former contacts and decisions that no longer apply, and drafts keep addressing people who have left. The instructions also name the old approval chain. She plans a large clean-up this week. What is the MOST appropriate approach?",
     "ko": "PR 대행사의 어카운트 디렉터가 제조업 고객사 한 곳을 위해 프로젝트 하나를 2년째 씀. 다른 고객사는 각각 별도 프로젝트가 있음. 이 고객사가 막 조직을 개편해 관계자, 부서 구성, 승인 체계가 모두 바뀜. 프로젝트가 기억한 내용은 이제 맞지 않는 예전 담당자와 결정으로 가득하고, 초안이 계속 퇴사한 사람을 수신자로 적음. 지침에도 예전 승인 체계가 적혀 있음. 디렉터는 이번 주에 대대적인 정리를 계획함. 가장 적절한 접근은 무엇인가?",
     "opts": [
      {
       "t": "Export the current memory for safekeeping, then reset all memory on the account and rebuild the entries and instructions for the new structure.",
       "ko": "현재 메모리를 내보내 보관한 뒤, 계정의 메모리 전체를 재설정하고 새 조직에 맞게 항목과 지침을 다시 만들기"
      },
      {
       "t": "Edit or delete this Project's outdated entries right away without exporting a copy, and update the instructions to the new structure.",
       "ko": "사본을 내보내지 않고 이 프로젝트의 낡은 항목을 바로 고치거나 지우고, 지침도 새 조직에 맞게 고치기"
      },
      {
       "t": "Add an instruction telling Claude to ignore remembered names and decisions from before the reorganization, and keep the memory as it is.",
       "ko": "조직 개편 전의 기억된 이름과 결정은 무시하라는 지침을 추가하고, 메모리는 그대로 두기"
      },
      {
       "t": "Export the current memory for safekeeping, then edit or delete this Project's outdated entries and update the instructions to the new structure.",
       "ko": "현재 메모리를 내보내 보관한 뒤, 이 프로젝트의 낡은 항목을 고치거나 지우고 지침도 새 조직에 맞게 고치기",
       "ok": true
      }
     ],
     "explain": {
      "good": "고객사 조직 개편은 메모리를 내보내 기록을 남겨 둘 만한 큰 변경임. 낡은 것은 이 프로젝트 하나뿐이므로 해당 항목만 고치거나 지우고, 예전 승인 체계가 적힌 지침도 함께 고침.",
      "wrongs": [
       "<b>A:</b> 내보내기는 맞지만 다음 단계가 <b>계정 메모리 전체 재설정</b>임. 재설정은 다른 고객사 프로젝트의 메모리까지 영구 삭제하고 되돌릴 수 없음. 낡은 것이 한 프로젝트뿐이면 해당 항목만 고침.",
       "<b>B:</b> 고칠 항목은 맞지만 큰 변경 전에 <b>내보내기를 건너뜀</b>. 남겨야 할 결정의 기록까지 함께 사라질 수 있음.",
       "<b>C:</b> 낡은 항목을 그대로 두고 <b>'무시할 것' 지침</b>으로 덮음. 낡은 항목이 남아 계속 영향을 주고, 지침의 예전 승인 체계도 그대로임."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "낡은 내용이 이 프로젝트 하나에만 있는지, 정리 전에 남겨 둘 기록이 있는지 볼 것."
    },
    {
     "lvl": "기초",
     "ts": "5.4",
     "q": "A customer support lead asks Claude to draft replies to refund complaints, and so far her requests have included only each complaint's text. The quality team reviewed a sample and said the drafts \"could have been sent to anyone.\" She added \"Make each reply more personal\" to her request, and the next sample got the same comment. The order system shows which refund rule applies to each case and what the customer must do next. Which change to the next request MOST directly responds to this feedback?",
     "ko": "고객지원팀 리드가 환불 불만 답장 초안을 Claude에 요청해 왔고, 지금까지 요청에는 불만 내용만 넣음. 품질팀은 샘플을 보고 초안이 \"누구에게 보내도 되는 글\"이라고 평가함. 리드는 요청에 \"답장을 더 개인화할 것\"을 추가했지만 다음 샘플도 같은 평가를 받음. 주문 시스템에는 건마다 적용되는 환불 규정과 고객이 다음에 할 일이 나와 있음. 이 피드백에 가장 직접적으로 대응하는 다음 요청의 변경은 무엇인가?",
     "opts": [
      {
       "t": "In the next request, include a line asking that the reply to each complaint sound much more personal and warm to that customer.",
       "ko": "다음 요청에 불만 건마다 답장이 그 고객에게 훨씬 더 개인적이고 따뜻하게 들리도록 써 달라는 문장을 넣기"
      },
      {
       "t": "In the next request, include the refund rule that applies to each complaint and the specific next step that customer should take.",
       "ko": "다음 요청에 불만 건마다 적용되는 환불 규정과 그 고객이 할 구체적인 다음 단계를 넣기",
       "ok": true
      },
      {
       "t": "In the next request, include the first name of each complaint's customer in the greeting, and keep the rest of the request the same.",
       "ko": "다음 요청에 불만 건마다 고객 이름을 인사말에 넣으라는 내용을 추가하고, 나머지 요청은 전과 같이 두기"
      },
      {
       "t": "Run the same request several more times, and keep whichever draft sounds the least generic to the quality team.",
       "ko": "같은 요청을 몇 번 더 돌려 품질팀이 보기에 가장 덜 일반적인 초안을 고르기"
      }
     ],
     "explain": {
      "good": "\"누구에게 보내도 되는 글\"이라는 피드백은 건마다 다른 정보가 빠졌다는 뜻이고, 이미 \"더 개인화\"라는 형용사로는 바뀌지 않았음. 건별 환불 규정과 고객이 할 다음 단계를 맥락으로 넣어야 답장이 그 고객에게만 맞는 내용이 됨.",
      "wrongs": [
       "<b>A:</b> 요청을 바꾸는 방향은 맞지만 넣는 것이 <b>형용사</b>임. 이미 \"더 개인화\"로 효과가 없었고 빠진 정보는 그대로임.",
       "<b>C:</b> 고객별 정보를 넣지만 <b>이름 하나</b>뿐임. 규정과 다음 단계가 빠져 있어 내용은 여전히 누구에게나 맞는 글임.",
       "<b>D:</b> 여러 번 돌려 고르면 다음 회차에 남는 조정이 없고, 빠진 정보도 채워지지 않음."
      ]
     },
     "principle": "원칙 ① 요청의 구체화",
     "hint": "\"누구에게 보내도 되는 글\"이라는 말이 무엇이 빠졌다는 뜻인지, 형용사 추가가 왜 효과가 없었는지 생각할 것."
    },
    {
     "lvl": "실전",
     "ts": "5.4",
     "multi": 2,
     "q": "A consultant has revised a high-value client proposal with Claude over five rounds, and the last two rounds changed only a few words each. The proposal goes to the client's board next week. Separately, in every proposal this quarter she has had to replace \"customers\" with the client's preferred term, \"members.\" Two teammates also write proposals for this client in the same Project. Which TWO actions are MOST appropriate now? (Select TWO.)",
     "ko": "한 컨설턴트가 금액이 큰 고객 제안서를 Claude와 다섯 번 고쳤고, 마지막 두 번은 단어 몇 개만 바뀜. 이 제안서는 다음 주 고객사 이사회에 올라감. 이와 별개로 이번 분기 모든 제안서에서 \"고객\"을 고객사가 선호하는 \"회원\"으로 직접 바꿔 왔음. 팀원 두 명도 같은 프로젝트에서 이 고객사 제안서를 씀. 지금 가장 적절한 두 가지는 무엇인가? (두 개 선택)",
     "opts": [
      {
       "t": "Stop prompting on this proposal, finish the remaining edits herself, and ask a colleague to review it before it goes out.",
       "ko": "이 제안서는 프롬프트 수정을 멈추고 남은 부분은 직접 고친 뒤, 내보내기 전에 동료에게 검토를 맡기기",
       "ok": true
      },
      {
       "t": "Stop prompting on this proposal, finish the remaining edits herself, and send it to the board without anyone else reviewing it.",
       "ko": "이 제안서는 프롬프트 수정을 멈추고 남은 부분은 직접 고친 뒤, 다른 사람 검토 없이 이사회에 보내기"
      },
      {
       "t": "Add the client's terminology rule to her memory by telling Claude in this chat, so her later drafts use \"members.\"",
       "ko": "이 대화에서 Claude에게 말해 고객사 용어 규칙을 메모리에 넣고, 이후 초안이 \"회원\"을 쓰게 하기"
      },
      {
       "t": "Add the client's terminology rule to the Project's instructions, so every teammate's drafts use \"members.\"",
       "ko": "고객사 용어 규칙을 프로젝트 지침에 추가해 모든 팀원의 초안이 \"회원\"을 쓰게 하기",
       "ok": true
      },
      {
       "t": "Run two more rounds asking Claude to make the proposal \"significantly stronger\" before sending it to the board.",
       "ko": "이사회에 보내기 전에 제안서를 \"훨씬 더 강하게\" 만들어 달라고 두 번 더 요청하기"
      }
     ],
     "explain": {
      "good": "단어 몇 개만 바뀌는 상태는 수렴한 것이라 직접 편집으로 마무리하고, 이사회에 가는 중요한 외부 산출물이므로 사람 검토를 거침. 매번 같은 용어 수정은 팀원 모두에게 다시 필요하므로 공유 프로젝트 지침에 둠.",
      "wrongs": [
       "<b>B:</b> 직접 마무리는 맞지만 <b>사람 검토 없이</b> 보냄. 개선이 멈춘 고위험 외부 산출물은 동료나 전문가 검토로 넘김.",
       "<b>C:</b> 규칙 내용은 맞지만 <b>본인 메모리</b>에 둠. 메모리는 사용자별, 최선 노력 방식이라 팀원 두 명의 초안에는 적용된다는 보장이 없음.",
       "<b>E:</b> 이미 수렴한 상태에서 막연한 형용사로 반복하면 시간만 쓰고 결과는 거의 바뀌지 않음."
      ]
     },
     "principle": "원칙 ④ 반복 맥락의 설정화",
     "hint": "제안서 수정이 지금 어떤 상태인지, 용어 수정이 누구에게 다시 필요한지 각각 볼 것."
    }
   ]
  }
 ]
};
